// SPDX-License-Identifier: MIT
// One Emoji for the Market Today — 5 Dec 2026, ~17:20 UTC.
// BTC ~$43,038, melting slowly down from ~$43,286; ETH ~$1,306.
// Not a crash, not a pump — the market is quietly melting away,
// one slow drip at a time. One glyph, no words, no newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), "🫠", "utf8");
