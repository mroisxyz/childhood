// Say hello to the remembered kitchen; this batch keeps one small memory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The slot held the old radio; the orders of that evening were unhurried.
const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

const memory = "Grandma's kitchen at dusk: rice steaming, the radio low, and no one checking a clock.";
const target = join(outDir, "entry.txt");
writeFileSync(target, memory, { encoding: "utf8" });

console.log(Buffer.byteLength(memory, "utf8"));
