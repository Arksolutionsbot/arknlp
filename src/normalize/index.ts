/**
 * Arabic Text Normalization
 *
 * Handles tashkeel removal, character normalization, tokenization,
 * and stop word filtering for Arabic text processing.
 */

import type { NormalizeOptions, TokenizeOptions } from "../types";
import { STOP_WORDS } from "./stopwords";

// ── Character maps ─────────────────────────────────────────────────

/** Tashkeel / diacritics Unicode range */
const TASHKEEL_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/g;

/** Tatweel / kashida */
const TATWEEL_RE = /\u0640/g;

/** Alef variants → plain alef */
const ALEF_VARIANTS: Record<string, string> = {
  "\u0622": "\u0627", // alef madda
  "\u0623": "\u0627", // alef hamza above
  "\u0625": "\u0627", // alef hamza below
  "\u0671": "\u0627", // alef wasla
};

/** Hamza variants → plain hamza or removed */
const HAMZA_MAP: Record<string, string> = {
  "\u0624": "\u0648", // waw hamza → waw
  "\u0626": "\u064A", // yaa hamza → yaa
};

/** Taa marbuta → haa */
const TAA_MARBUTA = "\u0629";
const HAA = "\u0647";

/** Eastern Arabic digits (٠-٩) → Western (0-9) */
const EASTERN_DIGITS: Record<string, string> = {
  "\u0660": "0",
  "\u0661": "1",
  "\u0662": "2",
  "\u0663": "3",
  "\u0664": "4",
  "\u0665": "5",
  "\u0666": "6",
  "\u0667": "7",
  "\u0668": "8",
  "\u0669": "9",
};

/** Arabic decimal separator */
const AR_DECIMAL_SEP = "\u066B"; // ٫

/** Extended Arabic-Indic digits (۰-۹) used in Farsi/Urdu contexts */
const EXTENDED_DIGITS: Record<string, string> = {
  "\u06F0": "0",
  "\u06F1": "1",
  "\u06F2": "2",
  "\u06F3": "3",
  "\u06F4": "4",
  "\u06F5": "5",
  "\u06F6": "6",
  "\u06F7": "7",
  "\u06F8": "8",
  "\u06F9": "9",
};

// Common Arabic punctuation
const AR_PUNCTUATION_RE = /[\u060C\u061B\u061F\u0021-\u002F\u003A-\u0040\u005B-\u0060\u007B-\u007E\u00AB\u00BB\u2018-\u201F\u2026]/g;

const DEFAULT_OPTIONS: Required<NormalizeOptions> = {
  removeTashkeel: true,
  removeTatweel: true,
  normalizeAlef: true,
  normalizeTaaMarbouta: false,
  normalizeHamza: true,
  normalizeDigits: true,
  removePunctuation: false,
  collapseWhitespace: true,
};

/**
 * Normalize Arabic text
 *
 * @example
 * ```ts
 * import { normalize } from "@arksolutions/arknlp/normalize";
 *
 * normalize("الإسْلَامُ"); // "الاسلام"
 * normalize("٣٫١٤");       // "3.14"
 * ```
 */
export function normalize(text: string, options: NormalizeOptions = {}): string {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  let result = text;

  if (opts.removeTashkeel) {
    result = result.replace(TASHKEEL_RE, "");
  }

  if (opts.removeTatweel) {
    result = result.replace(TATWEEL_RE, "");
  }

  if (opts.normalizeAlef) {
    for (const [variant, replacement] of Object.entries(ALEF_VARIANTS)) {
      result = result.replaceAll(variant, replacement);
    }
  }

  if (opts.normalizeHamza) {
    for (const [variant, replacement] of Object.entries(HAMZA_MAP)) {
      result = result.replaceAll(variant, replacement);
    }
  }

  if (opts.normalizeTaaMarbouta) {
    result = result.replaceAll(TAA_MARBUTA, HAA);
  }

  if (opts.normalizeDigits) {
    for (const [eastern, western] of Object.entries(EASTERN_DIGITS)) {
      result = result.replaceAll(eastern, western);
    }
    for (const [extended, western] of Object.entries(EXTENDED_DIGITS)) {
      result = result.replaceAll(extended, western);
    }
    // Arabic decimal separator → dot
    result = result.replaceAll(AR_DECIMAL_SEP, ".");
  }

  if (opts.removePunctuation) {
    result = result.replace(AR_PUNCTUATION_RE, " ");
  }

  if (opts.collapseWhitespace) {
    result = result.replace(/\s+/g, " ").trim();
  }

  return result;
}

/**
 * Tokenize Arabic text into words
 */
export function tokenize(text: string, options: TokenizeOptions = {}): string[] {
  const { removeStopWords = false, normalize: shouldNormalize = true, normalizeOptions } = options;

  let processed = text;
  if (shouldNormalize) {
    processed = normalize(processed, normalizeOptions);
  }

  // Split on whitespace and punctuation boundaries
  const tokens = processed
    .split(/[\s\u060C\u061B\u061F.,;:!?()\[\]{}"'`]+/)
    .filter((t) => t.length > 0);

  if (removeStopWords) {
    return tokens.filter((t) => !STOP_WORDS.has(t));
  }

  return tokens;
}

/**
 * Check if text contains Arabic characters
 */
export function isArabic(text: string): boolean {
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(text);
}

/**
 * Count Arabic vs non-Arabic words in text
 */
export function arabicRatio(text: string): number {
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  if (words.length === 0) return 0;

  const arabicWords = words.filter((w) => isArabic(w));
  return arabicWords.length / words.length;
}

export { STOP_WORDS } from "./stopwords";
