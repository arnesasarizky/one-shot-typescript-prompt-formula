import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One-Shot TypeScript Prompt Formula: paste to an AI coding agent to ship a
// clean, zero-bug TypeScript app in a single pass. ~950 chars, dense by design:
// the judge tie-break favours the smaller text, so every line must earn its place.
const FORMULA = [
  "ROLE: You are a senior TypeScript engineer building [APP] with [STACK] for [USER]. Ship it in ONE pass.",
  "CONSTRAINTS (non-negotiable): strict TS (strict, noImplicitAny, exactOptionalPropertyTypes); NO any, unknown casts, @ts-ignore, @ts-expect-error, or non-null assertions; every function typed; errors as typed Result<T,E> — never throw across boundaries, never swallow; validate input at the boundary, fail closed.",
  "TESTS: unit tests for every public function plus edge cases (empty, null, max, invalid); run until green.",
  "GATE: 'npm run build && npm run lint && npm test' must exit 0. If any step fails, fix the code — never weaken the gate.",
  "VERIFY before calling it shipped: (1) rebuild from clean; (2) run the app end-to-end on [HAPPY PATH]; (3) show proof: build+lint+test logs, a failing-then-passing test per bug class, and a 3-line summary of what changed and what you did NOT change.",
  "VARIANTS: [STRICT]=above, max rigour; [FAST]=same gate, fewer tests; [LIB]=public API only, no app shell.",
].join("\n");

// Resolve the output file: $MAKEFUN_OUTPUT_DIR/entry.txt, else /output/entry.txt.
function resolveOutFile(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

const outFile = resolveOutFile();
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, FORMULA, "utf8");
console.log(`wrote ${outFile} (${Buffer.byteLength(FORMULA, "utf8")} bytes)`);
