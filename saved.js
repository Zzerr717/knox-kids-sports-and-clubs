/* Knox Kids Sports & Clubs – "Save" programs / My Programs (localStorage only, no accounts, no server).
   Shared by the homepage and every generated page. Any
     <button data-fav-id="listing-id" data-fav-name="Program name" aria-pressed="false">…<span class="fav-text">Save</span></button>
   becomes a Save / Saved toggle. Elements with [data-fav-count] show how many programs are saved.

   Storage: localStorage key "kks.saved.v1" =
     { "version": 1, "items": { "<listing id>": { "status": "interested" | "enrolled", "savedAt": "<ISO time>" } } }
   Listing ids are the stable kebab-case "id" values in data/listings.js. Saving defaults to "interested".
   One-time migration: the older heart list (key "kks:favs:v1", an array of ids) is imported as "interested" and removed.

   API: window.KKS_SAVED (also exposed as window.KKS_FAV for older code):
     get() -> ids (oldest first) | has(id) | toggle(id) -> true when now saved | getItems() -> {id: {status, savedAt}}
     setStatus(id, status) | remove(id) | clear() | count() | set(ids) | sync() | toast(msg) | onChange(fn) | button(id, name)
*/
(function () {
  "use strict";
  var KEY = "kks.saved.v1";
  var OLD_KEY = "kks:favs:v1";
  var STATUSES = { interested: true, enrolled: true };
  var ID_RE = /^[A-Za-z0-9_-]{1,80}$/;
  var listeners = [];
  var memory = { version: 1, items: {} }; // fallback when localStorage is blocked (private mode, etc.)
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.9l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17l-5.6 3.1 1.2-6.3L3 9.5l6.3-.8z"/></svg>';

  function cleanItems(items) {
    var out = {};
    if (!items || typeof items !== "object" || Array.isArray(items)) return out;
    Object.keys(items).forEach(function (id) {
      var v = items[id];
      if (!ID_RE.test(id) || !v || typeof v !== "object") return;
      var savedAt = typeof v.savedAt === "string" && !isNaN(Date.parse(v.savedAt)) ? v.savedAt : new Date().toISOString();
      out[id] = { status: STATUSES[v.status] ? v.status : "interested", savedAt: savedAt };
    });
    return out;
  }

  function migrateOld() {
    try {
      var raw = window.localStorage.getItem(OLD_KEY);
      if (!raw) return null;
      var list = JSON.parse(raw);
      var items = {};
      var base = Date.now() - 1000;
      (Array.isArray(list) ? list : []).forEach(function (id, i) {
        if (typeof id === "string" && ID_RE.test(id) && !items[id]) items[id] = { status: "interested", savedAt: new Date(base + i).toISOString() };
      });
      return items;
    } catch (e) { return null; }
  }

  function read() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) {
        var data = JSON.parse(raw);
        if (data && data.version === 1) return { version: 1, items: cleanItems(data.items) };
        return { version: 1, items: {} };
      }
      var migrated = migrateOld();
      if (migrated) {
        var store = { version: 1, items: migrated };
        window.localStorage.setItem(KEY, JSON.stringify(store));
        window.localStorage.removeItem(OLD_KEY);
        return store;
      }
      return { version: 1, items: {} };
    } catch (e) {
      return { version: 1, items: cleanItems(memory.items) };
    }
  }

  function write(store, quiet) {
    memory = { version: 1, items: cleanItems(store.items) };
    try { window.localStorage.setItem(KEY, JSON.stringify(memory)); } catch (e) { /* keep in memory */ }
    sync();
    if (!quiet) listeners.forEach(function (fn) { try { fn(Object.keys(memory.items)); } catch (e) { /* ignore */ } });
  }

  function sortedIds(items) {
    return Object.keys(items).sort(function (a, b) {
      var d = Date.parse(items[a].savedAt) - Date.parse(items[b].savedAt);
      return d || (a < b ? -1 : 1);
    });
  }

  function getItems() { return read().items; }
  function get() { return sortedIds(getItems()); }
  function has(id) { return Object.prototype.hasOwnProperty.call(getItems(), id); }
  function count() { return Object.keys(getItems()).length; }

  function toggle(id) {
    if (!ID_RE.test(String(id))) return false;
    var store = read();
    var added = !Object.prototype.hasOwnProperty.call(store.items, id);
    if (added) store.items[id] = { status: "interested", savedAt: new Date().toISOString() };
    else delete store.items[id];
    write(store);
    return added;
  }

  function setStatus(id, status) {
    if (!STATUSES[status]) return false;
    var store = read();
    if (!store.items[id]) return false;
    store.items[id].status = status;
    write(store);
    return true;
  }

  function remove(id) {
    var store = read();
    if (!store.items[id]) return false;
    delete store.items[id];
    write(store);
    return true;
  }

  function clear() { write({ version: 1, items: {} }); }

  // Make the saved ids exactly this list (existing entries keep their status and date; new ones are "interested").
  function set(ids) {
    var store = read();
    var next = {};
    (Array.isArray(ids) ? ids : []).forEach(function (id) {
      if (typeof id !== "string" || !ID_RE.test(id) || next[id]) return;
      next[id] = store.items[id] || { status: "interested", savedAt: new Date().toISOString() };
    });
    write({ version: 1, items: next });
  }

  // ---- DOM sync ----
  function sync() {
    var items = getItems();
    var n = Object.keys(items).length;
    Array.prototype.forEach.call(document.querySelectorAll("[data-fav-id]"), function (btn) {
      var id = btn.getAttribute("data-fav-id");
      var on = Object.prototype.hasOwnProperty.call(items, id);
      var pressed = on ? "true" : "false";
      if (btn.getAttribute("aria-pressed") !== pressed) btn.setAttribute("aria-pressed", pressed);
      btn.classList.toggle("is-on", on);
      var name = btn.getAttribute("data-fav-name") || "";
      var label = on ? "Saved: " + name + ". Remove from My Programs" : "Save " + name + " to My Programs";
      if (btn.getAttribute("aria-label") !== label) btn.setAttribute("aria-label", label);
      var text = btn.querySelector(".fav-text");
      var want = on ? "Saved" : "Save";
      if (text && text.textContent !== want) text.textContent = want;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-fav-count]"), function (node) {
      var t = n ? String(n) : "";
      // In the header link, add a screen-reader-only " saved" so it reads "My Programs 3 saved" while the visible text stays "My Programs 3".
      var inNav = !!(node.closest && node.closest("[data-saved-nav]"));
      var key = t + (inNav ? "|nav" : "");
      if (node.getAttribute("data-shown") !== key) {
        node.setAttribute("data-shown", key);
        node.textContent = t;
        if (inNav && n) { var sr = document.createElement("span"); sr.className = "visually-hidden"; sr.textContent = " saved"; node.appendChild(sr); }
      }
      node.hidden = !n;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-saved-nav]"), function (a) {
      if (a.hasAttribute("aria-label")) a.removeAttribute("aria-label"); // name comes from the visible text, so voice control matches what is on screen
    });
  }

  // A ready-made Save button (same markup the build script writes into static pages).
  function button(id, name) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fav-btn";
    btn.setAttribute("data-fav-id", id);
    btn.setAttribute("data-fav-name", name);
    var on = has(id);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    if (on) btn.classList.add("is-on");
    btn.setAttribute("aria-label", on ? "Saved: " + name + ". Remove from My Programs" : "Save " + name + " to My Programs");
    btn.innerHTML = STAR + '<span class="fav-text">' + (on ? "Saved" : "Save") + "</span>"; // static markup, no listing data
    return btn;
  }

  var toastEl = null, toastTimer = null;
  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-shown"); }, 2200);
  }

  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-fav-id]") : null;
    if (!btn) return;
    e.preventDefault();
    var added = toggle(btn.getAttribute("data-fav-id"));
    toast(added ? "Saved to My Programs" : "Removed from My Programs");
  });

  window.addEventListener("storage", function (e) {
    if (e.key !== KEY && e.key !== null) return;
    sync();
    listeners.forEach(function (fn) { try { fn(get()); } catch (err) { /* ignore */ } });
  });

  var api = {
    get: get, has: has, toggle: toggle, getItems: getItems, setStatus: setStatus, remove: remove, clear: clear,
    count: count, set: set, sync: sync, toast: toast, button: button, KEY: KEY,
    onChange: function (fn) { listeners.push(fn); }
  };
  window.KKS_SAVED = api;
  window.KKS_FAV = api;

  // Cards that are added later (homepage results, sign-up cards, map popups) get their state without extra calls.
  function watch() {
    if (!window.MutationObserver || !document.body) return;
    new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var added = records[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n.nodeType === 1 && ((n.hasAttribute && n.hasAttribute("data-fav-id")) || (n.querySelector && n.querySelector("[data-fav-id]")))) { sync(); return; }
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
  }

  function init() { sync(); watch(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
