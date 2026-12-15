/* Knox Kids Sports & Clubs – "Add to calendar" (.ics download), no third-party services.
   Only uses verified dates from data/registrations.js (window.KNOX_REGISTRATIONS) and the live status logic in
   signups.js (window.KNOX_REG). Never invents a date: a program with no upcoming verified open/close date gets no button.
   Events are all-day, link to the official registration page and carry a reminder 2 days before.
   Any <button data-cal-id="listing-id" data-cal-name="Program name"> downloads that program's dates.
   API: window.KKS_CAL.events(id, name) -> [{type, date, ...}] | download(entries, filename) | button(id, name) */
(function () {
  "use strict";
  var SITE = "https://knoxkidsports.com";

  function regs() { return window.KNOX_REGISTRATIONS || {}; }
  function REG() { return window.KNOX_REG || null; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymd(ts) { var d = new Date(ts); return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()); }
  function safeUrl(url) {
    try { var u = new URL(url); return u.protocol === "https:" || u.protocol === "http:" ? u.href : null; } catch (e) { return null; }
  }

  // Upcoming verified registration dates for one listing: [{ type: "opens"|"closes", ts }]
  function events(id, name) {
    var R = REG();
    var reg = regs()[id];
    if (!R || !reg) return [];
    var s = R.status(reg, R.now || new Date());
    var today = R.dayOf(R.now || new Date());
    var out = [];
    if (s.state === "soon" || s.state === "upcoming") {
      if (s.opens != null && s.opens >= today) out.push({ type: "opens", ts: s.opens });
    }
    if ((s.state === "open" || s.state === "soon" || s.state === "upcoming") && s.closes != null && s.closes >= today) {
      out.push({ type: "closes", ts: s.closes });
    }
    return out.map(function (e) { e.id = id; e.name = name; e.reg = reg; return e; });
  }

  function esc(text) {
    return String(text == null ? "" : text).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  }
  // Fold lines longer than 75 octets (RFC 5545), counting UTF-8 bytes.
  function fold(line) {
    var out = [], cur = "", bytes = 0;
    for (var i = 0; i < line.length; i++) {
      var ch = line[i];
      var code = line.charCodeAt(i);
      if (code >= 0xd800 && code <= 0xdbff && i + 1 < line.length) { ch += line[++i]; }
      var b = unescape(encodeURIComponent(ch)).length;
      if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ""; bytes = 0; }
      cur += ch; bytes += b;
    }
    out.push(cur);
    return out.join("\r\n ");
  }

  function vevent(e, stamp) {
    var reg = e.reg;
    var url = safeUrl(reg.url) || safeUrl(reg.source);
    var R = REG();
    var verified = R && R.parse(reg.verified);
    var title = (e.type === "opens" ? "Registration opens: " : "Registration deadline: ") + e.name;
    var desc = [
      (reg.season ? reg.season + " registration" : "Registration") + (e.type === "opens" ? " opens" : " closes") + " today for " + e.name + ".",
      url ? "Official registration page: " + url : "",
      reg.note ? reg.note : "",
      "Dates were checked on the program's official site" + (verified != null ? " on " + R.fmt(verified) : "") + ". Always confirm with the program, since dates can change.",
      "From Knox Kids Sports & Clubs: " + SITE + "/my-programs/"
    ].filter(Boolean).join("\n");
    var lines = [
      "BEGIN:VEVENT",
      "UID:" + e.id + "-" + e.type + "-" + ymd(e.ts) + "@knoxkidsports.com",
      "DTSTAMP:" + stamp,
      "DTSTART;VALUE=DATE:" + ymd(e.ts),
      "DTEND;VALUE=DATE:" + ymd(e.ts + 86400000),
      "SUMMARY:" + esc(title),
      "DESCRIPTION:" + esc(desc),
      url ? "URL:" + url : "",
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "DESCRIPTION:" + esc(title + " in 2 days"),
      "TRIGGER:-P2D",
      "END:VALARM",
      "END:VEVENT"
    ];
    return lines.filter(Boolean);
  }

  function ics(list) {
    var now = new Date();
    var stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) + "T" + pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + pad(now.getUTCSeconds()) + "Z";
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Knox Kids Sports & Clubs//Registration dates//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
    list.forEach(function (e) { lines = lines.concat(vevent(e, stamp)); });
    lines.push("END:VCALENDAR");
    return lines.map(fold).join("\r\n") + "\r\n";
  }

  function download(list, filename) {
    if (!list.length) return false;
    var text = ics(list);
    var blob = new Blob([text], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
    return true;
  }

  function slug(id) { return String(id).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 60) || "program"; }

  // Accessible name starts with the visible button text ("Add to calendar") so voice-control users can say what they see.
  function label(list) {
    return "Add to calendar: " + (list.length === 2 ? "open and close dates" : list[0].type === "opens" ? "opening date" : "deadline");
  }

  function button(id, name, className) {
    var list = events(id, name);
    if (!list.length) return null;
    var b = document.createElement("button");
    b.type = "button";
    b.className = className || "cal-btn";
    b.setAttribute("data-cal-id", id);
    b.setAttribute("data-cal-name", name);
    b.textContent = "Add to calendar";
    b.setAttribute("aria-label", label(list) + " for " + name + " (downloads a calendar file)");
    return b;
  }

  // Static buttons written at build time: hide when the dates have passed, refresh the label.
  function syncStatic() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-cal-id]"), function (b) {
      var list = events(b.getAttribute("data-cal-id"), b.getAttribute("data-cal-name") || "");
      b.hidden = !list.length;
      if (list.length) b.setAttribute("aria-label", label(list) + " for " + (b.getAttribute("data-cal-name") || "") + " (downloads a calendar file)");
    });
  }

  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-cal-id]") : null;
    if (!b) return;
    e.preventDefault();
    var id = b.getAttribute("data-cal-id");
    var ok = download(events(id, b.getAttribute("data-cal-name") || ""), slug(id) + "-registration.ics");
    if (ok && window.KKS_SAVED && window.KKS_SAVED.toast) window.KKS_SAVED.toast("Calendar file downloaded. Open it to add the dates.");
  });

  window.KKS_CAL = { events: events, download: download, button: button, ics: ics, label: label };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", syncStatic);
  else syncStatic();
})();
