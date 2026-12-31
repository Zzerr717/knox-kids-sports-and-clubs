# Knox Kids Sports & Clubs

A simple, zero-build directory of kids sports, clubs and activities in the Knoxville, TN area, including Farragut, Maryville and Alcoa (Blount County), Oak Ridge and Clinton (Anderson County), Powell (north Knox County) Sevierville (Sevier County), Morristown (Hamblen County), Dandridge and Jefferson City (Jefferson County), Newport (Cocke County), Blaine (Grainger County) and the east Knox County communities of Mascot, Strawberry Plains and Corryton. Filter by **age group**, **activity**, **season** and **area**, or search by keyword.

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Page markup (header, filters, results, footer) |
| `styles.css` | Mobile-first styling |
| `app.js` | Filtering, search, "Show more" paging, My list view, always-visible filters (search + a 2×2 grid of selects on phones) and safe DOM rendering (vanilla JS) |
| `map.js`, `assets/vendor/leaflet/` | Map view (Leaflet + OpenStreetMap tiles, self-hosted Leaflet and marker clustering). Lazy-loaded only when a visitor taps **Map** |
| `data/geo.js` | Generated map coordinates (`window.KNOX_GEO`): per-listing lat/lng, ZIP and town centers. Lazy-loaded with the map or **Near me** |
| `saved.js` | **Save** stars and the header **My Programs** badge, shared by every page (localStorage `kks.saved.v1`, no account). Exposes `window.KKS_SAVED` (alias `KKS_FAV`). `favorites.js` is now a tiny stub that loads it |
| `my-programs.js` | Renders `/my-programs/` from the saved list + `data/listings.js`, `data/registrations.js` and `data/sponsors.js` |
| `calendar.js` | **Add to calendar** (.ics download) on My Programs, /sign-ups/ and the homepage sign-up cards. Uses only upcoming verified `opens` / `closes` dates from `data/registrations.js` (all-day events, official link, reminder 2 days before); no button when there is no date |
| `assets/` | Logo (`logo.svg`), favicons, app icons and the 1200×630 share image `og-image.png` (source: `assets/src/og-image.html`) |
| `404.html` | Friendly not-found page (GitHub Pages serves it automatically) |
| `data/listings.js` | All listings, as `window.KNOX_LISTINGS = [...]` |
| `data/sponsors.js` | Area + sport banner sponsors and affiliate settings (`window.KNOX_SPONSORS`): paid area/sport sponsors, sport-specific gear banners (Dick's, Academy, Amazon) and the fallback Youth Sports Gear banner |
| `scripts/build-seo-pages.js` | Generates the static SEO landing pages (`<slug>/index.html`), town + sport combo pages (`<area>/<activity>/index.html`) and `sitemap.xml` |
| `<slug>/index.html`, `<area>/<activity>/index.html` | Generated landing pages (sports, areas, seasons, town + sport combos). Do not edit by hand |

Because the data is a plain `.js` file (not fetched JSON), the site works when opened directly from disk and on GitHub Pages.

## Add or edit a listing

Open `data/listings.js` and copy an existing object. Fields:

```js
{
  id: "unique-kebab-case-id",
  name: "Program name",
  activities: ["Soccer"],          // Soccer, Baseball/Softball, Basketball, Flag Football (shown as "Football / Flag Football"), Lacrosse, Hockey,
                                   // Martial Arts, Swimming, Dance, Scouts, Parks & Rec, Golf, Cheer, Outdoors, Other
  ageGroups: ["6-8", "9-12"],      // 3-5, 6-8, 9-12, 13-15 (used by the filter)
  ageDisplay: "Ages 6–12",         // shown on the card
  seasons: ["Spring", "Fall"],     // Spring, Summer, Fall, Winter, Year-round
  seasonDisplay: "Spring & Fall",
  areas: ["West Knox"],            // West Knox, Farragut, North Knox, East Knox, City, Maryville, Alcoa, Oak Ridge, Powell, Clinton, Sevierville, Mascot, Strawberry Plains, Corryton, Blaine, Dandridge, Jefferson City, Morristown, Newport
  location: "Park or address",
  description: "One or two helpful sentences.",
  website: "https://official-site.example/registration",
  contact: "Phone, email or contact-page note",
  featured: false                  // true pins the listing to the top (future paid/featured listings)
}
```

Rules of thumb:

- Only use contact details published on the program's official site. Never guess an email or phone number.
- Filter values must match the lists above exactly. To add a new activity, season or area, update the `OPTIONS` object at the top of `app.js` as well.
- Keep `ageGroups` generous when a program's ranges vary; use `ageDisplay` for the precise text.
- Area tags are a best-effort guide based on the program's listed location.
- Program dates, ages and fees change. Re-check listings each season.

## Area banners & sponsors

When a visitor picks an **Area** on the homepage, and on each of the 19 area landing pages, a banner appears above the listings:

- If `areaSponsors` in `data/sponsors.js` has an active, in-date sponsor for that area, the **Local Sponsor** banner is shown.
- Otherwise the fallback **Youth Sports Gear** banner links to Dick's Sporting Goods, Academy Sports + Outdoors and Amazon, with a subtle "Sponsor [Area]" link.

To add a paid local sponsor, copy the commented example in `data/sponsors.js` into `areaSponsors` and fill in the area, business name, headline, optional logo, button label, URL and optional `startDate` / `endDate` (YYYY-MM-DD, inclusive, Eastern time). Then run `node scripts/build-seo-pages.js` so the static area pages update, and commit.

If the gear links become affiliate links, set `defaultGearBanner.isAffiliate` to `true`. The retailer links then get `rel="sponsored noopener noreferrer"` and a short affiliate disclosure appears.


Open `index.html` in a browser, or run a tiny server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Analytics

Cloudflare Web Analytics (free, cookieless) is enabled for knoxkidsports.com. The beacon script is placed just before the closing body tag in the homepage and in the page template in the SEO build script, so every generated landing page gets it when the pages are regenerated. Stats are in the Cloudflare dashboard under **Analytics & Logs → Web Analytics**.

## Registration data ("Signing up now")

Verified registration windows live in `data/registrations.js` (`window.KNOX_REGISTRATIONS`), keyed by the listing `id` from `data/listings.js`. `signups.js` reads them in the browser and works out the live status from today's date, so nothing needs a rebuild when a date passes:

- **Homepage "Signing up now"** shows programs whose registration is open, or opens within 30 days, soonest deadline first. It follows the Age / Activity / Area filters and hides itself when nothing is open.
- **Listing cards** get an "Registration open · closes Feb 7" (or "opens …") badge, a green **Register** button when the registration link differs from the website, and a **Report an update** email link.
- **/sign-ups/** ("Kids Sports Registration Open Now in Knoxville") is generated by `scripts/build-signup-pages.js` for search engines and refreshes itself in the browser too.

Badges: **Open now** (green), **Closing soon** (red, deadline within 14 days), **Opens soon** (blue, opens within 30 days). A window disappears the day after `closes` (or `hideAfter`). Open windows with no end date disappear 120 days after `verified` until someone re-checks them.

```js
"ayso-region-128": {
  "status": "open",            // what the official page said when you checked: open | upcoming | closed
  "season": "Spring 2027",     // short label on the card
  "opens": "2026-11-01",       // YYYY-MM-DD, or null if it was already open when checked
  "closes": "2027-02-07",      // YYYY-MM-DD last day to register, or null if no deadline is posted
  "hideAfter": "2027-01-18",   // optional: hide after this date (camp/event date) when there is no deadline
  "url": "https://ayso128.org/Registration/Spring2027",           // Register button
  "source": "https://www.ayso128.org/Default.aspx?tabid=976933",  // official page where you saw the dates
  "note": "Season Mar 1 – May 16, 2027. Ages 3-18, from $90.",    // one short line for parents
  "verified": "2026-12-13"     // the day you checked
}
```

**Rules:** only use dates you can see on the program's official site (or its official city/county page). Never guess, and use `null` when a date isn't posted. Always fill in `source` and `verified`. Don't put personal emails in notes; the only email allowed on the site is hello@knoxkidsports.com.

**Updated date:** `window.KNOX_REGISTRATIONS_UPDATED = "2026-12-13";` at the top of `data/registrations.js` is the date the whole list was last re-checked. It shows as "Updated Dec 13, 2026" under the homepage "Signing up now" heading and on /sign-ups/ (written into the HTML by the build and refreshed by `signups.js` in the browser). Bump it on every refresh, even if nothing changed.

**Weekly refresh** (once a week, or every other week):
1. Re-verify each entry on its official `source` page (and the big leagues' sites for newly posted windows).
2. Add new windows as programs post them, keyed by the listing `id`.
3. Remove or adjust entries whose dates changed, were extended, closed early or ended.
4. Update the `verified` date on every entry you re-checked.
5. Bump `KNOX_REGISTRATIONS_UPDATED` to today's date.
6. Run `node scripts/build-seo-pages.js` (it also rebuilds /sign-ups/ and the Updated labels).
7. Commit and push to `main`.

**Each season (roughly early Dec for spring, early May for fall, early Aug for winter):**
1. Check each entry's `source` page. Update the dates, `season`, `note` and `verified`, or delete entries that are over.
2. Add new programs as you find their windows (big leagues usually post spring sign-ups between November and January).
3. Run `node scripts/build-seo-pages.js` (it also runs `build-signup-pages.js`), then commit and push.
4. To preview another date, open `/?today=2027-01-30` or `/sign-ups/?today=2027-03-01` on a local server.

## Add your program form

The **Add Your Program** button (header, footer, empty search results) and the **/add-your-program/** page use the same form. It's generated from `programFormHtml()` in `scripts/build-signup-pages.js`, and the build copies it into `index.html` between the `<!-- program-form:start -->` and `<!-- program-form:end -->` markers, so edit it there. It collects the program name, organization, activity, ages, areas, seasons, location, website, registration link and dates, a description, an optional public contact, and the submitter's name and role. The send button opens the visitor's email app with a formatted message to hello@knoxkidsports.com. Nothing is sent or stored by the site and no third-party form service is used. Listings are free and reviewed before posting.

## Regenerate the SEO pages

The static landing pages (for example `/soccer/`, `/farragut/`, `/summer-camps/`) and `sitemap.xml` are generated from `data/listings.js`. **Run this whenever you add, edit or remove listings, then commit the changes:**

```bash
node scripts/build-seo-pages.js
```

The page definitions (titles, descriptions, intro copy and which listings match) live in the `PAGES` array in `scripts/build-seo-pages.js`. The build records each page's sitemap modification date automatically and keeps the previous date when the page has not changed. Commit `scripts/sitemap-lastmod.json` along with the generated pages. After pushing, Google Search Console picks up new URLs from `https://knoxkidsports.com/sitemap.xml`; use **Sitemaps → Resubmit** to speed it up.

The homepage also supports deep links such as `/?activity=Soccer&area=Farragut&season=Fall&age=6-8&q=text`, plus `/?mine=1` (the visitor's saved list) and `/?list=id1,id2` (a list someone shared). The address bar updates as filters change so any view can be bookmarked or shared.

Every footer now shows "Registration info last checked …", taken automatically from `KNOX_REGISTRATIONS_UPDATED` in data/registrations.js when you run the build. The homepage trust badge date is updated from the same value.

## Save programs and My Programs

Every program card (homepage, sport, town, town + sport, season, sign-ups and the homepage "Signing up now" cards) has a **Save** star: `<button class="fav-btn" data-fav-id="<listing id>" data-fav-name="<name>" aria-pressed>`. `saved.js` stores everything in the visitor's browser under `localStorage` key `kks.saved.v1`:

```json
{ "version": 1, "items": { "<listing id>": { "status": "interested", "savedAt": "2026-12-14T20:00:00.000Z" } } }
```

- **IDs**: the stable kebab-case `id` of each listing in `data/listings.js` (letters, numbers, `-`, `_`; unique). Never rename an `id` once published or people's saved lists lose it. A saved id that is no longer in the data shows as "no longer listed" on My Programs until the visitor removes it.
- `status` is `"interested"` (default when saving) or `"enrolled"` ("We're in this").
- The old heart list (`kks:favs:v1`) is imported once as "interested" and removed. `kks.home.v1` (radius search) is separate and untouched.
- The header link **My Programs** (with a count badge, `data-fav-count`) goes to `/my-programs/`. On the homepage, **Saved only** still filters the results to saved programs, and **Share my list** still makes a `/?list=` link.
- `/my-programs/` is generated by `scripts/build-seo-pages.js` (static shell, `noindex`, **not** in `sitemap.xml`). `my-programs.js` fills it: "We're in this" and "Interested" sections sorted by registration (open soonest-deadline first, then opening soon, then unknown), registration text only from `data/registrations.js` (never invented), a status switch, Remove, **Clear all** (with confirm), and a "Gear for your player" block built from `data/sponsors.js` for each sport among the saved programs (same links, `rel="sponsored nofollow noopener"` on affiliate links, same disclosure text).
- Nothing leaves the browser: no accounts, no server. Email reminders are a later step.

## Map view and Near me

The homepage has a **List / Map** toggle and a **Near me** button. Map and distances use the same filters and search as the list. Leaflet, `map.js` and `data/geo.js` load only when a visitor opens the map or taps Near me, so the default page stays light. `?view=map` opens the map directly (area and town+sport pages link to it).

- Coordinates live in `data/geo.js` keyed by listing `id` with a precision code (`a` address, `v` venue, `s` street only, `p` primary site of a multi-site program). Programs with no single real address or venue are left unmapped on purpose; the map says how many are not shown.
- To map a new listing: add `"listing-id": { "query": "street address or venue, City, TN", "kind": "address" }` to `scripts/geo-queries.json`, run `node scripts/geocode-listings.js` (OpenStreetMap Nominatim, then the US Census geocoder; 1 request per second), eyeball the result in `scripts/geo-results.json`, then run `node scripts/build-geo.js`.
- **Near me / home search**: a family can type a street address, ZIP or town (or tap Use my location), pick Within 5, 10, 15 or 25 miles (or Any distance) and see every program that matches their Age, Activity, Season and Area filters, closest first, with "X mi" badges. The map shows a home marker and the radius circle. Programs with no map location are never silently dropped: the status line says "+N programs without a map location" with a Show them button.
- ZIP codes and towns (including Halls) are looked up locally from `data/geo.js`. Only a typed street address is sent anywhere: once, on explicit submit, to OpenStreetMap Nominatim (restricted to the US and an East Tennessee bounding box, cached per visit, no autocomplete). Home, label and radius are saved only in this browser's localStorage (key `kks.home.v1`, coordinates rounded to ~100 m) and "Forget my location" clears them. When a radius is set the map frames the radius circle, so OpenStreetMap tiles for that area are requested; with no radius the map does not recenter on the visitor.

## Knox Weekend strip

`weekend.js` powers the "Plan your weekend" card on the homepage. When the card scrolls near the screen it fetches the public feed at https://knoxweekend.com/data/weekend.json (owned by the Knox Weekend site, CORS-open) and upgrades the card to a "This weekend near you" strip of up to 6 picks that link out to Knox Weekend, closest to the visitor's home first when Near me is set. It shows only items whose audience is families or everyone, or that have no audience field; adults-only items are hidden. It shows up to 3 events that overlap the coming Saturday-Sunday (recurring/TBA events appear with their own date text) plus in-season activities (months_in_season), skips items outside the Age filter's range (age_min/age_max), and ignores items with null lat/lng for distance (they are listed after located ones). Item links always point at knoxweekend.com. If the feed is missing, empty or fails, the static card stays. Nothing from that site is copied into this repo.
- Map tiles come from OpenStreetMap (attribution shown on the map). Please keep traffic modest or switch to a tile provider if the site grows.

## Brand assets

`assets/logo.svg` is the master mark. PNG icons and `assets/og-image.png` were rendered from it with headless Chrome (open `assets/src/og-image.html` at 1200×630 to re-render the share image).

## Check your edits

```bash
node --check scripts/build-seo-pages.js
node --check app.js
node --check data/listings.js
```

## Publish with GitHub Pages

1. Push to `main`.
2. In the repo go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save.
4. The site will be live at `https://<username>.github.io/knox-kids-sports-and-clubs/`.
5. Custom domain: the repo root `CNAME` file points GitHub Pages at `knoxkidsports.com`, so the site is live at https://knoxkidsports.com/.

## SEO files

- `CNAME`: custom domain (`knoxkidsports.com`)
- `robots.txt`: explicitly allows search engines and AI crawlers and points to the sitemap
- `llms.txt` and `llms-full.txt`: generated by `node scripts/build-seo-pages.js`; plain-text overview of the directory and details of every program for AI assistants
- `about/index.html`: generated About page explaining the directory, coverage, verification and contact
- `sitemap.xml`: generated by `node scripts/build-seo-pages.js`; lists the homepage, every landing page and every town + sport combo page
- Landing pages (`soccer/`, `west-knoxville/`, `summer-camps/` and others): pre-rendered listings with unique titles, canonical URLs, Open Graph/Twitter tags (with the shared `assets/og-image.png`) and JSON-LD (`CollectionPage` with an `ItemList` as `mainEntity`, plus a separate named `BreadcrumbList` whose every `ListItem` has `name` + `item`)
- Town + sport combo pages (for example `/farragut/soccer/`): generated only when a town has 3+ programs for a sport, at least 2 of them local (tagged to 3 or fewer areas), and fewer programs than both the town page and the sport page, so there are no thin or duplicate pages. Area and sport pages link to them; stale combo folders are removed automatically on rebuild. The existing `/powell/martial-arts/` page is retained while it has at least two programs, including a local one
- `index.html` `<head>`: title, meta description, canonical URL, icons, manifest, Open Graph/Twitter tags and JSON-LD `@graph` (`WebSite` with a `SearchAction` for `/?q=`, `Organization`, `CollectionPage`)
- `404.html`: noindex not-found page with search and popular links

## Ideas for later

Featured listings (`featured: true`), registration-deadline reminders, a map view.

## Sport banners & affiliate links

Picking an **Activity** on the homepage (alone or with an Area), and each of the 15 activity landing pages, shows a sport-specific banner. Homepage priority: paid area sponsor > paid sport sponsor > sport gear banner > area gear banner.

- `sportGearBanners` in `data/sponsors.js` has a banner per activity (keyed by the exact activity name) with verified Dick's Sporting Goods, Academy Sports + Outdoors and Amazon category/search links. Edit taglines or URLs there.
- To sell a sport banner, copy the commented example into `sportSponsors` (`activity`, `businessName`, `headline`, `logoUrl`, `ctaLabel`, `url`, `startDate`, `endDate`, `active`), then run `node scripts/build-seo-pages.js` and commit.
- **Amazon Associates:** put your tracking ID in `affiliateConfig.amazonTag`. Every Amazon link then gets `&tag=<id>`, `rel="sponsored"`, and the required "As an Amazon Associate I earn from qualifying purchases." disclosure.
- **Dick's (CJ Affiliate) / Academy (Impact):** after approval, paste the network deep-link prefix into `affiliateConfig.dicksDeepLinkPrefix` / `academyDeepLinkPrefix`, or give a retailer an `affiliateUrl`. See the comments in `data/sponsors.js`.
- After any change to `data/sponsors.js`, run `node scripts/build-seo-pages.js` and commit the regenerated pages.
