# ArkNLP — Arabic NLP Toolkit for the Gulf

> TypeScript-first. Zero dependencies. Built for UAE & Gulf applications.

## What You Get

- **UAE Entity Extraction** — Emirates ID, TRN, IBAN, phone numbers, license plates
- **Arabic Text Normalization** — tashkeel, alef, hamza, digit conversion, tokenization
- **Gulf Sentiment Analysis** — curated Arabic lexicon (not translated AFINN), dialect-aware
- **Root Extraction** — morphological root extraction with 20+ Arabic patterns (awzan)
- **Unified Pipeline** — chain everything in one call

## Install

```bash
npm install @arksolutions/arknlp
```

## Quick Example

```ts
import { pipeline } from "@arksolutions/arknlp";

const result = pipeline("الخدمة ممتازة! رقمي 784-1990-1234567-1", {
  sentiment: { gulfDialect: true },
  entities: { types: ["emirates_id"] },
  roots: {},
});

result.sentiment?.label;  // "positive"
result.entities;           // [{ type: "emirates_id", ... }]
```

## Tree-Shakeable

```ts
// Only import what you need
import { extractEntities } from "@arksolutions/arknlp/entities";
import { analyzeSentiment } from "@arksolutions/arknlp/sentiment";
import { normalize } from "@arksolutions/arknlp/normalize";
import { extractRoot } from "@arksolutions/arknlp/roots";
```

## License

MIT — [Ark Solutions](https://arksolutionsglobal.com)
