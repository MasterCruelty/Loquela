// Text-to-speech in the language studied. The default engine is the local Piper server (container
// "tts"), reached through nginx at /api/tts, with one voice per language: nothing leaves the machine.
// When it is unreachable the app can fall back to the browser's own voice (Web Speech API), if the
// setting allows it. Languages without a synthetic voice (Cimbrian) stay silent.

import { getSettings } from "@/store/settings";
import { currentPack } from "@/languages/registry";

/** Clips kept in memory, so replaying a word costs no new request. */
const CACHE_MAX = 200;
const cache = new Map<string, string>();

/** Longest text sent to the engine, in characters. */
export const MAX_SPEECH_LENGTH = 400;

let currentAudio: HTMLAudioElement | null = null;
let currentRequest: AbortController | null = null;

/** Status of the local engine, for the settings page. */
export type EngineStatus = "ok" | "down" | "checking";

/** Return whether audio is on, so pages show their play buttons. */
export function canSpeak(): boolean {
  return getSettings().audio;
}

/** Stop whatever is playing or loading. */
export function stopSpeech(): void {
  currentRequest?.abort();
  currentRequest = null;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}

/** Remember a clip URL, evicting (and revoking) the oldest past CACHE_MAX. */
function remember(key: string, url: string): void {
  cache.delete(key);
  cache.set(key, url);
  while (cache.size > CACHE_MAX) {
    const oldest = cache.keys().next().value;
    if (oldest === undefined) break;
    URL.revokeObjectURL(cache.get(oldest)!);
    cache.delete(oldest);
  }
}

/** Fetch a clip from the local engine. */
async function fetchClip(text: string, rate: number, lang: string): Promise<string> {
  const key = `${lang}\u0000${rate.toFixed(2)}\u0000${text}`;
  const hit = cache.get(key);
  if (hit) {
    remember(key, hit);
    return hit;
  }
  currentRequest?.abort();
  const request = new AbortController();
  currentRequest = request;
  const response = await fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, rate, lang }),
    signal: request.signal,
  });
  if (!response.ok) throw new Error(`tts ${response.status}`);
  const url = URL.createObjectURL(await response.blob());
  remember(key, url);
  return url;
}

/** Pick the best browser voice for a BCP-47 tag ("de-DE"). */
function browserVoice(tag: string = currentPack().speechLang): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  const base = tag.split("-")[0];
  return (
    voices.find((v) => v.lang === tag && v.localService) ??
    voices.find((v) => v.lang === tag) ??
    voices.find((v) => v.lang.startsWith(base))
  );
}

/** Speak through the browser's voices. Returns false when the browser has none. */
function speakWithBrowser(text: string, rate: number): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = currentPack().speechLang;
  utterance.rate = rate;
  const voice = browserVoice();
  if (voice) utterance.voice = voice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  return true;
}

/** Return text cleaned for speech: "der Tisch, die Tische" stays, symbols and gaps are dropped. */
export function speechText(text: string): string {
  return text
    .replace(/_{2,}/g, " ")
    .replace(/[…]/g, " ")
    .replace(/\s*\+\s*(Akk|Dat|Gen|Dativ|Akkusativ|Genitiv)\.?/g, "")
    .replace(/\u0301/g, "")
    .replace(/[|=*#]/g, " ")
    .replace(/\s*→\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_SPEECH_LENGTH);
}

/**
 * Speak German `text`. Returns at once: synthesis and playback run in the background, and a newer
 * call stops the previous one.
 * @returns false when nothing is spoken (audio off or empty text)
 */
export function speak(text: string, opts: { rate?: number } = {}): boolean {
  const settings = getSettings();
  const pack = currentPack();
  const clean = speechText(pack.speechText ? pack.speechText(text) : text);
  if (!settings.audio || !clean || !pack.hasVoice) return false;
  const rate = opts.rate ?? settings.rate;
  stopSpeech();
  if (settings.engine === "browser") return speakWithBrowser(clean, rate);
  void (async () => {
    try {
      const url = await fetchClip(clean, rate, pack.code);
      const audio = new Audio(url);
      currentAudio = audio;
      await audio.play();
    } catch (error) {
      if ((error as Error).name === "AbortError") return;
      if (getSettings().browserFallback) speakWithBrowser(clean, rate);
      else console.warn("[tts] local engine unavailable", error);
    }
  })();
  return true;
}

/** Speak through the browser and resolve when the utterance ends (true) or fails (false). */
function speakWithBrowserAsync(text: string, rate: number): Promise<boolean> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve(false);
  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = currentPack().speechLang;
    utterance.rate = rate;
    const voice = browserVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = () => resolve(true);
    utterance.onerror = () => resolve(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  });
}

/**
 * Speak German `text` and wait until it has been said, for reading a dialogue line by line.
 * @returns true when the text played to the end, false when it was stopped, failed or audio is off
 */
export async function speakAsync(text: string, opts: { rate?: number } = {}): Promise<boolean> {
  const settings = getSettings();
  const pack = currentPack();
  const clean = speechText(pack.speechText ? pack.speechText(text) : text);
  if (!settings.audio || !clean || !pack.hasVoice) return false;
  const rate = opts.rate ?? settings.rate;
  stopSpeech();
  if (settings.engine === "browser") return speakWithBrowserAsync(clean, rate);
  try {
    const url = await fetchClip(clean, rate, pack.code);
    const audio = new Audio(url);
    currentAudio = audio;
    await new Promise<void>((resolve, reject) => {
      audio.onended = () => resolve();
      // stopSpeech pauses the clip: the wait ends and the caller sees it was stopped.
      audio.onpause = () => resolve();
      audio.onerror = () => reject(new Error("audio"));
      audio.play().catch(reject);
    });
    const finished = currentAudio === audio && audio.ended;
    if (currentAudio === audio) currentAudio = null;
    return finished;
  } catch (error) {
    if ((error as Error).name === "AbortError") return false;
    if (getSettings().browserFallback) return speakWithBrowserAsync(clean, rate);
    console.warn("[tts] local engine unavailable", error);
    return false;
  }
}

/** Ask the local engine whether it is up and has a voice for the current language. */
export async function checkEngine(): Promise<EngineStatus> {
  try {
    const response = await fetch(`/api/tts/health?lang=${currentPack().code}`, { cache: "no-store" });
    return response.ok ? "ok" : "down";
  } catch {
    return "down";
  }
}

/** Return true when the browser has a German voice for the fallback. */
export function hasBrowserVoice(): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  return !!browserVoice();
}

/** Ask the browser to load its voice list early (Chrome fills it asynchronously). */
export function primeVoices(): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.getVoices();
}
