// Builds dist/styles.css (fonts, tokens and every component) and
// dist/tokens.css (tokens only) by inlining the @imports in src/styles.css,
// and copies the font files next to them.
import { readFileSync, writeFileSync, mkdirSync, cpSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src");
const dist = join(root, "dist");
mkdirSync(dist, { recursive: true });

const entry = readFileSync(join(src, "styles.css"), "utf8");
const imports = [...entry.matchAll(/@import\s+"\.\/([^"]+)";/g)].map((m) => m[1]);
if (!imports.length) throw new Error("No @imports found in src/styles.css");

const read = (rel) => readFileSync(join(src, rel), "utf8").replaceAll('url("../fonts/', 'url("./fonts/');
const banner = "/* @scouts-australia/ui: built from src/styles.css. Do not edit. */\n";
writeFileSync(join(dist, "styles.css"), banner + imports.map(read).join("\n"));
writeFileSync(join(dist, "tokens.css"), read("tokens/tokens.css"));
cpSync(join(src, "fonts"), join(dist, "fonts"), { recursive: true });
console.log(`css: dist/styles.css from ${imports.length} files`);
