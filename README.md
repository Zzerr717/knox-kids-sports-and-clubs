# Knox Kids Sports & Clubs

A simple, zero-build directory of kids sports, clubs and activities in the Knoxville, TN area, including Farragut, Maryville and Alcoa (Blount County), Oak Ridge and Clinton (Anderson County), Powell (north Knox County) and Sevierville (Sevier County). Filter by **age group**, **activity**, **season** and **area**, or search by keyword.

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Page markup (header, filters, results, footer) |
| `styles.css` | Mobile-first styling |
| `app.js` | Filtering, search and safe DOM rendering (vanilla JS) |
| `data/listings.js` | All listings, as `window.KNOX_LISTINGS = [...]` |
| `data/sponsors.js` | Area banner sponsors (`window.KNOX_SPONSORS`): paid local area sponsors plus the fallback Youth Sports Gear banner |
| `scripts/build-seo-pages.js` | Generates the 26 static SEO landing pages (`<slug>/index.html`) and `sitemap.xml` |
| `<slug>/index.html` | Generated landing pages (sports, areas, seasons). Do not edit by hand |

Because the data is a plain `.js` file (not fetched JSON), the site works when opened directly from disk and on GitHub Pages.

## Add or edit a listing

Open `data/listings.js` and copy an existing object. Fields:

```js
{
  id: "unique-kebab-case-id",
  name: "Program name",
  activities: ["Soccer"],          // Soccer, Baseball/Softball, Basketball, Flag Football, Lacrosse, Hockey,
                                   // Martial Arts, Swimming, Dance, Scouts, Parks & Rec, Golf, Cheer, Other
  ageGroups: ["6-8", "9-12"],      // 3-5, 6-8, 9-12, 13-15 (used by the filter)
  ageDisplay: "Ages 6–12",         // shown on the card
  seasons: ["Spring", "Fall"],     // Spring, Summer, Fall, Winter, Year-round
  seasonDisplay: "Spring & Fall",
  areas: ["West Knox"],            // West Knox, Farragut, North Knox, East Knox, City, Maryville, Alcoa, Oak Ridge, Powell, Clinton, Sevierville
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

When a visitor picks an **Area** on the homepage, and on each of the 11 area landing pages, a banner appears above the listings:

- If `areaSponsors` in `data/sponsors.js` has an active, in-date sponsor for that area, the **Local Sponsor** banner is shown.
- Otherwise the fallback **Youth Sports Gear** banner links to Dick's Sporting Goods, Academy Sports + Outdoors and Amazon, with a subtle "Sponsor [Area]" link.

To add a paid local sponsor, copy the commented example in `data/sponsors.js` into `areaSponsors` and fill in the area, business name, headline, optional logo, button label, URL and optional `startDate` / `endDate` (YYYY-MM-DD, inclusive, Eastern time). Then run `node scripts/build-seo-pages.js` so the static area pages update, and commit.

If the gear links become affiliate links, set `defaultGearBanner.isAffiliate` to `true`. The retailer links then get `rel="sponsored noopener noreferrer"` and a short affiliate disclosure appears.


Open `index.html` in a browser, or run a tiny server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Regenerate the SEO pages

The static landing pages (for example `/soccer/`, `/farragut/`, `/summer-camps/`) and `sitemap.xml` are generated from `data/listings.js`. **Run this whenever you add, edit or remove listings, then commit the changes:**

```bash
node scripts/build-seo-pages.js
```

The page definitions (titles, descriptions, intro copy and which listings match) live in the `PAGES` array in `scripts/build-seo-pages.js`. Bump `LASTMOD` in that script when listings change. After pushing, Google Search Console picks up new URLs from `https://knoxkidsports.com/sitemap.xml`; use **Sitemaps → Resubmit** to speed it up.

The homepage also supports deep links such as `/?activity=Soccer&area=Farragut&season=Fall&age=6-8&q=text`.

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
- `robots.txt`: allows crawling and points to the sitemap
- `sitemap.xml`: generated by `node scripts/build-seo-pages.js`; lists the homepage plus all 26 landing pages
- Landing pages (`soccer/`, `west-knoxville/`, `summer-camps/` and others): pre-rendered listings with unique titles, canonical URLs, Open Graph/Twitter tags and JSON-LD (`CollectionPage`, `BreadcrumbList`, `ItemList`)
- `index.html` `<head>`: title, meta description, canonical URL, Open Graph/Twitter tags and JSON-LD structured data

## Ideas for later

Featured listings (`featured: true`), a "suggest a listing" form, registration-deadline reminders, and more landing pages (for example per-sport and area combinations).
