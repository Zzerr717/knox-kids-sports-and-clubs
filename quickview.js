/* Knox Kids Sports & Clubs – program quick view + program detail pages.
   Vanilla JS, no build step.
   - Cards (homepage, sport and town pages): the program name links to /programs/<id>/. With JavaScript, a plain click
     opens a quick view dialog (native <dialog>: focus stays inside, Escape closes, focus returns to the name).
     Ctrl/Cmd/middle click still opens the full page, and without JavaScript the link just goes there.
   - Program pages: fills [data-program-reg] with the live registration status (signups.js status logic and the verified
     dates in data/registrations.js), the Register button and Add to calendar, and draws the small map when there is a pin.
   Nothing here sends data anywhere. */
(function () {
  "use strict";

  function REG() { return window.KNOX_REG || null; }
  function regs() { return window.KNOX_REGISTRATIONS || {}; }
  function now() { var R = REG(); return (R && R.now) || new Date(); }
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
  var uid = 0;

  // Registration summary for one listing, from verified dates only.
  function regInfo(id, website) {
    var R = REG(), reg = regs()[id];
    var site = safeUrl(website);
    var out = { state: "none", line: "", cls: " is-none", season: reg && reg.season ? reg.season : "", note: reg && reg.note ? reg.note : "", href: site, text: "Visit official site" };
    if (!R || !reg) { out.line = "No verified sign-up dates yet. Check the official site for the next season."; return out; }
    var s = R.status(reg, now()), t = R.dayOf(now());
    out.state = s.state;
    if (s.state === "open") {
      out.line = s.closes != null ? "Registration open, closes " + R.fmt(s.closes, t) : "Registration open";
      out.cls = s.closing ? " is-urgent" : "";
      out.href = safeUrl(reg.url) || site;
      out.text = "Register";
    } else if (s.state === "soon" || s.state === "upcoming") {
      out.line = "Registration opens " + R.fmt(s.opens, t) + (s.closes != null ? ", closes " + R.fmt(s.closes, t) : "");
      out.cls = " is-soon";
      out.href = safeUrl(reg.url) || site;
      out.text = "Registration info";
    } else if (s.state === "closed") {
      out.line = "Registration is closed" + (reg.season ? " for " + reg.season : "") + ". Check the official site for the next season.";
      out.season = "";
      out.note = "";
    } else {
      out.line = "No current sign-up dates posted. Check the official site for the next season.";
      out.season = "";
      out.note = "";
    }
    return out;
  }

  // Status line + note + Register / Registration info / Visit official site + Add to calendar.
  function regBlock(id, name, website) {
    var info = regInfo(id, website);
    var frag = document.createDocumentFragment();
    if (info.season) frag.appendChild(el("p", "reg-season", info.season));
    var line = el("p", "reg-status" + info.cls, info.line);
    line.id = "qv-reg-" + (++uid);
    frag.appendChild(line);
    if (info.note) frag.appendChild(el("p", "reg-note", info.note));
    var actions = el("div", "program-reg-actions");
    if (info.href) {
      var a = extLink("btn reg-btn", info.href, info.text, info.text + " for " + name + " (opens in a new tab)");
      a.setAttribute("aria-describedby", line.id);
      actions.appendChild(a);
    }
    var cal = window.KKS_CAL ? window.KKS_CAL.button(id, name, "cal-btn") : null;
    if (cal) actions.appendChild(cal);
    if (actions.firstChild) frag.appendChild(actions);
    return frag;
  }

  // ---------------------------------------------------------------- quick view dialog
  var dlg = null, titleEl = null, bodyEl = null, opener = null;
  var supported = typeof window.HTMLDialogElement === "function";

  function ensureDialog() {
    if (dlg) return dlg;
    dlg = el("dialog", "qv");
    dlg.setAttribute("aria-labelledby", "qv-title");
    var inner = el("div", "qv-inner");
    var head = el("div", "qv-head");
    titleEl = el("h2", "qv-title");
    titleEl.id = "qv-title";
    titleEl.tabIndex = -1;
    var close = el("button", "qv-close");
    close.type = "button";
    close.setAttribute("aria-label", "Close quick look");
    close.innerHTML = '<span aria-hidden="true">&times;</span>'; // static markup
    close.addEventListener("click", function () { dlg.close(); });
    head.appendChild(titleEl);
    head.appendChild(close);
    bodyEl = el("div", "qv-body");
    inner.appendChild(head);
    inner.appendChild(bodyEl);
    dlg.appendChild(inner);
    // Backdrop tap closes (the dialog itself is the target only outside its content).
    dlg.addEventListener("click", function (e) {
      if (e.target !== dlg) return;
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
    });
    dlg.addEventListener("close", function () {
      document.documentElement.classList.remove("qv-open");
      if (opener && document.contains(opener)) opener.focus();
      opener = null;
    });
    document.body.appendChild(dlg);
    return dlg;
  }

  function cardRows(card) {
    var rows = {};
    var dts = card.querySelectorAll(".details dt");
    Array.prototype.forEach.call(dts, function (dt) {
      var dd = dt.nextElementSibling;
      if (dd) rows[dt.textContent.trim()] = dd.textContent.trim();
    });
    return rows;
  }

  function open(link) {
    var card = link.closest("article");
    var id = link.getAttribute("data-qv");
    if (!card || !id) return false;
    var name = link.textContent.trim();
    var website = link.getAttribute("data-site") || "";
    ensureDialog();
    titleEl.textContent = name;
    bodyEl.textContent = "";
    // Program icon (or initials badge) beside the title.
    var oldIcon = dlg.querySelector(".qv-icon");
    if (oldIcon) oldIcon.parentNode.removeChild(oldIcon);
    var listing = (window.KNOX_LISTINGS || []).filter(function (l) { return l.id === id; })[0];
    if (listing && window.KKS_ICONS) {
      var ic = window.KKS_ICONS.icon(listing, 44);
      ic.classList.add("qv-icon");
      titleEl.parentNode.insertBefore(ic, titleEl);
    }

    var top = el("div", "qv-top");
    var badges = el("div", "badges");
    Array.prototype.forEach.call(card.querySelectorAll(".badge-activity, .badge-dist"), function (b) { badges.appendChild(b.cloneNode(true)); });
    top.appendChild(badges);
    if (window.KKS_SAVED) top.appendChild(window.KKS_SAVED.button(id, name));
    bodyEl.appendChild(top);

    var rows = cardRows(card);
    var dl = el("dl", "details");
    [["Ages", "Ages"], ["Season", "Season"], ["Serves", "Area"], ["Where", "Where"]].forEach(function (pair) {
      if (!rows[pair[0]]) return;
      dl.appendChild(el("dt", "", pair[1]));
      dl.appendChild(el("dd", "", rows[pair[0]]));
    });
    bodyEl.appendChild(dl);
    var desc = card.querySelector(".desc");
    if (desc) bodyEl.appendChild(el("p", "desc", desc.textContent));

    var regWrap = el("div", "program-reg qv-reg");
    regWrap.appendChild(regBlock(id, name, website));
    bodyEl.appendChild(regWrap);

    var foot = el("p", "qv-foot");
    var more = el("a", "btn btn-outline qv-more", "See full details");
    more.href = link.getAttribute("href");
    more.setAttribute("aria-label", "See full details: " + name);
    foot.appendChild(more);
    bodyEl.appendChild(foot);
    if (listing && window.KKS_ICONS) {
      var claimP = el("p", "qv-claim");
      if (listing.claimed === true) { var ob = el("span", "badge badge-official"); ob.textContent = "\u2713 Official listing"; claimP.appendChild(ob); }
      else {
        claimP.appendChild(document.createTextNode("Run this program? "));
        claimP.appendChild(window.KKS_ICONS.claimLink(listing, "claim-link"));
      }
      bodyEl.appendChild(claimP);
    }

    opener = link;
    document.documentElement.classList.add("qv-open");
    if (!dlg.open) dlg.showModal();
    titleEl.focus();
    return true;
  }

  function prepare(root) {
    if (!supported) return;
    Array.prototype.forEach.call((root || document).querySelectorAll("a.card-name[data-qv]"), function (a) {
      if (!a.hasAttribute("aria-haspopup")) a.setAttribute("aria-haspopup", "dialog");
    });
  }

  if (supported) {
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest ? e.target.closest("a.card-name[data-qv]") : null;
      if (!a) return;
      if (open(a)) e.preventDefault();
    });
  }

  // ---------------------------------------------------------------- program pages
  // Round 6: the sticky bottom bar on phones appears only after the in-page primary button
  // (Register / Visit official site) has scrolled out of view above the screen, so the same
  // action is never shown twice. Body padding is added only while the bar is visible.
  function watchProgramSticky(sticky) {
    if (!sticky || sticky.getAttribute("data-sticky-watched")) return;
    sticky.setAttribute("data-sticky-watched", "1");
    var box = document.querySelector("[data-program-reg]");
    var primary = box ? (box.querySelector(".reg-btn") || box) : null;
    function setShown(on) {
      sticky.classList.toggle("is-visible", on);
      document.body.classList.toggle("has-program-sticky", on);
      // inert keeps the hidden bar's link and Save button out of the tab order.
      if (on) sticky.removeAttribute("inert"); else sticky.setAttribute("inert", "");
    }
    setShown(false);
    if (!primary) return;
    // An IntersectionObserver only reports changes in intersection, so a fast jump from
    // "below the screen" to "above the screen" can be missed. The observer is used as a
    // cheap signal, and a passive scroll/resize check covers jumps; both read the button position.
    var ticking = false;
    function check() {
      ticking = false;
      setShown(primary.getBoundingClientRect().bottom <= 0);
    }
    function schedule() {
      if (ticking) return;
      ticking = true;
      if (window.requestAnimationFrame) window.requestAnimationFrame(check); else setTimeout(check, 50);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(schedule, { threshold: [0, 1] }).observe(primary);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    check();
  }

  function fillProgramPage() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-program-reg]"), function (box) {
      if (!REG()) return; // keep the static fallback
      box.textContent = "";
      box.appendChild(regBlock(box.getAttribute("data-id"), box.getAttribute("data-name") || "", box.getAttribute("data-site") || ""));
    });
    var sticky = document.querySelector("[data-program-sticky]");
    if (sticky && REG()) {
      var sid = sticky.getAttribute("data-id");
      var sname = sticky.getAttribute("data-name") || "";
      var ssite = sticky.getAttribute("data-site") || "";
      var sinfo = regInfo(sid, ssite);
      var sbtn = sticky.querySelector("[data-sticky-action]");
      if (sbtn && sinfo.href) {
        sbtn.href = sinfo.href;
        sbtn.textContent = sinfo.text;
        sbtn.setAttribute("aria-label", sinfo.text + (sname ? ": " + sname : "") + " (opens in a new tab)");
      }
      watchProgramSticky(sticky);
    } else if (sticky) {
      watchProgramSticky(sticky);
    }
    var mapEl = document.getElementById("program-map");
    if (mapEl && window.L) {
      var lat = parseFloat(mapEl.getAttribute("data-lat")), lng = parseFloat(mapEl.getAttribute("data-lng"));
      if (isFinite(lat) && isFinite(lng)) {
        var coarse = window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
        var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var map = window.L.map(mapEl, { center: [lat, lng], zoom: 15, scrollWheelZoom: false, dragging: !coarse, tap: false, zoomAnimation: !calm, fadeAnimation: !calm, markerZoomAnimation: !calm });
        window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
        }).addTo(map);
        map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>');
        var name = mapEl.getAttribute("data-name") || "Program location";
        window.L.marker([lat, lng], {
          icon: window.L.divIcon({ className: "kk-pin", html: "<span></span>", iconSize: [36, 40], iconAnchor: [18, 38] }),
          title: name, alt: name, keyboard: false
        }).addTo(map);
      }
    }
  }

  window.KKS_QV = { open: open, prepare: prepare, regBlock: regBlock, regInfo: regInfo };
  function initHubSticky() {
    var hubBar = document.querySelector(".hub-bar");
    if (!hubBar || !("IntersectionObserver" in window)) return;
    var filterLink = hubBar.querySelector('a[href*="?"]');
    var bar = el("div", "sticky-filter-bar sticky-hub-bar");
    bar.hidden = true;
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Quick page controls");
    if (filterLink) {
      var a = el("a", "sticky-filter-jump", "Filter by age & season");
      a.href = filterLink.getAttribute("href");
      bar.appendChild(a);
    }
    var topBtn = el("button", "sticky-filter-clear", "Top \u2191");
    topBtn.type = "button";
    topBtn.setAttribute("aria-label", "Back to top");
    topBtn.addEventListener("click", function () {
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    });
    bar.appendChild(topBtn);
    document.body.appendChild(bar);
    var obs = new IntersectionObserver(function (entries) {
      var past = entries.length > 0 && !entries[0].isIntersecting && entries[0].boundingClientRect.bottom < 0;
      bar.hidden = !past;
    }, { threshold: 0 });
    obs.observe(hubBar);
  }

  function init() { prepare(document); fillProgramPage(); initHubSticky(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
