/* Knox Kids Sports & Clubs – map view (Leaflet + OpenStreetMap tiles). Lazy-loaded by app.js only when Map is opened.
   Pins come from data/geo.js; popups are built by app.js. Nothing about the visitor's location is sent anywhere:
   the map recenters on the visitor's home only when they chose a home + radius search; that stays in this browser. */
(function () {
  "use strict";
  var map = null, cluster = null, userLayer = null, hint = null, hintTimer = null, wheelOn = false;
  function motionOk() { return !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  var coarse = window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;

  var pinIcon = function () {
    return L.divIcon({ className: "kk-pin", html: "<span></span>", iconSize: [36, 40], iconAnchor: [18, 38], popupAnchor: [0, -34] });
  };

  function homeIcon() {
    return L.divIcon({ className: "kk-home", html: '<span><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z"/></svg></span>', iconSize: [34, 34], iconAnchor: [17, 17] });
  }

  function clusterIcon(c) {
    var n = c.getChildCount();
    var size = n < 10 ? "s" : n < 30 ? "m" : "l";
    return L.divIcon({ className: "kk-cluster kk-cluster-" + size, html: '<div><span>' + n + '<span class="visually-hidden"> programs here. Press Enter to zoom in.</span></span></div>', iconSize: L.point(44, 44) });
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
      dragging: !coarse, tap: false,
      // Honor "reduce motion": no animated zooms or fades.
      zoomAnimation: motionOk(), fadeAnimation: motionOk(), markerZoomAnimation: motionOk()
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

  /* opts: { container, pins: [{ item, lat, lng }], buildPopup(item) -> Node, user: { lat, lng, label } | null, radiusMi: number | null } */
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
    var homeFrame = !!(opts.user && opts.radiusMi);
    if (bounds && !homeFrame) {
      if (markers.length === 1) map.setView(bounds.getCenter(), 14);
      else map.fitBounds(bounds.pad(0.12), { maxZoom: 15 });
    }
    var u = opts.user;
    if (u && opts.radiusMi) {
      // Home search: always show home and the radius circle, and frame the circle so nothing in range is cut off.
      L.circle([u.lat, u.lng], { radius: opts.radiusMi * 1609.344, color: "#1c7ed6", weight: 2, opacity: 0.8, fillColor: "#1c7ed6", fillOpacity: 0.07, interactive: false }).addTo(userLayer);
      L.marker([u.lat, u.lng], { icon: homeIcon(), title: u.label || "Home", alt: "Home: " + (u.label || ""), keyboard: false, zIndexOffset: 800 })
        .bindTooltip(u.label || "Home", { direction: "top", offset: [0, -14] }).addTo(userLayer);
      map.fitBounds(L.latLng(u.lat, u.lng).toBounds(opts.radiusMi * 1609.344 * 2).pad(0.04), { maxZoom: 15, animate: false });
    } else if (u && bounds && map.getBounds().contains([u.lat, u.lng])) {
      // Distance sort without a radius: show the visitor's spot only when it already falls inside the view; never pan toward it.
      L.circleMarker([u.lat, u.lng], { radius: 8, color: "#fff", weight: 3, fillColor: "#1c7ed6", fillOpacity: 1, interactive: true })
        .bindTooltip(u.label || "You are here", { direction: "top" }).addTo(userLayer);
    }
  }

  window.KNOX_MAP = { update: update, invalidate: function () { if (map) map.invalidateSize(); } };
})();
