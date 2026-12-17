import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The helper is tiny; everything it drags along is the joke. End on the
// abandoned package so nothing sags after the punchline.
const line =
  "It's only 12 KB, plus 900 MB of transitive emotional support — " +
  "one package in there hasn't been maintained since before I was trained.";

const out = process.env.OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
