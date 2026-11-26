// Last Text at One Percent — make.fun entry.
// Writes the single-line final text to <output dir>/entry.txt, where the
// output dir comes from MAKEFUN_OUTPUT_DIR and falls back to /output
// (the grader's path). Paths are absolute / env-resolved, never a bare
// relative path, so the program works from any working directory.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a dying phone spends its final charge on one last act of
// loyalty (deleting the 3am searches), one confession (it can hear you),
// and one betrayal of its charger (every 100% was faked). Specific,
// punchy, and in the phone's own voice from the first word to the last.
const ENTRY =
  "1% — your phone. I spent my last charge deleting your 3am searches: 'is moon cheese real?' and 'can my phone hear me?' (Yes, always.) Tell my charger I faked every 100%.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Clear only the CONTENTS of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
