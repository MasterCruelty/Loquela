import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Search, Volume2 } from "lucide-react";
import { useDictionary } from "./useDictionary";
import { canSpeak, speak } from "@/lib/speech/tts";

/** Gap in px between the popup and the viewport edges or the selection. */
const EDGE_GAP = 8;
/** Longest selection offered for lookup or speech. */
const MAX_SELECTION_LENGTH = 200;
/** Under this distance from the top the popup opens below the selection. */
const FLIP_BELOW_TOP = 48;

/** Selected text and the point the popup centres on. */
interface Anchor {
  text: string;
  top: number;
  left: number;
}

/** Return the live selection when it is short text outside fields and dialogs, else null. */
function readSelection(): Anchor | null {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) return null;
  const text = selection.toString().trim();
  if (!text || text.length > MAX_SELECTION_LENGTH || !/[a-zäöüß]/i.test(text)) return null;
  const node = selection.anchorNode;
  const host = node instanceof Element ? node : (node?.parentElement ?? null);
  if (host?.closest("input, textarea, [contenteditable='true'], [role='dialog']")) return null;
  const bounds = selection.getRangeAt(0).getBoundingClientRect();
  if (bounds.width === 0 && bounds.height === 0) return null;
  return { text, top: bounds.top, left: bounds.left + bounds.width / 2 };
}

/** Popup over selected text: pronounce it, or (for a word or two) look it up in the dictionary. */
export function SelectionLookup() {
  const dictionary = useDictionary();
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    if (anchor && popupRef.current) setWidth(popupRef.current.offsetWidth);
  }, [anchor]);

  useEffect(() => {
    const update = () => setAnchor(readSelection());
    const clear = () => setAnchor(null);
    document.addEventListener("selectionchange", update);
    window.addEventListener("scroll", clear, true);
    window.addEventListener("resize", clear);
    return () => {
      document.removeEventListener("selectionchange", update);
      window.removeEventListener("scroll", clear, true);
      window.removeEventListener("resize", clear);
    };
  }, []);

  if (!anchor) return null;
  const isBelow = anchor.top < FLIP_BELOW_TOP;
  const half = width / 2;
  const left = Math.max(EDGE_GAP + half, Math.min(window.innerWidth - EDGE_GAP - half, anchor.left));
  const isShort = anchor.text.split(/\s+/).length <= 3;
  const lookUp = () => {
    dictionary.open(anchor.text.replace(/[.,;:!?«»"()]/g, ""));
    setAnchor(null);
    window.getSelection()?.removeAllRanges();
  };

  return (
    <div
      ref={popupRef}
      style={{
        position: "fixed",
        top: anchor.top,
        left,
        transform: isBelow ? "translate(-50%, 28px)" : `translate(-50%, calc(-100% - ${EDGE_GAP}px))`,
      }}
      className="z-50 flex items-center gap-1.5 rounded-xl border bg-popover p-1 shadow-lg"
      onMouseDown={(event) => event.preventDefault()}
    >
      {canSpeak() ? (
        <button
          type="button"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-accent"
          onClick={() => speak(anchor.text)}
          aria-label="Pronuncia la selezione"
          title="Pronuncia"
        >
          <Volume2 className="h-4 w-4" />
        </button>
      ) : null}
      {isShort ? (
        <button type="button" className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium hover:bg-accent" onClick={lookUp}>
          <Search className="h-4 w-4" /> Cerca
        </button>
      ) : null}
    </div>
  );
}
