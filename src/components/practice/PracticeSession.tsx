import { useLang } from "@/languages/useLang";
import { useCallback, useReducer, useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCcw, Shuffle, Volume2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { deckReducer, shuffle, startDeck } from "@/lib/flashcards";
import { canSpeak, speak } from "@/lib/speech/tts";
import type { PracticeCard, PracticeDirection } from "./practiceCard";
import { usePracticeKeys } from "./usePracticeKeys";

/**
 * Card-by-card practice: guess, turn the card, then mark it «lo sapevo» or «da ripassare». At the end of
 * the deck a summary offers to go through the cards to review again.
 */
export function PracticeSession({
  cards,
  direction,
  onExit,
  onMark,
}: {
  cards: PracticeCard[];
  direction: PracticeDirection;
  onExit: () => void;
  /** Told of every card marked. */
  onMark?: (id: string, isKnown: boolean) => void;
}) {
  const pack = useLang();
  const [deck, dispatch] = useReducer(deckReducer, cards, (initial) =>
    startDeck(shuffle(initial.map((c) => c.id), Math.random)),
  );
  const [known, setKnown] = useState<Set<string>>(new Set());
  const [missed, setMissed] = useState<Set<string>>(new Set());
  const [isFinished, setIsFinished] = useState(false);
  const byId = new Map(cards.map((c) => [c.id, c]));
  const card = byId.get(deck.order[deck.index]);
  const exit = useCallback(() => onExit(), [onExit]);

  usePracticeKeys(dispatch, exit);

  function mark(isKnown: boolean) {
    if (!card) return;
    onMark?.(card.id, isKnown);
    const add = (set: Set<string>) => new Set(set).add(card.id);
    const remove = (set: Set<string>) => {
      const next = new Set(set);
      next.delete(card.id);
      return next;
    };
    setKnown((s) => (isKnown ? add(s) : remove(s)));
    setMissed((s) => (isKnown ? remove(s) : add(s)));
    if (deck.index === deck.order.length - 1) setIsFinished(true);
    else dispatch({ type: "next" });
  }

  function restart(ids: string[]) {
    setKnown(new Set());
    setMissed(new Set());
    setIsFinished(false);
    dispatch({ type: "restart", order: shuffle(ids, Math.random) });
  }

  if (!card) {
    return (
      <div className="flex items-center justify-between gap-3" role="status">
        <span className="text-sm text-muted-foreground">Nessuna carta da ripassare.</span>
        <Button variant="outline" size="sm" onClick={onExit}>
          <X className="mr-1 h-4 w-4" /> Fine
        </Button>
      </div>
    );
  }

  if (isFinished) {
    return (
      <Card>
        <CardContent className="space-y-4 p-6 text-center">
          <div className="kicker">Mazzo completato</div>
          <div className="font-display text-4xl font-semibold tabular-nums">
            {known.size} / {deck.order.length}
          </div>
          <p className="text-sm text-muted-foreground">
            {missed.size === 0
              ? "Perfetto: le sapevi tutte!"
              : `${missed.size} ${missed.size === 1 ? "carta da ripassare" : "carte da ripassare"}.`}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {missed.size > 0 ? (
              <Button onClick={() => restart([...missed])}>
                <RotateCcw className="mr-1.5 h-4 w-4" /> Ripassa le sbagliate
              </Button>
            ) : null}
            <Button variant="outline" onClick={() => restart(cards.map((c) => c.id))}>
              <Shuffle className="mr-1.5 h-4 w-4" /> Ricomincia
            </Button>
            <Button variant="ghost" onClick={onExit}>
              Fine
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const showGerman = (direction === "de-it") !== deck.flipped;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm tabular-nums text-muted-foreground" role="status">
          Carta {deck.index + 1} di {deck.order.length}
          {known.size + missed.size > 0 ? ` · ✓ ${known.size} · ✗ ${missed.size}` : ""}
        </span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => restart(cards.map((c) => c.id))}>
            <Shuffle className="mr-1 h-4 w-4" /> Mescola
          </Button>
          <Button variant="outline" size="sm" onClick={onExit}>
            <X className="mr-1 h-4 w-4" /> Fine
          </Button>
        </div>
      </div>

      <Card>
        <button
          type="button"
          onClick={() => dispatch({ type: "flip" })}
          aria-label={deck.flipped ? "Mostra il fronte" : "Gira la carta"}
          className="flex min-h-56 w-full flex-col items-center justify-center gap-2 rounded-lg p-6 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="kicker">{deck.flipped ? "Risposta" : showGerman ? "Che cosa significa?" : `Come si dice in ${pack.name.toLowerCase()}?`}</span>
          <div>{showGerman ? card.german : card.italian}</div>
        </button>
      </Card>

      {deck.flipped ? (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button variant="outline" onClick={() => mark(false)} className="min-w-36">
            <X className="mr-1.5 h-4 w-4 text-destructive" /> Da ripassare
          </Button>
          <Button onClick={() => mark(true)} className="min-w-36">
            <Check className="mr-1.5 h-4 w-4" /> Lo sapevo
          </Button>
        </div>
      ) : (
        <div className="flex items-center justify-center gap-2">
          <Button variant="outline" onClick={() => dispatch({ type: "previous" })} aria-label="Carta precedente">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Button onClick={() => dispatch({ type: "flip" })} className="min-w-36">
            <RotateCcw className="mr-1.5 h-4 w-4" /> Gira la carta
          </Button>
          <Button variant="outline" onClick={() => dispatch({ type: "next" })} aria-label="Carta successiva">
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}
      <p className="text-center text-xs text-muted-foreground">Spazio gira la carta, le frecce spostano, Esc termina.</p>

      {deck.flipped ? (
        <Card>
          <CardContent className="space-y-3 p-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl font-semibold">{card.text}</span>
              {canSpeak() ? (
                <Button variant="outline" size="icon" onClick={() => speak(card.text)} aria-label={`Ascolta ${card.text}`}>
                  <Volume2 className="h-4 w-4" />
                </Button>
              ) : null}
            </div>
            {card.details}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
