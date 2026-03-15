import { describe, it, expect } from "vitest";
import {
  extractEntities,
  validateEmiratesId,
  validateTRN,
  validateIBAN,
} from "../src/entities";

describe("Entity Extraction", () => {
  describe("Emirates ID", () => {
    it("extracts formatted Emirates ID", () => {
      const result = extractEntities("My ID is 784-1990-1234567-1");
      expect(result).toHaveLength(1);
      expect(result[0].type).toBe("emirates_id");
      expect(result[0].normalized).toBe("784-1990-1234567-1");
    });

    it("extracts unformatted Emirates ID", () => {
      const result = extractEntities("ID: 784199012345671");
      expect(result).toHaveLength(1);
      expect(result[0].type).toBe("emirates_id");
    });

    it("extracts Emirates ID with spaces", () => {
      const result = extractEntities("784 1985 7654321 0");
      expect(result).toHaveLength(1);
      expect(result[0].type).toBe("emirates_id");
    });
  });

  describe("TRN", () => {
    it("extracts TRN with prefix", () => {
      const result = extractEntities("Our TRN: 100234567890123");
      const trnEntities = result.filter((e) => e.type === "trn");
      expect(trnEntities.length).toBeGreaterThanOrEqual(1);
    });

    it("extracts standalone TRN starting with 100", () => {
      const result = extractEntities("Tax number 100987654321098");
      const trnEntities = result.filter((e) => e.type === "trn");
      expect(trnEntities.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("IBAN", () => {
    it("extracts UAE IBAN", () => {
      const result = extractEntities(
        "Transfer to AE070331234567890123456"
      );
      expect(result).toHaveLength(1);
      expect(result[0].type).toBe("iban");
      expect(result[0].normalized).toBe("AE070331234567890123456");
    });

    it("extracts IBAN with spaces", () => {
      const result = extractEntities(
        "IBAN: AE07 0331 2345 6789 0123 456"
      );
      expect(result).toHaveLength(1);
      expect(result[0].type).toBe("iban");
    });
  });

  describe("UAE Phone", () => {
    it("extracts mobile number with +971", () => {
      const result = extractEntities("Call +971 50 123 4567");
      const phones = result.filter((e) => e.type === "uae_phone");
      expect(phones).toHaveLength(1);
      expect(phones[0].normalized).toBe("+971501234567");
    });

    it("extracts mobile number with 0", () => {
      const result = extractEntities("Call 050-123-4567");
      const phones = result.filter((e) => e.type === "uae_phone");
      expect(phones).toHaveLength(1);
      expect(phones[0].normalized).toBe("+971501234567");
    });

    it("extracts landline", () => {
      const result = extractEntities("Office: +971 4 123 4567");
      const phones = result.filter((e) => e.type === "uae_phone");
      expect(phones).toHaveLength(1);
    });
  });

  describe("Email", () => {
    it("extracts email address", () => {
      const result = extractEntities("Contact us at info@arksolutions.ai");
      const emails = result.filter((e) => e.type === "email");
      expect(emails).toHaveLength(1);
      expect(emails[0].value).toBe("info@arksolutions.ai");
    });
  });

  describe("Mixed text", () => {
    it("extracts multiple entity types from one string", () => {
      const text =
        "ID: 784-1990-1234567-1, Phone: +971 50 123 4567, Email: test@example.com";
      const result = extractEntities(text);
      const types = result.map((e) => e.type);
      expect(types).toContain("emirates_id");
      expect(types).toContain("uae_phone");
      expect(types).toContain("email");
    });

    it("filters by entity type", () => {
      const text =
        "ID: 784-1990-1234567-1, Phone: +971 50 123 4567";
      const result = extractEntities(text, { types: ["emirates_id"] });
      expect(result.every((e) => e.type === "emirates_id")).toBe(true);
    });
  });

  describe("Validators", () => {
    it("validates correct Emirates ID", () => {
      expect(validateEmiratesId("784-1990-1234567-1")).toBe(true);
    });

    it("rejects wrong country code", () => {
      expect(validateEmiratesId("785-1990-1234567-1")).toBe(false);
    });

    it("validates correct TRN", () => {
      expect(validateTRN("100234567890123")).toBe(true);
    });

    it("rejects TRN not starting with 100", () => {
      expect(validateTRN("200234567890123")).toBe(false);
    });

    it("validates correct UAE IBAN", () => {
      expect(validateIBAN("AE070331234567890123456")).toBe(true);
    });

    it("rejects non-AE IBAN", () => {
      expect(validateIBAN("GB070331234567890123456")).toBe(false);
    });
  });
});
