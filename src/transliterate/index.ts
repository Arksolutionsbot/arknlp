/**
 * Arabic–Latin Transliteration
 *
 * Converts Arabic script to a simplified Latin representation
 * based on the Buckwalter scheme with readable modifications.
 */

import type { TransliterateOptions } from "../types";

const BUCKWALTER_MAP: Record<string, string> = {
  "\u0621": "'",  // hamza
  "\u0622": "aa", // alef madda
  "\u0623": "'a", // alef hamza above
  "\u0624": "'w", // waw hamza
  "\u0625": "'i", // alef hamza below
  "\u0626": "'y", // yaa hamza
  "\u0627": "a",  // alef
  "\u0628": "b",  // baa
  "\u0629": "h",  // taa marbuta
  "\u062A": "t",  // taa
  "\u062B": "th", // thaa
  "\u062C": "j",  // jeem
  "\u062D": "H",  // Haa
  "\u062E": "kh", // khaa
  "\u062F": "d",  // dal
  "\u0630": "dh", // dhal
  "\u0631": "r",  // raa
  "\u0632": "z",  // zayn
  "\u0633": "s",  // seen
  "\u0634": "sh", // sheen
  "\u0635": "S",  // Sad
  "\u0636": "D",  // Dad
  "\u0637": "T",  // Taa
  "\u0638": "Z",  // Zaa
  "\u0639": "3",  // ayn
  "\u063A": "gh", // ghayn
  "\u0641": "f",  // faa
  "\u0642": "q",  // qaf
  "\u0643": "k",  // kaf
  "\u0644": "l",  // lam
  "\u0645": "m",  // meem
  "\u0646": "n",  // noon
  "\u0647": "h",  // haa
  "\u0648": "w",  // waw
  "\u064A": "y",  // yaa
  "\u0649": "a",  // alef maqsura
  // common diacritics
  "\u064E": "a",  // fatha
  "\u064F": "u",  // damma
  "\u0650": "i",  // kasra
  "\u0651": "",   // shadda (doubled consonant handled separately)
  "\u0652": "",   // sukun
  "\u064B": "an", // tanween fath
  "\u064C": "un", // tanween damm
  "\u064D": "in", // tanween kasr
};

/**
 * Transliterate Arabic text to Latin script
 *
 * @example
 * ```ts
 * import { transliterate } from "@arksolutions/arknlp/transliterate";
 *
 * transliterate("مرحبا");     // "mrHba"
 * transliterate("دبي");       // "dby"
 * transliterate("الإمارات"); // "al'imarat"
 * ```
 */
export function transliterate(
  text: string,
  options: TransliterateOptions = {}
): string {
  const { lowercase = false, preserveSpaces = true } = options;

  let result = "";

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const mapped = BUCKWALTER_MAP[ch];

    if (mapped !== undefined) {
      // Handle shadda: double the previous consonant
      if (ch === "\u0651" && result.length > 0) {
        result += result[result.length - 1];
      } else {
        result += mapped;
      }
    } else if (ch === " " || ch === "\t" || ch === "\n") {
      result += preserveSpaces ? ch : " ";
    } else {
      // Pass through non-Arabic characters
      result += ch;
    }
  }

  return lowercase ? result.toLowerCase() : result;
}
