/**
 * Unified NLP Pipeline
 *
 * Chain normalization, tokenization, sentiment, entity extraction,
 * and root extraction in a single call.
 */

import type { PipelineOptions, PipelineResult } from "./types";
import { normalize, tokenize } from "./normalize";
import { analyzeSentiment } from "./sentiment";
import { extractEntities } from "./entities";
import { extractRoots } from "./roots";

/**
 * Run the full NLP pipeline on Arabic text
 *
 * @example
 * ```ts
 * import { pipeline } from "@arksolutions/arknlp";
 *
 * const result = pipeline("الخدمة ممتازة! رقمي 784-1990-1234567-1", {
 *   sentiment: { gulfDialect: true },
 *   entities: { types: ["emirates_id"] },
 *   roots: {},
 * });
 *
 * console.log(result.sentiment?.label);  // "positive"
 * console.log(result.entities);          // [{ type: "emirates_id", ... }]
 * ```
 */
export function pipeline(
  text: string,
  options: PipelineOptions = {}
): PipelineResult {
  // Always normalize and tokenize
  const normalized = normalize(text, options.normalize);
  const tokens = tokenize(text, options.tokenize);

  const result: PipelineResult = {
    normalized,
    tokens,
  };

  // Optional: sentiment analysis
  if (options.sentiment !== undefined) {
    result.sentiment = analyzeSentiment(text, options.sentiment);
  }

  // Optional: entity extraction
  if (options.entities !== undefined) {
    result.entities = extractEntities(text, options.entities);
  }

  // Optional: root extraction
  if (options.roots !== undefined) {
    result.roots = extractRoots(normalized, options.roots);
  }

  return result;
}
