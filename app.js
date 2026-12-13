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
      subject = "Advertising inquiry" + (org ? ": " + org : "") + " - Knox Kids Sports & Clubs";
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

  function openDialog(id, opener) {
    var dlg = document.getElementById(id);
    if (!dlg) return;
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
