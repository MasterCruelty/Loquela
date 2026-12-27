import { useSearchParams } from "react-router-dom";
import { StickyNote } from "lucide-react";
import { ModeSwitch } from "@/components/page/ModeSwitch";
import { PageHeader } from "@/components/page/PageHeader";
import { EVERY_LEVEL, useLevelData } from "@/lib/levels";
import { useLang } from "@/languages/useLang";
import type { LangCode } from "@/languages/types";
import type { LevelData, VocabEntry } from "@/types/content";

/** Verbs and nouns of the whole vocabulary, for the conjugator's and declinator's suggestions. */
function selectWords(data: LevelData, lang: LangCode): { verbs: string[]; nouns: VocabEntry[]; verbEntries: VocabEntry[] } {
  const verbEntries = data.vocab.filter((v) => v.pos === "verb");
  const verbs = [...new Set(verbEntries.map((v) => v.word))].sort((a, b) => a.localeCompare(b, lang));
  const seen = new Set<string>();
  const nouns = data.vocab.filter((v) => v.pos === "noun" && !seen.has(v.word) && seen.add(v.word));
  return { verbs, nouns, verbEntries };
}

const EMPTY = { verbs: [], nouns: [], verbEntries: [] };

/** Reference sheet of the language: its tabs (conjugator, tables…), one at a time, kept in the URL. */
export function CheatsheetPage() {
  const pack = useLang();
  const tabs = pack.cheatsheet;
  const [params, setParams] = useSearchParams();
  const tab = tabs.find((t) => t.id === params.get("tab")) ?? tabs[0];
  const verb = params.get("v") ?? "";
  const { data } = useLevelData(EVERY_LEVEL, selectWords, EMPTY);
  const Body = tab?.component;

  return (
    <div className="space-y-5">
      <PageHeader kicker="Consultazione" icon={<StickyNote className="h-5 w-5" />} title="Prontuario" subtitle={pack.cheatsheetBlurb} />
      <ModeSwitch options={tabs.map((t) => ({ id: t.id, label: t.label }))} value={tab?.id ?? ""} onChange={(next) => setParams({ tab: next }, { replace: true })} isWrapping />
      {Body ? <Body verbs={data.verbs} nouns={data.nouns} verbEntries={data.verbEntries} verb={verb} /> : null}
    </div>
  );
}
