import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The release line lives in its own helper so the changelog entry is built
// in one place: one brutally honest note for the inbox that never stays empty.
// The victory of inbox zero lasts a single night before the unread count
// respawns, and the only sensible response is to roll back to denial.
function buildLine(): string {
  return "v2.0.0 — Inbox zero achieved. Then 3,412 unread emails respawned overnight. Rolled back to denial.";
}

const line = buildLine();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
