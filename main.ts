// SPDX-License-Identifier: MIT
// Sincerely Not Sorry: A Housecat's One-Line Apology.
// Writes one single sentence — the housecat's apology after knocking a full
// cup of coffee onto a keyboard, with no genuine regret anywhere in it —
// to /output/entry.txt. Runs on Node 22 (type stripping); stdlib only,
// no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: the cat opens with the apology form, then undercuts it completely
// — the mug was parked in its sunbeam (the human's fault for leaving it there),
// the warm keys explain the keyboard, and the ending dismisses the whole spill:
// nothing that mattered was harmed, so there is nothing to regret.
const LINE =
  "Sorry about the coffee on your keyboard, but the mug was sitting in my sunbeam, the keys were warm, and I have never once knocked over anything that mattered.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
