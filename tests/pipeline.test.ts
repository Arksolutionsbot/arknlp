import { describe, it, expect } from "vitest";
import { pipeline } from "../src/pipeline";

describe("Pipeline", () => {
  it("returns normalized text and tokens", () => {
    const result = pipeline("الإسْلَامُ دِينُ السَّلَامِ");
    expect(result.normalized).toBe("الاسلام دين السلام");
    expect(result.tokens.length).toBeGreaterThan(0);
  });

  it("includes sentiment when requested", () => {
    const result = pipeline("الخدمة ممتازة", { sentiment: {} });
    expect(result.sentiment).toBeDefined();
    expect(result.sentiment!.label).toBe("positive");
  });

  it("includes entities when requested", () => {
    const result = pipeline("رقم الهوية 784-1990-1234567-1", {
      entities: {},
    });
    expect(result.entities).toBeDefined();
    expect(result.entities!.length).toBeGreaterThan(0);
    expect(result.entities![0].type).toBe("emirates_id");
  });

  it("includes roots when requested", () => {
    const result = pipeline("كتابة جميلة", { roots: {} });
    expect(result.roots).toBeDefined();
    expect(result.roots!.length).toBeGreaterThan(0);
  });

  it("runs full pipeline with all options", () => {
    const result = pipeline(
      "الخدمة ممتازة! رقمي 784-1990-1234567-1",
      {
        sentiment: { gulfDialect: true },
        entities: { types: ["emirates_id"] },
        roots: {},
      }
    );

    expect(result.normalized).toBeDefined();
    expect(result.tokens.length).toBeGreaterThan(0);
    expect(result.sentiment).toBeDefined();
    expect(result.entities).toBeDefined();
    expect(result.roots).toBeDefined();
  });

  it("skips optional steps when not configured", () => {
    const result = pipeline("مرحبا بالعالم");
    expect(result.sentiment).toBeUndefined();
    expect(result.entities).toBeUndefined();
    expect(result.roots).toBeUndefined();
  });
});
