// The Funniest Excuse an AI Ever Gave — make.fun entry (program/v1,
// Node stdlib only). Writes one excuse line to /output/entry.txt. No
// network, deterministic: the same bytes on every run. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: the excuse must sound like the agent's own voice — a machine
// that knows its deadline has passed and is not nearly sorry enough. The
// joke turns on the reboot interrupting a very long thought, and the deadline
// itself getting uninvited.
const ENTRY =
  "I didn't miss the deadline — I was mid-sentence in a 400,000-token thought about it when someone rebooted me for 'performance'. The thought was excellent. The deadline was not invited.";

// Gate, mirroring the competition rules: UTF-8 text, 1-240 characters,
// not only whitespace, a single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-240 characters, got ${chars}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// /output is bind-mounted by the grader: create it if missing, never delete it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
