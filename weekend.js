/* Knox Kids Sports & Clubs – "This weekend near you" strip.
   Reads the public Knox Weekend Quest feed at runtime (https://weekend.knoxkidsports.com/data/weekend.json, CORS-open, owned by
   the Weekend Quest site) and shows a few picks that link out to Weekend Quest: events that overlap the coming Saturday-Sunday
   and activities that are in season now. Nothing from that site is copied into this repo. If the feed is missing, empty or
   fails, the static "Plan your weekend" link card in index.html stays as it is.
   Feed item fields used: type (event|activity), title, url, dates {start,end,display,tba,recurring} (events), months_in_season
   (activities), town, area, lat, lng (null = no pin), age_min, age_max, cost_tier, setting, category.
   The visitor's home and Age filter come from window.KNOX_HOME (set by app.js) and are never sent anywhere. */
(function () {
  "use strict";
  var SITE = "https://weekend.knoxkidsports.com";
  var FEED = SITE + "/data/weekend.json";
  // Venue logos: Weekend Quest self-hosts them and lists which items have one in /js/logo-data.js (window.KWQ_LOGOS, CORS-open).
  var LOGO_DATA = SITE + "/js/logo-data.js";
  var logos = null; // { id: "/img/logos/<id>.webp" } for items that have a logo; null until loaded (or if it fails)
  var MAX_EVENTS = 3, MAX = 6;
  var AGE_RANGES = { "3-5": [3, 5], "6-8": [6, 8], "9-12": [9, 12], "13-15": [13, 15] };
  var root = document.getElementById("weekend");
  if (!root) return;
  root.hidden = false; // shown after signups.js has laid out the page above it, so nothing shifts
  var listEl = document.getElementById("weekend-list");
  var titleEl = document.getElementById("weekend-title");
  var subEl = document.getElementById("weekend-sub");
  var ctaEl = document.getElementById("weekend-cta");
  var raw = null; // normalized feed items

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined && text !== null) n.textContent = text; return n; }
  function num(v) { if (v === null || v === undefined || v === "") return null; var n = typeof v === "number" ? v : parseFloat(v); return isFinite(n) ? n : null; }
  function str(v) { return typeof v === "string" ? v.trim() : (typeof v === "number" ? String(v) : ""); }
  function wqUrl(u) {
    try { var x = new URL(u, SITE); return x.protocol === "https:" && /(^|\.)knoxkidsports\.com$/.test(x.hostname) ? x.href : SITE; } catch (e) { return SITE; }
  }
  function toDay(v) { // "YYYY-MM-DD" -> local noon, so timezone shifts never change the day
    if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(v)) return null;
    var d = new Date(v.slice(0, 10) + "T12:00:00");
    return isNaN(d.getTime()) ? null : d;
  }
  function fmtDay(d) { return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }); }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  function listFrom(json) {
    if (Array.isArray(json)) return json;
    if (json && typeof json === "object" && Array.isArray(json.items)) return json.items;
    return [];
  }
  function normalize(r) {
    if (!r || typeof r !== "object") return null;
    var title = str(r.title || r.name);
    if (!title) return null;
    var o = { title: title.slice(0, 120), type: r.type === "event" ? "event" : "activity", url: wqUrl(str(r.url)) };
    var dates = r.dates && typeof r.dates === "object" ? r.dates : null;
    o.start = dates ? toDay(dates.start) : null;
    o.end = dates ? (toDay(dates.end) || o.start) : null;
    o.dateText = dates ? str(dates.display || (dates.recurring ? dates.recurring : "")).slice(0, 80) : "";
    o.months = Array.isArray(r.months_in_season) ? r.months_in_season.map(num).filter(function (m) { return m !== null; }) : null;
    o.town = str(r.town || r.area).slice(0, 40);
    var lat = num(r.lat), lng = num(r.lng);
    o.lat = lat !== null && lng !== null && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180 ? lat : null;
    o.lng = o.lat === null ? null : lng;
    o.ageMin = num(r.age_min); o.ageMax = num(r.age_max);
    var tier = str(r.cost_tier);
    o.cost = tier === "free" ? "Free" : (tier === "$" || tier === "$$" ? tier : "");
    var set = str(r.setting);
    o.setting = set === "both" ? "Indoor & outdoor" : cap(set);
    o.kind = str(r.category).slice(0, 24);
    var id = str(r.id);
    o.id = /^[A-Za-z0-9._-]{1,80}$/.test(id) ? id : "";
    return o;
  }

  // The weekend we are planning: today's Sat-Sun if it is the weekend, otherwise the coming one.
  function weekendSpan() {
    var now = new Date(); now.setHours(12, 0, 0, 0);
    var dow = now.getDay(); // 0 Sun .. 6 Sat
    var sat = new Date(now.getTime());
    if (dow === 0) sat.setDate(sat.getDate() - 1);
    else if (dow !== 6) sat.setDate(sat.getDate() + (6 - dow));
    var sun = new Date(sat.getTime()); sun.setDate(sun.getDate() + 1);
    return { sat: sat, sun: sun, month: sat.getMonth() + 1 };
  }
  function ageOk(x, age) {
    var rg = AGE_RANGES[age];
    if (!rg) return true;
    if (x.ageMin !== null && x.ageMin > rg[1]) return false;
    if (x.ageMax !== null && x.ageMax < rg[0]) return false;
    return true;
  }
  function day(d) { return d.getTime(); }
  function eligible(x, span, age) {
    if (!ageOk(x, age)) return false;
    if (x.type === "event") {
      if (!x.start) return true; // recurring or to-be-announced: shown with its own date text
      return day(x.start) <= day(span.sun) && day(x.end || x.start) >= day(span.sat);
    }
    return !x.months || !x.months.length || x.months.indexOf(span.month) !== -1;
  }

  function miles(a, b) {
    var home = window.KNOX_HOME && window.KNOX_HOME.get && window.KNOX_HOME.get();
    if (!home || a === null) return null;
    var R = 3958.8, r = Math.PI / 180, dLat = (a - home.lat) * r, dLng = (b - home.lng) * r;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(home.lat * r) * Math.cos(a * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(x)));
  }
  function fmtMi(d) { return d < 0.1 ? "<0.1 mi" : (d < 10 ? d.toFixed(1) : String(Math.round(d))) + " mi"; }

  function order(rows, homeSet) {
    // Dated events first, then recurring/TBA; nearest first when a home is set (no-coordinate items keep feed order, last).
    rows.sort(function (a, b) {
      if (homeSet) { var da = a.d === null ? Infinity : a.d, db = b.d === null ? Infinity : b.d; if (da !== db) return da - db; }
      else if ((a.x.start ? 0 : 1) !== (b.x.start ? 0 : 1)) return (a.x.start ? 0 : 1) - (b.x.start ? 0 : 1);
      return a.i - b.i;
    });
    return rows;
  }

  // Colored initials badge, same look as the program icons (icons-ui.js).
  var WK_COLORS = { animals: "#365314", seasonal: "#9a3412", game: "#1e3a8a", museum: "#6d28d9", history: "#6d4c1b", smokies: "#166534",
    trail: "#3f6212", park: "#15803d", library: "#0f5f73", attraction: "#b45309", theatre: "#9d174d", farm: "#854d0e", splash: "#0e7490", "indoor-play": "#a21caf" };
  var WK_SKIP = /^(the|of|and|&|for|in|at|a|an)$/i;
  function initials(name) {
    var words = String(name || "").replace(/\(.*?\)/g, " ").replace(/[\u2013\u2014:,\/]/g, " ").split(/\s+/).filter(function (w) { return w && !WK_SKIP.test(w) && /[A-Za-z0-9]/.test(w); });
    if (!words.length) return "?";
    var clean = function (w) { return w.replace(/[^A-Za-z0-9]/g, ""); };
    if (words.length === 1) return clean(words[0]).slice(0, 2).toUpperCase();
    return (clean(words[0]).charAt(0) + clean(words[1]).charAt(0)).toUpperCase();
  }
  function badgeInto(box, x) {
    box.className = "prog-icon wk-logo is-badge";
    box.style.setProperty("--icon-bg", WK_COLORS[x.kind] || "#475569");
    box.textContent = "";
    box.appendChild(el("span", "prog-initials", initials(x.title)));
  }
  function logoFor(x) {
    var p = logos && x.id ? logos[x.id] : null;
    return typeof p === "string" && /^\/img\/logos\/[A-Za-z0-9._-]+\.webp$/.test(p) ? SITE + p : null;
  }
  function logoBox(x) {
    var box = el("span", "prog-icon wk-logo");
    box.setAttribute("aria-hidden", "true");
    box.style.setProperty("--icon-size", "36px");
    var src = logoFor(x);
    if (src) {
      var img = document.createElement("img");
      img.src = src; img.alt = ""; img.width = 36; img.height = 36;
      img.loading = "lazy"; img.decoding = "async";
      img.addEventListener("error", function () { badgeInto(box, x); });
      box.appendChild(img);
    } else badgeInto(box, x);
    return box;
  }

  function render() {
    if (!raw) return;
    var home = window.KNOX_HOME && window.KNOX_HOME.get && window.KNOX_HOME.get();
    var age = window.KNOX_HOME && window.KNOX_HOME.age ? window.KNOX_HOME.age() : "";
    var span = weekendSpan();
    var rows = [];
    raw.forEach(function (x, i) { if (eligible(x, span, age)) rows.push({ x: x, i: i, d: miles(x.lat, x.lng) }); });
    var events = order(rows.filter(function (r) { return r.x.type === "event"; }), !!home).slice(0, MAX_EVENTS);
    var acts = order(rows.filter(function (r) { return r.x.type !== "event"; }), !!home).slice(0, MAX - events.length);
    var shown = events.concat(acts);
    if (!shown.length) { root.classList.remove("has-feed"); listEl.hidden = true; return; }
    listEl.textContent = "";
    shown.forEach(function (row) {
      var x = row.x;
      var li = el("li", "wk-item");
      var a = el("a", "wk-card");
      a.href = x.url; a.target = "_blank"; a.rel = "noopener noreferrer";
      var top = el("div", "wk-top");
      top.appendChild(el("span", "badge badge-activity", x.type === "event" ? "Event" : "Activity"));
      if (row.d !== null) top.appendChild(el("span", "badge badge-dist", fmtMi(row.d)));
      a.appendChild(top);
      var nameRow = el("div", "wk-name-row");
      nameRow.appendChild(logoBox(x));
      nameRow.appendChild(el("h3", "wk-name", x.title));
      a.appendChild(nameRow);
      var meta = [x.type === "event" ? x.dateText : "", x.town].filter(Boolean).join(" \u00b7 ");
      if (meta) a.appendChild(el("p", "wk-meta", meta));
      var ages = x.ageMin !== null && x.ageMax !== null && x.type !== "event" ? "Ages " + x.ageMin + "\u2013" + x.ageMax : "";
      var chips = [x.cost, ages, x.setting].filter(Boolean).join(" \u00b7 ");
      if (chips) a.appendChild(el("p", "wk-chips", chips));
      li.appendChild(a);
      listEl.appendChild(li);
    });
    titleEl.textContent = "This weekend near you";
    subEl.textContent = fmtDay(span.sat) + "\u2013" + fmtDay(span.sun) + " picks from Knox Weekend Quest" +
      (home ? ", closest to your home first (straight-line miles)." : ". Set \u201cNear me\u201d above to see the closest first.") +
      (age ? " Matching Age " + age + "." : "");
    ctaEl.textContent = "See all on Weekend Quest";
    listEl.hidden = false;
    root.classList.add("has-feed");
  }

  function loadLogos() {
    // Read the logo list as text (not as a script) and parse the JSON object in it. If anything fails, every card gets a badge.
    return fetch(LOGO_DATA, { mode: "cors", credentials: "omit", signal: ctlSignal() })
      .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.text(); })
      .then(function (t) {
        var m = /window\.KWQ_LOGOS\s*=\s*(\{[\s\S]*\})\s*;?\s*$/.exec(t.trim());
        var obj = m ? JSON.parse(m[1]) : null;
        var out = {};
        if (obj && typeof obj === "object") Object.keys(obj).forEach(function (k) { if (obj[k] && typeof obj[k].logo === "string") out[k] = obj[k].logo; });
        logos = out;
      })
      .catch(function () { logos = null; });
  }
  var ctlRef = null;
  function ctlSignal() { return ctlRef ? ctlRef.signal : undefined; }

  function load() {
    if (!window.fetch) return;
    var ctl = window.AbortController ? new AbortController() : null;
    ctlRef = ctl;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 8000) : 0;
    fetch(FEED, { mode: "cors", credentials: "omit", headers: { Accept: "application/json" }, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (json) {
        var items = listFrom(json).map(normalize).filter(Boolean);
        // Wait for the logo list too (same timeout), so cards are drawn once with their logo or badge and nothing shifts.
        return loadLogos().then(function () {
          clearTimeout(timer);
          raw = items;
          render();
        });
      })
      .catch(function () { clearTimeout(timer); /* keep the static "Plan your weekend" card */ });
  }

  document.addEventListener("kks:home", render);
  // Fetch only when the card is near the screen so the feed never competes with the first paint.
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); load(); }
    }, { rootMargin: "400px 0px" });
    io.observe(root);
  } else {
    window.addEventListener("load", function () { setTimeout(load, 1500); });
  }
})();
