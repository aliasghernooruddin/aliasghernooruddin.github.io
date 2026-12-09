import { analytics } from "./analytics.mjs";
import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { build } from "vite";

await build({
  publicDir: false,
  build: {
    ssr: "src/App.jsx",
    outDir: "node_modules/.portfolio-ssr",
    rollupOptions: { output: { entryFileNames: "app.mjs" } },
  },
});
const { default: App } = await import("./node_modules/.portfolio-ssr/app.mjs");
const html = await readFile("dist/index.html", "utf8");
const root = '<div id="root"></div>';
if (!html.includes(root)) throw new Error("Missing React root in dist/index.html");

const markup = renderToString(createElement(App));
await writeFile("dist/index.html", html.replace("<!-- analytics -->", analytics).replace(root, () => `<div id="root">${markup}</div>`));
