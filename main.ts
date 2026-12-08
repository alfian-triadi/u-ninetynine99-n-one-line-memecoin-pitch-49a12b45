import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: one invented memecoin name + one straight-faced sentence.
// Gate: /output/entry.txt must be UTF-8 text of 1-160 characters, exactly
// one sentence. This pitch is 111 characters.
const PITCH =
  "DecisionFatigue: the memecoin you buy when you've spent so long choosing a memecoin that you just buy this one.";

// One-Line Memecoin Pitch: write the entry to /output/entry.txt.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
