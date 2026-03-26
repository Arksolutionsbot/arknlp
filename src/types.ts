/**
 * Core types for ArkNLP
 */

// ── Entity extraction ──────────────────────────────────────────────

export type EntityType =
  | "emirates_id"
  | "trn"
  | "iban"
  | "uae_phone"
  | "uae_plate"
  | "email"
  | "url";

export interface ExtractedEntity {
  type: EntityType;
  value: string;
  start: number;
  end: number;
  /** Normalized/cleaned version of the value */
  normalized?: string;
  /** Confidence 0-1 (regex = 1.0, heuristic < 1.0) */
  confidence: number;
}

export interface EntityExtractionOptions {
  /** Which entity types to extract. Defaults to all. */
  types?: EntityType[];
  /** Whether to include normalized form. Default true. */
  normalize?: boolean;
}

// ── Normalization ──────────────────────────────────────────────────

export interface NormalizeOptions {
  /** Remove tashkeel/diacritics. Default true. */
  removeTashkeel?: boolean;
  /** Remove tatweel (kashida). Default true. */
  removeTatweel?: boolean;
  /** Normalize alef variants to plain alef. Default true. */
  normalizeAlef?: boolean;
  /** Normalize taa marbuta to haa. Default false. */
  normalizeTaaMarbouta?: boolean;
  /** Normalize hamza variants. Default true. */
  normalizeHamza?: boolean;
  /** Convert Eastern Arabic numerals (٠-٩) to Western (0-9). Default true. */
  normalizeDigits?: boolean;
  /** Remove punctuation. Default false. */
  removePunctuation?: boolean;
  /** Trim and collapse whitespace. Default true. */
  collapseWhitespace?: boolean;
}

export interface TokenizeOptions {
  /** Remove stop words. Default false. */
  removeStopWords?: boolean;
  /** Normalize each token. Default true. */
  normalize?: boolean;
  /** Normalization options when normalize=true */
  normalizeOptions?: NormalizeOptions;
}

// ── Sentiment ──────────────────────────────────────────────────────

export interface SentimentResult {
  /** Overall score from -1 (very negative) to +1 (very positive) */
  score: number;
  /** Discrete label */
  label: "positive" | "negative" | "neutral" | "mixed";
  /** Ratio of positive tokens to total scored tokens */
  positive: number;
  /** Ratio of negative tokens to total scored tokens */
  negative: number;
  /** Tokens that contributed to the score */
  tokens: ScoredToken[];
}

export interface ScoredToken {
  token: string;
  score: number;
  /** Original form before normalization */
  original?: string;
}

export interface SentimentOptions {
  /** Use Gulf dialect lexicon additions. Default true. */
  gulfDialect?: boolean;
  /** Custom word scores to merge with built-in lexicon */
  customLexicon?: Record<string, number>;
}

// ── Root extraction ────────────────────────────────────────────────

export interface RootResult {
  /** Input word */
  word: string;
  /** Extracted root (usually 3 letters) */
  root: string;
  /** Pattern/wazn that was matched */
  pattern?: string;
  /** Confidence 0-1 */
  confidence: number;
}

export interface RootExtractionOptions {
  /** Try to extract quadrilateral roots. Default false (trilateral only). */
  includeQuadrilateral?: boolean;
}

// ── Transliteration ───────────────────────────────────────────────

export interface TransliterateOptions {
  /** Convert output to lowercase. Default false. */
  lowercase?: boolean;
  /** Preserve original whitespace characters. Default true. */
  preserveSpaces?: boolean;
}

// ── Pipeline ───────────────────────────────────────────────────────

export interface PipelineOptions {
  normalize?: NormalizeOptions;
  tokenize?: TokenizeOptions;
  sentiment?: SentimentOptions;
  entities?: EntityExtractionOptions;
  roots?: RootExtractionOptions;
}

export interface PipelineResult {
  /** Normalized text */
  normalized: string;
  /** Tokens */
  tokens: string[];
  /** Sentiment if requested */
  sentiment?: SentimentResult;
  /** Entities if requested */
  entities?: ExtractedEntity[];
  /** Roots if requested */
  roots?: RootResult[];
}
