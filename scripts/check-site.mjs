// Checks the built site in dist/: titles, descriptions, headings, alt text, JSON-LD and internal links.
import { readFileSync, readdirSync, existsSync } from "node:fs";
const pages = readdirSync("dist", { recursive: true }).filter((f) => f.endsWith(".html"));
const problems = [];
const seen = { title: new Map(), description: new Map() };
const html = Object.fromEntries(pages.map((p) => [p, readFileSync(`dist/${p}`, "utf8")]));
for (const [p, h] of Object.entries(html)) {
  const bad = (m) => problems.push(`${p}: ${m}`);
  const title = h.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
  const description = h.match(/<meta name="description" content="(.*?)"/)?.[1] ?? "";
  if (title.length < 10 || title.length > 65) bad(`title is ${title.length} characters`);
  if (p !== "404.html" && (description.length < 50 || description.length > 165)) bad(`description is ${description.length} characters`);
  for (const [k, v] of Object.entries({ title, description })) {
    if (seen[k].has(v)) bad(`same ${k} as ${seen[k].get(v)}`);
    seen[k].set(v, p);
  }
  if ((h.match(/<h1[ >]/g) ?? []).length !== 1) bad("needs exactly one h1");
  for (const img of h.match(/<img [^>]*>/g) ?? []) if (!/alt="[^"]+"/.test(img)) bad("image without alt text");
  for (const [, json] of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json);
  for (const [, href] of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const [path, id] = href.split("#");
    const file = path.endsWith("/") ? `${path.slice(1)}index.html` : path.slice(1);
    if (!existsSync(`dist/${file}`)) bad(`broken link ${href}`);
    else if (id && !html[file]?.includes(`id="${id}"`)) bad(`missing anchor ${href}`);
  }
  if (/@gmail|tel:|\b\d{3}[-. ]\d{3}[-. ]\d{4}\b/.test(h)) bad("personal details");
}
console.log(problems.length ? problems.join("\n") : `${pages.length} pages OK`);
process.exit(problems.length ? 1 : 0);
