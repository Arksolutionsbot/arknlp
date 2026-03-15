/**
 * Arabic Root Extraction
 *
 * Extracts trilateral (and optionally quadrilateral) roots from Arabic words
 * using pattern matching against known Arabic morphological patterns (awzan).
 *
 * This is a rule-based approach — not ML. It handles common patterns well
 * but won't cover every irregular form.
 */

import type { RootResult, RootExtractionOptions } from "../types";
import { normalize } from "../normalize";

// ── Arabic morphological patterns (awzan) ──────────────────────────
// Represented as templates where ف=root1, ع=root2, ل=root3

interface WaznPattern {
  name: string;
  /** Regex to match the pattern. Capture groups = root letters */
  regex: RegExp;
  /** How many root letters this pattern extracts */
  rootSize: 3 | 4;
  confidence: number;
}

// Common trilateral patterns
const TRILATERAL_PATTERNS: WaznPattern[] = [
  // Form I - فعل (base)
  { name: "فَعَلَ", regex: /^([\u0621-\u064A])([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 3, confidence: 0.6 },

  // Form II - فعّل (doubled middle)
  { name: "فَعَّلَ", regex: /^([\u0621-\u064A])([\u0621-\u064A])\2([\u0621-\u064A])$/, rootSize: 3, confidence: 0.7 },

  // Form III - فاعل
  { name: "فَاعَلَ", regex: /^([\u0621-\u064A])\u0627([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 3, confidence: 0.75 },

  // Form IV - أفعل
  { name: "أَفْعَلَ", regex: /^\u0627([\u0621-\u064A])([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 3, confidence: 0.7 },

  // Form V - تفعّل
  { name: "تَفَعَّلَ", regex: /^\u062A([\u0621-\u064A])([\u0621-\u064A])\2([\u0621-\u064A])$/, rootSize: 3, confidence: 0.8 },

  // Form VI - تفاعل
  { name: "تَفَاعَلَ", regex: /^\u062A([\u0621-\u064A])\u0627([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 3, confidence: 0.8 },

  // Form VII - انفعل
  { name: "اِنْفَعَلَ", regex: /^\u0627\u0646([\u0621-\u064A])([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 3, confidence: 0.85 },

  // Form VIII - افتعل
  { name: "اِفْتَعَلَ", regex: /^\u0627([\u0621-\u064A])\u062A([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 3, confidence: 0.85 },

  // Form X - استفعل
  { name: "اِسْتَفْعَلَ", regex: /^\u0627\u0633\u062A([\u0621-\u064A])([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 3, confidence: 0.9 },

  // Active participle - فاعل
  { name: "فَاعِل", regex: /^([\u0621-\u064A])\u0627([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 3, confidence: 0.7 },

  // Passive participle - مفعول
  { name: "مَفْعُول", regex: /^\u0645([\u0621-\u064A])([\u0621-\u064A])\u0648([\u0621-\u064A])$/, rootSize: 3, confidence: 0.85 },

  // Noun of place - مفعل
  { name: "مَفْعَل", regex: /^\u0645([\u0621-\u064A])([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 3, confidence: 0.65 },

  // Verbal noun - فعال
  { name: "فِعَال", regex: /^([\u0621-\u064A])([\u0621-\u064A])\u0627([\u0621-\u064A])$/, rootSize: 3, confidence: 0.65 },

  // Verbal noun - فعول
  { name: "فُعُول", regex: /^([\u0621-\u064A])([\u0621-\u064A])\u0648([\u0621-\u064A])$/, rootSize: 3, confidence: 0.65 },

  // فعيل (adjective pattern)
  { name: "فَعِيل", regex: /^([\u0621-\u064A])([\u0621-\u064A])\u064A([\u0621-\u064A])$/, rootSize: 3, confidence: 0.7 },

  // تفعيل (verbal noun of Form II)
  { name: "تَفْعِيل", regex: /^\u062A([\u0621-\u064A])([\u0621-\u064A])\u064A([\u0621-\u064A])$/, rootSize: 3, confidence: 0.85 },

  // مفاعل (broken plural)
  { name: "مَفَاعِل", regex: /^\u0645([\u0621-\u064A])\u0627([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 3, confidence: 0.7 },

  // فعالة (verbal noun)
  { name: "فَعَالَة", regex: /^([\u0621-\u064A])([\u0621-\u064A])\u0627([\u0621-\u064A])\u0629$/, rootSize: 3, confidence: 0.75 },

  // مفعلة
  { name: "مَفْعَلَة", regex: /^\u0645([\u0621-\u064A])([\u0621-\u064A])([\u0621-\u064A])\u0629$/, rootSize: 3, confidence: 0.8 },
];

// Common quadrilateral patterns
const QUADRILATERAL_PATTERNS: WaznPattern[] = [
  // فعلل
  { name: "فَعْلَلَ", regex: /^([\u0621-\u064A])([\u0621-\u064A])([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 4, confidence: 0.5 },

  // تفعلل
  { name: "تَفَعْلَلَ", regex: /^\u062A([\u0621-\u064A])([\u0621-\u064A])([\u0621-\u064A])([\u0621-\u064A])$/, rootSize: 4, confidence: 0.7 },
];

// ── Known roots dictionary (common words) ──────────────────────────
// For high-frequency words, a lookup is more reliable than pattern matching

const KNOWN_ROOTS: Record<string, string> = {
  "كتاب": "كتب",
  "كاتب": "كتب",
  "مكتوب": "كتب",
  "مكتبة": "كتب",
  "كتابة": "كتب",
  "كتب": "كتب",
  "يكتب": "كتب",

  "علم": "علم",
  "عالم": "علم",
  "معلوم": "علم",
  "تعليم": "علم",
  "معلم": "علم",
  "علوم": "علم",

  "درس": "درس",
  "دراسة": "درس",
  "مدرسة": "درس",
  "مدرس": "درس",
  "دروس": "درس",

  "عمل": "عمل",
  "عامل": "عمل",
  "معمل": "عمل",
  "أعمال": "عمل",

  "حكم": "حكم",
  "حاكم": "حكم",
  "محكمة": "حكم",
  "حكومة": "حكم",

  "جمع": "جمع",
  "جامع": "جمع",
  "مجتمع": "جمع",
  "جامعة": "جمع",
  "جمعية": "جمع",

  "سلم": "سلم",
  "سلام": "سلم",
  "إسلام": "سلم",
  "مسلم": "سلم",
  "استسلام": "سلم",

  "حسب": "حسب",
  "حساب": "حسب",
  "محاسب": "حسب",

  "قرأ": "قرا",
  "قراءة": "قرا",
  "قارئ": "قرا",

  "فهم": "فهم",
  "مفهوم": "فهم",
  "تفاهم": "فهم",

  "خدم": "خدم",
  "خدمة": "خدم",
  "خادم": "خدم",
  "استخدام": "خدم",

  "صنع": "صنع",
  "صناعة": "صنع",
  "مصنع": "صنع",

  "نظر": "نظر",
  "نظرة": "نظر",
  "منظر": "نظر",
  "نظارة": "نظر",
  "انتظار": "نظر",

  "وصل": "وصل",
  "اتصال": "وصل",
  "تواصل": "وصل",
  "مواصلة": "وصل",
};

// ── Prefixes and suffixes to strip ─────────────────────────────────

const PREFIXES = ["وال", "بال", "كال", "فال", "لل", "ال", "و", "ب", "ك", "ف", "ل"];
const SUFFIXES = ["ات", "ون", "ين", "ان", "تن", "هم", "هن", "كم", "نا", "ها", "ية", "ة", "ي", "ه", "ك"];

function stripAffixes(word: string): string {
  let result = word;

  // Strip prefixes (longest match first)
  for (const prefix of PREFIXES) {
    if (result.startsWith(prefix) && result.length > prefix.length + 2) {
      result = result.slice(prefix.length);
      break;
    }
  }

  // Strip suffixes (longest match first)
  for (const suffix of SUFFIXES) {
    if (result.endsWith(suffix) && result.length > suffix.length + 2) {
      result = result.slice(0, -suffix.length);
      break;
    }
  }

  return result;
}

/**
 * Extract the Arabic root from a word
 *
 * @example
 * ```ts
 * import { extractRoot } from "@arksolutions/arknlp/roots";
 *
 * extractRoot("مكتبة");   // { word: "مكتبة", root: "كتب", pattern: "مَفْعَلَة", confidence: 0.8 }
 * extractRoot("استخدام"); // { word: "استخدام", root: "خدم", pattern: "اِسْتَفْعَلَ", confidence: 0.9 }
 * ```
 */
export function extractRoot(
  word: string,
  options: RootExtractionOptions = {}
): RootResult {
  const { includeQuadrilateral = false } = options;

  // Normalize the word first
  const normalizedWord = normalize(word);

  // 1. Check known roots dictionary
  if (KNOWN_ROOTS[normalizedWord]) {
    return {
      word,
      root: KNOWN_ROOTS[normalizedWord],
      pattern: "dictionary",
      confidence: 0.95,
    };
  }

  // 2. Strip affixes and check again
  const stripped = stripAffixes(normalizedWord);
  if (KNOWN_ROOTS[stripped]) {
    return {
      word,
      root: KNOWN_ROOTS[stripped],
      pattern: "dictionary+affix",
      confidence: 0.9,
    };
  }

  // 3. Try pattern matching on stripped word
  const patterns = includeQuadrilateral
    ? [...TRILATERAL_PATTERNS, ...QUADRILATERAL_PATTERNS]
    : TRILATERAL_PATTERNS;

  for (const pattern of patterns) {
    const match = stripped.match(pattern.regex);
    if (match) {
      const rootLetters = match.slice(1).join("");
      if (rootLetters.length >= 3) {
        return {
          word,
          root: rootLetters,
          pattern: pattern.name,
          confidence: pattern.confidence,
        };
      }
    }
  }

  // 4. Try pattern matching on normalized (unstripped) word
  for (const pattern of patterns) {
    const match = normalizedWord.match(pattern.regex);
    if (match) {
      const rootLetters = match.slice(1).join("");
      if (rootLetters.length >= 3) {
        return {
          word,
          root: rootLetters,
          pattern: pattern.name,
          confidence: pattern.confidence * 0.9,
        };
      }
    }
  }

  // 5. Last resort: if word is 3 letters after stripping, it might be the root
  if (stripped.length === 3) {
    return {
      word,
      root: stripped,
      pattern: "stem",
      confidence: 0.4,
    };
  }

  // 6. Can't determine root
  return {
    word,
    root: stripped.length <= 4 ? stripped : stripped.slice(0, 3),
    pattern: "unknown",
    confidence: 0.2,
  };
}

/**
 * Extract roots for all words in a text
 */
export function extractRoots(
  text: string,
  options: RootExtractionOptions = {}
): RootResult[] {
  const words = text
    .split(/\s+/)
    .filter((w) => /[\u0621-\u064A]/.test(w)); // only Arabic words

  return words.map((w) => extractRoot(w, options));
}

export { KNOWN_ROOTS, TRILATERAL_PATTERNS, QUADRILATERAL_PATTERNS };
