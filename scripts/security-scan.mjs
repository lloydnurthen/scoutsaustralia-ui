// Fails on code patterns that let a web page run someone else's script, and on
// anything secret in the files that would go to npm. Every Scout app imports
// this package, so a hole here would be a hole in every app.
//
//   npm run build && npm run security
//
// Patterns checked in src/ (stories and tests included, because the static
// Storybook is a public site):
//   - dangerouslySetInnerHTML, innerHTML/outerHTML assignment, insertAdjacentHTML
//   - eval, new Function, setTimeout or setInterval with a string
//   - document.write
//   - an inline <script> in a component (parts must work with scripts blocked)
//   - a javascript: address
// A line can be let through with a comment on it or the line above:
//   // security-scan: allow <reason>
// Use it only with a reason a reviewer can check.
import { execFileSync } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;

const PATTERNS = [
  [/dangerouslySetInnerHTML/, "dangerouslySetInnerHTML: render text as children, or build elements, instead of HTML strings"],
  [/\.(inner|outer)HTML\s*=(?!=)/, "innerHTML or outerHTML assignment: use textContent or React elements"],
  [/insertAdjacentHTML\s*\(/, "insertAdjacentHTML: use React elements"],
  [/(^|[^.\w])eval\s*\(/, "eval: never run strings as code"],
  [/new\s+Function\s*\(/, "new Function: never run strings as code"],
  [/set(Timeout|Interval)\s*\(\s*["'`]/, "setTimeout or setInterval with a string runs it as code: pass a function"],
  [/document\.write\s*\(/, "document.write: use React elements"],
  [/<script[\s>]/i, "inline script: every part must work with page scripts blocked by a strict CSP"],
  [/["'`]\s*javascript:/i, "javascript: address: links must go to a real page"],
];

const SKIP_DIRS = new Set(["node_modules", "tokens", "fonts", "brand"]);
const CODE = new Set([".ts", ".tsx", ".js", ".mjs", ".jsx", ".mdx", ".html"]);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) yield* walk(join(dir, entry.name));
    } else if (CODE.has(extname(entry.name))) {
      yield join(dir, entry.name);
    }
  }
}

const problems = [];

for (const dir of ["src", ".storybook"]) {
  for await (const file of walk(join(root, dir))) {
    const lines = (await readFile(file, "utf8")).split("\n");
    lines.forEach((line, i) => {
      // Comments that explain what a part does may name a pattern; only flag code.
      const trimmed = line.trim();
      if (trimmed.startsWith("//") || trimmed.startsWith("*") || trimmed.startsWith("/*")) return;
      const allowed = /security-scan: allow \S/.test(line) || /security-scan: allow \S/.test(lines[i - 1] ?? "");
      if (allowed) return;
      for (const [pattern, why] of PATTERNS) {
        if (pattern.test(line)) problems.push(`${relative(root, file)}:${i + 1}  ${why}`);
      }
    });
  }
}

// What npm would publish: nothing secret, nothing outside dist and tokens.
const SECRET_NAMES = [/(^|\/)\.env/, /\.pem$/, /\.key$/, /(^|\/)\.npmrc$/, /id_rsa/, /\.p12$/];
const SECRET_TEXT = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "a private key"],
  [/\bnpm_[A-Za-z0-9]{36}\b/, "an npm token"],
  [/\bgh[pousr]_[A-Za-z0-9]{36,}\b/, "a GitHub token"],
  [/\bAKIA[0-9A-Z]{16}\b/, "an AWS access key"],
  [/\bsk-ant-[A-Za-z0-9_-]{20,}/, "an Anthropic API key"],
];

const packed = JSON.parse(execFileSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], { cwd: root, encoding: "utf8" }));
// npm 10 answers with a list, npm 12 with an object keyed by package name.
const packInfo = Array.isArray(packed) ? packed[0] : Object.values(packed)[0];
const files = packInfo?.files?.map((f) => f.path) ?? [];
if (files.length === 0) problems.push("npm pack lists no files: run npm run build first");

for (const path of files) {
  if (SECRET_NAMES.some((re) => re.test(path))) problems.push(`npm package: ${path} looks like a secrets file`);
  if (!/^(dist\/|tokens\/tokens\.json$|package\.json$|README\.md$|LICEN[CS]E)/.test(path)) {
    problems.push(`npm package: ${path} is outside dist and tokens; check "files" in package.json`);
  }
  if (!/\.(js|css|ts|json|md|txt)$/.test(path)) continue;
  const text = await readFile(join(root, path), "utf8");
  for (const [re, what] of SECRET_TEXT) {
    if (re.test(text)) problems.push(`npm package: ${path} holds what looks like ${what}`);
  }
}

if (problems.length) {
  console.error(`Security scan found ${problems.length} problem${problems.length === 1 ? "" : "s"}:\n`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log(`Security scan passed: ${files.length} files in the npm package, no risky patterns in src or .storybook.`);
