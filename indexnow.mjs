// IndexNow: tell Bing, Yandex, Seznam and other participating engines which pages changed.
// The key is public by design; search engines confirm it by fetching /<key>.txt from this site.
//
//   node indexnow.mjs changed   Compares dist/sitemap.xml with the live sitemap and writes the
//                               changed URLs (JSON array) to $GITHUB_OUTPUT as `urls`, or stdout.
//   node indexnow.mjs submit    Submits the URLs in the URLS env var (JSON array) to IndexNow.
import { appendFile, readFile } from "node:fs/promises";

const host = "aliasghernooruddin.com";
const origin = `https://${host}`;
const key = "195350703ba197f62609ab01243f8b84";

const lastmods = xml =>
  new Map([...xml.matchAll(/<loc>(.*?)<\/loc>\s*<lastmod>(.*?)<\/lastmod>/g)].map(([, loc, lastmod]) => [loc, lastmod]));

if (process.argv[2] === "changed") {
  const next = lastmods(await readFile("dist/sitemap.xml", "utf8"));
  let live = new Map();
  try {
    const response = await fetch(`${origin}/sitemap.xml`);
    if (response.ok) live = lastmods(await response.text());
  } catch {
    // Live sitemap unreachable: treat every page as changed.
  }
  const urls = [...next].filter(([loc, lastmod]) => live.get(loc) !== lastmod).map(([loc]) => loc);
  const line = `urls=${JSON.stringify(urls)}\n`;
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, line);
  console.log(`${urls.length} changed URL(s)`, urls);
} else if (process.argv[2] === "submit") {
  const urlList = JSON.parse(process.env.URLS || "[]");
  if (!urlList.length) {
    console.log("No changed URLs; nothing to submit.");
  } else {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation: `${origin}/${key}.txt`, urlList }),
    });
    console.log(`IndexNow responded ${response.status} for ${urlList.length} URL(s)`);
    // 200 = accepted, 202 = accepted, key validation pending. Anything else is a real failure.
    if (response.status !== 200 && response.status !== 202) {
      console.log(await response.text());
      process.exit(1);
    }
  }
} else {
  console.error("Usage: node indexnow.mjs changed|submit");
  process.exit(1);
}
