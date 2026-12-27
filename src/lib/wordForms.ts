// Every word and inflected form of a language, exactly as written. The answer check uses it to tell a
// forgotten accent (wohnst du in Munchen?) from a different word (konnte for könnte, hablo for habló).

import { useEffect, useState } from "react";
import { packOf } from "@/languages/registry";
import type { LangCode, LanguagePack } from "@/languages/types";
import { useLang } from "@/languages/useLang";
import { loadAll } from "@/lib/content";
import type { VocabEntry } from "@/types/content";

/** Collect the words of `vocab` and their forms, lower case, multi-word entries split. */
export function collectForms(vocab: VocabEntry[], pack: LanguagePack): Set<string> {
  const ctx = pack.morphContext(vocab);
  const out = new Set<string>();
  for (const entry of vocab) {
    for (const text of [entry.word, ...pack.formsOf(entry, ctx)]) {
      for (const word of text.toLowerCase().split(/[\s/,.()!?¡¿…'’-]+/)) if (word) out.add(word);
    }
  }
  return out;
}

const cache = new Map<LangCode, Promise<Set<string>>>();

/** The forms of a language, computed once. */
function loadForms(lang: LangCode): Promise<Set<string>> {
  let forms = cache.get(lang);
  if (!forms) {
    forms = loadAll(lang).then((data) => {
      if (data.vocab.length === 0) cache.delete(lang);
      return collectForms(data.vocab, packOf(lang));
    });
    cache.set(lang, forms);
  }
  return forms;
}

/** The forms of the current language, undefined while they load. */
export function useWordForms(): Set<string> | undefined {
  const { code } = useLang();
  const [forms, setForms] = useState<Set<string>>();
  useEffect(() => {
    let cancelled = false;
    void loadForms(code).then((f) => !cancelled && setForms(f));
    return () => {
      cancelled = true;
    };
  }, [code]);
  return forms;
}
