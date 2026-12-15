/* Knox Kids Sports & Clubs – phone header menu.
   At phone widths the header links (Sign-ups, Add your program, Weekend Quest, Advertise) live behind a Menu button.
   "My Programs" stays in the header. On desktop the button is hidden and the links sit inline.
   Real button with aria-expanded / aria-controls; Escape or a click/tap outside closes it, and Escape returns focus to the button.
   No animation, so it behaves the same with "reduce motion". Vanilla JS, no build step. */
(function () {
  "use strict";
  var btn = document.getElementById("menu-btn");
  var menu = document.getElementById("site-menu");
  if (!btn || !menu) return;
  btn.hidden = false; // the button only appears when this script runs, so no-JS visitors never see a dead button

  function isOpen() { return btn.getAttribute("aria-expanded") === "true"; }
  function setOpen(open, returnFocus) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    menu.classList.toggle("is-open", open);
    if (!open && returnFocus) btn.focus();
  }

  btn.addEventListener("click", function () { setOpen(!isOpen(), false); });
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Escape" || e.key === "Esc") && isOpen()) { setOpen(false, true); }
  });
  document.addEventListener("click", function (e) {
    if (isOpen() && !menu.contains(e.target) && !btn.contains(e.target)) setOpen(false, false);
  });
  // Choosing an item closes the menu (page links navigate; buttons open a dialog that manages its own focus).
  menu.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("a,button") : null;
    if (t) setOpen(false, false);
  });
  // Tabbing out of the menu closes it.
  document.addEventListener("focusin", function (e) {
    if (isOpen() && !menu.contains(e.target) && !btn.contains(e.target)) setOpen(false, false);
  });
  if (window.matchMedia) {
    var mq = window.matchMedia("(min-width: 561px)");
    var onChange = function () { if (mq.matches) setOpen(false, false); };
    if (mq.addEventListener) mq.addEventListener("change", onChange); else if (mq.addListener) mq.addListener(onChange);
  }
})();
