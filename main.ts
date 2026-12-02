import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 117 chars / 22 words — inside the 180-char, ~25-word gate.
// The line must land as a food opinion, not a complaint about behaviour.
const line =
  "Putting ketchup on a steak isn't a preference, it's a confession that you ordered the wrong meal and need to hide it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
