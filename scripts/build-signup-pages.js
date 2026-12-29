#!/usr/bin/env node
// Dates are Knoxville-local so countdowns and sitemap dates don't jump a day after 7 PM Eastern.
process.env.TZ = "America/New_York";
/**
 * Builds the registration + "Add your program" pieces of knoxkidsports.com:
 *   - sign-ups/index.html          "Kids Sports Registration Open Now in Knoxville"
 *   - add-your-program/index.html  free listing request form (mailto, no third-party services)
 *   - index.html                   refreshes the Add your program form between the
 *                                  <!-- program-form:start --> / <!-- program-form:end --> markers
 *   - sitemap.xml                  makes sure both pages are listed
 * Runs automatically at the end of scripts/build-seo-pages.js, or on its own:
 *   node scripts/build-signup-pages.js
 * Zero dependencies. Data: data/listings.js + data/registrations.js. Logic: signups.js.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://knoxkidsports.com";
const SITE_NAME = "Knox Kids Sports & Clubs";
const CONTACT_EMAIL = "hello@knoxkidsports.com";
const BEACON = '<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token": "6babe36c0384481cbdd53ba42824a77b"}\'></' + "script>";
const REG = require(path.join(ROOT, "signups.js"));

const AGES = ["3-5", "6-8", "9-12", "13-15"];
const ACTIVITIES = ["Soccer", "Baseball/Softball", "Basketball", "Flag Football", "Lacrosse", "Hockey", "Martial Arts", "Swimming", "Dance", "Gymnastics", "Scouts", "Parks & Rec", "Golf", "Cheer", "Outdoors", "Other"];
const SEASONS = ["Spring", "Summer", "Fall", "Winter", "Year-round"];
const AREAS = ["West Knox", "Farragut", "North Knox", "East Knox", "City", "Maryville", "Alcoa", "Oak Ridge", "Powell", "Clinton", "Sevierville", "Mascot", "Strawberry Plains", "Corryton", "Blaine", "Dandridge", "Jefferson City", "Morristown", "Newport"];

function loadWindowData(file, key) {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), sandbox, { filename: file });
  return sandbox.window[key];
}
function esc(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function safeUrl(url) {
  try { const u = new URL(url); return u.protocol === "https:" || u.protocol === "http:" ? u.href : null; } catch (e) { return null; }
}
function safeJson(obj) { return JSON.stringify(obj, null, 2).replace(/</g, "\\u003c"); }
function todayIso() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

// ---------------------------------------------------------------- form markup
function checks(name, values, prefix) {
  return '<div class="program-checks">' + values.map((v, i) =>
    '<label for="' + prefix + "-" + name + "-" + i + '"><input type="checkbox" id="' + prefix + "-" + name + "-" + i + '" name="' + name + '" value="' + esc(v) + '"> ' + esc(v === "City" ? "Knoxville City" : v) + "</label>"
  ).join("") + "</div>";
}
function programFormHtml(prefix, indent) {
  const p = prefix;
  const lines = [
    '<p class="program-free">Listings are free. We review every submission against your official website before it goes live.</p>',
    '<form class="program-form" data-program-form novalidate>',
    '  <div class="field"><label for="' + p + '-program">Program name *</label><input id="' + p + '-program" name="program" type="text" data-required autocomplete="off"></div>',
    '  <div class="field"><label for="' + p + '-org">Organization / club</label><input id="' + p + '-org" name="org" type="text" autocomplete="organization"></div>',
    '  <div class="field"><label for="' + p + '-activity">Activity / sport *</label><select id="' + p + '-activity" name="activity" data-required><option value="">Choose one</option>' +
      ACTIVITIES.map((a) => '<option value="' + esc(a) + '">' + esc(a === "Other" ? "Other (clubs, STEM, arts…)" : a === "Gymnastics" ? "Gymnastics & Tumbling" : a === "Flag Football" ? "Football / Flag Football" : a) + "</option>").join("") + "</select></div>",
    '  <div class="field"><label for="' + p + '-activityOther">Sport details</label><input id="' + p + '-activityOther" name="activityOther" type="text" placeholder="e.g. Rec soccer, competitive cheer"></div>',
    '  <fieldset><legend>Ages served</legend>' + checks("ages", AGES, p) +
      '<div class="field"><label for="' + p + '-ageDetail">Exact ages or grades</label><input id="' + p + '-ageDetail" name="ageDetail" type="text" placeholder="e.g. Ages 4-14 or Grades K-5"></div></fieldset>',
    '  <fieldset><legend>Areas served</legend>' + checks("areas", AREAS, p) +
      '<div class="field"><label for="' + p + '-areaOther">Other area</label><input id="' + p + '-areaOther" name="areaOther" type="text" placeholder="e.g. Halls, Karns, Seymour"></div></fieldset>',
    '  <fieldset><legend>Seasons</legend>' + checks("seasons", SEASONS, p) + "</fieldset>",
    '  <div class="field field-full"><label for="' + p + '-location">Where you play / meet</label><input id="' + p + '-location" name="location" type="text" placeholder="Park, gym or address"></div>',
    '  <div class="field"><label for="' + p + '-website">Official website *</label><input id="' + p + '-website" name="website" type="url" inputmode="url" placeholder="https://" data-required></div>',
    '  <div class="field"><label for="' + p + '-regUrl">Registration link</label><input id="' + p + '-regUrl" name="regUrl" type="url" inputmode="url" placeholder="https://"></div>',
    '  <div class="field"><label for="' + p + '-regOpens">Registration opens</label><input id="' + p + '-regOpens" name="regOpens" type="date"></div>',
    '  <div class="field"><label for="' + p + '-regCloses">Registration deadline</label><input id="' + p + '-regCloses" name="regCloses" type="date"></div>',
    '  <div class="field field-full"><label for="' + p + '-description">Short description</label><textarea id="' + p + '-description" name="description" rows="3" placeholder="What kids do, skill level, fees or scholarships"></textarea></div>',
    '  <div class="field"><label for="' + p + '-contactName">Your name *</label><input id="' + p + '-contactName" name="contactName" type="text" autocomplete="name" data-required><p class="program-hint">So we can follow up. Not published.</p></div>',
    '  <div class="field"><label for="' + p + '-role">Your role</label><input id="' + p + '-role" name="role" type="text" autocomplete="organization-title" placeholder="e.g. Coach, director, parent"></div>',
    '  <div class="field field-full"><label for="' + p + '-publicContact">Public contact for parents (optional)</label><input id="' + p + '-publicContact" name="publicContact" type="text" placeholder="Phone, program email or contact page to show on the listing"></div>',
    '  <div class="program-actions">',
    '    <a class="btn" data-program-mailto href="mailto:' + CONTACT_EMAIL + '">Email my listing to ' + CONTACT_EMAIL + "</a>",
    '    <button type="button" class="btn btn-outline" data-program-copy>Copy ' + CONTACT_EMAIL + "</button>",
    "  </div>",
    '  <p class="program-status" data-program-status role="status" aria-live="polite"></p>',
    '  <p class="program-note">The button opens your email app with everything filled in, so you can review it and press Send. Nothing is sent or stored by this website.</p>',
    "</form>"
  ];
  return lines.map((l) => indent + l).join("\n");
}

// ---------------------------------------------------------------- page shell
let HELPERS = null; // page chrome from build-seo-pages.js (headHtml, siteHeader, footerHtml, breadcrumbHtml, breadcrumbJsonLd)

function shell(o) {
  if (HELPERS) return sharedShell(o);
  return legacyShell(o);
}

// Same header, hero, breadcrumb and footer as the other generated pages.
function sharedShell(o) {
  const H = HELPERS;
  const url = SITE + "/" + o.slug + "/";
  const crumbs = [{ name: "Home", path: "/" }, { name: o.crumb, path: "/" + o.slug + "/" }];
  const page = Object.assign({
    "@context": "https://schema.org", "@type": o.schemaType || "WebPage", "@id": url + "#page", name: o.h1, url: url,
    description: o.description, inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", "@id": SITE + "/#website", name: SITE_NAME, url: SITE + "/" }
  }, o.schemaExtra || {});
  const jsonLd = [page, H.breadcrumbJsonLd(crumbs, o.h1 + " breadcrumb")].concat((o.graph || []).map((g) => Object.assign({ "@context": "https://schema.org" }, g)));
  return [
    H.headHtml({ title: o.title + " | " + SITE_NAME, description: o.description, url: url, jsonLd: jsonLd }).replace("</head>", '  <link rel="stylesheet" href="/signups.css">\n</head>'),
    "<body>",
    H.siteHeader(),
    '  <main id="main-content">',
    '  <section class="hero hero-page">',
    '    <div class="wrap">',
    '      <p class="eyebrow">Knoxville &amp; East Tennessee</p>',
    "      <h1>" + esc(o.h1) + "</h1>",
    '      <p class="lead">' + esc(o.lead) + "</p>",
    "    </div>",
    "  </section>",
    "",
    '  <div class="wrap" id="results" tabindex="-1">',
    H.breadcrumbHtml(crumbs),
    o.body.replace(/href="\.\.\//g, 'href="/'),
    "  </div>",
    "  </main>",
    "",
    (o.scripts || []).map((s) => '  <script src="' + s.replace(/^\.\.\//, "/") + '"></' + "script>").join("\n"),
    H.footerHtml(),
    "</body>",
    "</html>",
    ""
  ].join("\n");
}

function legacyShell(o) {
  const url = SITE + "/" + o.slug + "/";
  const fullTitle = o.title + " | " + SITE_NAME;
  const ogImage = fs.existsSync(path.join(ROOT, "assets", "og-image.png")) ? SITE + "/assets/og-image.png" : null;
  const icon = fs.existsSync(path.join(ROOT, "favicon.svg")) ? '  <link rel="icon" href="../favicon.svg" type="image/svg+xml">\n' : "";
  const touch = fs.existsSync(path.join(ROOT, "apple-touch-icon.png")) ? '  <link rel="apple-touch-icon" href="../apple-touch-icon.png">\n' : "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [Object.assign({
      "@type": o.schemaType || "WebPage", "@id": url + "#page", name: o.h1, url: url, description: o.description, inLanguage: "en-US",
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE + "/" }, breadcrumb: { "@id": url + "#breadcrumb" }
    }, o.schemaExtra || {}), {
      "@type": "BreadcrumbList", "@id": url + "#breadcrumb", name: o.h1 + " breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: o.crumb, item: url }
      ]
    }].concat(o.graph || [])
  };
  return [
    "<!DOCTYPE html>",
    '<html lang="en">',
    "<head>",
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    '  <meta name="referrer" content="strict-origin-when-cross-origin">',
    '  <meta http-equiv="Content-Security-Policy" content="object-src \'none\'; base-uri \'self\'; form-action \'self\'; upgrade-insecure-requests">',
    "  <title>" + esc(fullTitle) + "</title>",
    '  <meta name="description" content="' + esc(o.description) + '">',
    '  <link rel="canonical" href="' + url + '">',
    '  <meta name="theme-color" content="#e8590c">',
    '  <meta property="og:type" content="website">',
    '  <meta property="og:url" content="' + url + '">',
    '  <meta property="og:title" content="' + esc(fullTitle) + '">',
    '  <meta property="og:description" content="' + esc(o.description) + '">',
    '  <meta property="og:site_name" content="' + esc(SITE_NAME) + '">',
    ogImage ? '  <meta property="og:image" content="' + ogImage + '">' : "",
    '  <meta name="twitter:card" content="' + (ogImage ? "summary_large_image" : "summary") + '">',
    '  <meta name="twitter:title" content="' + esc(fullTitle) + '">',
    '  <meta name="twitter:description" content="' + esc(o.description) + '">',
    ogImage ? '  <meta name="twitter:image" content="' + ogImage + '">' : "",
    icon + touch + '  <script type="application/ld+json">',
    safeJson(jsonLd),
    "  </" + "script>",
    '  <link rel="stylesheet" href="../styles.css">',
    '  <link rel="stylesheet" href="../signups.css">',
    "</head>",
    "<body>",
    '  <a class="skip-link" href="#main">Skip to content</a>',
    '  <header class="hero">',
    '    <div class="wrap">',
    '      <nav class="hero-nav" aria-label="Site links">',
    '        <a class="hero-btn" href="../">All Programs</a>',
    o.slug === "sign-ups" ? "" : '        <a class="hero-btn" href="../sign-ups/">Sign-ups Open Now</a>',
    o.slug === "add-your-program" ? "" : '        <a class="hero-btn hero-btn-solid" href="../add-your-program/">Add Your Program</a>',
    "      </nav>",
    '      <p class="eyebrow">Knoxville &amp; East Tennessee</p>',
    "      <h1>" + esc(o.h1) + "</h1>",
    '      <p class="lead">' + esc(o.lead) + "</p>",
    "    </div>",
    "  </header>",
    "",
    '  <main class="wrap" id="main">',
    '    <nav class="breadcrumb" aria-label="Breadcrumb">',
    "      <ol>",
    '        <li><a href="../">Home</a></li>',
    '        <li aria-current="page">' + esc(o.crumb) + "</li>",
    "      </ol>",
    "    </nav>",
    o.body,
    "  </main>",
    "",
    '  <footer class="footer">',
    '    <div class="wrap">',
    "      <p>Program details change often. Always confirm ages, dates and fees with the program before registering.</p>",
    '      <p class="footer-links"><a href="../">All programs</a> <span aria-hidden="true">&middot;</span> <a href="../sign-ups/">Sign-ups open now</a> <span aria-hidden="true">&middot;</span> <a href="../add-your-program/">Add your program (free)</a> <span aria-hidden="true">&middot;</span> <a href="/about/">About</a> <span aria-hidden="true">&middot;</span> <a href="https://weekend.knoxkidsports.com/">Weekend Quest: family adventures &amp; points</a></p>',
    '      <p>Questions or corrections? Email <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + "</a>.</p>",
    "    </div>",
    "  </footer>",
    (o.scripts || []).map((s) => '  <script src="' + s + '"></' + "script>").join("\n"),
    "  " + BEACON,
    "</body>",
    "</html>",
    ""
  ].filter((l) => l !== "").join("\n");
}


// ---------------------------------------------------------------- program icons (same rules as iconHtml in build-seo-pages.js)
const ICON_COLORS = {
  "Soccer": "#1f6f43", "Baseball/Softball": "#9a3412", "Basketball": "#b45309", "Flag Football": "#6d4c1b", "Lacrosse": "#0f5f73",
  "Hockey": "#1e3a8a", "Martial Arts": "#7f1d1d", "Swimming": "#0e7490", "Dance": "#9d174d", "Gymnastics": "#6d28d9",
  "Scouts": "#3f6212", "Parks & Rec": "#166534", "Golf": "#15803d", "Cheer": "#a21caf", "Outdoors": "#365314", "Other": "#475569"
};
const ICON_EMOJI = {
  "Soccer": "\u26bd", "Baseball/Softball": "\u26be", "Basketball": "\ud83c\udfc0", "Flag Football": "\ud83c\udfc8", "Lacrosse": "\ud83e\udd4d",
  "Hockey": "\ud83c\udfd2", "Martial Arts": "\ud83e\udd4b", "Swimming": "\ud83c\udfca", "Dance": "\ud83d\udc83", "Gymnastics": "\ud83e\udd38",
  "Scouts": "\u26fa", "Parks & Rec": "\ud83c\udfde", "Golf": "\u26f3", "Cheer": "\ud83d\udce3", "Outdoors": "\ud83c\udf32", "Other": "\ud83c\udfa8"
};
function loadIcons() {
  const f = path.join(ROOT, "data", "icons.js");
  if (!fs.existsSync(f)) return {};
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(f, "utf8").replace("window.KNOX_ICONS", "KNOX_ICONS") + "\n;this.__icons = typeof KNOX_ICONS !== 'undefined' ? KNOX_ICONS : {};", sandbox);
  return sandbox.__icons || {};
}
const ICONS = loadIcons();
function iconInitials(name) {
  const words = String(name || "").replace(/\(.*?\)/g, " ").replace(/[\u2013\u2014:,\/]/g, " ").split(/\s+/).filter((w) => w && !/^(the|of|and|&|for|in|at|a|an)$/i.test(w) && /[A-Za-z0-9]/.test(w));
  if (!words.length) return "?";
  const clean = (w) => w.replace(/[^A-Za-z0-9]/g, "");
  if (words.length === 1) return clean(words[0]).slice(0, 2).toUpperCase();
  return (clean(words[0]).charAt(0) + clean(words[1]).charAt(0)).toUpperCase();
}
function safeLocalImage(p) {
  return typeof p === "string" && /^\/img\/(icons|logos)\/[A-Za-z0-9._-]+\.(png|jpg|jpeg|webp|svg)$/.test(p) && fs.existsSync(path.join(ROOT, p)) ? p : null;
}
function iconHtml(item, size) {
  const act = (item.activities || [])[0] || "Other";
  const logo = item.claimed === true ? safeLocalImage(item.logo) : null;
  const rec = ICONS[item.id];
  const src = logo || (rec && rec.status === "icon" ? safeLocalImage(rec.icon) : null);
  const style = "--icon-size:" + size + "px";
  if (src) return '<span class="prog-icon' + (logo ? " is-logo" : "") + '" aria-hidden="true" style="' + style + '"><img src="' + esc(src) + '" alt="" width="' + size + '" height="' + size + '" loading="lazy" decoding="async"></span>';
  return '<span class="prog-icon is-badge" aria-hidden="true" style="' + style + ";--icon-bg:" + (ICON_COLORS[act] || ICON_COLORS.Other) + '"><span class="prog-initials">' + esc(iconInitials(item.name)) + '</span><span class="prog-emoji">' + (ICON_EMOJI[act] || ICON_EMOJI.Other) + "</span></span>";
}
function titleRowHtml(item, indent) {
  return indent + '<div class="card-title-row signup-title-row">' + iconHtml(item, 36) + '<h3 class="signup-name">' + esc(item.name) + "</h3></div>";
}

// ---------------------------------------------------------------- sign-ups page
function signupCardHtml(e, today) {
  const item = e.item, reg = e.reg, s = e.s;
  const cls = "reg-badge " + (s.state === "open" ? (s.closing ? "reg-closing" : "reg-open") : "reg-soon");
  const meta = [item.ageDisplay, (item.areas || []).length > 3 ? item.areas.slice(0, 3).join(", ") + " +" + (item.areas.length - 3) : (item.areas || []).join(", ")].filter(Boolean).join(" · ");
  const href = safeUrl(reg.url) || safeUrl(item.website);
  const src = safeUrl(reg.source);
  return [
    '        <li data-reg-id="' + esc(item.id) + '">',
    '          <article class="signup-card">',
    '            <div class="signup-top"><span class="' + cls + '" data-reg-badge>' + esc(s.label) + "</span>" + (reg.season ? '<span class="signup-season">' + esc(reg.season) + "</span>" : "") +
      '<button type="button" class="fav-btn" data-fav-id="' + esc(item.id) + '" data-fav-name="' + esc(item.name) + '" aria-pressed="false" aria-label="' + esc("Save " + item.name + " to My Programs") + '"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.9l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17l-5.6 3.1 1.2-6.3L3 9.5l6.3-.8z"/></svg><span class="fav-text">Save</span></button></div>',
    titleRowHtml(item, "            "),
    '            <p class="signup-when' + (s.closing ? " is-urgent" : "") + '" data-reg-when>' + esc(s.detail) + "</p>",
    meta ? '            <p class="signup-meta">' + esc(meta) + "</p>" : "",
    reg.note ? '            <p class="signup-note">' + esc(reg.note) + "</p>" : "",
    '            <div class="signup-actions">' +
      (href ? '<a class="btn signup-register" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer" aria-label="' + (s.state === "open" ? "Register for " : "Registration info for ") + esc(item.name) + ' (opens in a new tab)">' + (s.state === "open" ? "Register" : "Registration info") + "</a>" : "") +
      (src ? '<a class="signup-source" href="' + esc(src) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc("Checked " + REG.fmt(REG.parse(reg.verified), today) + ": official source for " + item.name + " dates (opens in a new tab)") + '">Checked ' + esc(REG.fmt(REG.parse(reg.verified), today)) + "</a>" : "") +
      (s.opens != null || s.closes != null ? '<button type="button" class="cal-btn" data-cal-id="' + esc(item.id) + '" data-cal-name="' + esc(item.name) + '">Add to calendar</button>' : "") + "</div>",
    "          </article>",
    "        </li>"
  ].filter(Boolean).join("\n");
}

// "Updated Dec 13, 2026" built from the YYYY-MM-DD parts (local date, no UTC shift).
function updatedLabel(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return "Updated " + d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

// Slim seasonal "Need gear for spring?" strip: links to the spring guide gear checklists plus a few
// specific item links from active affiliate partners (SoccerGarage, Destira, Amazon). Text-only links.
const SPRING_GEAR_DISCLOSURE = "Affiliate links: we may earn a commission from qualifying purchases at no extra cost to you. As an Amazon Associate I earn from qualifying purchases.";
function springGearStripHtml() {
  const guides = [
    ["../guides/spring-soccer-knoxville-2027/#gear", "Spring soccer gear checklist"],
    ["../guides/spring-baseball-softball-knoxville-2027/#gear", "Baseball, tee-ball &amp; softball gear checklist"],
    ["../guides/gymnastics-dance-swim-knoxville-2027/#gear", "Gymnastics, dance &amp; swim gear checklist"]
  ];
  const shops = [
    ["https://www.jdoqocy.com/click-101958197-10479704", "SoccerGarage.com", "soccer gear"],
    ["https://www.jdoqocy.com/click-101958197-15736292?url=https%3A%2F%2Fdestira.com%2Fcollections%2Fall-swim", "Destira swimsuits", ""],
    ["https://www.amazon.com/s?k=youth+soccer+shin+guards&amp;tag=knoxkidsports-20", "Youth shin guards", "on Amazon"],
    ["https://www.amazon.com/s?k=youth+baseball+glove&amp;tag=knoxkidsports-20", "Youth baseball glove", "on Amazon"]
  ];
  const ext = ' target="_blank" rel="sponsored nofollow noopener"';
  const tab = '<span class="visually-hidden"> (opens in a new tab)</span>';
  return [
    '    <aside class="spring-gear" aria-labelledby="spring-gear-heading">',
    '      <p class="spring-gear-title" id="spring-gear-heading">Need gear for spring?</p>',
    '      <ul class="spring-gear-guides">',
    guides.map((g) => '        <li><a href="' + g[0] + '">' + g[1] + ' <span aria-hidden="true">&rarr;</span></a></li>').join("\n"),
    "      </ul>",
    '      <ul class="spring-gear-shops" aria-label="Shop spring gear basics">',
    shops.map((x) => '        <li><a class="spring-gear-shop" href="' + x[0] + '"' + ext + ">" + x[1] + (x[2] ? ' <span class="spring-gear-store">' + x[2] + "</span>" : "") + ' <span aria-hidden="true">&#8599;</span>' + tab + "</a></li>").join("\n"),
    "      </ul>",
    '      <p class="spring-gear-disclosure">' + esc(SPRING_GEAR_DISCLOSURE) + "</p>",
    "    </aside>"
  ].join("\n");
}

function buildSignupsPage(listings, regs, updated) {
  const label = updatedLabel(updated);
  const now = new Date();
  const today = REG.dayOf(now);
  const all = REG.active(listings, regs, now, true);
  const open = all.filter((e) => e.s.state === "open");
  const soon = all.filter((e) => e.s.state !== "open");
  const group = (id, title, items) => [
    '    <section class="signups-page-group" data-reg-group aria-labelledby="' + id + '">',
    '      <h2 id="' + id + '">' + esc(title) + "</h2>",
    '      <ul class="signup-grid">',
    items.map((e) => signupCardHtml(e, today)).join("\n"),
    "      </ul>",
    "    </section>"
  ].join("\n");
  const summaryCounts = [open.length ? open.length + " open now" : "", soon.length ? soon.length + " opening soon" : ""].filter(Boolean).join(" · ");
  const body = [
    '    <div class="hub-bar signups-hub-bar">',
    '      <p class="hub-trust"><span class="trust-dot" aria-hidden="true"></span><strong>' + esc(summaryCounts || "Verified sign-ups") + '</strong>' + (label ? ' <span aria-hidden="true">&middot;</span> <time data-signups-updated datetime="' + esc(updated) + '">' + esc(label) + '</time>' : '') + '</p>',
    '      <div class="hub-pills">',
    '        <a class="hub-pill hub-pill-guide" href="../guides/spring-2027-registration-deadlines-knoxville/">Spring 2027 deadlines &rarr;</a>',
    '        <a class="hub-pill" href="../">All programs</a>',
    '        <a class="hub-pill" href="../add-your-program/">Add sign-up dates</a>',
    "      </div>",
    "    </div>",
    open.length ? group("open-now", "Registration open now", open) : "",
    soon.length ? group("opening-soon", "Opening soon", soon) : "",
    "<aside class=\"season-prep season-prep-page\" aria-label=\"2027 spring prep and winter break ideas\">",
    "<p class=\"season-prep-row\"><span class=\"season-prep-label\">Planning for 2027 or looking for Winter Break ideas?</span> <a href=\"../guides/spring-soccer-knoxville-2027/\">Spring Soccer</a> <span aria-hidden=\"true\">&middot;</span> <a href=\"../guides/spring-baseball-softball-knoxville-2027/\">Baseball &amp; Softball</a> <span aria-hidden=\"true\">&middot;</span> <a href=\"../guides/gymnastics-dance-swim-knoxville-2027/\">Gymnastics, Dance &amp; Swim</a> <span aria-hidden=\"true\">&middot;</span> <a href=\"../guides/spring-flag-football-knoxville-2027/\">Flag Football</a></p>",
    "<p class=\"season-prep-row season-prep-wq\">School out through Jan 4? <a href=\"https://weekend.knoxkidsports.com/guides/winter-break-activities-for-kids-in-knoxville/\">Find Knoxville winter break outings on Weekend Quest <span aria-hidden=\"true\">&rarr;</span></a></p>",
    "</aside>",
    springGearStripHtml(),
    '    <p class="signups-status" data-reg-empty' + (all.length ? " hidden" : "") + ">No verified sign-up windows are open right now. Check back soon, or browse all programs.</p>",
    '    <section class="page-panel" aria-labelledby="missing-heading">',
    '      <h2 id="missing-heading">Don&#39;t see your league or camp?</h2>',
    "      <p>We only list dates we can confirm on a program&#39;s official site. Coaches and directors can send us registration dates in a minute, and listings are always free.</p>",
    '      <p><a class="btn" href="../add-your-program/">Add your program</a></p>',
    "    </section>"
  ].join("\n");
  const graph = [{
    "@type": "ItemList", "@id": SITE + "/sign-ups/#list", name: "Kids sports registration open now in Knoxville", numberOfItems: all.length,
    itemListElement: all.map((e, i) => { const o = { "@type": "ListItem", position: i + 1, name: e.item.name }; const u = safeUrl(e.reg.url) || safeUrl(e.item.website); if (u) o.url = u; return o; })
  }];
  return {
    html: shell({
      slug: "sign-ups", crumb: "Sign-ups Open Now", schemaType: "CollectionPage",
      schemaExtra: { mainEntity: { "@id": SITE + "/sign-ups/#list" } }, graph: graph,
      title: "Kids Sports Registration Open Now in Knoxville",
      h1: "Kids Sports Registration Open Now in Knoxville",
      description: "Youth sports, camps and activities in Knoxville, Farragut, Maryville, Oak Ridge, Sevierville and East Tennessee with registration open now or opening soon, plus each sign-up deadline.",
      lead: "Spring leagues, camps and classes signing up now, with deadlines, in Knoxville and the surrounding East Tennessee towns.",
      body: body,
      scripts: ["../data/registrations.js", "../signups.js", "../calendar.js"]
    }),
    open: open.length, soon: soon.length
  };
}

function buildAddPage() {
  const body = [
    '    <section class="page-panel" aria-labelledby="form-heading">',
    '      <h2 id="form-heading">Tell us about your program</h2>',
    "      <p>Coaches, leagues, studios, clubs, camps and parks departments in Knoxville, Knox County and nearby East Tennessee towns can add a youth program here. Fill in what you can. Only the fields marked * are required.</p>",
    programFormHtml("add", "      "),
    "    </section>",
    '    <section class="intro" aria-labelledby="next-heading">',
    '      <h2 id="next-heading">What happens next</h2>',
    "      <p>We check your details against your official website, then add the listing, usually within a few days. If you include registration dates, your program also shows up in <a href=\"../sign-ups/\">Sign-ups Open Now</a> while registration is open.</p>",
    "      <p>Already listed and something changed? Use the <strong>Report an update</strong> link on your listing, or email <a href=\"mailto:" + CONTACT_EMAIL + "\">" + CONTACT_EMAIL + "</a>. Want extra visibility? Ask about featured placements in the same email.</p>",
    "      <p class=\"coach-offer-program\">Private coach, or run a program and want to be Featured? <a href=\"/for-coaches-and-programs/\">Get listed free for 3 months</a>. Coach spots are $25/month and Featured programs $40/month after the free trial. No contract, no card needed now.</p>",
    "    </section>"
  ].join("\n");
  return shell({
    slug: "add-your-program", crumb: "Add Your Program",
    title: "Add Your Youth Program (Free Listing)",
    h1: "Add Your Program",
    description: "List your youth sports league, club, camp or class on Knox Kids Sports & Clubs for free. Reach Knoxville-area parents looking for kids activities by age, sport, season and area.",
    lead: "Free listings for youth sports, clubs, camps and activities serving Knoxville and East Tennessee families.",
    body: body,
    scripts: ["../signups.js"]
  });
}

// Homepage "Signing up now": write the section into index.html at build time, visible, with the cards
// signups.js would render for today. Before this, the section was hidden until signups.js ran, and showing it
// pushed the listings down (layout shift on phones). signups.js re-renders the same cards, so nothing moves.
function updateIndexSignups(listings, regs) {
  const file = path.join(ROOT, "index.html");
  const html = fs.readFileSync(file, "utf8");
  const now = new Date();
  const today = REG.dayOf(now);
  const all = REG.active(listings, regs, now, false);
  // Horizontal strip: every active sign-up is a card in the row (it scrolls sideways, so extra cards add no height).
  const cards = all.map((e) => signupCardHtml(e, today).replace(' data-reg-id="' + esc(e.item.id) + '"', ""));
  const openCount = all.filter((e) => e.s.state === "open").length;
  const statusText = all.length
    ? (openCount ? (openCount + " program" + (openCount === 1 ? "" : "s") + " open now") : "") +
      (all.length - openCount ? (openCount ? ", " : "") + (all.length - openCount) + " opening soon" : "") + "."
    : "";
  const block = [
    "      <!-- signups-prerender:start -->",
    '      <ul class="signup-grid signup-track" id="signups-track" data-signup-list tabindex="0" role="region" aria-label="Programs signing up now, scroll sideways for more">',
    cards.join("\n"),
    "      </ul>",
    "      <!-- signups-prerender:end -->"
  ].join("\n");
  let next = html;
  const reBlock = /[ \t]*<!-- signups-prerender:start -->[\s\S]*?<!-- signups-prerender:end -->|[ \t]*<ul class="signup-grid" data-signup-list><\/ul>/;
  if (!reBlock.test(next)) { console.warn("index.html: signups list not found, pre-render skipped"); return; }
  next = next.replace(reBlock, block);
  next = next.replace(/<section id="signups" class="signups signups-strip" aria-labelledby="signups-title"(?: hidden)?>/,
    all.length ? '<section id="signups" class="signups signups-strip" aria-labelledby="signups-title">' : '<section id="signups" class="signups signups-strip" aria-labelledby="signups-title" hidden>');
  // Compact count beside the title + "See all N" link.
  next = next.replace(/<span class="signups-count" data-signups-count>[^<]*<\/span>/, '<span class="signups-count" data-signups-count>' + all.length + "</span>");
  next = next.replace(/<span data-signups-total>[^<]*<\/span>/, "<span data-signups-total>" + all.length + "</span>");
  next = next.replace(/<p class="visually-hidden" data-signup-status role="status" aria-live="polite">[^<]*<\/p>/,
    '<p class="visually-hidden" data-signup-status role="status" aria-live="polite">' + esc(statusText) + "</p>");
  if (next !== html) fs.writeFileSync(file, next);
  console.log("pre-rendered homepage Signing up now (" + all.length + " active, " + cards.length + " cards in HTML)");
}

// ---------------------------------------------------------------- index + sitemap
function updateIndex() {
  const file = path.join(ROOT, "index.html");
  const html = fs.readFileSync(file, "utf8");
  const re = /([ \t]*)<!-- program-form:start -->[\s\S]*?<!-- program-form:end -->/;
  const m = re.exec(html);
  if (!m) { console.warn("index.html: program-form markers not found, skipped"); return false; }
  const indent = m[1];
  const next = html.replace(re, indent + "<!-- program-form:start -->\n" + programFormHtml("dlg", indent) + "\n" + indent + "<!-- program-form:end -->");
  if (next !== html) fs.writeFileSync(file, next);
  return true;
}

function updateIndexLabel(updated) {
  const file = path.join(ROOT, "index.html");
  const html = fs.readFileSync(file, "utf8");
  const label = updatedLabel(updated);
  const re = /<p class="[^"]*" data-signups-updated[^>]*>(?:<time[^>]*>[^<]*<\/time>)?<\/p>/;
  if (!re.test(html)) { console.warn("index.html: signups-updated placeholder not found, skipped"); return; }
  const next = html.replace(re, label
    ? '<p class="visually-hidden" data-signups-updated><time datetime="' + esc(updated) + '">' + esc(label) + "</time></p>"
    : '<p class="visually-hidden" data-signups-updated hidden></p>');
  if (next !== html) fs.writeFileSync(file, next);
}

function updateSitemap() {
  const file = path.join(ROOT, "sitemap.xml");
  if (!fs.existsSync(file)) return 0;
  let xml = fs.readFileSync(file, "utf8");
  const lastmod = todayIso();
  let added = 0;
  [["sign-ups", "daily", "0.9"], ["add-your-program", "monthly", "0.5"]].forEach(([slug, freq, pri]) => {
    const loc = SITE + "/" + slug + "/";
    if (xml.indexOf("<loc>" + loc + "</loc>") !== -1) return;
    xml = xml.replace("</urlset>", "  <url>\n    <loc>" + loc + "</loc>\n    <lastmod>" + lastmod + "</lastmod>\n    <changefreq>" + freq + "</changefreq>\n    <priority>" + pri + "</priority>\n  </url>\n</urlset>");
    added++;
  });
  if (added) fs.writeFileSync(file, xml);
  return (xml.match(/<url>/g) || []).length;
}

function build(helpers) {
  if (helpers) HELPERS = helpers;
  const listings = loadWindowData("data/listings.js", "KNOX_LISTINGS");
  const regs = loadWindowData("data/registrations.js", "KNOX_REGISTRATIONS");
  const ids = new Set(listings.map((l) => l.id));
  Object.keys(regs).forEach((id) => {
    if (!ids.has(id)) throw new Error("data/registrations.js: unknown listing id " + id);
    const r = regs[id];
    ["opens", "closes", "hideAfter", "verified"].forEach((k) => {
      if (r[k] != null && REG.parse(r[k]) == null) throw new Error("data/registrations.js: bad " + k + " date for " + id);
    });
    if (!safeUrl(r.url) || !safeUrl(r.source)) throw new Error("data/registrations.js: url and source must be http(s) for " + id);
  });
  const updated = loadWindowData("data/registrations.js", "KNOX_REGISTRATIONS_UPDATED");
  if (updated != null && REG.parse(updated) == null) throw new Error("data/registrations.js: KNOX_REGISTRATIONS_UPDATED must be YYYY-MM-DD");
  const s = buildSignupsPage(listings, regs, updated);
  fs.mkdirSync(path.join(ROOT, "sign-ups"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "sign-ups", "index.html"), s.html);
  console.log("wrote sign-ups/index.html (" + s.open + " open, " + s.soon + " opening soon of " + Object.keys(regs).length + " verified windows)");
  fs.mkdirSync(path.join(ROOT, "add-your-program"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "add-your-program", "index.html"), buildAddPage());
  console.log("wrote add-your-program/index.html");
  if (updateIndex()) console.log("refreshed Add your program form in index.html");
  updateIndexLabel(updated);
  updateIndexSignups(listings, regs);
  const count = updateSitemap();
  if (count) console.log("sitemap.xml now has " + count + " URLs");
}

module.exports = { build: build, programFormHtml: programFormHtml };
// Run on its own: build-seo-pages.js regenerates everything and calls build() with its page chrome.
if (require.main === module) require("./build-seo-pages.js");
