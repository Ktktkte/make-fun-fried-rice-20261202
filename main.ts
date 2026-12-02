import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Output contract: read recipe.txt next to this script, validate it is a
// single recipe of 1-1000 chars, and write it unchanged to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Never delete the output dir (it is a
// mount point); only create it and write inside it.

const scriptDir = dirname(fileURLToPath(import.meta.url));

function readRecipe(): string {
  const text = readFileSync(join(scriptDir, "recipe.txt"), "utf8");
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`recipe must be 1-1000 chars, got ${text.length}`);
  }
  return text;
}

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "out");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

const recipe = readRecipe();
writeEntry(recipe);
console.log(`wrote entry.txt (${recipe.length} chars)`);
