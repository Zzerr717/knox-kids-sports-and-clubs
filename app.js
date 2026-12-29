/* Knox Kids Sports & Clubs – vanilla JS, no build step. Data lives in data/listings.js */
(function () {
  "use strict";

  function actLabel(a) {
    var SP = window.KNOX_SPONSORS || {};
    // Only the football tag gets a new display name on cards and filter pills; the stored value stays "Flag Football".
    if ((a === "Flag Football" || a === "Gymnastics") && typeof SP.activityLabel === "function") return SP.activityLabel(a);
    return a;
  }

  // Filter options. Values here must match the values used in data/listings.js exactly.
  var OPTIONS = {
    age: ["3-5", "6-8", "9-12", "13-15"],
    activity: ["Soccer", "Baseball/Softball", "Basketball", "Flag Football", "Lacrosse", "Hockey", "Martial Arts", "Swimming", "Dance", "Gymnastics", "Scouts", "Parks & Rec", "Golf", "Cheer", "Outdoors", "Other"],
    season: ["Spring", "Summer", "Fall", "Winter", "Year-round"],
    area: ["West Knox", "Farragut", "North Knox", "East Knox", "City", "Maryville", "Alcoa", "Oak Ridge", "Powell", "Clinton", "Sevierville", "Mascot", "Strawberry Plains", "Corryton", "Blaine", "Dandridge", "Jefferson City", "Morristown", "Newport"]
  };
  var LABELS = { age: "Age group", activity: "Activity", season: "Season", area: "Area" };
  // Which listing field each filter checks.
  var FIELDS = { age: "ageGroups", activity: "activities", season: "seasons", area: "areas" };

  var listings = (window.KNOX_LISTINGS || []).slice().sort(function (a, b) {
    if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1;
    return a.name.localeCompare(b.name);
  });

  function motionOk() { return !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }

  var state = { q: "", age: "", activity: "", season: "", area: "", mine: false, shared: null, view: "list", sort: "", radius: null, incUnpinned: false };
  var PAGE_SIZE = 24;
  var limit = PAGE_SIZE;
  var FAV = window.KKS_FAV || null;
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.9l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17l-5.6 3.1 1.2-6.3L3 9.5l6.3-.8z"/></svg>';

  var els = {
    q: document.getElementById("q"),
    age: document.getElementById("age"),
    activity: document.getElementById("activity"),
    season: document.getElementById("season"),
    area: document.getElementById("area"),
    count: document.getElementById("count"),
    pills: document.getElementById("pills"),
    clear: document.getElementById("clear"),
    emptyClear: document.getElementById("empty-clear"),
    list: document.getElementById("listings"),
    empty: document.getElementById("empty"),
    emptyTitle: document.getElementById("empty-title"),
    emptyText: document.getElementById("empty-text"),
    moreRow: document.getElementById("more-row"),
    showMore: document.getElementById("show-more"),
    moreNote: document.getElementById("more-note"),
    mine: document.getElementById("mine-toggle"),
    navMine: null, // the header "My Programs" link goes to /my-programs/
    note: document.getElementById("list-note"),
    filters: document.getElementById("filters"),
    stat: document.getElementById("stat-programs"),
    viewList: document.getElementById("view-list"),
    viewMap: document.getElementById("view-map"),
    nearBtn: document.getElementById("near-btn"),
    nearLabel: document.getElementById("near-label"),
    nearStatus: document.getElementById("near-status"),
    nearPanel: document.getElementById("near-panel"),
    nearMsg: document.getElementById("near-msg"),
    nearWhere: document.getElementById("near-where"),
    nearPlaces: document.getElementById("near-places"),
    nearGps: document.getElementById("near-gps"),
    nearCancel: document.getElementById("near-cancel"),
    mapWrap: document.getElementById("map-wrap"),
    mapEl: document.getElementById("map"),
    mapNote: document.getElementById("map-note"),
    nearSummary: document.getElementById("near-summary"),
    nearRadius: document.getElementById("near-radius"),
    nearRadiusIn: document.getElementById("near-radius-in"),
    nearChange: document.getElementById("near-change"),
    nearForget: document.getElementById("near-forget"),
    nearGo: document.getElementById("near-go")
  };

  // Safe element helper: text is always set via textContent, never innerHTML.
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function fillSelect(key) {
    var select = els[key];
    select.appendChild(new Option("Any " + LABELS[key].toLowerCase(), ""));
    var SP = window.KNOX_SPONSORS || {};
    OPTIONS[key].forEach(function (value) {
      // Show friendly names (e.g. "Football / Flag Football") but keep the stored value for links and data.
      var text = key === "activity" && (value === "Flag Football" || value === "Gymnastics") && typeof SP.activityLabel === "function" ? SP.activityLabel(value) : value;
      select.appendChild(new Option(text, value));
    });
  }

  // Search text: name, description, place, ages, season, activities and towns (plus their display names,
  // e.g. "West Knoxville", "Baseball & Softball"), and the program's website name (e.g. "ymca").
  var searchCache = {};
  function normalize(s) {
    return String(s || "").toLowerCase().replace(/[\u2018\u2019'\u201c\u201d"]/g, "").replace(/[\u2013\u2014&,.()/:;!?]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function searchText(item) {
    var key = item.id || item.name;
    if (searchCache[key]) return searchCache[key];
    var S = window.KNOX_SPONSORS || {};
    var extra = [];
    (item.activities || []).forEach(function (a) { if (S.activityLabel) extra.push(S.activityLabel(a)); });
    (item.areas || []).forEach(function (a) { if (S.areaLabel) extra.push(S.areaLabel(a)); });
    var host = "";
    try { host = new URL(item.website).hostname.replace(/^www\./, ""); } catch (e) { /* no website */ }
    var text = " " + normalize([item.name, item.description, item.location, item.ageDisplay, item.seasonDisplay, host]
      .concat(item.activities || [], item.areas || [], extra).join(" ")) + " ";
    searchCache[key] = text;
    return text;
  }

  function matches(item) {
    if (state.shared && state.shared.indexOf(item.id) === -1) return false;
    if (state.mine && !(FAV && FAV.has(item.id))) return false;
    var keys = ["age", "activity", "season", "area"];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (state[k] && (item[FIELDS[k]] || []).indexOf(state[k]) === -1) return false;
    }
    if (state.q) {
      var haystack = searchText(item);
      var words = normalize(state.q).split(/\s+/).filter(Boolean);
      for (var j = 0; j < words.length; j++) {
        if (haystack.indexOf(words[j]) === -1) return false;
      }
    }
    return true;
  }

  // Only allow http(s) links in the DOM.
  function safeUrl(url) {
    try {
      var u = new URL(url);
      return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
    } catch (e) { return null; }
  }

  function detailRow(dl, label, value) {
    dl.appendChild(el("dt", "", label));
    dl.appendChild(el("dd", "", value));
  }

  // Contact text with phone numbers as tap-to-call links (text nodes only, no innerHTML).
  var PHONE_RE = /\(?\b\d{3}\)?[-.\s]\d{3}[-.]\d{4}\b/g;
  function contactNode(text) {
    var dd = el("dd");
    var str = String(text || "");
    var last = 0, m;
    PHONE_RE.lastIndex = 0;
    while ((m = PHONE_RE.exec(str))) {
      if (m.index > last) dd.appendChild(document.createTextNode(str.slice(last, m.index)));
      var tel = el("a", "", m[0]);
      tel.href = "tel:+1" + m[0].replace(/\D/g, "");
      dd.appendChild(tel);
      last = m.index + m[0].length;
    }
    if (last < str.length) dd.appendChild(document.createTextNode(str.slice(last)));
    return dd;
  }

  function favButton(item) {
    var btn = el("button", "fav-btn");
    btn.type = "button";
    btn.setAttribute("data-fav-id", item.id);
    btn.setAttribute("data-fav-name", item.name);
    var on = !!(FAV && FAV.has(item.id));
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    if (on) btn.classList.add("is-on");
    btn.setAttribute("aria-label", on ? "Saved: " + item.name + ". Remove from My Programs" : "Save " + item.name + " to My Programs");
    btn.innerHTML = STAR + '<span class="fav-text">' + (on ? "Saved" : "Save") + "</span>"; // static markup constant, no listing data
    return btn;
  }

  function programPath(item) { return "/programs/" + encodeURIComponent(item.id) + "/"; }
  function nameLink(item, quick) {
    var a = el("a", "card-name", item.name);
    a.href = programPath(item);
    if (quick) {
      a.setAttribute("data-qv", item.id);
      a.setAttribute("data-site", safeUrl(item.website) || "");
      if (typeof window.HTMLDialogElement === "function") a.setAttribute("aria-haspopup", "dialog");
    }
    return a;
  }
  function detailLink(item) {
    var a = el("a", "detail-link", "Program details");
    a.href = programPath(item);
    a.appendChild(el("span", "visually-hidden", ": " + item.name));
    return a;
  }

  function renderCard(item) {
    var li = el("li");
    var card = el("article", "card" + (item.featured ? " is-featured" : ""));

    var top = el("div", "card-top");
    var badges = el("div", "badges");
    if (item.featured) badges.appendChild(el("span", "badge badge-featured", "Featured"));
    (item.activities || []).forEach(function (a) { badges.appendChild(el("span", "badge badge-activity", actLabel(a))); });
    var dist = distanceOf(item);
    if (dist != null) {
      var db = el("span", "badge badge-dist", fmtMiles(dist));
      db.title = "Straight-line distance from " + pos.label;
      badges.insertBefore(db, badges.firstChild);
    }
    top.appendChild(badges);
    if (item.id) top.appendChild(favButton(item));
    card.appendChild(top);

    // Name links to the program page; quickview.js turns a plain click into the quick view dialog.
    var h = el("h2");
    h.appendChild(nameLink(item, true));
    card.appendChild(h);

    var facts = el("dl", "card-facts");
    detailRow(facts, "Ages", item.ageDisplay);
    if ((item.areas || []).length) detailRow(facts, "Town", item.areas.join(", "));
    detailRow(facts, "Season", item.seasonDisplay);
    card.appendChild(facts);

    card.appendChild(el("p", "desc", item.description));

    if (item.location || item.contact) {
      var more = el("details", "card-more");
      more.appendChild(el("summary", "", "Location & contact"));
      var dl = el("dl", "details");
      if (item.location) detailRow(dl, "Where", item.location);
      if (item.contact) {
        dl.appendChild(el("dt", "", "Contact"));
        dl.appendChild(contactNode(item.contact));
      }
      more.appendChild(dl);
      card.appendChild(more);
    }

    var href = safeUrl(item.website);
    var actions = el("div", "card-actions");
    if (href) {
      var a = el("a", "link", "Visit official site ");
      var arrow = el("span", "", "\u2197");
      arrow.setAttribute("aria-hidden", "true");
      a.appendChild(arrow);
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", "Visit official site: " + item.name + " (opens in a new tab)");
      actions.appendChild(a);
    }
    actions.appendChild(detailLink(item));
    card.appendChild(actions);
    // Registration badge, Register link and "Report an update" (signups.js + data/registrations.js).
    if (window.KNOX_REG && typeof window.KNOX_REG.decorateCard === "function") window.KNOX_REG.decorateCard(card, item);
    li.appendChild(card);
    return li;
  }

  function activeFilters() {
    var out = [];
    ["age", "activity", "season", "area"].forEach(function (k) {
      if (state[k]) out.push({ key: k, label: LABELS[k] + ": " + (k === "activity" ? actLabel(state[k]) : state[k]) });
    });
    if (state.q) out.push({ key: "q", label: "Search: \u201c" + state.q + "\u201d" });
    if (state.shared) out.push({ key: "shared", label: "Shared list" });
    return out;
  }

  // ---- Area / sport banner (paid sponsor, or Youth Sports Gear banner) ----
  // Data lives in data/sponsors.js (window.KNOX_SPONSORS). Shown when an Area and/or Activity is selected.
  // Priority: paid area sponsor > paid sport sponsor > sport gear banner > area gear banner.
  var sponsors = window.KNOX_SPONSORS || null;
  var bannerSlot = document.getElementById("area-banner");
  var sponsorSubject = ""; // subject topic from a "Sponsor ..." button, e.g. "Area Banner Sponsorship - Powell"
  var sponsorPrefill = ""; // details text auto-filled by that button, cleared if Advertise is opened elsewhere

  function safeLink(url, allowRelative) {
    if (!url) return null;
    var abs = safeUrl(url);
    if (abs) return abs;
    // Optional relative paths for locally hosted logos, e.g. "assets/sponsors/logo.png".
    if (allowRelative && /^[A-Za-z0-9._\/-]+$/.test(url) && url.indexOf("//") !== 0 && !/^[a-z][a-z0-9+.-]*:/i.test(url)) return url;
    return null;
  }

  function externalLink(className, href, rel) {
    var a = el("a", className);
    a.href = href;
    a.target = "_blank";
    a.rel = rel;
    return a;
  }

  // kind: "area" (Local Sponsor) or "sport" (Sport Sponsor)
  function renderPaidBanner(sponsor, kind, name) {
    var box = el("aside", "area-banner is-paid");
    var isSport = kind === "sport";
    box.setAttribute("aria-label", (isSport ? "Sport sponsor for " : "Local sponsor for ") + name);
    var body = el("div", "area-banner-body");
    var logo = safeLink(sponsor.logoUrl, true);
    if (logo) {
      var img = el("img", "area-banner-logo");
      img.src = logo;
      img.alt = sponsor.businessName + " logo";
      img.loading = "lazy";
      body.appendChild(img);
    }
    var text = el("div", "area-banner-text");
    text.appendChild(el("span", "area-banner-label area-banner-label-paid", isSport ? "Sport Sponsor" : "Local Sponsor"));
    text.appendChild(el("p", "area-banner-title", sponsor.businessName));
    if (sponsor.headline) text.appendChild(el("p", "area-banner-headline", sponsor.headline));
    body.appendChild(text);
    box.appendChild(body);
    var href = safeUrl(sponsor.url);
    if (href) {
      var cta = externalLink("btn area-banner-cta", href, "sponsored noopener noreferrer");
      cta.textContent = sponsor.ctaLabel || "Learn More";
      cta.setAttribute("aria-label", (sponsor.ctaLabel || "Learn More") + ": " + sponsor.businessName + " (opens in a new tab)");
      box.appendChild(cta);
    }
    return box;
  }

  // opts: { title, ariaLabel, sponsorButtons: [{ type: "area"|"activity", name }] }
  function renderGearBanner(gear, opts) {
    var prepared = typeof sponsors.prepareGear === "function" ? sponsors.prepareGear(gear) : null;
    if (!prepared) return null;
    var box = el("aside", "area-banner is-gear");
    box.setAttribute("aria-label", opts.ariaLabel);
    var body = el("div", "area-banner-body");
    var text = el("div", "area-banner-text");
    text.appendChild(el("span", "area-banner-label", prepared.label));
    text.appendChild(el("p", "area-banner-title", opts.title));
    if (prepared.headline) text.appendChild(el("p", "area-banner-headline", prepared.headline));
    body.appendChild(text);
    box.appendChild(body);

    var list = el("ul", "retailer-list" + (prepared.retailers.length === 4 ? " is-four" : ""));
    prepared.retailers.forEach(function (r) {
      var href = safeUrl(r.url);
      if (!href) return;
      var li = el("li");
      var a = externalLink("retailer-link" + (r.featured ? " is-featured" : ""), href, r.rel);
      a.appendChild(el("span", "retailer-name", r.name));
      if (r.tagline) { a.appendChild(document.createTextNode(" ")); a.appendChild(el("span", "retailer-tagline", r.tagline)); }
      a.setAttribute("aria-label", r.name + (r.tagline ? " \u2013 " + r.tagline : "") + " (opens in a new tab)");
      li.appendChild(a);
      list.appendChild(li);
    });
    box.appendChild(list);

    var foot = el("div", "area-banner-foot");
    if (prepared.disclosure) foot.appendChild(el("p", "area-banner-disclosure", prepared.disclosure));
    var buttons = el("div", "area-banner-sponsor-actions");
    (opts.sponsorButtons || []).forEach(function (b) {
      var btn = el("button", "area-banner-sponsor", "Sponsor " + b.name + " \u2192");
      btn.type = "button";
      btn.setAttribute("data-sponsor-type", b.type);
      btn.setAttribute("data-sponsor-name", b.name);
      btn.setAttribute("aria-haspopup", "dialog");
      buttons.appendChild(btn);
    });
    foot.appendChild(buttons);
    box.appendChild(foot);
    return box;
  }

  function buildBanner() {
    var area = state.area;
    var activity = state.activity;
    if (!sponsors) return null;
    if (area && OPTIONS.area.indexOf(area) === -1) area = "";
    if (activity && OPTIONS.activity.indexOf(activity) === -1) activity = "";
    if (!area && !activity) return null;

    // 1. Paid local area sponsor
    var paidArea = area && typeof sponsors.getAreaSponsor === "function" ? sponsors.getAreaSponsor(area) : null;
    if (paidArea) return renderPaidBanner(paidArea, "area", area);

    if (activity) {
      // 2. Paid sport sponsor
      var paidSport = typeof sponsors.getSportSponsor === "function" ? sponsors.getSportSponsor(activity) : null;
      if (paidSport) return renderPaidBanner(paidSport, "sport", sponsors.activityLabel ? sponsors.activityLabel(activity) : activity);
      // 3. Sport-specific gear banner (with the area in the title when both are selected)
      var label = typeof sponsors.activityLabel === "function" ? sponsors.activityLabel(activity) : activity;
      var gear = typeof sponsors.getGearBanner === "function" ? sponsors.getGearBanner(activity) : sponsors.defaultGearBanner;
      if (!gear) return null;
      var title = typeof sponsors.sportBannerTitle === "function" ? sponsors.sportBannerTitle(activity, area) : "Gear Up for " + (area ? area + " " : "") + label;
      var buttons = [];
      if (area) buttons.push({ type: "area", name: area });
      buttons.push({ type: "activity", name: label });
      return renderGearBanner(gear, { title: title, ariaLabel: "Youth sports gear for " + (area ? area + " " : "") + label, sponsorButtons: buttons });
    }

    // 4. Area only: area fallback gear banner
    if (!sponsors.defaultGearBanner) return null;
    return renderGearBanner(sponsors.defaultGearBanner, {
      title: "Gear Up for " + area + " Sports",
      ariaLabel: "Youth sports gear for " + area,
      sponsorButtons: [{ type: "area", name: area }]
    });
  }

  function renderAreaBanner() {
    if (!bannerSlot) return;
    bannerSlot.textContent = "";
    // With an Activity selected, the gear banner shows inline in the results (after the 8th result).
    if (state.activity && OPTIONS.activity.indexOf(state.activity) !== -1) { bannerSlot.hidden = true; return; }
    var node = buildBanner();
    if (!node) { bannerSlot.hidden = true; return; }
    bannerSlot.appendChild(node);
    bannerSlot.hidden = false;
  }

  function renderNote() {
    if (!els.note) return;
    els.note.textContent = "";
    if (!state.mine && !state.shared) { els.note.hidden = true; return; }
    var p = el("p");
    var actions = [];
    if (state.shared) {
      p.textContent = "You're viewing a list of " + state.shared.length + " program" + (state.shared.length === 1 ? "" : "s") + " someone shared with you.";
      actions.push(noteButton("Save all to My Programs", "btn", function () {
        if (!FAV) return;
        var current = FAV.get();
        state.shared.forEach(function (id) { if (current.indexOf(id) === -1) current.push(id); });
        FAV.set(current);
        FAV.toast("Saved to My Programs");
      }));
    } else {
      var n = FAV ? FAV.get().length : 0;
      p.textContent = n
        ? "Your saved programs (" + n + "). They stay on this device. See dates and gear on My Programs."
        : "Nothing saved yet. Tap Save on any program to keep it here.";
      if (n) actions.push(noteButton("Share my list", "btn", shareList));
    }
    actions.push(noteButton("Show all programs", "btn btn-outline", function () {
      state.mine = false;
      state.shared = null;
      limit = PAGE_SIZE;
      render();
    }));
    els.note.appendChild(p);
    actions.forEach(function (b) { els.note.appendChild(b); });
    els.note.hidden = false;
  }

  function noteButton(label, cls, fn) {
    var b = el("button", cls, label);
    b.type = "button";
    b.addEventListener("click", fn);
    return b;
  }

  function shareList() {
    var ids = FAV ? FAV.get() : [];
    if (!ids.length) return;
    var url = window.location.origin + window.location.pathname + "?list=" + ids.map(encodeURIComponent).join(",");
    var title = "My Knox Kids Sports list";
    if (navigator.share) {
      navigator.share({ title: title, text: "Programs I saved on Knox Kids Sports & Clubs", url: url }).catch(function () {});
      return;
    }
    var done = function () { if (FAV) FAV.toast("Link copied. Paste it in a text or email."); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { window.prompt("Copy this link:", url); });
    else window.prompt("Copy this link:", url);
  }

  // Keep the address bar in sync so filtered views can be bookmarked or shared.
  function syncUrl() {
    if (!window.history || !window.history.replaceState) return;
    var params = new URLSearchParams();
    if (state.q) params.set("q", state.q);
    ["age", "activity", "season", "area"].forEach(function (k) { if (state[k]) params.set(k, state[k]); });
    if (state.mine) params.set("mine", "1");
    if (state.view === "map") params.set("view", "map");
    if (state.shared) params.set("list", state.shared.join(","));
    var qs = params.toString();
    try { window.history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : "") + window.location.hash); } catch (e) { /* file:// etc. */ }
  }

  // Sister-site winter break guide link: only on the Winter season view.
  var winterGuide = document.getElementById("winter-guide");
  function syncWinterGuide() { if (winterGuide) winterGuide.hidden = state.season !== "Winter"; }

  // ---- Inline Private Coaches / Featured Program tiles + sport gear tile in homepage results ----
  // Approved Dec 28, 2026. Only when an Activity is selected: the coach/featured tiles go after the 3rd
  // result and one sport-matched gear tile (same links + disclosure as the gear banner) after the 8th,
  // or after the last result when there are fewer. Built with DOM APIs only. Open spots are free-trial
  // invitations, never placeholder coaches or programs.
  var OFFER_PATH = "/for-coaches-and-programs/";
  var COACH_SPORT_WORD = {
    "Soccer": "soccer", "Baseball/Softball": "baseball and softball", "Basketball": "basketball", "Flag Football": "flag football",
    "Lacrosse": "lacrosse", "Hockey": "hockey", "Martial Arts": "martial arts", "Swimming": "swimming", "Dance": "dance",
    "Gymnastics": "gymnastics", "Scouts": "youth", "Parks & Rec": "sports", "Golf": "golf", "Cheer": "cheer",
    "Outdoors": "outdoor skills", "Other": "activity"
  };

  function homeTownLabel(area) {
    if (!area) return "Knoxville";
    if (sponsors && typeof sponsors.areaLabel === "function") return sponsors.areaLabel(area);
    return area;
  }

  function coachInitials(name) {
    return String(name || "").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join("");
  }

  function offerLink(className, href, label, hidden) {
    var a = el("a", className, label);
    a.href = href;
    if (hidden) a.appendChild(el("span", "visually-hidden", hidden));
    return a;
  }

  function buildHomeCoachSection(results) {
    var sport = state.activity;
    var area = state.area && OPTIONS.area.indexOf(state.area) !== -1 ? state.area : "";
    var word = COACH_SPORT_WORD[sport] || sport.toLowerCase();
    var town = homeTownLabel(area);
    var coaches = (window.KNOX_COACHES || []).filter(function (c) {
      return c && c.sport === sport && (!area || !(c.areas || []).length || (c.areas || []).indexOf(area) !== -1);
    }).slice(0, 2);
    var featured = null;
    for (var i = 0; i < results.length; i++) { if (results[i] && results[i].featured === true) { featured = results[i]; break; } }
    var dot = " \u00b7 ";

    var section = el("section", "coach-offer");
    section.id = "private-coaches";
    section.setAttribute("aria-labelledby", "coach-offer-heading");
    var h = el("h2", null, (sport === "Scouts" || sport === "Other" ? "Private coaches & instructors in " : "Private " + word + " coaches in ") + town);
    h.id = "coach-offer-heading";
    section.appendChild(h);

    var f = el("article", "coach-tile coach-tile-featured " + (featured ? "coach-tile-filled" : "coach-tile-open"));
    var fb = el("div", "coach-tile-body");
    if (featured) {
      fb.appendChild(el("p", "coach-tile-tag coach-tag-paid", "Featured"));
      fb.appendChild(el("h3", null, featured.name));
      var fTowns = area ? town : (!(featured.areas || []).length ? "Knoxville area" : (featured.areas || []).slice(0, 2).map(homeTownLabel).join(", ") + ((featured.areas || []).length > 2 ? " +" + ((featured.areas || []).length - 2) : ""));
      fb.appendChild(el("p", "coach-tile-meta", [featured.ageDisplay, fTowns].filter(Boolean).join(dot)));
      if (featured.description) fb.appendChild(el("p", "coach-tile-text", featured.description.length > 140 ? featured.description.slice(0, 139).replace(/\s+\S*$/, "") + "\u2026" : featured.description));
      f.appendChild(fb);
      f.appendChild(offerLink("btn btn-outline coach-tile-btn", programPath(featured), "View program", ": " + featured.name));
    } else {
      fb.appendChild(el("h3", null, "Featured program spot open"));
      var ft = el("p", "coach-tile-text", "Free 3 months, then $40/mo \u00b7 ");
      ft.appendChild(el("span", "coach-tile-nowrap", "No contract"));
      fb.appendChild(ft);
      f.appendChild(fb);
      f.appendChild(offerLink("btn btn-outline coach-tile-btn", OFFER_PATH + "#featured", "Claim spot", ": featured program listing, free for 3 months"));
    }
    section.appendChild(f);

    var ul = el("ul", "coach-tiles");
    [0, 1].forEach(function (idx) {
      var li = el("li", "coach-tiles-item");
      var c = coaches[idx];
      var art = el("article", "coach-tile coach-tile-coach " + (c ? "coach-tile-filled" : "coach-tile-open"));
      var body = el("div", "coach-tile-body");
      if (c) {
        var person = el("div", "coach-tile-person");
        person.appendChild(el("span", "coach-tile-initials", coachInitials(c.name)));
        person.lastChild.setAttribute("aria-hidden", "true");
        person.appendChild(el("span", "coach-tile-tag", "Private coach"));
        body.appendChild(person);
        body.appendChild(el("h3", null, c.name));
        if (c.business) body.appendChild(el("p", "coach-tile-meta", c.business));
        var cTowns = area ? town : (!(c.areas || []).length ? "Knoxville area" : (c.areas || []).slice(0, 2).map(homeTownLabel).join(", ") + ((c.areas || []).length > 2 ? " +" + ((c.areas || []).length - 2) : ""));
        body.appendChild(el("p", "coach-tile-text", c.sport + dot + cTowns));
        if (c.ages) body.appendChild(el("p", "coach-tile-meta", c.ages));
        art.appendChild(body);
        var site = safeUrl(c.website);
        if (site) {
          var va = offerLink("btn btn-outline coach-tile-btn", site, "Visit website", ": " + c.name + " (opens in a new tab)");
          va.target = "_blank"; va.rel = "noopener noreferrer sponsored";
          art.appendChild(va);
        } else if (c.phone && String(c.phone).replace(/[^0-9]/g, "")) {
          art.appendChild(offerLink("btn btn-outline coach-tile-btn", "tel:" + String(c.phone).replace(/[^0-9+]/g, ""), "Call coach", ": " + c.name));
        } else if (c.email && c.email.indexOf("@") > 0 && !/[\s<>?]/.test(c.email)) {
          art.appendChild(offerLink("btn btn-outline coach-tile-btn", "mailto:" + c.email, "Email coach", ": " + c.name));
        }
      } else {
        body.appendChild(el("h3", null, "Coach spot open"));
        var mt = el("p", "coach-tile-meta", "Free 3 months, ");
        mt.appendChild(el("span", "coach-tile-nowrap", "then $25/mo"));
        body.appendChild(mt);
        art.appendChild(body);
        art.appendChild(offerLink("btn btn-outline coach-tile-btn", OFFER_PATH, "Get listed", " free as a " + word + " coach for 3 months"));
      }
      li.appendChild(art);
      ul.appendChild(li);
    });
    section.appendChild(ul);
    if (coaches.length < 2) section.appendChild(el("p", "coach-offer-note", "Open coach spots: no contract and no card needed."));
    return section;
  }

  function gridInsert(node, kind) {
    var li = el("li", "grid-insert grid-insert-" + kind);
    li.appendChild(node);
    return li;
  }

  function buildHomeGearTile() {
    var node = buildBanner();
    if (!node) return null;
    node.classList.add("gear-inline");
    return gridInsert(node, "gear");
  }

  var stickyBar = document.getElementById("sticky-filter-bar");
  var stickyJump = document.getElementById("sticky-filter-jump");
  var stickyCount = document.getElementById("sticky-filter-count");
  var stickyClear = document.getElementById("sticky-filter-clear");
  var filtersCardEl = document.querySelector(".filters");
  var filtersOutOfView = false;
  var lastMapMode = false;
  function syncStickyBar(mapMode) {
    if (typeof mapMode === "boolean") lastMapMode = mapMode;
    if (!stickyBar) return;
    stickyBar.hidden = !filtersOutOfView || lastMapMode;
  }
  if (stickyBar && filtersCardEl && "IntersectionObserver" in window) {
    var filterObs = new IntersectionObserver(function (entries) {
      filtersOutOfView = entries.length > 0 && !entries[0].isIntersecting && entries[0].boundingClientRect.bottom < 0;
      syncStickyBar();
    }, { threshold: 0 });
    filterObs.observe(filtersCardEl);
  }
  if (stickyJump && filtersCardEl) {
    stickyJump.addEventListener("click", function () {
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      filtersCardEl.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
      if (els.q) setTimeout(function () { els.q.focus({ preventScroll: true }); }, calm ? 0 : 280);
    });
  }
  if (stickyClear && els.clear) {
    stickyClear.addEventListener("click", function () {
      els.clear.click();
      if (filtersCardEl) filtersCardEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  var sportChips = document.querySelectorAll("#sport-chips .sport-chip");
  function syncSportChips() {
    for (var i = 0; i < sportChips.length; i++) {
      var on = (sportChips[i].getAttribute("data-sport") || "") === (state.activity || "");
      sportChips[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }
  for (var sci = 0; sci < sportChips.length; sci++) {
    sportChips[sci].addEventListener("click", function () {
      var v = this.getAttribute("data-sport") || "";
      state.activity = (state.activity === v && v !== "") ? "" : v;
      if (els.activity) els.activity.value = state.activity;
      syncSportChips();
      render();
    });
  }

  // Round 6: while any filter or search is active, the seasonal pills and the "Signing up now" strip
  // move below the results so the filtered results sit directly under the filter panel.
  // With no filters they stay in their original spot between the filters and the results.
  var seasonBarEl = document.querySelector("main .season-bar");
  var signupsStripEl = document.getElementById("signups");
  var resultsEl = document.getElementById("results");
  var listNoteEl = document.getElementById("list-note");
  function homeIsFiltered() {
    return !!(state.q || state.age || state.activity || state.season || state.area || state.mine || state.shared);
  }
  function placeHomeExtras() {
    if (!seasonBarEl || !signupsStripEl || !resultsEl || !seasonBarEl.parentNode) return;
    var filtered = homeIsFiltered();
    if (filtered) {
      if (signupsStripEl.previousElementSibling === resultsEl) return;
      resultsEl.parentNode.insertBefore(seasonBarEl, resultsEl.nextSibling);
      seasonBarEl.parentNode.insertBefore(signupsStripEl, seasonBarEl.nextSibling);
    } else {
      if (!listNoteEl || signupsStripEl.nextElementSibling === listNoteEl) return;
      listNoteEl.parentNode.insertBefore(seasonBarEl, listNoteEl);
      listNoteEl.parentNode.insertBefore(signupsStripEl, listNoteEl);
    }
    document.body.classList.toggle("home-filtered", filtered);
  }

  function render() {
    syncSportChips();
    syncWinterGuide();
    placeHomeExtras();
    var results = listings.filter(matches);
    lastGeo = null;
    if (state.sort === "distance" && pos && window.KNOX_GEO) {
      if (state.radius) {
        var inRange = [], unpinned = [];
        results.forEach(function (it) { var d = distanceOf(it); if (d == null) unpinned.push(it); else if (d <= state.radius) inRange.push(it); });
        lastGeo = { unpinned: unpinned.length, inRange: inRange.length };
        results = sortByDistance(inRange);
        if (state.incUnpinned) results = results.concat(unpinned);
      } else {
        results = sortByDistance(results);
        var noPin = results.filter(function (it) { return !pinOf(it); }).length;
        lastGeo = { unpinned: noPin, inRange: results.length - noPin };
      }
    }
    var mapMode = state.view === "map";
    var frag = document.createDocumentFragment();
    if (!mapMode) {
      var shown = results.slice(0, limit);
      var sportPicked = !!state.activity && OPTIONS.activity.indexOf(state.activity) !== -1 && shown.length > 0;
      // Place by position in the full result list; if "Show more" has not revealed that spot yet, wait.
      var coachAt = Math.min(3, results.length);
      var gearAt = Math.min(8, results.length);
      shown.forEach(function (item, i) {
        var cardLi = renderCard(item);
        if (sportPicked && results.length >= 4 && i === 3) cardLi.classList.add("grid-card-swap-4");
        frag.appendChild(cardLi);
        var pos = i + 1;
        if (sportPicked && pos === coachAt) frag.appendChild(gridInsert(buildHomeCoachSection(results), "coaches"));
        if (sportPicked && pos === gearAt) { var gearTile = buildHomeGearTile(); if (gearTile) frag.appendChild(gearTile); }
      });
    }
    els.list.textContent = "";
    els.list.classList.remove("is-loading");
    els.list.appendChild(frag);
    els.list.hidden = mapMode;
    els.empty.hidden = results.length !== 0;
    if (results.length === 0 && els.emptyTitle) {
      if (state.mine && !activeFilters().length) {
        els.emptyTitle.textContent = "Nothing saved yet";
        els.emptyText.textContent = "Tap Save on any program to add it to My Programs. It's saved on this device, no account needed.";
      } else if (lastGeo && state.radius) {
        els.emptyTitle.textContent = "No programs within " + state.radius + " mi";
        els.emptyText.textContent = "Try a bigger radius or remove a filter." + (lastGeo.unpinned ? " " + lastGeo.unpinned + " matching program" + (lastGeo.unpinned === 1 ? " has" : "s have") + " no map location. Use “Show them” above to include " + (lastGeo.unpinned === 1 ? "it." : "them.") : "");
      } else {
        els.emptyTitle.textContent = "No programs match those filters";
        els.emptyText.textContent = "Try removing a filter, picking a nearby area or searching with fewer words.";
      }
    }
    if (els.moreRow) {
      var left = results.length - Math.min(limit, results.length);
      els.moreRow.hidden = left <= 0 || mapMode;
      if (left > 0) {
        els.showMore.textContent = "Show " + Math.min(left, PAGE_SIZE) + " more programs";
        els.moreNote.textContent = "Showing " + Math.min(limit, results.length) + " of " + results.length;
      }
    }

    var total = listings.length;
    if (state.mine) els.count.textContent = results.length + " saved program" + (results.length === 1 ? "" : "s");
    else if (state.shared) els.count.textContent = results.length + " shared program" + (results.length === 1 ? "" : "s");
    else els.count.textContent = results.length === total
      ? "All " + total + " programs"
      : results.length + " of " + total + " programs";
    if (els.mine) els.mine.setAttribute("aria-pressed", state.mine ? "true" : "false");
    if (stickyCount) stickyCount.textContent = results.length + (results.length === 1 ? " result" : " results");
    if (stickyClear) stickyClear.hidden = !(state.q || state.age || state.activity || state.season || state.area || state.mine);
    syncStickyBar(mapMode);
    var selected = ["age", "activity", "season", "area"].filter(function (k) { return !!state[k]; }).length;
    ["age", "activity", "season", "area"].forEach(function (k) { els[k].classList.toggle("has-value", !!state[k]); });
    renderNote();
    syncUrl();
    nearUi();
    if (state.age !== lastAge) { lastAge = state.age; announceHome(); }

    var filters = activeFilters();
    els.pills.textContent = "";
    filters.forEach(function (f) {
      var li = el("li");
      var btn = el("button", "pill");
      btn.type = "button";
      btn.appendChild(el("span", "", f.label));
      btn.appendChild(el("span", "", "\u00d7"));
      btn.lastChild.setAttribute("aria-hidden", "true");
      btn.setAttribute("aria-label", "Remove filter " + f.label);
      btn.addEventListener("click", function () { setFilter(f.key, ""); });
      li.appendChild(btn);
      els.pills.appendChild(li);
    });
    els.clear.hidden = filters.length === 0 && !state.mine;

    renderAreaBanner();
    renderMapView(results, mapMode);
    // Keep the "Signing up now" section in sync with the Age / Activity / Area filters.
    if (window.KNOX_REG && typeof window.KNOX_REG.onFilter === "function") window.KNOX_REG.onFilter(state);
  }

  function setFilter(key, value) {
    limit = PAGE_SIZE;
    if (key === "shared") { state.shared = null; render(); return; }
    state[key] = value;
    els[key].value = value;
    render();
  }

  function clearAll() {
    ["q", "age", "activity", "season", "area"].forEach(function (k) { state[k] = ""; els[k].value = ""; });
    state.mine = false;
    state.shared = null;
    limit = PAGE_SIZE;
    render();
  }

  ["age", "activity", "season", "area"].forEach(function (k) {
    fillSelect(k);
    els[k].addEventListener("change", function () { state[k] = els[k].value; limit = PAGE_SIZE; render(); });
  });
  var qTimer = null;
  els.q.addEventListener("input", function () {
    clearTimeout(qTimer);
    qTimer = setTimeout(function () { state.q = els.q.value.trim(); limit = PAGE_SIZE; render(); }, 120);
  });
  if (els.showMore) els.showMore.addEventListener("click", function () {
    var first = limit;
    limit += PAGE_SIZE;
    render();
    // Move focus to the first newly shown card for keyboard and screen reader users.
    var next = els.list.children[first];
    var focusable = next && next.querySelector("a.link, button");
    if (focusable) focusable.focus({ preventScroll: true });
  });

  // ---- My list (favorites) ----
  function showMine(on) {
    state.mine = on;
    if (on) state.shared = null;
    limit = PAGE_SIZE;
    render();
  }
  if (els.mine) els.mine.addEventListener("click", function () { showMine(!state.mine); });
  if (els.navMine) els.navMine.addEventListener("click", function (e) {
    e.preventDefault();
    showMine(true);
    if (els.filters) els.filters.scrollIntoView({ behavior: motionOk() ? "smooth" : "auto", block: "start" });
  });
  if (FAV) FAV.onChange(function () { if (state.mine) render(); else renderNote(); });

  if (els.stat) els.stat.textContent = String(listings.length);
  els.clear.addEventListener("click", clearAll);
  els.emptyClear.addEventListener("click", clearAll);
  document.getElementById("filter-form").addEventListener("submit", function (e) { e.preventDefault(); });

  // ---- Deep links from landing pages: /?activity=Soccer&area=Farragut&season=Fall&age=6-8&q=text ----
  // Values are validated against OPTIONS (or trimmed and length-limited for q) before use.
  function applyQueryParams() {
    var params;
    try { params = new URLSearchParams(window.location.search); } catch (e) { return; }
    ["age", "activity", "season", "area"].forEach(function (k) {
      var v = params.get(k);
      if (v && OPTIONS[k].indexOf(v) !== -1) { state[k] = v; els[k].value = v; }
    });
    var q = params.get("q");
    if (q) {
      q = q.replace(/\s+/g, " ").trim().slice(0, 100);
      if (q) { state.q = q; els.q.value = q; }
    }
    if (params.get("mine") === "1") state.mine = true;
    if (params.get("view") === "map") state.view = "map";
    var list = params.get("list");
    if (list) {
      var known = {};
      listings.forEach(function (l) { known[l.id] = true; });
      var ids = list.split(",").filter(function (id) { return known[id]; }).slice(0, 200);
      if (ids.length) { state.shared = ids; state.mine = false; }
    }
  }
  applyQueryParams();

  // ---- Submit a Program / Advertise dialogs (contact: hello@knoxkidsports.com) ----
  var CONTACT_EMAIL = "hello@knoxkidsports.com";
  var lastOpener = null;

  function val(form, name) {
    var f = form.elements[name];
    return f ? String(f.value || "").trim() : "";
  }

  function buildMailto(form) {
    var kind = form.getAttribute("data-compose");
    var subject, lines;
    if (kind === "advertise") {
      var org = val(form, "org");
      subject = sponsorSubject
        ? sponsorSubject
        : "Advertising inquiry" + (org ? ": " + org : "") + " - Knox Kids Sports & Clubs";
      lines = [
        "Hi Knox Kids Sports & Clubs,",
        "",
        "I'm interested in advertising / featuring on knoxkidsports.com.",
        "",
        "Organization / business: " + org,
        "Placement interest: " + val(form, "placement"),
        "Details: " + val(form, "details"),
        "",
        "Thanks!"
      ];
    } else {
      var name = val(form, "name");
      subject = "Program submission" + (name ? ": " + name : "") + " - Knox Kids Sports & Clubs";
      lines = [
        "Hi Knox Kids Sports & Clubs,",
        "",
        "I'd like to suggest a program or share an update for the directory.",
        "",
        "Program name: " + name,
        "Activity / sport: " + val(form, "activity"),
        "Ages & season: " + val(form, "ages"),
        "Website: " + val(form, "website"),
        "Notes: " + val(form, "notes"),
        "",
        "Thanks!"
      ];
    }
    return "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
  }

  function refreshMailto(form) {
    var link = form.querySelector("[data-mailto]");
    if (link) link.href = buildMailto(form);
  }

  Array.prototype.forEach.call(document.querySelectorAll("form[data-compose]"), function (form) {
    refreshMailto(form);
    form.addEventListener("input", function () { refreshMailto(form); });
    form.addEventListener("change", function () { refreshMailto(form); });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    var link = form.querySelector("[data-mailto]");
    if (link) link.addEventListener("click", function () { refreshMailto(form); });
  });

  // "Sponsor [Area]" / "Sponsor [Activity]" button on a gear banner: open Advertise and pre-fill it.
  if (bannerSlot) {
    bannerSlot.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-sponsor-type]") : null;
      if (!btn) return;
      var type = btn.getAttribute("data-sponsor-type");
      var name = btn.getAttribute("data-sponsor-name") || "";
      var isArea = type === "area";
      sponsorSubject = (isArea ? "Area Banner Sponsorship - " : "Sport Banner Sponsorship - ") + name;
      var form = document.querySelector('form[data-compose="advertise"]');
      if (form) {
        var details = form.elements.details;
        if (details && !String(details.value || "").trim()) {
          sponsorPrefill = "I'm interested in sponsoring the " + name + (isArea ? " area banner." : " sport banner.");
          details.value = sponsorPrefill;
        }
        refreshMailto(form);
      }
      openDialog("advertise-dialog", btn);
    });
  }

  function openDialog(id, opener) {
    var dlg = document.getElementById(id);
    if (!dlg) return;
    // Opened from the header/footer instead of a banner: use the normal advertising subject.
    if (id === "advertise-dialog" && !(opener && opener.hasAttribute && opener.hasAttribute("data-sponsor-type"))) {
      sponsorSubject = "";
      var advForm = document.querySelector('form[data-compose="advertise"]');
      if (advForm) {
        var advDetails = advForm.elements.details;
        if (advDetails && sponsorPrefill && advDetails.value === sponsorPrefill) advDetails.value = "";
        sponsorPrefill = "";
        refreshMailto(advForm);
      }
    }
    lastOpener = opener || null;
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
    var first = dlg.querySelector("input, select, textarea");
    if (first) first.focus();
  }

  // Menu items (phone header menu) are hidden once the menu closes; send focus to the Menu button instead.
  function focusOpener(o) {
    var target = o;
    if (!o.offsetParent && o.getClientRects && !o.getClientRects().length) target = document.getElementById("menu-btn") || o;
    target.focus();
  }

  function closeDialog(dlg) {
    if (typeof dlg.close === "function") dlg.close();
    else {
      dlg.removeAttribute("open");
      if (lastOpener) focusOpener(lastOpener);
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-open-dialog]"), function (btn) {
    btn.addEventListener("click", function () { openDialog(btn.getAttribute("data-open-dialog"), btn); });
  });

  Array.prototype.forEach.call(document.querySelectorAll("dialog.inquiry"), function (dlg) {
    Array.prototype.forEach.call(dlg.querySelectorAll("[data-close-dialog]"), function (btn) {
      btn.addEventListener("click", function () { closeDialog(dlg); });
    });
    // Backdrop click: the dialog element itself is the target only outside its content.
    dlg.addEventListener("click", function (e) {
      if (e.target !== dlg) return;
      var r = dlg.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) closeDialog(dlg);
    });
    // Escape is handled natively by <dialog>; this covers the fallback path.
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && typeof dlg.showModal !== "function") closeDialog(dlg);
    });
    dlg.addEventListener("close", function () {
      if (lastOpener) { focusOpener(lastOpener); lastOpener = null; }
    });
  });

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function showCopyStatus(btn, message) {
    var status = btn.closest("form").querySelector(".copy-status");
    if (status) status.textContent = message;
    var original = btn.getAttribute("data-label") || btn.textContent;
    btn.setAttribute("data-label", original);
    if (message === "Copied!") {
      btn.textContent = "Copied!";
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(function () { btn.textContent = original; }, 2000);
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () { showCopyStatus(btn, "Copied!"); };
      var fail = function () {
        if (fallbackCopy(text)) done();
        else showCopyStatus(btn, "Copy failed. Please copy the address manually: " + text);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fail);
      } else {
        fail();
      }
    });
  });

  // ---- Map view + "Near me" distance sort ----
  // Leaflet, map.js and data/geo.js are loaded only when Map or Near me is first used, so the homepage stays light.
  // The visitor's location lives only in the "pos" variable (never stored, never sent anywhere).
  var pos = null; // { lat, lng, label }
  var lastAge = "";
  var lastGeo = null; // { unpinned, inRange } for the current distance view, set by render()
  var loaders = {};
  var V = "?v=2";

  function loadOnce(key, make) {
    if (!loaders[key]) {
      loaders[key] = make().catch(function (e) { delete loaders[key]; throw e; });
    }
    return loaders[key];
  }
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("Could not load " + src)); };
      document.head.appendChild(s);
    });
  }
  function loadCss(href) {
    return new Promise(function (resolve) {
      var l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = href;
      l.onload = resolve;
      l.onerror = resolve;
      document.head.appendChild(l);
    });
  }
  function ensureGeo() {
    if (window.KNOX_GEO) return Promise.resolve();
    return loadOnce("geo", function () { return loadScript("data/geo.js" + V); });
  }
  function ensureMap() {
    return loadOnce("map", function () {
      return Promise.all([
        ensureGeo(),
        loadCss("assets/vendor/leaflet/leaflet.css" + V),
        loadCss("assets/vendor/leaflet/MarkerCluster.css" + V),
        loadScript("assets/vendor/leaflet/leaflet.js" + V)
          .then(function () { return loadScript("assets/vendor/leaflet/leaflet.markercluster.js" + V); })
          .then(function () { return loadScript("map.js" + V); })
      ]);
    });
  }

  function pinOf(item) {
    var g = window.KNOX_GEO && window.KNOX_GEO.listings[item.id];
    return g ? { lat: g[0], lng: g[1], p: g[2] } : null;
  }
  function distanceOf(item) {
    if (!pos) return null;
    var g = pinOf(item);
    if (!g) return null;
    var R = 3958.8, rad = Math.PI / 180;
    var dLat = (g.lat - pos.lat) * rad, dLng = (g.lng - pos.lng) * rad;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(pos.lat * rad) * Math.cos(g.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
  }
  function fmtMiles(d) {
    if (d < 0.1) return "<0.1 mi";
    return (d < 10 ? d.toFixed(1) : String(Math.round(d))) + " mi";
  }
  function sortByDistance(results) {
    var keyed = results.map(function (item, i) { var d = distanceOf(item); return { item: item, d: d == null ? Infinity : d, i: i }; });
    keyed.sort(function (a, b) { return a.d !== b.d ? a.d - b.d : a.i - b.i; });
    return keyed.map(function (k) { return k.item; });
  }

  // Popup content for a map pin (DOM only, no innerHTML with listing data).
  function buildPopup(item) {
    var box = el("div", "pop");
    var top = el("div", "pop-top");
    var badges = el("div", "badges");
    (item.activities || []).forEach(function (a) { badges.appendChild(el("span", "badge badge-activity", actLabel(a))); });
    var d = distanceOf(item);
    if (d != null) badges.insertBefore(el("span", "badge badge-dist", fmtMiles(d)), badges.firstChild);
    top.appendChild(badges);
    if (item.id) {
      var fav = favButton(item);
      // Leaflet stops clicks inside popups from reaching document, so toggle here.
      fav.addEventListener("click", function (e) {
        e.stopPropagation();
        if (FAV) FAV.toast(FAV.toggle(item.id) ? "Saved to My Programs" : "Removed from My Programs");
      });
      top.appendChild(fav);
    }
    box.appendChild(top);
    var pn = el("h3", "pop-name");
    pn.appendChild(nameLink(item, false));
    if (window.KKS_ICONS && item.id) {
      var prow = el("div", "card-title-row pop-title-row");
      prow.appendChild(window.KKS_ICONS.icon(item, 36));
      prow.appendChild(pn);
      box.appendChild(prow);
    } else box.appendChild(pn);
    var dl = el("dl", "details");
    detailRow(dl, "Ages", item.ageDisplay);
    if ((item.areas || []).length) detailRow(dl, "Serves", item.areas.slice(0, 4).join(", ") + (item.areas.length > 4 ? " +" + (item.areas.length - 4) + " more" : ""));
    detailRow(dl, "Where", item.location);
    box.appendChild(dl);
    var card = el("div", "pop-card");
    card.appendChild(el("div", "badges"));
    var href = safeUrl(item.website);
    var actions = el("div", "card-actions");
    if (href) {
      var a = el("a", "link", "Visit official site \u2197");
      a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", "Visit official site: " + item.name + " (opens in a new tab)");
      actions.appendChild(a);
    }
    card.appendChild(actions);
    if (window.KNOX_REG && typeof window.KNOX_REG.decorateCard === "function") window.KNOX_REG.decorateCard(card, item);
    // Keep the popup compact: registration badge goes up top, "Report an update" stays on the list cards.
    var regBadge = card.querySelector(".badges .badge");
    if (regBadge) badges.insertBefore(regBadge, badges.firstChild);
    var rep = card.querySelector(".report-link");
    if (rep && rep.parentNode) rep.parentNode.removeChild(rep);
    var dlk = card.querySelector(".detail-link");
    if (dlk && dlk.parentNode) dlk.parentNode.removeChild(dlk);
    box.appendChild(card.querySelector(".card-actions"));
    return box;
  }

  var mapToken = 0;
  function renderMapView(results, mapMode) {
    if (!els.mapWrap) return;
    els.viewList.setAttribute("aria-pressed", mapMode ? "false" : "true");
    els.viewMap.setAttribute("aria-pressed", mapMode ? "true" : "false");
    els.mapWrap.hidden = !mapMode || results.length === 0;
    if (!mapMode || !results.length) return;
    els.mapNote.textContent = "Loading map\u2026";
    var token = ++mapToken;
    ensureMap().then(function () {
      if (token !== mapToken || state.view !== "map") return;
      var pins = [];
      results.forEach(function (item) { var g = pinOf(item); if (g) pins.push({ item: item, lat: g.lat, lng: g.lng }); });
      var missing = results.length - pins.length;
      var msg = pins.length
        ? "Showing " + pins.length + " program" + (pins.length === 1 ? "" : "s") + " on the map."
        : "None of these programs has a single fixed location to pin.";
      if (lastGeo && state.radius && !state.incUnpinned && lastGeo.unpinned) msg += " +" + lastGeo.unpinned + " program" + (lastGeo.unpinned === 1 ? "" : "s") + " without a map location " + (lastGeo.unpinned === 1 ? "isn't" : "aren't") + " shown (tap “Show them” above to list " + (lastGeo.unpinned === 1 ? "it" : "them") + ").";
      if (missing) msg += " " + missing + " program" + (missing === 1 ? "" : "s") + " without a single location (regional, online or multi-site) " + (missing === 1 ? "isn't" : "aren't") + " shown. See them in List view.";
      els.mapNote.textContent = msg;
      els.mapEl.hidden = pins.length === 0;
      if (!pins.length) return;
      window.KNOX_MAP.update({ container: els.mapEl, pins: pins, buildPopup: buildPopup, user: state.sort === "distance" ? pos : null, radiusMi: state.sort === "distance" ? state.radius : null });
    }, function () {
      els.mapNote.textContent = "The map couldn't load. Check your connection and try again, or switch back to List.";
    });
  }

  function setView(view, scroll) {
    if (state.view === view) return;
    state.view = view;
    limit = PAGE_SIZE;
    render();
    if (scroll && view === "map" && els.mapWrap && !els.mapWrap.hidden) els.mapWrap.scrollIntoView({ behavior: motionOk() ? "smooth" : "auto", block: "start" });
  }
  if (els.viewList) {
    els.viewList.addEventListener("click", function () { setView("list"); });
    els.viewMap.addEventListener("click", function () { setView("map", true); });
  }

  // ---- Near me / home search ----
  // Home + radius are remembered in this browser only (localStorage). The only thing ever sent anywhere is a typed street
  // address, once, when the visitor presses "Find programs", to OpenStreetMap Nominatim to look up coordinates.
  var HOME_KEY = "kks.home.v1";
  var nearKey = "";
  var NOMINATIM = "https://nominatim.openstreetmap.org/search";
  var addrCache = {};
  var lookingUp = false;

  function announceHome() {
    try { document.dispatchEvent(new CustomEvent("kks:home")); } catch (e) { /* old browsers */ }
  }
  window.KNOX_HOME = { get: function () { return pos; }, age: function () { return state.age; } };

  function saveHome() {
    try {
      if (!pos) { window.localStorage.removeItem(HOME_KEY); return; }
      window.localStorage.setItem(HOME_KEY, JSON.stringify({
        lat: Math.round(pos.lat * 1000) / 1000, lng: Math.round(pos.lng * 1000) / 1000,
        label: String(pos.label || "home").slice(0, 60), radius: state.radius || 0
      }));
    } catch (e) { /* private mode: just don't remember */ }
  }
  function restoreHome() {
    try {
      var h = JSON.parse(window.localStorage.getItem(HOME_KEY) || "null");
      if (!h || typeof h.lat !== "number" || typeof h.lng !== "number") return false;
      if (h.lat < 34 || h.lat > 38 || h.lng < -86 || h.lng > -81) return false;
      pos = { lat: h.lat, lng: h.lng, label: typeof h.label === "string" && h.label ? h.label.slice(0, 60) : "home" };
      state.radius = [5, 10, 15, 25].indexOf(h.radius) !== -1 ? h.radius : null;
      state.sort = "distance";
      return true;
    } catch (e) { return false; }
  }

  function nearUi() {
    if (!els.nearBtn) return;
    var on = state.sort === "distance" && !!pos;
    els.nearBtn.setAttribute("aria-pressed", on ? "true" : "false");
    var key = on ? [pos.label, state.radius, state.incUnpinned, lastGeo ? lastGeo.unpinned : "", lastGeo ? lastGeo.inRange : ""].join("|") : "off";
    if (key === nearKey) return;
    nearKey = key;
    els.nearSummary.textContent = "";
    if (!on) { els.nearStatus.hidden = true; return; }
    els.nearRadius.value = state.radius ? String(state.radius) : "0";
    var where = pos.label;
    var text = state.radius
      ? "Programs within " + state.radius + " mi of " + where + ", closest first (straight-line miles)."
      : "Closest first, in straight-line miles from " + where + ".";
    els.nearSummary.appendChild(document.createTextNode(text));
    if (lastGeo && lastGeo.unpinned) {
      var n = lastGeo.unpinned;
      if (state.radius) {
        els.nearSummary.appendChild(document.createTextNode(state.incUnpinned
          ? " Including " + n + " program" + (n === 1 ? "" : "s") + " without a map location (listed last). "
          : " +" + n + " program" + (n === 1 ? "" : "s") + " without a map location can\u2019t be placed by distance. "));
        var tog = el("button", "linkish", state.incUnpinned ? "Hide them" : "Show them");
        tog.type = "button";
        tog.addEventListener("click", function () { state.incUnpinned = !state.incUnpinned; limit = PAGE_SIZE; render(); });
        els.nearSummary.appendChild(tog);
      } else {
        els.nearSummary.appendChild(document.createTextNode(" " + n + " program" + (n === 1 ? " has" : "s have") + " no map location and come last."));
      }
    }
    els.nearStatus.hidden = false;
  }
  function openNearPanel(msg) {
    els.nearMsg.textContent = msg || "Type your street address, ZIP code or town and pick a distance to see every matching program nearby.";
    els.nearRadiusIn.value = state.radius ? String(state.radius) : (pos ? "0" : "10");
    els.nearPanel.hidden = false;
    ensureGeo().then(fillPlaces, function () {});
    els.nearWhere.focus();
  }
  function closeNearPanel() {
    // Keep keyboard focus on the page: if it was inside the panel being hidden, send it back to the Near me button.
    var hadFocus = els.nearPanel.contains(document.activeElement);
    els.nearPanel.hidden = true;
    if (hadFocus && els.nearBtn) els.nearBtn.focus();
  }
  var placesFilled = false;
  function fillPlaces() {
    if (placesFilled || !window.KNOX_GEO) return;
    placesFilled = true;
    Object.keys(window.KNOX_GEO.towns).forEach(function (t) { var o = document.createElement("option"); o.value = t; els.nearPlaces.appendChild(o); });
  }
  function usePosition(p, radius) {
    pos = p;
    state.sort = "distance";
    if (radius !== undefined) state.radius = radius;
    state.incUnpinned = false;
    limit = PAGE_SIZE;
    closeNearPanel();
    saveHome();
    render();
    announceHome();
  }
  function panelRadius() { var v = parseInt(els.nearRadiusIn.value, 10); return v > 0 ? v : null; }

  function requestLocation() {
    if (!navigator.geolocation) { openNearPanel("Your browser can't share a location. Type an address, ZIP code or town instead."); return; }
    els.nearMsg.textContent = "Finding your location\u2026 (it stays in your browser)";
    var radius = panelRadius();
    var geoReady = ensureGeo();
    // Called directly from the tap so the browser's permission prompt is allowed.
    navigator.geolocation.getCurrentPosition(function (p) {
      geoReady.then(function () { usePosition({ lat: p.coords.latitude, lng: p.coords.longitude, label: "your location" }, radius); }, function () { openNearPanel("Couldn't load distances. Check your connection and try again."); });
    }, function (err) {
      openNearPanel(err && err.code === 1
        ? "Location sharing is off, which is fine. Type an address, ZIP code or town instead."
        : "Couldn't find your location. Type an address, ZIP code or town instead.");
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
  }
  function lookupPlace(text) {
    var geo = window.KNOX_GEO;
    var t = String(text || "").trim().replace(/,?\s*(tn|tennessee)\.?$/i, "").trim();
    var zip = t.match(/^(\d{5})(-\d{4})?$/);
    if (zip) { var z = geo.zips[zip[1]]; return z ? { lat: z[0], lng: z[1], label: "ZIP " + zip[1] } : null; }
    var key = Object.keys(geo.towns).filter(function (k) { return k.toLowerCase() === t.toLowerCase(); })[0];
    return key ? { lat: geo.towns[key][0], lng: geo.towns[key][1], label: key } : null;
  }
  // Street addresses only: one request per explicit submit, limited to East Tennessee and the US (Nominatim usage policy:
  // no autocomplete, no bulk use, results cached for the session).
  function geocodeAddress(text) {
    var q = text.trim().replace(/\s+/g, " ").slice(0, 120);
    var ck = q.toLowerCase();
    if (addrCache[ck]) return Promise.resolve(addrCache[ck]);
    if (!window.fetch) return Promise.reject(new Error("nofetch"));
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 10000) : 0;
    var url = NOMINATIM + "?format=jsonv2&limit=1&countrycodes=us&bounded=1&viewbox=-84.8,36.5,-82.4,35.2&q=" + encodeURIComponent(q);
    return fetch(url, { headers: { Accept: "application/json" }, signal: ctl ? ctl.signal : undefined, referrerPolicy: "strict-origin-when-cross-origin" })
      .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (j) {
        clearTimeout(timer);
        var hit = j && j[0];
        var lat = hit ? parseFloat(hit.lat) : NaN, lng = hit ? parseFloat(hit.lon) : NaN;
        if (!isFinite(lat) || !isFinite(lng)) return null;
        var label = q.length > 40 ? q.slice(0, 38) + "\u2026" : q;
        var p = { lat: lat, lng: lng, label: label };
        addrCache[ck] = p;
        return p;
      }, function (e) { clearTimeout(timer); throw e; });
  }
  function setLookingUp(on) {
    lookingUp = on;
    els.nearGo.disabled = on;
    els.nearGo.textContent = on ? "Looking up\u2026" : "Find programs";
  }

  if (els.nearBtn) {
    els.nearBtn.addEventListener("click", function () {
      if (state.sort === "distance") { state.sort = ""; render(); announceHome(); return; }
      if (pos) { ensureGeo().then(function () { usePosition(pos); }, function () { openNearPanel("Couldn't load distances. Check your connection and try again."); }); return; }
      openNearPanel();
    });
    els.nearGps.addEventListener("click", requestLocation);
    els.nearCancel.addEventListener("click", function () { closeNearPanel(); });
    els.nearChange.addEventListener("click", function () { openNearPanel(); });
    els.nearForget.addEventListener("click", function () {
      pos = null; state.sort = ""; state.radius = null; state.incUnpinned = false;
      saveHome(); limit = PAGE_SIZE; render(); announceHome();
      if (els.nearBtn) els.nearBtn.focus(); // the Forget button just disappeared; keep focus on the page
    });
    els.nearRadius.addEventListener("change", function () {
      state.radius = parseInt(els.nearRadius.value, 10) || null;
      state.incUnpinned = false; limit = PAGE_SIZE; saveHome(); render();
    });
    els.nearPanel.addEventListener("submit", function (e) {
      e.preventDefault();
      if (lookingUp) return;
      var text = els.nearWhere.value;
      if (!text.trim()) { els.nearMsg.textContent = "Type a street address, ZIP code or town first."; return; }
      var radius = panelRadius();
      setLookingUp(true);
      ensureGeo().then(function () {
        var p = lookupPlace(text);
        if (p) { setLookingUp(false); usePosition(p, radius); return; }
        return geocodeAddress(text).then(function (hit) {
          setLookingUp(false);
          if (hit) usePosition(hit, radius);
          else els.nearMsg.textContent = "We couldn\u2019t find \u201c" + text.trim().slice(0, 40) + "\u201d in East Tennessee. Add the town (for example \u201c123 Main St, Maryville\u201d) or use a ZIP code.";
        });
      }).catch(function () {
        setLookingUp(false);
        els.nearMsg.textContent = "Couldn\u2019t look that address up right now. A ZIP code or town works without a lookup, or try again in a moment.";
      });
    });
    if (restoreHome()) ensureGeo().then(function () { render(); announceHome(); }, function () {});
  }

  render();
})();
