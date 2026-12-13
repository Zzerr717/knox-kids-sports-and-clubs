/**
 * Knox Kids Sports & Clubs – area banner sponsors
 * ------------------------------------------------------------
 * Controls the banner shown at the top of each AREA:
 *   - on the homepage, when a visitor picks an Area in the filter bar
 *   - on the 11 static area landing pages (e.g. /oak-ridge/, /powell/)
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
 * Area values (must match exactly):
 *   West Knox | Farragut | North Knox | East Knox | City | Maryville | Alcoa |
 *   Oak Ridge | Powell | Clinton | Sevierville
 */
(function (root) {
  "use strict";

  var sponsors = {
    // ---- Paid local area sponsors ----
    // Empty for now. To add a paid sponsor, copy the example below into the
    // array (remove the leading "// " on each line) and fill in the details.
    // The first active, in-date sponsor listed for an area is the one shown.
    //
    // areaSponsors: [
    //   {
    //     area: "Oak Ridge",                               // one of the 11 area values above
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

    // ---- Fallback banner for areas without a paid sponsor ----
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
    if (!sponsor.area || !sponsor.businessName || !sponsor.url) return false;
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

  root.KNOX_SPONSORS = sponsors;
  if (typeof module !== "undefined" && module.exports) module.exports = sponsors;
})(typeof window !== "undefined" ? window : this);
