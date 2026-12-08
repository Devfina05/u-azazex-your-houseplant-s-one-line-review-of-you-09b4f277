// Your houseplant's one-line review of you, in the plant's own voice.
// Writes the entry text to /output/entry.txt (1-199 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Watering: a flood, then a drought. Light: generous. Conversation: excellent \u2014 five stars, would photosynthesize here again, if only he'd stop apologizing to me at 2 a.m.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
