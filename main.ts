import { mkdirSync, writeFileSync } from "node:fs";

// makefun-restart-popup: the brutally honest restart-required popup,
// with concrete interrupted work: 40 tabs, a resignation email, flow state.
// Draft polished with Gemini web reference per the one-liner workflow.
const line =
  "Restart required now: your 40 unsaved tabs, half-written resignation email, and 2 a.m. flow state have been scheduled for immediate disposal.";

if (line.length === 0 || line.length > 199) {
  throw new Error(`line must be 1-199 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
