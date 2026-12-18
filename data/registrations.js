/**
 * Knox Kids Sports & Clubs – registration windows ("Signing up now")
 * ------------------------------------------------------------
 * Keyed by listing id from data/listings.js. Only add dates you have verified on the
 * program's OFFICIAL website (or its official city/county page) and record that page in
 * "source". Never guess a date – leave it null instead. See README.md > "Registration data".
 *
 * Fields
 *   status    : "open" | "upcoming" | "closed" – what the source said on the verified date.
 *               The site recomputes the live status from the dates below every time it loads.
 *   season    : short label shown on the card, e.g. "Spring 2027".
 *   opens     : "YYYY-MM-DD" first day of registration, or null if it was already open when verified.
 *   closes    : "YYYY-MM-DD" last day to register (deadline), or null if none was posted.
 *   hideAfter : optional "YYYY-MM-DD" – hide after this date even without a deadline
 *               (e.g., the camp/event date).
 *   url       : official registration (or registration-info) page for the Register button.
 *   source    : the official page where the dates were verified.
 *   note      : one short sentence for parents (season dates, fees, who it's for).
 *   verified  : "YYYY-MM-DD" date the dates were checked. Entries with no closes/hideAfter
 *               date stop showing 120 days after this date until they are re-verified.
 *
 * KNOX_REGISTRATIONS_UPDATED (below): "YYYY-MM-DD" – the date the WHOLE list was last
 * re-checked. Shown to families as "Updated Dec 13, 2026" on the homepage
 * "Signing up now" section and on /sign-ups/. Bump it on every weekly refresh,
 * even if nothing changed.
 */
window.KNOX_REGISTRATIONS_UPDATED = "2026-12-18";

window.KNOX_REGISTRATIONS = {
  "girls-on-the-run-greater-knoxville": {
    "status": "upcoming",
    "season": "Spring 2027",
    "opens": "2027-02-01",
    "closes": null,
    "hideAfter": "2027-05-08",
    "url": "https://www.gotrknoxville.org/3rd-5th-grade-program-details",
    "source": "https://www.gotrknoxville.org/3rd-5th-grade-program-details",
    "note": "Spring 2027 season for girls in grades 3-8 ends with a 5K on Sat, May 8 at Victor Ashe Park. Max fee $150.",
    "verified": "2026-12-15"
  },
  "dance-elite-morristown": {
    "status": "upcoming",
    "season": "Summer 2027 & 2027-28 season",
    "opens": "2027-04-01",
    "closes": null,
    "hideAfter": "2027-08-02",
    "url": "https://www.danceelitemorristown.com/",
    "source": "https://www.danceelitemorristown.com/",
    "note": "Summer classes June 14 - July 23; the 2027-28 season begins Aug 2. Combo classes ages 4-5.",
    "verified": "2026-12-15"
  },
  "ayso-region-128": {
    "status": "open",
    "season": "Spring 2027",
    "opens": "2026-11-01",
    "closes": "2027-02-07",
    "url": "https://ayso128.org/Registration/Spring2027",
    "source": "https://www.ayso128.org/Default.aspx?tabid=976933",
    "note": "Season Mar 1 – May 16, 2027. Ages 3-18, from $90.",
    "verified": "2026-12-14"
  },
  "blount-parks-rec-youth-programs": {
    "status": "open",
    "season": "Winter/Spring 2027 classes",
    "opens": null,
    "closes": null,
    "hideAfter": "2027-02-03",
    "url": "https://www.parksrec.com/recreation-program/youth-programs",
    "source": "https://www.parksrec.com/recreation-program/youth-programs",
    "note": "Winter/spring 2027 youth classes (e.g., Wednesday sessions Feb 3 – Mar 10, 2027) are listed with online registration; pre-registration required.",
    "verified": "2026-12-14"
  },
  "blount-parks-rec-youth-soccer": {
    "status": "upcoming",
    "season": "Spring 2027",
    "opens": "2027-01-26",
    "closes": "2027-02-27",
    "url": "https://www.parksrec.com/sports/youth-soccer",
    "source": "https://www.parksrec.com/sports/youth-soccer",
    "note": "First come, first served until full. Season tentatively begins Apr 3, 2027.",
    "verified": "2026-12-14"
  },
  "blount-united-soccer-club": {
    "status": "open",
    "season": "Spring 2027 Academy",
    "opens": null,
    "closes": "2027-03-09",
    "url": "https://www.blountunited.com/academy",
    "source": "https://www.blountunited.com/academy",
    "note": "Rush Soccer Academy for 5U-8U, $99 for the season. Season Mar 16 – May 21, 2027.",
    "verified": "2026-12-14"
  },
  "concord-sailing-center-sail-camp": {
    "status": "upcoming",
    "season": "Summer 2027",
    "opens": "2027-02-01",
    "closes": null,
    "url": "https://concordyachtclub.org/education/",
    "source": "https://concordyachtclub.org/education/",
    "note": "Registration form accepted after Feb 1; first come, first served. 2027 sessions June 7 – July 2, $400 per session, ages 8-16.",
    "verified": "2026-12-14"
  },
  "emerald-youth-soccer": {
    "status": "upcoming",
    "season": "Spring 2027",
    "opens": "2027-01-05",
    "closes": null,
    "url": "https://www.emeraldyouth.org/soccer",
    "source": "https://www.emeraldyouth.org/soccer",
    "note": "Spring 2027 Academy Soccer and Middle School Boys Soccer registration opens Jan 5, 2027; close date TBD.",
    "verified": "2026-12-14"
  },
  "farragut-youth-lacrosse": {
    "status": "open",
    "season": "Spring 2027",
    "opens": null,
    "closes": "2027-02-26",
    "url": "https://farragutyouthlacrosse.com/registration",
    "source": "https://farragutyouthlacrosse.com/",
    "note": "Open now. Middle school JV/Varsity registration closes Jan 8, 2027; skill-building closes Feb 26, 2027.",
    "verified": "2026-12-14"
  },
  "girlpower-flag-knoxville": {
    "status": "open",
    "season": "Spring 2027",
    "opens": null,
    "closes": "2027-02-28",
    "url": "https://girlpowerflag.com/girlpower-knoxville/",
    "source": "https://girlpowerflag.com/girlpower-knoxville/",
    "note": "Girls grades K–8. Season starts Mar 21, 2027. $199 per player.",
    "verified": "2026-12-14"
  },
  "grace-youth-sports-archery": {
    "status": "open",
    "season": "Winter 2027",
    "opens": "2026-11-16",
    "closes": "2026-12-20",
    "url": "https://teamsideline.com/GraceYouthSports",
    "source": "https://teamsideline.com/GraceYouthSports",
    "note": "Archery 2027 runs Mon Jan 11 – Feb 15, 2027. $100.",
    "verified": "2026-12-13"
  },
  "gsmit-tremont-youth-camps": {
    "status": "open",
    "season": "Summer 2027",
    "opens": null,
    "closes": null,
    "url": "https://gsmit.org/summer-youth/",
    "source": "https://gsmit.org/summer-youth/",
    "note": "2027 summer camp sessions (June 14 – July 26, 2027) are posted and taking registrations; some sessions are already full. Early-bird discount if you register by Dec 31, 2026.",
    "verified": "2026-12-14"
  },
  "farragut-baseball-inc": {
    "status": "upcoming",
    "season": "Spring 2027",
    "opens": "2027-01-04",
    "closes": null,
    "url": "https://www.farragutbaseballinc.org/",
    "source": "https://www.farragutbaseballinc.org/",
    "note": "League site says Spring 2027 registration opens Jan 4, 2027 at 9:00 am; close date not posted.",
    "verified": "2026-12-14"
  },
  "orya-baseball-softball": {
    "status": "upcoming",
    "season": "Spring 2027",
    "opens": "2027-01-01",
    "closes": "2027-02-25",
    "url": "https://www.orya.org/page/show/7261708-baseball",
    "source": "https://www.orya.org/page/show/7261708-baseball",
    "note": "Oak Ridge Youth Association baseball. Tentative dates: registration Jan 1 – Feb 25, 2027; evaluations Feb 27; first practices Mar 8.",
    "verified": "2026-12-14"
  },
  "ijams-camps": {
    "status": "open",
    "season": "Winter Break & Spring Break 2027 camps",
    "opens": null,
    "closes": null,
    "url": "https://www.ijams.org/camps",
    "source": "https://www.ijams.org/camps",
    "note": "Winter Break Camp Mon-Tue Dec 21-22, 2026, ages 6-12, $160 (9am-3pm); Ijams' online registration lists it among programs with open registration. Spring Break Camp 2027 registration is also open.",
    "verified": "2026-12-18"
  },
  "kaha-little-preds-learn-to-play": {
    "status": "open",
    "season": "Winter 2027",
    "opens": null,
    "closes": "2026-12-26",
    "url": "https://www.wildhockeytn.com/program/little-preds-ltp-hockey/19102",
    "source": "https://www.wildhockeytn.com/program/little-preds-ltp-hockey/19102",
    "note": "Winter session Sundays Jan 10 – Mar 7, 2027 at Cool Sports. $305 + processing fee.",
    "verified": "2026-12-14"
  },
  "kaha-youth-hockey": {
    "status": "open",
    "season": "Try Hockey For Free – Dec 19, 2026",
    "opens": null,
    "closes": null,
    "hideAfter": "2026-12-19",
    "url": "https://www.wildhockeytn.com/program/try-hockey-for-free/19101",
    "source": "https://www.wildhockeytn.com/program/try-hockey-for-free/19101",
    "note": "Free intro on-ice session Sat Dec 19, 2026, 4:20-5:35 PM at Cool Sports; gear provided; registration required.",
    "verified": "2026-12-14"
  },
  "knoxville-childrens-theatre": {
    "status": "open",
    "season": "Winter Term 2027",
    "opens": null,
    "closes": null,
    "url": "https://academy.knoxvillechildrenstheatre.com/winter-term/",
    "source": "https://academy.knoxvillechildrenstheatre.com/winter-term/",
    "note": "KCT Academy Winter Term 2027 registration is open (ages 4-7, 8-10, 11+); full classes are removed from the list.",
    "verified": "2026-12-14"
  },
  "maryville-little-league": {
    "status": "open",
    "season": "Spring 2027",
    "opens": "2026-12-01",
    "closes": "2027-01-29",
    "url": "https://www.maryvillelittleleague.com/Default.aspx?tabid=2767895",
    "source": "https://www.maryvillelittleleague.com/Default.aspx?tabid=2769363",
    "note": "Skill evaluations Feb 13 & 20; season Mar 23 – May 30, 2027.",
    "verified": "2026-12-14"
  },
  "morristown-little-league": {
    "status": "upcoming",
    "season": "Spring 2027",
    "opens": "2027-01-25",
    "closes": null,
    "url": "https://www.mymorristown.com/departments/parks_and_recreation/baseball_-_little_league.php",
    "source": "https://www.mymorristown.com/departments/parks_and_recreation/baseball_-_little_league.php",
    "note": "City says individual registration begins the last Monday in January (Jan 25, 2027); deadlines and tryouts TBD. Practices begin in March.",
    "verified": "2026-12-14"
  },
  "muse-knoxville-camps": {
    "status": "open",
    "season": "Winter Break & MLK Day camps",
    "opens": null,
    "closes": null,
    "hideAfter": "2027-01-18",
    "url": "https://themuseknoxville.org/camp-muse/",
    "source": "https://themuseknoxville.org/camp-muse/",
    "note": "MLK Day Camp Mon Jan 18 and Presidents' Day Camp Mon Feb 15, ages 4-8. The Winter Break Day Camp (Dec 21-23 & 28-30) shows as sold out on Muse's registration page.",
    "verified": "2026-12-14"
  },
  "sevier-4h-smoky-mountain-archers": {
    "status": "open",
    "season": "Spring 2027",
    "opens": null,
    "closes": "2027-01-22",
    "url": "https://sevier.tennessee.edu/sevier-county-4-h-enrichment-club/smoky-mountain-archers/",
    "source": "https://sevier.tennessee.edu/sevier-county-4-h-enrichment-club/smoky-mountain-archers/",
    "note": "Grades 4-12, $150. Parent meeting Jan 11; first practice Jan 25. Registration and payment due Jan 22, 2027.",
    "verified": "2026-12-14"
  },
  "sevierville-parks-rec-youth": {
    "status": "open",
    "season": "Winter 2027 basketball clinic",
    "opens": "2026-12-11",
    "closes": "2027-01-05",
    "url": "https://sevierville.recdesk.com/Community/Home",
    "source": "https://www.seviervilletn.org/CivicAlerts.aspx",
    "note": "Youth basketball clinic, ages 9-12, four Wednesday sessions Jan 6 – 27. $40; limited to 12 players, first come first served.",
    "verified": "2026-12-14"
  },
  "smoky-mountain-youth-baseball": {
    "status": "upcoming",
    "season": "Spring 2027",
    "opens": "2027-01-02",
    "closes": "2027-02-17",
    "url": "https://sevierville.recdesk.com/Community/Home",
    "source": "https://www.seviervilletn.org/CivicAlerts.aspx",
    "note": "Ages 3-12, $35/child. Evaluations Feb 20, 2027; first games Apr 5, 2027. Also in person at Sevierville or Pigeon Forge community centers.",
    "verified": "2026-12-14"
  },
  "soccer-shots-knoxville": {
    "status": "open",
    "season": "Winter 2027",
    "opens": null,
    "closes": null,
    "url": "https://www.soccershots.com/knoxville/",
    "source": "https://www.soccershots.com/knoxville/",
    "note": "Winter season and camp open for enrollment, ages 18 months to 8 years, at locations across the Knoxville area.",
    "verified": "2026-12-14"
  },
  "zoo-knoxville-camps": {
    "status": "open",
    "season": "Winter Break Day Camps 2026",
    "opens": null,
    "closes": "2026-12-20",
    "hideAfter": "2026-12-31",
    "url": "https://secure.zooknoxville.org/events?view=list&k=camp",
    "source": "https://www.zooknoxville.org/education/zoo-camp/",
    "note": "Single-day Winter Break Zoo Camps Mon-Thu Dec 28-31, 2026, ages 6-10, 9am-3pm; $75/day non-members, $71/day members. Registration closes Sun Dec 20 unless a day is already full.",
    "verified": "2026-12-18"
  },
  "ymca-swim-lessons-teams": {
    "status": "upcoming",
    "season": "January 2027 swim lessons",
    "opens": "2026-12-15",
    "closes": null,
    "url": "https://www.ymcaetn.org/programs/swim/lessons",
    "source": "https://www.ymcaetn.org/programs/swim/lessons",
    "note": "Monthly sessions: registration opens the 15th of the prior month for Y members, the 18th for non-members.",
    "verified": "2026-12-14"
  }
};
