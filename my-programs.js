/* Knox Kids Sports & Clubs – My Programs page (/my-programs/).
   Everything is read from this browser: saved ids (saved.js, localStorage "kks.saved.v1") are joined with
   data/listings.js, data/registrations.js (via signups.js) and data/sponsors.js. Nothing is sent anywhere. */
(function () {
  "use strict";
  function main() {
  var SAVED = window.KKS_SAVED;
  var REG = window.KNOX_REG;
  var SPONSORS = window.KNOX_SPONSORS;
  var listings = window.KNOX_LISTINGS || [];
  var regs = window.KNOX_REGISTRATIONS || {};
  var root = document.getElementById("mp-root");
  if (!SAVED || !REG || !root) return;

  var byId = {};
  listings.forEach(function (l) { byId[l.id] = l; });
  var NOW = REG.now || new Date();
  var TODAY = REG.dayOf(NOW);
  var MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function safeUrl(url) {
    try {
      var u = new URL(url);
      return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
    } catch (e) { return null; }
  }
  function extLink(className, href, text, label, rel) {
    var a = el("a", className, text);
    a.href = href;
    a.target = "_blank";
    a.rel = rel || "noopener noreferrer";
    if (label) a.setAttribute("aria-label", label);
    return a;
  }
  function $(id) { return document.getElementById(id); }

  // ---- Registration text (only what data/registrations.js verifies; never invented) ----
  function regInfo(item) {
    var reg = regs[item.id];
    var s = REG.status(reg, NOW);
    var out = { rank: 9, sort: 0, cls: "mp-reg-unknown", text: "Check the program's site for registration dates.", s: s, reg: reg };
    if (s.state === "open") {
      out.cls = s.closing ? "mp-reg-closing" : "mp-reg-open";
      out.rank = 0;
      out.sort = s.daysToClose == null ? 1e6 : s.daysToClose;
      var hide = REG.parse(reg.hideAfter);
      out.text = "Registration open now \u2014 " + (s.closes != null ? "closes " + REG.fmt(s.closes, TODAY)
        : hide != null ? "through " + REG.fmt(hide, TODAY) : "no deadline posted");
    } else if (s.state === "soon" || s.state === "upcoming") {
      out.cls = "mp-reg-soon";
      out.rank = s.state === "soon" ? 1 : 2;
      out.sort = s.daysToOpen;
      out.text = "Registration opens " + REG.fmt(s.opens, TODAY) + (s.closes != null ? " \u2014 closes " + REG.fmt(s.closes, TODAY) : "");
    } else if (reg) {
      // closed or stale: say so, and only mention last season's month when a verified opens date exists.
      var o = REG.parse(reg.opens);
      out.cls = "mp-reg-closed";
      out.text = "Registration is closed or not posted yet. " +
        (o != null ? "Last time it opened in " + MONTH_NAMES[new Date(o).getUTCMonth()] + ". " : "") +
        "Check the program's site for new dates.";
    }
    return out;
  }

  function byRegistration(a, b) {
    if (a.reg.rank !== b.reg.rank) return a.reg.rank - b.reg.rank;
    if (a.reg.sort !== b.reg.sort) return a.reg.sort - b.reg.sort;
    return a.name.localeCompare(b.name);
  }

  function rows() {
    var items = SAVED.getItems();
    return Object.keys(items).map(function (id) {
      var item = byId[id];
      return {
        id: id, status: items[id].status, savedAt: items[id].savedAt, item: item || null,
        name: item ? item.name : id, reg: item ? regInfo(item) : { rank: 10, sort: 0 }
      };
    });
  }

  function dl(card, label, value) {
    if (!value) return;
    card.appendChild(el("dt", "", label));
    card.appendChild(el("dd", "", value));
  }

  function card(row) {
    var li = el("li");
    var art = el("article", "card mp-card");
    art.setAttribute("data-mp-id", row.id);
    var item = row.item;
    if (!item) {
      art.appendChild(el("h3", "", "This program is no longer listed"));
      art.appendChild(el("p", "desc", "It was removed from the directory. You can remove it from your list."));
      var act0 = el("div", "mp-actions");
      act0.appendChild(removeBtn(row));
      art.appendChild(act0);
      li.appendChild(art);
      return li;
    }
    var badges = el("div", "badges");
    (item.activities || []).forEach(function (a) { badges.appendChild(el("span", "badge badge-activity", SPONSORS && SPONSORS.activityLabel ? SPONSORS.activityLabel(a) : a)); });
    art.appendChild(badges);
    var h3 = el("h3");
    var nl = el("a", "card-name", item.name);
    nl.href = "/programs/" + encodeURIComponent(item.id) + "/";
    h3.appendChild(nl);
    art.appendChild(h3);
    art.appendChild(el("p", "mp-reg " + row.reg.cls, row.reg.text));
    var d = el("dl", "details");
    dl(d, "Sport", (item.activities || []).map(function (a) { return SPONSORS && SPONSORS.activityLabel ? SPONSORS.activityLabel(a) : a; }).join(", "));
    dl(d, "Where", (item.areas || []).join(", "));
    dl(d, "Ages", item.ageDisplay);
    dl(d, "Season", item.seasonDisplay);
    art.appendChild(d);

    var actions = el("div", "mp-actions");
    var regUrl = row.reg.reg && (row.reg.s.state === "open" || row.reg.s.state === "soon") ? safeUrl(row.reg.reg.url) : null;
    var site = safeUrl(item.website);
    if (regUrl) actions.appendChild(extLink("btn", regUrl, row.reg.s.state === "open" ? "Register" : "Registration info",
      (row.reg.s.state === "open" ? "Register for " : "Registration info for ") + item.name + " (opens in a new tab)"));
    if (site) actions.appendChild(extLink("link", site, "Official site \u2197", "Official site: " + item.name + " (opens in a new tab)"));
    var cal = window.KKS_CAL ? window.KKS_CAL.button(item.id, item.name, "cal-btn") : null;
    if (cal) actions.appendChild(cal);
    art.appendChild(actions);

    var controls = el("div", "mp-controls");
    var seg = el("div", "mp-seg");
    seg.setAttribute("role", "group");
    seg.setAttribute("aria-label", "Status for " + item.name);
    [["interested", "Interested"], ["enrolled", "We're in this"]].forEach(function (pair) {
      var b = el("button", "mp-seg-btn", pair[1]);
      b.type = "button";
      b.setAttribute("data-mp-status", pair[0]);
      b.setAttribute("data-mp-for", row.id);
      b.setAttribute("aria-pressed", row.status === pair[0] ? "true" : "false");
      seg.appendChild(b);
    });
    controls.appendChild(seg);
    controls.appendChild(removeBtn(row));
    art.appendChild(controls);
    li.appendChild(art);
    return li;
  }

  function removeBtn(row) {
    var b = el("button", "mp-remove", "Remove");
    b.type = "button";
    b.setAttribute("data-mp-remove", row.id);
    b.setAttribute("aria-label", "Remove " + row.name + " from My Programs");
    return b;
  }

  function fill(listId, sectionId, list) {
    var ul = $(listId);
    ul.textContent = "";
    list.forEach(function (r) { ul.appendChild(card(r)); });
    $(sectionId).hidden = list.length === 0;
  }

  // ---- Gear for your player (data/sponsors.js; same affiliate rules as the sport pages) ----
  function gear(all) {
    var block = $("mp-gear");
    var host = $("mp-gear-list");
    host.textContent = "";
    var counts = {};
    var order = [];
    all.forEach(function (r) {
      if (!r.item) return;
      (r.item.activities || []).forEach(function (a) {
        if (counts[a] == null) { counts[a] = 0; order.push(a); }
        counts[a]++;
      });
    });
    var disclosure = "";
    if (SPONSORS && typeof SPONSORS.getGearBanner === "function" && typeof SPONSORS.prepareGear === "function") {
      order.sort(function (a, b) { return counts[b] - counts[a] || order.indexOf(a) - order.indexOf(b); });
      order.forEach(function (activity) {
        var prepared = SPONSORS.prepareGear(SPONSORS.getGearBanner(activity));
        if (!prepared) return;
        if (prepared.disclosure.length > disclosure.length) disclosure = prepared.disclosure;
        var label = SPONSORS.activityLabel ? SPONSORS.activityLabel(activity) : activity;
        var box = el("aside", "area-banner is-gear mp-gear-item");
        box.setAttribute("aria-label", "Gear for " + label);
        var body = el("div", "area-banner-body");
        var text = el("div", "area-banner-text");
        text.appendChild(el("span", "area-banner-label", "Youth Sports Gear"));
        text.appendChild(el("p", "area-banner-title", label + " gear"));
        if (prepared.headline) text.appendChild(el("p", "area-banner-headline", prepared.headline));
        body.appendChild(text);
        box.appendChild(body);
        var ul = el("ul", "retailer-list" + (prepared.retailers.length === 4 ? " is-four" : ""));
        prepared.retailers.forEach(function (r) {
          var href = safeUrl(r.url);
          if (!href) return;
          var li = el("li");
          var rel = r.isAffiliate ? "sponsored nofollow noopener" : r.rel;
          var a = extLink("retailer-link" + (r.featured ? " is-featured" : ""), href, "", r.name + (r.tagline ? " \u2013 " + r.tagline : "") + " (opens in a new tab)", rel);
          a.appendChild(el("span", "retailer-name", r.name));
          if (r.tagline) { a.appendChild(document.createTextNode(" ")); a.appendChild(el("span", "retailer-tagline", r.tagline)); }
          li.appendChild(a);
          ul.appendChild(li);
        });
        box.appendChild(ul);
        host.appendChild(box);
      });
    }
    $("mp-gear-disclosure").textContent = disclosure;
    block.hidden = !host.children.length;
  }

  // "Add all to calendar": every upcoming verified open/close date among saved programs, in one .ics file.
  function allEvents(all) {
    if (!window.KKS_CAL) return [];
    var list = [];
    all.forEach(function (r) { if (r.item) list = list.concat(window.KKS_CAL.events(r.item.id, r.item.name)); });
    return list;
  }
  function calAll(all) {
    var wrap = $("mp-cal-wrap");
    if (!wrap) return;
    var list = allEvents(all);
    var progs = {};
    list.forEach(function (e) { progs[e.id] = true; });
    var n = Object.keys(progs).length;
    wrap.hidden = !list.length;
    $("mp-cal-note").textContent = list.length ? list.length + " registration date" + (list.length === 1 ? "" : "s") + " for " + n + " program" + (n === 1 ? "" : "s") + ", each with a reminder 2 days before." : "";
  }

  var live = $("mp-live");
  function say(msg) { live.textContent = msg; }

  function render(focusSel) {
    var all = rows().sort(byRegistration);
    var enrolled = all.filter(function (r) { return r.status === "enrolled"; });
    var interested = all.filter(function (r) { return r.status !== "enrolled"; });
    fill("mp-enrolled-list", "mp-enrolled", enrolled);
    fill("mp-interested-list", "mp-interested", interested);
    $("mp-enrolled-count").textContent = enrolled.length ? "(" + enrolled.length + ")" : "";
    $("mp-interested-count").textContent = interested.length ? "(" + interested.length + ")" : "";
    $("mp-empty").hidden = all.length !== 0;
    $("mp-tools").hidden = all.length === 0;
    $("mp-confirm").hidden = true;
    calAll(all);
    gear(all);
    if (focusSel) {
      var f = root.querySelector(focusSel);
      if (f) f.focus();
    }
  }

  root.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("button") : null;
    if (!t) return;
    var statusBtn = t.getAttribute("data-mp-status");
    var rm = t.getAttribute("data-mp-remove");
    if (statusBtn) {
      var id = t.getAttribute("data-mp-for");
      SAVED.setStatus(id, statusBtn);
      render('[data-mp-for="' + id + '"][data-mp-status="' + statusBtn + '"]');
      say((byId[id] ? byId[id].name : "Program") + " moved to " + (statusBtn === "enrolled" ? "We're in this" : "Interested") + ".");
    } else if (rm) {
      var nm = byId[rm] ? byId[rm].name : "Program";
      SAVED.remove(rm);
      render();
      say(nm + " removed from My Programs.");
      var h = $("mp-heading"); if (h) h.focus();
    } else if (t.id === "mp-cal-all") {
      var list = allEvents(rows());
      if (list.length && window.KKS_CAL.download(list, "knox-kids-registration-dates.ics")) say("Calendar file downloaded with " + list.length + " dates. Open it to add them to your calendar.");
    } else if (t.id === "mp-clear") {
      $("mp-confirm").hidden = false;
      $("mp-confirm-yes").focus();
    } else if (t.id === "mp-confirm-no") {
      $("mp-confirm").hidden = true;
      $("mp-clear").focus();
    } else if (t.id === "mp-confirm-yes") {
      SAVED.clear();
      render();
      say("All saved programs cleared.");
      var h2 = $("mp-heading"); if (h2) h2.focus();
    }
  });

  SAVED.onChange(function () { render(); });
  render();
  }
  // Deferred scripts run in order and saved.js is loaded last on the page, so start once the document is parsed.
  if (document.readyState === "complete") main();
  else document.addEventListener("DOMContentLoaded", main);
})();
