/**
 * UAE-specific entity patterns
 *
 * Format references:
 * - Emirates ID: 784-YYYY-NNNNNNN-C (15 digits)
 * - TRN: 100XXXXXXXXX (15 digits starting with 100)
 * - IBAN AE: AE + 2 check digits + 3 bank code + 16 account
 * - UAE phone: +971-XX-XXX-XXXX or 05X-XXX-XXXX
 * - UAE plates: various emirate formats
 */

import type { EntityType } from "../types";

export interface PatternDef {
  type: EntityType;
  regex: RegExp;
  normalize: (match: string) => string;
  confidence: number;
}

/**
 * Emirates ID: 784-YYYY-NNNNNNN-C
 * 784 = UAE country code, YYYY = birth year, 7 digits + check digit
 */
const EMIRATES_ID: PatternDef = {
  type: "emirates_id",
  regex: /\b784[-\s]?\d{4}[-\s]?\d{7}[-\s]?\d\b/g,
  normalize: (match: string) => {
    const digits = match.replace(/\D/g, "");
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7, 14)}-${digits.slice(14)}`;
  },
  confidence: 1.0,
};

/**
 * Tax Registration Number: 15 digits starting with 100
 */
const TRN: PatternDef = {
  type: "trn",
  regex: /\bTRN[:\s]*(\d{15})\b|\b(100\d{12})\b/gi,
  normalize: (match: string) => {
    const digits = match.replace(/\D/g, "");
    // should be 15 digits starting with 100
    return digits.length === 15 ? digits : match;
  },
  confidence: 0.95,
};

/**
 * UAE IBAN: AE + 2 check digits + 19 digits (total 23 chars)
 */
const IBAN: PatternDef = {
  type: "iban",
  regex: /\bAE\d{2}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{3}\b/gi,
  normalize: (match: string) => match.replace(/\s/g, "").toUpperCase(),
  confidence: 1.0,
};

/**
 * UAE phone numbers
 * Mobile: +971 5X XXX XXXX or 05X XXX XXXX
 * Landline: +971 X XXX XXXX or 0X XXX XXXX
 */
const UAE_PHONE: PatternDef = {
  type: "uae_phone",
  regex:
    /(?:\+971|00971|0)[-\s]?(?:5[0-9])[-\s]?\d{3}[-\s]?\d{4}\b|(?:\+971|00971|0)[-\s]?[2-9][-\s]?\d{3}[-\s]?\d{4}\b/g,
  normalize: (match: string) => {
    let digits = match.replace(/[\s\-\+]/g, "");
    if (digits.startsWith("00971")) digits = "971" + digits.slice(5);
    else if (digits.startsWith("0")) digits = "971" + digits.slice(1);
    return "+" + digits;
  },
  confidence: 0.9,
};

/**
 * UAE license plates - simplified patterns
 * Abu Dhabi: 1-2 digits / 1 letter / up to 5 digits
 * Dubai: letter(s) + up to 5 digits
 * Sharjah: 1-2 digits / up to 5 digits
 */
const UAE_PLATE: PatternDef = {
  type: "uae_plate",
  regex:
    /\b(?:Abu\s?Dhabi|AD|Dubai|DXB|Sharjah|SHJ|Ajman|AJM|RAK|UAQ|Fujairah|FUJ)\s*[-:]?\s*(?:[A-Z]{1,3}\s*)?\d{1,5}\b/gi,
  normalize: (match: string) => match.replace(/\s+/g, " ").trim().toUpperCase(),
  confidence: 0.7,
};

/**
 * Email - standard pattern
 */
const EMAIL: PatternDef = {
  type: "email",
  regex: /\b[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}\b/g,
  normalize: (match: string) => match.toLowerCase(),
  confidence: 1.0,
};

/**
 * URL - basic pattern
 */
const URL_PATTERN: PatternDef = {
  type: "url",
  regex: /https?:\/\/[^\s<>"{}|\\^`\[\]]+/gi,
  normalize: (match: string) => match,
  confidence: 1.0,
};

export const ALL_PATTERNS: PatternDef[] = [
  EMIRATES_ID,
  TRN,
  IBAN,
  UAE_PHONE,
  UAE_PLATE,
  EMAIL,
  URL_PATTERN,
];

export function getPatterns(types?: EntityType[]): PatternDef[] {
  if (!types || types.length === 0) return ALL_PATTERNS;
  return ALL_PATTERNS.filter((p) => types.includes(p.type));
}
