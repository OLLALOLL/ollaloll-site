// Builds one small page per project at /p/<slug>/ so links shared in Discord,
// Messenger etc. show that project's own image, name and description (those
// apps don't run JavaScript, so they only see what's in the HTML).
// Reads projects from Supabase (public key) or from PROJECTS_FILE for testing.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync } from "node:fs";

const SITE = "https://ollaloll.com";
const SB_URL = "https://zrslvneipbgtivhlygfd.supabase.co";
const SB_KEY = "sb_publishable_3M5msWhxHlC7cOfY5X4NeQ_Lbc1bR3f";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

let projects;
if (process.env.PROJECTS_FILE) {
  projects = JSON.parse(readFileSync(process.env.PROJECTS_FILE, "utf8"));
} else {
  const res = await fetch(`${SB_URL}/rest/v1/projects?select=slug,name,description,images,type,version,release_date,updated_at,is_draft&order=sort_order.asc`, {
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` },
  });
  if (!res.ok) throw new Error("Supabase request failed: " + res.status);
  projects = await res.json();
}
if (!Array.isArray(projects) || !projects.length) throw new Error("No projects returned, leaving pages as they are");

const template = readFileSync("project.html", "utf8");
// project.html uses relative asset paths; pages under /p/<slug>/ need them rooted.
const rooted = template.replace(/(href|src)="(?!https?:|\/|#|data:|mailto:)/g, '$1="/');

const wanted = new Set();
for (const p of projects) {
  if (!p.slug || !/^[a-z0-9][a-z0-9-]*$/i.test(p.slug) || p.is_draft) continue;
  wanted.add(p.slug);
  const name = String(p.name || "Project");
  let desc = String(p.description || "").replace(/\s+/g, " ").trim();
  if (desc.length > 200) desc = desc.slice(0, 197).trimEnd() + "...";
  if (!desc) desc = "A Minecraft Bedrock project by OLLALOLL.";
  // Discord/X show a big wide preview, so prefer a wide gallery screenshot over the small square icon
  const imgs = (p.images || []).filter((u) => /^https:\/\//.test(u));
  const wide = imgs.find((u) => !/\/avatars\//.test(u));
  const img = wide || imgs[0] || SITE + "/assets/og-v2.jpg";
  const cardType = wide || !imgs.length ? "summary_large_image" : "summary";
  const url = `${SITE}/p/${p.slug}`;
  const title = `${name} | OLLALOLL`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description: desc,
    url,
    image: img,
    applicationCategory: "GameApplication",
    operatingSystem: "Minecraft Bedrock Edition",
    author: { "@type": "Person", name: "OLLALOLL", url: SITE },
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  };
  if (p.version) ld.softwareVersion = String(p.version);
  if (p.release_date) ld.datePublished = String(p.release_date);
  const ldTag = '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, "\\u003c") + "</script>";
  let html = rooted
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${esc(url)}$2`)
    .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${esc(img)}$2`)
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${esc(img)}$2`)
    .replace(/(<meta name="twitter:card" content=")[^"]*(")/, `$1${cardType}$2`)
    .replace(/(<meta property="og:image" content="[^"]*">)/, `$1\n  <meta property="og:image:alt" content="${esc(name)}">`)
    .replace('<meta property="og:image:width" content="1200">\n', "")
    .replace('<meta property="og:image:height" content="630">\n', "")
    .replace(/\s*<link rel="canonical"[^>]*>/, "")
    .replace('<meta property="og:title"', '<link rel="canonical" href="' + esc(url) + '">\n  ' + ldTag + '\n  <meta property="og:title"');
  mkdirSync(`p/${p.slug}`, { recursive: true });
  writeFileSync(`p/${p.slug}/index.html`, html);
}

// Remove pages for projects that no longer exist.
if (existsSync("p")) {
  for (const d of readdirSync("p")) if (!wanted.has(d)) rmSync(`p/${d}`, { recursive: true, force: true });
}
// Rebuild sitemap.xml: the fixed pages listed in scripts/sitemap-static.txt plus one entry per project page.
const today = new Date().toISOString().slice(0, 10);
const staticPaths = readFileSync("scripts/sitemap-static.txt", "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
const urls = staticPaths.map((path) => ({ loc: SITE + path, lastmod: today }));
for (const p of projects) {
  if (!wanted.has(p.slug)) continue;
  urls.push({ loc: `${SITE}/p/${p.slug}`, lastmod: String(p.updated_at || p.release_date || today).slice(0, 10) });
}
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>\n`).join("") + "</urlset>\n";
writeFileSync("sitemap.xml", xml);
console.log(`Wrote ${wanted.size} project pages and a sitemap with ${urls.length} links`);
