// One-Shot TypeScript Prompt Formula — make.fun entry.
// Writes the reusable prompt formula to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Deterministic: the formula
// is a constant string; no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `FORMULA: ROLE — senior TypeScript engineer shipping [APP] in one pass. INPUT — [FEATURES] on [STACK]. CONSTRAINTS — \`strict: true\`; no \`any\`/\`as\`/\`@ts-ignore\`/\`// eslint-disable\`; all functions typed; all errors handled with typed results, never swallowed; tests for happy + failure paths. GATE — \`npm run build\`, \`npm run lint\`, \`npm test\`: all green, zero warnings, or it is not shipped. PROOF — paste the three outputs, all green with zero warnings, and a per-file change list before saying "done". VARIANTS — drop tests for a spike ([TESTS=off]); add [PERF] for perf-critical paths. If a gate fails, fix and re-run; never relax a gate to pass it.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
