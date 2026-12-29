/* Knox Kids Sports & Clubs – "Signing up now", registration badges, Add your program form.
 * Vanilla JS, no build step. Registration data lives in data/registrations.js (window.KNOX_REGISTRATIONS).
 * Every status is computed from the dates in the browser, so expired windows disappear on their own.
 * Also loadable from Node (scripts/build-signup-pages.js) for the status logic only.
 */
(function (root) {
  "use strict";

  var DAY = 86400000;
  var SOON_DAYS = 30;      // "Opens soon" = opens within this many days
  var CLOSING_DAYS = 14;   // "Closing soon" = deadline within this many days
  var STALE_DAYS = 120;    // open windows with no end date stop showing this long after "verified"
  var CONTACT_EMAIL = "hello@knoxkidsports.com";
  var SITE = "https://knoxkidsports.com";
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function parse(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || "");
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : null;
  }
  // Today's calendar date in the visitor's time zone, as a UTC midnight timestamp.
  function dayOf(now) {
    now = now || new Date();
    return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  }
  function fmt(ts, today) {
    var d = new Date(ts);
    var s = MONTHS[d.getUTCMonth()] + " " + d.getUTCDate();
    if (today == null || new Date(today).getUTCFullYear() !== d.getUTCFullYear()) s += ", " + d.getUTCFullYear();
    return s;
  }
  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }

  /**
   * Live status of a registration window.
   * state: "open" | "soon" (opens within 30 days) | "upcoming" | "closed" | "stale" | "none"
   */
  function status(reg, now) {
    if (!reg) return { state: "none" };
    var t = dayOf(now);
    var opens = parse(reg.opens), closes = parse(reg.closes), hide = parse(reg.hideAfter), verified = parse(reg.verified);
    var out = { state: "open", closing: false, opens: opens, closes: closes, daysToOpen: null, daysToClose: null };
    if (reg.status === "closed" && (opens == null || t < opens)) return { state: "closed" };
    if ((closes != null && t > closes) || (hide != null && t > hide)) return { state: "closed" };
    if (opens != null && t < opens) {
      out.daysToOpen = Math.round((opens - t) / DAY);
      out.state = out.daysToOpen <= SOON_DAYS ? "soon" : "upcoming";
    } else if (closes == null && hide == null && verified != null && t - verified > STALE_DAYS * DAY) {
      return { state: "stale" };
    }
    if (closes != null) out.daysToClose = Math.round((closes - t) / DAY);
    out.closing = out.state === "open" && out.daysToClose != null && out.daysToClose <= CLOSING_DAYS;

    if (out.state === "open") {
      out.label = out.closing ? "Closing soon" : "Open now";
      if (closes == null) out.detail = hide != null ? "Open now \u00b7 through " + fmt(hide, t) : "Open now \u00b7 no deadline posted";
      else if (out.daysToClose === 0) out.detail = "Closes today (" + fmt(closes, t) + ")";
      else out.detail = "Closes in " + plural(out.daysToClose, "day") + " (" + fmt(closes, t) + ")";
      out.short = closes == null ? "Registration open" : "Registration open \u00b7 closes " + fmt(closes, t);
    } else {
      out.label = out.state === "soon" ? "Opens soon" : "Opens " + fmt(opens, t);
      out.detail = (out.daysToOpen === 1 ? "Opens tomorrow" : "Opens in " + plural(out.daysToOpen, "day")) + " (" + fmt(opens, t) + ")" +
        (closes != null ? " \u00b7 closes " + fmt(closes, t) : "");
      out.short = "Registration opens " + fmt(opens, t);
    }
    return out;
  }

  // Listings with an open or soon-opening window, soonest deadline first.
  function active(listings, regs, now, includeUpcoming) {
    var out = [];
    (listings || []).forEach(function (item) {
      var reg = regs && regs[item.id];
      var s = status(reg, now);
      if (s.state === "open" || s.state === "soon" || (includeUpcoming && s.state === "upcoming")) out.push({ item: item, reg: reg, s: s });
    });
    var rank = { open: 0, soon: 1, upcoming: 2 };
    out.sort(function (a, b) {
      if (a.s.state !== b.s.state) return rank[a.s.state] - rank[b.s.state];
      if (a.s.state === "open") {
        var ac = a.s.daysToClose == null ? 1e9 : a.s.daysToClose, bc = b.s.daysToClose == null ? 1e9 : b.s.daysToClose;
        if (ac !== bc) return ac - bc;
      } else if (a.s.daysToOpen !== b.s.daysToOpen) return a.s.daysToOpen - b.s.daysToOpen;
      return a.item.name.localeCompare(b.item.name);
    });
    return out;
  }

  function reportMailto(item) {
    var subject = "Listing update: " + item.name + " - Knox Kids Sports & Clubs";
    var body = [
      "Hi Knox Kids Sports & Clubs,",
      "",
      "I have an update for this listing:",
      "Listing: " + item.name + " (id: " + item.id + ")",
      "",
      "What needs to change (dates, ages, website, location, etc.):",
      "",
      "",
      "Registration link and dates (if any):",
      "",
      "Official page that shows this info:",
      "",
      "My name / role (optional):",
      "",
      "Thanks!"
    ].join("\n");
    return "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  // Register button logic for directory cards. Only for windows that are open now, or open within 14 days on a known date.
  // Dates come from data/registrations.js (verified on official sites); status is recomputed from today in the browser.
  var CARD_SOON_DAYS = 14;
  function cardReg(reg, now) {
    if (!reg || !(reg.opens || reg.closes || reg.hideAfter)) return null; // no verified date: keep the plain "Visit official site" link
    var s = status(reg, now);
    var t = dayOf(now);
    if (s.state === "open") {
      // hideAfter is only when we stop listing it (event date), not a registration deadline, so only "closes" is stated.
      var line = s.closes != null ? "Registration open, closes " + fmt(s.closes, t) : "Registration open";
      return { open: true, closing: !!s.closing, line: line, s: s };
    }
    if (s.state === "soon" && s.opens != null && s.daysToOpen != null && s.daysToOpen <= CARD_SOON_DAYS) {
      return { open: false, closing: false, line: "Opens " + fmt(s.opens, t), s: s };
    }
    return null;
  }

  var api = { status: status, active: active, cardReg: cardReg, fmt: fmt, parse: parse, dayOf: dayOf, reportMailto: reportMailto, SOON_DAYS: SOON_DAYS, CLOSING_DAYS: CLOSING_DAYS, STALE_DAYS: STALE_DAYS };
  if (typeof module === "object" && module.exports) { module.exports = api; return; }
  root.KNOX_REG = api;
  if (typeof document === "undefined") return;

  // ------------------------------------------------------------------ browser only
  var regs = root.KNOX_REGISTRATIONS || {};
  var listings = root.KNOX_LISTINGS || [];
  // For testing: ?today=2027-01-30 simulates another date.
  var NOW = (function () {
    try {
      var p = new URLSearchParams(root.location.search).get("today");
      var ts = parse(p);
      if (ts != null) return new Date(new Date(ts).getUTCFullYear(), new Date(ts).getUTCMonth(), new Date(ts).getUTCDate());
    } catch (e) { /* ignore */ }
    return new Date();
  })();
  api.now = NOW;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }
  function safeUrl(url) {
    try {
      var u = new URL(url);
      return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
    } catch (e) { return null; }
  }
  function extLink(className, href, text, label) {
    var a = el("a", className, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    if (label) a.setAttribute("aria-label", label);
    return a;
  }
  function badgeClass(s) {
    return "reg-badge " + (s.state === "open" ? (s.closing ? "reg-closing" : "reg-open") : "reg-soon");
  }

  function signupCard(entry) {
    var item = entry.item, reg = entry.reg, s = entry.s;
    var li = el("li");
    var card = el("article", "signup-card");
    var top = el("div", "signup-top");
    top.appendChild(el("span", badgeClass(s), s.label));
    if (reg.season) top.appendChild(el("span", "signup-season", reg.season));
    if (root.KKS_SAVED && item.id) top.appendChild(root.KKS_SAVED.button(item.id, item.name));
    card.appendChild(top);
    var nameEl = el("h3", "signup-name", item.name);
    if (item.id && root.KKS_ICONS && typeof root.KKS_ICONS.icon === "function") {
      var nameRow = el("div", "card-title-row signup-title-row");
      nameRow.appendChild(root.KKS_ICONS.icon(item, 36));
      nameRow.appendChild(nameEl);
      card.appendChild(nameRow);
    } else card.appendChild(nameEl);
    card.appendChild(el("p", "signup-when" + (s.closing ? " is-urgent" : ""), s.detail));
    var meta = [];
    if (item.ageDisplay) meta.push(item.ageDisplay);
    if (item.areas && item.areas.length) meta.push(item.areas.length > 3 ? item.areas.slice(0, 3).join(", ") + " +" + (item.areas.length - 3) : item.areas.join(", "));
    if (meta.length) card.appendChild(el("p", "signup-meta", meta.join(" \u00b7 ")));
    if (reg.note) card.appendChild(el("p", "signup-note", reg.note));
    var href = safeUrl(reg.url) || safeUrl(item.website);
    var actions = el("div", "signup-actions");
    if (href) actions.appendChild(extLink("btn signup-register", href, s.state === "open" ? "Register" : "Registration info", (s.state === "open" ? "Register for " : "Registration info for ") + item.name + " (opens in a new tab)"));
    var src = safeUrl(reg.source);
    if (src && reg.verified) {
      var v = parse(reg.verified);
      var checked = "Checked " + fmt(v, dayOf(NOW));
      actions.appendChild(extLink("signup-source", src, checked, checked + ": official source for " + item.name + " dates (opens in a new tab)"));
    }
    var cal = root.KKS_CAL ? root.KKS_CAL.button(item.id, item.name, "cal-btn") : null;
    if (cal) actions.appendChild(cal);
    card.appendChild(actions);
    li.appendChild(card);
    return li;
  }

  // ---- Homepage / sign-ups page section ------------------------------------
  var section = document.getElementById("signups");
  var FIELDS = { age: "ageGroups", activity: "activities", area: "areas" };
  var filters = {};
  var expanded = false;
  var INITIAL = (root.innerWidth || 1024) < 600 ? 3 : 6; // fewer cards on phones so listings stay close

  function filterLabel() {
    var parts = [];
    if (filters.activity) parts.push(root.KNOX_SPONSORS && root.KNOX_SPONSORS.activityLabel ? root.KNOX_SPONSORS.activityLabel(filters.activity) : filters.activity);
    if (filters.age) parts.push("ages " + filters.age);
    if (filters.area) parts.push(filters.area);
    return parts.join(", ");
  }

  var isStrip = !!section && section.classList.contains("signups-strip");
  var track = null;

  function renderSection() {
    if (!section) return;
    var list = section.querySelector("[data-signup-list]");
    var status = section.querySelector("[data-signup-status]");
    var more = section.querySelector("[data-signup-more]");
    // Homepage strip: always shows every active sign-up (it sits above the filters and does not
    // change when filters change, so nothing moves while typing or picking a filter).
    var limit = isStrip || section.hasAttribute("data-show-all") ? Infinity : INITIAL;
    var all = active(listings, regs, NOW, section.hasAttribute("data-include-upcoming"));
    var shown = all.filter(function (e) {
      if (isStrip) return true;
      for (var k in FIELDS) {
        if (filters[k] && (e.item[FIELDS[k]] || []).indexOf(filters[k]) === -1) return false;
      }
      return true;
    });
    list.textContent = "";
    var frag = document.createDocumentFragment();
    shown.slice(0, expanded ? Infinity : limit).forEach(function (e) { frag.appendChild(signupCard(e)); });
    list.appendChild(frag);
    var label = filterLabel();
    var openCount = shown.filter(function (e) { return e.s.state === "open"; }).length;
    if (!all.length) {
      // Nothing open or opening soon anywhere: hide the whole section.
      section.hidden = true;
      return;
    } else if (!shown.length) {
      status.textContent = "No open sign-ups match " + label + " right now. " + all.length + " other programs are signing up.";
    } else {
      status.textContent = (openCount ? plural(openCount, "program") + " open now" : "") +
        (shown.length - openCount ? (openCount ? ", " : "") + (shown.length - openCount) + " opening soon" : "") +
        (label ? " for " + label : "") + ".";
    }
    if (more) {
      var hidden = shown.length - Math.min(shown.length, limit);
      more.hidden = expanded || hidden <= 0;
      more.textContent = "Show " + hidden + " more";
    }
    section.hidden = false;
    if (isStrip) {
      Array.prototype.forEach.call(section.querySelectorAll("[data-signups-count], [data-signups-total]"), function (n) { n.textContent = String(all.length); });
      if (track) track.refresh();
    }
  }

  if (section) {
    var moreBtn = section.querySelector("[data-signup-more]");
    if (moreBtn) moreBtn.addEventListener("click", function () { expanded = true; section.classList.add("is-expanded"); renderSection(); });
    renderSection();
  }

  // Homepage strip: Previous / Next arrows scroll by about one card; disabled at the ends.
  if (isStrip) {
    (function () {
      var list = document.getElementById("signups-track") || section.querySelector("[data-signup-list]");
      var prev = section.querySelector("[data-signups-prev]");
      var next = section.querySelector("[data-signups-next]");
      if (!list) return;
      var reduce = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
      function step() {
        var li = list.querySelector("li");
        var gap = parseFloat(root.getComputedStyle(list).columnGap || root.getComputedStyle(list).gap) || 12;
        var w = li ? li.getBoundingClientRect().width + gap : list.clientWidth * 0.8;
          return w;
      }
      function refresh() {
        var max = list.scrollWidth - list.clientWidth;
        if (prev) prev.disabled = list.scrollLeft <= 2;
        if (next) next.disabled = list.scrollLeft >= max - 2;
        var arrows = section.querySelector(".signups-nav");
        if (arrows) arrows.hidden = max <= 2;
      }
      function go(dir) {
        list.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
      }
      if (prev) prev.addEventListener("click", function () { go(-1); });
      if (next) next.addEventListener("click", function () { go(1); });
      var ticking = false;
      list.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        root.requestAnimationFrame(function () { ticking = false; refresh(); });
      }, { passive: true });
      root.addEventListener("resize", refresh);
      track = { refresh: refresh };
      refresh();
    })();
  }

  // Called by app.js whenever directory filters change.
  api.onFilter = function (state) {
    if (isStrip) return; // the homepage strip stays put while the listings below the filters update
    filters = { age: state.age || "", activity: state.activity || "", area: state.area || "" };
    expanded = false;
    section.classList.remove("is-expanded");
    renderSection();
  };

  // Called by app.js for each listing card: registration badge, Register link, Report an update.
  // Prominent Register button + status line (cardReg above). Returns true when added.
  function addRegisterBlock(card, item, cr, reg) {
    if (card.getAttribute("data-reg-done")) return false;
    var regHref = safeUrl(reg.url) || safeUrl(item.website);
    if (!regHref) return false;
    card.setAttribute("data-reg-done", "1");
    var block = el("div", "card-reg");
    var line = el("p", "reg-status" + (cr.open ? (cr.closing ? " is-urgent" : "") : " is-soon"), cr.line);
    line.id = "reg-status-" + String(item.id).replace(/[^A-Za-z0-9_-]/g, "");
    var text = cr.open ? "Register" : "Registration info";
    var a = extLink("btn reg-btn", regHref, text, text + " for " + item.name + " (opens in a new tab)");
    a.setAttribute("aria-describedby", line.id);
    block.appendChild(line);
    block.appendChild(a);
    var actions = card.querySelector(".card-actions");
    if (actions) {
      card.insertBefore(block, actions);
      // Keep one primary button per card: if Register is shown, turn any separate Visit official site button into a quiet text link (or remove if same URL).
      var visit = actions.querySelector("a.link");
      if (visit) {
        if (visit.href === regHref) visit.parentNode.removeChild(visit);
        else visit.classList.add("link-quiet");
      }
    } else card.appendChild(block);
    return true;
  }

  api.decorateCard = function (card, item) {
    var reg = regs[item.id];
    var s = status(reg, NOW);
    var cr = cardReg(reg, NOW);
    if (cr && addRegisterBlock(card, item, cr, reg)) {
      var moreTarget = card.querySelector(".card-more");
      var rep0 = el("a", "report-link", "Report an update");
      rep0.href = reportMailto(item);
      rep0.setAttribute("aria-label", "Report an update for " + item.name + " by email");
      if (moreTarget) moreTarget.appendChild(rep0);
      else {
        var repA = card.querySelector(".card-actions") || el("div", "card-actions");
        if (!repA.parentNode) card.appendChild(repA);
        repA.appendChild(rep0);
      }
      return;
    }
    if (s.state === "open" || s.state === "soon" || s.state === "upcoming") {
      var badges = card.querySelector(".badges");
      var b = el("span", "badge " + badgeClass(s), s.short);
      if (badges) badges.insertBefore(b, badges.firstChild); else card.insertBefore(b, card.firstChild);
    }
    var actions = card.querySelector(".card-actions");
    if (!actions) { actions = el("div", "card-actions"); card.appendChild(actions); }
    var regHref = reg && (s.state === "open" || s.state === "soon") ? safeUrl(reg.url) : null;
    if (regHref && regHref !== safeUrl(item.website)) {
      var regText = s.state === "open" ? "Register (" + (reg.season || "now") + ")" : "Registration info";
      actions.appendChild(extLink("link reg-link", regHref, regText, regText + " for " + item.name + " (opens in a new tab)"));
    }
    var rep = el("a", "report-link", "Report an update");
    rep.href = reportMailto(item);
    rep.setAttribute("aria-label", "Report an update for " + item.name + " by email");
    var moreSlot = card.querySelector(".card-more");
    if (moreSlot) moreSlot.appendChild(rep);
    else actions.appendChild(rep);
  };

  // Static landing pages (sport / town pages): cards are written at build time, so add the Register block at load time.
  if (!document.getElementById("listings") && !document.getElementById("mp-root")) {
    Array.prototype.forEach.call(document.querySelectorAll("article.card"), function (card) {
      var fav = card.querySelector("[data-fav-id]");
      if (!fav) return;
      var id = fav.getAttribute("data-fav-id");
      var reg = regs[id];
      var cr = cardReg(reg, NOW);
      if (!cr) return;
      var visit = card.querySelector(".card-actions a.link");
      addRegisterBlock(card, { id: id, name: fav.getAttribute("data-fav-name") || "", website: visit ? visit.href : "" }, cr, reg);
    });
  }

  // "Updated Dec 13, 2026" from window.KNOX_REGISTRATIONS_UPDATED (homepage + /sign-ups/).
  var updatedIso = root.KNOX_REGISTRATIONS_UPDATED;
  var updatedTs = parse(updatedIso);
  Array.prototype.forEach.call(document.querySelectorAll("[data-signups-updated]"), function (node) {
    if (updatedTs == null) { node.hidden = true; return; }
    var um = updatedIso.split("-").map(Number);
    // Local-date parts (year, month, day) so the label never shifts a day across time zones.
    var ud = new Date(um[0], um[1] - 1, um[2]);
    var t = node.querySelector("time") || node;
    t.textContent = "Updated " + MONTHS[ud.getMonth()] + " " + ud.getDate() + ", " + ud.getFullYear();
    t.setAttribute("datetime", updatedIso);
    node.hidden = false;
  });

  // Static pages (e.g. /sign-ups/) render cards at build time with data-reg-id; refresh them for today.
  Array.prototype.forEach.call(document.querySelectorAll("[data-reg-id]"), function (node) {
    var reg = regs[node.getAttribute("data-reg-id")];
    var s = status(reg, NOW);
    if (!(s.state === "open" || s.state === "soon" || s.state === "upcoming")) { node.hidden = true; return; }
    var badge = node.querySelector("[data-reg-badge]");
    if (badge) { badge.textContent = s.label; badge.className = badgeClass(s); }
    var when = node.querySelector("[data-reg-when]");
    if (when) { when.textContent = s.detail; when.className = "signup-when" + (s.closing ? " is-urgent" : ""); }
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-reg-group]"), function (group) {
    var visible = group.querySelectorAll("[data-reg-id]:not([hidden])").length;
    group.hidden = visible === 0;
  });
  var emptyNote = document.querySelector("[data-reg-empty]");
  if (emptyNote) emptyNote.hidden = document.querySelectorAll("[data-reg-id]:not([hidden])").length !== 0;

  // ---- Add your program form (mailto, no third-party services) ----------------
  function fieldVal(form, name) {
    var f = form.elements[name];
    if (!f) return "";
    if (f.length !== undefined && !f.tagName) {
      var vals = [];
      Array.prototype.forEach.call(f, function (x) { if (x.checked) vals.push(x.value); });
      return vals.join(", ");
    }
    if (f.type === "checkbox") return f.checked ? f.value : "";
    return String(f.value || "").trim();
  }

  function programMailto(form) {
    var name = fieldVal(form, "program");
    var subject = "Add my program: " + (name || "New listing") + " - Knox Kids Sports & Clubs";
    var lines = [
      "Hi Knox Kids Sports & Clubs,",
      "",
      "Please add this program to the directory (free listing).",
      "",
      "Program name: " + name,
      "Organization: " + fieldVal(form, "org"),
      "Activity / sport: " + [fieldVal(form, "activity"), fieldVal(form, "activityOther")].filter(Boolean).join(" - "),
      "Ages: " + [fieldVal(form, "ages"), fieldVal(form, "ageDetail")].filter(Boolean).join(" - "),
      "Areas served: " + [fieldVal(form, "areas"), fieldVal(form, "areaOther")].filter(Boolean).join(", "),
      "Seasons: " + fieldVal(form, "seasons"),
      "Location / address: " + fieldVal(form, "location"),
      "Official website: " + fieldVal(form, "website"),
      "Registration link: " + fieldVal(form, "regUrl"),
      "Registration opens: " + fieldVal(form, "regOpens"),
      "Registration closes: " + fieldVal(form, "regCloses"),
      "Short description: " + fieldVal(form, "description"),
      "",
      "Public contact to show on the listing (optional): " + fieldVal(form, "publicContact"),
      "",
      "Submitted by (not published): " + fieldVal(form, "contactName") + (fieldVal(form, "role") ? " (" + fieldVal(form, "role") + ")" : ""),
      "",
      "Thanks!"
    ];
    return "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
  }

  Array.prototype.forEach.call(document.querySelectorAll("form[data-program-form]"), function (form) {
    var link = form.querySelector("[data-program-mailto]");
    var msg = form.querySelector("[data-program-status]");
    Array.prototype.forEach.call(form.querySelectorAll("[data-required]"), function (f) { f.setAttribute("aria-required", "true"); });
    function refresh() { if (link) link.href = programMailto(form); }
    refresh();
    form.addEventListener("input", refresh);
    form.addEventListener("change", refresh);
    form.addEventListener("submit", function (e) { e.preventDefault(); if (link) link.click(); });
    if (link) link.addEventListener("click", function (e) {
      var missing = [];
      Array.prototype.forEach.call(form.querySelectorAll("[data-required]"), function (f) {
        f.setAttribute("aria-required", "true");
        var empty = !String(f.value || "").trim();
        f.setAttribute("aria-invalid", empty ? "true" : "false");
        if (empty) missing.push(f);
      });
      if (missing.length) {
        e.preventDefault();
        if (msg) msg.textContent = "Please fill in: " + missing.map(function (f) { return (form.querySelector('label[for="' + f.id + '"]') || {}).textContent || f.name; }).join(", ").replace(/\s*\*/g, "") + ".";
        missing[0].focus();
        return;
      }
      refresh();
      if (msg) msg.textContent = "Opening your email app\u2026 Just press Send. No email app? Copy the address below and paste the details into any email.";
    });
    var copyBtn = form.querySelector("[data-program-copy]");
    if (copyBtn) copyBtn.addEventListener("click", function () {
      var done = function () { if (msg) msg.textContent = "Copied " + CONTACT_EMAIL + "."; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(CONTACT_EMAIL).then(done, function () { if (msg) msg.textContent = "Email us at " + CONTACT_EMAIL; });
      else if (msg) msg.textContent = "Email us at " + CONTACT_EMAIL;
    });
  });
})(typeof window !== "undefined" ? window : this);
