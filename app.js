/* Knox Kids Sports & Clubs – vanilla JS, no build step. Data lives in data/listings.js */
(function () {
  "use strict";

  // Filter options. Values here must match the values used in data/listings.js exactly.
  var OPTIONS = {
    age: ["3-5", "6-8", "9-12", "13-15"],
    activity: ["Soccer", "Baseball/Softball", "Basketball", "Flag Football", "Lacrosse", "Hockey", "Martial Arts", "Swimming", "Dance", "Scouts", "Parks & Rec", "Golf", "Cheer", "Other"],
    season: ["Spring", "Summer", "Fall", "Winter", "Year-round"],
    area: ["West Knox", "Farragut", "North Knox", "East Knox", "City"]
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

  render();
})();
