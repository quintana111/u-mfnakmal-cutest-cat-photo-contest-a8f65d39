import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = join(scriptDir, "cat.png");

function resolveOutput(): string {
  const makefunDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunDir) {
    return join(makefunDir, "entry.png");
  }
  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return outputPath;
  }
  const arg = process.argv[2];
  if (arg) {
    const resolved = resolve(arg);
    if (existsSync(resolved) && statSync(resolved).isDirectory()) {
      return join(resolved, "entry.png");
    }
    return resolved;
  }
  return "/output/entry.png";
}

const output = resolveOutput();
mkdirSync(dirname(output), { recursive: true });
copyFileSync(source, output);
console.log(`Wrote ${output}`);
