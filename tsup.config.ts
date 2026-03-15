import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "entities/index": "src/entities/index.ts",
    "normalize/index": "src/normalize/index.ts",
    "sentiment/index": "src/sentiment/index.ts",
    "roots/index": "src/roots/index.ts",
  },
  format: ["cjs", "esm"],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  treeshake: true,
});
