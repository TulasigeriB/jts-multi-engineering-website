// Inserts the server-rendered page into dist/index.html so crawlers and first paint get the full content.
// Runs after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const dist = resolve("dist/index.html");
const { render } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);
const html = readFileSync(dist, "utf8");
if (!html.includes('<div id="root"></div>')) throw new Error("#root placeholder not found in dist/index.html");
writeFileSync(dist, html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`));
rmSync(resolve("dist-ssr"), { recursive: true, force: true });
console.log("Prerendered dist/index.html");
