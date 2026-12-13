# Knox Kids Sports & Clubs

A simple, zero-build directory of kids sports, clubs and activities in the Knoxville, TN area. Filter by **age group**, **activity**, **season** and **area**, or search by keyword.

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Page markup (header, filters, results, footer) |
| `styles.css` | Mobile-first styling |
| `app.js` | Filtering, search and safe DOM rendering (vanilla JS) |
| `data/listings.js` | All listings, as `window.KNOX_LISTINGS = [...]` |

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
  areas: ["West Knox"],            // West Knox, Farragut, North Knox, East Knox, City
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

## Preview locally

Open `index.html` in a browser, or run a tiny server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Check your edits

```bash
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
- `sitemap.xml`: lists https://knoxkidsports.com/ for search engines
- `index.html` `<head>`: title, meta description, canonical URL, Open Graph/Twitter tags and JSON-LD structured data

## Ideas for later

Featured listings (`featured: true`), a "suggest a listing" form, registration-deadline reminders, and per-season landing pages.
