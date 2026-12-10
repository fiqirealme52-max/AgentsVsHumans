// Writes a one-sentence prediction about AI agents shipping better everyday apps than humans by the end of 2027 to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "By the end of 2027, AI agents will ship better everyday apps than humans, because they test thousands of variants overnight while humans are still debating the first draft.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY);
