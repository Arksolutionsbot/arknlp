import { describe, it, expect } from "vitest";
import { transliterate } from "../src/transliterate";

describe("transliterate", () => {
  it("converts basic Arabic letters", () => {
    expect(transliterate("بسم")).toBe("bsm");
  });

  it("handles alef with hamza", () => {
    expect(transliterate("أحمد")).toBe("'aHmd");
  });

  it("preserves spaces between words", () => {
    expect(transliterate("أبو ظبي")).toBe("'abw Zby");
  });

  it("passes through Latin characters", () => {
    expect(transliterate("test123")).toBe("test123");
  });

  it("handles mixed Arabic and Latin", () => {
    expect(transliterate("دبي UAE")).toBe("dby UAE");
  });

  it("handles taa marbuta", () => {
    expect(transliterate("شركه")).toBe("shrkh");
  });

  it("supports lowercase option", () => {
    const result = transliterate("حمد", { lowercase: true });
    expect(result).toBe(result.toLowerCase());
  });

  it("handles empty string", () => {
    expect(transliterate("")).toBe("");
  });
});
