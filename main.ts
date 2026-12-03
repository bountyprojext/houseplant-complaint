// The Houseplant's Complaint, One Line
// make.fun bounty: u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
//
// The entry is a single text message a houseplant sends its owner after a
// week without water. The program is deterministic and self-contained: it
// writes one crafted line to /output/entry.txt (OUTPUT_DIR may override the
// directory for local testing). No network, no randomness, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. 15 words, 86 characters, one line.
// Chosen for the house judge's brief: a dry, deadpan accusation in the
// plant's own voice, with a specific, vivid twist (the leaves filing for
// separation) and the strongest word ("separation") at the end. No
// photosynthesis joke, no drama-queen bit, no "water me" plea.
const ENTRY =
  "You watered me once and called it a relationship. My leaves have filed for separation.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
