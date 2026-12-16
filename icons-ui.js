/* Knox Kids Sports & Clubs - program icons, "Official listing" badge and "Claim this listing" links.
   Vanilla JS, no build step. Icon records: data/icons.js (window.KNOX_ICONS). All icons are self-hosted in /img/icons/.
   Order: a claimed listing's own logo (listing.claimed === true and listing.logo = "/img/logos/<id>.png")
          > the program's website icon > an initials badge coloured by activity.
   Icons are decorative (alt="" / aria-hidden) because the program name is always next to them.
   API: window.KKS_ICONS.icon(item, size) -> element; enhance(root) fills [data-prog-icon] slots and adds claim links. */
(function () {
  "use strict";
  var CONTACT_EMAIL = "hello@knoxkidsports.com";
  var COLORS = {
    "Soccer": "#1f6f43", "Baseball/Softball": "#9a3412", "Basketball": "#b45309", "Flag Football": "#6d4c1b", "Lacrosse": "#0f5f73",
    "Hockey": "#1e3a8a", "Martial Arts": "#7f1d1d", "Swimming": "#0e7490", "Dance": "#9d174d", "Gymnastics": "#6d28d9",
    "Scouts": "#3f6212", "Parks & Rec": "#166534", "Golf": "#15803d", "Cheer": "#a21caf", "Outdoors": "#365314", "Other": "#475569"
  };
  var EMOJI = {
    "Soccer": "\u26bd", "Baseball/Softball": "\u26be", "Basketball": "\ud83c\udfc0", "Flag Football": "\ud83c\udfc8", "Lacrosse": "\ud83e\udd4d",
    "Hockey": "\ud83c\udfd2", "Martial Arts": "\ud83e\udd4b", "Swimming": "\ud83c\udfca", "Dance": "\ud83d\udc83", "Gymnastics": "\ud83e\udd38",
    "Scouts": "\u26fa", "Parks & Rec": "\ud83c\udfde", "Golf": "\u26f3", "Cheer": "\ud83d\udce3", "Outdoors": "\ud83c\udf32", "Other": "\ud83c\udfa8"
  };
  var SKIP = /^(the|of|and|&|for|in|at|a|an)$/i;

  function listings() { return window.KNOX_LISTINGS || []; }
  var byId = null;
  function listing(id) {
    if (!byId) { byId = {}; listings().forEach(function (l) { byId[l.id] = l; }); }
    return byId[id] || null;
  }
  function safeLocal(path) {
    return typeof path === "string" && /^\/img\/(icons|logos)\/[A-Za-z0-9._-]+\.(png|jpg|jpeg|webp|svg)$/.test(path) ? path : null;
  }
  function initials(name) {
    var words = String(name || "").replace(/\(.*?\)/g, " ").replace(/[\u2013\u2014:,\/]/g, " ").split(/\s+/).filter(function (w) { return w && !SKIP.test(w) && /[A-Za-z0-9]/.test(w); });
    if (!words.length) return "?";
    if (words.length === 1) return words[0].replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase();
    return (words[0].replace(/[^A-Za-z0-9]/g, "").charAt(0) + words[1].replace(/[^A-Za-z0-9]/g, "").charAt(0)).toUpperCase();
  }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  function icon(item, size) {
    size = size || 40;
    var act = (item.activities || [])[0] || "Other";
    var box = el("span", "prog-icon");
    box.setAttribute("aria-hidden", "true");
    box.style.setProperty("--icon-size", size + "px");
    var logo = item.claimed === true ? safeLocal(item.logo) : null;
    var rec = (window.KNOX_ICONS || {})[item.id];
    var src = logo || (rec && rec.status === "icon" ? safeLocal(rec.icon) : null);
    function badge() {
      box.className = "prog-icon is-badge";
      box.style.setProperty("--icon-bg", COLORS[act] || COLORS.Other);
      box.textContent = "";
      box.appendChild(el("span", "prog-initials", initials(item.name)));
      box.appendChild(el("span", "prog-emoji", EMOJI[act] || EMOJI.Other));
    }
    if (src) {
      if (logo) box.classList.add("is-logo");
      var img = document.createElement("img");
      img.src = src; img.alt = ""; img.width = size; img.height = size;
      img.loading = "lazy"; img.decoding = "async";
      img.addEventListener("error", badge);
      box.appendChild(img);
    } else badge();
    return box;
  }

  function officialBadge() {
    var b = el("span", "badge badge-official");
    b.appendChild(el("span", "", "\u2713 "));
    b.appendChild(document.createTextNode("Official listing"));
    return b;
  }

  function claimHref(item) {
    var subject = "Claim listing: " + item.name + " (" + item.id + ")";
    var body = [
      "Hi Knox Kids Sports & Clubs,",
      "",
      "I'd like to claim or update this listing:",
      item.name,
      "https://knoxkidsports.com/programs/" + item.id + "/",
      "",
      "My name:",
      "My role with the program:",
      "My official email (on the program's own domain, if it has one):",
      "",
      "Updates to the listing (ages, seasons, location, registration dates, contact):",
      "",
      "Logo: if you'd like your logo shown, attach a logo file you have permission to share.",
      "",
      "I understand you check each claim before marking a listing as official.",
      "",
      "Thanks!"
    ].join("\n");
    return "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  function claimLink(item, cls) {
    var a = el("a", cls || "claim-link", "Claim this listing");
    a.href = claimHref(item);
    a.setAttribute("aria-label", "Claim this listing: " + item.name + " (opens an email to " + CONTACT_EMAIL + ")");
    return a;
  }

  function enhance(root) {
    root = root || document;
    // Static slots written at build time: <span data-prog-icon="<id>" data-icon-size="40">
    Array.prototype.forEach.call(root.querySelectorAll("[data-prog-icon]:not([data-icon-done])"), function (slot) {
      var item = listing(slot.getAttribute("data-prog-icon"));
      slot.setAttribute("data-icon-done", "1");
      if (!item) { slot.remove(); return; }
      slot.appendChild(icon(item, parseInt(slot.getAttribute("data-icon-size"), 10) || 40));
      if (item.claimed === true) {
        var badges = slot.parentNode && slot.parentNode.querySelector(".badges");
        if (badges && !badges.querySelector(".badge-official")) badges.insertBefore(officialBadge(), badges.firstChild);
      }
    });
    // Homepage and My Programs cards are built by script: add the icon next to the name.
    Array.prototype.forEach.call(root.querySelectorAll("article.card:not([data-icon-card])"), function (card) {
      var fav = card.querySelector("[data-fav-id]");
      var mpId = card.getAttribute("data-mp-id"); // My Programs cards
      var h = card.querySelector("h2, h3");
      if ((!fav && !mpId) || !h || !h.parentNode || card.querySelector(".prog-icon")) return; // static cards already have their icon
      card.setAttribute("data-icon-card", "1");
      var item = listing(fav ? fav.getAttribute("data-fav-id") : mpId);
      if (!item) return;
      var row = el("div", "card-title-row");
      h.parentNode.insertBefore(row, h);
      row.appendChild(icon(item, 40));
      row.appendChild(h);
      if (item.claimed === true) {
        var badges = card.querySelector(".badges");
        if (badges && !badges.querySelector(".badge-official")) badges.insertBefore(officialBadge(), badges.firstChild);
      }
    });
    // Program page: claim line.
    Array.prototype.forEach.call(root.querySelectorAll("[data-claim]:not([data-claim-done])"), function (slot) {
      var item = listing(slot.getAttribute("data-claim"));
      slot.setAttribute("data-claim-done", "1");
      if (!item) return;
      slot.textContent = ""; // replace the static text with the same content (or the claimed variant)
      if (item.claimed === true) {
        slot.appendChild(document.createTextNode("Run this program and need to update it? "));
        var a = claimLink(item);
        a.textContent = "Send an update";
        slot.appendChild(a);
      } else {
        slot.appendChild(document.createTextNode("Run this program? "));
        slot.appendChild(claimLink(item));
        slot.appendChild(document.createTextNode(" to ask for updates or add your logo. We check each claim before marking a listing official."));
      }
    });
  }

  window.KKS_ICONS = { icon: icon, enhance: enhance, claimLink: claimLink, claimHref: claimHref, initials: initials };
  function init() {
    enhance(document);
    if (window.MutationObserver && document.body) {
      var pending = false;
      new MutationObserver(function () {
        if (pending) return;
        pending = true;
        setTimeout(function () { pending = false; enhance(document); }, 30);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
