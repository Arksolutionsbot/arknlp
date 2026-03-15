/**
 * UAE Entity Extraction
 *
 * Extracts structured entities from Arabic and English text:
 * Emirates ID, TRN, IBAN, UAE phone numbers, license plates, emails, URLs
 */

import type { ExtractedEntity, EntityExtractionOptions } from "../types";
import { getPatterns } from "./patterns";

/**
 * Extract UAE-specific entities from text
 *
 * @example
 * ```ts
 * import { extractEntities } from "@arksolutions/arknlp/entities";
 *
 * const entities = extractEntities("My ID is 784-1990-1234567-1 and TRN 100234567890123");
 * // [
 * //   { type: "emirates_id", value: "784-1990-1234567-1", normalized: "784-1990-1234567-1", ... },
 * //   { type: "trn", value: "100234567890123", normalized: "100234567890123", ... }
 * // ]
 * ```
 */
export function extractEntities(
  text: string,
  options: EntityExtractionOptions = {}
): ExtractedEntity[] {
  const { types, normalize = true } = options;
  const patterns = getPatterns(types);
  const results: ExtractedEntity[] = [];

  for (const pattern of patterns) {
    // Reset regex lastIndex for each run
    const regex = new RegExp(pattern.regex.source, pattern.regex.flags);
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      const value = match[0];

      // For TRN pattern, the actual value might be in a capture group
      let actualValue = value;
      if (pattern.type === "trn" && (match[1] || match[2])) {
        actualValue = match[1] || match[2];
      }

      const entity: ExtractedEntity = {
        type: pattern.type,
        value: actualValue,
        start: match.index,
        end: match.index + match[0].length,
        confidence: pattern.confidence,
      };

      if (normalize) {
        entity.normalized = pattern.normalize(actualValue);
      }

      results.push(entity);
    }
  }

  // Sort by position in text
  results.sort((a, b) => a.start - b.start);

  return results;
}

/**
 * Validate a single Emirates ID string
 */
export function validateEmiratesId(id: string): boolean {
  const digits = id.replace(/\D/g, "");
  if (digits.length !== 15) return false;
  if (!digits.startsWith("784")) return false;

  const year = parseInt(digits.slice(3, 7), 10);
  if (year < 1900 || year > 2030) return false;

  return true;
}

/**
 * Validate a TRN (Tax Registration Number)
 */
export function validateTRN(trn: string): boolean {
  const digits = trn.replace(/\D/g, "");
  return digits.length === 15 && digits.startsWith("100");
}

/**
 * Validate a UAE IBAN
 * Basic format check — does not verify check digits (mod 97)
 */
export function validateIBAN(iban: string): boolean {
  const clean = iban.replace(/\s/g, "").toUpperCase();
  if (!clean.startsWith("AE")) return false;
  if (clean.length !== 23) return false;
  // All chars after "AE" must be digits
  return /^AE\d{21}$/.test(clean);
}

export { getPatterns } from "./patterns";
export type { PatternDef } from "./patterns";
