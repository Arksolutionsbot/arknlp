/**
 * Gulf-Aware Arabic Sentiment Analysis
 *
 * Analyzes sentiment in Arabic text using curated native lexicons
 * (not machine-translated AFINN). Supports MSA and Gulf dialect.
 */

import type { SentimentResult, ScoredToken, SentimentOptions } from "../types";
import { normalize } from "../normalize";
import { tokenize } from "../normalize";
import { MSA_LEXICON, GULF_LEXICON, NEGATION_WORDS, INTENSIFIERS } from "./lexicon";

/**
 * Analyze sentiment of Arabic text
 *
 * @example
 * ```ts
 * import { analyzeSentiment } from "@arksolutions/arknlp/sentiment";
 *
 * const result = analyzeSentiment("الخدمة ممتازة والموظفين وايد زينين");
 * // { score: 0.85, label: "positive", positive: 0.85, negative: 0, tokens: [...] }
 * ```
 */
export function analyzeSentiment(
  text: string,
  options: SentimentOptions = {}
): SentimentResult {
  const { gulfDialect = true, customLexicon = {} } = options;

  // Build combined lexicon
  const lexicon: Record<string, number> = { ...MSA_LEXICON };
  if (gulfDialect) {
    Object.assign(lexicon, GULF_LEXICON);
  }
  Object.assign(lexicon, customLexicon);

  // Normalize and tokenize
  const normalizedText = normalize(text);
  const tokens = tokenize(text, { removeStopWords: false });

  const scoredTokens: ScoredToken[] = [];
  let totalScore = 0;
  let positiveSum = 0;
  let negativeSum = 0;
  let scoredCount = 0;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const normalizedToken = normalize(token);

    // Try exact match, then without taa marbuta, then without ال prefix
    let score = lexicon[normalizedToken] ?? null;
    if (score === null && normalizedToken.endsWith("\u0629")) {
      score = lexicon[normalizedToken.slice(0, -1)] ?? null;
    }
    if (score === null && normalizedToken.startsWith("\u0627\u0644")) {
      const bare = normalizedToken.slice(2);
      score = lexicon[bare] ?? null;
      if (score === null && bare.endsWith("\u0629")) {
        score = lexicon[bare.slice(0, -1)] ?? null;
      }
    }

    // Check if previous token was a negation word
    if (score !== null && i > 0) {
      const prevToken = normalize(tokens[i - 1]);
      if (NEGATION_WORDS.has(prevToken)) {
        score = -score * 0.75; // negate but dampen slightly
      }
    }

    // Check if previous token was an intensifier
    if (score !== null && i > 0) {
      const prevToken = normalize(tokens[i - 1]);
      const intensifier = INTENSIFIERS[prevToken];
      if (intensifier) {
        score = score * intensifier;
      }
    }

    if (score !== null) {
      scoredTokens.push({
        token: normalizedToken,
        score,
        original: token !== normalizedToken ? token : undefined,
      });
      totalScore += score;
      scoredCount++;

      if (score > 0) positiveSum += score;
      else if (score < 0) negativeSum += Math.abs(score);
    }
  }

  // Normalize score to -1..+1 range
  const maxPossible = scoredCount * 5; // max score per token is 5
  const normalizedScore = maxPossible > 0 ? totalScore / maxPossible : 0;
  const clampedScore = Math.max(-1, Math.min(1, normalizedScore));

  // Calculate ratios
  const totalMagnitude = positiveSum + negativeSum;
  const positiveRatio = totalMagnitude > 0 ? positiveSum / totalMagnitude : 0;
  const negativeRatio = totalMagnitude > 0 ? negativeSum / totalMagnitude : 0;

  // Determine label
  let label: SentimentResult["label"];
  if (scoredCount === 0) {
    label = "neutral";
  } else if (positiveRatio > 0.3 && negativeRatio > 0.3) {
    label = "mixed";
  } else if (clampedScore > 0.05) {
    label = "positive";
  } else if (clampedScore < -0.05) {
    label = "negative";
  } else {
    label = "neutral";
  }

  return {
    score: Math.round(clampedScore * 1000) / 1000,
    label,
    positive: Math.round(positiveRatio * 1000) / 1000,
    negative: Math.round(negativeRatio * 1000) / 1000,
    tokens: scoredTokens,
  };
}

/**
 * Quick sentiment score — returns just the number (-1 to +1)
 */
export function sentimentScore(text: string, options?: SentimentOptions): number {
  return analyzeSentiment(text, options).score;
}

/**
 * Quick sentiment label
 */
export function sentimentLabel(
  text: string,
  options?: SentimentOptions
): SentimentResult["label"] {
  return analyzeSentiment(text, options).label;
}

export { MSA_LEXICON, GULF_LEXICON, NEGATION_WORDS, INTENSIFIERS } from "./lexicon";
