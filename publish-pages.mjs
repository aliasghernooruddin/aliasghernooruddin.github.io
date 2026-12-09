import { mkdir, writeFile } from "node:fs/promises";
import { writing } from "./src/data/writing.js";
import { products, site } from "./src/data/content.js";

const origin = "https://aliasghernooruddin.com";
const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
for (const page of writing) {
  const url = origin + page.path;
  const product = products.find(p => p.name === page.product);
  const related = writing.find(p => p !== page && Boolean(p.product) === Boolean(product));
  const schema = {
    "@context": "https://schema.org", "@type": "Article", headline: page.title,
    description: page.intro, url, mainEntityOfPage: url,
    author: { "@type": "Person", "@id": origin + "/#person", name: site.name, url: origin + "/" },
  };
  const dir = "dist" + page.path;
  await mkdir(dir, { recursive: true });
  await writeFile(dir + "index.html", `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(page.title)} | ${site.name}</title>
<meta name="description" content="${escape(page.intro)}">
<link rel="canonical" href="${url}"><link rel="icon" href="/favicon.svg">
<meta property="og:type" content="article"><meta property="og:url" content="${url}">
<meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.intro)}">
<meta property="og:image" content="${origin}/aliasgher-nooruddin.jpeg">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>
body{background:#faf9f5;color:#22241e;font:1.1rem/1.75 system-ui;margin:auto;max-width:43rem;padding:2rem 6vw 5rem}
a{color:#365f48;text-underline-offset:.22em}header,footer{border-bottom:1px solid #deded5;padding:1rem 0;font-weight:600}
article{margin:4rem 0}small{color:#546851;text-transform:uppercase;letter-spacing:.14em;font-size:.76rem}
h1,h2{line-height:1.1;letter-spacing:-.04em}h1{font-size:clamp(2.3rem,6vw,3.7rem);margin:.4em 0}
h2{margin:2em 0 .6em;font-size:1.55rem}p{margin:.7em 0}.intro{font:italic 1.45rem/1.5 Georgia,serif;color:#50584d}
</style></head><body>
<header><a href="/">← ${site.name}</a></header>
<main><article><small>${product ? "Case study" : "Engineering note"} · ${site.name}</small>
<h1>${escape(page.title)}</h1><p class="intro">${escape(page.intro)}</p>
${page.sections.map(([heading,...paragraphs]) => `<h2>${escape(heading)}</h2>` + paragraphs.map(p => `<p>${escape(p)}</p>`).join("")).join("\n")}
${product ? `<p><a href="${product.url}">Visit ${product.name} ↗</a></p>` : ""}
</article></main><footer>Read next · <a href="${related.path}">${escape(related.title)}</a></footer></body></html>`);
}
