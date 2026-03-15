import { describe, it, expect } from "vitest";
import { extractRoot, extractRoots } from "../src/roots";

describe("Root Extraction", () => {
  describe("Dictionary lookup", () => {
    it("finds root for known word", () => {
      const result = extractRoot("كتاب");
      expect(result.root).toBe("كتب");
      expect(result.confidence).toBeGreaterThanOrEqual(0.9);
    });

    it("finds root for مكتبة", () => {
      const result = extractRoot("مكتبة");
      expect(result.root).toBe("كتب");
    });

    it("finds root for تعليم", () => {
      const result = extractRoot("تعليم");
      expect(result.root).toBe("علم");
    });

    it("finds root for استخدام", () => {
      const result = extractRoot("استخدام");
      expect(result.root).toBe("خدم");
    });
  });

  describe("Pattern matching", () => {
    it("handles Form VII - انفعل", () => {
      // The word should match the انفعل pattern after normalization
      const result = extractRoot("انكسر");
      expect(result.root).toBe("كسر");
      expect(result.confidence).toBeGreaterThan(0.5);
    });

    it("handles Form X - استفعل", () => {
      const result = extractRoot("استغفر");
      expect(result.root).toBe("غفر");
      expect(result.confidence).toBeGreaterThan(0.7);
    });
  });

  describe("Affix stripping", () => {
    it("strips common prefixes", () => {
      const result = extractRoot("والكتاب");
      expect(result.root).toBe("كتب");
    });
  });

  describe("extractRoots (batch)", () => {
    it("processes multiple words", () => {
      const results = extractRoots("كتاب العلم مفيد");
      expect(results.length).toBe(3);
      expect(results[0].root).toBe("كتب");
      expect(results[1].root).toBe("علم");
    });

    it("skips non-Arabic words", () => {
      const results = extractRoots("Hello كتاب World");
      expect(results.length).toBe(1);
      expect(results[0].root).toBe("كتب");
    });
  });

  describe("Edge cases", () => {
    it("handles 3-letter words as potential roots", () => {
      const result = extractRoot("كتب");
      expect(result.root).toBe("كتب");
    });

    it("returns low confidence for unknown patterns", () => {
      const result = extractRoot("اشبلعطمخ");
      expect(result.confidence).toBeLessThan(0.5);
    });
  });
});
