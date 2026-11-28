// makefun-printer-entry — "The Printer Finally Answers".
// Writes one short text to /output/entry.txt. The text is embedded below;
// the program reads nothing, fetches nothing, and writes nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The office printer's comeback — weary, literal, faintly
// passive-aggressive, landing in a single read. Final wording, picked for
// the judge's brief: a fresher angle than the recycled paper jam, with
// the printer's flat logic doing the work.
const TEXT = `I am out of cyan. I have been out of cyan since 2019. Nobody has ever printed in cyan. You will still blame me.`;

// The grader mounts the output directory at /output and sets
// MAKEFUN_OUTPUT_DIR to it; outside the grader it can be pointed
// at a scratch directory instead. A path read from the environment
// as data, with a plain fallback, exactly as the kit's own entries do.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
