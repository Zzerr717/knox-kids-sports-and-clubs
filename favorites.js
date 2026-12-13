/* Knox Kids Sports & Clubs – "My list" favorites (localStorage). Shared by the homepage and every generated page.
   Any <button data-fav-id="listing-id" data-fav-name="Program name"> becomes a save/unsave toggle.
   Elements with [data-fav-count] show how many programs are saved. API: window.KKS_FAV. */
(function () {
  "use strict";
  var KEY = "kks:favs:v1";
  var listeners = [];
  var memory = []; // fallback when localStorage is blocked (private mode, etc.)

  function clean(list) {
    var seen = {};
    return (Array.isArray(list) ? list : []).filter(function (id) {
      if (typeof id !== "string" || !/^[A-Za-z0-9_-]{1,80}$/.test(id) || seen[id]) return false;
      seen[id] = true;
      return true;
    });
  }

  function get() {
    try {
      var raw = window.localStorage.getItem(KEY);
      return raw ? clean(JSON.parse(raw)) : memory.slice();
    } catch (e) { return memory.slice(); }
  }

  function set(list) {
    memory = clean(list);
    try { window.localStorage.setItem(KEY, JSON.stringify(memory)); } catch (e) { /* keep in memory */ }
    sync();
    listeners.forEach(function (fn) { try { fn(memory.slice()); } catch (e) { /* ignore */ } });
  }

  function has(id) { return get().indexOf(id) !== -1; }

  function toggle(id) {
    var list = get();
    var i = list.indexOf(id);
    if (i === -1) list.push(id); else list.splice(i, 1);
    set(list);
    return i === -1;
  }

  function sync() {
    var list = get();
    Array.prototype.forEach.call(document.querySelectorAll("[data-fav-id]"), function (btn) {
      var on = list.indexOf(btn.getAttribute("data-fav-id")) !== -1;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("is-on", on);
      var name = btn.getAttribute("data-fav-name");
      if (name) btn.setAttribute("aria-label", on ? "Remove " + name + " from My list" : "Save " + name + " to My list");
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-fav-count]"), function (node) {
      node.textContent = list.length ? String(list.length) : "";
      node.hidden = !list.length;
    });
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
    toast(added ? "Saved to My list" : "Removed from My list");
  });

  window.addEventListener("storage", function (e) { if (e.key === KEY) sync(); });

  window.KKS_FAV = {
    get: get,
    set: set,
    has: has,
    toggle: toggle,
    sync: sync,
    toast: toast,
    onChange: function (fn) { listeners.push(fn); }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sync);
  else sync();
})();
