/**
 * Knox Kids Sports & Clubs – area + sport banner sponsors
 * ------------------------------------------------------------
 * Controls the banner shown at the top of each AREA:
 *   - on the homepage, when a visitor picks an Area in the filter bar
 *   - on the 19 static area landing pages (e.g. /oak-ridge/, /powell/)
 *
 * If an active, in-date paid sponsor exists for that area in "areaSponsors",
 * the "Local Sponsor" banner is shown. Otherwise the fallback
 * "defaultGearBanner" (Dick's Sporting Goods, Academy Sports + Outdoors,
 * Amazon) is shown, with a subtle "Sponsor [Area] →" link.
 *
 * Loaded in the browser as window.KNOX_SPONSORS, and by
 * scripts/build-seo-pages.js (via Node's vm) the same way data/listings.js is.
 * After editing this file, run:  node scripts/build-seo-pages.js
 * so the static area pages pick up the change.
 *
 * The same banner system also runs per SPORT / ACTIVITY (15 categories):
 *   - on the homepage, when a visitor picks an Activity (alone or together with an Area)
 *   - on the 15 static activity landing pages (e.g. /soccer/, /baseball-softball/)
 * Priority on the homepage: paid area sponsor > paid sport sponsor (sportSponsors) >
 * sport-specific gear banner (sportGearBanners) > area gear banner (defaultGearBanner).
 *
 * Area values (must match exactly):
 *   West Knox | Farragut | North Knox | East Knox | City | Maryville | Alcoa |
 *   Oak Ridge | Powell | Clinton | Sevierville | Mascot | Strawberry Plains | Corryton |
 *   Blaine | Dandridge | Jefferson City | Morristown | Newport
 *
 * Activity values (must match exactly):
 *   Soccer | Baseball/Softball | Basketball | Flag Football | Lacrosse | Hockey | Martial Arts |
 *   Swimming | Dance | Gymnastics | Scouts | Parks & Rec | Golf | Cheer | Outdoors | Other
 */
(function (root) {
  "use strict";

  // ---- Affiliate settings (fill these in once your affiliate accounts are approved) ----
  // AMAZON: paste your Amazon Associates tracking ID (looks like "knoxkidssports-20"). Every Amazon link
  // on the site then automatically gets "&tag=<amazonTag>", gets rel="sponsored noopener noreferrer",
  // and the banner shows Amazon's required line "As an Amazon Associate I earn from qualifying purchases."
  //
  // DICK'S (CJ Affiliate) and ACADEMY (Impact): once approved, either
  //   (a) paste each network's deep-link prefix below. The destination URL is URL-encoded and appended, e.g.
  //         dicksDeepLinkPrefix:   "https://www.anrdoezrs.net/click-<PID>-<AID>?url="
  //         academyDeepLinkPrefix: "https://academy.sjv.io/c/<ID>/<ID>/<ID>?u="
  //       (copy the exact prefix from the network's deep-link generator, ending where the destination URL goes), or
  //   (b) give an individual retailer in a banner below its own tracked link:
  //         { name: "Dick's Sporting Goods", tagline: "...", url: "https://www.dickssportinggoods.com/...",
  //           affiliateUrl: "https://tracked-link-from-network.example/..." }
  //       (a retailer with an affiliateUrl is treated as an affiliate link automatically), or
  //   (c) paste tracked links straight into "url" and set isAffiliate: true on that banner / retailer.
  // Affiliate links automatically get rel="sponsored noopener noreferrer" plus an FTC disclosure line.
  var affiliateConfig = {
    amazonTag: "knoxkidsports-20",
    dicksDeepLinkPrefix: "",
    academyDeepLinkPrefix: ""
  };

  var sponsors = {
    affiliateConfig: affiliateConfig,

    // ---- Paid local area sponsors ----
    // Empty for now. To add a paid sponsor, copy the example below into the
    // array (remove the leading "// " on each line) and fill in the details.
    // The first active, in-date sponsor listed for an area is the one shown.
    //
    // areaSponsors: [
    //   {
    //     area: "Oak Ridge",                               // one of the 19 area values above
    //     businessName: "Example Family Dentistry",
    //     headline: "Gentle dental care for young athletes in Oak Ridge",
    //     logoUrl: "assets/sponsors/example-logo.png",     // optional; PNG/SVG, roughly 240x120. Leave "" for none
    //     ctaLabel: "Book a Visit",                        // optional; defaults to "Learn More"
    //     url: "https://example.com/",                     // https link the banner opens
    //     startDate: "2027-01-01",                         // optional; YYYY-MM-DD, inclusive
    //     endDate: "2027-03-31",                           // optional; YYYY-MM-DD, inclusive
    //     active: true                                     // set false to pause without deleting
    //   }
    // ],
    areaSponsors: [],

    // ---- Paid sport / activity sponsors ----
    // Empty for now. A paid sport sponsor replaces that sport's gear banner (but never an active paid
    // AREA sponsor) on the homepage Activity filter and on the sport's static page (e.g. /soccer/).
    // The first active, in-date sponsor listed for an activity is the one shown.
    //
    // sportSponsors: [
    //   {
    //     activity: "Soccer",                              // one of the 15 activity values above, e.g. "Baseball/Softball"
    //     businessName: "Example Soccer Shop",
    //     headline: "Cleats, goalie gloves, and team orders for Knoxville soccer families",
    //     logoUrl: "assets/sponsors/example-logo.png",     // optional; PNG/SVG, roughly 240x120. Leave "" for none
    //     ctaLabel: "Shop Now",                            // optional; defaults to "Learn More"
    //     url: "https://example.com/",                     // https link the banner opens
    //     startDate: "2027-01-01",                         // optional; YYYY-MM-DD, inclusive
    //     endDate: "2027-03-31",                           // optional; YYYY-MM-DD, inclusive
    //     active: true                                     // set false to pause without deleting
    //   }
    // ],
    sportSponsors: [],

    // ---- Fallback banner for areas without a paid sponsor (and for sports with no entry below) ----
    defaultGearBanner: {
      label: "Youth Sports Gear",
      headline: "Need cleats, balls, or practice gear for the season?",
      // AFFILIATE LINKS: these are plain retailer links today, so isAffiliate is false.
      // Once affiliate / referral links are added to the retailer "url" values below,
      // set isAffiliate: true. The banner will then automatically:
      //   - add "sponsored" to each retailer link's rel attribute, and
      //   - show a short FTC affiliate disclosure under the retailer buttons.
      isAffiliate: false,
      affiliateDisclosure: "Affiliate links: we may earn a commission from qualifying purchases at no extra cost to you.",
      retailers: [
        {
          name: "Dick's Sporting Goods",
          tagline: "Youth cleats & gear",
          url: "https://www.dickssportinggoods.com/f/kids"
        },
        {
          name: "Academy Sports + Outdoors",
          tagline: "Kids sports equipment",
          url: "https://www.academy.com/c/kids/kids-sports"
        },
        {
          name: "Amazon",
          tagline: "Youth sports essentials",
          url: "https://www.amazon.com/s?k=youth+sports+gear"
        }
      ]
    },

    // ---- Sport-specific gear banners (keyed by the exact activity value) ----
    // Each links to a real category / search page at Dick's Sporting Goods, Academy Sports + Outdoors and
    // Amazon (all verified working). Affiliate behaviour is controlled by affiliateConfig above, or by
    // isAffiliate / affiliateUrl on a banner or retailer. Edit taglines and URLs freely.
    sportGearBanners: {
      "Soccer": {
        label: "Youth Sports Gear",
        headline: "Soccer cleats, shin guards & balls for your young player, plus more gear for the season.",
        retailers: [
          // SoccerGarage.com: CJ Affiliate partner (approved Dec 14, 2026, 7% per sale). Homepage text link only;
          // this advertiser does not allow deep links. Featured first in the soccer gear banners.
          {
            name: "SoccerGarage.com",
            tagline: "Soccer cleats, shin guards & balls",
            url: "https://www.jdoqocy.com/click-101958197-10479704",
            isAffiliate: true,
            featured: true,
            rel: "sponsored nofollow noopener"
          },
          { name: "Dick's Sporting Goods", tagline: "Kids' soccer cleats", url: "https://www.dickssportinggoods.com/f/soccer-cleats-for-kids" },
          { name: "Academy Sports + Outdoors", tagline: "Kids' soccer gear & packages", url: "https://www.academy.com/c/kids/kids-sports/kids-soccer" },
          { name: "Amazon", tagline: "Soccer starter kits & goals", url: "https://www.amazon.com/s?k=youth+soccer+gear+shin+guards" }
        ]
      },
      "Baseball/Softball": {
        label: "Youth Sports Gear",
        headline: "Gloves, bats, batting gloves, and helmets for the diamond.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Youth baseball apparel & equipment", url: "https://www.dickssportinggoods.com/f/youth-baseball-apparel-equipment" },
          { name: "Academy Sports + Outdoors", tagline: "Youth baseball gear", url: "https://www.academy.com/c/kids/kids-sports/youth-baseball-gear" },
          { name: "Amazon", tagline: "Youth bats, gloves & T-ball sets", url: "https://www.amazon.com/s?k=youth+baseball+softball+gear+glove+bat" }
        ]
      },
      "Basketball": {
        label: "Youth Sports Gear",
        headline: "Shoes, balls, and gear for rec league and driveway practice.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Youth basketball gear", url: "https://www.dickssportinggoods.com/f/youth-basketball-gear" },
          { name: "Academy Sports + Outdoors", tagline: "Kids' basketball gear & accessories", url: "https://www.academy.com/c/kids/kids-sports/kids-basketball" },
          { name: "Amazon", tagline: "Youth basketballs & hoops", url: "https://www.amazon.com/s?k=youth+basketball+gear+ball" }
        ]
      },
      "Flag Football": {
        label: "Youth Sports Gear",
        headline: "Flag belts, footballs, and cleats for flag football season.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Flag football belts", url: "https://www.dickssportinggoods.com/f/flag-football-belts" },
          { name: "Academy Sports + Outdoors", tagline: "Flag football sets & gear", url: "https://www.academy.com/c/sports/football/flag-football-sets" },
          { name: "Amazon", tagline: "Youth flag football sets", url: "https://www.amazon.com/s?k=youth+flag+football+set+belts" }
        ]
      },
      "Lacrosse": {
        label: "Youth Sports Gear",
        headline: "Sticks, pads, helmets, and gloves to get started in lacrosse.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Youth lacrosse equipment & gear", url: "https://www.dickssportinggoods.com/f/youth-lacrosse-gear-equipment" },
          { name: "Academy Sports + Outdoors", tagline: "Lacrosse gear & sticks", url: "https://www.academy.com/c/sports/lacrosse" },
          { name: "Amazon", tagline: "Youth lacrosse starter sets", url: "https://www.amazon.com/s?k=youth+lacrosse+starter+set" }
        ]
      },
      "Hockey": {
        label: "Youth Sports Gear",
        headline: "Skates, sticks, and protective gear for ice and roller hockey.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Kids' hockey protective gear", url: "https://www.dickssportinggoods.com/f/shop-youth-hockey-protective-gear" },
          { name: "Academy Sports + Outdoors", tagline: "Hockey gear & equipment", url: "https://www.academy.com/c/sports/hockey" },
          { name: "Amazon", tagline: "Youth hockey sticks & gear", url: "https://www.amazon.com/s?k=youth+hockey+gear+stick" }
        ]
      },
      "Martial Arts": {
        label: "Youth Sports Gear",
        headline: "Uniforms, belts, sparring gear, and training equipment.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Boxing & MMA training gear", url: "https://www.dickssportinggoods.com/f/martial-arts" },
          { name: "Academy Sports + Outdoors", tagline: "MMA gear & equipment", url: "https://www.academy.com/c/sports/mma-gear-equipment" },
          { name: "Amazon", tagline: "Kids' karate & martial arts uniforms", url: "https://www.amazon.com/s?k=kids+martial+arts+uniform+sparring+gear" }
        ]
      },
      "Swimming": {
        label: "Youth Sports Gear",
        headline: "Goggles, swimsuits, and swim bags for lessons and swim team.",
        retailers: [
          // Destira: CJ Affiliate partner (approved Dec 15, 2026, 12% content commission). Deep link to its swim collection.
          // Featured first in the swim gear banners. Text-only button (no Destira logos or images).
          {
            name: "Destira",
            tagline: "Girls' swimsuits & swim team suits",
            url: "https://www.jdoqocy.com/click-101958197-15736292?url=https%3A%2F%2Fdestira.com%2Fcollections%2Fall-swim",
            isAffiliate: true,
            featured: true,
            rel: "sponsored nofollow noopener"
          },
          { name: "Dick's Sporting Goods", tagline: "Kids' swimwear", url: "https://www.dickssportinggoods.com/f/kids-swimwear" },
          { name: "Academy Sports + Outdoors", tagline: "Kids' swim goggles", url: "https://www.academy.com/c/home-backyard/pools/swim-goggles--1/kids-goggles" },
          { name: "Amazon", tagline: "Kids' swim goggles & swimsuits", url: "https://www.amazon.com/s?k=kids+swim+goggles+swimsuit" }
        ]
      },
      "Dance": {
        label: "Youth Sports Gear",
        headline: "Dancewear, shoes, and bags for the studio and recital season.",
        retailers: [
          // Destira: CJ Affiliate partner (approved Dec 15, 2026, 12% content commission). Deep link to its dancewear collection.
          // Featured first in the dance gear banners. Text-only button (no Destira logos or images).
          {
            name: "Destira",
            tagline: "Leotards, tights & dancewear for your young dancer",
            url: "https://www.anrdoezrs.net/click-101958197-15736292?url=https%3A%2F%2Fdestira.com%2Fcollections%2Fdance-wear",
            isAffiliate: true,
            featured: true,
            rel: "sponsored nofollow noopener"
          },
          { name: "Dick's Sporting Goods", tagline: "Dancewear", url: "https://www.dickssportinggoods.com/f/dancewear" },
          { name: "Academy Sports + Outdoors", tagline: "Dance + gymnastics gear", url: "https://www.academy.com/c/sports/dance-and-gymnastics" },
          { name: "Amazon", tagline: "Kids' dance shoes & leotards", url: "https://www.amazon.com/s?k=girls+dance+shoes+leotard" }
        ]
      },
      "Gymnastics": {
        label: "Youth Sports Gear",
        headline: "Leotards, grips, and gear for gymnastics and tumbling classes.",
        retailers: [
          // Destira: CJ Affiliate partner (approved Dec 15, 2026). Deep link to its leotard collection.
          // Featured first in the gymnastics gear banners. Text-only button (no Destira logos or images).
          {
            name: "Destira",
            tagline: "Gymnastics leotards for girls & toddlers",
            url: "https://www.kqzyfj.com/click-101958197-15736292?url=https%3A%2F%2Fdestira.com%2Fcollections%2Fleotard",
            isAffiliate: true,
            featured: true,
            rel: "sponsored nofollow noopener"
          },
          { name: "Dick's Sporting Goods", tagline: "Dancewear", url: "https://www.dickssportinggoods.com/f/dancewear" },
          { name: "Academy Sports + Outdoors", tagline: "Dance + gymnastics gear", url: "https://www.academy.com/c/sports/dance-and-gymnastics" },
          { name: "Amazon", tagline: "Kids' dance shoes & leotards", url: "https://www.amazon.com/s?k=girls+dance+shoes+leotard" }
        ]
      },
      "Scouts": {
        label: "Youth Sports Gear",
        headline: "Camping, hiking, and outdoor gear for troop adventures.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Kids' camping & hiking gear", url: "https://www.dickssportinggoods.com/f/kids-camping-hiking-gear" },
          { name: "Academy Sports + Outdoors", tagline: "Camping & hiking gear", url: "https://www.academy.com/c/outdoors/camping-hiking" },
          { name: "Amazon", tagline: "Scout camping & backpacking gear", url: "https://www.amazon.com/s?k=kids+scout+camping+gear" }
        ]
      },
      "Parks & Rec": {
        label: "Youth Sports Gear",
        headline: "Athletic shoes, balls, and play gear for rec league season.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Kids' athletic shoes", url: "https://www.dickssportinggoods.com/f/youth-athletic-shoes" },
          { name: "Academy Sports + Outdoors", tagline: "Kids' sports gear", url: "https://www.academy.com/c/kids/kids-sports" },
          { name: "Amazon", tagline: "Kids' outdoor sports & games", url: "https://www.amazon.com/s?k=kids+outdoor+sports+games+rec+league" }
        ]
      },
      "Golf": {
        label: "Youth Sports Gear",
        headline: "Junior clubs, sets, and gear for young golfers.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Kids' golf clubs", url: "https://www.dickssportinggoods.com/f/shop-youth-golf-equipment" },
          { name: "Academy Sports + Outdoors", tagline: "Junior & kids' golf clubs and sets", url: "https://www.academy.com/c/kids/kids-sports/kids-golf/junior-clubs" },
          { name: "Amazon", tagline: "Junior golf club sets", url: "https://www.amazon.com/s?k=junior+golf+clubs+set+kids" }
        ]
      },
      "Cheer": {
        label: "Youth Sports Gear",
        headline: "Cheer shoes, apparel, and accessories for the squad.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Cheer shoes", url: "https://www.dickssportinggoods.com/f/shop-cheerleading-shoes" },
          { name: "Academy Sports + Outdoors", tagline: "Cheerleading apparel & gear", url: "https://www.academy.com/c/sports/cheerleading" },
          { name: "Amazon", tagline: "Youth cheer shoes & uniforms", url: "https://www.amazon.com/s?k=youth+cheer+shoes+uniform" }
        ]
      },
      "Outdoors": {
        label: "Youth Sports Gear",
        headline: "Fishing poles, tackle, and outdoor gear for nature days and camp.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Kids' fishing gear", url: "https://www.dickssportinggoods.com/f/kids-fishing" },
          { name: "Academy Sports + Outdoors", tagline: "Kids' fishing poles & combos", url: "https://www.academy.com/c/outdoors/fishing/kids-fishing-gear" },
          { name: "Amazon", tagline: "Kids' fishing poles & tackle", url: "https://www.amazon.com/s?k=kids+fishing+pole+tackle+box" }
        ]
      },
      "Other": {
        label: "Youth Sports Gear",
        headline: "Backpacks, activewear, and supplies for clubs and after-school activities.",
        retailers: [
          { name: "Dick's Sporting Goods", tagline: "Backpacks & bags", url: "https://www.dickssportinggoods.com/f/backpacks" },
          { name: "Academy Sports + Outdoors", tagline: "Kids' clothing & activewear", url: "https://www.academy.com/c/kids/kids-clothing" },
          { name: "Amazon", tagline: "STEM kits & art supplies", url: "https://www.amazon.com/s?k=kids+STEM+kits+art+supplies" }
        ]
      }
    }
  };

  // ---- Helpers ----
  // "YYYY-MM-DD" for a moment, in Knoxville local time (America/New_York), so a sponsor's
  // start/end dates follow the Eastern calendar day for visitors and for the static build alike.
  function dayKey(date) {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
    } catch (e) {
      var pad = function (n) { return (n < 10 ? "0" : "") + n; };
      return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
    }
  }

  // Normalize a "YYYY-MM-DD" value. Returns null if missing/invalid.
  function parseDay(value) {
    if (!value) return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value).trim());
    return m ? m[0] : null;
  }

  // True when the sponsor is marked active (or has no "active" flag) and today
  // falls within its optional startDate / endDate window (inclusive).
  sponsors.isSponsorActive = function (sponsor, now) {
    if (!sponsor || sponsor.active === false) return false;
    if (!(sponsor.area || sponsor.activity) || !sponsor.businessName || !sponsor.url) return false;
    var today = dayKey(now instanceof Date ? now : new Date());
    var start = parseDay(sponsor.startDate);
    var end = parseDay(sponsor.endDate);
    if (start && today < start) return false;
    if (end && today > end) return false;
    return true;
  };

  // Returns the active paid sponsor for an area, or null (show the fallback banner).
  sponsors.getAreaSponsor = function (area, now) {
    if (!area) return null;
    var list = sponsors.areaSponsors || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].area === area && sponsors.isSponsorActive(list[i], now)) return list[i];
    }
    return null;
  };

  // Returns the active paid sponsor for an activity (sport), or null (show the sport gear banner).
  sponsors.getSportSponsor = function (activity, now) {
    if (!activity) return null;
    var list = sponsors.sportSponsors || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].activity === activity && sponsors.isSponsorActive(list[i], now)) return list[i];
    }
    return null;
  };

  // Sport-specific gear banner for an activity, or the generic defaultGearBanner when there is none.
  sponsors.getGearBanner = function (activity) {
    var map = sponsors.sportGearBanners || {};
    if (activity && Object.prototype.hasOwnProperty.call(map, activity) && map[activity]) return map[activity];
    return sponsors.defaultGearBanner;
  };

  // ---- Display names ----
  var ACTIVITY_LABELS = { "Baseball/Softball": "Baseball & Softball", "Flag Football": "Football / Flag Football", "Other": "Clubs & Activities", "Gymnastics": "Gymnastics & Tumbling" };
  var ACTIVITY_TITLE_PHRASES = { "Parks & Rec": "Parks & Rec Programs", "Outdoors": "Outdoor Adventures", "Flag Football": "Football & Flag Football" };
  var AREA_LABELS = { "West Knox": "West Knoxville", "East Knox": "East Knoxville", "North Knox": "North Knoxville", "City": "Knoxville" };

  // Short name for buttons / email subjects: "Soccer", "Baseball & Softball", "Clubs & Activities".
  sponsors.activityLabel = function (activity) {
    return ACTIVITY_LABELS[activity] || activity;
  };
  sponsors.areaLabel = function (area) {
    return AREA_LABELS[area] || area;
  };
  // Banner title: "Gear Up for Soccer" or, with an area, "Gear Up for Oak Ridge Soccer".
  sponsors.sportBannerTitle = function (activity, area) {
    var phrase = ACTIVITY_TITLE_PHRASES[activity] || sponsors.activityLabel(activity);
    return "Gear Up for " + (area ? sponsors.areaLabel(area) + " " : "") + phrase;
  };

  // ---- Affiliate link handling ----
  var AMAZON_DISCLOSURE = "As an Amazon Associate I earn from qualifying purchases.";
  var DEFAULT_DISCLOSURE = "Affiliate links: we may earn a commission from qualifying purchases at no extra cost to you.";

  function hostOf(url) {
    var m = /^https?:\/\/([^\/?#:]+)/i.exec(String(url || ""));
    return m ? m[1].toLowerCase() : "";
  }
  function isHost(url, domain) {
    var h = hostOf(url);
    return h === domain || h.slice(-(domain.length + 1)) === "." + domain;
  }
  sponsors.isAmazonUrl = function (url) { return isHost(url, "amazon.com"); };

  // Appends "&tag=<tag>" (or "?tag=<tag>") to an Amazon URL, replacing any existing tag.
  // Returns the URL unchanged when the tag is empty/invalid or the URL is not an amazon.com link.
  sponsors.withAmazonTag = function (url, tag) {
    tag = String(tag || "").trim();
    if (!tag || !/^[A-Za-z0-9_-]+$/.test(tag) || !sponsors.isAmazonUrl(url)) return url;
    var hash = "";
    var i = url.indexOf("#");
    if (i !== -1) { hash = url.slice(i); url = url.slice(0, i); }
    url = url.replace(/([?&])tag=[^&]*&?/g, "$1").replace(/[?&]$/, "");
    return url + (url.indexOf("?") === -1 ? "?" : "&") + "tag=" + tag + hash;
  };

  // Resolves one retailer link to { name, tagline, url, isAffiliate, rel }, applying affiliateConfig.
  sponsors.resolveRetailer = function (retailer, banner) {
    var cfg = sponsors.affiliateConfig || {};
    var url = retailer.url;
    // A banner without its own isAffiliate flag inherits defaultGearBanner.isAffiliate.
    var bannerFlag = banner && banner.isAffiliate !== undefined ? banner.isAffiliate : (sponsors.defaultGearBanner || {}).isAffiliate;
    var affiliate = bannerFlag === true || retailer.isAffiliate === true;
    if (retailer.affiliateUrl) {
      url = retailer.affiliateUrl;
      affiliate = true;
    } else if (sponsors.isAmazonUrl(url)) {
      var tagged = sponsors.withAmazonTag(url, cfg.amazonTag);
      if (tagged !== url) { url = tagged; affiliate = true; }
    } else {
      var prefix = isHost(url, "dickssportinggoods.com") ? cfg.dicksDeepLinkPrefix
        : isHost(url, "academy.com") ? cfg.academyDeepLinkPrefix : "";
      if (prefix && /^https:\/\//.test(prefix)) { url = prefix + encodeURIComponent(url); affiliate = true; }
    }
    var out = {
      name: retailer.name,
      tagline: retailer.tagline || "",
      url: url,
      isAffiliate: affiliate,
      amazon: sponsors.isAmazonUrl(url),
      rel: affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer",
      featured: retailer.featured === true
    };
    // Optional per-retailer rel override (only plain rel tokens are accepted).
    if (typeof retailer.rel === "string" && /^[a-z]+( [a-z]+)*$/.test(retailer.rel.trim())) out.rel = retailer.rel.trim();
    return out;
  };

  // Resolves a whole gear banner: { label, headline, retailers[], disclosure } where disclosure is "" unless
  // at least one retailer link is an affiliate link (then it includes Amazon's required line if needed).
  sponsors.prepareGear = function (banner) {
    if (!banner) return null;
    var retailers = (banner.retailers || []).map(function (r) { return sponsors.resolveRetailer(r, banner); });
    var any = retailers.some(function (r) { return r.isAffiliate; });
    var amazon = retailers.some(function (r) { return r.isAffiliate && r.amazon; });
    var disclosure = "";
    if (any) {
      disclosure = banner.affiliateDisclosure || DEFAULT_DISCLOSURE;
      if (amazon) disclosure += " " + AMAZON_DISCLOSURE;
    }
    return { label: banner.label || "Youth Sports Gear", headline: banner.headline || "", retailers: retailers, disclosure: disclosure };
  };

  root.KNOX_SPONSORS = sponsors;
  if (typeof module !== "undefined" && module.exports) module.exports = sponsors;
})(typeof window !== "undefined" ? window : this);
