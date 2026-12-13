/* Knox Kids Sports & Clubs – vanilla JS, no build step. Data lives in data/listings.js */
(function () {
  "use strict";

  // Filter options. Values here must match the values used in data/listings.js exactly.
  var OPTIONS = {
    age: ["3-5", "6-8", "9-12", "13-15"],
    activity: ["Soccer", "Baseball/Softball", "Basketball", "Flag Football", "Lacrosse", "Hockey", "Martial Arts", "Swimming", "Dance", "Scouts", "Parks & Rec", "Golf", "Cheer", "Outdoors", "Other"],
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

  var state = { q: "", age: "", activity: "", season: "", area: "", mine: false, shared: null };
  var PAGE_SIZE = 24;
  var limit = PAGE_SIZE;
  var FAV = window.KKS_FAV || null;
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20.6s-7.6-4.7-9.4-9.1C1.3 8.3 3.3 4.6 6.9 4.6c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.6 0 5.6 3.7 4.3 6.9-1.8 4.4-9.4 9.1-9.4 9.1z"/></svg>';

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
    navMine: document.getElementById("nav-mine"),
    note: document.getElementById("list-note"),
    filters: document.getElementById("filters"),
    toggle: document.getElementById("filter-toggle"),
    filterCount: document.getElementById("filter-count"),
    filterDone: document.getElementById("filter-done"),
    stat: document.getElementById("stat-programs")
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
    OPTIONS[key].forEach(function (value) {
      select.appendChild(new Option(value, value));
    });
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
      var haystack = [item.name, item.description, item.location, item.ageDisplay, item.seasonDisplay]
        .concat(item.activities || [], item.areas || []).join(" ").toLowerCase();
      var words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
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
    btn.setAttribute("aria-label", (on ? "Remove " : "Save ") + item.name + (on ? " from" : " to") + " My list");
    btn.innerHTML = HEART; // static markup constant, no listing data
    return btn;
  }

  function renderCard(item) {
    var li = el("li");
    var card = el("article", "card" + (item.featured ? " is-featured" : ""));

    var top = el("div", "card-top");
    var badges = el("div", "badges");
    if (item.featured) badges.appendChild(el("span", "badge badge-featured", "Featured"));
    (item.activities || []).forEach(function (a) { badges.appendChild(el("span", "badge badge-activity", a)); });
    top.appendChild(badges);
    if (item.id) top.appendChild(favButton(item));
    card.appendChild(top);

    card.appendChild(el("h2", "", item.name));
    card.appendChild(el("p", "desc", item.description));

    var dl = el("dl", "details");
    detailRow(dl, "Ages", item.ageDisplay);
    detailRow(dl, "Season", item.seasonDisplay);
    if ((item.areas || []).length) detailRow(dl, "Serves", item.areas.join(", "));
    detailRow(dl, "Where", item.location);
    dl.appendChild(el("dt", "", "Contact"));
    dl.appendChild(contactNode(item.contact));
    card.appendChild(dl);

    var href = safeUrl(item.website);
    if (href) {
      var actions = el("div", "card-actions");
      var a = el("a", "link", "Visit official site ");
      var arrow = el("span", "", "\u2197");
      arrow.setAttribute("aria-hidden", "true");
      a.appendChild(arrow);
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", "Visit official site: " + item.name + " (opens in a new tab)");
      actions.appendChild(a);
      card.appendChild(actions);
    }
    // Registration badge, Register link and "Report an update" (signups.js + data/registrations.js).
    if (window.KNOX_REG && typeof window.KNOX_REG.decorateCard === "function") window.KNOX_REG.decorateCard(card, item);
    li.appendChild(card);
    return li;
  }

  function activeFilters() {
    var out = [];
    ["age", "activity", "season", "area"].forEach(function (k) {
      if (state[k]) out.push({ key: k, label: LABELS[k] + ": " + state[k] });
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

    var list = el("ul", "retailer-list");
    prepared.retailers.forEach(function (r) {
      var href = safeUrl(r.url);
      if (!href) return;
      var li = el("li");
      var a = externalLink("retailer-link", href, r.rel);
      a.appendChild(el("span", "retailer-name", r.name));
      if (r.tagline) a.appendChild(el("span", "retailer-tagline", r.tagline));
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
      actions.push(noteButton("Save all to My list", "btn", function () {
        if (!FAV) return;
        var current = FAV.get();
        state.shared.forEach(function (id) { if (current.indexOf(id) === -1) current.push(id); });
        FAV.set(current);
        FAV.toast("Saved to My list");
      }));
    } else {
      var n = FAV ? FAV.get().length : 0;
      p.textContent = n
        ? "Your saved programs (" + n + "). Your list stays on this device."
        : "Your list is empty. Tap the heart on any program to save it here.";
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
    if (state.shared) params.set("list", state.shared.join(","));
    var qs = params.toString();
    try { window.history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : "") + window.location.hash); } catch (e) { /* file:// etc. */ }
  }

  function render() {
    var results = listings.filter(matches);
    var frag = document.createDocumentFragment();
    results.slice(0, limit).forEach(function (item) { frag.appendChild(renderCard(item)); });
    els.list.textContent = "";
    els.list.classList.remove("is-loading");
    els.list.appendChild(frag);
    els.empty.hidden = results.length !== 0;
    if (results.length === 0 && els.emptyTitle) {
      if (state.mine && !activeFilters().length) {
        els.emptyTitle.textContent = "Nothing saved yet";
        els.emptyText.textContent = "Tap the heart on any program to add it to My list. It's saved on this device, no account needed.";
      } else {
        els.emptyTitle.textContent = "No programs match those filters";
        els.emptyText.textContent = "Try removing a filter, picking a nearby area or searching with fewer words.";
      }
    }
    if (els.moreRow) {
      var left = results.length - Math.min(limit, results.length);
      els.moreRow.hidden = left <= 0;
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
    if (els.filterDone) els.filterDone.textContent = results.length ? "Show " + results.length + " program" + (results.length === 1 ? "" : "s") : "No matches yet";
    var selected = ["age", "activity", "season", "area"].filter(function (k) { return !!state[k]; }).length;
    if (els.filterCount) { els.filterCount.textContent = selected ? String(selected) : ""; els.filterCount.hidden = !selected; }
    ["age", "activity", "season", "area"].forEach(function (k) { els[k].classList.toggle("has-value", !!state[k]); });
    renderNote();
    syncUrl();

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
    if (els.filters) els.filters.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  if (FAV) FAV.onChange(function () { if (state.mine) render(); else renderNote(); });

  // ---- Collapsible filters on phones ----
  var narrow = window.matchMedia ? window.matchMedia("(max-width: 699px)") : null;
  function setOpen(open) {
    if (!els.filters) return;
    els.filters.classList.toggle("is-open", open);
    if (els.toggle) els.toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  function applyLayout() {
    if (!els.filters) return;
    var collapsible = !!(narrow && narrow.matches);
    els.filters.classList.toggle("is-collapsible", collapsible);
    setOpen(!collapsible);
  }
  applyLayout();
  if (narrow) {
    if (narrow.addEventListener) narrow.addEventListener("change", applyLayout);
    else if (narrow.addListener) narrow.addListener(applyLayout);
  }
  if (els.toggle) els.toggle.addEventListener("click", function () { setOpen(!els.filters.classList.contains("is-open")); });
  if (els.filterDone) els.filterDone.addEventListener("click", function () {
    setOpen(false);
    var results = document.getElementById("results");
    if (results) results.scrollIntoView({ behavior: "smooth", block: "start" });
  });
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

  function closeDialog(dlg) {
    if (typeof dlg.close === "function") dlg.close();
    else {
      dlg.removeAttribute("open");
      if (lastOpener) lastOpener.focus();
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
      if (lastOpener) { lastOpener.focus(); lastOpener = null; }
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

  render();
})();
