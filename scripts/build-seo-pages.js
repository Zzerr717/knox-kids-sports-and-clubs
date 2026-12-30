#!/usr/bin/env node
/**
 * Static SEO page generator for https://knoxkidsports.com
 *
 * Reads data/listings.js (and data/sponsors.js for the area and sport banners) and writes:
 *   - <slug>/index.html  for every landing page defined in PAGES below
 *   - <area>/<activity>/index.html  town + sport combo pages (see buildCombos)
 *   - about/index.html   About page
 *   - sitemap.xml        for the homepage plus every landing page
 *   - llms.txt, llms-full.txt  plain-text summaries for AI assistants
 *
 * No dependencies. Run from anywhere:   node scripts/build-seo-pages.js
 * Re-run whenever data/listings.js or data/sponsors.js changes, then commit the generated files.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://knoxkidsports.com";
const SITE_NAME = "Knox Kids Sports & Clubs";
const CONTACT_EMAIL = "hello@knoxkidsports.com";
const REPO_URL = "https://github.com/Zzerr717/knox-kids-sports-and-clubs";
// Bump this when listings change so search engines see fresh content (YYYY-MM-DD).
const LASTMOD = "2026-12-13";
// Human-readable form of LASTMOD for the "Listings last reviewed" footer line.
const LASTMOD_LABEL = new Date(LASTMOD + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

// ---------- Load listings (data/listings.js assigns window.KNOX_LISTINGS) ----------
function loadListings() {
  const code = fs.readFileSync(path.join(ROOT, "data", "listings.js"), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: "data/listings.js" });
  const list = sandbox.window.KNOX_LISTINGS;
  if (!Array.isArray(list) || list.length === 0) throw new Error("No listings found in data/listings.js");
  return list.slice().sort((a, b) => {
    if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1;
    return a.name.localeCompare(b.name);
  });
}

// ---------- Load sponsors (data/sponsors.js assigns window.KNOX_SPONSORS) ----------
function loadSponsors() {
  const file = path.join(ROOT, "data", "sponsors.js");
  if (!fs.existsSync(file)) return null;
  const code = fs.readFileSync(file, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: "data/sponsors.js" });
  return sandbox.window.KNOX_SPONSORS || null;
}

// ---------- Load private coaches (data/coaches.js assigns window.KNOX_COACHES; empty until coaches sign up) ----------
function loadCoaches() {
  const file = path.join(ROOT, "data", "coaches.js");
  if (!fs.existsSync(file)) return [];
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, "utf8"), sandbox, { filename: "data/coaches.js" });
  const list = sandbox.window.KNOX_COACHES;
  return Array.isArray(list) ? list : [];
}
const COACHES = loadCoaches();

// ---------- Helpers ----------
function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// JSON for use inside <script type="application/ld+json">: never allow "<\/script>" or similar to break out.
function safeJson(obj) {
  return JSON.stringify(obj, null, 2)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function safeUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
  } catch (e) {
    return null;
  }
}

const has = (item, field, value) => (item[field] || []).indexOf(value) !== -1;
const byActivity = (a) => (item) => has(item, "activities", a);
const byArea = (a) => (item) => has(item, "areas", a);
const bySeason = (s) => (item) => has(item, "seasons", s);

// ---------- Page definitions ----------
// group: "activity" | "area" | "season"; filter: the matching ?param=value deep link on the full directory.
const PAGES = [
  // ===== Activities & sports =====
  {
    slug: "soccer", group: "activity", name: "Soccer", chip: "Soccer",
    h1: "Youth Soccer in Knoxville & Surrounding Areas",
    title: "Youth Soccer in Knoxville, TN | Leagues, Clubs & Academies",
    description: "Find youth soccer in Knoxville, Knox County, Farragut, Powell and Halls: AYSO regions, club and academy teams, and toddler programs from ages 2 to 19.",
    lead: "AYSO regions, club teams and academies for Knoxville-area kids.",
    intro: [
      "Soccer is one of the easiest sports to start in Knoxville, with recreational AYSO regions spread across the city and county, plus club and academy programs for kids who want more training.",
      "Little ones can begin as young as 18 months to age 3 in play-based classes, while older players can move into competitive club teams through high school.",
      "Rec seasons usually run in spring and fall and registration fills early, so check each program's website for sign-up dates."
    ],
    filter: ["activity", "Soccer"], match: byActivity("Soccer")
  },
  {
    slug: "baseball-softball", group: "activity", name: "Baseball & Softball", chip: "Baseball & Softball",
    h1: "Youth Baseball & Softball in Knoxville, Farragut & Knox County",
    title: "Youth Baseball & Softball in Knoxville, Farragut & Knox County",
    description: "Tee ball, coach pitch, baseball and girls softball leagues in Knoxville, Farragut, Powell, Halls, Gibbs, Karns and across Knox County. Compare ages and seasons.",
    lead: "Tee ball through 14U leagues, from community parks across Knox County.",
    intro: [
      "Knox County has a deep bench of community baseball and softball leagues, from West Knoxville and Farragut to Powell, Halls, Gibbs and Carter.",
      "Most leagues start kids in tee ball or coach pitch around age 3 to 5 and move up by age division, with spring and fall seasons at neighborhood parks.",
      "Because each league covers its own zone and sets its own dates, it helps to compare a few nearby options before registering."
    ],
    filter: ["activity", "Baseball/Softball"], match: byActivity("Baseball/Softball")
  },
  {
    slug: "basketball", group: "activity", name: "Basketball", chip: "Basketball",
    h1: "Youth Basketball Leagues in Knoxville & Knox County",
    // Search-result title without the site-name suffix, kept to ~50-60 characters.
    title: "Youth Basketball Leagues in Knoxville: {count} Programs",
    titleSuffix: false,
    description: "Find youth basketball leagues near Knoxville, including options for preschoolers. Compare {count} rec, community, church and AAU programs by age and town.",
    lead: "{count} winter rec leagues, community clubs and church leagues for young hoopers.",
    intro: [
      "Looking for youth basketball near Knoxville? This page compares {count} basketball programs around Knoxville and nearby towns, from city and county rec leagues to community sports clubs, church-hosted leagues and recreational and AAU teams.",
      "Younger players can start early in several programs: Knox Youth Sports basketball offers a co-ed Pre-K 3-on-3 league, Fountain City Recreation Commission lists basketball ages 3\u201318, and Grainger County Parks & Recreation lists youth basketball ages 4\u201314. City of Knoxville youth basketball leagues are for ages 5\u201314, boys and girls.",
      "Most local youth basketball runs in winter. City of Knoxville leagues run November through February, with a city tournament in February, and Blount County Parks & Rec winter basketball registration is in the fall. Emerald Force Basketball lists AAU for March through May, plus recreational leagues, clinics and summer camps."
    ],
    faq: basketballFaq,
    faqHeading: "Youth Basketball FAQ",
    filter: ["activity", "Basketball"], match: byActivity("Basketball")
  },
  {
    slug: "flag-football", group: "activity", name: "Football / Flag Football", chip: "Football / Flag Football",
    h1: "Youth Football & Flag Football in Knoxville, TN",
    // Search-result title without the site-name suffix, kept to ~50-60 characters. Matches the top
    // Search Console queries for this page: "flag football sign ups near me", "flag football near me",
    // "boys flag football near me" and "girls flag football near me".
    title: "Flag Football Sign-Ups Near Knoxville: Kids, Boys & Girls",
    titleSuffix: false,
    description: "Find flag football sign-ups near Knoxville for boys and girls. Compare {count} youth flag and tackle football leagues by age, division, season and town.",
    lead: "{count} youth flag football and tackle football programs around Knoxville.",
    intro: [
      "Looking for flag football sign-ups near you? This page compares {count} youth football and flag football programs around Knoxville and nearby towns, including Knox Youth Sports flag football for boys and girls in grades K\u20135, Morristown Parks & Rec co-ed flag football for ages 5\u201314, and GirlPower Flag Football, a girls-only league for grades K\u20138.",
      "Flag football is a low-contact way to learn the basics, with leagues grouped by grade or age, while community youth football and cheer clubs run tackle football. Most football and flag seasons run in the fall, and GirlPower Flag Football runs a spring season for girls.",
      "Community sports clubs in West Knoxville, Farragut, Powell, Bearden and the north and east county offer youth tackle football and cheer, and several parks and recreation departments, including Blount County and Morristown, run co-ed flag football leagues for boys and girls."
    ],
    flagGuide: true,
    faq: flagFaq,
    faqHeading: "Youth Flag Football FAQ",
    filter: ["activity", "Flag Football"], match: byActivity("Flag Football")
  },
  {
    slug: "lacrosse", group: "activity", name: "Lacrosse", chip: "Lacrosse",
    h1: "Youth Lacrosse in Knoxville & Farragut",
    title: "Youth Lacrosse in Knoxville & Farragut, TN | Boys & Girls Programs",
    description: "Youth lacrosse for boys and girls in Knoxville, Farragut and West Knox County: Knox Youth Sports, Farragut Youth Lacrosse, Smoky Mountain Shine and camps.",
    lead: "Boys and girls lacrosse from beginner to high school.",
    intro: [
      "Lacrosse has grown steadily in the Knoxville area, with beginner-friendly youth programs in West Knoxville and Farragut and girls-focused clubs for older players.",
      "Seasons are mostly spring and fall, and many programs welcome kids who have never held a stick."
    ],
    filter: ["activity", "Lacrosse"], match: byActivity("Lacrosse")
  },
  {
    slug: "hockey", group: "activity", name: "Hockey & Ice Skating", chip: "Hockey & Skating",
    h1: "Kids Ice Hockey, Learn to Play & Ice Skating in Knoxville",
    // Search-result title without the site-name suffix, kept to ~50-60 characters. "Ice" is deliberate:
    // every hockey listing on this page is ice hockey or ice skating (no field, deck or roller hockey listed).
    title: "Kids Ice Hockey & Skating in Knoxville (Ages 4+): {count} Programs",
    titleSuffix: false,
    description: "Youth ice hockey, Little Preds Learn to Play and learn-to-skate classes at Cool Sports in Farragut. Compare {count} Knoxville programs with ages and dates.",
    lead: "{count} ice hockey, learn-to-play, learn-to-skate and figure skating programs.",
    intro: [
      "Looking for ice hockey or skating classes near you? Knoxville's ice rink scene centers on West Knoxville and Farragut at Cool Sports (110 S Watt Rd), home of the Icearium, where kids can take learn-to-skate classes, try beginner Learn to Play hockey, or join a youth hockey league.",
      "Programs begin around age 4 and run through high school, with winter, spring and summer camp options. The {count} programs on this page are ice hockey and ice skating; we do not currently list any field hockey, deck hockey or roller hockey programs in the Knoxville area.",
      "Rental gear is often available for beginners, so you can try it out before buying equipment."
    ],
    iceGuide: true,
    faq: hockeyFaq,
    faqHeading: "Kids Ice Hockey & Skating FAQ",
    filter: ["activity", "Hockey"],
    match: (i) => has(i, "activities", "Hockey") || /skating/i.test(i.name)
  },
  {
    slug: "martial-arts", group: "activity", name: "Martial Arts", chip: "Martial Arts",
    h1: "Kids Martial Arts, Taekwondo & BJJ in Knoxville",
    // Search-result title without the site-name suffix, kept to ~50-60 characters.
    title: "Kids Martial Arts Classes in Knoxville: {count} Programs",
    titleSuffix: false,
    description: "Find kids martial arts classes near Knoxville. Compare {count} taekwondo, karate and Brazilian jiu-jitsu programs, including preschool classes from age 3.",
    lead: "{count} karate, taekwondo and jiu-jitsu programs for kids.",
    intro: [
      "Looking for kids martial arts classes near Knoxville? This page compares {count} martial arts programs around Knoxville and nearby towns, including taekwondo, karate and Brazilian jiu-jitsu for preschoolers through teens.",
      "Several schools list classes for young children: Knoxville Martial Arts Academy has Little Dragons for ages 3\u20135, Resolute Martial Arts in Oak Ridge lists kids Brazilian jiu-jitsu ages 3\u201313, Martial Arts America has Pre K classes for ages 4\u20136, and Stephen Strouss Taekwondo offers preschool martial arts for ages 4\u20136.",
      "Most studios on this page run classes year-round, so families can often start outside a single season. P3 Sportsplex lists a free first class, and The Wheeler Academy in Powell offers a trial program with an intro lesson."
    ],
    faq: martialArtsFaq,
    faqHeading: "Kids Martial Arts FAQ",
    filter: ["activity", "Martial Arts"], match: byActivity("Martial Arts")
  },
  {
    slug: "swimming", group: "activity", name: "Swimming", chip: "Swimming",
    h1: "Kids Swim Lessons & Swim Teams in Knoxville",
    title: "Kids Swim Lessons & Swim Teams in Knoxville: {count} Programs",
    titleSuffix: false,
    description: "{count} swim lesson and swim team programs for kids in Knoxville, West Knoxville and Knox County: baby and toddler lessons, summer league and year-round teams.",
    lead: "Lessons, summer league and year-round competitive swimming.",
    intro: [
      "From first swim lessons to competitive age-group teams, Knoxville families have options for kids of every comfort level in the water.",
      "Summer league swimming through neighborhood pools is a popular way to start racing, while year-round clubs offer more training for older swimmers."
    ],
    filter: ["activity", "Swimming"], match: byActivity("Swimming")
  },
  {
    slug: "dance", group: "activity", name: "Dance", chip: "Dance",
    h1: "Kids Dance Classes & Studios in Knoxville",
    title: "Kids Dance Classes & Studios in Knoxville, TN",
    description: "Kids dance classes in Knoxville, West Knoxville and Farragut: studio programs for preschoolers through teens, plus parks and recreation classes.",
    lead: "Studios and rec classes for young dancers.",
    intro: [
      "Knoxville dance studios and parks programs offer classes for children as young as 3, from beginner classes to performance programs.",
      "Dance seasons usually follow the school year, with fall and spring sessions, and many studios host summer camps and recitals."
    ],
    filter: ["activity", "Dance"], match: byActivity("Dance")
  },
  {
    slug: "gymnastics", group: "activity", name: "Gymnastics & Tumbling", chip: "Gymnastics & Tumbling",
    h1: "Kids Gymnastics & Tumbling Classes in Knoxville",
    title: "Kids Gymnastics & Tumbling Classes in Knoxville, TN",
    description: "Kids gymnastics and tumbling classes in Knoxville, Farragut, West Knoxville and Maryville: preschool movement classes, recreational gymnastics, ninja and competitive teams.",
    lead: "Preschool movement, recreational gymnastics, tumbling and teams.",
    intro: [
      "Knoxville-area gymnastics gyms offer classes for toddlers through teens, from parent-and-child and preschool movement classes to recreational gymnastics, tumbling, ninja and competitive teams.",
      "Most gymnastics programs run year-round, and many gyms also host school-break camps, open gyms and birthday parties. Each listing shows ages, seasons, location and a link to the program's own website."
    ],
    filter: ["activity", "Gymnastics"], match: byActivity("Gymnastics")
  },
  {
    slug: "scouts", group: "activity", name: "Scouts & Youth Organizations", chip: "Scouts & Youth Orgs",
    h1: "Scouts & Youth Organizations in Knoxville & East Tennessee",
    title: "Scouts & Youth Organizations in Knoxville & East Tennessee",
    description: "Cub Scouts, Scouts BSA, Girl Scouts, 4-H and Boys & Girls Clubs for kids in Knoxville, Knox County and East Tennessee. Find a troop, pack or club near you.",
    lead: "Scouting, 4-H and youth clubs across East Tennessee.",
    intro: [
      "Scouting and community youth organizations help Knoxville kids build skills, friendships and confidence outside of sports.",
      "Packs, troops and clubs meet in neighborhoods across Knox County, and most organizations can connect you with a unit near your home or school."
    ],
    filter: ["activity", "Scouts"],
    match: (i) => has(i, "activities", "Scouts") || /boys & girls clubs|4-h/i.test(i.name)
  },
  {
    slug: "parks-and-rec", group: "activity", name: "Parks & Rec", chip: "Parks & Rec",
    h1: "City of Knoxville, Knox County & Farragut Parks & Rec Youth Sports",
    title: "Parks & Rec Kids Sports in Knoxville & Knox County ({count})",
    titleSuffix: false,
    description: "Rec sports for kids near Knoxville: {count} parks and rec programs, including city youth basketball from age 5, plus county, Farragut and nearby town leagues.",
    lead: "Public parks and recreation programs for kids.",
    intro: [
      "City, county and town parks and recreation departments are often the most affordable way to try a new sport in Knoxville.",
      "Knox County works with community sports partners at neighborhood parks, the City of Knoxville runs youth basketball leagues, and the Town of Farragut offers classes and camps for kids of many ages."
    ],
    filter: ["activity", "Parks & Rec"], match: byActivity("Parks & Rec")
  },
  {
    slug: "golf", group: "activity", name: "Golf", chip: "Golf",
    h1: "Junior Golf Programs, Leagues & Lessons in Knoxville",
    // Search-result title without the site-name suffix, kept to ~50-60 characters. Matches the top
    // Search Console queries for this page: "youth golf lessons near me", "kids golf lessons",
    // "golf lessons for kids", "junior golf lessons" and "golf lessons for teens".
    title: "Kids Golf Lessons in Knoxville for Kids & Teens: {count} Programs",
    titleSuffix: false,
    description: "Youth golf lessons for kids and teens near Knoxville: compare {count} junior programs, including lessons ages 6-17, First Tee, leagues, camps and free rounds.",
    lead: "Golf lessons for kids and teens, plus junior leagues, camps and tournaments.",
    intro: [
      "Looking for golf lessons for kids or teens near Knoxville? This page compares {count} junior golf programs, from lessons and First Tee to beginner leagues, summer camps and statewide junior tournaments.",
      "Fairways and Greens Golf Center in West Knoxville offers junior lessons for ages 6\u201317 with PGA/LPGA instructors, year-round. First Tee \u2013 Greater Knoxville is a youth golf and life-skills program, and the Tennessee Golf Foundation runs the fall \"Fall Ball\" league for grades 2\u20138, the spring Sub-48 development league for grades 6\u20138 beginners, June\u2013July junior summer camps and the Sneds Tour.",
      "For practice rounds, the Tennessee Golf Foundation's Kids Play Free initiative offers free or discounted rounds for juniors under 18 who are Youth on Course members, and Tennessee junior golfers can get a free Youth on Course membership."
    ],
    faq: golfFaq,
    faqHeading: "Kids & Teen Golf Lessons FAQ",
    filter: ["activity", "Golf"], match: byActivity("Golf")
  },
  {
    slug: "cheer", group: "activity", name: "Cheer & Tumbling", chip: "Cheer & Tumbling",
    h1: "Cheerleading Classes for Kids in Knoxville",
    // Search-result title without the site-name suffix, kept to ~50-60 characters.
    title: "Cheerleading Classes in Knoxville (Ages 3-18): {count} Programs",
    titleSuffix: false,
    description: "Compare {count} kids cheerleading and tumbling programs in Knoxville, Farragut, Maryville and Oak Ridge. See ages, rec squads, all-star gyms and sign-ups.",
    lead: "{count} kids cheer and tumbling programs across the Knoxville area.",
    intro: [
      "Looking for cheerleading classes near you? This page lists {count} kids cheer and tumbling programs around Knoxville and nearby towns, from community football and basketball cheer squads to all-star cheer teams and gym tumbling classes.",
      "Community clubs often pair cheer with their fall football or winter basketball seasons, while all-star gyms and tumbling classes usually train year-round. Each listing shows ages, seasons, location and a link to the program's own website."
    ],
    faq: cheerFaq,
    filter: ["activity", "Cheer"], match: byActivity("Cheer")
  },
  {
    slug: "outdoors", group: "activity", name: "Outdoors", chip: "Outdoors & Fishing",
    h1: "Kids Outdoor Programs in Knoxville: Fishing, Hunter Education, Archery & Nature",
    title: "Kids Outdoor Programs in Knoxville, TN | Fishing, Hunter Education, Archery & Nature",
    description: "Outdoor programs for kids in Knoxville, Oak Ridge, Maryville and Sevierville: youth fishing events, hunter education, 4-H archery and shotgun teams, nature camps, Junior Ranger programs and forest preschools.",
    lead: "Fishing, hunter education, archery, nature camps and Junior Rangers.",
    intro: [
      "East Tennessee is a great place to grow up outdoors, with free kids fishing days, TWRA hunter education classes, 4-H archery and shotgun teams, and nature programs at Ijams, state parks and the Smokies.",
      "Many outdoor programs are seasonal: fishing events cluster around Free Fishing Day in early June, nature and Junior Ranger camps run in summer, and shooting sports teams start practicing in winter. Hunter education is the first step for youth hunters and scholastic shooting teams, so sign up early."
    ],
    filter: ["activity", "Outdoors"], match: byActivity("Outdoors")
  },
  {
    slug: "clubs-and-activities", group: "activity", name: "Clubs & Activities", chip: "Clubs, STEM & Arts",
    h1: "Kids Clubs, STEM, Robotics, Arts & More in Knoxville",
    title: "Kids Clubs, STEM, Robotics, Arts & More in Knoxville, TN",
    description: "Kids clubs and activities in Knoxville: robotics, coding, theatre, music, gymnastics, tennis, volleyball, climbing, camps and other programs beyond traditional team sports.",
    lead: "Robotics, coding, theatre, music, gymnastics and more.",
    intro: [
      "Not every kid wants to play a team sport, and Knoxville has plenty of other ways to learn and have fun: robotics and coding, theatre, music, nature camps, gymnastics, climbing, tennis, volleyball and more.",
      "This page collects programs that fall outside our main sport categories, including many camps and year-round classes."
    ],
    filter: ["activity", "Other"], match: byActivity("Other")
  },

  // ===== Areas =====
  {
    slug: "west-knoxville", group: "area", name: "West Knoxville", chip: "West Knoxville",
    h1: "Kids Sports & Clubs in West Knoxville (Bearden, Cedar Bluff, Hardin Valley, Karns)",
    title: "Kids Sports & Clubs in West Knoxville | Bearden, Cedar Bluff, Hardin Valley, Karns",
    description: "Youth sports, camps and clubs in West Knoxville, including Bearden, Cedar Bluff, Hardin Valley and Karns. Browse soccer, baseball, hockey, dance, gymnastics and more.",
    lead: "Bearden, Cedar Bluff, Hardin Valley, Karns and nearby neighborhoods.",
    intro: [
      "West Knoxville has the largest concentration of kids programs in the area, from Bearden and Cedar Bluff to Hardin Valley and Karns.",
      "You will find community sports clubs, club and academy teams, hockey, dance, gymnastics, martial arts and more within a short drive of most west-side neighborhoods."
    ],
    filter: ["area", "West Knox"], match: byArea("West Knox")
  },
  {
    slug: "farragut", group: "area", name: "Farragut", chip: "Farragut",
    h1: "Kids Sports & Clubs in Farragut, TN",
    title: "Kids Sports & Clubs in Farragut, TN | Youth Sports, Camps & Classes",
    description: "Youth sports, camps, classes and clubs in Farragut, TN and nearby Concord and Turkey Creek: baseball, soccer, lacrosse, hockey, dance, football and parks and rec.",
    lead: "Youth sports and activities in and around Farragut.",
    intro: [
      "Farragut families have a strong lineup of local leagues, including baseball, lacrosse and community sports clubs, plus programs from the Town of Farragut Parks and Recreation.",
      "Nearby ice rinks, gymnastics gyms and studios mean many other activities are close to home, too."
    ],
    iceGuide: true,
    filter: ["area", "Farragut"], match: byArea("Farragut")
  },
  {
    slug: "north-knoxville", group: "area", name: "North Knoxville", chip: "North Knoxville",
    h1: "Kids Sports & Clubs in North Knoxville (Halls, Powell, Fountain City, Gibbs)",
    title: "Kids Sports in North Knoxville: Halls, Powell & Gibbs ({count})",
    titleSuffix: false,
    description: "Youth sports and clubs in North Knox County, including Halls, Powell, Fountain City and Gibbs: baseball, softball, basketball, soccer, cheer and community programs.",
    lead: "Halls, Powell, Fountain City, Gibbs and the north county.",
    intro: [
      "North Knox County is home to long-running community leagues in Halls, Powell and Gibbs, where many families play baseball, softball and basketball close to home.",
      "You will also find AYSO soccer, cheer, and youth organizations serving Fountain City and the surrounding area."
    ],
    filter: ["area", "North Knox"], match: byArea("North Knox")
  },
  {
    slug: "east-knoxville", group: "area", name: "East Knoxville & Carter", chip: "East Knoxville & Carter",
    h1: "Kids Sports & Clubs in East Knoxville & Carter",
    title: "Kids Sports & Clubs in East Knoxville & Carter | Youth Sports & Clubs",
    description: "Youth sports and clubs in East Knoxville and Carter, East Knox County: baseball, softball, basketball, soccer and countywide programs serving east-side families.",
    lead: "East Knoxville, Carter and east Knox County.",
    intro: [
      "East Knox County families can sign up with neighborhood leagues like East Knox Youth Sports and Carter Youth Sports, along with AYSO soccer and countywide programs.",
      "Many programs based in other parts of Knoxville also serve east-side kids, so it is worth browsing neighboring areas as well."
    ],
    filter: ["area", "East Knox"], match: byArea("East Knox")
  },
  {
    slug: "knoxville-city", group: "area", name: "Knoxville City & South Knoxville", chip: "Knoxville City & South",
    h1: "Kids Sports & Clubs in Knoxville City & South Knoxville",
    title: "Kids Sports & Clubs in Knoxville City & South Knox ({count})",
    titleSuffix: false,
    description: "Youth sports, camps and clubs in the city of Knoxville and South Knoxville, including Sequoyah Hills and South Doyle: soccer, swimming, theatre, nature camps and more.",
    lead: "In-town and South Knoxville programs, camps and clubs.",
    intro: [
      "Inside the city limits and in South Knoxville, families can choose from city-run leagues, soccer clubs, swim teams, nature and zoo camps, theatre, music and STEM programs.",
      "Many of these programs draw kids from across Knox County, so they are good options if you work or go to school in town."
    ],
    filter: ["area", "City"], match: byArea("City")
  },
  {
    slug: "maryville", group: "area", name: "Maryville", chip: "Maryville",
    h1: "Kids Sports & Clubs in Maryville, TN",
    title: "Kids Sports & Clubs in Maryville, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Maryville, TN and Blount County: parks and rec soccer, basketball and football, Little League baseball and softball, club and AYSO soccer, swim team, dance, gymnastics, martial arts and 4-H.",
    lead: "Youth sports, leagues, studios and clubs in Maryville and Blount County.",
    intro: [
      "Maryville families have a full slate of kids programs, led by the Maryville-Alcoa-Blount County Parks & Recreation Commission, which runs youth soccer, basketball, flag and tackle football, swim lessons and seasonal classes.",
      "You will also find Maryville Little League baseball and softball, Blount United club soccer and the Blount County AYSO region, the summer Flying Dolphins swim team, and local dance, gymnastics and martial arts studios.",
      "Scouting, 4-H and Boys & Girls Club programs round out the options for kids who want activities beyond team sports."
    ],
    filter: ["area", "Maryville"], match: byArea("Maryville")
  },
  {
    slug: "alcoa", group: "area", name: "Alcoa", chip: "Alcoa",
    h1: "Kids Sports & Clubs in Alcoa, TN",
    title: "Kids Sports & Clubs in Alcoa, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Alcoa, TN and Blount County: Alcoa Youth Sports baseball, basketball and football, parks and rec leagues, AYSO and club soccer, Springbrook Pool swim team, dance and martial arts.",
    lead: "Youth sports, leagues, studios and clubs in Alcoa and Blount County.",
    intro: [
      "Alcoa shares the Maryville-Alcoa-Blount County Parks & Recreation Commission with its neighbor, so kids can join countywide soccer, basketball, football, swim lessons and classes at the Everett and Springbrook recreation centers.",
      "Alcoa Youth Sports offers youth baseball, basketball, flag football and tackle football, while AYSO Region 1159, based in Alcoa, runs recreational soccer for Blount County.",
      "Springbrook Pool in Alcoa is home to the Maryville-Alcoa Flying Dolphins summer swim team, and local dance studios, martial arts schools and the Boys & Girls Club in Alcoa add even more choices."
    ],
    filter: ["area", "Alcoa"], match: byArea("Alcoa")
  },

  {
    slug: "oak-ridge", group: "area", name: "Oak Ridge", chip: "Oak Ridge",
    h1: "Kids Sports & Clubs in Oak Ridge, TN",
    title: "Kids Sports & Clubs in Oak Ridge, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Oak Ridge, TN: City Recreation & Parks, AYSO and SCOR soccer, ORYA baseball and softball, Boys & Girls Club, ORCA and Atomic City swim teams, rowing, dance, martial arts and youth theatre.",
    lead: "Youth sports, swim teams, studios and clubs in Oak Ridge and Anderson County.",
    intro: [
      "Oak Ridge families can sign up for City of Oak Ridge Recreation & Parks programs, AYSO Region 390 and Soccer Club of Oak Ridge soccer, ORYA baseball and softball, and Boys & Girls Club athletics including basketball, baseball, cheer and football.",
      "The city is also home to the ORCA and Atomic City Aquatic Club swim teams, the Oak Ridge Rowing Association's junior program, several dance studios and the Oak Ridge Civic Ballet, and martial arts academies.",
      "Scouting, 4-H, Girl Scouts and the Jr. Playhouse youth theatre add options beyond team sports."
    ],
    filter: ["area", "Oak Ridge"], match: byArea("Oak Ridge")
  },
  {
    slug: "powell", group: "area", name: "Powell", chip: "Powell",
    h1: "Kids Sports & Clubs in Powell, TN",
    title: "Kids Sports & Clubs in Powell, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Powell, TN: Powell Levi baseball and softball, Powell Youth Football and Cheer, AYSO soccer, martial arts, swim, Scouts and 4-H serving Powell and north Knox County.",
    lead: "Youth leagues, martial arts and clubs serving Powell and north Knox County.",
    intro: [
      "Powell kids can play baseball and softball with Powell Levi Recreation, football and cheer with Powell Youth Football & Cheer, and recreational soccer with AYSO Region 124.",
      "Martial arts academies in Powell, county parks partner leagues, Soccer Shots and the summer GKAISA swim league round out the options close to home.",
      "Scouting, Girl Scouts and Knox County 4-H also serve Powell families, and many programs in neighboring North Knoxville and Halls are a short drive away."
    ],
    filter: ["area", "Powell"], match: byArea("Powell")
  },
  {
    slug: "clinton", group: "area", name: "Clinton", chip: "Clinton",
    h1: "Kids Sports & Clubs in Clinton, TN",
    title: "Kids Sports & Clubs in Clinton, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Clinton, TN and Anderson County: Clinton Community Center swim lessons, Clinton Baseball, Boys & Girls Clubs, Anderson County 4-H, dance and martial arts.",
    lead: "Youth sports, swim, dance and clubs in Clinton and Anderson County.",
    intro: [
      "Clinton families can use the City of Clinton Community Center, with an indoor heated pool, basketball courts and summer swim lessons for ages 4 to 17, and sign up for Clinton Baseball Inc. for ages 4 to 14.",
      "The Boys & Girls Clubs of the Tennessee Valley Clinton Community Center, Anderson County 4-H, Scouting and Girl Scouts provide after-school and club activities.",
      "Dream Dance Studio and Mad Science Judo & Jiu-Jitsu offer dance and martial arts, and neighboring Oak Ridge adds more leagues and teams."
    ],
    filter: ["area", "Clinton"], match: byArea("Clinton")
  },
  {
    slug: "sevierville", group: "area", name: "Sevierville", chip: "Sevierville",
    h1: "Kids Sports & Clubs in Sevierville, TN",
    title: "Kids Sports & Clubs in Sevierville, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Sevierville, TN and Sevier County: City Parks & Recreation, Smoky Mountain Youth Baseball, One Knox soccer, Boys & Girls Club, 4-H, cheer, dance and Scouts.",
    lead: "Youth leagues, clubs and studios in Sevierville and Sevier County.",
    intro: [
      "Sevierville Parks & Recreation runs youth basketball clinics and swim lessons at the Community Center, and partners with Pigeon Forge on Smoky Mountain Youth Baseball and Softball for ages 3 to 12.",
      "One Knox Sevier offers youth soccer from the Monsters to competitive teams, and Seymour Youth Football & Cheer serves Sevier County school families.",
      "The Boys & Girls Club of the Smoky Mountains, Sevier County 4-H, Scouting and local dance and cheer studios round out the choices."
    ],
    filter: ["area", "Sevierville"], match: byArea("Sevierville")
  },

  {
    slug: "mascot", group: "area", name: "Mascot", chip: "Mascot",
    h1: "Kids Sports & Clubs in Mascot, TN",
    title: "Kids Sports & Clubs in Mascot, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Mascot, TN and east Knox County: East Knox Youth Sports baseball, softball and basketball, Knox County Parks community leagues, Scouts, Girl Scouts and 4-H.",
    lead: "Youth leagues and clubs serving Mascot and east Knox County.",
    intro: [
      "Mascot families can sign up with East Knox Youth Sports, a volunteer-run association at 9315 Rutledge Pike that offers winter basketball plus spring and fall baseball and softball.",
      "Knox County Parks & Recreation's community sports partners, Upward Sports church leagues, Great Smoky Mountain Council Scouting, Girl Scouts and Knox County 4-H also serve east Knox County.",
      "Neighboring Strawberry Plains, Corryton and Carter have more leagues a short drive away."
    ],
    filter: ["area", "Mascot"], match: byArea("Mascot")
  },
  {
    slug: "strawberry-plains", group: "area", name: "Strawberry Plains", chip: "Strawberry Plains",
    h1: "Kids Sports & Clubs in Strawberry Plains, TN",
    title: "Kids Sports & Clubs in Strawberry Plains, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Strawberry Plains, TN: Carter Youth Sports, Carter Youth Football and cheer, AYSO Region 1390 soccer, East Knox Youth Sports, Scouts, Girl Scouts and 4-H.",
    lead: "Youth leagues, football, cheer and clubs in Strawberry Plains and the Carter community.",
    intro: [
      "Strawberry Plains kids can play baseball, softball and basketball with Carter Youth Sports, and football, cheer and basketball with the Carter Youth Football Association on Cooper Road.",
      "AYSO Region 1390 plays recreational soccer on Strawberry Plains Pike, and East Knox Youth Sports in nearby Mascot adds baseball, softball and basketball.",
      "Scouting, Girl Scouts, Knox County 4-H, Upward Sports church leagues and Knox County Parks community partners round out the options."
    ],
    filter: ["area", "Strawberry Plains"], match: byArea("Strawberry Plains")
  },
  {
    slug: "corryton", group: "area", name: "Corryton", chip: "Corryton",
    h1: "Kids Sports & Clubs in Corryton, TN",
    title: "Kids Sports & Clubs in Corryton, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Corryton, TN: Gibbs Youth Sports basketball and baseball, AYSO Region 337 Sterchi soccer, Knox County Parks community leagues, Scouts, Girl Scouts and 4-H.",
    lead: "Youth leagues and clubs serving Corryton, Gibbs and north-east Knox County.",
    intro: [
      "Corryton families can join Gibbs Youth Sports on Tazewell Pike, known for a draft-based basketball league that keeps teams balanced, and Gibbs-area baseball through Knox County Parks.",
      "AYSO Region 337 runs Sterchi Soccer for Halls, Gibbs and Fountain City, and Knox County Parks community partners, Scouts, Girl Scouts and Knox County 4-H also serve the area.",
      "Neighboring Halls, Powell and Strawberry Plains add more teams and clubs."
    ],
    filter: ["area", "Corryton"], match: byArea("Corryton")
  },
  {
    slug: "blaine", group: "area", name: "Blaine", chip: "Blaine",
    h1: "Kids Sports & Clubs in Blaine, TN",
    title: "Kids Sports & Clubs in Blaine, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs near Blaine, TN: Grainger County Parks & Recreation basketball and Kids Camp, Grainger County 4-H, Gibbs Youth Sports, Lakeway Soccer, Scouts and Big Ridge State Park.",
    lead: "Youth sports and clubs for Blaine, Grainger County and the Knox County line.",
    intro: [
      "Blaine sits on the Knox and Grainger County line. Grainger County Parks & Recreation runs a youth basketball league for ages 4 to 14 and a seasonal Kids Camp, and Grainger County 4-H offers clubs, camps and shooting sports.",
      "Gibbs Youth Sports in nearby Corryton, Lakeway Soccer Club and Great Smoky Mountain Council Scouting also serve families in the area.",
      "Big Ridge State Park's Junior Ranger Camp and the Tennessee BASS Nation youth bass fishing program add outdoor options near Norris Lake and East Tennessee's lakes."
    ],
    filter: ["area", "Blaine"], match: byArea("Blaine")
  },
  {
    slug: "dandridge", group: "area", name: "Dandridge", chip: "Dandridge",
    h1: "Kids Sports & Clubs in Dandridge, TN",
    title: "Kids Sports & Clubs in Dandridge, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Dandridge, TN: Field of Dreams baseball, softball, football and cheer, South Jefferson Little League, Precision Dance Center, Jefferson County 4-H and Scouts.",
    lead: "Youth leagues, dance and clubs in Dandridge and south Jefferson County.",
    intro: [
      "Dandridge's Field of Dreams complex at Grace Shrader Park hosts youth baseball and softball, the Dandridge Broncos football and cheerleading program for ages 5 to 11, and an indoor activity center with basketball and volleyball courts.",
      "South Jefferson Little League plays at Field of Dreams, Precision Dance Center of the Arts teaches ballet, tap, jazz, hip hop and acro from age 2, and Jefferson County 4-H offers clubs, camps and trap shooting.",
      "Lakeway Soccer Club, Scouting and Carson-Newman baseball camps in nearby Jefferson City add more choices."
    ],
    filter: ["area", "Dandridge"], match: byArea("Dandridge")
  },
  {
    slug: "jefferson-city", group: "area", name: "Jefferson City", chip: "Jefferson City",
    h1: "Kids Sports & Clubs in Jefferson City, TN",
    title: "Kids Sports & Clubs in Jefferson City, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Jefferson City, TN: city Parks & Recreation tee-ball, basketball and swim lessons, Carson-Newman baseball camps, Jefferson County 4-H, Lakeway Soccer and Scouts.",
    lead: "Youth sports, swim lessons and clubs in Jefferson City and Jefferson County.",
    intro: [
      "Jefferson City Parks & Recreation runs tee-ball, youth basketball and swim lessons out of the Community Center on North Highway 92, which also has an indoor pool.",
      "Carson-Newman University's baseball staff hosts June youth camps, and Jefferson County 4-H, Lakeway Soccer Club and Great Smoky Mountain Council Scouting serve local families.",
      "Dandridge to the south and Morristown to the east have more leagues, studios and teams within a short drive."
    ],
    filter: ["area", "Jefferson City"], match: byArea("Jefferson City")
  },
  {
    slug: "morristown", group: "area", name: "Morristown", chip: "Morristown",
    h1: "Kids Sports & Clubs in Morristown, TN",
    title: "Kids Sports & Clubs in Morristown, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Morristown, TN: city Parks & Rec Little League, basketball, flag football and cheer, Lakeway Soccer Club, Morristown Landing swim lessons, martial arts, dance, Boys & Girls Club and 4-H.",
    lead: "Youth leagues, swim, dance, martial arts and clubs in Morristown and Hamblen County.",
    intro: [
      "Morristown Parks & Recreation runs a chartered Little League, youth basketball, co-ed flag football, cheerleading and a Challenger League, with online registration.",
      "Lakeway Soccer Club offers club and academy soccer, Morristown Landing teaches swim lessons and runs a summer camp, and the Boys & Girls Club has a gym and heated indoor pool.",
      "Red Dragon Martial Arts, Summit ATA, The Morristown School of Dance Arts and Dance Elite cover martial arts and dance, while Hamblen County 4-H, 4-H shooting sports and Panther Creek State Park add outdoor and club options."
    ],
    filter: ["area", "Morristown"], match: byArea("Morristown")
  },
  {
    slug: "newport", group: "area", name: "Newport", chip: "Newport",
    h1: "Kids Sports & Clubs in Newport, TN",
    title: "Kids Sports & Clubs in Newport, TN | Youth Sports, Leagues & Activities",
    description: "Youth sports, leagues and clubs in Newport, TN and Cocke County: Newport Parks & Recreation, Smoky Mountain Little League, Roosters football, Cocke County Recreation, dance and cheer, 4-H and Scouts.",
    lead: "Youth leagues, dance and clubs in Newport and Cocke County.",
    intro: [
      "Newport Parks & Recreation is home to Smoky Mountain Little League, the Newport Roosters Little League Football program and a youth basketball league, and runs the Community Center's gym and indoor pool.",
      "The Cocke County Recreation Department offers grade-based basketball from Pre-K through 9th grade, spring softball, fall flag football and the new Cocke County United youth football and cheerleading program.",
      "Newport Dance & Cheer Academy, Cocke County 4-H and its Angler Adventure and Target Smart camps, Lakeway Soccer Club and Great Smoky Mountain Council Scouting round out the choices."
    ],
    filter: ["area", "Newport"], match: byArea("Newport")
  },
  // ===== Seasons & ages =====
  {
    slug: "spring-sports", group: "season", name: "Spring Sports", chip: "Spring",
    h1: "Spring Youth Sports & Leagues in Knoxville",
    title: "Spring Youth Sports & Leagues in Knoxville: {count} Programs",
    titleSuffix: false,
    description: "{count} spring youth sports programs in Knoxville, Farragut and Knox County: baseball, softball, soccer, lacrosse and flag football. Sign-ups often open in winter.",
    lead: "Baseball, softball, soccer, lacrosse and more for spring.",
    intro: [
      "Spring is the big season for youth baseball, softball, soccer and lacrosse in Knoxville, and registration often opens in the winter.",
      "Use this page to compare spring programs across Knox County, then confirm dates, ages and fees on each program's site."
    ],
    filter: ["season", "Spring"], match: bySeason("Spring")
  },
  {
    slug: "summer-camps", group: "season", name: "Summer Camps", chip: "Summer Camps",
    h1: "Summer Sports & Kids Camps in Knoxville",
    title: "Summer Camps in Knoxville, TN for Kids: {count} Programs",
    titleSuffix: false,
    description: "{count} summer camps and summer sports for kids in Knoxville, Farragut and Knox County: sports, golf, hockey, swim, nature, zoo, museum and STEM camps.",
    lead: "Summer leagues, camps and swim teams.",
    intro: [
      "Knoxville summers are full of options, from swim league and golf camps to nature, zoo, museum and sports camps.",
      "Popular camps fill early in the spring, so plan ahead and check each program's sign-up dates."
    ],
    filter: ["season", "Summer"],
    match: (i) => has(i, "seasons", "Summer") || /camp/i.test(i.name)
  },
  {
    slug: "fall-sports", group: "season", name: "Fall Sports", chip: "Fall",
    h1: "Fall Youth Sports & Leagues in Knoxville",
    title: "Fall Youth Sports & Leagues in Knoxville: {count} Programs",
    titleSuffix: false,
    description: "Fall youth sports in Knoxville, Farragut and Knox County: soccer, baseball, flag football, cheer, lacrosse and more. Compare leagues and registration.",
    lead: "Soccer, football, baseball, cheer and more for fall.",
    intro: [
      "Fall brings soccer, flag and youth football, cheer, baseball and lacrosse back to Knoxville-area fields.",
      "Registration for many fall leagues opens during the summer, so now is a good time to compare programs near you."
    ],
    filter: ["season", "Fall"], match: bySeason("Fall")
  },
  {
    slug: "winter-sports", group: "season", name: "Winter Sports", chip: "Winter",
    h1: "Winter Youth Sports & Indoor Programs in Knoxville",
    title: "Winter Youth Sports & Indoor Programs in Knoxville ({count})",
    titleSuffix: false,
    description: "{count} winter youth sports and indoor programs in Knoxville: basketball, hockey, ice skating, wrestling, archery, theatre, music and more across Knox County.",
    lead: "Basketball, hockey and indoor activities for cooler months.",
    intro: [
      "Winter is prime time for youth basketball, hockey, wrestling and other indoor programs in Knoxville, along with theatre, music and STEM clubs.",
      "Many winter leagues start registration in the fall, so check dates early."
    ],
    filter: ["season", "Winter"], match: bySeason("Winter"),
    sisterGuide: true
  },
  {
    slug: "preschool-sports", group: "season", name: "Preschool & Toddler Sports", chip: "Preschool (Ages 3-5)",
    h1: "Sports for Ages 3–5 in Knoxville: Preschool & Toddler Programs",
    // Search-result title without the site-name suffix. Matches parent queries such as
    // "sports for ages 3-5 in Knoxville", "basketball for 4 year olds", "ballet for 3 year olds" and "toddler soccer".
    title: "Sports for Ages 3-5 in Knoxville: {count} Toddler Programs",
    titleSuffix: false,
    description: "Sports for ages 3-5 in Knoxville: {count} toddler and preschool programs, including basketball for 4-year-olds, ballet from age 3 and toddler soccer.",
    lead: "{count} first sports and activities for ages 3 to 5.",
    intro: [
      "Looking for sports for ages 3\u20135 in Knoxville? This page lists {count} programs that include preschool and toddler ages, from tee ball and soccer to gymnastics, dance, swim lessons and martial arts.",
      "For basketball for 4-year-olds, Grainger County Parks & Recreation lists youth basketball ages 4\u201314, CBFO lists ages 4\u201319, and Fountain City Recreation Commission lists basketball ages 3\u201318. Knox Youth Sports basketball offers a co-ed Pre-K 3-on-3 league.",
      "For ballet for 3-year-olds, Dancers Studio offers ballet from ages 3 to adult, and Studio Arts for Dancers is a ballet-centered school with a children's program for ages 3\u20137. Toddler soccer options include Soccer Shots Knoxville for ages 18 months to 8 years, One Knox SC Monsters for ages 2\u20138, and One Knox Sevier Monsters for ages 2\u20135."
    ],
    faq: preschoolFaq,
    faqHeading: "Preschool & Toddler Sports FAQ",
    filter: ["age", "3-5"], match: (i) => has(i, "ageGroups", "3-5")
  }
];

const GROUPS = [
  { key: "activity", heading: "Browse Other Sports", homeHeading: "Sports & Clubs" },
  { key: "area", heading: "Browse by Area", homeHeading: "Areas" },
  { key: "season", heading: "Browse by Season & Age", homeHeading: "Seasons & Ages" }
];

const OG_IMAGE = SITE + "/assets/og-image.png";
const BEACON = '<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token": "6babe36c0384481cbdd53ba42824a77b"}\'></' + 'script>';

// ---------- Town + sport combo pages (/<area-slug>/<activity-slug>/) ----------
// Generated only when a town has at least COMBO_MIN programs for a sport, at least COMBO_MIN_LOCAL of them
// are local (tagged to 3 or fewer areas, so regional programs alone never make a page), and the combo
// is smaller than both its area page and its activity page (no near-duplicates).
const COMBO_MIN = 3;
const COMBO_MIN_LOCAL = 2;
const COMBO_LOCAL_MAX_AREAS = 3;
const ACTIVITY_PHRASE = {
  "Soccer": "Youth Soccer",
  "Baseball/Softball": "Youth Baseball & Softball",
  "Basketball": "Youth Basketball",
  "Flag Football": "Youth Football & Flag Football",
  "Lacrosse": "Youth Lacrosse",
  "Hockey": "Kids Hockey & Ice Skating",
  "Martial Arts": "Kids Martial Arts",
  "Swimming": "Kids Swim Lessons & Swim Teams",
  "Dance": "Kids Dance Classes",
  "Gymnastics": "Kids Gymnastics & Tumbling",
  "Scouts": "Scouts & Youth Organizations",
  "Parks & Rec": "Parks & Rec Youth Programs",
  "Golf": "Junior Golf",
  "Cheer": "Youth Cheer & Tumbling",
  "Outdoors": "Kids Outdoor Programs & Fishing",
  "Other": "Kids Clubs, STEM & Arts"
};
// How a town reads in a sentence / title ("in Farragut, TN").
function placeName(areaPage) {
  if (areaPage.filter[1] === "City") return "Knoxville City & South Knoxville";
  return areaPage.name;
}

function buildCombos(listings) {
  const acts = PAGES.filter((p) => p.group === "activity");
  const areas = PAGES.filter((p) => p.group === "area");
  const out = [];
  areas.forEach((A) => {
    const areaCount = listings.filter(A.match).length;
    acts.forEach((B) => {
      const matches = listings.filter((x) => A.match(x) && B.match(x));
      const local = matches.filter((x) => (x.areas || []).length <= COMBO_LOCAL_MAX_AREAS).length;
      const actCount = listings.filter(B.match).length;
      // Keep this previously published URL after the Powell listing was removed, while it still has two programs.
      const keepExisting = A.slug === "powell" && B.slug === "martial-arts" && matches.length >= 2 && local >= 1;
      if (!keepExisting && (matches.length < COMBO_MIN || local < COMBO_MIN_LOCAL)) return;
      if (matches.length >= actCount || matches.length >= areaCount) return;
      out.push({ area: A, activity: B, slug: A.slug + "/" + B.slug, matches: matches });
    });
  });
  return out;
}

function listJoin(items) {
  if (items.length <= 1) return items.join("");
  if (items.length === 2) return items[0] + " and " + items[1];
  return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
}

function ageSpan(matches) {
  const order = ["3-5", "6-8", "9-12", "13-15"];
  const present = order.filter((g) => matches.some((m) => (m.ageGroups || []).indexOf(g) !== -1));
  if (!present.length) return "";
  return "ages " + present[0].split("-")[0] + " to " + present[present.length - 1].split("-")[1];
}

// Short, self-contained answer for parents and AI assistants. Uses only listing data.
const SUMMARY_ACTIVITY = {
  "Soccer": "soccer programs",
  "Baseball/Softball": "baseball & softball programs",
  "Basketball": "basketball programs",
  "Flag Football": "football & flag football programs",
  "Lacrosse": "lacrosse programs",
  "Hockey": "hockey & ice skating programs",
  "Martial Arts": "martial arts programs",
  "Swimming": "swim programs",
  "Dance": "dance programs",
  "Gymnastics": "gymnastics & tumbling programs",
  "Scouts": "scout & youth organization programs",
  "Parks & Rec": "parks & rec programs",
  "Golf": "golf programs",
  "Cheer": "cheer & tumbling programs",
  "Outdoors": "outdoor programs",
  "Other": "club, STEM & arts programs"
};
const SUMMARY_ACTIVITY_SHORT = {
  "Soccer": "soccer", "Baseball/Softball": "baseball & softball", "Basketball": "basketball",
  "Flag Football": "football", "Lacrosse": "lacrosse", "Hockey": "hockey", "Martial Arts": "martial arts",
  "Swimming": "swimming", "Dance": "dance", "Gymnastics": "gymnastics", "Scouts": "scouting",
  "Parks & Rec": "parks & rec", "Golf": "golf", "Cheer": "cheer", "Outdoors": "outdoors"
};
function hubSummary(matches, page, areaPageData) {
  const n = matches.length;
  const ranked = (field, allowed) => {
    const counts = new Map();
    matches.forEach((m) => new Set(m[field] || []).forEach((v) => {
      if (!allowed || allowed(v)) counts.set(v, (counts.get(v) || 0) + 1);
    }));
    return Array.from(counts.keys()).sort((a, b) => counts.get(b) - counts.get(a));
  };
  const order = ["3-5", "6-8", "9-12", "13-15"];
  const ages = order.filter((g) => matches.some((m) => (m.ageGroups || []).indexOf(g) !== -1));
  const dash = (g) => g.replace("-", "\u2013");
  const areaName = (a) => ({ "West Knox": "West Knoxville", "North Knox": "North Knoxville", "East Knox": "East Knoxville", "City": "Knoxville" })[a] || a;
  const places = ranked("areas");
  let what, where = "", extra = "";
  if (page.group === "activity") {
    what = SUMMARY_ACTIVITY[page.filter[1]] || "activities";
    if (n === 1) what = what.replace(/programs$/, "program");
    if (areaPageData) {
      where = " in " + placeName(areaPageData) + ", TN";
    } else if (places.length === 1) {
      where = " serving " + areaName(places[0]) + ", TN";
    } else if (places.length === 2) {
      where = " serving " + listJoin(places.map(areaName)) + ", TN";
    } else if (places.length > 2) {
      where = " in " + places.length + " East Tennessee areas";
      // Name the areas with the most listings, keeping the sentence short.
      const named = places.slice(0, 2).map(areaName);
      extra = "including " + listJoin(named);
      if (extra.length > 32) extra = "including " + named[0];
    }
  } else if (page.group === "area") {
    what = n === 1 ? "kids activity" : "kids activities";
    where = " in " + placeName(page) + ", TN";
    const acts = ranked("activities", (a) => Object.prototype.hasOwnProperty.call(SUMMARY_ACTIVITY_SHORT, a)).slice(0, 2);
    if (acts.length) {
      const names = acts.map((a) => SUMMARY_ACTIVITY_SHORT[a]);
      extra = "including " + listJoin(names);
      if (extra.length > 36) extra = "including " + names[0];
    }
  } else if (page.group === "season") {
    what = {
      "spring-sports": "spring kids programs",
      "summer-camps": "summer kids programs and camps",
      "fall-sports": "fall kids programs",
      "winter-sports": "winter kids programs",
      "preschool-sports": "programs for ages 3\u20135"
    }[page.slug];
    if (!what) return null;
    where = places.length > 2 ? " in " + places.length + " East Tennessee areas" :
      places.length ? " serving " + listJoin(places.map(areaName)) + ", TN" : "";
    const acts = ranked("activities", (a) => Object.prototype.hasOwnProperty.call(SUMMARY_ACTIVITY_SHORT, a));
    const short = { "Baseball/Softball": "baseball", "Outdoors": "outdoor activities" };
    const examples = acts.slice(0, 3).map((a) => short[a] || SUMMARY_ACTIVITY_SHORT[a]);
    while (examples.length && ("including " + listJoin(examples)).length > 48) examples.pop();
    if (examples.length) extra = "including " + listJoin(examples);
    return "We list " + n + " " + what + where + (extra ? ", " + extra : "") + ".";
  } else {
    return null;
  }
  // Attach ages directly to the programs so the closing examples clearly refer to areas or activities.
  let phrase = "We list " + n + " " + what;
  if (ages.length === 1) {
    phrase += " for the " + dash(ages[0]) + " age group";
  } else if (ages.length > 1) {
    const idx = ages.map((g) => order.indexOf(g));
    const contiguous = idx[idx.length - 1] - idx[0] === idx.length - 1;
    phrase += contiguous
      ? " for ages " + ages[0].split("-")[0] + "\u2013" + ages[ages.length - 1].split("-")[1]
      : " for age groups " + listJoin(ages.map(dash));
  }
  // For town + sport pages, name one listed program when it keeps the sentence short.
  if (areaPageData && matches.length) {
    const local = matches.filter((m) => (m.areas || []).length <= COMBO_LOCAL_MAX_AREAS);
    const example = (local.length ? local : matches).map((m) => m.name).find((name) =>
      (phrase + where + ", including " + name + ".").length <= 105);
    if (example) extra = "including " + example;
  }
  const sentence = phrase + where.replace(" in ", areaPageData || page.group === "area" ? " serving " : " in ") + (extra ? ", " + extra : "");
  return sentence.endsWith(".") ? sentence : sentence + ".";
}

function seasonList(matches) {
  const order = ["Spring", "Summer", "Fall", "Winter", "Year-round"];
  return order.filter((s) => matches.some((m) => (m.seasons || []).indexOf(s) !== -1));
}

function comboMeta(combo) {
  const phrase = ACTIVITY_PHRASE[combo.activity.filter[1]] || combo.activity.name;
  const place = placeName(combo.area);
  const n = combo.matches.length;
  const names = combo.matches.map((m) => m.name);
  const h1 = phrase + " in " + place + ", TN";
  const title = h1 + " | " + n + " Programs Compared";
  const ages = ageSpan(combo.matches);
  const seasons = seasonList(combo.matches).map((s) => s.toLowerCase());
  let description = n + " " + phrase.toLowerCase() + " options for " + place + " families, including " + listJoin(names.slice(0, 2)) +
    ". Compare ages, seasons, locations and sign-up links.";
  if (description.length > 160) description = n + " " + phrase.toLowerCase() + " options for " + place + " families. Compare ages, seasons, locations and sign-up links in one place.";
  const intro = [
    "We list " + n + " " + phrase.toLowerCase() + " options that serve " + place + " families, including " + listJoin(names.slice(0, 3)) + ".",
    (ages ? "Together they cover " + ages : "Programs run") + (seasons.length ? ", with seasons in " + listJoin(seasons) : "") +
      ". Each listing links to the program's own website so you can check current dates, fees and registration."
  ];
  return { phrase, place, h1, title, description, intro, lead: n + " programs near " + place + ", side by side." };
}

// ---------- Cheer page FAQ (built only from the cheer listings) ----------
// Each fact is checked against data/listings.js; if a listing changes so a statement no longer holds,
// the build fails instead of publishing an outdated answer.
function cheerFaq(matches) {
  const byId = {};
  matches.forEach((m) => { byId[m.id] = m; });
  const text = (m) => [m.name, m.ageDisplay, m.seasonDisplay, m.description].join(" ");
  function expect(id, re) {
    const m = byId[id];
    if (!m || !re.test(text(m))) throw new Error("Cheer FAQ: listing " + id + " no longer matches " + re);
    return m;
  }
  function expectSeason(id, season) {
    const m = byId[id];
    if (!m || (m.seasons || []).indexOf(season) === -1) throw new Error("Cheer FAQ: listing " + id + " no longer lists season " + season);
    return m;
  }
  const n = matches.length;
  const countGroup = (g) => matches.filter((m) => (m.ageGroups || []).indexOf(g) !== -1).length;

  // Towns: area tags mapped to the site's area page names.
  const areaLabels = [
    ["West Knox", "West Knoxville"], ["Farragut", "Farragut"], ["North Knox", "North Knoxville"],
    ["East Knox", "East Knoxville"], ["City", "Knoxville City & South Knoxville"], ["Powell", "Powell"],
    ["Maryville", "Maryville"], ["Alcoa", "Alcoa"], ["Oak Ridge", "Oak Ridge"], ["Sevierville", "Sevierville"],
    ["Mascot", "Mascot"], ["Strawberry Plains", "Strawberry Plains"], ["Dandridge", "Dandridge"],
    ["Morristown", "Morristown"], ["Newport", "Newport"]
  ];
  const towns = areaLabels.filter((a) => matches.some((m) => (m.areas || []).indexOf(a[0]) !== -1)).map((a) => a[1]);

  // Ages
  expect("knoxville-twisters-cheer", /Ages 4–18/);
  expect("morristown-parks-rec-cheer", /Girls ages 5–13/);
  expect("dandridge-field-of-dreams", /Dandridge Broncos football & cheer ages 5–11/);
  expect("cocke-county-recreation", /football & cheer ages 5–11/);
  expect("bearden-mac-football-cheer", /Grades 6–8/);
  expect("g-force-cheer-athletics", /Tiny Tumblers/);
  const young = countGroup("3-5");
  const teen = countGroup("13-15");

  // All-star vs community
  const allStar = matches.filter((m) => /all[- ]star/i.test(m.name + " " + m.description + " " + m.ageDisplay));
  ["premier-athletics-knox-west", "knoxville-twisters-cheer", "diamonds-all-stars"].forEach((id) => {
    if (!allStar.some((m) => m.id === id)) throw new Error("Cheer FAQ: " + id + " is no longer an all-star listing");
  });
  allStar.forEach((m) => expectSeason(m.id, "Year-round"));
  const community = ["karns-youth-sports", "hardin-valley-youth-sports", "powell-youth-football-cheer",
    "seymour-youth-football-cheer", "carter-youth-football-cheer"].map((id) => expect(id, /cheer/i));

  // Classes
  expect("g-force-cheer-athletics", /cheer classes/);
  expect("knoxville-twisters-cheer", /tumbling classes/);
  expect("premier-athletics-knox-west", /free trial evaluation classes/);
  expect("newport-dance-cheer-academy", /cheerleading/);

  // Seasons
  ["powell-youth-football-cheer", "morristown-parks-rec-cheer", "dandridge-field-of-dreams"].forEach((id) => expectSeason(id, "Fall"));
  expect("powell-youth-football-cheer", /registration opens in March/);
  expect("carter-youth-football-cheer", /Football & cheer registration opens in March/);
  expect("morristown-parks-rec-cheer", /registration begins in summer/);

  return [
    {
      q: "Where can I find cheerleading classes near me in the Knoxville area?",
      a: "We list " + n + " kids cheer and tumbling programs across the Knoxville area. Together, their area tags cover " + listJoin(towns) +
        ". Use the \u201cView on map\u201d link on this page, or the Near me search on the homepage, to see which programs are closest to home."
    },
    {
      q: "What ages can join kids cheerleading in Knoxville?",
      a: "It depends on the program. " + young + " of the " + n + " listings are tagged for ages 3\u20135 and " + teen +
        " are tagged for ages 13\u201315. For example, Knoxville Twisters lists all-star cheer for ages 4\u201318, Morristown Parks & Rec cheer is for girls ages 5\u201313, " +
        "Dandridge Broncos and Cocke County football and cheer are for ages 5\u201311, Bearden MAC Football & Cheer is for grades 6\u20138, " +
        "and G Force Cheer & Athletics offers tumbling from Tiny Tumblers to advanced levels. Check each program's own site for current age cutoffs."
    },
    {
      q: "What is the difference between community cheer and all-star cheer?",
      a: "Community cheer usually goes with a youth football or basketball season. Examples include " + listJoin(community.map((m) => m.name.replace(/ \(.*\)$/, ""))) +
        ". All-star cheer is gym-based and competitive; " + allStar.length + " listings describe all-star programs (" + listJoin(allStar.map((m) => m.name)) +
        "), and all of them list year-round training."
    },
    {
      q: "Which programs offer cheer or tumbling classes?",
      a: "Gym and studio programs are the main place to find classes. G Force Cheer & Athletics in Sevierville offers cheer classes and tumbling from Tiny Tumblers to Level 5, " +
        "Knoxville Twisters Cheer & Tumbling offers tumbling classes, Premier Athletics offers gymnastics classes and free trial evaluation classes, " +
        "and Newport Dance & Cheer Academy teaches cheerleading for all ages."
    },
    {
      q: "When is cheer season, and when does registration open?",
      a: "Many community football cheer programs, such as Powell Youth Football & Cheer, Morristown Parks & Rec cheer and the Dandridge Broncos, run in the fall, " +
        "while all-star gyms list year-round training. Powell Youth Football & Cheer and the Carter Youth Football Association say football and cheer registration opens in March, " +
        "and Morristown Parks & Rec says cheer registration begins in summer. Dates change, so confirm with each program."
    }
  ];
}

// ---------- Hockey page FAQ (built only from the hockey listings) ----------
// Same safety rule as the cheer FAQ: every fact is checked against data/listings.js and the build fails
// if a statement no longer holds. No dates are included, so answers do not go stale between seasons.
function hockeyFaq(matches) {
  const byId = {};
  matches.forEach((m) => { byId[m.id] = m; });
  const text = (m) => [m.name, m.ageDisplay, m.seasonDisplay, m.location, m.description].join(" ");
  function expect(id, re) {
    const m = byId[id];
    if (!m || !re.test(text(m))) throw new Error("Hockey FAQ: listing " + id + " no longer matches " + re);
    return m;
  }
  expect("kaha-little-preds-learn-to-play", /Ages 4–9, new to hockey/);
  expect("kaha-little-preds-learn-to-play", /No experience needed/);
  expect("kaha-little-preds-learn-to-play", /full equipment package/);
  expect("cool-sports-hockey-learn-to-play", /Learn to Play 2\.0 for kids who can skate on their own/);
  expect("kaha-youth-hockey", /Ages 4–18/);
  expect("kaha-youth-hockey", /Recreational and competitive/);
  expect("cool-sports-learn-to-skate", /U\.S\. Figure Skating Learn to Skate/);
  expect("knoxville-figure-skating-club", /figure skating club/i);
  expect("camp-cool-kids", /Learn to Skate, stick & puck/);
  expect("kaha-spring-hockey-league", /8U Mite/);
  matches.forEach((m) => {
    if (!/Cool Sports/.test(m.location || "")) throw new Error("Hockey FAQ: " + m.id + " is no longer located at Cool Sports");
  });
  const other = matches.filter((m) => /field hockey|deck hockey|roller|inline|street hockey/i.test(text(m)));
  if (other.length) throw new Error("Hockey FAQ: a listing now mentions non-ice hockey; update the ice-only wording: " + other.map((m) => m.id).join(", "));
  const n = matches.length;
  return [
    {
      q: "Where can kids take ice hockey or skating classes near Knoxville?",
      a: "All " + n + " programs on this page are at Cool Sports, 110 S Watt Rd, Knoxville 37934, in the West Knoxville and Farragut area. " +
        "They include KAHA youth hockey, Little Preds Learn to Play, the KAHA Spring Hockey League, Cool Sports Learn to Play 2.0, Cool Sports Learn to Skate, the Knoxville Figure Skating Club and Camp Cool Kids."
    },
    {
      q: "What age can my child start hockey, and do they need experience?",
      a: "Little Preds Learn to Play is for ages 4–9 who are new to hockey, and it says no experience is needed; a full equipment package, including a stick, is included. " +
        "Cool Sports Learn to Play 2.0 is for kids who can already skate on their own, and KAHA youth hockey runs from Learn to Play through Midget U18, ages 4–18."
    },
    {
      q: "Does this page list field hockey, deck hockey or roller hockey?",
      a: "No. The " + n + " programs here are ice hockey and ice skating. We do not currently list any field hockey, deck hockey or roller hockey programs in the Knoxville area. " +
        "If you run one, you can add it for free from the Add your program page."
    },
    {
      q: "Is there field hockey for kids in Knoxville?",
      a: "We did not find a community youth field hockey league or club in the Knoxville area. " +
        "Webb School of Knoxville is the one local school we found with a field hockey team, and it is a school team for Webb students. " +
        "For a similar team sport with a stick, kids can try the ice hockey programs on this page or youth lacrosse."
    },
    {
      q: "Where can my child learn to skate or try figure skating?",
      a: "Cool Sports runs the U.S. Figure Skating Learn to Skate program, which it describes as the starting point for both the figure skating and hockey pathways. " +
        "The Knoxville Figure Skating Club is the local figure skating club, and Camp Cool Kids includes Learn to Skate, stick & puck and public skate sessions in summer."
    }
  ];
}


// ---------- Flag football page FAQ (built only from the flag football listings) ----------
// Same safety rule as the cheer FAQ: every fact is checked against data/listings.js and the build fails
// if a statement no longer holds.
function flagFaq(matches) {
  const byId = {};
  matches.forEach((m) => { byId[m.id] = m; });
  const text = (m) => [m.name, m.ageDisplay, m.seasonDisplay, m.location, m.description].join(" ");
  function expect(id, re) {
    const m = byId[id];
    if (!m || !re.test(text(m))) throw new Error("Flag football FAQ: listing " + id + " no longer matches " + re);
    return m;
  }
  function expectSeason(id, season) {
    const m = byId[id];
    if (!m || (m.seasons || []).indexOf(season) === -1) throw new Error("Flag football FAQ: listing " + id + " no longer lists season " + season);
    return m;
  }
  const n = matches.length;

  expect("kys-flag-football", /Grades K–5 \(boys & girls\)/);
  expect("kys-flag-football", /K–1st, 2nd–3rd and 4th–5th grade divisions/);
  expect("kys-flag-football", /Sign up as a team or an individual/);
  expectSeason("kys-flag-football", "Fall");
  expect("girlpower-flag-knoxville", /Girls, grades K–8/);
  expect("girlpower-flag-knoxville", /register by Feb 28/);
  expect("girlpower-flag-knoxville", /season starts Mar 21/);
  expect("girlpower-flag-knoxville", /divisions for K–1, 2–3, 4–5 and middle school/);
  expectSeason("girlpower-flag-knoxville", "Spring");
  expect("blount-parks-rec-youth-football", /coed flag football league for boys and girls ages 6–12/);
  expect("morristown-flag-football", /Boys & girls ages 5–14/);
  expect("morristown-flag-football", /registration in summer/);
  expect("upward-sports-knoxville", /hosted by local churches and open to the public/);
  expect("hardin-valley-youth-sports", /Tackle or flag football for elementary ages/);
  expect("emerald-youth-foundation", /PreK–teens/);
  expect("emerald-youth-foundation", /flag football/);
  expect("powell-youth-football-cheer", /tackle football/);
  expect("powell-youth-football-cheer", /registration opens in March/);
  expect("farragut-youth-football", /Tackle football/);

  return [
    {
      q: "Where can I find flag football sign-ups near me in the Knoxville area?",
      a: "We list " + n + " youth football and flag football programs around Knoxville and nearby towns. Each listing links to the program's own website, where sign-ups are posted, " +
        "and our Signing up now page tracks registration that is open or opening soon. For spring, GirlPower Flag Football lists registration open through February 28 for its 2027 season, for girls in grades K–8."
    },
    {
      q: "What ages and divisions play youth flag football in Knoxville?",
      a: "It depends on the league. Knox Youth Sports flag football is for boys and girls in grades K–5, in K–1st, 2nd–3rd and 4th–5th grade divisions. " +
        "Blount County Parks & Rec runs a coed flag league for boys and girls ages 6–12, Morristown Parks & Rec co-ed flag football is for boys and girls ages 5–14, " +
        "and GirlPower Flag Football has girls' divisions for K–1, 2–3, 4–5 and middle school. Each listing shows the program's age range."
    },
    {
      q: "Can boys and girls both play flag football?",
      a: "Yes. Knox Youth Sports flag football is for boys and girls in grades K–5, and the Blount County and Morristown Parks & Rec flag leagues are co-ed for boys and girls. " +
        "GirlPower Flag Football in West Knoxville is a girls-only league for grades K–8."
    },
    {
      q: "Is there spring flag football in Knoxville, or is it only in the fall?",
      a: "Most local football and flag seasons run in the fall. Knox Youth Sports flag football is a fall league, and Morristown Parks & Rec co-ed flag football runs in late summer and early fall, with registration in summer. " +
        "GirlPower Flag Football runs a spring season for girls in grades K–8; its 2027 season starts March 21, 2027. Our Spring 2027 Flag Football guide has more on spring sign-ups."
    },
    {
      q: "How do I choose a local flag football league for my child?",
      a: "Start with your child's age or grade and the season, then look at location. Options include Knox Youth Sports flag football at John Tarleton Park and Rocky Hill Park, where kids can sign up as a team or an individual, " +
        "parks and recreation leagues in Blount County and Morristown, Upward Sports leagues hosted by local churches and open to the public, and community clubs such as Hardin Valley Youth Sports, which offers tackle or flag football for elementary ages. " +
        "Use the \"View on map\" link on this page to see which programs are closest to home."
    },
    {
      q: "What is the difference between flag football and tackle football leagues?",
      a: "Flag football is a low-contact game where defenders pull a flag instead of tackling. Tackle football is offered by community youth football and cheer clubs such as Powell Youth Football & Cheer, which says registration opens in March, " +
        "and Farragut Youth Football. Some listings, such as Blount County Parks & Rec, offer both flag and tackle football."
    }
  ];
}

// ---------- Golf page FAQ (built only from the golf listings) ----------
// Same safety rule as the cheer FAQ: every fact is checked against data/listings.js and the build fails
// if a statement no longer holds.
function golfFaq(matches) {
  const byId = {};
  matches.forEach((m) => { byId[m.id] = m; });
  const text = (m) => [m.name, m.ageDisplay, m.seasonDisplay, m.location, m.description].join(" ");
  function expect(id, re) {
    const m = byId[id];
    if (!m || !re.test(text(m))) throw new Error("Golf FAQ: listing " + id + " no longer matches " + re);
    return m;
  }
  const n = matches.length;

  expect("fairways-and-greens-junior-lessons", /Junior lessons ages 6–17/);
  expect("fairways-and-greens-junior-lessons", /PGA\/LPGA instructors/);
  expect("fairways-and-greens-junior-lessons", /Year-round lessons/);
  expect("fairways-and-greens-junior-lessons", /626 Simmons Rd/);
  expect("first-tee-greater-knoxville", /life-skills program/);
  expect("tgf-knoxville-junior-leagues-camps", /Sub-48 League: grades 6–8/);
  expect("tgf-knoxville-junior-leagues-camps", /spring Sub-48 development league for grades 6–8 beginners/);
  expect("tgf-knoxville-junior-leagues-camps", /Fall Ball.*grades 2–8/);
  expect("tgf-knoxville-junior-leagues-camps", /June–July junior summer camps/);
  expect("tgf-knoxville-kids-play-free", /Juniors under 18 \(Youth on Course members\)/);
  expect("tgf-knoxville-kids-play-free", /free Youth on Course membership/);
  expect("tgf-knoxville-kids-play-free", /Whittle Springs for \$3/);
  expect("sneds-tour-junior-golf", /junior golf tour/i);
  expect("emerald-youth-foundation", /PreK–teens/);

  return [
    {
      q: "Where can my child take golf lessons for kids or teens near Knoxville?",
      a: "Fairways and Greens Golf Center, 626 Simmons Rd in West Knoxville, offers junior lessons for ages 6–17 with PGA/LPGA instructors, year-round, at a driving range with Trackman bays, putting greens and a short course on site. " +
        "First Tee – Greater Knoxville is a youth golf and life-skills program held at Knoxville-area golf courses. This page lists " + n + " junior golf programs in all."
    },
    {
      q: "Are there golf lessons for teens and juniors?",
      a: "Yes. Fairways and Greens junior lessons cover ages 6–17, which includes teenagers. Teens can also play in Tennessee Golf Foundation junior programs, such as the spring Sub-48 league for grades 6–8, " +
        "and compete on the Sneds Tour, Tennessee's junior golf tour."
    },
    {
      q: "What junior golf programs are there for beginners?",
      a: "The Tennessee Golf Foundation's 8-week spring Sub-48 development league is for grades 6–8 beginners. First Tee – Greater Knoxville teaches youth golf along with life skills such as goal-setting, " +
        "and its schedule lists levels. Emerald Youth Foundation offers year-round golf leagues, teams and clinics for PreK through teens in inner-city Knoxville neighborhoods."
    },
    {
      q: "Are there youth golf leagues, camps or tournaments in Knoxville?",
      a: "Yes. The Tennessee Golf Foundation runs the fall \"Fall Ball\" team-scramble league for grades 2–8 and June–July junior summer camps at Concord Park Par 3 and The Barn Short Course at Beverly Park. " +
        "The Sneds Tour, a Tennessee Golf Foundation program, gives young golfers competitive tournament experience at courses across Tennessee, including the Knoxville region."
    },
    {
      q: "Can kids play golf for free or at a discount in Knoxville?",
      a: "The Tennessee Golf Foundation's Kids Play Free initiative offers free or discounted rounds for juniors under 18 who are Youth on Course members, year-round. " +
        "Participating courses include The Barn Short Course at Beverly Park, Concord Park Par 3, Williams Creek Par 3 and The Wee Course at Williams Creek, plus Knoxville Municipal and Whittle Springs for $3. " +
        "Tennessee junior golfers can get a free Youth on Course membership to use the published rates."
    }
  ];
}


// ---------- Martial arts, basketball and preschool FAQs ----------
// Same safety rule as the cheer FAQ: every fact is checked against data/listings.js and the build fails
// if a statement no longer holds.
function martialArtsFaq(matches) {
  const byId = {};
  matches.forEach((m) => { byId[m.id] = m; });
  const text = (m) => [m.name, m.ageDisplay, m.seasonDisplay, m.location, m.description].join(" ");
  function expect(id, re) {
    const m = byId[id];
    if (!m || !re.test(text(m))) throw new Error("Martial arts FAQ: listing " + id + " no longer matches " + re);
    return m;
  }
  const n = matches.length;
  expect("martial-arts-america-knoxville", /Ages 4–14/);
  expect("martial-arts-america-knoxville", /Taekwondo and karate/);
  expect("martial-arts-america-knoxville", /Pre K \(4–6\)/);
  expect("stephen-strouss-taekwondo", /Preschool \(ages 4–6\)/);
  expect("knoxville-martial-arts-academy-chapman", /Little Dragons ages 3–5/);
  expect("resolute-martial-arts-oak-ridge", /Kids BJJ ages 3–13/);
  expect("lepri-bjj-kids", /Brazilian jiu-jitsu/);
  expect("lepri-bjj-kids", /BJJ Play for younger children/);
  expect("p3-sportsplex-martial-arts", /free first class/);
  expect("wheeler-academy-powell", /trial program/);
  expect("maryville-isshin-ryu-karate", /Youth class ages 7–12/);
  expect("maryville-isshin-ryu-karate", /new students accepted anytime/);
  expect("red-dragon-martial-arts-morristown", /Kids martial arts ages 3–14/);
  expect("summit-ata-morristown", /ATA Tigers ages 4–6/);
  return [
    {
      q: "Where can kids take martial arts classes near Knoxville?",
      a: "We list " + n + " kids martial arts programs around Knoxville and nearby towns, including West Knoxville, Farragut, Oak Ridge, Powell, Maryville, Alcoa, Clinton, Morristown and Newport. Each listing links to the program's own website for class times and sign-up details."
    },
    {
      q: "What age can kids start martial arts in Knoxville?",
      a: "Several schools list preschool classes. Knoxville Martial Arts Academy has Little Dragons for ages 3–5, Resolute Martial Arts in Oak Ridge lists kids Brazilian jiu-jitsu ages 3–13, Red Dragon Martial Arts in Morristown lists kids martial arts ages 3–14, Martial Arts America has Pre K classes for ages 4–6, and Stephen Strouss Taekwondo offers preschool martial arts for ages 4–6. Maryville Isshin-Ryu Karate lists a youth class for ages 7–12."
    },
    {
      q: "Are there taekwondo, karate or Brazilian jiu-jitsu classes for kids?",
      a: "Yes. Martial Arts America teaches taekwondo and karate for ages 4–14. Lucas Lepri Brazilian Jiu-Jitsu has a structured kids program and BJJ Play for younger children. Other listings include karate, taekwondo, judo and kickboxing, and each program page shows what that school offers."
    },
    {
      q: "Are there preschool martial arts classes?",
      a: "Yes. Options include Little Dragons for ages 3–5 at Knoxville Martial Arts Academy, preschool martial arts for ages 4–6 at Stephen Strouss Taekwondo, Pre K classes for ages 4–6 at Martial Arts America, and ATA Tigers for ages 4–6 at Summit ATA Martial Arts in Morristown."
    },
    {
      q: "Can my child try a martial arts class before signing up?",
      a: "Some schools say so on their listings. P3 Sportsplex lists taekwondo and jiu-jitsu classes with a free first class, and The Wheeler Academy in Powell offers a trial program that includes an intro lesson and a free uniform belt. Ask the school what a trial includes before you go."
    },
    {
      q: "Do kids martial arts classes run year-round?",
      a: "Most programs on this page list year-round classes, so families can often start in any month. Maryville Isshin-Ryu Karate says new students are accepted anytime. Confirm the current schedule on the school's website."
    }
  ];
}

function basketballFaq(matches) {
  const byId = {};
  matches.forEach((m) => { byId[m.id] = m; });
  const text = (m) => [m.name, m.ageDisplay, m.seasonDisplay, m.location, m.description].join(" ");
  function expect(id, re) {
    const m = byId[id];
    if (!m || !re.test(text(m))) throw new Error("Basketball FAQ: listing " + id + " no longer matches " + re);
    return m;
  }
  const n = matches.length;
  expect("kys-basketball", /Co-ed Pre-K 3-on-3/);
  expect("kys-basketball", /boys and girls/);
  expect("fountain-city-recreation-commission", /Basketball ages 3–18/);
  expect("grainger-county-parks-rec", /Youth basketball ages 4–14/);
  expect("cbfo-sports", /Ages 4–19/);
  expect("city-youth-basketball", /Ages 5–14 \(boys & girls\)/);
  expect("city-youth-basketball", /Winter \(Nov–Feb/);
  expect("blount-parks-rec-youth-basketball", /Basketball for Fun for 5-year-olds/);
  expect("blount-parks-rec-youth-basketball", /registration in fall/);
  expect("emerald-youth-basketball", /recreational and AAU/);
  expect("emerald-youth-basketball", /AAU March–May/);
  expect("upward-sports-knoxville", /hosted by local churches and open to the public/);
  expect("gibbs-youth-sports", /Basketball: Kindergarten–8th grade/);
  expect("cocke-county-recreation", /instructional Pre-K–K/);
  return [
    {
      q: "Where can I find youth basketball leagues near Knoxville?",
      a: "We list " + n + " youth basketball programs around Knoxville and nearby towns, including city and county leagues, community sports clubs, church-hosted leagues and recreational and AAU programs. Each listing links to the program's own website, and our Signing up now page tracks registration that is open or opening soon."
    },
    {
      q: "Is there basketball for 4-year-olds or preschoolers?",
      a: "Yes, several listings include preschool ages. Knox Youth Sports basketball offers a co-ed Pre-K 3-on-3 league. Fountain City Recreation Commission lists basketball ages 3–18, Grainger County Parks & Recreation lists youth basketball ages 4–14, and CBFO lists ages 4–19. Cocke County Recreation lists grade-based basketball, including instructional Pre-K–K. City of Knoxville youth basketball leagues start at age 5."
    },
    {
      q: "When is youth basketball season around Knoxville?",
      a: "Most local youth basketball runs in winter. City of Knoxville youth basketball leagues run November through February, with a city tournament in February. Gibbs Youth Sports lists basketball from early December to mid-February. Blount County Parks & Rec winter basketball registration is in the fall. Emerald Force Basketball lists AAU for March through May."
    },
    {
      q: "Are there basketball leagues for boys and girls?",
      a: "Yes. Knox Youth Sports basketball has boys and girls leagues from Pre-K through 12U, and City of Knoxville youth basketball leagues are for boys and girls ages 5–14. Blount County Parks & Rec runs winter basketball leagues for boys and girls, with a low-key Basketball for Fun program for 5-year-olds."
    },
    {
      q: "Are there church basketball leagues for kids?",
      a: "Yes. Upward Sports leagues are hosted by local churches and open to the public. Use the Upward finder to see basketball and other sports near you. Knox Youth Sports basketball also plays in school and church gyms around West Knoxville and Bearden."
    },
    {
      q: "Is there AAU basketball for kids in Knoxville?",
      a: "Emerald Force Basketball lists recreational and AAU basketball for boys and girls, with AAU from March through May, plus recreational leagues, clinics and summer camps. Check the program page and the official site for current team details."
    }
  ];
}

function preschoolFaq(matches) {
  const byId = {};
  matches.forEach((m) => { byId[m.id] = m; });
  const text = (m) => [m.name, m.ageDisplay, m.seasonDisplay, m.location, m.description].join(" ");
  function expect(id, re) {
    const m = byId[id];
    if (!m || !re.test(text(m))) throw new Error("Preschool FAQ: listing " + id + " no longer matches " + re);
    return m;
  }
  const n = matches.length;
  expect("grainger-county-parks-rec", /Youth basketball ages 4–14/);
  expect("cbfo-sports", /Ages 4–19/);
  expect("fountain-city-recreation-commission", /Basketball ages 3–18/);
  expect("kys-basketball", /Co-ed Pre-K 3-on-3/);
  expect("dancers-studio", /Ages 3 to adult/);
  expect("dancers-studio", /ballet/);
  expect("studio-arts-for-dancers", /Children's program ages 3–7/);
  expect("studio-arts-for-dancers", /Ballet-centered/);
  expect("soccer-shots-knoxville", /Ages 18 months–8 years/);
  expect("soccer-shots-knoxville", /toddlers/);
  expect("one-knox-monsters-pre-club", /Monsters 2–8/);
  expect("one-knox-sevier", /Monsters ages 2–5/);
  expect("heidis-gymnastics", /18 months–12 years/);
  expect("kys-baseball-softball", /Ages 3–12 \(Tee Ball to 12U\)/);
  return [
    {
      q: "What sports can kids ages 3–5 play in Knoxville?",
      a: "This page lists " + n + " programs that include ages 3–5, including soccer, tee ball, basketball, gymnastics, dance, swim lessons and martial arts. Each listing shows the program's age range, season and a link to its own website."
    },
    {
      q: "Is there basketball for 4-year-olds near Knoxville?",
      a: "Yes. Grainger County Parks & Recreation lists youth basketball ages 4–14, CBFO lists ages 4–19, and Fountain City Recreation Commission lists basketball ages 3–18. Knox Youth Sports basketball offers a co-ed Pre-K 3-on-3 league. Confirm the current division and season with the program."
    },
    {
      q: "Where can a 3-year-old take ballet in Knoxville?",
      a: "Dancers Studio offers ballet, modern, jazz, tap, pointe and creative movement for ages 3 to adult, including preschoolers. Studio Arts for Dancers is a ballet-centered school with a children's program for ages 3–7. Other dance studios on this page list preschool classes; check each studio for the class that fits a 3-year-old."
    },
    {
      q: "Is there toddler soccer in Knoxville?",
      a: "Yes. Soccer Shots Knoxville offers character-building soccer classes for ages 18 months to 8 years, including toddlers and preschoolers. One Knox SC Monsters is recreational intro-to-soccer for ages 2–8, and One Knox Sevier lists Monsters classes for ages 2–5."
    },
    {
      q: "Are there gymnastics or tee ball programs for preschoolers?",
      a: "Yes. Heidi's Gymnastics lists classes from 18 months to 12 years, from toddler parent-and-child through elementary. Knox Youth Sports baseball and softball lists ages 3–12, from tee ball to 12U."
    },
    {
      q: "How do I find spring sign-ups for a preschooler?",
      a: "Use the age filter on the full directory, check each program's website, and see our Signing up now page and Spring 2027 registration deadlines guide for dates we have verified on official program sites."
    }
  ];
}

// ---------- Program icons, official badge and claim links ----------
// Icon audit record: data/icons.js (status "icon" = self-hosted /img/icons/<id>.png, else initials badge).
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
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(f, "utf8"), sandbox);
  return sandbox.window.KNOX_ICONS || {};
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
// Decorative icon (alt=""), same markup icons-ui.js builds for script-rendered cards.
function iconHtml(item, size) {
  const act = (item.activities || [])[0] || "Other";
  const logo = item.claimed === true ? safeLocalImage(item.logo) : null;
  const rec = ICONS[item.id];
  const src = logo || (rec && rec.status === "icon" ? safeLocalImage(rec.icon) : null);
  const style = "--icon-size:" + size + "px";
  if (src) return '<span class="prog-icon' + (logo ? " is-logo" : "") + '" aria-hidden="true" style="' + style + '"><img src="' + esc(src) + '" alt="" width="' + size + '" height="' + size + '" loading="lazy" decoding="async"></span>';
  return '<span class="prog-icon is-badge" aria-hidden="true" style="' + style + ";--icon-bg:" + (ICON_COLORS[act] || ICON_COLORS.Other) + '"><span class="prog-initials">' + esc(iconInitials(item.name)) + '</span><span class="prog-emoji">' + (ICON_EMOJI[act] || ICON_EMOJI.Other) + "</span></span>";
}
function officialBadgeHtml(item) {
  return item.claimed === true ? '<span class="badge badge-official"><span>\u2713 </span>Official listing</span>' : "";
}
function claimMailto(item) {
  const subject = "Claim listing: " + item.name + " (" + item.id + ")";
  const body = ["Hi Knox Kids Sports & Clubs,", "", "I'd like to claim or update this listing:", item.name, SITE + "/programs/" + item.id + "/", "",
    "My name:", "My role with the program:", "My official email (on the program's own domain, if it has one):", "",
    "Updates to the listing (ages, seasons, location, registration dates, contact):", "",
    "Logo: if you'd like your logo shown, attach a logo file you have permission to share.", "",
    "I understand you check each claim before marking a listing as official.", "", "Thanks!"].join("\n");
  return "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}
const ICON_SCRIPTS_STATIC = '  <script src="/data/listings.js" defer></' + 'script>\n  <script src="/data/icons.js" defer></' + 'script>\n  <script src="/icons-ui.js" defer></' + 'script>\n';
const ICON_NOTE = 'Program names and icons belong to their owners. Programs can <a href="mailto:' + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Claim or update a listing - " + SITE_NAME) + '">claim or update a listing</a>.';

// ---------- HTML builders ----------
const PHONE_RE = /(\(?\b\d{3}\)?[-.\s]\d{3}[-.]\d{4}\b)/g;
// Contact text with phone numbers turned into tap-to-call links (text is escaped first).
function contactHtml(text) {
  return esc(text).replace(PHONE_RE, (m) => '<a href="tel:+1' + m.replace(/\D/g, "") + '">' + m + "</a>");
}

// Display name for an activity tag (e.g. "Flag Football" is shown as "Football / Flag Football").
const SPONSORS_FOR_LABELS = loadSponsors();
function activityLabel(a) {
  // Only the football tag gets a new display name here; other card tags keep their stored names.
  if ((a === "Flag Football" || a === "Gymnastics") && SPONSORS_FOR_LABELS && typeof SPONSORS_FOR_LABELS.activityLabel === "function") return SPONSORS_FOR_LABELS.activityLabel(a);
  return a;
}

function renderCard(item) {
  const badges = [];
  if (item.featured) badges.push('<span class="badge badge-featured">Featured</span>');
  (item.activities || []).forEach((a) => badges.push('<span class="badge badge-activity">' + esc(activityLabel(a)) + "</span>"));

  const href = safeUrl(item.website);
  const details = '<a class="detail-link" href="/programs/' + esc(item.id) + '/">Program details<span class="visually-hidden">: ' + esc(item.name) + '</span></a>';
  const action = href
    ? '\n          <div class="card-actions"><a class="link" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
      esc("Visit official site: " + item.name + " (opens in a new tab)") + '">Visit official site <span aria-hidden="true">&#8599;</span></a>' + details + '</div>'
    : '\n          <div class="card-actions">' + details + '</div>';
  const where = (item.areas || []).join(", ");

  return [
    "        <li>",
    '          <article class="card' + (item.featured ? " is-featured" : "") + '">',
    '          <div class="card-top"><div class="badges">' + officialBadgeHtml(item) + badges.join("") + "</div>" +
      '<button type="button" class="fav-btn" data-fav-id="' + esc(item.id) + '" data-fav-name="' + esc(item.name) + '" aria-pressed="false" aria-label="' +
      esc("Save " + item.name + " to My Programs") + '"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.9l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17l-5.6 3.1 1.2-6.3L3 9.5l6.3-.8z"/></svg><span class="fav-text">Save</span></button></div>',
    '          <div class="card-title-row">' + iconHtml(item, 40) + '<h3><a class="card-name" href="/programs/' + esc(item.id) + '/" data-qv="' + esc(item.id) + '" data-site="' + esc(href || "") + '">' + esc(item.name) + "</a></h3></div>",
    '          <dl class="card-facts">',
    "            <dt>Ages</dt><dd>" + esc(item.ageDisplay) + "</dd>",
    where ? "            <dt>Town</dt><dd>" + esc(where) + "</dd>" : "",
    "            <dt>Season</dt><dd>" + esc(item.seasonDisplay) + "</dd>",
    "          </dl>",
    '          <p class="desc">' + esc(item.description) + "</p>",
    (item.location || item.contact) ? [
      '          <details class="card-more">',
      "            <summary>Location &amp; contact</summary>",
      '            <dl class="details">',
      item.location ? "              <dt>Where</dt><dd>" + esc(item.location) + "</dd>" : "",
      item.contact ? "              <dt>Contact</dt><dd>" + contactHtml(item.contact) + "</dd>" : "",
      "            </dl>",
      "          </details>"
    ].filter(Boolean).join("\n") : "",
    action.replace(/^\n/, ""),
    "          </article>",
    "        </li>"
  ].filter((l) => l !== "").join("\n");
}

// Banners on the area and activity landing pages (data/sponsors.js):
//   - 19 area pages: active paid local sponsor, otherwise the fallback Youth Sports Gear banner,
//     with a "Sponsor [Area]" mailto.
//   - 15 activity pages: active paid sport sponsor, otherwise the sport-specific Dick's / Academy / Amazon
//     gear banner, with a "Sponsor [Activity]" mailto ("Sport Banner Sponsorship - [Activity]").
function renderPaidBanner(paid, kind, name) {
  const href = safeUrl(paid.url);
  let logo = "";
  if (paid.logoUrl) {
    const abs = safeUrl(paid.logoUrl);
    const rel = !abs && /^[A-Za-z0-9._\/-]+$/.test(paid.logoUrl) && paid.logoUrl.indexOf("//") !== 0 ? "/" + paid.logoUrl.replace(/^\/+/, "") : null;
    const src = abs || rel;
    if (src) logo = '\n        <img class="area-banner-logo" src="' + esc(src) + '" alt="' + esc(paid.businessName + " logo") + '" loading="lazy">';
  }
  const ctaLabel = paid.ctaLabel || "Learn More";
  const cta = href
    ? '\n      <a class="btn area-banner-cta" href="' + esc(href) + '" target="_blank" rel="sponsored noopener noreferrer" aria-label="' +
      esc(ctaLabel + ": " + paid.businessName + " (opens in a new tab)") + '">' + esc(ctaLabel) + "</a>"
    : "";
  const isSport = kind === "sport";
  return [
    '    <aside class="area-banner is-paid" aria-label="' + esc((isSport ? "Sport sponsor for " : "Local sponsor for ") + name) + '">',
    '      <div class="area-banner-body">' + logo,
    '        <div class="area-banner-text">',
    '          <span class="area-banner-label area-banner-label-paid">' + (isSport ? "Sport Sponsor" : "Local Sponsor") + "</span>",
    '          <p class="area-banner-title">' + esc(paid.businessName) + "</p>",
    paid.headline ? '          <p class="area-banner-headline">' + esc(paid.headline) + "</p>" : "",
    "        </div>",
    "      </div>" + cta,
    "    </aside>",
    ""
  ].filter((l) => l !== "").join("\n");
}

// opts: { title, ariaLabel, sponsorLabel, mailtoSubject }
function renderGearBanner(sponsors, gear, opts) {
  const prepared = typeof sponsors.prepareGear === "function" ? sponsors.prepareGear(gear) : null;
  if (!prepared) return "";
  const retailers = prepared.retailers.map((r) => {
    const href = safeUrl(r.url);
    if (!href) return "";
    return [
      "        <li>",
      '          <a class="retailer-link' + (r.featured ? " is-featured" : "") + '" href="' + esc(href) + '" target="_blank" rel="' + esc(r.rel) + '" aria-label="' +
        esc(r.name + (r.tagline ? " \u2013 " + r.tagline : "") + " (opens in a new tab)") + '">',
      '            <span class="retailer-name">' + esc(r.name) + "</span>",
      r.tagline ? '            <span class="retailer-tagline">' + esc(r.tagline) + "</span>" : "",
      "          </a>",
      "        </li>"
    ].filter((l) => l !== "").join("\n");
  }).filter(Boolean).join("\n");

  const sponsorHref = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(opts.mailtoSubject);
  return [
    '    <aside class="area-banner is-gear" aria-label="' + esc(opts.ariaLabel) + '">',
    '      <div class="area-banner-body">',
    '        <div class="area-banner-text">',
    '          <span class="area-banner-label">' + esc(prepared.label) + "</span>",
    '          <p class="area-banner-title">' + esc(opts.title) + "</p>",
    prepared.headline ? '          <p class="area-banner-headline">' + esc(prepared.headline) + "</p>" : "",
    "        </div>",
    "      </div>",
    '      <ul class="retailer-list' + (prepared.retailers.length === 4 ? " is-four" : "") + '">',
    retailers,
    "      </ul>",
    '      <div class="area-banner-foot">',
    prepared.disclosure ? '        <p class="area-banner-disclosure">' + esc(prepared.disclosure) + "</p>" : "",
    '        <a class="area-banner-sponsor" href="' + esc(sponsorHref) + '">' + esc(opts.sponsorLabel + " \u2192") + "</a>",
    "      </div>",
    "    </aside>",
    ""
  ].filter((l) => l !== "").join("\n");
}

function renderAreaBanner(page, sponsors) {
  if (!sponsors || page.group !== "area" || !page.filter || page.filter[0] !== "area") return "";
  const area = page.filter[1];
  const paid = typeof sponsors.getAreaSponsor === "function" ? sponsors.getAreaSponsor(area) : null;
  if (paid) return renderPaidBanner(paid, "area", area);
  const gear = sponsors.defaultGearBanner;
  if (!gear) return "";
  return renderGearBanner(sponsors, gear, {
    title: "Gear Up for " + area + " Sports",
    ariaLabel: "Youth sports gear for " + area,
    sponsorLabel: "Sponsor " + area,
    mailtoSubject: "Area Banner Sponsorship - " + area
  });
}

function renderActivityBanner(page, sponsors) {
  if (!sponsors || page.group !== "activity" || !page.filter || page.filter[0] !== "activity") return "";
  const activity = page.filter[1];
  return renderSportGear(sponsors, activity, "");
}

// Sport banner for an activity page (area = "") or a town + sport combo page.
// Priority: paid area sponsor (combo only) > paid sport sponsor > sport gear banner.
function renderSportGear(sponsors, activity, area) {
  if (!sponsors) return "";
  if (area) {
    const paidArea = typeof sponsors.getAreaSponsor === "function" ? sponsors.getAreaSponsor(area) : null;
    if (paidArea) return renderPaidBanner(paidArea, "area", area);
  }
  const label = typeof sponsors.activityLabel === "function" ? sponsors.activityLabel(activity) : activity;
  const paid = typeof sponsors.getSportSponsor === "function" ? sponsors.getSportSponsor(activity) : null;
  if (paid) return renderPaidBanner(paid, "sport", label);
  const gear = typeof sponsors.getGearBanner === "function" ? sponsors.getGearBanner(activity) : sponsors.defaultGearBanner;
  if (!gear) return "";
  return renderGearBanner(sponsors, gear, {
    title: typeof sponsors.sportBannerTitle === "function" ? sponsors.sportBannerTitle(activity, area) : "Gear Up for " + (area ? area + " " : "") + label,
    ariaLabel: "Youth sports gear for " + (area ? area + " " : "") + label,
    sponsorLabel: "Sponsor " + label,
    mailtoSubject: "Sport Banner Sponsorship - " + label
  });
}

// Program pages: compact "What your player needs" strip, placed right after the Registration section
// (the Register / Save action area). Uses the first 3 links of the sport's gear banner in data/sponsors.js
// (active earners only: SoccerGarage, Destira and specific Amazon item searches). Replaces the lower gear
// banner on program pages so each page has one small gear block, with the disclosure + "Sponsor [Sport]" link.
function renderPlayerNeeds(sponsors, activity) {
  if (!sponsors || typeof sponsors.getGearBanner !== "function" || typeof sponsors.prepareGear !== "function") return "";
  const prepared = sponsors.prepareGear(sponsors.getGearBanner(activity));
  if (!prepared) return "";
  const items = prepared.retailers.slice(0, 3).map((r) => {
    const href = safeUrl(r.url);
    if (!href) return "";
    const store = r.amazon ? "Amazon" : r.name;
    const rel = r.isAffiliate ? "sponsored nofollow noopener" : r.rel;
    return [
      "            <li>",
              '<a class="needs-link' + (r.featured ? " is-featured" : "") + '" href="' + esc(href) + '" target="_blank" rel="' + esc(rel) + '">',
              '<span class="needs-item">' + esc(r.name) + '</span> <span class="needs-store">' +
                (r.featured ? esc(r.tagline) : 'Check on ' + esc(store) + ' <span aria-hidden="true">&#8599;</span>') +
                '</span><span class="visually-hidden"> (opens in a new tab)</span>',
      "              </a>",
      "            </li>"
    ].join("\n");
  }).filter(Boolean);
  if (!items.length) return "";
  const used = prepared.retailers.slice(0, 3);
  const anyAff = used.some((r) => r.isAffiliate);
  const anyAmazon = used.some((r) => r.isAffiliate && r.amazon);
  let disclosure = "";
  if (anyAff) {
    disclosure = "Affiliate links: we may earn a commission from qualifying purchases at no extra cost to you.";
    if (anyAmazon) disclosure += " As an Amazon Associate I earn from qualifying purchases.";
  }
  const label = typeof sponsors.activityLabel === "function" ? sponsors.activityLabel(activity) : activity;
  const sponsorHref = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Sport Banner Sponsorship - " + label);
  return [
    '        <aside class="player-needs" aria-labelledby="needs-heading">',
    '          <p class="player-needs-title" id="needs-heading">What your player needs</p>',
    '          <ul class="player-needs-list">',
    items.join("\n"),
    "          </ul>",
    '          <div class="player-needs-foot">',
    disclosure ? '            <p class="area-banner-disclosure">' + esc(disclosure) + "</p>" : "",
    '            <a class="area-banner-sponsor" href="' + esc(sponsorHref) + '">' + esc("Sponsor " + label + " \u2192") + "</a>",
    "          </div>",
    "        </aside>"
  ].filter((l) => l !== "").join("\n");
}

function renderBanner(page, sponsors) {
  return page.group === "activity" ? renderActivityBanner(page, sponsors) : renderAreaBanner(page, sponsors);
}

function chipsFor(group, currentSlug) {
  return PAGES.filter((p) => p.group === group && p.slug !== currentSlug)
    .map((p) => '<li><a class="chip" href="/' + p.slug + '/">' + esc(p.chip) + "</a></li>")
    .join("\n          ");
}

function chipSection(id, heading, chips) {
  if (!chips) return "";
  return [
    '      <section class="browse-group" aria-labelledby="browse-' + id + '">',
    '        <h2 id="browse-' + id + '">' + esc(heading) + "</h2>",
    '        <ul class="chips">',
    "          " + chips,
    "        </ul>",
    "      </section>"
  ].join("\n");
}

function deepLink(filters) {
  return "/?" + filters.map((f) => f[0] + "=" + encodeURIComponent(f[1])).join("&");
}

// Shared <head> tags: title, description, canonical, Open Graph / Twitter share previews, icons, styles.
function headHtml(opts) {
  return [
    "<!DOCTYPE html>",
    '<html lang="en">',
    "<head>",
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    '  <meta name="referrer" content="strict-origin-when-cross-origin">',
    '  <meta http-equiv="Content-Security-Policy" content="object-src \'none\'; base-uri \'self\'; form-action \'self\'; upgrade-insecure-requests">',
    "  <title>" + esc(opts.title) + "</title>",
    '  <meta name="description" content="' + esc(opts.description) + '">',
    opts.robots ? '  <meta name="robots" content="' + esc(opts.robots) + '">' : "",
    '  <link rel="canonical" href="' + esc(opts.url) + '">',
    '  <link rel="describedby" type="text/plain" href="' + SITE + '/llms.txt">',
    '  <meta name="theme-color" content="#c2410c">',
    '  <link rel="icon" href="/favicon.ico" sizes="any">',
    '  <link rel="icon" href="/assets/logo.svg" type="image/svg+xml">',
    '  <link rel="apple-touch-icon" href="/apple-touch-icon.png">',
    '  <link rel="manifest" href="/site.webmanifest">',
    "",
    '  <meta property="og:type" content="website">',
    '  <meta property="og:site_name" content="' + esc(SITE_NAME) + '">',
    '  <meta property="og:locale" content="en_US">',
    '  <meta property="og:url" content="' + esc(opts.url) + '">',
    '  <meta property="og:title" content="' + esc(opts.ogTitle || opts.title) + '">',
    '  <meta property="og:description" content="' + esc(opts.description) + '">',
    '  <meta property="og:image" content="' + OG_IMAGE + '">',
    '  <meta property="og:image:width" content="1200">',
    '  <meta property="og:image:height" content="630">',
    '  <meta property="og:image:alt" content="Knox Kids Sports &amp; Clubs: kids sports, clubs and camps in Knoxville and East Tennessee">',
    '  <meta name="twitter:card" content="summary_large_image">',
    '  <meta name="twitter:title" content="' + esc(opts.ogTitle || opts.title) + '">',
    '  <meta name="twitter:description" content="' + esc(opts.description) + '">',
    '  <meta name="twitter:image" content="' + OG_IMAGE + '">',
    "",
    opts.jsonLd.map((obj) => '  <script type="application/ld+json">\n' + safeJson(obj) + "\n  </" + "script>").join("\n"),
    '  <link rel="stylesheet" href="/styles.css">',
    "</head>"
  ].join("\n");
}

function siteHeader() {
  return [
    '  <a class="skip-link" href="#results">Skip to listings</a>',
    '  <header class="site-header">',
    '    <div class="wrap site-bar">',
    '      <a class="brand" href="/" aria-label="Knox Kids Sports &amp; Clubs home"><img src="/assets/logo.svg" width="36" height="36" alt=""><span class="brand-name">Knox Kids <span>Sports &amp; Clubs</span></span></a>',
    '      <nav class="site-nav" aria-label="Site">',
    '        <button type="button" class="nav-link menu-btn" id="menu-btn" aria-expanded="false" aria-controls="site-menu" hidden><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 6.5h16M4 12h16M4 17.5h16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span class="menu-label">Menu</span></button>',
    '        <div class="site-menu" id="site-menu">',
    '          <a class="nav-link" href="/">All programs</a>',
    '          <a class="nav-link" href="/sign-ups/">Sign-ups open</a>',
    '          <a class="nav-link" href="/guides/">Guides</a>',
    '          <a class="nav-link" href="/for-coaches-and-programs/">Coaches</a>',
    '          <a class="nav-link" href="/add-your-program/">Add your program</a>',
    '          <a class="nav-link" href="https://weekend.knoxkidsports.com/">Weekend Quest</a>',
    '          <a class="nav-link" href="mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Advertising inquiry - ' + SITE_NAME) + '">Advertise</a>',
    '        </div>',
    '        <a class="nav-link nav-fav" href="/my-programs/" data-saved-nav><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.9l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17l-5.6 3.1 1.2-6.3L3 9.5l6.3-.8z"/></svg><span class="nav-label">My Programs</span><span class="fav-count" data-fav-count hidden></span></a>',
    "      </nav>",
    "    </div>",
    "  </header>"
  ].join("\n");
}

function breadcrumbHtml(crumbs) {
  return [
    '    <nav class="breadcrumb" aria-label="Breadcrumb">',
    "      <ol>",
    crumbs.map((c, i) => i === crumbs.length - 1
      ? '        <li aria-current="page">' + esc(c.name) + "</li>"
      : '        <li><a href="' + esc(c.path) + '">' + esc(c.name) + "</a></li>").join("\n"),
    "      </ol>",
    "    </nav>"
  ].join("\n");
}

function hubJsonLd(collection, crumbs, label) {
  const breadcrumb = Object.assign(breadcrumbJsonLd(crumbs, label), { "@id": collection.url + "#breadcrumb" });
  return [collection, breadcrumb];
}

function breadcrumbJsonLd(crumbs, label) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    name: label,
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE + c.path }))
  };
}

function collectionJsonLd(url, name, description, matches) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url + "#page",
    name: name,
    url: url,
    description: description,
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", "@id": SITE + "/#website", name: SITE_NAME, url: SITE + "/" },
    about: "Youth sports, clubs and activities in Knoxville and East Tennessee",
    publisher: { "@id": SITE + "/#organization" },
    breadcrumb: { "@id": url + "#breadcrumb" },
    mainEntity: {
      "@type": "ItemList",
      name: name,
      numberOfItems: matches.length,
      itemListElement: matches.map((m, idx) => {
        // Point to this directory's own detail page, which lists and links to the official program site.
        return { "@type": "ListItem", position: idx + 1, name: m.name, url: SITE + "/programs/" + m.id + "/" };
      })
    }
  };
}

function footerHtml() {
  return [
    '  <footer class="footer">',
    '    <div class="wrap footer-inner">',
    '      <div class="footer-brand"><img src="/assets/logo.svg" width="32" height="32" alt=""><div><strong>Knox Kids Sports &amp; Clubs</strong><p>A free, family-run directory of kids sports, clubs and activities around Knoxville and East Tennessee.</p></div></div>',
    "      <p>Verified from official program sites. " + REVIEW_NOTE + " Free for families &mdash; featured listings, private coach spots and gear links are always labeled.</p>",
    '      <p class="footer-links"><a href="/">All programs</a> <span aria-hidden="true">&middot;</span> <a href="/sign-ups/">Sign-ups open now</a> <span aria-hidden="true">&middot;</span> <a href="/guides/">Guides</a> <span aria-hidden="true">&middot;</span> <a href="/my-programs/">My Programs</a> <span aria-hidden="true">&middot;</span> <a href="/about/">About</a> <span aria-hidden="true">&middot;</span> <a href="/link-to-us/">Link to us</a> <span aria-hidden="true">&middot;</span> <a href="/add-your-program/">Add your program (free)</a> <span aria-hidden="true">&middot;</span> <a href="https://weekend.knoxkidsports.com/">Weekend Quest: family adventures &amp; points</a> <span aria-hidden="true">&middot;</span> <a href="mailto:' + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Advertising inquiry - " + SITE_NAME) + '">Advertise / feature</a> <span aria-hidden="true">&middot;</span> <a href="' + OFFER_PATH + '">Coaches &amp; programs: 3 months free</a></p>',
    '      <p class="footer-icons-note">' + 'Program names and icons belong to their owners. Programs can <a href="mailto:' + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Claim or update a listing - " + SITE_NAME) + '">claim or update a listing</a>.' + '</p>',
    '      <p>Questions or corrections? Email <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a> or <a href="' + REPO_URL + '" rel="noopener noreferrer" target="_blank">suggest it on GitHub<span class="visually-hidden"> (opens in a new tab)</span></a>.</p>',
    "    </div>",
    "  </footer>",
    '  <script src="/data/listings.js" defer></' + 'script>\n  <script src="/data/icons.js" defer></' + 'script>\n  <script src="/icons-ui.js" defer></' + 'script>\n  <script src="/saved.js" defer></' + "script>",
    '  <script src="/menu.js" defer></' + "script>",
    "  " + BEACON
  ].join("\n");
}

// Sister-site pointer to Knox Weekend Quest's ice skating guide: shown on /hockey/ and the Farragut hub /farragut/.
const SISTER_ICE_SKATING_GUIDE =
  '    <p class="sister-note"><span class="sister-note-label">Just want to try ice skating?</span> See our family guide to ' +
  '<a href="https://weekend.knoxkidsports.com/guides/ice-skating-in-knoxville-with-kids/">ice skating in Knoxville with kids</a>' +
  ', with public skate times at Cool Sports in Farragut.</p>';

// Link to our own Spring 2027 flag football guide, shown on /flag-football/ (the guide callout below the
// listings shows only "2027 Guide & Gear Checklist", so this names the guide in visible text).
const FLAG_SPRING_GUIDE =
  '    <p class="sister-note"><span class="sister-note-label">Spring flag football:</span> See our ' +
  '<a href="/guides/spring-flag-football-knoxville-2027/">Spring 2027 flag football guide for Knoxville</a>' +
  ', with open and upcoming sign-ups, local programs and a starter gear checklist.</p>';

// Winter sports gets both sister-site guides.
const SISTER_WINTER_GUIDES =
  '    <p class="sister-note"><span class="sister-note-label">Winter break plans?</span> See our sister site\u2019s ' +
  '<a href="https://weekend.knoxkidsports.com/guides/winter-break-activities-for-kids-in-knoxville/">Winter break activities for kids in Knoxville</a> guide' +
  ', or find rinks in the <a href="https://weekend.knoxkidsports.com/guides/ice-skating-in-knoxville-with-kids/">ice skating in Knoxville with kids</a> guide.</p>';

function faqHtml(faq, heading) {
  const lines = [
    '    <section class="faq" aria-labelledby="faq-heading">',
    '      <h2 id="faq-heading">' + esc(heading || "Kids Cheerleading FAQ") + "</h2>"
  ];
  faq.forEach((f) => {
    lines.push("      <h3>" + esc(f.q) + "</h3>");
    lines.push("      <p>" + esc(f.a) + "</p>");
  });
  lines.push("    </section>");
  return lines.join("\n");
}

function faqJsonLd(faq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };
}


// ---------- Private Coaches + Featured Program free-trial offer (/for-coaches-and-programs/) ----------
const OFFER_PATH = "/for-coaches-and-programs/";
const COACH_SPORT_WORD = {
  "Soccer": "soccer", "Baseball/Softball": "baseball and softball", "Basketball": "basketball", "Flag Football": "flag football",
  "Lacrosse": "lacrosse", "Hockey": "hockey", "Martial Arts": "martial arts", "Swimming": "swimming", "Dance": "dance",
  "Gymnastics": "gymnastics", "Scouts": "youth", "Parks & Rec": "sports", "Golf": "golf", "Cheer": "cheer",
  "Outdoors": "outdoor skills", "Other": "activity"
};
function coachTownName(areaPage) {
  const a = areaPage.filter[1];
  if (a === "City") return "Knoxville";
  if (a === "East Knox") return "East Knoxville";
  if (a === "North Knox") return "North Knoxville";
  return areaPage.name;
}
function coachTileTowns(areas, areaPage) {
  if (areaPage) return coachTownName(areaPage);
  if (!areas || !areas.length) return "Knoxville area";
  const names = areas.slice(0, 2).map((a) => AREA_TOWN[a] || a).join(", ");
  return names + (areas.length > 2 ? " +" + (areas.length - 2) : "");
}

// Private Coaches section for a sport hub (areaPage null) or a town + sport combo page.
// One featured program tile above two coach tiles. Open spots are free-trial invitations,
// never placeholder programs or coaches.
function coachSectionHtml(activityPage, areaPage, matches) {
  const sport = activityPage.filter[1];
  const word = COACH_SPORT_WORD[sport] || activityPage.name.toLowerCase();
  const town = areaPage ? coachTownName(areaPage) : "Knoxville";
  const areaVal = areaPage ? areaPage.filter[1] : null;
  const mine = COACHES.filter((c) => c && c.sport === sport && (!areaVal || !(c.areas || []).length || (c.areas || []).indexOf(areaVal) !== -1)).slice(0, 2);
  const featured = (matches || []).find((p) => p && p.featured === true && activityPage.match(p) && (!areaPage || areaPage.match(p)));
  // Scouts and clubs pages are not a single sport, so use a neutral heading there.
  const heading = (sport === "Scouts" || sport === "Other" ? "Private coaches & instructors in " : "Private " + word + " coaches in ") + town;
  const dot = " \u00b7 ";

  let featuredHtml;
  if (featured) {
    const meta = [featured.ageDisplay, coachTileTowns(featured.areas, areaPage)].filter(Boolean).join(dot);
    featuredHtml = [
      '      <article class="coach-tile coach-tile-featured coach-tile-filled">',
      '        <div class="coach-tile-body">',
      '          <p class="coach-tile-tag coach-tag-paid">Featured</p>',
      "          <h3>" + esc(featured.name) + "</h3>",
      '          <p class="coach-tile-meta">' + esc(meta) + "</p>",
      featured.description ? '          <p class="coach-tile-text">' + esc(clip(featured.description, 140)) + "</p>" : "",
      "        </div>",
      '        <a class="btn btn-outline coach-tile-btn" href="/programs/' + esc(featured.id) + '/">View program<span class="visually-hidden">: ' + esc(featured.name) + "</span></a>",
      "      </article>"
    ].filter(Boolean).join("\n");
  } else {
    featuredHtml = [
      '      <article class="coach-tile coach-tile-featured coach-tile-open">',
      '        <div class="coach-tile-body">',
      "          <h3>Featured program spot open</h3>",
      '          <p class="coach-tile-text">Free 3 months, then $40/mo &middot; <span class="coach-tile-nowrap">No contract</span></p>',
      "        </div>",
      '        <a class="btn btn-outline coach-tile-btn" href="' + OFFER_PATH + '#featured">Claim spot<span class="visually-hidden">: featured program listing, free for 3 months</span></a>',
      "      </article>"
    ].join("\n");
  }

  const coachTiles = [0, 1].map((i) => {
    const c = mine[i];
    const out = ['        <li class="coach-tiles-item">'];
    if (c) {
      const site = safeUrl(c.website);
      let action = "";
      if (site) {
        action = '<a class="btn btn-outline coach-tile-btn" href="' + esc(site) + '" target="_blank" rel="noopener noreferrer sponsored">Visit website<span class="visually-hidden">: ' + esc(c.name) + " (opens in a new tab)</span></a>";
      } else if (c.phone && String(c.phone).replace(/[^0-9]/g, "")) {
        action = '<a class="btn btn-outline coach-tile-btn" href="tel:' + esc(String(c.phone).replace(/[^0-9+]/g, "")) + '">Call coach<span class="visually-hidden">: ' + esc(c.name) + "</span></a>";
      } else if (c.email && c.email.indexOf("@") > 0 && !/[\s<>?]/.test(c.email)) {
        action = '<a class="btn btn-outline coach-tile-btn" href="mailto:' + esc(c.email) + '">Email coach<span class="visually-hidden">: ' + esc(c.name) + "</span></a>";
      }
      out.push(
        '          <article class="coach-tile coach-tile-coach coach-tile-filled">',
        '            <div class="coach-tile-body">',
        '              <div class="coach-tile-person"><span class="coach-tile-initials" aria-hidden="true">' + esc(iconInitials(c.name)) + '</span><span class="coach-tile-tag">Private coach</span></div>',
        "              <h3>" + esc(c.name) + "</h3>",
        c.business ? '              <p class="coach-tile-meta">' + esc(c.business) + "</p>" : "",
        '              <p class="coach-tile-text">' + esc(c.sport + dot + coachTileTowns(c.areas, areaPage)) + "</p>",
        c.ages ? '              <p class="coach-tile-meta">' + esc(c.ages) + "</p>" : "",
        "            </div>",
        action ? "            " + action : ""
      );
    } else {
      out.push(
        '          <article class="coach-tile coach-tile-coach coach-tile-open">',
        '            <div class="coach-tile-body">',
        "              <h3>Coach spot open</h3>",
        '              <p class="coach-tile-meta">Free 3 months, <span class="coach-tile-nowrap">then $25/mo</span></p>',
        "            </div>",
        '            <a class="btn btn-outline coach-tile-btn" href="' + OFFER_PATH + '">Get listed<span class="visually-hidden"> free as a ' + esc(word) + " coach for 3 months</span></a>"
      );
    }
    out.push("          </article>", "        </li>");
    return out.filter(Boolean).join("\n");
  });

  return [
    '    <section class="coach-offer" id="private-coaches" aria-labelledby="coach-offer-heading">',
    '      <h2 id="coach-offer-heading">' + esc(heading) + "</h2>",
    featuredHtml,
    '      <ul class="coach-tiles">',
    coachTiles.join("\n"),
    "      </ul>",
    mine.length < 2 ? '      <p class="coach-offer-note">Open coach spots: no contract and no card needed.</p>' : "",
    "    </section>"
  ].filter(Boolean).join("\n");
}

// Short, honest field hockey note on /hockey/ (people search "field hockey classes near me").
const FIELD_HOCKEY_NOTE = [
  '    <section class="field-hockey-note" aria-labelledby="field-hockey-heading">',
  '      <h2 id="field-hockey-heading">Looking for field hockey?</h2>',
  "      <p>We did not find a community youth field hockey league or club in the Knoxville area. Webb School of Knoxville is the one local school we found with a field hockey team, and it is a school team for Webb students.</p>",
  '      <p>For a similar team sport with a stick, see the <a href="#results">ice hockey programs on this page</a> or <a href="/lacrosse/">youth lacrosse in Knoxville and Farragut</a>. Run a youth field hockey program? <a href="/add-your-program/">Add it for free</a>.</p>',
  "    </section>"
].join("\n");

// Internal links to the Spring 2027 Registration Deadlines guide and Sign-ups, on sport hub pages.
const SPRING_DEADLINES_NOTE =
  '    <p class="spring-deadlines-note"><span class="spring-deadlines-label">Spring 2027 sign-ups:</span> See the ' +
  '<a href="/guides/spring-2027-registration-deadlines-knoxville/">Spring 2027 registration deadlines for Knoxville kids sports</a>' +
  ' or <a href="/sign-ups/">sign-ups open now</a>.</p>';


// Results-first layout for sport hub and town + sport pages (approved Dec 28, 2026):
// listings come right after the hero, the Private Coaches / Featured Program tiles sit inline after the
// 3rd listing, and one sport gear tile sits inline after the 8th listing (or after the last listing when
// there are fewer). The longer intro copy and FAQ move below the listings. Same content, new order.
function gridInsert(html, kind) {
  return '        <li class="grid-insert grid-insert-' + kind + '">\n' + html + '\n        </li>';
}

function inlineGearHtml(banner) {
  if (!banner) return "";
  return banner.replace('<aside class="area-banner', '<aside class="area-banner gear-inline').replace('<span class="area-banner-label">Gear &amp; Equipment</span>', '<span class="area-banner-label">Gear &middot; Affiliate</span>');
}

function resultsListHtml(matches, coachHtml, gearHtml) {
  const cards = matches.map(renderCard);
  const n = cards.length;
  const coachAt = Math.min(3, n);
  const gearAt = Math.min(8, n);
  const out = [];
  cards.forEach((card, i) => {
    const tagged = (coachHtml && n >= 4 && i === 3) ? card.replace("<li>", '<li class="grid-card-swap-4">') : card;
    out.push(tagged);
    const pos = i + 1;
    if (coachHtml && pos === coachAt) out.push(gridInsert(coachHtml, "coaches"));
    if (gearHtml && pos === gearAt) out.push(gridInsert(gearHtml, "gear"));
  });
  // No listings at all (should not happen: empty pages are not built): keep the tiles after the list.
  if (n === 0) {
    if (coachHtml) out.push(gridInsert(coachHtml, "coaches"));
    if (gearHtml) out.push(gridInsert(gearHtml, "gear"));
  }
  return out.join("\n");
}

function coachJumpHtml(activityPage) {
  const sport = activityPage.filter[1];
  const word = COACH_SPORT_WORD[sport] || activityPage.name.toLowerCase();
  const label = sport === "Scouts" || sport === "Other" ? "Find a private coach or instructor" : "Find a private " + word + " coach";
  return '    <p class="coach-jump"><a href="#private-coaches">' + esc(label) + ' <span aria-hidden="true">\u2193</span></a></p>';
}

function pageHtml(o) {
  const count = o.matches.length;
  const countText = count + (count === 1 ? " program" : " programs");
  const introHtml = [
    '    <section class="intro" aria-label="About these programs">',
    o.intro.map((p) => "      <p>" + p + "</p>").join("\n"),
    '      <p class="intro-actions"><a class="btn" href="' + esc(o.deepLink) + '">Filter by age &amp; season</a> <a class="btn btn-outline" href="' + esc(o.deepLink) + '&amp;view=map">View on map</a> <a class="btn btn-outline" href="/">See all programs</a></p>',
    "    </section>",
    ""
  ];
  const resultsOpen = [
    '    <section id="results" aria-labelledby="results-heading" tabindex="-1">',
    '      <h2 id="results-heading" class="results-heading">' + esc(countText) + "</h2>"
  ];
  let body;
  if (o.resultsFirst) {
    // Sport hub / town + sport page: listings first, tiles inline, intro + FAQ after the listings.
    const gearInline = o.keepBannerTop ? "" : inlineGearHtml(o.banner);
    const hubBar = [
      '    <div class="hub-bar">',
      '      <p class="hub-trust"><span class="trust-dot" aria-hidden="true"></span><strong>' + esc(countText) + '</strong> <span aria-hidden="true">&middot;</span> Verified from official sites</p>',
      '      <div class="hub-pills">',
      '        <a class="hub-pill" href="' + esc(o.deepLink) + '">Filter by age &amp; season</a>',
      '        <a class="hub-pill" href="' + esc(o.deepLink) + '&amp;view=map">Map view</a>',
      o.extraHubPill ? '        ' + o.extraHubPill : "",
      o.coachJump ? '        ' + o.coachJump.replace('<p class="coach-jump">', '').replace('</p>', '').replace('<a ', '<a class="hub-pill" ') : "",
      "      </div>",
      "    </div>"
    ].filter(Boolean).join("\n");
    body = [
      breadcrumbHtml(o.crumbs),
      "",
      hubBar,
      "",
      ...(o.keepBannerTop && o.banner ? [o.banner, ""] : []),
      '    <section id="results" aria-labelledby="results-heading" tabindex="-1">',
      '      <h2 id="results-heading" class="visually-hidden">' + esc(countText) + "</h2>",
      '      <ul class="grid">',
      resultsListHtml(o.matches, o.coachSection, gearInline),
      "      </ul>",
      "    </section>",
      "",
      ...(o.fieldHockey ? [o.fieldHockey, ""] : []),
      ...introHtml,
      ...(o.sisterGuide ? [o.sisterGuide, ""] : []),
      ...(o.faq && o.faq.length ? [faqHtml(o.faq, o.faqHeading), ""] : []),
      ...(o.springNote ? [o.springNote, ""] : [])
    ];
  } else {
    body = [
      breadcrumbHtml(o.crumbs),
      "",
      ...introHtml,
      ...(o.sisterGuide ? [o.sisterGuide, ""] : []),
      ...(o.banner ? [o.banner, ""] : []),
      ...resultsOpen,
      '      <ul class="grid">',
      o.matches.map(renderCard).join("\n"),
      "      </ul>",
      "    </section>",
      "",
      ...(o.fieldHockey ? [o.fieldHockey, ""] : []),
      ...(o.coachSection ? [o.coachSection, ""] : []),
      ...(o.faq && o.faq.length ? [faqHtml(o.faq, o.faqHeading), ""] : []),
      ...(o.springNote ? [o.springNote, ""] : [])
    ];
  }
  return [
    headHtml({ title: o.title, ogTitle: o.ogTitle, description: o.description, url: o.url, jsonLd: o.jsonLd }),
    "<body>",
    siteHeader(),
    '  <main id="main-content">',
    '  <section class="hero hero-page">',
    '    <div class="wrap">',
    ...(o.summary ? [] : ['      <p class="eyebrow">' + esc(o.eyebrow) + "</p>"]),
    "      <h1>" + esc(o.h1) + "</h1>",
    '      <p class="lead' + (o.summary ? " hub-summary" : "") + '">' + esc(o.lead) + "</p>",
    "    </div>",
    "  </section>",
    "",
    '  <div class="wrap">',
    ...body,
    '    <section class="browse" aria-label="More Knoxville kids sports and activities">',
    o.browse.filter(Boolean).join("\n"),
    "    </section>",
    "  </div>",
    "  </main>",
    "",
    footerHtml().replace('  <script src="/saved.js" defer>', '  <script src="/data/registrations.js" defer></' + 'script>\n  <script src="/signups.js" defer></' + 'script>\n  <script src="/calendar.js" defer></' + 'script>\n  <script src="/quickview.js" defer></' + 'script>\n  <script src="/saved.js" defer>'),
    "</body>",
    "</html>",
    ""
  ].join("\n");
}

function buildPage(page, listings, sponsors, combos) {
  const url = SITE + "/" + page.slug + "/";
  const matches = listings.filter(page.match);
  if (matches.length === 0) throw new Error("No listings for " + page.slug);
  const fill = (t) => String(t).replace(/\{count\}/g, String(matches.length));
  const description = fill(page.description);
  const faq = typeof page.faq === "function" ? page.faq(matches) : null;
  const crumbs = [{ name: "Home", path: "/" }, { name: page.name, path: "/" + page.slug + "/" }];

  // Town + sport combo links for this area or activity page.
  let comboSection = "";
  if (page.group === "area") {
    const mine = combos.filter((c) => c.area.slug === page.slug);
    comboSection = chipSection("combos", "Popular in " + page.name,
      mine.map((c) => '<li><a class="chip chip-strong" href="/' + c.slug + '/">' + esc(c.activity.chip) + ' <span class="chip-count">' + c.matches.length + "</span></a></li>").join("\n          "));
  } else if (page.group === "activity") {
    const mine = combos.filter((c) => c.activity.slug === page.slug);
    comboSection = chipSection("combos", page.name + " by Town",
      mine.map((c) => '<li><a class="chip chip-strong" href="/' + c.slug + '/">' + esc(c.area.chip) + ' <span class="chip-count">' + c.matches.length + "</span></a></li>").join("\n          "));
  }

  const browse = [comboSection].concat(GROUPS.map((g) => {
    const heading = g.key === page.group && g.key === "activity" ? "Browse Other Sports" : g.heading;
    return chipSection(g.key, heading, chipsFor(g.key, page.slug));
  }));

  return pageHtml({
    url: url,
    title: page.titleSuffix === false ? fill(page.title) : fill(page.title) + " | " + SITE_NAME,
    ogTitle: page.titleSuffix === false ? fill(page.title) : page.h1,
    description: description,
    jsonLd: hubJsonLd(collectionJsonLd(url, page.h1, description, matches), crumbs, page.name + " breadcrumb")
      .concat(faq ? [faqJsonLd(faq)] : []),
    eyebrow: page.group === "area" ? "Kids activities near you" : "Knoxville & East Tennessee",
    h1: page.h1,
    lead: hubSummary(matches, page) || fill(page.lead),
    summary: Boolean(hubSummary(matches, page)),
    faq: faq,
    faqHeading: page.faqHeading,
    crumbs: crumbs,
    intro: page.intro.map((p) => esc(fill(p))),
    sisterGuide: page.sisterGuide === true ? SISTER_WINTER_GUIDES : page.iceGuide === true ? SISTER_ICE_SKATING_GUIDE : page.flagGuide === true ? FLAG_SPRING_GUIDE : null,
    coachSection: page.group === "activity" ? coachSectionHtml(page, null, matches) : null,
    resultsFirst: page.group === "activity" || page.group === "area" || page.group === "season",
    // Spring already has three guide links; keep its shortcut bar to one row on desktop.
    extraHubPill: page.group === "season" && page.slug !== "preschool-sports" && page.slug !== "spring-sports" ? '<a class="hub-pill" href="/sign-ups/">Open sign-ups</a>' : "",
    keepBannerTop: Boolean(page.group === "area" && sponsors && typeof sponsors.getAreaSponsor === "function" && sponsors.getAreaSponsor(page.filter[1])),
    coachJump: page.group === "activity" ? coachJumpHtml(page) : null,
    fieldHockey: page.slug === "hockey" ? FIELD_HOCKEY_NOTE : null,
    springNote: page.group === "activity" || page.group === "season" ? SPRING_DEADLINES_NOTE : null,
    deepLink: deepLink([page.filter]),
    banner: renderBanner(page, sponsors),
    matches: matches,
    browse: browse
  });
}

function buildComboPage(combo, combos, sponsors) {
  const meta = Object.assign(comboMeta(combo), COMBO_SEO_OVERRIDES[combo.slug] || {});
  const url = SITE + "/" + combo.slug + "/";
  const A = combo.area;
  const B = combo.activity;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: A.name, path: "/" + A.slug + "/" },
    { name: B.name, path: "/" + combo.slug + "/" }
  ];
  const intro = meta.intro.map(esc);
  intro.push('See every program in <a href="/' + A.slug + '/">' + esc(A.name) + '</a>, or compare <a href="/' + B.slug + '/">' +
    esc(B.slug === "flag-football" ? B.name : B.name.toLowerCase()) + " across the Knoxville area</a>.");
  const sameArea = combos.filter((c) => c.area.slug === A.slug && c.slug !== combo.slug)
    .map((c) => '<li><a class="chip" href="/' + c.slug + '/">' + esc(c.activity.chip) + "</a></li>").join("\n          ");
  const sameAct = combos.filter((c) => c.activity.slug === B.slug && c.slug !== combo.slug)
    .map((c) => '<li><a class="chip" href="/' + c.slug + '/">' + esc(c.area.chip) + "</a></li>").join("\n          ");
  return pageHtml({
    url: url,
    title: meta.title + " | " + SITE_NAME,
    ogTitle: meta.h1,
    description: meta.description,
    jsonLd: hubJsonLd(collectionJsonLd(url, meta.h1, meta.description, combo.matches), crumbs, meta.h1 + " breadcrumb"),
    eyebrow: A.name + " \u00b7 " + B.name,
    h1: meta.h1,
    lead: hubSummary(combo.matches, B, A),
    summary: true,
    crumbs: crumbs,
    intro: intro,
    deepLink: deepLink([A.filter, B.filter]),
    banner: renderSportGear(sponsors, B.filter[1], A.filter[1]),
    matches: combo.matches,
    coachSection: coachSectionHtml(B, A, combo.matches),
    resultsFirst: true,
    coachJump: coachJumpHtml(B),
    browse: [
      chipSection("more-area", "More in " + A.name, sameArea),
      chipSection("more-activity", B.name + " in Other Towns", sameAct),
      chipSection("activity", "All Sports & Activities", chipsFor("activity", "")),
      chipSection("area", "All Areas", chipsFor("area", ""))
    ]
  });
}

// /my-programs/: the shell is static; my-programs.js fills it from this browser's saved list (localStorage).
// noindex and deliberately NOT in sitemap.xml.
function buildMyProgramsPage() {
  const url = SITE + "/my-programs/";
  const title = "My Programs | " + SITE_NAME;
  const description = "Your saved kids sports, clubs and activities in Knoxville, with registration dates and gear links. Saved on this device only.";
  return [
    headHtml({ title: title, description: description, url: url, jsonLd: [], robots: "noindex, follow" })
      .replace("</head>", '  <script src="/data/listings.js" defer></' + "script>\n  <script src=\"/data/registrations.js\" defer></" + "script>\n  <script src=\"/data/sponsors.js\" defer></" + "script>\n  <script src=\"/signups.js\" defer></" + "script>\n  <script src=\"/calendar.js\" defer></" + "script>\n  <script src=\"/my-programs.js\" defer></" + "script>\n</head>"),
    "<body>",
    siteHeader(),
    '  <main id="main-content">',
    '  <section class="hero hero-page">',
    '    <div class="wrap">',
    '      <p class="eyebrow">Knoxville &amp; East Tennessee</p>',
    "      <h1>My Programs</h1>",
    '      <p class="lead">The sports, leagues and clubs you are watching or already in, with their registration dates in one place.</p>',
    "    </div>",
    "  </section>",
    "",
    '  <div class="wrap" id="results" tabindex="-1">',
    breadcrumbHtml([{ name: "Home", path: "/" }, { name: "My Programs", path: "/my-programs/" }]),
    '    <div id="mp-root" class="mp-root">',
    '      <h2 id="mp-heading" class="visually-hidden" tabindex="-1">Your saved programs</h2>',
    '      <p id="mp-live" class="visually-hidden" role="status" aria-live="polite"></p>',
    '      <p id="mp-cal-wrap" class="mp-cal" hidden><button type="button" id="mp-cal-all" class="btn">Add all dates to calendar</button> <span id="mp-cal-note" class="mp-cal-note"></span></p>',
    '      <noscript><p class="page-panel">My Programs needs JavaScript to show the programs saved in this browser.</p></noscript>',
    '      <section id="mp-empty" class="page-panel mp-empty" aria-labelledby="mp-empty-title">',
    '        <h2 id="mp-empty-title">Nothing saved yet</h2>',
    '        <p>Tap <strong>Save</strong> (the star) on any program to keep it here. Mark the ones your child is already in as <strong>We&#39;re in this</strong>, and keep an eye on the rest while you wait for registration. It&#39;s saved on this device, no account needed.</p>',
    '        <p><a class="btn" href="/">Browse all programs</a> <a class="btn btn-outline" href="/sign-ups/">See sign-ups open now</a></p>',
    "      </section>",
    '      <section id="mp-enrolled" aria-labelledby="mp-enrolled-title" hidden>',
    '        <h2 id="mp-enrolled-title" class="results-heading">We&#39;re in this <span id="mp-enrolled-count" class="mp-count"></span></h2>',
    '        <ul id="mp-enrolled-list" class="grid"></ul>',
    "      </section>",
    '      <section id="mp-interested" aria-labelledby="mp-interested-title" hidden>',
    '        <h2 id="mp-interested-title" class="results-heading">Interested <span id="mp-interested-count" class="mp-count"></span></h2>',
    '        <ul id="mp-interested-list" class="grid"></ul>',
    "      </section>",
    '      <section id="mp-gear" class="mp-gear" aria-labelledby="mp-gear-title" hidden>',
    '        <h2 id="mp-gear-title" class="results-heading">Gear for your player</h2>',
    '        <p id="mp-gear-disclosure" class="area-banner-disclosure mp-gear-disclosure"></p>',
    '        <div id="mp-gear-list" class="mp-gear-list"></div>',
    "      </section>",
    '      <p class="mp-soon">Coming soon: get an email when registration opens.</p>',
    '      <section class="page-panel mp-privacy" aria-labelledby="mp-privacy-title">',
    '        <h2 id="mp-privacy-title">Your list stays on this device</h2>',
    "        <p>Saved programs are stored only in this browser on this device. We have no accounts and never see your list. Clearing your browser data removes it, and it won&#39;t show up on your other phone or computer.</p>",
    '        <div id="mp-tools" hidden>',
    '          <button type="button" id="mp-clear" class="btn btn-ghost">Clear all</button>',
    '          <p id="mp-confirm" class="mp-confirm" role="alertdialog" aria-label="Confirm clearing all saved programs" hidden>Remove every saved program from this browser? <button type="button" id="mp-confirm-yes" class="btn">Yes, clear all</button> <button type="button" id="mp-confirm-no" class="btn btn-outline">Cancel</button></p>',
    "        </div>",
    "      </section>",
    "    </div>",
    "  </div>",
    "  </main>",
    "",
    footerHtml(),
    "</body>",
    "</html>",
    ""
  ].join("\n");
}


// ---------- Program detail pages (/programs/<listing id>/) ----------
// One page per listing in data/listings.js. Static facts come from the listing; registration status is computed in the
// browser (quickview.js + signups.js) from the verified dates in data/registrations.js, like the cards.
const PROGRAM_LASTMOD = "2026-12-15";
const SPORT_ACTIVITIES = ["Soccer", "Baseball/Softball", "Basketball", "Flag Football", "Lacrosse", "Hockey", "Martial Arts", "Swimming", "Gymnastics", "Golf", "Cheer"];
const TITLE_ACT = {
  "Soccer": "Soccer", "Baseball/Softball": "Baseball & Softball", "Basketball": "Basketball", "Flag Football": "Football",
  "Lacrosse": "Lacrosse", "Hockey": "Hockey & Skating", "Martial Arts": "Martial Arts", "Swimming": "Swimming", "Dance": "Dance",
  "Gymnastics": "Gymnastics", "Scouts": "Scouts", "Parks & Rec": "Parks & Rec Programs", "Golf": "Golf", "Cheer": "Cheer",
  "Outdoors": "Outdoor Programs", "Other": "Clubs & Activities"
};
const AREA_TOWN = { "West Knox": "West Knoxville", "North Knox": "North Knoxville", "East Knox": "East Knoxville", "City": "Knoxville" };
const KNOX_AREAS = ["West Knox", "Farragut", "North Knox", "East Knox", "City", "Powell", "Mascot", "Strawberry Plains", "Corryton"];

function loadGeo() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data", "geo.js"), "utf8"), sandbox);
  return (sandbox.window.KNOX_GEO && sandbox.window.KNOX_GEO.listings) || {};
}
function loadRegs() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data", "registrations.js"), "utf8"), sandbox);
  return sandbox.window.KNOX_REGISTRATIONS || {};
}
function programTown(item) {
  const areas = item.areas || [];
  if (!areas.length) return "Knoxville";
  if (areas.length > 3 && areas.some((a) => KNOX_AREAS.indexOf(a) !== -1)) return "Knoxville";
  return AREA_TOWN[areas[0]] || areas[0];
}
function primaryActivityPage(item) {
  const acts = item.activities || [];
  for (let i = 0; i < acts.length; i++) {
    const p = PAGES.find((pg) => pg.group === "activity" && pg.filter[1] === acts[i]);
    if (p) return p;
  }
  return PAGES.find((pg) => pg.slug === "clubs-and-activities");
}
function areaPage(area) { return PAGES.find((pg) => pg.group === "area" && pg.filter[1] === area); }
function clip(text, max) {
  const s = String(text).replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ") > 40 ? cut.lastIndexOf(" ") : cut.length).replace(/[,;:.\u2013\u2014-]+$/, "") + "\u2026";
}
function milesBetween(a, b) {
  const R = 3958.8, toR = Math.PI / 180;
  const dLat = (b[0] - a[0]) * toR, dLng = (b[1] - a[1]) * toR;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * toR) * Math.cos(b[0] * toR) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const REG_STATUS = require(path.join(ROOT, "signups.js"));
function baseProgramTitle(item) {
  const activity = (item.activities || [])[0];
  const act = TITLE_ACT[activity] || "Activities";
  const word = act.split(/[ &]/)[0].toLowerCase();
  const town = programTown(item);
  let name = item.name;
  const shortAct = { "Other": "Activities", "Parks & Rec": "Parks & Rec", "Outdoors": "Outdoor Programs" }[activity] || act;
  const probe = name + " | Kids " + shortAct + ", " + town + ", TN";
  if (probe.length > 70) name = name.replace(/\s*\([^)]*\)/g, "").trim() || item.name;
  const lower = name.toLowerCase();
  const hasTown = lower.indexOf(town.toLowerCase()) !== -1;
  const place = hasTown ? ", TN" : ", " + town + ", TN";
  const synonyms = {
    "Soccer": /soccer/, "Baseball/Softball": /baseball|softball|little league|tee.?ball/,
    "Basketball": /basketball/, "Flag Football": /football/, "Lacrosse": /lacrosse/,
    "Hockey": /hockey|skat/, "Martial Arts": /martial arts|karate|taekwondo|jiu|judo|kung fu|aikido/,
    "Swimming": /swim|aquatic/, "Dance": /dance|ballet/, "Gymnastics": /gymnastic|tumbling/,
    "Scouts": /scout/, "Parks & Rec": /parks|recreation/, "Golf": /golf/, "Cheer": /cheer/,
    "Outdoors": /outdoor|fishing|nature/
  };
  const named = activity === "Other" || lower.indexOf(word) !== -1 || (synonyms[activity] && synonyms[activity].test(lower));
  const youth = /\b(kids|kid's|children|youth|junior|boys|girls|teens|teen|preschool|toddler)\b/i.test(name);
  if (!named) {
    return name + " | " + (youth ? "" : "Kids ") + shortAct + place;
  }
  const base = name + place;
  const ages = String(item.ageDisplay || "").trim();
  if (/^Ages \d+(?:–|-)\d+$/.test(ages) && (base + " | " + ages).length <= 65) return base + " | " + ages;
  if ((base + " | Ages & Sign-Ups").length <= 65) return base + " | Ages & Sign-Ups";
  const kidActivities = name + " | Kids Activities" + place;
  if (!youth && kidActivities.length <= 70) return kidActivities;
  return base;
}

// Concise search titles; pages themselves retain each program's full name and location.
const CONCISE_PROGRAM_TITLES = {
  "knox-county-parks-partners": "Knox County Parks & Rec – Community Sports Partners, TN",
  "kaha-youth-hockey": "Knoxville Amateur Hockey Association – Youth Hockey, TN",
  "apex-hockey-knoxville": "Apex Hockey – Spring Hockey Skills Clinics, Knoxville, TN",
  "powell-levi-recreation": "Powell Levi Recreation | Kids Baseball & Softball, TN",
  "premier-athletics-knox-west": "Premier Athletics – Gymnastics & Cheer, West Knoxville, TN",
  "tn-youth-wrestling-region-1": "Tennessee Youth Wrestling – Region 1 Clubs, Knoxville, TN",
  "atomic-rowing-juniors": "Oak Ridge Rowing Association – Atomic Juniors, TN",
  "fairways-and-greens-junior-lessons": "Fairways and Greens Junior Golf Lessons, West Knoxville, TN",
  "blount-parks-rec-youth-football": "Blount County Parks & Rec – Youth Football, Maryville, TN",
  "girls-inc-tn-valley-softball": "Girls Inc. Softball League, Oak Ridge, TN",
  "resolute-martial-arts-oak-ridge": "Resolute Martial Arts – Kids BJJ & Karate, Oak Ridge, TN",
  "sevier-county-4h": "Sevier County 4-H Youth Development, Sevierville, TN",
  "twra-hunter-education-knoxville": "TWRA Hunter Education – John Sevier Center, Knoxville, TN",
  "knox-county-reel-fun-fishing-fest": "Knox County Parks & Rec – Reel Fun Fishing Fest, TN",
  "clinch-river-tu-kids-fish-free-day": "Clinch River Trout Unlimited – Kids Fish Free Day, Norris",
  "tn-bass-nation-youth-high-school": "Tennessee BASS Nation – Youth Bass Fishing, East TN",
  "ijams-nature-preschool-play-club": "Ijams Nature Center – Preschool & Play Club, Knoxville, TN",
  "gsmit-tremont-youth-camps": "Great Smoky Mountains Institute at Tremont – Youth Camps",
  "gsmnp-junior-ranger": "Great Smoky Mountains National Park – Junior Rangers, TN",
  "seven-islands-youth-programs": "Seven Islands State Birding Park – Kids Programs, Kodak, TN",
  "norris-dam-junior-ranger-camp": "Norris Dam State Park – Junior Ranger Camp, Rocky Top, TN",
  "big-ridge-junior-ranger-camp": "Big Ridge State Park – Junior Ranger Camp, Powell, TN",
  "ut-arboretum-bug-camp": "UT Arboretum – Bug Camp for Children, Oak Ridge, TN",
  "sevier-4h-smoky-mountain-archers": "Sevier County 4-H – Smoky Mountain Archers, TN",
  "sevier-4h-smoky-mountain-top-guns": "Sevier County 4-H – Smoky Mountain Top Guns, TN",
  "tn-scholastic-clay-target-program": "Tennessee Scholastic Clay Target Program – Find a Team",
  "concord-sailing-center-sail-camp": "Concord Sailing Center – Youth Sail Camp, Knoxville, TN",
  "hamblen-4h-shooting-sports": "Hamblen County 4-H Shooting Sports, Morristown, TN",
  "panther-creek-state-park-junior-ranger": "Panther Creek State Park – Junior Ranger & Trails, TN",
  "cocke-4h-angler-target-smart-camps": "Cocke County 4-H – Angler Adventure & Target Smart, TN",
  "premier-athletics-knox-north": "Premier Athletics Knoxville North | Kids Sports & Dance, TN",
  "catalyst-sports-knoxville": "Catalyst Sports Knoxville – Adaptive Outdoor Sports, TN",
  "knoxville-martial-arts-academy-chapman": "Knoxville Martial Arts Academy – Youth BJJ & MMA, TN",
  "topline-equestrian": "Topline Equestrian – Riding Lessons & Camps, Knoxville, TN",
  "manhattan-project-nhp-lets-go-fishing": "Manhattan Project – Let's Go Fishing, Oak Ridge, TN",
  "lepri-bjj-kids": "Lucas Lepri Jiu-Jitsu – Kids Program, Knoxville, TN",
  "gsmc-scouting-america": "Great Smoky Mountain Council | Scouting America, Knoxville",
  "national-fitness-center-sharks": "National Fitness Center Sharks | Swimming, West Knoxville",
  "blount-parks-rec-youth-programs": "Maryville-Alcoa-Blount Parks & Rec – Youth Programs, TN",
  "knoxville-botanical-garden-story-thyme": "Knoxville Botanical Garden – Story Thyme, TN",
  "william-blount-shooting-team": "William Blount Shooting Team | Kids Shooting, Maryville, TN",
  "british-swim-school-maryville": "British Swim School – National Fitness Center, Maryville",
};

function programTitle(item) {
  const original = baseProgramTitle(item);
  if (CONCISE_PROGRAM_TITLES[item.id]) return CONCISE_PROGRAM_TITLES[item.id];

  const town = programTown(item);
  const activities = [...new Set(item.activities || [])];
  const activity = activities[0];
  const shortLabels = {
    "Other": "Activities", "Parks & Rec": "Parks & Rec", "Outdoors": "Outdoor Programs",
    "Baseball/Softball": "Baseball & Softball", "Flag Football": "Football", "Hockey": "Hockey & Skating"
  };
  const labelFor = (a) => shortLabels[a] || TITLE_ACT[a] || a || "Activities";
  const oldLabel = labelFor(activity);
  const cleanName = item.name.replace(/\s*\([^)]*\)/g, "").trim() || item.name;
  let name = original.indexOf(item.name) === 0 ? item.name : cleanName;
  let addedActivity = "";
  let generic = false;
  const oldPlace = name.toLowerCase().indexOf(town.toLowerCase()) !== -1 ? ", TN" : ", " + town + ", TN";
  for (const label of [oldLabel, "Kids " + oldLabel, "Kids Activities"]) {
    if (original === name + " | " + label + oldPlace) {
      if (label === "Kids Activities") generic = true;
      else addedActivity = label;
    }
  }

  const distinct = activities.filter((a) => a !== "Other");
  const multi = !!addedActivity && distinct.length > 1;
  if (original.length <= 60 && !multi && !generic) return original;

  const location = (n) => {
    const lower = n.toLowerCase();
    if (lower.indexOf(town.toLowerCase()) !== -1) return ", TN";
    if (/^(West|North|East) Knoxville$/.test(town) && /\bknoxville\b/i.test(n)) return ", TN";
    return ", " + town + ", TN";
  };
  const abbreviated = cleanName
    .replace(/Parks & Recreation/g, "Parks & Rec")
    .replace(/^Boys & Girls Clubs of the Tennessee Valley – /, "Boys & Girls Clubs – ")
    .replace(/^Cocke County Recreation Department & Cocke County United Youth Football$/, "Cocke County Recreation & Youth Football")
    .replace(/^GKAISA – /, "");
  const names = [...new Set([name, cleanName, abbreviated])];
  const ages = String(item.ageDisplay || "").trim();

  const groups = names.map((n) => {
    const place = location(n);
    const base = n + place;
    if (multi) {
      const options = [];
      if (activities.length === 2 && distinct.length === 2) {
        options.push(n + " | " + distinct.map(labelFor).join(" & ") + place);
      }
      if (/^Ages \d+(?:–|-)\d+$/.test(ages)) options.push(base + " | " + ages);
      options.push(base + " | Ages & Sign-Ups", base);
      return options;
    }
    if (addedActivity) {
      return [n + " | " + addedActivity + place, n + " | " + oldLabel + place,
        (n + " | " + addedActivity + place).replace(/, TN$/, ""),
        (n + " | " + oldLabel + place).replace(/, TN$/, "")];
    }
    const options = [];
    if (/^Ages \d+(?:–|-)\d+$/.test(ages)) options.push(base + " | " + ages);
    options.push(base + " | Ages & Sign-Ups", base);
    return options;
  });

  // Keep the full name and state whenever possible, then try shortened names.
  for (const options of groups) {
    const fit = options.find((t) => t.length <= 60);
    if (fit) return fit;
  }
  return original;
}

function cleanText(value) {
  return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
}
function fmtRegDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if (!m) return "";
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return months[+m[2] - 1] + " " + (+m[3]) + ", " + m[1];
}
function splitOutsideParens(text, sep) {
  const s = cleanText(text);
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    else if (ch === sep && depth === 0 && i > 8) return s.slice(0, i).trim();
  }
  return s;
}
function dropParens(text) {
  return cleanText(String(text || "").replace(/\s*\([^)]*\)/g, ""));
}
function registrationPhrase(reg, now) {
  if (!reg) return "";
  const s = REG_STATUS.status(reg, now || new Date());
  const season = cleanText(reg.season);
  if (!season) return "";
  if (s.state === "open") {
    if (reg.closes) return season + " registration open through " + fmtRegDate(reg.closes);
    return season + " registration open";
  }
  if (s.state === "soon" || s.state === "upcoming") {
    if (reg.opens && reg.closes) return season + " registration opens " + fmtRegDate(reg.opens) + ", closes " + fmtRegDate(reg.closes);
    if (reg.opens) return season + " registration opens " + fmtRegDate(reg.opens);
  }
  return "";
}
function endSentence(text) {
  const s = cleanText(text);
  if (!s) return "";
  return /[.!?]$/.test(s) ? s : s + ".";
}
function programDescription(item, reg) {
  const town = programTown(item);
  const name = cleanText(item.name);
  const placeFor = (n) => (n.toLowerCase().indexOf(town.toLowerCase()) !== -1 ? n + ", TN" : n + " in " + town + ", TN");
  const ages = cleanText(item.ageDisplay);
  const regText = registrationPhrase(reg);
  const season = cleanText(item.seasonDisplay);
  const status = regText || season;
  const shortAges = dropParens(splitOutsideParens(ages, ";"));
  const shortSeason = splitOutsideParens(season, ";");
  const shortName = dropParens(name) || name;
  const candidates = [];
  const add = (lead, age, st) => {
    const bits = [endSentence(lead)];
    if (age) bits.push(endSentence(age));
    if (st) bits.push(endSentence(st));
    candidates.push(bits.join(" ").replace(/\s+/g, " ").trim());
  };
  add(placeFor(name), ages, status);
  add(placeFor(name), shortAges, status);
  add(placeFor(shortName), shortAges, status);
  add(placeFor(name), shortAges, regText || shortSeason);
  add(placeFor(shortName), shortAges, regText || shortSeason);
  add(placeFor(name), ages, regText || shortSeason);
  add(placeFor(shortName), "", status);
  add(placeFor(name), shortAges, "");
  const fit = candidates.find((c) => c.length <= 155 && !/undefined|null/.test(c));
  if (fit) return fit;
  return candidates.slice().sort((a, b) => a.length - b.length)[0];
}
function nearbyPrograms(item, listings, geo, sportPage) {
  const mine = geo[item.id];
  return listings.filter((x) => x.id !== item.id && sportPage.match(x)).map((x) => {
    const g = geo[x.id];
    const shared = (x.areas || []).filter((a) => (item.areas || []).indexOf(a) !== -1).length;
    return { item: x, shared: shared, miles: mine && g ? milesBetween(mine, g) : null };
  }).sort((a, b) => {
    if ((a.shared > 0) !== (b.shared > 0)) return a.shared > 0 ? -1 : 1;
    const am = a.miles == null ? 1e9 : a.miles, bm = b.miles == null ? 1e9 : b.miles;
    if (am !== bm) return am - bm;
    return a.item.name.localeCompare(b.item.name);
  }).slice(0, 6);
}
function programJsonLd(item, url, geo) {
  const sporty = (item.activities || []).some((a) => SPORT_ACTIVITIES.indexOf(a) !== -1);
  const org = {
    "@context": "https://schema.org",
    "@type": sporty ? "SportsOrganization" : "Organization",
    "@id": url + "#organization",
    name: item.name,
    description: item.description,
    mainEntityOfPage: url
  };
  const site = safeUrl(item.website);
  if (site) org.url = site;
  if (sporty) org.sport = (item.activities || []).filter((a) => SPORT_ACTIVITIES.indexOf(a) !== -1).map(activityLabel);
  if ((item.areas || []).length) org.areaServed = item.areas.map((a) => ({ "@type": "Place", name: (AREA_TOWN[a] || a) + ", TN" }));
  const g = geo[item.id];
  if (g) {
    const place = { "@type": "Place", name: item.location };
    if (g[2] === "a" || g[2] === "v") place.geo = { "@type": "GeoCoordinates", latitude: g[0], longitude: g[1] };
    org.location = place;
  }
  const phone = String(item.contact || "").match(/\(?\b\d{3}\)?[-.\s]\d{3}[-.]\d{4}\b/);
  if (phone) org.telephone = "+1-" + phone[0].replace(/\D/g, "").replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
  return org;
}
const PIN_NOTE = { a: "Pin is at the street address.", v: "Pin is at the named venue or park.", s: "Pin shows the street, not an exact address.", p: "Pin shows the main site; this program also uses other locations." };

// Per-listing search title / description overrides for program pages that rank on page 1-2 with
// impressions but few clicks. Each leads with the program name people actually typed in Search Console.
// Only verified facts from data/listings.js and data/registrations.js. Keyed by listing id (never rename ids).
const PROGRAM_SEO_OVERRIDES = {
  "wheeler-academy-powell": {
    title: "Wheeler Academy Powell: Karate, Jiu-Jitsu & Kickboxing",
    description: "Wheeler Academy in Powell, TN: karate, jiu-jitsu and kickboxing for kids, teens and adults. Year-round trial program with an intro lesson and free uniform belt."
  },
  "atomic-city-aquatic-club": {
    title: "Atomic City Aquatic Club (ACAC) Swim Team, Oak Ridge TN",
    description: "Atomic City Aquatic Club (ACAC) swim team in Oak Ridge, TN: a non-profit USA Swimming club since 1951. Year-round competitive training groups."
  },
  "tennessee-aquatics-tnaq": {
    title: "Tennessee Aquatics (TNAQ) Swim Club, Knoxville | TN Swim",
    description: "Tennessee Aquatics (TNAQ), the year-round competitive swim club for Greater Knoxville, plus TNAQ Tridents for kids ages 6-18 with other activities."
  },
  "ayso-region-1159-blount": {
    title: "AYSO Region 1159 Blount County Youth Soccer, Maryville TN",
    description: "AYSO Region 1159: volunteer-run recreational youth soccer for Blount County, Maryville and Alcoa families, plus Winter Gymnasium Soccer."
  },
  "ayso-region-390-oak-ridge": {
    title: "AYSO Region 390 Oak Ridge Youth Soccer for Kids, TN",
    description: "AYSO Region 390: volunteer-run recreational youth soccer in Oak Ridge, TN, built on everyone-plays, balanced teams and positive coaching."
  },
  "creative-edge-dance-oak-ridge": {
    title: "Creative Edge Dance Studio, Oak Ridge TN | Kids Dance",
    description: "Creative Edge Dance Studio in Oak Ridge, TN: dance for all ages and abilities. 2026-27 season; second semester begins Jan 11."
  },
  "gym-counts-maryville": {
    title: "Gym Counts (Gymnastics Counts) Gymnastics, Maryville TN",
    description: "Gym Counts in Maryville, TN: recreational gymnastics, ninja, tumbling and preschool movement classes for toddlers (18 months-2) through 11+, plus camps."
  },
  "bgc-smoky-mountains-sevierville": {
    title: "Boys & Girls Club of Sevierville, TN | Smoky Mountains",
    description: "Boys and Girls Club of the Smoky Mountains, Sevierville Branch: after school and school-out day programs for school-age youth and teens in Sevier County."
  },
  "dance-elite-morristown": {
    title: "Dance Elite Morristown TN: Dance Classes for All Ages",
    description: "Dance Elite in Morristown, TN: professional training in all genres of dance, a competition team program and summer classes. All ages."
  },
  "sneds-tour-junior-golf": {
    title: "Sneds Tour: Tennessee Junior Golf Tour for Young Golfers",
    description: "Sneds Tour, Tennessee's junior golf tour from the TN Golf Foundation and Snedeker Family Foundation, gives young golfers tournament experience statewide."
  },
  "cool-sports-learn-to-skate": {
    title: "Cool Sports Learn to Skate Classes, Farragut TN | Kids",
    description: "Cool Sports Learn to Skate in Farragut, TN: U.S. Figure Skating classes for kids through teens, grouped by age and ability, in 8-week sessions."
  },
  "morristown-school-of-dance-arts": {
    title: "Morristown School of Dance Arts: Ballet & Dance, Ages 3+",
    description: "The Morristown School of Dance Arts, TN: ballet, pointe, jazz, tap and children's dance for ages 3 and up, with a yearly Nutcracker and spring show."
  },
  "mountain-movement-dance-center": {
    title: "Mountain Movement Dance Center, Sevierville TN | Dance",
    description: "Mountain Movement Dance Center in Sevierville, TN: a wide range of dance classes and skill levels for kids in a positive environment."
  },
  "grace-youth-sports-archery": {
    title: "Grace Youth Sports Archery, West Knoxville | Grades 4-12",
    description: "Grace Youth Sports archery in West Knoxville: beginner (101) and advanced (102) archery for boys and girls in grades 4-12. Winter 2027 session."
  },
  "ymca-swim-lessons-teams": {
    title: "YMCA Swim Lessons in Knoxville, TN | YMCA of East TN",
    description: "YMCA swim lessons in Knoxville, TN for ages 6 months to teen, plus branch swim teams ages 8-18. January 2027 swim lessons registration open."
  },
  "knoxville-symphony-youth-orchestras": {
    title: "KSYO: Knoxville Symphony Youth Orchestras for Strings",
    description: "Knoxville Symphony Youth Orchestras (KSYO): five string orchestras and a full symphony led by KSO musicians. Chamber 6th grade+, Symphony 8th grade+."
  }
};

// Town + sport combo pages with search-matched titles (keyed by combo slug).
const COMBO_SEO_OVERRIDES = {
  "maryville/parks-and-rec": {
    title: "Maryville-Alcoa-Blount County Parks & Rec Youth Programs",
    description: "Blount County Parks and Rec youth programs for Maryville and Alcoa: basketball, soccer, flag football, swim lessons and tennis."
  }
};

// Verified registration details for the static HTML and plain-text directory.
function staticRegistration(reg) {
  if (!reg) return null;
  const s = REG_STATUS.status(reg, new Date());
  if (s.state !== "open" && s.state !== "soon" && s.state !== "upcoming") return null;
  let line;
  if (s.state === "open") line = "Registration open" + (reg.closes ? ", closes " + fmtRegDate(reg.closes) : "");
  else line = "Registration opens " + fmtRegDate(reg.opens) + (reg.closes ? ", closes " + fmtRegDate(reg.closes) : "");
  return {
    line: line,
    cls: s.state === "open" ? (s.closing ? " is-urgent" : "") : " is-soon",
    checked: reg.verified ? fmtRegDate(reg.verified) : ""
  };
}

function buildProgramPage(item, ctx) {
  const url = SITE + "/programs/" + item.id + "/";
  const sport = primaryActivityPage(item);
  const town = programTown(item);
  const seo = PROGRAM_SEO_OVERRIDES[item.id] || {};
  const title = seo.title || programTitle(item);
  const description = seo.description || programDescription(item, ctx.regs[item.id]);
  const crumbs = [{ name: "Home", path: "/" }, { name: sport.name, path: "/" + sport.slug + "/" }, { name: item.name, path: "/programs/" + item.id + "/" }];
  const g = ctx.geo[item.id];
  const reg = ctx.regs[item.id];
  const site = safeUrl(item.website);
  const actLabels = (item.activities || []).map(activityLabel);
  const badges = (item.claimed === true ? ['<span class="badge badge-official"><span>\u2713 </span>Official listing</span>'] : []).concat(item.featured ? ['<span class="badge badge-featured">Featured</span>'] : [])
    .concat(actLabels.map((a) => '<span class="badge badge-activity">' + esc(a) + "</span>")).join("");
  const star = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.9l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17l-5.6 3.1 1.2-6.3L3 9.5l6.3-.8z"/></svg>';
  const fav = '<button type="button" class="fav-btn" data-fav-id="' + esc(item.id) + '" data-fav-name="' + esc(item.name) + '" aria-pressed="false" aria-label="' +
    esc("Save " + item.name + " to My Programs") + '">' + star + '<span class="fav-text">Save</span></button>';

  // Registration: verified details in the static HTML; quickview.js replaces them with the live status, Register and Add to calendar.
  const staticReg = staticRegistration(reg);
  const regHref = reg ? safeUrl(reg.url) : null;
  const fallbackHref = reg && !staticReg ? (site || regHref) : (regHref || site);
  const fallbackText = staticReg
    ? (/^Registration open(?:,|$)/.test(staticReg.line) && regHref ? "Register" : "Registration info")
    : (regHref && !site ? "Registration info" : "Visit official site");
  const fallbackSeason = !reg || staticReg ? reg && reg.season : "";
  const fallbackStatus = staticReg ? staticReg.line : reg
    ? (REG_STATUS.status(reg, new Date()).state === "closed"
      ? "Registration is closed" + (reg.season ? " for " + reg.season : "") + ". Check the official site for the next season."
      : "No current sign-up dates posted. Check the official site for the next season.")
    : "Check the official site for the next sign-up dates.";
  const fallback = [
    fallbackSeason ? '        <p class="reg-season">' + esc(fallbackSeason) + "</p>" : "",
    '        <p class="reg-status' + (staticReg ? staticReg.cls : " is-none") + '">' + esc(fallbackStatus) + "</p>",
    staticReg && reg.note ? '        <p class="reg-note">' + esc(reg.note) + "</p>" : "",
    fallbackHref ? '        <p class="program-reg-actions"><a class="btn reg-btn" href="' + esc(fallbackHref) + '" target="_blank" rel="noopener noreferrer">' + fallbackText +
      '<span class="visually-hidden"> for ' + esc(item.name) + " (opens in a new tab)</span></a></p>" : ""
  ].filter(Boolean).join("\n");

  const serves = (item.areas || []).map((a) => {
    const p = areaPage(a);
    return p ? '<a href="/' + p.slug + '/">' + esc(p.name) + "</a>" : esc(a);
  }).join(", ");

  const mapBlock = g ? [
    '      <section class="program-section" aria-labelledby="where-heading">',
    '        <h2 id="where-heading">Where</h2>',
    "        <p>" + esc(item.location) + "</p>",
    '        <div class="program-map" id="program-map" data-lat="' + g[0] + '" data-lng="' + g[1] + '" data-name="' + esc(item.name) + '" role="region" aria-label="' + esc("Map of " + item.name) + '"></div>',
    '        <p class="program-note">' + esc(PIN_NOTE[g[2]] || "") + ' <a href="https://www.openstreetmap.org/?mlat=' + g[0] + "&amp;mlon=" + g[1] + "#map=16/" + g[0] + "/" + g[1] +
      '" target="_blank" rel="noopener noreferrer">Open in OpenStreetMap<span class="visually-hidden"> (opens in a new tab)</span></a> <span aria-hidden="true">&middot;</span> <a href="https://www.google.com/maps/dir/?api=1&amp;destination=' + g[0] + "," + g[1] +
      '" target="_blank" rel="noopener noreferrer">Directions<span class="visually-hidden"> to ' + esc(item.name) + " (opens Google Maps in a new tab)</span></a></p>",
    "      </section>"
  ].join("\n") : "";

  const near = nearbyPrograms(item, ctx.listings, ctx.geo, sport);
  const nearHtml = near.length ? [
    '    <section class="program-nearby" aria-labelledby="nearby-heading">',
    '      <h2 id="nearby-heading">More ' + esc(sport.name) + " programs nearby</h2>",
    '      <ul class="nearby-list">',
    near.map((n) => {
      const meta = [n.item.ageDisplay, (n.item.areas || []).slice(0, 2).map((a) => AREA_TOWN[a] || a).join(", ") + ((n.item.areas || []).length > 2 ? " +" + (n.item.areas.length - 2) : "")];
      if (n.miles != null) meta.push("about " + (n.miles < 1 ? "1" : Math.round(n.miles)) + " mi away");
      return '        <li><a href="/programs/' + esc(n.item.id) + '/">' + esc(n.item.name) + '<span class="nearby-meta">' + esc(meta.filter(Boolean).join(" \u00b7 ")) + "</span></a></li>";
    }).join("\n"),
    "      </ul>",
    "    </section>"
  ].join("\n") : "";

  const linkChips = [];
  (item.activities || []).forEach((a) => {
    const p = PAGES.find((pg) => pg.group === "activity" && pg.filter[1] === a);
    if (p && !linkChips.some((c) => c.href === "/" + p.slug + "/")) linkChips.push({ href: "/" + p.slug + "/", text: "All " + p.chip });
  });
  (item.areas || []).forEach((a) => {
    const p = areaPage(a);
    if (p) linkChips.push({ href: "/" + p.slug + "/", text: "Programs in " + p.chip });
  });
  ctx.combos.filter((c) => (item.areas || []).indexOf(c.area.filter[1]) !== -1 && (item.activities || []).indexOf(c.activity.filter[1]) !== -1)
    .forEach((c) => linkChips.push({ href: "/" + c.slug + "/", text: c.activity.chip + " in " + c.area.chip }));
  const chips = linkChips.map((c) => '<li><a class="chip" href="' + esc(c.href) + '">' + esc(c.text) + "</a></li>").join("\n          ");

  const reportHref = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Listing update: " + item.name + " - " + SITE_NAME);
  const regSource = reg && safeUrl(reg.source) && reg.verified ? '        <p class="program-note"><a href="' + esc(safeUrl(reg.source)) + '" target="_blank" rel="noopener noreferrer">Official source<span class="visually-hidden"> (opens in a new tab)</span></a>' + (fmtRegDate(reg.verified) ? ' &middot; Checked <time datetime="' + esc(reg.verified) + '">' + esc(fmtRegDate(reg.verified)).replace(/ /g, '&#160;') + '</time>' : '') + '</p>' : '';

  let head = headHtml({ title: title, ogTitle: item.name, description: description, url: url, jsonLd: [programJsonLd(item, url, ctx.geo), breadcrumbJsonLd(crumbs, item.name + " breadcrumb")] });
  if (g) head = head.replace('  <link rel="stylesheet" href="/styles.css">', '  <link rel="stylesheet" href="/assets/vendor/leaflet/leaflet.css">\n  <link rel="stylesheet" href="/styles.css">');

  return [
    head,
    "<body>",
    siteHeader().replace('<a class="skip-link" href="#results">Skip to listings</a>', '<a class="skip-link" href="#program">Skip to program details</a>'),
    '  <main id="main-content">',
    '  <section class="hero hero-page">',
    '    <div class="wrap program-hero">',
    '      ' + iconHtml(item, 64).replace('class="prog-icon', 'class="prog-icon program-hero-icon').replace(' loading="lazy"', ''),
    '      <div class="program-hero-text">',
    '      <p class="eyebrow">' + esc(actLabels.slice(0, 2).join(" \u00b7 ") + " \u00b7 " + town) + "</p>",
    "      <h1>" + esc(item.name) + "</h1>",
    '      <p class="lead">' + esc(item.ageDisplay + " \u00b7 " + item.seasonDisplay) + "</p>",
    "      </div>",
    "    </div>",
    "  </section>",
    "",
    '  <div class="wrap">',
    breadcrumbHtml(crumbs),
    '    <div class="program-layout" id="program" tabindex="-1">',
    '      <article class="program-main" aria-labelledby="about-heading">',
    '        <div class="program-top"><div class="badges">' + badges + "</div>" + fav + "</div>",
    '        <h2 id="about-heading" class="visually-hidden">About ' + esc(item.name) + "</h2>",
    '        <p class="program-desc">' + esc(item.description) + "</p>",
    '        <section class="program-section" aria-labelledby="reg-heading">',
    '          <h2 id="reg-heading">Registration</h2>',
    '          <div class="program-reg" data-program-reg data-id="' + esc(item.id) + '" data-name="' + esc(item.name) + '" data-site="' + esc(site || "") + '">',
    fallback,
    "          </div>",
    regSource,
    "        </section>",
    '        <section class="program-section" aria-labelledby="details-heading">',
    '          <h2 id="details-heading">Program details</h2>',
    '          <dl class="details">',
    "            <dt>Activity</dt><dd>" + esc(actLabels.join(", ")) + "</dd>",
    "            <dt>Ages</dt><dd>" + esc(item.ageDisplay) + "</dd>",
    "            <dt>Season</dt><dd>" + esc(item.seasonDisplay) + "</dd>",
    serves ? "            <dt>Serves</dt><dd>" + serves + "</dd>" : "",
    "            <dt>Where</dt><dd>" + esc(item.location) + "</dd>",
    "            <dt>Contact</dt><dd>" + contactHtml(item.contact) + "</dd>",
    site ? '            <dt>Website</dt><dd><a href="' + esc(site) + '" target="_blank" rel="noopener noreferrer">' + esc(site.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")) + '<span class="visually-hidden"> (official site, opens in a new tab)</span></a></dd>' : "",
    "          </dl>",
    "        </section>",
    renderPlayerNeeds(ctx.sponsors, sport.filter[1]),
    mapBlock,
    '        <p class="program-claim" data-claim="' + esc(item.id) + '">' + (item.claimed === true ? 'Run this program and need to update it? <a class="claim-link" href="' + esc(claimMailto(item)) + '">Send an update</a>' : 'Run this program? <a class="claim-link" href="' + esc(claimMailto(item)) + '" aria-label="' + esc("Claim this listing: " + item.name + " (opens an email to " + CONTACT_EMAIL + ")") + '">Claim this listing</a> to ask for updates or add your logo. We check each claim before marking a listing official.') + '</p>',
    '        <p class="program-note">Details were checked on the program&#39;s official website and can change. Always confirm ages, dates and fees with the program. Something out of date? <a href="' + esc(reportHref) + '">Report an update</a>.</p>',
    "      </article>",
    "    </div>",
    "",
    nearHtml,
    "",
    '    <section class="browse" aria-label="More Knoxville kids sports and activities">',
    chipSection("program-links", "Explore more", chips),
    "    </section>",
    "  </div>",
    fallbackHref ? [
      '  <div class="program-sticky-cta" data-program-sticky data-id="' + esc(item.id) + '" data-name="' + esc(item.name) + '" data-site="' + esc(site || "") + '" role="region" aria-label="Quick program action">',
      '    <a class="btn program-sticky-btn" data-sticky-action href="' + esc(fallbackHref) + '" target="_blank" rel="noopener noreferrer">' + (regHref ? "Registration info" : "Visit official site") + '<span class="visually-hidden"> for ' + esc(item.name) + ' (opens in a new tab)</span></a>',
      '    ' + fav,
      '  </div>'
    ].join("\n") : "",
    "  </main>",
    "",
    footerHtml().replace('  <script src="/saved.js" defer>',
      '  <script src="/data/registrations.js" defer></' + 'script>\n  <script src="/signups.js" defer></' + 'script>\n  <script src="/calendar.js" defer></' + 'script>\n' +
      (g ? '  <script src="/assets/vendor/leaflet/leaflet.js" defer></' + 'script>\n' : "") +
      '  <script src="/quickview.js" defer></' + 'script>\n  <script src="/saved.js" defer>')
      // Program pages are fully rendered at build time; the full listing and icon data are not needed here.
      .replace(ICON_SCRIPTS_STATIC, ""),
    "</body>",
    "</html>",
    ""
  ].filter((l) => l !== "").join("\n");
}

function buildProgramPages(listings, sponsors, combos) {
  const ctx = { listings: listings, sponsors: sponsors, combos: combos, geo: loadGeo(), regs: loadRegs() };
  const root = path.join(ROOT, "programs");
  fs.mkdirSync(root, { recursive: true });
  const ids = new Set();
  const titles = new Map();
  listings.forEach((item) => {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(item.id)) throw new Error("Listing id is not URL-safe: " + item.id);
    if (ids.has(item.id)) throw new Error("Duplicate listing id: " + item.id);
    ids.add(item.id);
    const t = (PROGRAM_SEO_OVERRIDES[item.id] || {}).title || programTitle(item);
    if (titles.has(t)) throw new Error("Duplicate program title: " + t + " (" + item.id + ", " + titles.get(t) + ")");
    titles.set(t, item.id);
    const dir = path.join(root, item.id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), buildProgramPage(item, ctx));
  });
  // Remove program folders whose listing no longer exists (only the index.html this script wrote).
  fs.readdirSync(root).forEach((name) => {
    if (ids.has(name)) return;
    const f = path.join(root, name, "index.html");
    if (fs.existsSync(f)) { fs.rmSync(f); try { fs.rmdirSync(path.join(root, name)); } catch (e) { /* not empty */ } console.log("removed stale program " + name + "/"); }
  });
  console.log("wrote " + ids.size + " program pages in programs/");
  return Array.from(ids);
}

function buildSitemap(combos, programIds) {
  const urls = [{ loc: SITE + "/", changefreq: "weekly", priority: "1.0" }]
    .concat(PAGES.map((p) => ({ loc: SITE + "/" + p.slug + "/", changefreq: "weekly", priority: "0.8" })))
    .concat(combos.map((c) => ({ loc: SITE + "/" + c.slug + "/", changefreq: "weekly", priority: "0.6" })))
    .concat((programIds || []).map((id) => ({ loc: SITE + "/programs/" + id + "/", changefreq: "monthly", priority: "0.5", lastmod: PROGRAM_LASTMOD })))
    .concat([{ loc: SITE + OFFER_PATH, changefreq: "monthly", priority: "0.4" }])
    .concat([{ loc: SITE + ABOUT_PATH, changefreq: "monthly", priority: "0.4", lastmod: [ABOUT_CREATED, LASTMOD, REGS_UPDATED || ""].sort().pop() }])
    .concat([{ loc: SITE + LINK_PATH, changefreq: "monthly", priority: "0.3", lastmod: LINK_CREATED }]);
  return {
    count: urls.length,
    xml:
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map((u) =>
        "  <url>\n    <loc>" + esc(u.loc) + "</loc>\n    <lastmod>" + (u.lastmod || LASTMOD) + "</lastmod>\n    <changefreq>" + u.changefreq +
        "</changefreq>\n    <priority>" + u.priority + "</priority>\n  </url>\n"
      ).join("") +
      "</urlset>\n"
  };
}


// /for-coaches-and-programs/: free-trial offer for private coaches and programs (approved Dec 28, 2026).
function buildOfferPage() {
  const url = SITE + OFFER_PATH;
  const title = "Private Coaches & Featured Programs: 3 Months Free | " + SITE_NAME;
  const description = "Private coaches and youth programs: get listed on Knox Kids Sports & Clubs free for 3 months. Then $25/mo for a coach spot or $40/mo for a Featured program. No contract, no card needed.";
  const coachMail = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Private coach listing - free trial") + "&body=" + encodeURIComponent(
    "Hi Knox Kids Sports & Clubs,\n\nI'd like a Private Coaches spot (3 months free).\n\nName:\nSport:\nTown(s) served:\nAges coached:\nShort bio:\nWebsite:\nPhone:\n");
  const progMail = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Featured program - free trial") + "&body=" + encodeURIComponent(
    "Hi Knox Kids Sports & Clubs,\n\nWe'd like our program Featured (3 months free).\n\nProgram name:\nSport / activity:\nTown(s):\nAges:\nWebsite:\nContact name:\nPhone:\n");
  const generalMail = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Free trial listing - Knox Kids Sports & Clubs") + "&body=" + encodeURIComponent(
    "Hi Knox Kids Sports & Clubs,\n\nI'd like to start a 3-month free trial.\n\nOption (Private Coach, then $25/month, or Featured Program, then $40/month):\nName (and business or program name):\nSport / activity:\nTown(s) served:\nAges:\nShort bio or description:\nWebsite and/or phone:\n");
  const crumbs = [{ name: "Home", path: "/" }, { name: "For Coaches & Programs", path: OFFER_PATH }];
  const html = [
    headHtml({ title: title, description: description, url: url, jsonLd: [breadcrumbJsonLd(crumbs, "For Coaches & Programs breadcrumb")] }),
    "<body>",
    siteHeader(),
    '  <main id="main-content">',
    '  <section class="hero hero-page offer-hero">',
    '    <div class="wrap">',
    '      <p class="eyebrow">For private coaches and local programs</p>',
    "      <h1>Get Listed Free for 3 Months</h1>",
    '      <p class="lead">Private Coach: <strong>$25/month</strong> &middot; Featured Program: <strong>$40/month</strong>, after 3 months free. No contract, cancel anytime. No card needed to start.</p>',
    '      <p class="offer-hero-cta"><a class="btn" href="' + esc(generalMail) + '">Email to start your free trial</a></p>',
    "    </div>",
    "  </section>",
    "",
    '  <div class="wrap" id="results" tabindex="-1">',
    breadcrumbHtml(crumbs),
    '    <div class="offer-grid">',
    '      <section class="offer-card" id="coaches" aria-labelledby="offer-coach-heading">',
    '        <p class="offer-kicker">Private Coaches</p>',
    '        <h2 id="offer-coach-heading">Coach Spot</h2>',
    '        <p class="offer-price"><strong>Free for 3 months</strong><span>then $25/month</span></p>',
    "        <h3>Who it&#39;s for</h3>",
    "        <p>Private coaches and trainers who give lessons in a sport, such as baseball hitting or pitching, soccer skills, golf, swim, tennis or martial arts.</p>",
    "        <h3>What you get</h3>",
    "        <ul>",
    "          <li>A Private Coaches card on your sport&#39;s page (for example, the soccer page).</li>",
    "          <li>The same card on the town + sport pages for the towns you serve (for example, soccer in Farragut).</li>",
    "          <li>Your name, ages coached, short bio and the website or phone you want parents to use.</li>",
    "        </ul>",
    '        <p class="offer-card-cta"><a class="btn" href="' + esc(coachMail) + '">Apply as a private coach</a></p>',
    "      </section>",
    '      <section class="offer-card" id="featured" aria-labelledby="offer-featured-heading">',
    '        <p class="offer-kicker">Programs, leagues, gyms and camps</p>',
    '        <h2 id="offer-featured-heading">Featured Program</h2>',
    '        <p class="offer-price"><strong>Free for 3 months</strong><span>then $40/month</span></p>',
    "        <h3>Who it&#39;s for</h3>",
    '        <p>Leagues, gyms, studios, clubs and camps. Regular listings stay free; see <a href="/add-your-program/">Add your program</a>.</p>',
    "        <h3>What you get</h3>",
    "        <ul>",
    "          <li>A Featured badge on your listing.</li>",
    "          <li>Your listing pinned to the top of the sport, town and town + sport pages it appears on.</li>",
    "        </ul>",
    '        <p class="offer-card-cta"><a class="btn" href="' + esc(progMail) + '">Apply to be Featured</a></p>',
    "      </section>",
    "    </div>",
    "",

    '    <section class="offer-intro" aria-labelledby="offer-how-heading">',
    '      <h2 id="offer-how-heading">How it works</h2>',
    '      <ol class="offer-steps" aria-label="How the 3-month free trial works">',
    '        <li><span class="offer-step-num" aria-hidden="true">1</span><div><strong>Email your details</strong><span>Send your name, sport, towns served, ages and contact link to hello@knoxkidsports.com.</span></div></li>',
    '        <li><span class="offer-step-num" aria-hidden="true">2</span><div><strong>Go live free for 3 months</strong><span>Your spot appears on matching sport and town pages right away. No credit card required.</span></div></li>',
    '        <li><span class="offer-step-num" aria-hidden="true">3</span><div><strong>Decide after 3 months</strong><span>We check in before the trial ends. Continue at $25/mo or $40/mo, or stop with zero obligation.</span></div></li>',
    "      </ol>",
    "    </section>",

    '    <section class="offer-terms" aria-labelledby="offer-terms-heading">',
    '      <h2 id="offer-terms-heading">Simple terms</h2>',
    "      <ul>",
    "        <li><strong>3 months free.</strong> The free trial starts when your spot goes live.</li>",
    "        <li><strong>Price after the trial:</strong> $25/month for a Private Coaches spot, $40/month for a Featured program.</li>",
    "        <li><strong>No contract and no lock-in.</strong> Cancel anytime.</li>",
    "        <li><strong>No card needed now.</strong> We will contact you before the free 3 months end, and nothing is charged unless you choose to continue.</li>",
    "      </ul>",
    "    </section>",
    "",
    '    <section class="offer-apply" aria-labelledby="offer-apply-heading">',
    '      <h2 id="offer-apply-heading">Ready to try it free?</h2>',
    '      <p class="offer-actions"><a class="btn" href="' + esc(generalMail) + '">Email to start your free trial</a></p>',
    '      <p>The buttons open your email app with a short checklist. Nothing is sent until you press Send, and this website stores nothing. You can also write directly to <a class="offer-email" href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + "</a>.</p>",
    "    </section>",
    "  </div>",
    "  </main>",
    "",
    footerHtml(),
    "</body>",
    "</html>",
    ""
  ].join("\n");
  const dir = path.join(ROOT, "for-coaches-and-programs");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  console.log("wrote for-coaches-and-programs/index.html");
}

// ---------- Homepage FAQ, below the results ----------
function updateHomeFaq(listings) {
  const file = path.join(ROOT, "index.html");
  const html = fs.readFileSync(file, "utf8");
  const areas = PAGES.filter((p) => p.group === "area");
  const featuredAreas = ["west-knoxville", "farragut", "maryville", "oak-ridge", "sevierville", "morristown"]
    .map((slug) => areas.find((a) => a.slug === slug)).filter(Boolean).map((a) => a.name);
  const faqs = [
    {
      q: "Where can I find kids sports and clubs near Knoxville?",
      a: "Knox Kids Sports & Clubs is a free, independent, family-run directory. It lists " + listings.length + " sports, club and activity programs for kids across " + areas.length + " areas of Knoxville and East Tennessee, including " + listJoin(featuredAreas) + ". You can filter programs by age, activity, season and area."
    },
    {
      q: "How do I sign my child up?",
      a: "Open a program and register or contact the organizer on its official website. Knox Kids Sports & Clubs does not run the programs or handle registration. Confirm ages, dates, fees and availability with the program before registering."
    },
    {
      q: "Are the listings checked, and does the directory cost anything?",
      a: "We check program details against official program websites or official city and county pages. " + (REGS_UPDATED ? "Registration info was last checked on " + longDate(REGS_UPDATED) + ". " : "") + "Browsing is free for families and regular program listings are free. Featured programs and private coach spots are labeled paid placements, and we may earn a commission from affiliate links."
    },
    {
      q: "Can I save programs without an account?",
      a: "Yes. Use Save on any program to add it to My Programs. Saved programs stay in this browser, and you do not need to create an account."
    }
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": SITE + "/#faq",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };
  const block = [
    "<!-- home-faq:start -->",
    '    <section class="home-faq" aria-labelledby="home-faq-title">',
    '      <h2 id="home-faq-title">Finding kids activities in Knoxville</h2>',
    '      <div class="home-faq-grid">',
    faqs.map((f) => '        <div><h3>' + esc(f.q) + "</h3><p>" + esc(f.a) + "</p></div>").join("\n"),
    "      </div>",
    '      <p class="home-faq-links"><a href="/sign-ups/">See open sign-ups</a><a href="/my-programs/">My Programs</a><a href="/about/">About this directory</a></p>',
    '      <script type="application/ld+json">\n' + safeJson(schema) + "\n      <\/script>",
    "    </section>",
    "    <!-- home-faq:end -->"
  ].join("\n");
  const marker = /<!-- home-faq:start -->[\s\S]*?<!-- home-faq:end -->/;
  let next;
  if (marker.test(html)) next = html.replace(marker, () => block);
  else {
    const at = html.indexOf('<section class="browse" aria-labelledby="browse-title">');
    if (at === -1) throw new Error("index.html: could not place homepage FAQ");
    next = html.slice(0, at) + block + "\n\n    " + html.slice(at);
  }
  if (next !== html) fs.writeFileSync(file, next);
}

// ---------- /about/ and AI-readable directory summaries ----------
const ABOUT_PATH = "/about/";
const ABOUT_CREATED = "2026-12-28";

function registrationUpdated() {
  const file = path.join(ROOT, "data", "registrations.js");
  if (!fs.existsSync(file)) return null;
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, "utf8"), sandbox, { filename: "data/registrations.js" });
  return sandbox.window.KNOX_REGISTRATIONS_UPDATED || null;
}
const REGS_UPDATED = registrationUpdated();

function longDate(iso) {
  return new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

const REVIEW_NOTE = REGS_UPDATED
  ? 'Registration info last checked <time datetime="' + esc(REGS_UPDATED) + '">' + esc(longDate(REGS_UPDATED)) + "</time>."
  : "Listings last reviewed " + esc(LASTMOD_LABEL) + ".";

function buildAboutPage(listings) {
  const url = SITE + ABOUT_PATH;
  const title = "About Us: Knoxville Kids Sports Directory | " + SITE_NAME;
  const description = "Learn about Knox Kids Sports & Clubs, a free, independent directory of kids sports, clubs and activities in Knoxville and East Tennessee, and how we check and update listings.";
  const areas = PAGES.filter((p) => p.group === "area");
  const crumbs = [{ name: "Home", path: "/" }, { name: "About", path: ABOUT_PATH }];
  const contact = '<a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + "</a>";
  const org = {
    "@type": "Organization",
    "@id": SITE + "/#organization",
    name: SITE_NAME,
    alternateName: "Knox Kids Sports",
    url: SITE + "/",
    description: "A free, independent, family-run directory of kids sports, clubs and activities in Knoxville and East Tennessee.",
    logo: { "@type": "ImageObject", url: SITE + "/assets/icon-512.png", width: 512, height: 512 },
    image: OG_IMAGE,
    email: CONTACT_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      availableLanguage: "English"
    },
    areaServed: { "@type": "AdministrativeArea", name: "Knoxville and East Tennessee" }
  };
  const about = {
    "@type": "AboutPage",
    "@id": url + "#page",
    url: url,
    name: "About " + SITE_NAME,
    description: description,
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", "@id": SITE + "/#website", name: SITE_NAME, url: SITE + "/" },
    about: { "@id": org["@id"] },
    mainEntity: { "@id": org["@id"] },
    publisher: { "@id": org["@id"] },
    primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE }
  };
  const html = [
    headHtml({
      title: title, description: description, url: url,
      jsonLd: [{ "@context": "https://schema.org", "@graph": [org, about] }, breadcrumbJsonLd(crumbs, "About breadcrumb")]
    }),
    "<body>",
    siteHeader().replace("Skip to listings", "Skip to content"),
    '  <main id="main-content">',
    '  <section class="hero hero-page">',
    '    <div class="wrap">',
    '      <p class="eyebrow">Knoxville &amp; East Tennessee</p>',
    "      <h1>About Knox Kids Sports &amp; Clubs</h1>",
    '      <p class="lead">A free, independent, family-run directory that helps parents find kids sports, clubs and activities near Knoxville, Tennessee.</p>',
    "    </div>",
    "  </section>",
    "",
    '  <div class="wrap" id="results" tabindex="-1">',
    breadcrumbHtml(crumbs),
    '    <div class="about-content">',
    '      <section aria-labelledby="about-who">',
    '        <h2 id="about-who">Who we are</h2>',
    "        <p>We bring local leagues, classes, camps and clubs together so parents can compare them in one place. Filter by age, activity, season and area, then register on the program&#39;s official website. We don&#39;t run the programs or handle registration. You can save programs without creating an account.</p>",
    "      </section>",
    '      <section aria-labelledby="about-area">',
    '        <h2 id="about-area">Where we cover</h2>',
        "        <p>We list " + listings.length + " programs across " + areas.length + " areas: " + esc(listJoin(areas.map((a) => a.name))) + ". Area labels are a guide based on where each program is located.</p>",
    "      </section>",
    '      <section aria-labelledby="about-verify">',
    '        <h2 id="about-verify">How we check and update listings</h2>',
    "        <ul>",
    "          <li>We check program details and contacts against official program websites, or official city and county pages. New submissions are reviewed against the program&#39;s official website before they are published.</li>",
    "          <li>We publish registration dates only when we have seen them on an official source. If a date isn&#39;t posted, we leave it out.</li>",
    "          <li>We regularly recheck registration dates, usually every week or two, and review listings each season. Registration notices with no end date stop showing 120 days after our last check unless we verify them again.</li>",
    "          <li>Programs can change between checks. Please confirm ages, dates, fees and availability with the program before registering.</li>",
    "        </ul>",
    '        <p class="program-note">' + REVIEW_NOTE + "</p>",
    "      </section>",
    '      <section aria-labelledby="about-support">',
    '        <h2 id="about-support">How the site is supported</h2>',
    '        <p>Browsing is free for families, and regular program listings are free. Featured programs and private coach spots are optional paid placements, and all paid placements are labeled. See <a href="' + OFFER_PATH + '">For Coaches &amp; Programs</a> or <a href="/add-your-program/">add your program for free</a>.</p>',
    '        <p>Run a listed program, school PTO or community site? You can add a free <a href="/link-to-us/">Find us on Knox Kids Sports &amp; Clubs badge or link</a> to your website.</p>',
    "        <p>Affiliate links: we may earn a commission from qualifying purchases at no extra cost to you. As an Amazon Associate I earn from qualifying purchases.</p>",
    "      </section>",
    '      <section aria-labelledby="about-contact">',
    '        <h2 id="about-contact">Contact and corrections</h2>',
    "        <p>See something out of date, or have a question? Email " + contact + " to tell us what needs to change.</p>",
    '        <p class="offer-actions"><a class="btn" href="mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent("Question or correction - " + SITE_NAME) + '">Email us</a> <a class="btn btn-outline" href="/">Find programs</a></p>',
    "      </section>",
    "    </div>",
    "  </div>",
    "  </main>",
    "",
    footerHtml(),
    "</body>",
    "</html>",
    ""
  ].join("\n");
  fs.mkdirSync(path.join(ROOT, "about"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "about", "index.html"), html);
  console.log("wrote about/index.html");
}

// /link-to-us/: badge and link snippets for listed programs, PTAs and local sites (approved Dec 29, 2026).
const LINK_PATH = "/link-to-us/";
const LINK_CREATED = "2026-12-29";
const BADGE_W = 280;
const BADGE_H = 68;

function buildLinkToUsPage() {
  const url = SITE + LINK_PATH;
  const title = "Link to Us: Free Badge for Programs | " + SITE_NAME;
  const description = "Add a free \u201cFind us on Knox Kids Sports & Clubs\u201d badge or text link to your program, school or community website. Copy-paste HTML and badge downloads.";
  const crumbs = [{ name: "Home", path: "/" }, { name: "Link to Us", path: LINK_PATH }];
  const badge1x = SITE + "/img/badge/find-us-on-knox-kids-sports.png";
  const badge2x = SITE + "/img/badge/find-us-on-knox-kids-sports@2x.png";
  const badgeSvg = SITE + "/img/badge/find-us-on-knox-kids-sports.svg";
  const imgTag = '<img src="' + badge1x + '" srcset="' + badge1x + ' 1x, ' + badge2x + ' 2x" width="' + BADGE_W + '" height="' + BADGE_H + '" alt="Find us on Knox Kids Sports &amp; Clubs">';
  const homeSnippet = '<a href="' + SITE + '/">\n  ' + imgTag + '\n</a>';
  const listingSnippet = '<a href="' + SITE + '/programs/your-program-name/">\n  ' + imgTag + '\n</a>';
  const textHome = '<a href="' + SITE + '/">Find us on Knox Kids Sports &amp; Clubs</a>';
  const textListing = '<a href="' + SITE + '/programs/your-program-name/">Find us on Knox Kids Sports &amp; Clubs</a>';
  const page = {
    "@type": "WebPage",
    "@id": url + "#page",
    url: url,
    name: "Link to " + SITE_NAME,
    description: description,
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", "@id": SITE + "/#website", name: SITE_NAME, url: SITE + "/" },
    about: { "@id": SITE + "/#organization" },
    publisher: { "@id": SITE + "/#organization" },
    primaryImageOfPage: { "@type": "ImageObject", url: badge2x, width: BADGE_W * 2, height: BADGE_H * 2 }
  };
  const html = [
    headHtml({
      title: title, description: description, url: url,
      jsonLd: [{ "@context": "https://schema.org", "@graph": [page] }, breadcrumbJsonLd(crumbs, "Link to Us breadcrumb")]
    }),
    "<body>",
    siteHeader().replace("Skip to listings", "Skip to content"),
    '  <main id="main-content">',
    '  <section class="hero hero-page">',
    '    <div class="wrap">',
    '      <p class="eyebrow">For programs, schools and community sites</p>',
    "      <h1>Link to Knox Kids Sports &amp; Clubs</h1>",
    '      <p class="lead">Is your program listed here? Add a small free badge or a text link to your website so families can find you, and other local programs, in one place.</p>',
    "    </div>",
    "  </section>",
    "",
    '  <div class="wrap" id="results" tabindex="-1">',
    breadcrumbHtml(crumbs),
    '    <div class="about-content link-content">',
    '      <section aria-labelledby="link-badge">',
    '        <h2 id="link-badge">The badge</h2>',
    '        <p class="badge-preview"><img src="/img/badge/find-us-on-knox-kids-sports.svg" width="' + BADGE_W + '" height="' + BADGE_H + '" alt="Find us on Knox Kids Sports &amp; Clubs badge"></p>',
    '        <p>Download: <a href="/img/badge/find-us-on-knox-kids-sports.png" download>PNG</a> (' + BADGE_W + ' &times; ' + BADGE_H + ') &middot; <a href="/img/badge/find-us-on-knox-kids-sports@2x.png" download>PNG for sharp screens</a> (' + (BADGE_W * 2) + ' &times; ' + (BADGE_H * 2) + ') &middot; <a href="/img/badge/find-us-on-knox-kids-sports.svg" download>SVG</a></p>',
    "        <p>Please use the badge as it is, without changing its colors or wording.</p>",
    "      </section>",
    '      <section aria-labelledby="link-home">',
    '        <h2 id="link-home">Badge linking to our homepage</h2>',
    "        <p>Copy this code and paste it into your website where you want the badge to appear.</p>",
    '        <label class="snippet-label" for="snippet-home">HTML for the badge</label>',
    '        <textarea class="snippet" id="snippet-home" readonly rows="4" spellcheck="false">' + esc(homeSnippet) + "</textarea>",
    "      </section>",
    '      <section aria-labelledby="link-listing">',
    '        <h2 id="link-listing">Badge linking to your own listing</h2>',
    "        <p>To send families straight to your program&#39;s page on our site, use this version and change <code>your-program-name</code> to your listing&#39;s address. To find it, search for your program on <a href=\"/\">the homepage</a> and open its page; the address in your browser looks like <code>" + SITE + "/programs/your-program-name/</code>. Copy that address and paste it in place of the example.</p>",
    '        <label class="snippet-label" for="snippet-listing">HTML for the badge, linking to your listing</label>',
    '        <textarea class="snippet" id="snippet-listing" readonly rows="4" spellcheck="false">' + esc(listingSnippet) + "</textarea>",
    "      </section>",
    '      <section aria-labelledby="link-text">',
    '        <h2 id="link-text">Prefer a plain text link?</h2>',
    "        <p>A short text link works well in a footer, a resources page or a newsletter.</p>",
    '        <label class="snippet-label" for="snippet-text">HTML for a text link to our homepage</label>',
    '        <textarea class="snippet" id="snippet-text" readonly rows="2" spellcheck="false">' + esc(textHome) + "</textarea>",
    '        <label class="snippet-label" for="snippet-text-listing">HTML for a text link to your listing</label>',
    '        <textarea class="snippet" id="snippet-text-listing" readonly rows="2" spellcheck="false">' + esc(textListing) + "</textarea>",
    "      </section>",
    '      <section aria-labelledby="link-help">',
    '        <h2 id="link-help">Questions?</h2>',
    '        <p>If you need help adding the badge, or want us to send you your listing&#39;s address, email <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>. Not listed yet? <a href="/add-your-program/">Add your program for free</a>.</p>',
    '        <p class="offer-actions"><a class="btn" href="mailto:' + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Link to us - " + SITE_NAME) + '">Email us</a> <a class="btn btn-outline" href="/about/">About this directory</a></p>',
    "      </section>",
    "    </div>",
    "  </div>",
    "  </main>",
    "",
    footerHtml(),
    "</body>",
    "</html>",
    ""
  ].join("\n");
  fs.mkdirSync(path.join(ROOT, "link-to-us"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "link-to-us", "index.html"), html);
  console.log("wrote link-to-us/index.html");
}

function md(value) {
  return cleanText(value)
    .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, (email) => email === CONTACT_EMAIL ? email : "")
    .replace(/([\\\[\]])/g, "\\$1")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function mdUrl(url) {
  return String(url).replace(/ /g, "%20").replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/</g, "%3C").replace(/>/g, "%3E");
}
function mdLink(label, url, note) {
  return "- [" + md(label) + "](" + mdUrl(url) + ")" + (note ? ": " + note : "");
}
function decodeHtml(value) {
  return String(value)
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function buildLlmsFiles(listings) {
  const combos = buildCombos(listings);
  const areas = PAGES.filter((p) => p.group === "area");
  const count = (n) => n + (n === 1 ? " program" : " programs");
  const intro = [
    "# " + SITE_NAME,
    "",
    "> " + SITE_NAME + " is a free, independent, family-run directory of " + count(listings.length) +
      " for kids in Knoxville and East Tennessee, including youth sports leagues, classes, clubs and camps. Parents can filter by age, activity, season and area.",
    "",
    "Listings are checked against official program sources. Families register directly with each program on its official website. Program ages, dates and fees change, so confirm current details with the program before registering.",
    "",
    (REGS_UPDATED ? "Registration info last checked: " + longDate(REGS_UPDATED) + ". " : "") +
      "Current registration status is on the Sign-ups Open Now page.",
    "",
    "The directory is free for families and regular listings are free. Featured programs, private coach spots and affiliate links are labeled. Contact: " + CONTACT_EMAIL + "."
  ];

  const out = intro.concat([""]);
  const section = (heading, items) => {
    if (!items.length) return;
    out.push("## " + heading, "");
    out.push(...items, "");
  };
  section("Start here", [
    mdLink("All programs", SITE + "/", "Search the full directory and filter by age, activity, season and area. Example filtered search: " + SITE + deepLink([["activity", "Soccer"], ["area", "Farragut"]])),
    mdLink("Sign-ups Open Now", SITE + "/sign-ups/", "Programs with registration currently open or opening soon, with verified deadlines."),
    mdLink("About " + SITE_NAME, SITE + ABOUT_PATH, "Who runs the directory, the area covered, and how listings are checked and updated.")
  ]);

  const hub = (p) => {
    const matches = listings.filter(p.match);
    const seasons = seasonList(matches);
    return mdLink(p.h1, SITE + "/" + p.slug + "/", count(matches.length) +
      (seasons.length ? "; seasons: " + seasons.join(", ") : "") + ".");
  };
  section("Sports and activities", PAGES.filter((p) => p.group === "activity").map(hub));
  section("Areas and towns", areas.map(hub));
  section("Seasons and ages", PAGES.filter((p) => p.group !== "activity" && p.group !== "area").map(hub));

  const guideDir = path.join(ROOT, "guides");
  const guides = [];
  if (fs.existsSync(path.join(guideDir, "index.html"))) {
    guides.push(mdLink("All guides", SITE + "/guides/", "Local guides for Knoxville parents."));
    fs.readdirSync(guideDir).sort().forEach((d) => {
      const f = path.join(guideDir, d, "index.html");
      if (!fs.existsSync(f) || !fs.statSync(f).isFile()) return;
      const h = fs.readFileSync(f, "utf8");
      if (/<meta name="robots" content="[^"]*noindex/i.test(h)) return;
      const m = h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      if (m) guides.push(mdLink(decodeHtml(m[1]), SITE + "/guides/" + d + "/"));
    });
  }
  section("Guides", guides);
  section("For coaches and program organizers", [
    mdLink("Link to us", SITE + LINK_PATH, "Free badge and text link for listed programs, schools and community sites."),
    mdLink("Add your program for free", SITE + "/add-your-program/", "Submit a youth sports program, club, camp or activity. Every submission is reviewed against the official website."),
    mdLink("Private coaches and featured programs", SITE + OFFER_PATH, "Free for 3 months, then $25 per month for a private coach spot or $40 per month for a Featured program. No contract and no card needed to start.")
  ]);
  section("Optional", [
    mdLink("Full program directory", SITE + "/llms-full.txt", "Plain-text details for all " + count(listings.length) + ", including verified registration dates, plus links to " + combos.length + " pages that combine a town and a sport."),
    mdLink("Weekend Quest", "https://weekend.knoxkidsports.com/", "Weekend family adventures in the Knoxville area."),
    mdLink("XML sitemap", SITE + "/sitemap.xml", "Complete list of indexable pages.")
  ]);

  const full = intro.concat([""]);
  full.push("## All programs", "");
  full.push("Registration details below are included only for current or upcoming registration windows verified on official sources. Contact details and updates are on each program page and on the program's official website.", "");
  const llmsRegs = loadRegs();
  const areaName = (a) => a === "City" ? "Knoxville City & South Knoxville" : (AREA_TOWN[a] || a);
  const sentence = (label, value) => label + md(value).replace(/\.+$/, "") + ".";
  listings.forEach((item) => {
    const facts = [];
    if (item.featured) facts.push("Featured program.");
    if (item.activities && item.activities.length) facts.push(sentence("Activities: ", item.activities.map((a) => a === "Other" ? "Other clubs and activities" : activityLabel(a)).join(", ")));
    if (item.ageDisplay) facts.push(sentence("Ages: ", String(item.ageDisplay).replace(/^Ages\s+(?=\d)/i, "")));
    if (item.areas && item.areas.length) facts.push(sentence("Areas: ", item.areas.map(areaName).join(", ")));
    if (item.seasonDisplay) facts.push(sentence("Season: ", item.seasonDisplay));
    const registration = staticRegistration(llmsRegs[item.id]);
    if (registration) {
      const reg = llmsRegs[item.id];
      let text = "Registration" + (reg.season ? " (" + md(reg.season) + ")" : "") + ": " + md(registration.line.replace(/^Registration /, "")) + ".";
      if (reg.note) text += " " + endSentence(md(reg.note));
      if (registration.checked) text += " Registration checked " + registration.checked + ".";
      facts.push(text);
    }
    if (item.location) facts.push(sentence("Location: ", item.location));
    if (item.description) {
      const d = md(item.description);
      if (d) facts.push(/[.!?]$/.test(d) ? d : d + ".");
    }
    const official = safeUrl(item.website);
    if (official) facts.push("[Official website](" + mdUrl(official) + ")");
    full.push(mdLink(item.name, SITE + "/programs/" + item.id + "/", facts.join(" ")));
  });
  full.push("");
  if (combos.length) {
    full.push("## Town and sport pages", "");
    combos.forEach((c) => {
      const phrase = ACTIVITY_PHRASE[c.activity.filter[1]] || c.activity.name;
      full.push(mdLink(phrase + " in " + placeName(c.area) + ", TN", SITE + "/" + c.slug + "/", count(c.matches.length) + "."));
    });
    full.push("");
  }

  fs.writeFileSync(path.join(ROOT, "llms.txt"), out.join("\n"));
  fs.writeFileSync(path.join(ROOT, "llms-full.txt"), full.join("\n"));
  console.log("wrote llms.txt and llms-full.txt");

  // Keep the homepage's visible dates in sync with the verified registration data.
  if (REGS_UPDATED) {
    const file = path.join(ROOT, "index.html");
    const html = fs.readFileSync(file, "utf8");
    const short = new Date(REGS_UPDATED + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
    const next = html
      .replace(/<span id="last-reviewed">[\s\S]*?<\/span>/, '<span id="last-reviewed"><time datetime="' + esc(REGS_UPDATED) + '">' + esc(longDate(REGS_UPDATED)) + "</time></span>")
      .replace(/<p class="hero-trust">[\s\S]*?<\/p>/, (block) => block.replace(/Updated [A-Z][a-z]{2} \d{1,2}, \d{4}/, "Updated " + short));
    if (next !== html) fs.writeFileSync(file, next);
  }
}

function main() {
  const listings = loadListings();
  const sponsors = loadSponsors();
  const combos = buildCombos(listings);
  const seen = new Set();
  PAGES.forEach((page) => {
    if (seen.has(page.slug)) throw new Error("Duplicate slug " + page.slug);
    seen.add(page.slug);
    const dir = path.join(ROOT, page.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), buildPage(page, listings, sponsors, combos));
    console.log("wrote " + page.slug + "/index.html (" + listings.filter(page.match).length + " programs)");
  });

  // Remove combo folders that no longer qualify (only folders this script created: <area>/<activity>/index.html).
  const comboSlugs = new Set(combos.map((c) => c.slug));
  PAGES.filter((p) => p.group === "area").forEach((A) => {
    PAGES.filter((p) => p.group === "activity").forEach((B) => {
      const slug = A.slug + "/" + B.slug;
      const dir = path.join(ROOT, A.slug, B.slug);
      if (!comboSlugs.has(slug) && fs.existsSync(path.join(dir, "index.html"))) {
        fs.rmSync(path.join(dir, "index.html"));
        try { fs.rmdirSync(dir); } catch (e) { /* not empty: leave it */ }
        console.log("removed stale combo " + slug + "/");
      }
    });
  });
  combos.forEach((combo) => {
    const dir = path.join(ROOT, combo.area.slug, combo.activity.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), buildComboPage(combo, combos, sponsors));
  });
  console.log("wrote " + combos.length + " town + sport combo pages");

  buildOfferPage();
  buildAboutPage(listings);
  buildLinkToUsPage();

  fs.mkdirSync(path.join(ROOT, "my-programs"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "my-programs", "index.html"), buildMyProgramsPage());
  console.log("wrote my-programs/index.html (noindex, not in sitemap)");

  const programIds = buildProgramPages(listings, sponsors, combos);
  const sitemap = buildSitemap(combos, programIds);
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap.xml);
  console.log("wrote sitemap.xml (" + sitemap.count + " URLs)");
}

main();
// Sign-ups page, Add your program page, the index.html form and their sitemap entries.
require("./build-signup-pages").build({ headHtml, siteHeader, footerHtml, breadcrumbHtml, breadcrumbJsonLd });
// 2027 seasonal + gear guides (/guides/), their sitemap entries, guide callouts and Guides nav links.
require("./build-guides").build({ headHtml, siteHeader, footerHtml, breadcrumbHtml, breadcrumbJsonLd });
updateHomeFaq(loadListings());
buildLlmsFiles(loadListings());
require("./sitemap-lastmod").finalizeSitemap(ROOT, SITE);
