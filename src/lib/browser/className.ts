import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Join class names, dropping falsy ones, and let a later Tailwind utility
 * override an earlier one of the same group (`p-2` then `p-4` keeps `p-4`).
 * @param inputs class strings, arrays and conditional maps, as clsx takes them
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
