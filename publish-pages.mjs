import { analytics } from "./analytics.mjs";
import { execFileSync } from "node:child_process";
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
    image: origin + "/social.png", inLanguage: "en",
    author: {
      "@type": "Person", "@id": origin + "/#person", name: site.name, url: origin + "/",
      jobTitle: "AI-First Senior Software Engineer",
      sameAs: [site.links.github, site.links.linkedin, site.links.twitter, site.links.stackoverflow],
    },
    publisher: { "@id": origin + "/#person" },
    isPartOf: { "@type": "WebSite", "@id": origin + "/#website", url: origin + "/", name: site.name },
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
<meta property="og:image" content="${origin}/social.png"><meta property="og:site_name" content="${site.name}">
<meta name="author" content="${site.name}"><meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:creator" content="@aliasghernoor">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>
body{background:#faf9f5;color:#22241e;font:1.1rem/1.75 system-ui;margin:auto;max-width:43rem;padding:2rem 6vw 5rem}
a{color:#365f48;text-underline-offset:.22em}header,footer{border-bottom:1px solid #deded5;padding:1rem 0;font-weight:600}
article{margin:4rem 0}
.flow{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;padding:0;list-style:none;font:600 .92rem system-ui}
.flow li{background:#e6eee4;padding:.8rem;border-radius:.6rem}
.flow li+li:before{content:"→ ";color:#486549}
blockquote{margin:2rem 0;padding-left:1.2rem;border-left:3px solid #789075}
cite{display:block;font: .9rem system-ui;margin-top:.6rem}small{color:#546851;text-transform:uppercase;letter-spacing:.14em;font-size:.76rem}
h1,h2{line-height:1.1;letter-spacing:-.04em}h1{font-size:clamp(2.3rem,6vw,3.7rem);margin:.4em 0}
h2{margin:2em 0 .6em;font-size:1.55rem}p{margin:.7em 0}.intro{font:italic 1.45rem/1.5 Georgia,serif;color:#50584d}
</style>${analytics}</head><body>
<header><a href="/">← ${site.name}</a></header>
<main><article><small>${product ? "Case study" : "Engineering note"} · ${site.name}</small>
<h1>${escape(page.title)}</h1><p class="intro">${escape(page.intro)}</p>
${product ? `<figure style="margin:2rem 0"><img style="width:100%;border-radius:1rem" src="/${product.name.toLowerCase()}.png" alt="${product.name === "Invitease" ? "Wedding invitation previews" : "QuotelyPro dashboard with sample data"}"><figcaption>${product.name === "Invitease" ? "Three wedding invitation designs" : "Dashboard with sample data"}</figcaption></figure>
<h2>How the system works</h2>
${(product.name === "Invitease" ? [
 ["Host dashboard", "Invitease API", "WhatsApp Cloud API"],
 ["Guest RSVP form", "Invitease API", "Guest record"],
 ["Delivery webhook", "Invitease API", "Message record"]
] : [
 ["Web or mobile app", "QuotelyPro API", "Quotation record"],
 ["Accepted quote", "Invoice", "Payment record"]
]).map(steps => '<ol class="flow">' + steps.map(step => '<li>' + step + '</li>').join("") + '</ol>').join("")}` : ""}
${page.sections.map(([heading,...paragraphs]) => `<h2>${escape(heading)}</h2>` + paragraphs.map(p => `<p>${escape(p)}</p>`).join("")).join("\n")}
${product?.name === "Invitease" ? `<h2>What hosts said</h2>
<p>One host sent 700 invitations through Invitease.</p>
<blockquote>“The invitation looked premium, and the support team even catered to my custom requirements.”<cite>Faheem · Wedding in Islamabad</cite></blockquote>
<blockquote>“The digital invitation beautifully captured the theme and made sharing the details with family and friends so easy.”<cite>Sakina Hussain · Birthday in Qatar</cite></blockquote>` : ""}
${product ? `<p><a href="${product.url}">Visit ${product.name} ↗</a></p>` : ""}
</article></main><footer>Read next · <a href="${related.path}">${escape(related.title)}</a></footer></body></html>`);
}

// Sitemap: each page's lastmod is the date of the last commit that touched its sources.
// CI must check out full history (fetch-depth: 0); a shallow clone falls back to the build time.
const lastCommit = paths => {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cI", "--", ...paths], { encoding: "utf8" }).trim() || new Date().toISOString();
  } catch {
    return new Date().toISOString();
  }
};
const sitemapPages = [
  { path: "/", sources: ["index.html", "src", "public/llms.txt"] },
  ...writing.map(page => ({ path: page.path, sources: ["src/data/writing.js", "src/data/content.js", "publish-pages.mjs"] })),
];
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPages.map(page => `  <url><loc>${origin + page.path}</loc><lastmod>${lastCommit(page.sources)}</lastmod></url>`).join("\n")}
</urlset>
`);
