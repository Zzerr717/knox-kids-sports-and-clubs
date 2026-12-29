"use strict";
// Final sitemap check and per-page modification dates. No dependencies and no Git required.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) out[m[1].toLowerCase()] = m[2] !== undefined ? m[2] : m[3];
  return out;
}
function decode(s) {
  return s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}
function metadata(html) {
  const head = html.split(/<\/head>/i)[0];
  const canonical = [];
  let noindex = false;
  for (const m of head.matchAll(/<link\b[^>]*>/gi)) {
    const a = attrs(m[0]);
    if ((a.rel || "").toLowerCase().split(/\s+/).includes("canonical")) canonical.push(decode(a.href || ""));
  }
  for (const m of head.matchAll(/<meta\b[^>]*>/gi)) {
    const a = attrs(m[0]);
    if (/^(robots|googlebot)$/i.test(a.name || "") && /\bnoindex\b/i.test(a.content || "")) noindex = true;
  }
  return { canonical, noindex };
}
function knoxvilleToday() {
  const p = {};
  for (const x of new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date())) p[x.type] = x.value;
  return p.year + "-" + p.month + "-" + p.day;
}
function fingerprint(html, extra) {
  // Daily countdown wording changes automatically; the actual registration date is still included.
  const normalized = html
    .replace(/\bCloses (?:in \d+ days?|today) \(/g, "Closes [countdown] (")
    .replace(/\bOpens (?:in \d+ days?|tomorrow) \(/g, "Opens [countdown] (")
    .replace(/\s+/g, " ")
    .trim();
  const h = crypto.createHash("sha256").update(normalized);
  for (const e of extra || []) h.update("\0").update(e);
  return h.digest("hex").slice(0, 16);
}

function finalizeSitemap(root, site) {
  const sitemapFile = path.join(root, "sitemap.xml");
  const stateFile = path.join(root, "scripts", "sitemap-lastmod.json");
  let xml = fs.readFileSync(sitemapFile, "utf8");
  const previous = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, "utf8")) : {};
  const today = knoxvilleToday();
  const errors = [];
  const seen = new Set();
  const next = {};

  const entries = [...xml.matchAll(/<url>\s*<loc>([\s\S]*?)<\/loc>[\s\S]*?<\/url>/g)];
  const listed = new Set(entries.map(m => decode(m[1])));

  // Include any new indexable directory page that identifies itself as canonical.
  function discover(dir, rel) {
    for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
      if (d.name.startsWith(".") || d.name === "node_modules") continue;
      const child = rel + d.name;
      if (d.isDirectory()) {
        if (child === "assets" || child === "scripts") continue;
        discover(path.join(dir, d.name), child + "/");
      } else if (d.isFile() && d.name === "index.html") {
        const loc = site + "/" + rel;
        if (listed.has(loc)) continue;
        const meta = metadata(fs.readFileSync(path.join(dir, d.name), "utf8"));
        if (!meta.noindex) {
          if (meta.canonical.length === 1 && meta.canonical[0] === loc) {
            xml = xml.replace("</urlset>", "  <url>\n    <loc>" + loc + "</loc>\n    <lastmod>" + today + "</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.5</priority>\n  </url>\n</urlset>");
            listed.add(loc);
          }
        }
      }
    }
  }
  discover(root, "");

  xml = xml.replace(/<url>[\s\S]*?<\/url>/g, function (block) {
    const lm = /<loc>([\s\S]*?)<\/loc>/.exec(block);
    if (!lm) { errors.push("Sitemap entry has no <loc>"); return block; }
    const loc = decode(lm[1]);
    if (seen.has(loc)) errors.push("Duplicate sitemap URL: " + loc);
    seen.add(loc);
    if (!loc.startsWith(site + "/") || /[?#]/.test(loc)) { errors.push("Invalid sitemap URL: " + loc); return block; }
    const rel = loc.slice(site.length + 1);
    if (!rel.endsWith("/") && rel !== "") errors.push("Non-canonical sitemap URL: " + loc);
    const file = path.join(root, rel, "index.html");
    if (!fs.existsSync(file)) { errors.push("Sitemap URL has no page: " + loc); return block; }
    const html = fs.readFileSync(file, "utf8");
    const meta = metadata(html);
    if (meta.noindex) errors.push("Sitemap includes a noindex page: " + loc);
    if (meta.canonical.length !== 1 || meta.canonical[0] !== loc) errors.push("Canonical mismatch for " + loc + ": " + JSON.stringify(meta.canonical));

    const extra = [];
    // The homepage renders its directory in the browser from these data files.
    if (rel === "") {
      for (const name of ["listings.js", "registrations.js", "sponsors.js", "coaches.js"]) {
        const f = path.join(root, "data", name);
        if (fs.existsSync(f)) extra.push(fs.readFileSync(f, "utf8"));
      }
    }
    const hash = fingerprint(html, extra);
    const old = previous[loc];
    const lastmod = old && old.hash === hash && /^\d{4}-\d{2}-\d{2}$/.test(old.lastmod || "") ? old.lastmod : today;
    next[loc] = { lastmod: lastmod, hash: hash };
    if (/<lastmod>[\s\S]*?<\/lastmod>/.test(block)) return block.replace(/<lastmod>[\s\S]*?<\/lastmod>/, "<lastmod>" + lastmod + "</lastmod>");
    return block.replace("</loc>", "</loc>\n    <lastmod>" + lastmod + "</lastmod>");
  });

  if (errors.length) throw new Error("Sitemap validation failed:\n" + errors.join("\n"));
  const state = "{\n" + Object.keys(next).map(k => "  " + JSON.stringify(k) + ": " + JSON.stringify(next[k])).join(",\n") + "\n}\n";
  if (fs.readFileSync(sitemapFile, "utf8") !== xml) fs.writeFileSync(sitemapFile, xml);
  if (!fs.existsSync(stateFile) || fs.readFileSync(stateFile, "utf8") !== state) fs.writeFileSync(stateFile, state);
  console.log("checked sitemap.xml (" + Object.keys(next).length + " canonical URLs; modification dates updated where content changed)");
}
module.exports = { finalizeSitemap };
