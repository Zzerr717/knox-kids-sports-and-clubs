/**
 * Knox Kids Sports & Clubs – area + sport banner sponsors
 * ------------------------------------------------------------
 * Controls the banner shown at the top of each AREA:
 *   - on the homepage, when a visitor picks an Area in the filter bar
 *   - on the 19 static area landing pages (e.g. /oak-ridge/, /powell/)
 *
 * If an active, in-date paid sponsor exists for that area in "areaSponsors",
 * the "Local Sponsor" banner is shown. Otherwise the fallback
 * "defaultGearBanner" (specific item links to active affiliate partners,
 * currently Amazon) is shown, with a subtle "Sponsor [Area] →" link.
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
      headline: "A few basics most young players need for the season.",
      // AFFILIATE LINKS: Amazon links get the Associates tag automatically. Dick's Sporting Goods and
      // Academy Sports + Outdoors stay unmonetized until approved (see the note below the retailers).
      isAffiliate: false,
      affiliateDisclosure: "Affiliate links: we may earn a commission from qualifying purchases at no extra cost to you.",
      retailers: [
          { name: "Kids' athletic shoes", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+athletic+shoes", rel: "sponsored nofollow noopener" },
          { name: "Youth sports balls", tagline: "Soccer, basketball & more, on Amazon", url: "https://www.amazon.com/s?k=youth+sports+balls", rel: "sponsored nofollow noopener" },
          { name: "Kids' water bottle & sports bag", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+water+bottle+sports+bag", rel: "sponsored nofollow noopener" }
      ],
      // PENDING AFFILIATE APPROVALS (kept here so they can be re-enabled once approved):
      // Dick's Sporting Goods (CJ Affiliate) and Academy Sports + Outdoors are not monetized yet, so their
      // buttons were removed from the active gear links in Dec 2026 and replaced with specific item links to
      // active earners (Amazon, plus SoccerGarage / Destira where they fit). To bring a store back later,
      // fill in its deep-link prefix in affiliateConfig above (or give the retailer an affiliateUrl) and add
      // an entry like one of these to a retailers list:
      //   { name: "Dick's Sporting Goods", tagline: "Youth cleats & gear", url: "https://www.dickssportinggoods.com/f/kids" }
      //   { name: "Academy Sports + Outdoors", tagline: "Kids sports equipment", url: "https://www.academy.com/c/kids/kids-sports" }
    },

    // ---- Sport-specific gear banners (keyed by the exact activity value) ----
    // Each shows 3-4 specific items a young player needs, linking to active affiliate partners:
    // Amazon item searches (tag added automatically), SoccerGarage.com (soccer) and Destira (gymnastics,
    // dance, swim; text-only links). Dick's Sporting Goods and Academy Sports + Outdoors are held back
    // until their affiliate approvals come through (see the note under defaultGearBanner).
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
          { name: "Size 3 & 4 soccer balls", tagline: "On Amazon", url: "https://www.amazon.com/s?k=youth+soccer+ball+size+3+4", rel: "sponsored nofollow noopener" },
          { name: "Youth shin guards", tagline: "On Amazon", url: "https://www.amazon.com/s?k=youth+soccer+shin+guards", rel: "sponsored nofollow noopener" },
          { name: "Youth soccer cleats", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+soccer+cleats", rel: "sponsored nofollow noopener" }
        ]
      },
      "Baseball/Softball": {
        label: "Youth Sports Gear",
        headline: "Gloves, bats, batting gloves, and helmets for the diamond.",
        retailers: [
          { name: "Youth baseball glove", tagline: "On Amazon", url: "https://www.amazon.com/s?k=youth+baseball+glove", rel: "sponsored nofollow noopener" },
          { name: "Youth bat & helmet", tagline: "Tee-ball & baseball, on Amazon", url: "https://www.amazon.com/s?k=youth+baseball+bat+batting+helmet", rel: "sponsored nofollow noopener" },
          { name: "Baseball cleats & bag", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+baseball+cleats+bat+bag", rel: "sponsored nofollow noopener" }
        ]
      },
      "Basketball": {
        label: "Youth Sports Gear",
        headline: "Shoes, balls, and gear for rec league and driveway practice.",
        retailers: [
          { name: "Youth basketball (size 5)", tagline: "On Amazon", url: "https://www.amazon.com/s?k=youth+basketball+size+5", rel: "sponsored nofollow noopener" },
          { name: "Kids' basketball shoes", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+basketball+shoes", rel: "sponsored nofollow noopener" },
          { name: "Basketball & pump", tagline: "For driveway practice, on Amazon", url: "https://www.amazon.com/s?k=basketball+pump+needle", rel: "sponsored nofollow noopener" }
        ]
      },
      "Flag Football": {
        label: "Youth Sports Gear",
        headline: "Flag belts, footballs, and cleats for flag football season.",
        retailers: [
          { name: "Youth flag football belts", tagline: "On Amazon", url: "https://www.amazon.com/s?k=youth+flag+football+belts+set", rel: "sponsored nofollow noopener" },
          { name: "Pee Wee & junior footballs", tagline: "On Amazon", url: "https://www.amazon.com/s?k=youth+football+pee+wee+junior+size", rel: "sponsored nofollow noopener" },
          { name: "Kids' football cleats", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+football+cleats", rel: "sponsored nofollow noopener" }
        ]
      },
      "Lacrosse": {
        label: "Youth Sports Gear",
        headline: "Sticks, pads, helmets, and gloves to get started in lacrosse.",
        retailers: [
          { name: "Youth lacrosse stick", tagline: "On Amazon", url: "https://www.amazon.com/s?k=youth+lacrosse+stick", rel: "sponsored nofollow noopener" },
          { name: "Youth lacrosse helmet & gloves", tagline: "On Amazon", url: "https://www.amazon.com/s?k=youth+lacrosse+helmet+gloves", rel: "sponsored nofollow noopener" },
          { name: "Lacrosse balls & bag", tagline: "On Amazon", url: "https://www.amazon.com/s?k=lacrosse+balls+bag", rel: "sponsored nofollow noopener" }
        ]
      },
      "Hockey": {
        label: "Youth Sports Gear",
        headline: "Skates, sticks, and protective gear for ice and roller hockey.",
        retailers: [
          { name: "Youth hockey stick", tagline: "On Amazon", url: "https://www.amazon.com/s?k=youth+hockey+stick", rel: "sponsored nofollow noopener" },
          { name: "Kids' hockey protective gear", tagline: "Helmet, shin & elbow pads, on Amazon", url: "https://www.amazon.com/s?k=youth+hockey+protective+gear", rel: "sponsored nofollow noopener" },
          { name: "Hockey bag & pucks", tagline: "On Amazon", url: "https://www.amazon.com/s?k=youth+hockey+bag+pucks", rel: "sponsored nofollow noopener" }
        ]
      },
      "Martial Arts": {
        label: "Youth Sports Gear",
        headline: "Uniforms, belts, sparring gear, and training equipment.",
        retailers: [
          { name: "Kids' martial arts uniform", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+martial+arts+uniform", rel: "sponsored nofollow noopener" },
          { name: "Kids' sparring gear", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+martial+arts+sparring+gear", rel: "sponsored nofollow noopener" },
          { name: "Youth mouthguard", tagline: "On Amazon", url: "https://www.amazon.com/s?k=youth+mouth+guard", rel: "sponsored nofollow noopener" }
        ]
      },
      "Swimming": {
        label: "Youth Sports Gear",
        headline: "Goggles, swimsuits, and swim bags for lessons and swim team.",
        retailers: [
          // Destira: CJ Affiliate partner (approved Dec 15, 2026, 12% content commission). Deep link to its swim collection.
          // Featured first. Text-only link (no Destira logos or images).
          {
            name: "Destira",
            tagline: "Girls' swimsuits & swim team suits",
            url: "https://www.jdoqocy.com/click-101958197-15736292?url=https%3A%2F%2Fdestira.com%2Fcollections%2Fall-swim",
            isAffiliate: true,
            featured: true,
            rel: "sponsored nofollow noopener"
          },
          { name: "Kids' swim goggles", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+swim+goggles", rel: "sponsored nofollow noopener" },
          { name: "Mesh swim bag & swim cap", tagline: "On Amazon", url: "https://www.amazon.com/s?k=mesh+swim+bag+kids+swim+cap", rel: "sponsored nofollow noopener" }
        ]
      },
      "Dance": {
        label: "Youth Sports Gear",
        headline: "Dancewear, shoes, and bags for the studio and recital season.",
        retailers: [
          // Destira: CJ Affiliate partner (approved Dec 15, 2026, 12% content commission). Deep link to its dancewear collection.
          // Featured first. Text-only link (no Destira logos or images).
          {
            name: "Destira",
            tagline: "Leotards, tights & dancewear for your young dancer",
            url: "https://www.anrdoezrs.net/click-101958197-15736292?url=https%3A%2F%2Fdestira.com%2Fcollections%2Fdance-wear",
            isAffiliate: true,
            featured: true,
            rel: "sponsored nofollow noopener"
          },
          { name: "Ballet & tap shoes", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+ballet+tap+shoes", rel: "sponsored nofollow noopener" },
          { name: "Dance tights & bag", tagline: "On Amazon", url: "https://www.amazon.com/s?k=girls+dance+tights+dance+bag", rel: "sponsored nofollow noopener" }
        ]
      },
      "Gymnastics": {
        label: "Youth Sports Gear",
        headline: "Leotards, grips, and gear for gymnastics and tumbling classes.",
        retailers: [
          // Destira: CJ Affiliate partner (approved Dec 15, 2026, 12% content commission). Deep link to its leotard collection.
          // Featured first. Text-only link (no Destira logos or images).
          {
            name: "Destira",
            tagline: "Gymnastics leotards for girls & toddlers",
            url: "https://www.kqzyfj.com/click-101958197-15736292?url=https%3A%2F%2Fdestira.com%2Fcollections%2Fleotard",
            isAffiliate: true,
            featured: true,
            rel: "sponsored nofollow noopener"
          },
          { name: "Gymnastics grips & bags", tagline: "On Amazon", url: "https://www.amazon.com/s?k=gymnastics+grips+gym+bag+kids", rel: "sponsored nofollow noopener" },
          { name: "Home practice mat", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+tumbling+mat+gymnastics", rel: "sponsored nofollow noopener" }
        ]
      },
      "Scouts": {
        label: "Youth Sports Gear",
        headline: "Camping, hiking, and outdoor gear for troop adventures.",
        retailers: [
          { name: "Kids' daypack", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+hiking+daypack", rel: "sponsored nofollow noopener" },
          { name: "Kids' water bottle", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+insulated+water+bottle", rel: "sponsored nofollow noopener" },
          { name: "Flashlight & headlamp", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+headlamp+flashlight", rel: "sponsored nofollow noopener" }
        ]
      },
      "Parks & Rec": {
        label: "Youth Sports Gear",
        headline: "Athletic shoes, balls, and play gear for rec league season.",
        retailers: [
          { name: "Kids' athletic shoes", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+athletic+shoes", rel: "sponsored nofollow noopener" },
          { name: "Kids' sports ball set", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+sports+balls+set", rel: "sponsored nofollow noopener" },
          { name: "Kids' water bottle", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+water+bottle+sports", rel: "sponsored nofollow noopener" }
        ]
      },
      "Golf": {
        label: "Youth Sports Gear",
        headline: "Junior clubs, sets, and gear for young golfers.",
        retailers: [
          { name: "Junior golf club set", tagline: "On Amazon", url: "https://www.amazon.com/s?k=junior+golf+clubs+set+kids", rel: "sponsored nofollow noopener" },
          { name: "Golf balls & tees", tagline: "On Amazon", url: "https://www.amazon.com/s?k=golf+balls+tees", rel: "sponsored nofollow noopener" },
          { name: "Junior golf bag", tagline: "On Amazon", url: "https://www.amazon.com/s?k=junior+golf+bag", rel: "sponsored nofollow noopener" }
        ]
      },
      "Cheer": {
        label: "Youth Sports Gear",
        headline: "Cheer shoes, apparel, and accessories for the squad.",
        retailers: [
          { name: "Kids' cheer shoes", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+cheer+shoes", rel: "sponsored nofollow noopener" },
          { name: "Cheer bows", tagline: "On Amazon", url: "https://www.amazon.com/s?k=cheer+bow", rel: "sponsored nofollow noopener" },
          { name: "Home tumbling mat", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+tumbling+mat", rel: "sponsored nofollow noopener" }
        ]
      },
      "Outdoors": {
        label: "Youth Sports Gear",
        headline: "Fishing poles, tackle, and outdoor gear for nature days and camp.",
        retailers: [
          { name: "Kids' fishing pole & tackle", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+fishing+pole+tackle+box", rel: "sponsored nofollow noopener" },
          { name: "Kids' hiking shoes", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+hiking+shoes", rel: "sponsored nofollow noopener" },
          { name: "Kids' binoculars", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+binoculars", rel: "sponsored nofollow noopener" }
        ]
      },
      "Other": {
        label: "Youth Sports Gear",
        headline: "Backpacks, activewear, and supplies for clubs and after-school activities.",
        retailers: [
          { name: "Kids' backpack", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+backpack", rel: "sponsored nofollow noopener" },
          { name: "Kids' water bottle", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+water+bottle", rel: "sponsored nofollow noopener" },
          { name: "STEM kits & art supplies", tagline: "On Amazon", url: "https://www.amazon.com/s?k=kids+STEM+kits+art+supplies", rel: "sponsored nofollow noopener" }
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
      rel: affiliate ? "sponsored nofollow noopener" : "noopener noreferrer",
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
