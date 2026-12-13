/* Knox Kids Sports & Clubs – vanilla JS, no build step. Data lives in data/listings.js */
(function () {
  "use strict";

  // Filter options. Values here must match the values used in data/listings.js exactly.
  var OPTIONS = {
    age: ["3-5", "6-8", "9-12", "13-15"],
    activity: ["Soccer", "Baseball/Softball", "Basketball", "Flag Football", "Lacrosse", "Hockey", "Martial Arts", "Swimming", "Dance", "Scouts", "Parks & Rec", "Golf", "Cheer", "Other"],
    season: ["Spring", "Summer", "Fall", "Winter", "Year-round"],
    area: ["West Knox", "Farragut", "North Knox", "East Knox", "City", "Maryville", "Alcoa", "Oak Ridge", "Powell", "Clinton", "Sevierville"]
  };
  var LABELS = { age: "Age group", activity: "Activity", season: "Season", area: "Area" };
  // Which listing field each filter checks.
  var FIELDS = { age: "ageGroups", activity: "activities", season: "seasons", area: "areas" };

  var listings = (window.KNOX_LISTINGS || []).slice().sort(function (a, b) {
    if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1;
    return a.name.localeCompare(b.name);
  });

  var state = { q: "", age: "", activity: "", season: "", area: "" };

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
    empty: document.getElementById("empty")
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

  function renderCard(item) {
    var li = el("li");
    var card = el("article", "card" + (item.featured ? " is-featured" : ""));

    card.appendChild(el("h2", "", item.name));

    var badges = el("div", "badges");
    if (item.featured) badges.appendChild(el("span", "badge badge-featured", "Featured"));
    (item.activities || []).forEach(function (a) { badges.appendChild(el("span", "badge badge-activity", a)); });
    (item.seasons || []).forEach(function (s) { badges.appendChild(el("span", "badge badge-season", s)); });
    (item.areas || []).forEach(function (a) { badges.appendChild(el("span", "badge badge-area", a)); });
    card.appendChild(badges);

    card.appendChild(el("p", "desc", item.description));

    var dl = el("dl", "details");
    detailRow(dl, "Ages", item.ageDisplay);
    detailRow(dl, "Season", item.seasonDisplay);
    detailRow(dl, "Location", item.location);
    detailRow(dl, "Contact", item.contact);
    card.appendChild(dl);

    var href = safeUrl(item.website);
    if (href) {
      var actions = el("div", "card-actions");
      var a = el("a", "link", "Website / registration");
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", "Website and registration for " + item.name + " (opens in a new tab)");
      actions.appendChild(a);
      card.appendChild(actions);
    }
    li.appendChild(card);
    return li;
  }

  function activeFilters() {
    var out = [];
    ["age", "activity", "season", "area"].forEach(function (k) {
      if (state[k]) out.push({ key: k, label: LABELS[k] + ": " + state[k] });
    });
    if (state.q) out.push({ key: "q", label: "Search: \u201c" + state.q + "\u201d" });
    return out;
  }

  // ---- Area banner (paid local sponsor, or fallback Youth Sports Gear banner) ----
  // Data lives in data/sponsors.js (window.KNOX_SPONSORS). Shown only when an Area is selected.
  var sponsors = window.KNOX_SPONSORS || null;
  var bannerSlot = document.getElementById("area-banner");
  var sponsorArea = ""; // area requested from a "Sponsor [Area]" button; used in the advertise email subject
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

  function renderPaidBanner(sponsor, area) {
    var box = el("aside", "area-banner is-paid");
    box.setAttribute("aria-label", "Local sponsor for " + area);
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
    text.appendChild(el("span", "area-banner-label area-banner-label-paid", "Local Sponsor"));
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

  function renderGearBanner(gear, area) {
    var box = el("aside", "area-banner is-gear");
    box.setAttribute("aria-label", "Youth sports gear for " + area);
    var body = el("div", "area-banner-body");
    var text = el("div", "area-banner-text");
    text.appendChild(el("span", "area-banner-label", gear.label || "Youth Sports Gear"));
    text.appendChild(el("p", "area-banner-title", "Gear Up for " + area + " Sports"));
    if (gear.headline) text.appendChild(el("p", "area-banner-headline", gear.headline));
    body.appendChild(text);
    box.appendChild(body);

    var affiliate = gear.isAffiliate === true;
    var rel = affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer";
    var list = el("ul", "retailer-list");
    (gear.retailers || []).forEach(function (r) {
      var href = r && safeUrl(r.url);
      if (!href) return;
      var li = el("li");
      var a = externalLink("retailer-link", href, rel);
      a.appendChild(el("span", "retailer-name", r.name));
      if (r.tagline) a.appendChild(el("span", "retailer-tagline", r.tagline));
      a.setAttribute("aria-label", r.name + (r.tagline ? " \u2013 " + r.tagline : "") + " (opens in a new tab)");
      li.appendChild(a);
      list.appendChild(li);
    });
    box.appendChild(list);

    var foot = el("div", "area-banner-foot");
    if (affiliate) {
      foot.appendChild(el("p", "area-banner-disclosure", gear.affiliateDisclosure ||
        "Affiliate links: we may earn a commission from qualifying purchases at no extra cost to you."));
    }
    var sponsorBtn = el("button", "area-banner-sponsor", "Sponsor " + area + " \u2192");
    sponsorBtn.type = "button";
    sponsorBtn.setAttribute("data-sponsor-area", area);
    sponsorBtn.setAttribute("aria-haspopup", "dialog");
    foot.appendChild(sponsorBtn);
    box.appendChild(foot);
    return box;
  }

  function renderAreaBanner() {
    if (!bannerSlot) return;
    bannerSlot.textContent = "";
    var area = state.area;
    if (!area || !sponsors || OPTIONS.area.indexOf(area) === -1) {
      bannerSlot.hidden = true;
      return;
    }
    var paid = typeof sponsors.getAreaSponsor === "function" ? sponsors.getAreaSponsor(area) : null;
    var node = paid ? renderPaidBanner(paid, area) : (sponsors.defaultGearBanner ? renderGearBanner(sponsors.defaultGearBanner, area) : null);
    if (!node) { bannerSlot.hidden = true; return; }
    bannerSlot.appendChild(node);
    bannerSlot.hidden = false;
  }

  function render() {
    var results = listings.filter(matches);
    var frag = document.createDocumentFragment();
    results.forEach(function (item) { frag.appendChild(renderCard(item)); });
    els.list.textContent = "";
    els.list.appendChild(frag);
    els.empty.hidden = results.length !== 0;

    els.count.textContent = results.length === listings.length
      ? "Showing all " + listings.length + " programs"
      : "Showing " + results.length + " of " + listings.length + " programs";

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
    els.clear.hidden = filters.length === 0;

    renderAreaBanner();
  }

  function setFilter(key, value) {
    state[key] = value;
    els[key].value = value;
    render();
  }

  function clearAll() {
    ["q", "age", "activity", "season", "area"].forEach(function (k) { state[k] = ""; els[k].value = ""; });
    render();
  }

  ["age", "activity", "season", "area"].forEach(function (k) {
    fillSelect(k);
    els[k].addEventListener("change", function () { state[k] = els[k].value; render(); });
  });
  els.q.addEventListener("input", function () { state.q = els.q.value.trim(); render(); });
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
      subject = sponsorArea
        ? "Area Banner Sponsorship - " + sponsorArea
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

  // "Sponsor [Area]" button on the fallback banner: open Advertise and pre-fill the area.
  if (bannerSlot) {
    bannerSlot.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-sponsor-area]") : null;
      if (!btn) return;
      sponsorArea = btn.getAttribute("data-sponsor-area") || "";
      var form = document.querySelector('form[data-compose="advertise"]');
      if (form) {
        var details = form.elements.details;
        if (details && !String(details.value || "").trim()) {
          sponsorPrefill = "I'm interested in sponsoring the " + sponsorArea + " area banner.";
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
    if (id === "advertise-dialog" && !(opener && opener.hasAttribute && opener.hasAttribute("data-sponsor-area"))) {
      sponsorArea = "";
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
