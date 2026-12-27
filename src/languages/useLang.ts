import { useParams } from "react-router-dom";
import { packOf, useLanguageStore } from "./registry";
import type { LanguagePack } from "./types";

/** Pack of the language in the URL (/de/…), or of the language last studied. */
export function useLang(): LanguagePack {
  const { lang } = useParams();
  const current = useLanguageStore((s) => s.current);
  return packOf(lang ?? current);
}

/** Path of a page of the current language: langPath(pack, "lessico") → "/de/lessico". */
export function langPath(pack: Pick<LanguagePack, "code">, page: string): string {
  return `/${pack.code}/${page.replace(/^\//, "")}`;
}
