/* Knox Kids Sports & Clubs – "This weekend near you" strip.
   Reads the public Knox Weekend Quest feed at runtime (https://weekend.knoxkidsports.com/data/weekend.json, CORS-open) and shows
   a few upcoming picks that link out to Weekend Quest. Nothing from that site is copied into this repo. If the feed is missing,
   empty or fails, the static "Plan your weekend" link card in index.html stays as it is.
   The visitor's home (when set in Near me) is read from window.KNOX_HOME and never sent anywhere. */
(function () {
  "use strict";
  var SITE = "https://weekend.knoxkidsports.com";
  var FEED = SITE + "/data/weekend.json";
  var MAX = 6;
  var root = document.getElementById("weekend");
  if (!root) return;
  var listEl = document.getElementById("weekend-list");
  var titleEl = document.getElementById("weekend-title");
  var subEl = document.getElementById("weekend-sub");
  var ctaEl = document.getElementById("weekend-cta");
  var items = null;

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined && text !== null) n.textContent = text; return n; }
  function pick(o, keys) { for (var i = 0; i < keys.length; i++) { var v = o[keys[i]]; if (v !== undefined && v !== null && v !== "") return v; } return null; }
  function num(v) { if (v === null || v === undefined || v === "") return null; var n = typeof v === "number" ? v : parseFloat(v); return isFinite(n) ? n : null; }
  function str(v) { return typeof v === "string" ? v.trim() : (typeof v === "number" ? String(v) : ""); }
  function httpsUrl(u) {
    try { var x = new URL(u, SITE); return x.protocol === "https:" ? x.href : null; } catch (e) { return null; }
  }
  function toDate(v) {
    if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(v)) return null;
    var d = /^\d{4}-\d{2}-\d{2}$/.test(v) ? new Date(v + "T12:00:00") : new Date(v);
    return isNaN(d.getTime()) ? null : d;
  }
  function fmtDay(d) { return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }

  // Accepts a bare array or an object that wraps one (items / events / adventures / activities / ...).
  function listFrom(json) {
    if (Array.isArray(json)) return json;
    if (json && typeof json === "object") {
      var keys = ["items", "events", "adventures", "activities", "picks", "entries", "results", "data"];
      for (var i = 0; i < keys.length; i++) if (Array.isArray(json[keys[i]])) return json[keys[i]];
    }
    return [];
  }

  function normalize(raw) {
    if (!raw || typeof raw !== "object") return null;
    var title = str(pick(raw, ["title", "name"]));
    if (!title) return null;
    var out = { title: title.slice(0, 120) };
    out.url = httpsUrl(str(pick(raw, ["url", "link", "href"])) || SITE) || SITE;
    var dates = pick(raw, ["dates", "date", "when", "start"]);
    var start = null, end = null, text = "";
    if (typeof dates === "string") { text = dates; start = toDate(dates); }
    else if (Array.isArray(dates)) { text = dates.map(str).filter(Boolean).slice(0, 2).join(", "); start = toDate(str(dates[0])); end = toDate(str(dates[dates.length - 1])); }
    else if (dates && typeof dates === "object") { start = toDate(str(dates.start || dates.from)); end = toDate(str(dates.end || dates.to)) || start; text = str(dates.text || dates.label || dates.display); }
    var ps = toDate(str(pick(raw, ["startDate", "start_date", "starts", "start"]))); if (ps && !start) start = ps;
    var pe = toDate(str(pick(raw, ["endDate", "end_date", "ends", "end"]))); if (pe) end = pe;
    if (!end) end = start;
    if (!text && start) text = fmtDay(start) + (end && end.getTime() !== start.getTime() ? " \u2013 " + fmtDay(end) : "");
    out.dates = text.slice(0, 60); out.start = start; out.end = end;
    out.town = str(pick(raw, ["town", "city", "area", "location"])).slice(0, 40);
    var lat = num(pick(raw, ["lat", "latitude"])), lng = num(pick(raw, ["lng", "lon", "long", "longitude"]));
    var loc = raw.location && typeof raw.location === "object" ? raw.location : (raw.coords && typeof raw.coords === "object" ? raw.coords : null);
    if (loc && lat === null) { lat = Array.isArray(loc) ? num(loc[0]) : num(pick(loc, ["lat", "latitude"])); lng = Array.isArray(loc) ? num(loc[1]) : num(pick(loc, ["lng", "lon", "longitude"])); }
    out.lat = lat !== null && lat >= -90 && lat <= 90 ? lat : null;
    out.lng = lng !== null && lng >= -180 && lng <= 180 ? lng : null;
    if (out.lat === null || out.lng === null) { out.lat = null; out.lng = null; }
    var ages = pick(raw, ["ageRange", "age_range", "ages", "age"]);
    if (Array.isArray(ages)) ages = ages.length === 2 && num(ages[0]) !== null ? ages[0] + "\u2013" + ages[1] : ages.join(", ");
    else if (ages && typeof ages === "object") ages = (ages.min !== undefined ? ages.min : "") + "\u2013" + (ages.max !== undefined ? ages.max : "");
    out.ages = str(ages).slice(0, 24);
    var cost = pick(raw, ["cost", "price", "priceLabel"]);
    out.cost = typeof cost === "number" ? (cost === 0 ? "Free" : "$" + cost) : str(cost).slice(0, 30);
    var setting = pick(raw, ["indoorOutdoor", "indoor_outdoor", "setting", "venue_type"]);
    if (setting === null) { if (raw.outdoor === true) setting = "Outdoor"; else if (raw.indoor === true) setting = "Indoor"; }
    out.setting = str(setting).slice(0, 20);
    out.kind = str(pick(raw, ["category", "type"])).slice(0, 24);
    return out;
  }

  function miles(a, b) {
    var home = window.KNOX_HOME && window.KNOX_HOME.get && window.KNOX_HOME.get();
    if (!home || a === null) return null;
    var R = 3958.8, r = Math.PI / 180, dLat = (a - home.lat) * r, dLng = (b - home.lng) * r;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(home.lat * r) * Math.cos(a * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(x)));
  }
  function fmtMi(d) { return d < 0.1 ? "<0.1 mi" : (d < 10 ? d.toFixed(1) : String(Math.round(d))) + " mi"; }

  // Prefer what is on in the next ~10 days; if nothing there, show the next upcoming picks. Undated items are kept.
  function chooseUpcoming(list) {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var horizon = new Date(now.getTime() + 10 * 86400000);
    var upcoming = list.filter(function (x) { var last = x.end || x.start; return !last || last.getTime() + 86400000 > now.getTime(); });
    var soon = upcoming.filter(function (x) { return !x.start || x.start.getTime() < horizon.getTime(); });
    return soon.length ? soon : upcoming;
  }

  function render() {
    if (!items || !items.length) return;
    var homeSet = !!(window.KNOX_HOME && window.KNOX_HOME.get && window.KNOX_HOME.get());
    var rows = items.map(function (x, i) { return { x: x, i: i, d: miles(x.lat, x.lng) }; });
    if (homeSet) rows.sort(function (a, b) { var da = a.d === null ? Infinity : a.d, db = b.d === null ? Infinity : b.d; return da !== db ? da - db : a.i - b.i; });
    listEl.textContent = "";
    rows.slice(0, MAX).forEach(function (row) {
      var x = row.x;
      var li = el("li", "wk-item");
      var a = el("a", "wk-card");
      a.href = x.url; a.target = "_blank"; a.rel = "noopener noreferrer";
      var top = el("div", "wk-top");
      if (x.kind) top.appendChild(el("span", "badge badge-activity", x.kind));
      if (row.d !== null) top.appendChild(el("span", "badge badge-dist", fmtMi(row.d)));
      if (top.childNodes.length) a.appendChild(top);
      a.appendChild(el("h3", "wk-name", x.title));
      var meta = [x.dates, x.town].filter(Boolean).join(" \u00b7 ");
      if (meta) a.appendChild(el("p", "wk-meta", meta));
      var chips = [x.cost, x.ages ? "Ages " + x.ages : "", x.setting].filter(Boolean).join(" \u00b7 ");
      if (chips) a.appendChild(el("p", "wk-chips", chips));
      li.appendChild(a);
      listEl.appendChild(li);
    });
    titleEl.textContent = "This weekend near you";
    subEl.textContent = homeSet
      ? "Picks from Knox Weekend Quest, closest to your home first (miles are straight-line)."
      : "Picks from Knox Weekend Quest. Set \u201cNear me\u201d above to see the closest first.";
    ctaEl.textContent = "See all on Weekend Quest";
    listEl.hidden = false;
    root.classList.add("has-feed");
  }

  function load() {
    if (!window.fetch) return;
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 8000) : 0;
    fetch(FEED, { mode: "cors", credentials: "omit", cache: "no-cache", headers: { Accept: "application/json" }, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (json) {
        clearTimeout(timer);
        var list = listFrom(json).map(normalize).filter(Boolean);
        items = chooseUpcoming(list);
        render();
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
