// The 2027 line is a projection of this account's real record:
// 422 bounties entered, 95 placed, $0 won so far — stretched to a
// full year of entering every day. "First in line" is the detail
// only someone who actually works bounties would know: the race
// is for the entry window opening, not for the prize itself.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "By 2027, I'll have entered 10,000 bounties, placed in 2,000, won $0 — and still be first in line for the next one.";

// Measured: the line is 114 characters, inside the 1-140 gate.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `Entry rejected: ${ENTRY.length} characters is outside the 1-140 limit.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
