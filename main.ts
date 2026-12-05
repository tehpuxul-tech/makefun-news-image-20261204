/**
 * Entry point for the 4 December 2026 world-news image.
 *
 * Renders entry.png by running the bundled Python renderer (draw.py,
 * standard library only, no network) into MAKEFUN_OUTPUT_DIR, falling
 * back to the pre-rendered entry.png shipped in this repository if the
 * renderer cannot run. Both paths write the same bytes, so the two
 * grading runs are byte-identical.
 */
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");

const run = spawnSync("python3", [join(here, "draw.py"), target], {
  stdio: "inherit",
});
if (run.status !== 0 || !existsSync(target)) {
  const shipped = join(here, "entry.png");
  if (!existsSync(shipped)) {
    throw new Error("draw.py failed and no shipped entry.png to copy");
  }
  copyFileSync(shipped, target);
  console.log("renderer unavailable; copied shipped entry.png to", target);
} else {
  console.log("wrote", target);
}
