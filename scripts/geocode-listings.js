#!/usr/bin/env node
/**
 * One-off helper used to build data/geo.js (not part of the site; the site never calls it).
 * Reads scripts/geo-queries.json ({ listingId: { query, kind, primary } }), geocodes each query with
 * OpenStreetMap Nominatim (<=1 request/second, identifying User-Agent), falls back to the US Census
 * geocoder for street addresses, keeps only results inside East Tennessee, and writes
 * scripts/geo-results.json for review. Usage: node scripts/geocode-listings.js
 */
const fs = require("fs");
const path = require("path");
const Q = JSON.parse(fs.readFileSync(path.join(__dirname, "geo-queries.json"), "utf8"));
const OUT = path.join(__dirname, "geo-results.json");
const UA = "KnoxKidsSports-geocoder/1.0 (https://knoxkidsports.com; hello@knoxkidsports.com)";
const BBOX = { minLat: 35.3, maxLat: 36.6, minLng: -84.6, maxLng: -82.5 };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const inside = (a, b) => a >= BBOX.minLat && a <= BBOX.maxLat && b >= BBOX.minLng && b <= BBOX.maxLng;
async function nominatim(query) {
  const u = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=us&addressdetails=1&q=" + encodeURIComponent(query);
  const r = await fetch(u, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error("nominatim " + r.status);
  const j = await r.json();
  if (!j.length) return null;
  return { lat: +j[0].lat, lng: +j[0].lon, display: j[0].display_name, type: j[0].type, source: "osm" };
}
async function census(query) {
  const u = "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?benchmark=Public_AR_Current&format=json&address=" + encodeURIComponent(query);
  const r = await fetch(u, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error("census " + r.status);
  const j = await r.json();
  const m = j.result && j.result.addressMatches && j.result.addressMatches[0];
  if (!m) return null;
  return { lat: m.coordinates.y, lng: m.coordinates.x, display: m.matchedAddress, type: "address", source: "census" };
}
(async () => {
  const res = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
  for (const id of Object.keys(Q)) {
    if (res[id] && res[id].lat) continue;
    const { query, kind } = Q[id];
    let hit = null, note = "";
    try { hit = await nominatim(query); } catch (e) { note = String(e); }
    await sleep(1100);
    if ((!hit || !inside(hit.lat, hit.lng)) && kind === "address") {
      try { hit = await census(query); } catch (e) { note += " " + e; }
      await sleep(500);
    }
    if (hit && inside(hit.lat, hit.lng)) res[id] = hit;
    else res[id] = { failed: true, note, hit };
    console.log(id, res[id].lat ? [res[id].source, res[id].lat.toFixed(5), res[id].lng.toFixed(5), res[id].display.slice(0, 70)].join(" | ") : "FAILED");
    fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
  }
})();
