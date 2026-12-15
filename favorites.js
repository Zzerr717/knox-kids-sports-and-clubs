/* Superseded by saved.js ("Save" programs / My Programs). Kept so any cached page that still loads
   /favorites.js keeps working: it just loads the new shared script. */
(function () {
  if (window.KKS_SAVED) return;
  var s = document.createElement("script");
  s.src = "/saved.js";
  document.head.appendChild(s);
})();
