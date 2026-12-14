/* Knox Kids Sports & Clubs – map view (Leaflet + OpenStreetMap tiles). Lazy-loaded by app.js only when Map is opened.
   Pins come from data/geo.js; popups are built by app.js. Nothing about the visitor's location is sent anywhere:
   the map only ever shows the area around the programs, never recenters on the visitor. */
(function () {
  "use strict";
  var map = null, cluster = null, userLayer = null, hint = null, hintTimer = null, wheelOn = false;
  var coarse = window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;

  var pinIcon = function () {
    return L.divIcon({ className: "kk-pin", html: "<span></span>", iconSize: [36, 40], iconAnchor: [18, 38], popupAnchor: [0, -34] });
  };

  function clusterIcon(c) {
    var n = c.getChildCount();
    var size = n < 10 ? "s" : n < 30 ? "m" : "l";
    return L.divIcon({ className: "kk-cluster kk-cluster-" + size, html: "<div><span>" + n + "</span></div>", iconSize: L.point(44, 44) });
  }

  function showHint(container) {
    if (!hint) {
      hint = document.createElement("div");
      hint.className = "map-hint";
      hint.setAttribute("aria-hidden", "true");
      hint.textContent = "Use two fingers to move the map";
      container.appendChild(hint);
    }
    hint.classList.add("is-shown");
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { hint.classList.remove("is-shown"); }, 1400);
  }

  function init(container) {
    map = L.map(container, {
      center: [35.96, -83.92], zoom: 10, minZoom: 7, maxZoom: 18,
      zoomControl: true, scrollWheelZoom: false,
      // On phones one finger scrolls the page (no scroll trap); two fingers pan and pinch the map.
      dragging: !coarse, tap: false
    });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
    }).addTo(map);
    cluster = L.markerClusterGroup({
      showCoverageOnHover: false, maxClusterRadius: 46, spiderfyOnMaxZoom: true,
      zoomToBoundsOnClick: true, iconCreateFunction: clusterIcon
    });
    map.addLayer(cluster);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>');
    userLayer = L.layerGroup().addTo(map);

    if (coarse) {
      container.addEventListener("touchstart", function (e) {
        if (e.touches.length !== 1) return;
        var t = e.target;
        if (t.closest && t.closest(".leaflet-marker-icon, .leaflet-control, .leaflet-popup")) return;
        showHint(container);
      }, { passive: true });
    } else {
      // Wheel zoom only after the map is clicked, so scrolling the page never gets stuck on the map.
      map.on("click focus", function () { if (!wheelOn) { map.scrollWheelZoom.enable(); wheelOn = true; } });
      container.addEventListener("mouseleave", function () { if (wheelOn) { map.scrollWheelZoom.disable(); wheelOn = false; } });
    }
  }

  /* opts: { container, pins: [{ item, lat, lng }], buildPopup(item) -> Node, user: { lat, lng, label } | null } */
  function update(opts) {
    if (!map) init(opts.container);
    map.invalidateSize();
    cluster.clearLayers();
    userLayer.clearLayers();
    var markers = opts.pins.map(function (p) {
      var m = L.marker([p.lat, p.lng], { icon: pinIcon(), title: p.item.name, alt: p.item.name, riseOnHover: true });
      m.bindPopup(function () { return opts.buildPopup(p.item); }, { maxWidth: 300, minWidth: 210, autoPanPaddingTopLeft: [16, 16], autoPanPaddingBottomRight: [16, 16] });
      return m;
    });
    cluster.addLayers(markers);
    var bounds = markers.length ? cluster.getBounds() : null;
    if (bounds) {
      if (markers.length === 1) map.setView(bounds.getCenter(), 14);
      else map.fitBounds(bounds.pad(0.12), { maxZoom: 15 });
    }
    // Show the visitor's spot only when it already falls inside the view; never pan toward it.
    if (opts.user && bounds && map.getBounds().contains([opts.user.lat, opts.user.lng])) {
      L.circleMarker([opts.user.lat, opts.user.lng], { radius: 8, color: "#fff", weight: 3, fillColor: "#1c7ed6", fillOpacity: 1, interactive: true })
        .bindTooltip(opts.user.label || "You are here", { direction: "top" }).addTo(userLayer);
    }
  }

  window.KNOX_MAP = { update: update, invalidate: function () { if (map) map.invalidateSize(); } };
})();
