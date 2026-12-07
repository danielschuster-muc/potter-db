// Builds the Pagefind search index from the prerendered HTML.
// Locally Next writes pages to .next/server/app/<path>.html, but with a build
// adapter (as on Vercel) they go to .next/server/route-cache/<kind>/<hash>/$/<path>.html.
// Collect them from either layout into a staging dir that mirrors the URLs.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

const SERVER = ".next/server";
const STAGING = ".next/pagefind-site";
const IGNORE = new Set(["_not-found", "_global-error"]);

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (entry.name.endsWith(".html")) yield p;
  }
}

rmSync(STAGING, { recursive: true, force: true });
let count = 0;
const stage = (file, urlPath) => {
  if (IGNORE.has(urlPath.replace(/\.html$/, "").split("/").pop())) return;
  const dest = join(STAGING, urlPath);
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(file, dest);
  count++;
};

if (existsSync(join(SERVER, "app"))) {
  for (const file of walk(join(SERVER, "app"))) stage(file, relative(join(SERVER, "app"), file));
}
if (existsSync(join(SERVER, "route-cache"))) {
  for (const file of walk(join(SERVER, "route-cache"))) {
    const parts = relative(join(SERVER, "route-cache"), file).split(sep);
    const i = parts.indexOf("$");
    if (i !== -1) stage(file, parts.slice(i + 1).join("/"));
  }
}

if (count === 0) {
  console.error("pagefind: no prerendered HTML found in .next/server");
  process.exit(1);
}
console.log(`pagefind: staged ${count} HTML files`);
execFileSync("pagefind", ["--site", STAGING, "--output-path", "public/_pagefind"], { stdio: "inherit" });
