import { describe, it, expect } from "vitest";
import { normalize, tokenize, isArabic, arabicRatio } from "../src/normalize";

describe("Normalization", () => {
  it("removes tashkeel", () => {
    expect(normalize("الْعَرَبِيَّةُ")).toBe("العربية");
  });

  it("removes tatweel", () => {
    expect(normalize("عـــربـــي")).toBe("عربي");
  });

  it("normalizes alef variants", () => {
    expect(normalize("إسلام")).toBe("اسلام");
    expect(normalize("أحمد")).toBe("احمد");
    expect(normalize("آمال")).toBe("امال");
  });

  it("normalizes hamza on carriers", () => {
    expect(normalize("مسؤول")).toBe("مسوول");
    expect(normalize("مئة")).toBe("مية"); // waw/yaa hamza
  });

  it("normalizes taa marbuta when enabled", () => {
    expect(normalize("مدرسة", { normalizeTaaMarbouta: true })).toBe("مدرسه");
    // Default: not normalized
    expect(normalize("مدرسة")).toBe("مدرسة");
  });

  it("converts Eastern Arabic digits", () => {
    expect(normalize("٣٫١٤")).toBe("3.14");
    expect(normalize("٢٠٢٤")).toBe("2024");
  });

  it("collapses whitespace", () => {
    expect(normalize("  مرحبا   بالعالم  ")).toBe("مرحبا بالعالم");
  });

  it("removes punctuation when enabled", () => {
    expect(normalize("مرحباً، كيف حالك؟", { removePunctuation: true })).toBe(
      "مرحبا كيف حالك"
    );
  });

  it("handles mixed Arabic and English", () => {
    expect(normalize("Hello مرحباً World")).toBe("Hello مرحبا World");
  });
});

describe("Tokenization", () => {
  it("splits Arabic text into tokens", () => {
    const tokens = tokenize("مرحبا بالعالم العربي");
    expect(tokens).toEqual(["مرحبا", "بالعالم", "العربي"]);
  });

  it("removes stop words", () => {
    const tokens = tokenize("هذا هو الكتاب في المكتبة", {
      removeStopWords: true,
    });
    expect(tokens).not.toContain("هذا");
    expect(tokens).not.toContain("هو");
    expect(tokens).not.toContain("في");
  });

  it("handles punctuation in tokenization", () => {
    const tokens = tokenize("مرحبا، كيف الحال؟");
    expect(tokens).toContain("مرحبا");
    expect(tokens).toContain("كيف");
    expect(tokens).toContain("الحال");
  });
});

describe("Utilities", () => {
  it("detects Arabic text", () => {
    expect(isArabic("مرحبا")).toBe(true);
    expect(isArabic("Hello")).toBe(false);
    expect(isArabic("Hello مرحبا")).toBe(true);
  });

  it("calculates Arabic ratio", () => {
    expect(arabicRatio("مرحبا بالعالم")).toBe(1);
    expect(arabicRatio("Hello World")).toBe(0);
    expect(arabicRatio("Hello مرحبا")).toBe(0.5);
    expect(arabicRatio("")).toBe(0);
  });
});
