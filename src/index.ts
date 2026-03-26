/**
 * ArkNLP — Arabic & Gulf NLP Toolkit
 *
 * TypeScript-first, zero-dependency Arabic text processing library
 * with UAE-specific entity extraction and Gulf dialect support.
 *
 * @author Ark Solutions
 * @license MIT
 */

// Core pipeline
export { pipeline } from "./pipeline";

// Entity extraction
export {
  extractEntities,
  validateEmiratesId,
  validateTRN,
  validateIBAN,
} from "./entities";

// Normalization & tokenization
export {
  normalize,
  tokenize,
  isArabic,
  arabicRatio,
  STOP_WORDS,
} from "./normalize";

// Sentiment analysis
export {
  analyzeSentiment,
  sentimentScore,
  sentimentLabel,
} from "./sentiment";

// Root extraction
export { extractRoot, extractRoots } from "./roots";

// Transliteration
export { transliterate } from "./transliterate";

// Types
export type {
  EntityType,
  ExtractedEntity,
  EntityExtractionOptions,
  NormalizeOptions,
  TokenizeOptions,
  SentimentResult,
  ScoredToken,
  SentimentOptions,
  RootResult,
  RootExtractionOptions,
  PipelineOptions,
  PipelineResult,
  TransliterateOptions,
} from "./types";
