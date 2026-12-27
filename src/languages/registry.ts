// Every language of the app. The pack of the language in the URL drives the pages.

import "@/store/migrate";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { LangCode, LanguagePack } from "./types";
import { german } from "./de";
import { spanish } from "./es";
import { french } from "./fr";
import { russian } from "./ru";
import { cimbrian } from "./cim";
import { cimbrianSetteComuni } from "./cim-7comuni";

/** Languages in the order of the selector. */
export const LANGUAGES: LanguagePack[] = [german, spanish, french, russian, cimbrianSetteComuni, cimbrian];

const BY_CODE = new Map<string, LanguagePack>(LANGUAGES.map((l) => [l.code, l]));

/** Italian name with the variety: "Tedesco", "Cimbro di Luserna". */
export function fullName(pack: Pick<LanguagePack, "name" | "variety">): string {
  return pack.variety ? `${pack.name} ${pack.variety.label}` : pack.name;
}

/** The courses grouped by language, in selector order: one group per name, with one pack per variety. */
export function languageGroups(packs: LanguagePack[] = LANGUAGES): Array<{ name: string; packs: LanguagePack[] }> {
  const groups = new Map<string, LanguagePack[]>();
  for (const pack of packs) groups.set(pack.name, [...(groups.get(pack.name) ?? []), pack]);
  return [...groups].map(([name, list]) => ({ name, packs: list }));
}

/** True when `code` is a language of the app. */
export function isLang(code: string | undefined): code is LangCode {
  return !!code && BY_CODE.has(code);
}

/** The pack of a language code (German when unknown). */
export function packOf(code: string | undefined): LanguagePack {
  return BY_CODE.get(code ?? "") ?? german;
}

interface LanguageState {
  /** Language last studied: where "/" opens. */
  current: LangCode;
  setCurrent: (code: LangCode) => void;
}

/** The language last studied, kept in this browser. */
export const useLanguageStore = create<LanguageState>()(
  persist((set) => ({ current: "de", setCurrent: (current) => set({ current }) }), { name: "loquela-language" }),
);

/** Language of the page on screen, for code outside React (the voice). */
export function currentPack(): LanguagePack {
  return packOf(useLanguageStore.getState().current);
}
