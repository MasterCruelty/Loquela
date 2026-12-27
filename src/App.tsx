import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useParams } from "react-router-dom";
import { Layout } from "@/components/shell/Layout";
import { CommandPalette } from "@/components/palette/CommandPalette";
import { DictionaryPanel } from "@/components/dictionary/DictionaryPanel";
import { SelectionLookup } from "@/components/dictionary/SelectionLookup";
import { DictionaryContext } from "@/components/dictionary/useDictionary";
import { useDictionaryHotkey } from "@/components/dictionary/useDictionaryHotkey";
import { isLang, packOf, useLanguageStore } from "@/languages/registry";
import { homePath } from "@/lib/routes";
import { primeVoices, stopSpeech } from "@/lib/speech/tts";

// Pages load lazily to keep them out of the initial bundle.
const PathPage = lazy(() => import("@/features/path/PathPage").then((m) => ({ default: m.PathPage })));
const GrammarPage = lazy(() => import("@/features/grammar/GrammarPage").then((m) => ({ default: m.GrammarPage })));
const ScenesPage = lazy(() => import("@/features/scenes/ScenesPage").then((m) => ({ default: m.ScenesPage })));
const VocabPage = lazy(() => import("@/features/vocab/VocabPage").then((m) => ({ default: m.VocabPage })));
const ArticlesPage = lazy(() => import("@/features/articles/ArticlesPage").then((m) => ({ default: m.ArticlesPage })));
const PronunciationPage = lazy(() => import("@/features/pronunciation/PronunciationPage").then((m) => ({ default: m.PronunciationPage })));
const CheatsheetPage = lazy(() => import("@/features/cheatsheet/CheatsheetPage").then((m) => ({ default: m.CheatsheetPage })));
const ReviewPage = lazy(() => import("@/features/training/ReviewPage").then((m) => ({ default: m.ReviewPage })));
const SentencesPage = lazy(() => import("@/features/training/SentencesPage").then((m) => ({ default: m.SentencesPage })));
const DrillsPage = lazy(() => import("@/features/training/DrillsPage").then((m) => ({ default: m.DrillsPage })));
const CheckPage = lazy(() => import("@/features/training/CheckPage").then((m) => ({ default: m.CheckPage })));
const SettingsPage = lazy(() => import("@/features/settings/SettingsPage").then((m) => ({ default: m.SettingsPage })));
const CreditsPage = lazy(() => import("@/features/credits/CreditsPage").then((m) => ({ default: m.CreditsPage })));

/** Loading line shown inside the shell while a page chunk downloads. */
function RouteFallback() {
  return (
    <div className="flex items-center justify-center py-20 text-muted-foreground" role="status" aria-live="polite">
      <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-current" />
      Caricamento…
    </div>
  );
}

/** "/" opens the study path of the language last studied. */
function Home() {
  const current = useLanguageStore((s) => s.current);
  return <Navigate to={homePath(current)} replace />;
}

/**
 * Checks the language segment of the URL. A known language becomes the current one (voice, dictionary,
 * palette); anything else is an address from before the app was multilingual (/grammatica) and is
 * moved under the language last studied.
 */
function LanguageGate() {
  const { lang } = useParams();
  const location = useLocation();
  const current = useLanguageStore((s) => s.current);
  const setCurrent = useLanguageStore((s) => s.setCurrent);
  const valid = isLang(lang);

  useEffect(() => {
    if (valid) setCurrent(lang);
    stopSpeech();
  }, [lang, valid, setCurrent]);

  if (!valid) return <Navigate to={`/${current}${location.pathname}${location.search}`} replace />;
  // A page remounts when the language changes: no state carries over from one language to another.
  return <Outlet key={packOf(lang).code} />;
}

/** The app: shell, command palette, dictionary panel and selection popup around the pages. */
export default function App() {
  const [isDictionaryOpen, setIsDictionaryOpen] = useState(false);
  const [dictionaryQuery, setDictionaryQuery] = useState<string | undefined>(undefined);

  useEffect(() => primeVoices(), []);

  const toggleDictionary = useCallback(() => {
    setDictionaryQuery(undefined);
    setIsDictionaryOpen((open) => !open);
  }, []);
  useDictionaryHotkey(toggleDictionary);

  return (
    <BrowserRouter>
      <DictionaryContext.Provider
        value={{
          open: (query?: string) => {
            setDictionaryQuery(query);
            setIsDictionaryOpen(true);
          },
          toggle: toggleDictionary,
        }}
      >
        <CommandPalette />
        <DictionaryPanel open={isDictionaryOpen} onOpenChange={setIsDictionaryOpen} initialQuery={dictionaryQuery} />
        <SelectionLookup />
        <Routes>
          <Route index element={<Home />} />
          <Route path="/:lang" element={<Layout />}>
            <Route
              element={
                <Suspense fallback={<RouteFallback />}>
                  <LanguageGate />
                </Suspense>
              }
            >
              <Route index element={<Navigate to="percorso" replace />} />
              <Route path="percorso" element={<PathPage />} />
              <Route path="grammatica" element={<GrammarPage />} />
              <Route path="situazioni" element={<ScenesPage />} />
              <Route path="lessico" element={<VocabPage />} />
              <Route path="articoli" element={<ArticlesPage />} />
              <Route path="pronuncia" element={<PronunciationPage />} />
              <Route path="prontuario" element={<CheatsheetPage />} />
              <Route path="ripasso" element={<ReviewPage />} />
              <Route path="frasi" element={<SentencesPage />} />
              <Route path="forme" element={<DrillsPage />} />
              <Route path="verifica" element={<CheckPage />} />
              <Route path="impostazioni" element={<SettingsPage />} />
              <Route path="crediti" element={<CreditsPage />} />
              <Route path="*" element={<Navigate to="percorso" replace />} />
            </Route>
          </Route>
          <Route path="*" element={<Home />} />
        </Routes>
      </DictionaryContext.Provider>
    </BrowserRouter>
  );
}
