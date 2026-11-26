// Texts From Your Future Self — make.fun entry.
// Writes one text message from the writer's future self to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). The message is the whole entry: it must
// read as a text arriving on a phone, no setup outside it.
// Winner of the 19-candidate screen in SCREENING.md (C9, 23/25): the final
// clause reframes the entire message — the text you are reading is itself the
// 7th failed warning.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The line lives in this file; the entrypoint resolves nothing from process.cwd().
const here = dirname(fileURLToPath(import.meta.url));
void here;

const LINE =
  "Future you. Don't microwave the fish on Tuesday. Karen from HR still tells the story in 2029, and the office calls you 'Cod' now. I've sent this warning 6 times. This text is the 7th.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
