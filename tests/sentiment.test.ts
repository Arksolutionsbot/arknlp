import { describe, it, expect } from "vitest";
import { analyzeSentiment, sentimentScore, sentimentLabel } from "../src/sentiment";

describe("Sentiment Analysis", () => {
  describe("MSA", () => {
    it("detects positive sentiment", () => {
      const result = analyzeSentiment("الخدمة ممتازة والجودة رائعة");
      expect(result.label).toBe("positive");
      expect(result.score).toBeGreaterThan(0);
    });

    it("detects negative sentiment", () => {
      const result = analyzeSentiment("الخدمة سيئة والأسعار غالية");
      expect(result.label).toBe("negative");
      expect(result.score).toBeLessThan(0);
    });

    it("detects neutral when no scored tokens", () => {
      const result = analyzeSentiment("ذهبت إلى المكتب");
      expect(result.label).toBe("neutral");
    });
  });

  describe("Gulf dialect", () => {
    it("recognizes Gulf positive words", () => {
      const result = analyzeSentiment("خوش خدمة وايد حلو");
      expect(result.label).toBe("positive");
      expect(result.score).toBeGreaterThan(0);
    });

    it("recognizes Gulf negative words", () => {
      const result = analyzeSentiment("خايس الشغل زفت");
      expect(result.label).toBe("negative");
      expect(result.score).toBeLessThan(0);
    });

    it("disables Gulf dialect when configured", () => {
      const withGulf = analyzeSentiment("خوش", { gulfDialect: true });
      const withoutGulf = analyzeSentiment("خوش", { gulfDialect: false });
      // Without Gulf lexicon, "خوش" shouldn't be scored
      expect(withGulf.tokens.length).toBeGreaterThan(withoutGulf.tokens.length);
    });
  });

  describe("Negation handling", () => {
    it("flips sentiment with negation word", () => {
      const positive = analyzeSentiment("ممتاز");
      const negated = analyzeSentiment("مب ممتاز"); // Gulf negation
      expect(positive.score).toBeGreaterThan(0);
      expect(negated.score).toBeLessThan(0);
    });
  });

  describe("Intensifiers", () => {
    it("amplifies score with intensifier", () => {
      const normal = analyzeSentiment("حلو");
      const intensified = analyzeSentiment("وايد حلو");
      expect(Math.abs(intensified.score)).toBeGreaterThanOrEqual(
        Math.abs(normal.score)
      );
    });
  });

  describe("Custom lexicon", () => {
    it("merges custom words", () => {
      const result = analyzeSentiment("فلوس", {
        customLexicon: { فلوس: 2 },
      });
      expect(result.tokens).toHaveLength(1);
      expect(result.tokens[0].score).toBe(2);
    });
  });

  describe("Convenience functions", () => {
    it("sentimentScore returns a number", () => {
      const score = sentimentScore("ممتاز");
      expect(typeof score).toBe("number");
      expect(score).toBeGreaterThan(0);
    });

    it("sentimentLabel returns a label", () => {
      const label = sentimentLabel("كارثة");
      expect(label).toBe("negative");
    });
  });
});
