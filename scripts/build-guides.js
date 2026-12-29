#!/usr/bin/env node
// Dates are Knoxville-local so registration statuses match what families see.
process.env.TZ = "America/New_York";
/**
 * Builds the 2027 seasonal + first-season gear guides for https://knoxkidsports.com
 *   - guides/index.html                      hub listing every guide
 *   - guides/<slug>/index.html               one page per guide in GUIDES below
 *   - sitemap.xml                            adds the hub + guide URLs
 *   - guide callouts on matching sport/season pages, and a "Guides" link in the
 *     homepage and 404 header/footer (generated pages get theirs from siteHeader/footerHtml)
 * Runs automatically at the end of scripts/build-seo-pages.js.
 * Program lists and sign-up windows come from data/listings.js and data/registrations.js,
 * so the guides only ever show verified programs and dates. Zero dependencies.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://knoxkidsports.com";
const SITE_NAME = "Knox Kids Sports & Clubs";
const CONTACT_EMAIL = "hello@knoxkidsports.com";
const GUIDES_UPDATED = "2026-12-17";
const REG = require(path.join(ROOT, "signups.js"));

function loadWindowData(file, key) {
  const f = path.join(ROOT, file);
  if (!fs.existsSync(f)) return null;
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(f, "utf8"), sandbox, { filename: file });
  return sandbox.window[key];
}
function esc(v) {
  return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function safeUrl(url) {
  try { const u = new URL(url); return u.protocol === "https:" || u.protocol === "http:" ? u.href : null; } catch (e) { return null; }
}
function safeJson(obj) {
  return JSON.stringify(obj, null, 2).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}
const has = (item, field, value) => (item[field] || []).indexOf(value) !== -1;
const anyAct = (acts) => (item) => acts.some((a) => has(item, "activities", a));

// ---------- Icons (same rules as scripts/build-seo-pages.js) ----------
const ICON_COLORS = {
  "Soccer": "#1d6f42", "Baseball/Softball": "#b45309", "Basketball": "#c2410c", "Flag Football": "#7c3aed", "Lacrosse": "#0e7490",
  "Hockey": "#1e40af", "Martial Arts": "#991b1b", "Swimming": "#0369a1", "Dance": "#be185d", "Gymnastics": "#6d28d9",
  "Scouts": "#3f6212", "Parks & Rec": "#166534", "Golf": "#15803d", "Cheer": "#a21caf", "Outdoors": "#365314", "Other": "#475569"
};
const ICON_EMOJI = {
  "Soccer": "\u26bd", "Baseball/Softball": "\u26be", "Basketball": "\ud83c\udfc0", "Flag Football": "\ud83c\udfc8", "Lacrosse": "\ud83e\udd4d",
  "Hockey": "\ud83c\udfd2", "Martial Arts": "\ud83e\udd4b", "Swimming": "\ud83c\udfca", "Dance": "\ud83d\udc83", "Gymnastics": "\ud83e\udd38",
  "Scouts": "\u26fa", "Parks & Rec": "\ud83c\udfde", "Golf": "\u26f3", "Cheer": "\ud83d\udce3", "Outdoors": "\ud83c\udf32", "Other": "\ud83c\udfa8"
};
const ICONS = loadWindowData("data/icons.js", "KNOX_ICONS") || {};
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

// ---------- Affiliate links ----------
const AMAZON_TAG = "knoxkidsports-20";
const amazon = (q) => "https://www.amazon.com/s?k=" + encodeURIComponent(q).replace(/%20/g, "+") + "&tag=" + AMAZON_TAG;
const SOCCERGARAGE = "https://www.jdoqocy.com/click-101958197-10479704";
const DESTIRA = {
  gymnastics: "https://www.kqzyfj.com/click-101958197-15736292?url=https%3A%2F%2Fdestira.com%2Fcollections%2Fleotard",
  dance: "https://www.anrdoezrs.net/click-101958197-15736292?url=https%3A%2F%2Fdestira.com%2Fcollections%2Fdance-wear",
  swim: "https://www.jdoqocy.com/click-101958197-15736292?url=https%3A%2F%2Fdestira.com%2Fcollections%2Fall-swim"
};
const DISCLOSURE = "Affiliate links: we may earn a commission from qualifying purchases at no extra cost to you. As an Amazon Associate I earn from qualifying purchases.";
const AMZ = "Check on Amazon";
const NEW_TAB = '<span class="visually-hidden"> (opens in a new tab)</span>';

function gearBtn(label, href, kind, note) {
  return { label: label, href: href, kind: kind || "", note: note || "" };
}
function gearButtonsHtml(buttons) {
  return [
    '        <ul class="guide-gear-links">',
    buttons.map((b) => {
      const u = safeUrl(b.href);
      if (!u) throw new Error("Bad gear link: " + b.href);
      return '          <li><a class="btn guide-gear-btn' + (b.kind === "featured" ? " is-featured" : " btn-outline") + '" href="' + esc(u) + '" target="_blank" rel="sponsored nofollow noopener">' +
        esc(b.label) + NEW_TAB + "</a>" + (b.note ? '<span class="guide-gear-note">' + esc(b.note) + "</span>" : "") + "</li>";
    }).join("\n"),
    "        </ul>"
  ].join("\n");
}

function tableHtml(caption, head, rows) {
  return [
    '      <div class="guide-table-wrap" role="region" aria-label="' + esc(caption) + '" tabindex="0">',
    '      <table class="guide-table">',
    "        <caption>" + esc(caption) + "</caption>",
    "        <thead><tr>" + head.map((h) => '<th scope="col">' + esc(h) + "</th>").join("") + "</tr></thead>",
    "        <tbody>",
    rows.map((r) => "          <tr>" + r.map((c, i) => i === 0 ? '<th scope="row">' + esc(c) + "</th>" : "<td>" + esc(c) + "</td>").join("") + "</tr>").join("\n"),
    "        </tbody>",
    "      </table>",
    "      </div>"
  ].join("\n");
}

// ---------- Guide content ----------
// Section text may use {count} (programs matched) and {signups} (open/upcoming sign-ups shown).
const GUIDES = [
  {
    slug: "spring-soccer-knoxville-2027",
    short: "Spring 2027 Soccer",
    emoji: "\u26bd",
    h1: "Spring 2027 Youth Soccer in Knoxville: Registration Deadlines, Leagues & First-Season Gear Checklist",
    title: "Spring 2027 Youth Soccer in Knoxville: Deadlines & Gear Checklist",
    description: "Spring 2027 youth soccer in Knoxville: open and upcoming sign-ups with deadlines, local leagues by area, and a first-season gear checklist with ball sizes by age.",
    lead: "Sign-up dates, local leagues and what to buy for your kid's first spring season.",
    cardText: "Spring sign-up deadlines, Knoxville-area leagues and a first-season gear checklist with ball sizes by age.",
    match: anyAct(["Soccer"]),
    programsHeading: "Knoxville-area soccer programs",
    dirLinks: [["/soccer/", "See all soccer programs"], ["/spring-sports/", "All spring sports"]],
    calloutPages: ["soccer"],
    intro: [
      "Spring is a big soccer season around Knoxville. AYSO regions, rec leagues and club academies all run spring programs, and many open registration in the winter, so it pays to check dates early.",
      "Below you'll find the soccer sign-ups we have verified on official program sites, {count} local soccer programs with links to each program's details, and a simple gear checklist for a first season."
    ],
    toc: [["open-signups", "Open & upcoming sign-ups"], ["programs", "Local soccer programs"], ["gear", "First-season gear checklist"], ["faq", "Parent questions"]],
    tipsHeading: "Before you register",
    tips: [
      "Check the age or birth-year cutoff. Leagues group players by age or birth year, and the rules differ from program to program.",
      "Ask whether the league provides a jersey. Many rec leagues include one with registration; cleats, shin guards and socks are usually up to the family.",
      "Look for volunteer needs. Rec leagues often rely on parent volunteers, and new coaches are usually welcome.",
      "Put the deadline on your calendar. Popular age groups can fill, and some programs register first come, first served."
    ],
    gearIntro: "Most first-season players need only a few basics. Ask your league what it provides before you buy, and check the size guide on each product.",
    gear: [
      {
        heading: "Soccer ball size by age",
        html: tableHtml("Typical soccer ball sizes by age (always confirm with your league)", ["Age group", "Typical ball size"], [
          ["Under 8 (about ages 4\u20137)", "Size 3"],
          ["Under 9 to Under 12 (about ages 8\u201311)", "Size 4"],
          ["Under 13 and up (about age 12+)", "Size 5"]
        ]),
        note: "These are the sizes youth soccer commonly uses. Your league's rules are the final word, especially near an age cutoff."
      },
      {
        heading: "First-season checklist",
        list: [
          ["Soccer ball", "in the right size for your child's age group, for practice at home or the park.", { href: amazon("youth soccer ball size 3 4 5"), text: AMZ }],
          ["Cleats", "soccer cleats with a little growing room; many rec fields allow molded cleats.", { href: amazon("kids soccer cleats"), text: AMZ }],
          ["Shin guards", "sized by height; most leagues require them for games.", { href: amazon("youth soccer shin guards"), text: AMZ }],
          ["Soccer socks", "long socks that pull up over the shin guards.", { href: amazon("youth soccer socks"), text: AMZ }],
          ["Water bottle", "labeled with your child's name."],
          ["Soccer bag", "to keep cleats, ball, shin guards and a jacket together.", { href: amazon("youth soccer bag"), text: AMZ }],
          ["Extras", "sunscreen, a light rain jacket and a folding chair for parents on the sideline."]
        ]
      }
    ],
    gearButtons: [
      gearBtn("SoccerGarage: youth soccer gear", SOCCERGARAGE, "featured", "Soccer gear specialist")
    ],
    faq: [
      { q: "When does spring soccer registration open in Knoxville?", a: "It depends on the program. Some Knoxville-area leagues open spring registration in the fall or early winter and close it in January or February, while others open later in the winter. The sign-up list on this page shows the dates we have verified on official program sites, and each program's page links to its official registration page." },
      { q: "What size soccer ball does my child need?", a: "Youth soccer commonly uses a size 3 ball for players under 8, a size 4 ball for under 9 through under 12, and a size 5 ball for under 13 and older. Check your league's rules, because age cutoffs vary." },
      { q: "Does my child need cleats for rec soccer?", a: "Cleats are not always required, but most kids find soccer cleats give better grip on grass. Ask your league whether it has rules about cleat types, and make sure shin guards are worn for games." },
      { q: "What is the difference between rec and club soccer?", a: "Recreational leagues usually focus on fun, learning and playing time, with volunteer coaches and practices close to home. Club programs are more competitive, often hold tryouts and may travel for games. Many kids start in rec soccer and try club later if they want more." },
      { q: "Can my toddler or preschooler play soccer in Knoxville?", a: "Yes. Several local programs offer toddler and preschool classes, some starting around age 2 or 3. Use the age filter on the homepage and choose ages 3 to 5 to see programs for the youngest players." }
    ],
    related: ["spring-2027-registration-deadlines-knoxville", "spring-baseball-softball-knoxville-2027", "spring-flag-football-knoxville-2027", "summer-camps-knoxville-2027"]
  },
  {
    slug: "spring-baseball-softball-knoxville-2027",
    short: "Spring 2027 Baseball & Softball",
    emoji: "\u26be",
    h1: "Spring 2027 Youth Baseball, Tee-Ball & Softball in Knoxville: Leagues, Deadlines & Gear Checklist",
    title: "Spring 2027 Youth Baseball, Tee-Ball & Softball in Knoxville: Leagues & Gear",
    description: "Spring 2027 youth baseball, tee-ball and softball in Knoxville: open and upcoming sign-ups with deadlines, local leagues by area, and a gear checklist with glove and bat sizing.",
    lead: "Tee-ball, baseball and softball sign-ups, local leagues and a first-season gear checklist.",
    cardText: "Tee-ball, baseball and softball sign-ups, local leagues, and glove and bat sizing for a first season.",
    match: anyAct(["Baseball/Softball"]),
    programsHeading: "Knoxville-area baseball, tee-ball & softball programs",
    dirLinks: [["/baseball-softball/", "See all baseball & softball programs"], ["/spring-sports/", "All spring sports"]],
    calloutPages: ["baseball-softball"],
    intro: [
      "Spring is baseball and softball season across Knox County and the surrounding towns. Community leagues, Little League programs and parks departments run tee-ball for the youngest players up through teen divisions, and many open registration in the winter.",
      "Below you'll find the baseball and softball sign-ups we have verified on official program sites, {count} local programs with links to each program's details, and a gear checklist with glove and bat sizing."
    ],
    toc: [["open-signups", "Open & upcoming sign-ups"], ["programs", "Local baseball & softball programs"], ["gear", "First-season gear checklist"], ["faq", "Parent questions"]],
    tipsHeading: "Before you register",
    tips: [
      "Know the division names. Tee-ball (sometimes called wee ball or blastball) is usually the youngest level, followed by coach pitch and then player pitch divisions.",
      "Check the age cutoff date. Leagues often use a player's age as of a set date to place them in a division.",
      "Ask about evaluations. Some leagues hold evaluations for older divisions before teams are formed.",
      "Ask what the league supplies. Helmets, bats and catcher's gear are sometimes shared by the team, especially at the youngest levels."
    ],
    gearIntro: "A first season usually needs a glove, a bat if the league doesn't supply one, a helmet for batting, and comfortable clothes. Sizing depends on age and size, so try gear on when you can.",
    gear: [
      {
        heading: "Glove sizing by age",
        html: tableHtml("Typical youth baseball and softball glove sizes by age", ["Age", "Typical glove size"], [
          ["Ages 3\u20135 (tee-ball)", "9\u201310 inches"],
          ["Ages 6\u20138", "10\u201311 inches"],
          ["Ages 9\u201311", "11\u201311.5 inches"],
          ["Ages 12 and up", "11.5\u201312.5 inches"]
        ]),
        note: "Glove size is measured from the top of the index finger to the heel. A smaller glove is easier for young players to close. Softball gloves are often a bit larger with a deeper pocket."
      },
      {
        heading: "Bat length",
        html: tableHtml("Typical youth bat lengths by age (a starting point only)", ["Age", "Typical bat length"], [
          ["Ages 4\u20135 (tee-ball)", "24\u201325 inches"],
          ["Ages 6\u20137", "26\u201327 inches"],
          ["Ages 8\u20139", "27\u201328 inches"],
          ["Ages 10\u201311", "28\u201330 inches"],
          ["Ages 12 and up", "30\u201332 inches"]
        ]),
        note: "Height and strength matter more than age. A common check for weight: have your child hold the bat straight out to the side with one hand; if they can hold it steady for a few seconds, the weight is about right. Leagues set rules on bat certifications (such as USA Baseball stamps), so check before buying."
      },
      {
        heading: "First-season checklist",
        list: [
          ["Glove", "sized for your child's age, broken in before the first practice.", { href: amazon("youth baseball glove"), text: AMZ }],
          ["Bat", "if the league doesn't supply one, with a certification the league allows.", { href: amazon("youth tee ball baseball bat"), text: AMZ }],
          ["Batting helmet", "check first that the league doesn't already provide helmets.", { href: amazon("youth baseball batting helmet"), text: AMZ }],
          ["Cleats", "molded rubber cleats are common for youth baseball and softball; metal spikes are usually only for older players.", { href: amazon("kids baseball cleats"), text: AMZ }],
          ["Baseball or softball pants and belt", "many leagues ask for team uniform pants; check before buying.", { href: amazon("youth baseball pants belt"), text: AMZ }],
          ["Gear bag", "a bat bag to carry the glove, bat, helmet, water bottle and snacks.", { href: amazon("youth baseball bat bag"), text: AMZ }],
          ["Extras", "a water bottle, sunscreen and an athletic cup for boys in player-pitch divisions."]
        ]
      }
    ],
    faq: [
      { q: "When does spring baseball registration open in Knoxville?", a: "Many Knoxville-area baseball and softball leagues open spring registration between December and February, and some close it in January or February. The sign-up list on this page shows the dates we have verified on official program sites." },
      { q: "What age can my child start tee-ball?", a: "Many local leagues start tee-ball around age 3 or 4. Check each program's age range on its program page, and confirm the age cutoff date with the league." },
      { q: "What size glove should my child use?", a: "Young tee-ball players often start with a 9 to 10 inch glove, players around 6 to 8 with 10 to 11 inches, and older players with 11.5 to 12.5 inches. A glove that is easy to close helps young players catch the ball." },
      { q: "Does my child need their own bat and helmet?", a: "Not always. Some leagues and teams share bats and helmets, especially for tee-ball. Ask the league what it provides before buying, and check which bat certifications it allows." },
      { q: "Is there softball for girls in the Knoxville area?", a: "Yes. Several local leagues offer girls' softball alongside baseball, from young divisions up through teen levels. Each program page lists the ages and seasons it offers." }
    ],
    related: ["spring-2027-registration-deadlines-knoxville", "spring-soccer-knoxville-2027", "spring-flag-football-knoxville-2027", "summer-camps-knoxville-2027"]
  },
  {
    slug: "gymnastics-dance-swim-knoxville-2027",
    signupFilter: (item, reg) => /swim|dance|gymnast|tumbl/i.test((reg.season || "") + " " + (reg.note || "")),
    short: "Gymnastics, Dance & Swim Starter Guide",
    emoji: "\ud83e\udd38",
    h1: "Knoxville Kids Gymnastics, Dance & Swim Starter Guide (2027): Classes & What to Buy",
    title: "Knoxville Kids Gymnastics, Dance & Swim Starter Guide (2027)",
    description: "Starting gymnastics, dance or swim lessons in Knoxville in 2027: local classes and teams, current sign-ups, and what kids really need for a first class, from leotards to goggles.",
    lead: "Local classes and teams, current sign-ups, and what your child really needs for a first class.",
    cardText: "Local gymnastics, dance and swim classes, current sign-ups, and what to buy for a first class.",
    match: anyAct(["Gymnastics", "Dance", "Swimming"]),
    programsHeading: "Knoxville-area gymnastics, dance & swim programs",
    dirLinks: [["/gymnastics/", "Gymnastics & tumbling"], ["/dance/", "Dance classes"], ["/swimming/", "Swim lessons & teams"]],
    calloutPages: ["gymnastics", "dance", "swimming"],
    intro: [
      "Gymnastics, dance and swimming run year-round in Knoxville, so families can start in almost any season. Many gyms and studios offer trial classes, and swim lessons often run in sessions through the year.",
      "Below you'll find the sign-ups we have verified on official program sites, {count} local gymnastics, dance and swim programs, and a starter list of what kids actually need for each."
    ],
    toc: [["open-signups", "Open & upcoming sign-ups"], ["programs", "Local programs"], ["gear", "Starter gear checklist"], ["faq", "Parent questions"]],
    tipsHeading: "Getting started",
    tips: [
      "Ask about a trial class. Many gyms and studios let new students try a class before committing to a session.",
      "Check the dress code before buying. Studios and teams often have required leotards, shoes or suits, especially for performances and meets.",
      "Look at the schedule. Classes are often grouped by age and level, and popular times can fill.",
      "For swim, ask about placement. Many pools do a short swim assessment to place kids in the right level."
    ],
    gearIntro: "For a first class, keep it simple. Comfortable, fitted clothes and hair tied back are enough for many beginner gymnastics and dance classes, and most pools only ask for a swimsuit. Buy more once you know the studio's or team's requirements.",
    gear: [
      {
        heading: "Gymnastics & tumbling",
        list: [
          ["Leotard", "a fitted leotard makes it easy for coaches to see form; many beginner classes allow fitted shorts or leggings and a T-shirt.", { href: DESTIRA.gymnastics, text: "Shop Destira" }],
          ["Bare feet", "most classes are done barefoot, so shoes usually aren't needed."],
          ["Hair ties", "keep hair tied back and out of the face."],
          ["Grips", "only for older competitive gymnasts on bars; beginners don't need them.", { href: amazon("gymnastics grips kids"), text: AMZ }],
          ["Water bottle", "labeled with your child's name."]
        ],
        buttons: [
          gearBtn("Shop gymnastics leotards", DESTIRA.gymnastics, "featured"),
          gearBtn("Home tumbling mats on Amazon", amazon("kids tumbling mat gymnastics"), "amazon")
        ]
      },
      {
        heading: "Dance",
        list: [
          ["Ballet shoes", "soft ballet slippers in the studio's preferred color, if ballet is part of the class.", { href: amazon("kids ballet shoes"), text: AMZ }],
          ["Tap shoes", "only if your child takes tap.", { href: amazon("kids tap shoes"), text: AMZ }],
          ["Tights", "footed or footless, usually in pink or the studio's color.", { href: amazon("girls dance tights"), text: AMZ }],
          ["Leotard", "many studios ask for a simple leotard for class.", { href: DESTIRA.dance, text: "Shop Destira" }],
          ["Hair", "a bun or ponytail for ballet."],
          ["Dance bag", "to carry shoes, water and a cover-up.", { href: amazon("kids dance bag"), text: AMZ }]
        ],
        buttons: [
          gearBtn("Shop dance wear", DESTIRA.dance, "featured"),
        ]
      },
      {
        heading: "Swimming",
        list: [
          ["Swimsuit", "a comfortable, secure suit that stays in place while swimming.", { href: DESTIRA.swim, text: "Shop Destira" }],
          ["Goggles", "helpful once kids are comfortable putting their face in the water.", { href: amazon("kids swim goggles"), text: AMZ }],
          ["Swim cap", "optional for lessons; often used by swim teams.", { href: amazon("kids swim cap"), text: AMZ }],
          ["Towel and cover-up", "plus flip-flops for the pool deck."],
          ["Mesh bag", "wet gear dries faster in a mesh swim bag.", { href: amazon("mesh swim bag kids"), text: AMZ }]
        ],
        buttons: [
          gearBtn("Shop swimsuits", DESTIRA.swim, "featured"),
        ]
      }
    ],
    faq: [
      { q: "What age can kids start gymnastics in Knoxville?", a: "Many local gyms offer parent-and-tot or preschool classes for toddlers, with recreational classes for older kids. Check each gym's age ranges on its program page." },
      { q: "What should my child wear to a first gymnastics class?", a: "A fitted leotard is ideal, but many beginner classes allow fitted shorts or leggings and a T-shirt. Classes are usually barefoot, and hair should be tied back." },
      { q: "What does my child need for a first dance class?", a: "It depends on the style and the studio. Many studios ask for ballet slippers, tights and a leotard for ballet, and tap shoes for tap. Ask the studio for its dress code before buying." },
      { q: "When does YMCA swim lesson registration open in Knoxville?", a: "YMCA of East Tennessee swim lessons run in monthly sessions. The YMCA's swim lessons page says registration opens on the 15th of the prior month for Y members and the 18th for non-members." },
      { q: "How do kids join a summer swim league in Knoxville?", a: "Summer swim league teams in the Knoxville area are often organized by neighborhood or community pools. See the swim team listings on our swimming page and contact the team for registration details." }
    ],
    related: ["cheerleading-knoxville-2027", "summer-camps-knoxville-2027", "spring-soccer-knoxville-2027"]
  },
  {
    slug: "summer-camps-knoxville-2027",
    signupFilter: (item, reg) => /summer/i.test((reg.season || "") + " " + (reg.note || "")),
    short: "Summer Camps 2027",
    emoji: "\u26fa",
    h1: "Knoxville Summer Camps 2027: Early Sign-Up Guide, Local Programs & Camp Packing Checklist",
    title: "Knoxville Summer Camps 2027: Early Sign-Up Guide & Packing Checklist",
    description: "Plan Knoxville summer camps for 2027: when camps open sign-ups, how to plan by age and area, local camps and summer programs, current sign-ups and a camp packing checklist.",
    lead: "Plan early, compare local camps by age and area, and pack the right gear.",
    cardText: "When to sign up, local camps and summer programs, and a camp backpack checklist.",
    match: (i) => has(i, "seasons", "Summer") || /camp/i.test(i.name),
    programsHeading: "Knoxville-area summer camps & summer programs",
    dirLinks: [["/summer-camps/", "See all summer camps"]],
    calloutPages: ["summer-camps"],
    intro: [
      "Summer planning starts early in Knoxville. Many camps share their summer schedule and open registration in the winter and early spring, and popular weeks can fill, so it helps to make a plan by January or February.",
      "Below you'll find the camp sign-ups we have verified on official program sites, {count} local summer camps and summer programs, and a packing checklist for day camp."
    ],
    toc: [["open-signups", "Open & upcoming sign-ups"], ["programs", "Local camps & summer programs"], ["gear", "Camp packing checklist"], ["faq", "Parent questions"]],
    tipsHeading: "How to plan summer camps",
    tips: [
      "Start with the calendar. Mark the weeks you need coverage, including any gap between school ending and camps starting.",
      "Match camps to age and interests. Sports, swim, nature, zoo, museum, art, theater and STEM camps all run locally.",
      "Check hours and pickup. Day camps vary in start and end times, and some offer before- or after-care.",
      "Watch for registration opening dates. Some camps open on a set date, and a few fill quickly.",
      "Ask about swim days. If a camp swims, pack a suit, towel and water shoes."
    ],
    gearIntro: "Most day camps send their own packing list. This checklist covers the basics many camps ask for.",
    gear: [
      {
        heading: "Camp backpack checklist",
        list: [
          ["Insulated water bottle", "labeled with your child's name; summer days in Knoxville get hot.", { href: amazon("kids insulated water bottle"), text: AMZ }],
          ["Sunscreen", "applied before camp, with more if the camp allows kids to reapply.", { href: amazon("kids sunscreen"), text: AMZ }],
          ["Lunchbox or insulated bag", "unless the camp provides lunch.", { href: amazon("kids lunch box insulated"), text: AMZ }],
          ["Swim gear", "swimsuit, towel, swim bag and water shoes on swim days.", { href: DESTIRA.swim, text: "Shop Destira swimsuits" }],
          ["Name labels", "on bottles, lunchboxes, towels and jackets.", { href: amazon("waterproof name labels kids"), text: AMZ }],
          ["Hat and light rain jacket", "for sunny days and summer storms."],
          ["Bug spray", "for nature and outdoor camps, if the camp allows it."],
          ["Change of clothes", "especially for younger campers."]
        ],
        buttons: [
          gearBtn("Shop swimsuits for camp swim days", DESTIRA.swim, "featured"),
          gearBtn("Kids' camp backpacks on Amazon", amazon("kids backpack"), "amazon")
        ]
      }
    ],
    faq: [
      { q: "When do summer camps open registration in Knoxville?", a: "It varies by camp. Many local camps share summer schedules and open registration in the winter and early spring, and some open on a set date. Check each camp's official page, and see the sign-up list on this page for dates we have verified." },
      { q: "What kinds of summer camps are there in Knoxville?", a: "Local options include sports camps, swim programs, nature and outdoor camps, zoo and museum camps, art, theater, STEM, riding and sailing camps. Our summer camps page lists them in one place." },
      { q: "Are there summer camps for preschoolers?", a: "Some local camps and programs welcome preschool-age children. Use the age filter on the homepage and choose ages 3 to 5 to see programs for younger kids." },
      { q: "What should my child bring to day camp?", a: "Most day camps ask for a labeled water bottle, lunch and snacks unless lunch is provided, sunscreen, and swim gear on swim days. Check the camp's own packing list." },
      { q: "What can our family do on summer weekends?", a: "Our sister site Knox Weekend Quest shares family-friendly things to do around Knoxville, including parks, museums and outdoor spots." }
    ],
    weekend: true,
    related: ["gymnastics-dance-swim-knoxville-2027", "spring-soccer-knoxville-2027", "spring-baseball-softball-knoxville-2027"]
  },
  {
    slug: "spring-flag-football-knoxville-2027",
    short: "Spring 2027 Flag Football",
    emoji: "\ud83c\udfc8",
    h1: "Spring 2027 Youth Flag Football in Knoxville: Leagues, Sign-Ups & Starter Gear",
    title: "Spring 2027 Youth Flag Football in Knoxville: Leagues, Sign-Ups & Gear",
    description: "Spring 2027 youth flag football in Knoxville: open and upcoming sign-ups, local football and flag programs, and a starter gear checklist with football sizes by age.",
    lead: "Spring flag football sign-ups, local programs and a starter gear checklist.",
    cardText: "Spring flag football sign-ups, local programs, and football sizes and gear for a first season.",
    match: anyAct(["Flag Football"]),
    programsHeading: "Knoxville-area football & flag football programs",
    dirLinks: [["/flag-football/", "See all football & flag football programs"], ["/spring-sports/", "All spring sports"]],
    calloutPages: ["flag-football"],
    intro: [
      "Flag football is a popular, no-tackle way for kids to learn the game. Around Knoxville, most youth football and flag programs play in the fall, and a smaller number run spring seasons, including girls' flag football. Parks departments, rec leagues and church-hosted leagues all offer programs.",
      "Below you'll find the sign-ups we have verified on official program sites, {count} local football and flag football programs, and a starter gear checklist. Check each program's seasons, because many football listings on this site are fall programs."
    ],
    toc: [["open-signups", "Open & upcoming sign-ups"], ["programs", "Local football & flag programs"], ["gear", "Starter gear checklist"], ["faq", "Parent questions"]],
    tipsHeading: "Before you register",
    tips: [
      "Check the season. Many local football and flag football programs play in the fall, so look for spring on the program page or ask the league.",
      "Ask about the format. Leagues vary on team size (such as 5-on-5 or 7-on-7) and on rules for rushing the quarterback.",
      "Check the uniform. Many leagues provide flags and jerseys; ask before buying.",
      "Look for girls' flag football. Girls' flag football is growing, and some programs are girls-only."
    ],
    gearIntro: "Flag football needs very little gear. Check with your league first, since many provide flags, belts and jerseys.",
    gear: [
      {
        heading: "Football size by age",
        html: tableHtml("Common youth football sizes by age", ["Age", "Common size"], [
          ["About ages 6\u20139", "Pee Wee"],
          ["About ages 9\u201312", "Junior"],
          ["About ages 12\u201314", "Youth"],
          ["High school age and up", "Official size"]
        ]),
        note: "Sizes and age ranges vary by brand and league. A smaller ball is easier for young hands to grip and throw."
      },
      {
        heading: "Starter checklist",
        list: [
          ["Football", "in the right size for your child's age, for throwing at home or the park.", { href: amazon("youth football pee wee junior size"), text: AMZ }],
          ["Cleats", "football or soccer cleats with molded studs; check league rules.", { href: amazon("kids football cleats"), text: AMZ }],
          ["Mouthguard", "some leagues require or recommend one, even in flag football.", { href: amazon("youth mouth guard"), text: AMZ }],
          ["Youth receiver gloves", "optional; helpful for catching as kids get older.", { href: amazon("youth football receiver gloves"), text: AMZ }],
          ["Shorts or pants without pockets", "flags can snag on pockets, so many leagues don't allow them."],
          ["Flag belt", "only if the league doesn't provide one.", { href: amazon("flag football set youth belts"), text: AMZ }],
          ["Water bottle", "labeled with your child's name."]
        ],
      }
    ],
    faq: [
      { q: "Is there spring flag football in Knoxville?", a: "Yes, though most local youth football and flag programs play in the fall. Some programs, including girls' flag football, run spring seasons. Check the season on each program page and the sign-up list on this page." },
      { q: "What size football should my child use?", a: "Younger kids often use a Pee Wee size football, older elementary players a Junior size, and middle school players a Youth size. Sizes vary by brand, so check the product's age guide." },
      { q: "Does my child need cleats for flag football?", a: "Cleats aren't always required, but many kids find football or soccer cleats give better grip on grass. Check your league's rules on cleat types." },
      { q: "Why do flag football leagues ask for shorts without pockets?", a: "Flags can get caught in pockets, which makes them harder to pull and can cause falls. Many leagues ask players to wear shorts or pants without pockets." },
      { q: "Can girls play flag football in Knoxville?", a: "Yes. Many co-ed leagues welcome girls, and there are girls' flag football programs in the area. Check each program's details for who can join." }
    ],
    related: ["spring-2027-registration-deadlines-knoxville", "spring-soccer-knoxville-2027", "spring-baseball-softball-knoxville-2027", "cheerleading-knoxville-2027"]
  },
  {
    slug: "cheerleading-knoxville-2027",
    signupFilter: (item, reg) => /cheer|tumbl|dance/i.test((reg.season || "") + " " + (reg.note || "")),
    short: "Cheerleading & Tumbling 2027",
    emoji: "\ud83d\udce3",
    h1: "Knoxville Youth Cheerleading & Tumbling Guide (2027): Rec, All-Star, Tryouts & Gear",
    title: "Knoxville Youth Cheerleading & Tumbling Guide (2027): Rec, All-Star & Gear",
    description: "Youth cheerleading and tumbling in Knoxville for 2027: rec cheer, all-star cheer and tumbling classes, how tryouts usually work, local programs and a starter gear checklist.",
    lead: "Rec cheer, all-star cheer and tumbling classes, how tryouts work, and starter gear.",
    cardText: "Rec, all-star and tumbling options, how tryouts work, local programs and starter gear.",
    match: anyAct(["Cheer"]),
    programsHeading: "Knoxville-area cheer & tumbling programs",
    dirLinks: [["/cheer/", "See all cheer & tumbling programs"], ["/gymnastics/", "Gymnastics & tumbling"]],
    calloutPages: ["cheer"],
    intro: [
      "Kids around Knoxville can cheer in a few different ways: recreational cheer with a community football or basketball league, competitive all-star cheer at a gym, or tumbling classes that build skills for either.",
      "Below you'll find the cheer sign-ups we have verified on official program sites, {count} local cheer and tumbling programs, and a starter gear checklist."
    ],
    toc: [["open-signups", "Open & upcoming sign-ups"], ["programs", "Local cheer programs"], ["gear", "Starter gear checklist"], ["faq", "Parent questions"]],
    tipsHeading: "Rec, all-star & tumbling classes",
    tips: [
      "Rec cheer: often run by community youth sports leagues alongside football or basketball. Seasons usually follow that sport, many local rec cheer programs are in the fall, and the focus is on cheering for the team and learning basics.",
      "All-star cheer: gym-based competitive teams that practice year-round and compete at events. Teams are often chosen at tryouts, and the time and cost commitment is usually higher.",
      "Tumbling classes: skill-building classes for jumps, rolls, cartwheels and more. They are a good first step for young kids and help cheerleaders build tumbling skills.",
      "Spring tryout prep: all-star tryouts are often held in the spring for the season that starts in the summer. Ask each gym for its tryout dates, and consider tumbling classes beforehand to build skills."
    ],
    gearIntro: "Gyms and leagues often have required shoes, uniforms or bows, especially for all-star teams. Ask before you buy.",
    gear: [
      {
        heading: "Starter checklist",
        list: [
          ["Cheer shoes", "cheer shoes have a flexible sole for tumbling and jumps; many gyms recommend a specific style.", { href: amazon("kids cheer shoes"), text: AMZ }],
          ["Practice wear", "fitted athletic wear, such as shorts or leggings with a T-shirt or top, so coaches can see form.", { href: DESTIRA.gymnastics, text: "Shop Destira" }],
          ["Cheer bow", "often in team colors; many teams require a specific bow.", { href: amazon("cheer bow"), text: AMZ }],
          ["Hair ties and pins", "to keep hair in a ponytail or bun."],
          ["Tumbling mat", "optional, for practicing skills at home.", { href: amazon("kids tumbling mat"), text: AMZ }],
          ["Water bottle", "labeled with your child's name."],
          ["Gym bag", "for shoes, bow, water and a jacket.", { href: amazon("kids gym bag"), text: AMZ }]
        ],
        buttons: [
          gearBtn("Shop practice wear & leotards", DESTIRA.gymnastics, "featured"),
        ]
      }
    ],
    faq: [
      { q: "What is the difference between rec cheer and all-star cheer?", a: "Rec cheer is usually run by community leagues alongside football or basketball, focuses on cheering for the team and learning basics, and follows that sport's season. All-star cheer is gym-based and competitive, with year-round practice, tryouts and competitions." },
      { q: "When are all-star cheer tryouts in Knoxville?", a: "All-star tryouts are often held in the spring for the season that begins in the summer, but dates vary by gym. Check each gym's official site for its tryout schedule." },
      { q: "What age can kids start cheerleading or tumbling?", a: "Many local programs offer tumbling for preschoolers, and rec cheer often starts around age 5. Check each program's age range on its program page." },
      { q: "What shoes do cheerleaders wear?", a: "Cheerleaders usually wear cheer shoes, which have a flexible sole for tumbling and jumps. Some gyms recommend or require a specific shoe, so ask before buying." },
      { q: "Are there tumbling classes without joining a cheer team?", a: "Yes. Several local gyms offer tumbling and gymnastics classes for kids who want to build skills without joining a team." }
    ],
    related: ["gymnastics-dance-swim-knoxville-2027", "spring-flag-football-knoxville-2027", "summer-camps-knoxville-2027"]
  },
  {
    slug: "spring-2027-registration-deadlines-knoxville",
    short: "Spring 2027 Registration Deadlines",
    emoji: "\ud83d\udcc5",
    h1: "Spring 2027 Registration Deadlines for Kids Sports in Knoxville",
    title: "Spring 2027 Registration Deadlines in Knoxville",
    description: "Spring 2027 kids sports registration deadlines around Knoxville: verified open windows and January 2027 openings, including baseball, soccer, lacrosse and flag football.",
    lead: "Open spring sign-ups and verified January 2027 openings, with deadlines where programs posted them.",
    cardText: "Verified spring 2027 sign-up windows and deadlines, including January openings for baseball and soccer.",
    match: () => true,
    programsFromSignups: true,
    signupFilter: (item, reg) => /Spring 2027/.test(reg.season || ""),
    deadlineTable: true,
    programsHeading: "Programs with verified Spring 2027 sign-up windows",
    dirLinks: [["/sign-ups/", "Sign-ups open now"], ["/spring-sports/", "All spring sports"]],
    intro: [
      "Spring 2027 registration for Knoxville-area kids sports is opening in stages. Some programs are already taking sign-ups, and several baseball and soccer programs list January 2027 opening dates.",
      "This guide lists only registration windows we have verified on official program sites. {signups} Spring 2027 windows are shown below. Dates change, so confirm on the official page before you register. See all current windows on our sign-ups page."
    ],
    toc: [["deadlines", "Spring 2027 deadlines"], ["open-signups", "Open & upcoming sign-ups"], ["programs", "Programs with verified windows"], ["faq", "Parent questions"]],
    tipsHeading: "Before a deadline",
    tips: [
      "Use the dates on the official registration page. The dates here were checked on official sites and can change.",
      "Note which dates are tentative. ORYA baseball lists tentative registration dates of January 1 to February 25, 2027.",
      "A blank deadline means the program did not post a close date. That does not mean registration stays open indefinitely.",
      "Put opening days on your calendar. Farragut Baseball says Spring 2027 registration opens January 4, 2027 at 9:00 am."
    ],
    faq: [
      { q: "Which spring 2027 kids sports registrations are open now around Knoxville?", a: "Verified Spring 2027 windows that are open include AYSO Region 128 spring soccer, Maryville Little League baseball and softball, Farragut Youth Lacrosse, GirlPower Flag Football, Blount United Rush Soccer Academy and Apex Hockey spring skills clinics. Maryville Little League lists registration through January 29, 2027. Check the sign-up cards on this page for the current status." },
      { q: "Which spring 2027 registrations open in January 2027?", a: "Verified January openings include ORYA Oak Ridge baseball, with tentative registration from January 1 to February 25, 2027; Smoky Mountain Youth Baseball and Softball, opening January 2 and closing February 17, 2027; Farragut Baseball, opening January 4, 2027 at 9:00 am; Emerald Youth spring soccer, opening January 5, 2027; Morristown Little League, beginning January 25, 2027; and Blount County Parks & Rec youth soccer, opening January 26 and closing February 27, 2027." },
      { q: "What are the spring 2027 baseball registration deadlines?", a: "Where a deadline was posted: Maryville Little League closes January 29, 2027; Smoky Mountain Youth Baseball and Softball closes February 17, 2027; and ORYA baseball lists a tentative close of February 25, 2027. Farragut Baseball says its close date is not posted. Morristown Little League says deadlines and tryouts are TBD." },
      { q: "Where can I see sign-ups that are open now?", a: "Our Signing up now page lists verified registration windows that are open or opening soon, including programs that are not spring sports. Each program page also links to the official registration page." },
      { q: "Do these deadlines include fees?", a: "Only when the program posted a fee with the registration details. For example, GirlPower Flag Football lists $199 per player, and Smoky Mountain Youth Baseball and Softball lists $35 per child. Always confirm fees on the official site." }
    ],
    related: ["spring-soccer-knoxville-2027", "spring-baseball-softball-knoxville-2027", "spring-flag-football-knoxville-2027"]
  }
];
const GUIDE_BY_SLUG = {};
GUIDES.forEach((g) => { GUIDE_BY_SLUG[g.slug] = g; });
const guideUrl = (slug) => SITE + "/guides/" + slug + "/";
const guidePath = (slug) => "/guides/" + slug + "/";

// Pages that get a "2027 Guide & Gear Checklist" callout. spring-sports lists the spring guides.
const CALLOUTS = {};
GUIDES.forEach((g) => (g.calloutPages || []).forEach((p) => { (CALLOUTS[p] = CALLOUTS[p] || []).push(g.slug); }));
CALLOUTS["spring-sports"] = ["spring-soccer-knoxville-2027", "spring-baseball-softball-knoxville-2027", "spring-flag-football-knoxville-2027"];

// ---------- Rendering ----------
const AREAS = ["West Knox", "Farragut", "North Knox", "East Knox", "City", "Maryville", "Alcoa", "Oak Ridge", "Powell", "Clinton", "Sevierville", "Mascot", "Strawberry Plains", "Corryton", "Blaine", "Dandridge", "Jefferson City", "Morristown", "Newport"];
const areaLabel = (a) => a === "City" ? "Knoxville City" : a;

let H = null; // shared chrome from build-seo-pages.js

function fill(text, g) {
  return String(text).replace(/\{count\}/g, String(g._count)).replace(/\{signups\}/g, String(g._signups));
}

function signupEntries(g, listings, regs) {
  const now = new Date();
  return REG.active(listings.filter(g.match), regs, now, true).filter((e) => !g.signupFilter || g.signupFilter(e.item, e.reg));
}

function signupCardHtml(e) {
  const item = e.item, reg = e.reg, s = e.s;
  const cls = "reg-badge " + (s.state === "open" ? (s.closing ? "reg-closing" : "reg-open") : "reg-soon");
  const areas = item.areas || [];
  const meta = [item.ageDisplay, areas.length > 3 ? areas.slice(0, 3).map(areaLabel).join(", ") + " +" + (areas.length - 3) : areas.map(areaLabel).join(", ")].filter(Boolean).join(" \u00b7 ");
  const href = safeUrl(reg.url) || safeUrl(item.website);
  const src = safeUrl(reg.source);
  const checked = reg.verified ? REG.fmt(REG.parse(reg.verified), null) : "";
  return [
    '          <li data-reg-id="' + esc(item.id) + '">',
    '            <article class="signup-card">',
    '              <div class="signup-top"><span class="' + cls + '" data-reg-badge>' + esc(s.label) + "</span>" + (reg.season ? '<span class="signup-season">' + esc(reg.season) + "</span>" : "") + "</div>",
    '              <div class="card-title-row signup-title-row">' + iconHtml(item, 36) + '<h3 class="signup-name"><a href="/programs/' + esc(item.id) + '/">' + esc(item.name) + "</a></h3></div>",
    '              <p class="signup-when' + (s.closing ? " is-urgent" : "") + '" data-reg-when>' + esc(s.detail) + "</p>",
    meta ? '              <p class="signup-meta">' + esc(meta) + "</p>" : "",
    reg.note ? '              <p class="signup-note">' + esc(reg.note) + "</p>" : "",
    '              <div class="signup-actions">' +
      (href ? '<a class="btn signup-register" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer" aria-label="' + (s.state === "open" ? "Register for " : "Registration info for ") + esc(item.name) + ' (opens in a new tab)">' + (s.state === "open" ? "Register" : "Registration info") + "</a>" : "") +
      '<a class="guide-details-link" href="/programs/' + esc(item.id) + '/">Program details<span class="visually-hidden">: ' + esc(item.name) + "</span></a>" +
      (src && checked ? '<a class="signup-source" href="' + esc(src) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc("Checked " + checked + ": official source for " + item.name + " dates (opens in a new tab)") + '">Checked ' + esc(checked) + "</a>" : "") +
      "</div>",
    "            </article>",
    "          </li>"
  ].filter(Boolean).join("\n");
}

function signupsSection(g, entries) {
  const lines = [
    '    <section class="guide-section" id="open-signups" aria-labelledby="signups-heading">',
    '      <h2 id="signups-heading">Open &amp; upcoming sign-ups</h2>',
    '      <p>Dates below were checked on each program\'s official website. They change, so confirm on the official page before you register.</p>'
  ];
  if (entries.length) {
    lines.push('      <ul class="signup-grid guide-signup-grid" data-reg-group>');
    lines.push(entries.map(signupCardHtml).join("\n"));
    lines.push("      </ul>");
    lines.push('      <p class="guide-empty" data-reg-empty hidden>No verified sign-up windows are listed for this guide right now. See <a href="/sign-ups/">all sign-ups open now</a>.</p>');
  }
  lines.push('      <p class="guide-empty"' + (entries.length ? " data-reg-none-fallback hidden" : "") + ">" + (entries.length ? "" : 'No verified sign-up windows are listed for this guide right now. ') + 'See <a href="/sign-ups/">all kids sports sign-ups open now</a> or check each program\'s official site.</p>');
  lines.push("    </section>");
  return lines.join("\n");
}

function programItemHtml(item) {
  const areas = item.areas || [];
  const meta = [item.ageDisplay, item.seasonDisplay].filter(Boolean).join(" \u00b7 ");
  return '            <li><div class="guide-prog">' + iconHtml(item, 32) + '<div class="guide-prog-text"><a href="/programs/' + esc(item.id) + '/">' + esc(item.name) + "</a>" +
    (meta ? '<span class="guide-prog-meta">' + esc(meta) + "</span>" : "") + "</div></div></li>";
}

function programsSection(g, matches) {
  const groups = new Map();
  matches.forEach((item) => {
    const areas = item.areas || [];
    const key = areas.length > 3 ? "Several areas" : (areas[0] || "Several areas");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });
  const order = AREAS.concat(["Several areas"]).filter((a) => groups.has(a));
  const lines = [
    '    <section class="guide-section" id="programs" aria-labelledby="programs-heading">',
    '      <h2 id="programs-heading">' + esc(g.programsHeading) + " (" + matches.length + ")</h2>",
    '      <p>Grouped by the first area each program serves; programs serving many areas are listed under "Several areas." Tap a program for registration info, ages, location and a map.</p>',
    '      <div class="guide-area-groups">'
  ];
  order.forEach((a) => {
    const items = groups.get(a).slice().sort((x, y) => x.name.localeCompare(y.name));
    lines.push('        <div class="guide-area-group">');
    lines.push('          <h3>' + esc(a === "Several areas" ? a : areaLabel(a)) + ' <span class="guide-count">' + items.length + "</span></h3>");
    lines.push('          <ul class="guide-prog-list">');
    lines.push(items.map(programItemHtml).join("\n"));
    lines.push("          </ul>");
    lines.push("        </div>");
  });
  lines.push("      </div>");
  lines.push('      <p class="guide-actions">' + g.dirLinks.map((d, i) => '<a class="btn' + (i ? " btn-outline" : "") + '" href="' + esc(d[0]) + '">' + esc(d[1]) + "</a>").join(" ") + ' <a class="btn btn-outline" href="/?view=map">View on map</a></p>');
  lines.push("    </section>");
  return lines.join("\n");
}

// Inline affiliate link on a checklist item: li[2] = { href, text } (text e.g. "Check on Amazon").
function inlineShop(link) {
  if (!link) return "";
  const u = safeUrl(link.href);
  if (!u) throw new Error("Bad inline gear link: " + link.href);
  return ' <a class="guide-inline-shop" href="' + esc(u) + '" target="_blank" rel="sponsored nofollow noopener">' +
    esc(link.text) + ' <span aria-hidden="true">&#8599;</span>' + NEW_TAB + "</a>";
}
function listHtml(list) {
  return [
    '      <ul class="guide-checklist">',
    list.map((li) => "        <li><strong>" + esc(li[0]) + ":</strong> " + esc(li[1]) + inlineShop(li[2]) + "</li>").join("\n"),
    "      </ul>"
  ].join("\n");
}

function gearSection(g) {
  const lines = [
    '    <section class="guide-section guide-gear" id="gear" aria-labelledby="gear-heading">',
    '      <h2 id="gear-heading">' + esc(g.gearHeading || "First-season gear checklist") + "</h2>",
    "      <p>" + esc(g.gearIntro) + "</p>"
  ];
  const topButtons = g.gearButtons && g.gearButtons.length;
  if (topButtons) {
    lines.push('      <p class="guide-disclosure">' + esc(DISCLOSURE) + "</p>");
    lines.push(gearButtonsHtml(g.gearButtons));
  }
  g.gear.forEach((part) => {
    lines.push('      <h3>' + esc(part.heading) + "</h3>");
    if (part.html) lines.push(part.html);
    if (part.list) lines.push(listHtml(part.list));
    if (part.note) lines.push('      <p class="guide-note">' + esc(part.note) + "</p>");
    if (part.buttons && part.buttons.length) {
      if (!topButtons) lines.push('      <p class="guide-disclosure">' + esc(DISCLOSURE) + "</p>");
      lines.push(gearButtonsHtml(part.buttons));
    }
  });
  lines.push('      <p class="guide-disclosure guide-disclosure-end">' + esc(DISCLOSURE) + "</p>");
  lines.push("    </section>");
  return lines.join("\n");
}

function faqSection(g) {
  const lines = ['    <section class="faq guide-section" id="faq" aria-labelledby="faq-heading">', '      <h2 id="faq-heading">Parent questions</h2>'];
  g.faq.forEach((f) => { lines.push("      <h3>" + esc(f.q) + "</h3>"); lines.push("      <p>" + esc(f.a) + "</p>"); });
  lines.push("    </section>");
  return lines.join("\n");
}

function relatedSection(g) {
  const lines = ['    <section class="guide-section guide-related" aria-labelledby="related-heading">', '      <h2 id="related-heading">More 2027 guides</h2>', '      <ul class="guide-cards">'];
  g.related.forEach((slug) => lines.push(guideCardHtml(GUIDE_BY_SLUG[slug], "h3")));
  lines.push("      </ul>");
  lines.push('      <p><a href="/guides/">See all guides</a></p>');
  if (g.weekend) {
    lines.push('      <p class="sister-note"><span class="sister-note-label">Weekend plans?</span> Our sister site <a href="https://weekend.knoxkidsports.com/">Knox Weekend Quest</a> has family-friendly things to do around Knoxville.</p>');
  }
  lines.push("    </section>");
  return lines.join("\n");
}

function guideCardHtml(g, tag) {
  const t = tag || "h2";
  return '        <li><a class="guide-card" href="' + guidePath(g.slug) + '"><span class="guide-card-emoji" aria-hidden="true">' + g.emoji + "</span><" + t + ' class="guide-card-title">' + esc(g.short) + "</" + t + '><span class="guide-card-text">' + esc(g.cardText) + '</span><span class="guide-card-more">Read the guide \u2192</span></a></li>';
}

function pageFoot() {
  return H.footerHtml().replace('  <script src="/saved.js" defer>', '  <script src="/data/registrations.js" defer></' + 'script>\n  <script src="/signups.js" defer></' + 'script>\n  <script src="/saved.js" defer>');
}

function deadlineDate(iso) {
  const ts = REG.parse(iso);
  return ts == null ? "" : REG.fmt(ts, null);
}

function deadlineTableSection(g, entries) {
  const rows = entries.map((e) => {
    const reg = e.reg;
    const opens = reg.opens ? deadlineDate(reg.opens) : (e.s.state === "open" ? "Already open when checked" : "Not posted");
    const closes = reg.closes ? deadlineDate(reg.closes) : "No deadline posted";
    return [e.item.name, reg.season || "", opens, closes];
  });
  return [
    '    <section class="guide-section" id="deadlines" aria-labelledby="deadlines-heading">',
    '      <h2 id="deadlines-heading">Spring 2027 deadlines</h2>',
    '      <p>Opening dates and deadlines below come from each program&#39;s official website. "No deadline posted" means the program did not publish a close date. Tentative dates are noted on the sign-up cards.</p>',
    rows.length ? tableHtml("Verified Spring 2027 registration dates", ["Program", "Season", "Registration opens", "Deadline"], rows) : '      <p>No verified Spring 2027 windows are listed right now.</p>',
    '      <p><a href="/sign-ups/">See all kids sports sign-ups open now</a></p>',
    "    </section>"
  ].join("\n");
}

function guideHtml(g, listings, regs) {
  const entries = signupEntries(g, listings, regs);
  const matches = g.programsFromSignups ? entries.map((e) => e.item) : listings.filter(g.match);
  g._count = matches.length;
  g._signups = entries.length;
  const url = guideUrl(g.slug);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Guides", path: "/guides/" }, { name: g.short, path: guidePath(g.slug) }];
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": url + "#article",
    headline: g.h1,
    description: g.description,
    url: url,
    mainEntityOfPage: url,
    inLanguage: "en-US",
    datePublished: GUIDES_UPDATED,
    dateModified: GUIDES_UPDATED,
    image: SITE + "/assets/og-image.png",
    author: { "@type": "Organization", "@id": SITE + "/#organization", name: SITE_NAME, url: SITE + "/" },
    publisher: { "@type": "Organization", "@id": SITE + "/#organization", name: SITE_NAME, url: SITE + "/", logo: { "@type": "ImageObject", url: SITE + "/assets/icon-512.png" } },
    about: matches.slice(0, 30).map((m) => ({ "@type": "Thing", name: m.name, url: SITE + "/programs/" + m.id + "/" }))
  };
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  };
  let head = H.headHtml({ title: g.title + " | " + SITE_NAME, ogTitle: g.h1, description: g.description, url: url, jsonLd: [article, faqLd, H.breadcrumbJsonLd(crumbs, g.short + " breadcrumb")] });
  head = head.replace('  <link rel="stylesheet" href="/styles.css">', '  <link rel="stylesheet" href="/styles.css">\n  <link rel="stylesheet" href="/signups.css">\n  <link rel="stylesheet" href="/guides.css">')
    .replace('<meta property="og:type" content="website">', '<meta property="og:type" content="article">');

  const tips = g.tips && g.tips.length ? [
    '    <section class="guide-section guide-tips" id="tips" aria-labelledby="tips-heading">',
    '      <h2 id="tips-heading">' + esc(g.tipsHeading) + "</h2>",
    '      <ul class="guide-tips-list">',
    g.tips.map((t) => {
      const m = /^([^:]{3,40}):\s+(.*)$/.exec(t);
      return "        <li>" + (m ? "<strong>" + esc(m[1]) + ":</strong> " + esc(m[2]) : esc(t)) + "</li>";
    }).join("\n"),
    "      </ul>",
    "    </section>"
  ].join("\n") : "";

  const toc = [
    '    <nav class="guide-toc" aria-labelledby="toc-heading">',
    '      <h2 id="toc-heading">In this guide</h2>',
    "      <ol>",
    g.toc.map((t) => '        <li><a href="#' + t[0] + '">' + esc(t[1]) + "</a></li>").join("\n"),
    "      </ol>",
    "    </nav>"
  ].join("\n");

  return [
    head,
    "<body>",
    H.siteHeader().replace('<a class="skip-link" href="#results">Skip to listings</a>', '<a class="skip-link" href="#guide">Skip to guide</a>'),
    '  <main id="main-content">',
    '  <section class="hero hero-page">',
    '    <div class="wrap">',
    '      <p class="eyebrow">2027 parent guide</p>',
    "      <h1>" + esc(g.h1) + "</h1>",
    '      <p class="lead">' + esc(g.lead) + "</p>",
    "    </div>",
    "  </section>",
    "",
    '  <div class="wrap guide-wrap" id="guide" tabindex="-1">',
    H.breadcrumbHtml(crumbs),
    '    <article class="guide-article">',
    '    <p class="guide-updated">Updated <time datetime="' + GUIDES_UPDATED + '">' + new Date(GUIDES_UPDATED + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) + "</time></p>",
    '    <section class="intro guide-intro" aria-label="About this guide">',
    g.intro.map((p) => "      <p>" + esc(fill(p, g)) + "</p>").join("\n"),
    "    </section>",
    toc,
    g.deadlineTable ? deadlineTableSection(g, entries) : "",
    signupsSection(g, entries),
    tips,
    programsSection(g, matches),
    g.gear && g.gear.length ? gearSection(g) : "",
    faqSection(g),
    "    </article>",
    "",
    relatedSection(g),
    "  </div>",
    "  </main>",
    "",
    pageFoot(),
    "</body>",
    "</html>",
    ""
  ].filter((l) => l !== "").join("\n");
}

function hubHtml(listings, regs) {
  const url = SITE + "/guides/";
  const crumbs = [{ name: "Home", path: "/" }, { name: "Guides", path: "/guides/" }];
  const title = "Knoxville Kids Sports & Activity Guides for 2027 | " + SITE_NAME;
  const description = "Parent guides to kids sports and activities in Knoxville for 2027: spring soccer, baseball and softball, flag football, cheer, gymnastics, dance, swim and summer camps, with sign-ups and gear checklists.";
  const jsonLd = {
    "@context": "https://schema.org", "@type": "CollectionPage", "@id": url + "#page",
    name: "Knoxville kids sports & activity guides for 2027", url: url, description: description, inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", "@id": SITE + "/#website", name: SITE_NAME, url: SITE + "/" },
    mainEntity: { "@type": "ItemList", numberOfItems: GUIDES.length, itemListElement: GUIDES.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.h1, url: guideUrl(g.slug) })) }
  };
  let head = H.headHtml({ title: title, ogTitle: "Knoxville kids sports & activity guides for 2027", description: description, url: url, jsonLd: [jsonLd, H.breadcrumbJsonLd(crumbs, "Guides breadcrumb")] });
  head = head.replace('  <link rel="stylesheet" href="/styles.css">', '  <link rel="stylesheet" href="/styles.css">\n  <link rel="stylesheet" href="/guides.css">');
  return [
    head,
    "<body>",
    H.siteHeader().replace('<a class="skip-link" href="#results">Skip to listings</a>', '<a class="skip-link" href="#guide-list">Skip to guides</a>'),
    '  <main id="main-content">',
    '  <section class="hero hero-page">',
    '    <div class="wrap">',
    '      <p class="eyebrow">For Knoxville-area parents</p>',
    "      <h1>Knoxville Kids Sports &amp; Activity Guides for 2027</h1>",
    '      <p class="lead">Season sign-ups, local programs and first-season gear checklists, all in one place.</p>',
    "    </div>",
    "  </section>",
    "",
    '  <div class="wrap guide-wrap">',
    H.breadcrumbHtml(crumbs),
    '    <section class="intro" aria-label="About these guides">',
    "      <p>Planning your child&#39;s next season? These guides bring together the sign-up dates we have verified on official program sites, local Knoxville-area programs by area, and practical gear checklists for a first season.</p>",
    '      <p class="intro-actions"><a class="btn" href="/sign-ups/">Sign-ups open now</a> <a class="btn btn-outline" href="/">Browse all programs</a></p>',
    "    </section>",
    '    <section id="guide-list" aria-labelledby="guide-list-heading" tabindex="-1">',
    '      <h2 id="guide-list-heading" class="results-heading">' + GUIDES.length + " guides</h2>",
    '      <ul class="guide-cards">',
    GUIDES.map((g) => guideCardHtml(g, "h3")).join("\n"),
    "      </ul>",
    "    </section>",
    '    <p class="sister-note"><span class="sister-note-label">Weekend plans?</span> Our sister site <a href="https://weekend.knoxkidsports.com/">Knox Weekend Quest</a> has family-friendly things to do around Knoxville, with guides like <a href="https://weekend.knoxkidsports.com/guides/ice-skating-in-knoxville-with-kids/">ice skating in Knoxville with kids</a>.</p>',
    "  </div>",
    "  </main>",
    "",
    H.footerHtml(),
    "</body>",
    "</html>",
    ""
  ].join("\n");
}

// ---------- Callouts + nav links on existing pages ----------
function calloutHtml(slugs) {
  const links = slugs.length === 1
    ? ['<a href="' + guidePath(slugs[0]) + '">2027 Guide &amp; Gear Checklist \u2192<span class="visually-hidden"> ' + esc(GUIDE_BY_SLUG[slugs[0]].short) + "</span></a>"]
    : slugs.map((s) => '<a href="' + guidePath(s) + '">' + esc(GUIDE_BY_SLUG[s].short) + ': 2027 Guide &amp; Gear Checklist \u2192</a>');
  return '<!-- guide-callout:start -->\n    <p class="guide-callout"><span class="guide-callout-label">Parent guide:</span> ' + links.join(' <span aria-hidden="true">\u00b7</span> ') + "</p>\n<!-- guide-callout:end -->";
}

function calloutPillHtml(slugs) {
  const pills = slugs.length === 1
    ? ['        <a class="hub-pill hub-pill-guide" href="' + guidePath(slugs[0]) + '">2027 Guide &amp; Gear \u2192<span class="visually-hidden"> ' + esc(GUIDE_BY_SLUG[slugs[0]].short) + "</span></a>"]
    : slugs.map((s) => '        <a class="hub-pill hub-pill-guide" href="' + guidePath(s) + '">' + esc(GUIDE_BY_SLUG[s].short) + ' Guide \u2192</a>');
  return '<!-- guide-callout:start -->\n' + pills.join("\n") + '\n        <!-- guide-callout:end -->';
}

function addCallout(slug) {
  const file = path.join(ROOT, slug, "index.html");
  if (!fs.existsSync(file)) { console.warn("guide callout: missing page " + slug); return; }
  let html = fs.readFileSync(file, "utf8");
  html = html.replace(/\n?<!-- guide-callout:start -->[\s\S]*?<!-- guide-callout:end -->/, "");
  const hubMarker = '<div class="hub-pills">';
  const hubIdx = html.indexOf(hubMarker);
  if (hubIdx !== -1) {
    const closeIdx = html.indexOf("</div>", hubIdx);
    if (closeIdx !== -1) {
      html = html.slice(0, closeIdx) + calloutPillHtml(CALLOUTS[slug]) + "\n      " + html.slice(closeIdx);
      fs.writeFileSync(file, html);
      return;
    }
  }
  const marker = '    <section id="results"';
  const i = html.indexOf(marker);
  if (i === -1) { console.warn("guide callout: results section not found in " + slug); return; }
  html = html.slice(0, i) + calloutHtml(CALLOUTS[slug]) + "\n\n" + html.slice(i);
  if (html.indexOf('href="/guides.css"') === -1) html = html.replace('<link rel="stylesheet" href="/styles.css">', '<link rel="stylesheet" href="/styles.css">\n  <link rel="stylesheet" href="/guides.css">');
  fs.writeFileSync(file, html);
}

// Adds a Guides link after "Sign-ups open" in the header menu and footer of hand-written pages.
function addNavLinks(file) {
  const f = path.join(ROOT, file);
  if (!fs.existsSync(f)) return;
  let html = fs.readFileSync(f, "utf8");
  const before = html;
  if (file === "index.html") {
    if (html.indexOf('href="guides/">Guides<') === -1) html = html.replace('<a class="nav-link" href="sign-ups/">Sign-ups open</a>', '<a class="nav-link" href="sign-ups/">Sign-ups open</a>\n          <a class="nav-link" href="guides/">Guides</a>');
    if (html.indexOf('href="guides/">Guides</a>') === -1 || html.indexOf('<a class="footer-link" href="guides/">') === -1) html = html.replace('<a class="footer-link" href="sign-ups/">Sign-ups Open Now</a>', '<a class="footer-link" href="sign-ups/">Sign-ups Open Now</a>\n        <a class="footer-link" href="guides/">Guides</a>');
  } else {
    if (html.indexOf('<a class="nav-link" href="/guides/">') === -1) html = html.replace('<a class="nav-link" href="/sign-ups/">Sign-ups open</a>', '<a class="nav-link" href="/sign-ups/">Sign-ups open</a><a class="nav-link" href="/guides/">Guides</a>');
  }
  if (html !== before) fs.writeFileSync(f, html);
}

function updateSitemap() {
  const file = path.join(ROOT, "sitemap.xml");
  if (!fs.existsSync(file)) return 0;
  let xml = fs.readFileSync(file, "utf8");
  [["guides", "weekly", "0.8"]].concat(GUIDES.map((g) => ["guides/" + g.slug, "weekly", "0.7"])).forEach(([slug, freq, pri]) => {
    const loc = SITE + "/" + slug + "/";
    if (/destira/i.test(loc)) throw new Error("Guide slug must not contain destira: " + slug);
    if (xml.indexOf("<loc>" + loc + "</loc>") !== -1) return;
    xml = xml.replace("</urlset>", "  <url>\n    <loc>" + loc + "</loc>\n    <lastmod>" + GUIDES_UPDATED + "</lastmod>\n    <changefreq>" + freq + "</changefreq>\n    <priority>" + pri + "</priority>\n  </url>\n</urlset>");
  });
  fs.writeFileSync(file, xml);
  return (xml.match(/<url>/g) || []).length;
}

function build(helpers) {
  H = helpers;
  const listings = loadWindowData("data/listings.js", "KNOX_LISTINGS") || [];
  const regs = loadWindowData("data/registrations.js", "KNOX_REGISTRATIONS") || {};
  fs.mkdirSync(path.join(ROOT, "guides"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "guides", "index.html"), hubHtml(listings, regs));
  const summary = [];
  GUIDES.forEach((g) => {
    const dir = path.join(ROOT, "guides", g.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), guideHtml(g, listings, regs));
    summary.push(g.slug + " (" + g._count + " programs, " + g._signups + " sign-ups)");
  });
  Object.keys(CALLOUTS).forEach(addCallout);
  addNavLinks("index.html");
  addNavLinks("404.html");
  const count = updateSitemap();
  console.log("wrote guides/index.html + " + GUIDES.length + " guides: " + summary.join("; "));
  console.log("sitemap.xml now has " + count + " URLs");
}

module.exports = { build: build, GUIDES: GUIDES };
if (require.main === module) require("./build-seo-pages.js");
