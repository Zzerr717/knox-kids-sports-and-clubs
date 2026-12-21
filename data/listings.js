/**
 * Knoxville Kids Sports & Clubs – listings data
 * ------------------------------------------------------------
 * Add or edit programs here; no build step needed. See README.md.
 * Allowed values (must match exactly):
 *   ageGroups  : "3-5" | "6-8" | "9-12" | "13-15"
 *   activities : Soccer | Baseball/Softball | Basketball | Flag Football (shown as "Football / Flag Football") | Lacrosse | Hockey |
 *                Martial Arts | Swimming | Dance | Gymnastics | Scouts | Parks & Rec | Golf | Cheer | Outdoors | Other
 *   seasons    : Spring | Summer | Fall | Winter | Year-round
 *   areas      : West Knox | Farragut | North Knox | East Knox | City | Maryville | Alcoa |
 *                Oak Ridge | Powell | Clinton | Sevierville |
 *                Mascot | Strawberry Plains | Corryton | Blaine | Dandridge | Jefferson City |
 *                Morristown | Newport
 * Other fields: id (unique, kebab-case), name, ageDisplay, seasonDisplay, location,
 *   description, website (https URL), contact (phone/email/contact note),
 *   featured (true pins a listing to the top – reserved for future featured listings).
 * Details were verified from each program's official website in Dec 2026 and
 * change often – always confirm dates, ages and fees with the program.
 */
window.KNOX_LISTINGS = [
  {
    "id": "kys-baseball-softball",
    "name": "Knox Youth Sports – Baseball & Softball",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Ages 3–12 (Tee Ball to 12U)",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Spring & Fall",
    "areas": [
      "West Knox",
      "City"
    ],
    "location": "Lakeshore Park (5908 Lyons View Pike), Rocky Hill Park & Sequoyah Hills Park",
    "description": "Tee Ball, Coach Pitch, Pee Wee/Vance League, and Farm, Minors and Majors baseball plus girls softball, with one practice and 1–2 games a week.",
    "website": "https://www.knoxyouthsports.com/baseball-softball/",
    "contact": "info@knoxyouthsports.com",
    "featured": false
  },
  {
    "id": "kys-basketball",
    "name": "Knox Youth Sports – Basketball",
    "activities": [
      "Basketball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Pre-K to 12U (boys & girls)",
    "seasons": [
      "Winter"
    ],
    "seasonDisplay": "Winter",
    "areas": [
      "West Knox",
      "City"
    ],
    "location": "School and church gyms around West Knoxville / Bearden",
    "description": "Co-ed Pre-K 3-on-3 plus 6U, 8U, 10U and 12U boys and girls leagues with weekly practice, Saturday games, jerseys and a season-ending tournament.",
    "website": "https://www.knoxyouthsports.com/basketball/",
    "contact": "info@knoxyouthsports.com",
    "featured": false
  },
  {
    "id": "kys-flag-football",
    "name": "Knox Youth Sports – Flag Football",
    "activities": [
      "Flag Football"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Grades K–5 (boys & girls)",
    "seasons": [
      "Fall"
    ],
    "seasonDisplay": "Fall (games on Sunday afternoons)",
    "areas": [
      "West Knox",
      "City"
    ],
    "location": "John Tarleton Park (3201 Division St) & Rocky Hill Park (7663 Alki Ln)",
    "description": "Fundamentals-focused flag football in K–1st, 2nd–3rd and 4th–5th grade divisions. Sign up as a team or an individual.",
    "website": "https://www.knoxyouthsports.com/flag-football/",
    "contact": "info@knoxyouthsports.com",
    "featured": false
  },
  {
    "id": "kys-lacrosse",
    "name": "Knox Youth Sports – Lacrosse",
    "activities": [
      "Lacrosse"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Grades K–5 (boys & girls)",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Spring & Fall",
    "areas": [
      "West Knox",
      "City"
    ],
    "location": "Lakeshore Park (5908 Lyons View Pike); game sites vary",
    "description": "Instructional, beginner-friendly boys' and girls' lacrosse run by volunteer coaches. New players welcome.",
    "website": "https://www.knoxyouthsports.com/lacrosse/",
    "contact": "info@knoxyouthsports.com",
    "featured": false
  },
  {
    "id": "one-knox-monsters-pre-club",
    "name": "One Knox SC – Monsters & Pre-Club",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8"
    ],
    "ageDisplay": "Ages 2–8 (Monsters 2–8, Pre-Club 5–7)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Short sessions through the year (Monsters 7 wks, Pre-Club 9 wks)",
    "areas": [
      "City"
    ],
    "location": "Knoxville – see One Knox site for current training sites",
    "description": "Recreational intro-to-soccer for new players (Monsters) and a step-up Pre-Club with weekly training and Friday-night in-house games.",
    "website": "https://www.oneknoxsc.com/parents-start-here/",
    "contact": "(865) 562-3362 (Mon–Fri 9am–5pm ET); club registrar jessi@oneknoxsc.com",
    "featured": false
  },
  {
    "id": "one-knox-youth-club",
    "name": "One Knox SC – Youth Club",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "U8–U19 (Girls & Boys)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round club seasons",
    "areas": [
      "City"
    ],
    "location": "Knoxville – see One Knox site for training locations",
    "description": "Player-development soccer club from U8 in-house play up through MLS NEXT, Girls Academy, N1 and state leagues. Financial aid and scholarships are available.",
    "website": "https://www.oneknoxsc.com/one-knox-youth-club/",
    "contact": "(865) 562-3362; club registrar jessi@oneknoxsc.com",
    "featured": false
  },
  {
    "id": "fc-alliance",
    "name": "FC Alliance Soccer Club",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 2–19 (Rec 2–8; competitive U8–U19)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round (Rec, Academy, Goalkeeper training & summer camps)",
    "areas": [
      "North Knox",
      "West Knox"
    ],
    "location": "Alliance Park (2809 Ball Camp Byington Rd), Carl Cowan, Hickory Creek & Nicholas Ball parks",
    "description": "East Tennessee's oldest club (founded 2008) with recreational, academy, competitive and ECNL pathways plus goalkeeper training and camps.",
    "website": "https://fcallianceknox.org/programs/",
    "contact": "fcallianceinfo@gmail.com · 931-303-6243",
    "featured": false
  },
  {
    "id": "ayso-region-128",
    "name": "AYSO Region 128",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 3–18",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Fall & Spring (Spring 2027 registration open)",
    "areas": [
      "West Knox",
      "North Knox",
      "Farragut"
    ],
    "location": "Serves West Knox, Karns, Cedar Bluff & Hardin Valley",
    "description": "Volunteer-run community soccer where everyone plays, with discounts available and optional tournament-level teams.",
    "website": "https://www.ayso128.org/",
    "contact": "Commissioner Jon Miller · 865-235-3071 · jon.miller@ayso128.org",
    "featured": false
  },
  {
    "id": "east-knox-youth-sports",
    "name": "East Knox Youth Sports",
    "activities": [
      "Baseball/Softball",
      "Basketball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Baseball/Softball ages 3–15",
    "seasons": [
      "Winter",
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Winter basketball; Spring & Fall baseball/softball",
    "areas": [
      "East Knox",
      "Mascot",
      "Strawberry Plains"
    ],
    "location": "9315 Rutledge Pike, Mascot, TN 37806",
    "description": "Non-profit community association in east Knox County with Wee Ball through middle-school baseball and softball, plus winter basketball.",
    "website": "https://www.eastknoxyouthsports.com/",
    "contact": "eastknoxyouthsports@gmail.com · 865-382-3055",
    "featured": false
  },
  {
    "id": "knox-county-parks-partners",
    "name": "Knox County Parks & Recreation – Community Sports Partners",
    "activities": [
      "Parks & Rec",
      "Baseball/Softball",
      "Basketball",
      "Soccer",
      "Lacrosse"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth of all ages (varies by league)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Varies by league",
    "areas": [
      "West Knox",
      "Farragut",
      "North Knox",
      "East Knox",
      "Powell",
      "Mascot",
      "Strawberry Plains",
      "Corryton"
    ],
    "location": "County parks across Knox County (Ball Camp, Karns, Halls, Gibbs, Carter, Powell, Farragut & more)",
    "description": "Directory of the community associations that run county youth baseball, softball, basketball, soccer and more, with commissioner contacts for each.",
    "website": "https://www.knoxcounty.org/parks/team_partners.php",
    "contact": "Knox County Parks & Rec · 865-215-6600 · 2447 Sutherland Ave",
    "featured": false
  },
  {
    "id": "city-youth-basketball",
    "name": "City of Knoxville – Youth Basketball Leagues",
    "activities": [
      "Basketball",
      "Parks & Rec"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 5–14 (boys & girls)",
    "seasons": [
      "Winter"
    ],
    "seasonDisplay": "Winter (Nov–Feb, city tournament in Feb)",
    "areas": [
      "City"
    ],
    "location": "City rec centers and school gyms; city athletics office at 5930 Lyons View Pike",
    "description": "The City partners with neighborhood associations to run its winter youth basketball leagues. Register through the association; the page lists schedules and commissioners.",
    "website": "https://www.knoxvilletn.gov/858/Youth-Basketball",
    "contact": "City Athletics · 865-215-4311 (or 311) · Game cancellations: 865-215-4636",
    "featured": false
  },
  {
    "id": "farragut-parks-youth",
    "name": "Town of Farragut Parks & Recreation – Youth Programs",
    "activities": [
      "Parks & Rec",
      "Dance",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–16 (varies by class)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Classes and camps through the year",
    "areas": [
      "Farragut"
    ],
    "location": "Farragut Community Center, 239 Jamestowne Blvd, Suite 201",
    "description": "Youth ballet, baton, art, drama club, homeschool PE and school-break camps at the Farragut Community Center.",
    "website": "https://www.townoffarragut.org/791/Youth",
    "contact": "865-218-3376 · ParksandRecInfo@townoffarragut.org",
    "featured": false
  },
  {
    "id": "ymca-swim-lessons-teams",
    "name": "YMCA of East Tennessee – Swim Lessons & Swim Teams",
    "activities": [
      "Swimming"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "6 months to teen (lessons); teams ages 8–18",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round lessons; teams practice year-round",
    "areas": [
      "City",
      "West Knox"
    ],
    "location": "Multiple Knoxville-area branches (Davis, Tennova, Pilot Family Y and others)",
    "description": "Parent/child, preschool and youth lessons plus branch swim teams and clinics; the Davis Y team competes in the summer GKAISA league.",
    "website": "https://www.ymcaetn.org/programs/swim/lessons",
    "contact": "Davis Family Y swim team · (865) 777-9622; other branches via ymcaetn.org",
    "featured": false
  },
  {
    "id": "gkaisa",
    "name": "GKAISA – Greater Knoxville Area Interclub Swimming Association",
    "activities": [
      "Swimming"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth age divisions vary — see GKAISA rules",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "Summer league (City Meet in July)",
    "areas": [
      "City",
      "West Knox",
      "North Knox",
      "East Knox",
      "Farragut",
      "Maryville",
      "Alcoa",
      "Oak Ridge",
      "Powell",
      "Clinton"
    ],
    "location": "Neighborhood and club pools across the Knoxville area",
    "description": "The summer swim league that links local neighborhood and club teams. Find a member team to join through the league site.",
    "website": "https://gkaisa.swimtopia.com/",
    "contact": "Contact via the league site (gkaisa.swimtopia.com); join through a member team",
    "featured": false
  },
  {
    "id": "ymca-youth-sports",
    "name": "YMCA of East Tennessee – Youth Sports",
    "activities": [
      "Basketball",
      "Soccer",
      "Martial Arts",
      "Dance",
      "Gymnastics",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Ages 3–12 (varies by program)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Seasonal clinics, leagues & camps by branch",
    "areas": [
      "City",
      "West Knox"
    ],
    "location": "Cansler, Pilot, Tennova and Davis Family Y branches",
    "description": "Basketball leagues and clinics, soccer, gymnastics & dance, martial arts and homeschool PE.",
    "website": "https://www.ymcaetn.org/programs/sports/youth",
    "contact": "Register through the Y; contact your branch via ymcaetn.org",
    "featured": false
  },
  {
    "id": "martial-arts-america-knoxville",
    "name": "Martial Arts America – Knoxville",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–14",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round classes",
    "areas": [
      "West Knox"
    ],
    "location": "10420 Kingston Pike, Knoxville, TN 37922",
    "description": "Taekwondo and karate with Pre K (4–6), Grade School (6–10) and Middle School (11–14) classes focused on confidence and life skills.",
    "website": "https://maatkd.com/programs/children-martial-arts",
    "contact": "865-765-2500",
    "featured": false
  },
  {
    "id": "lepri-bjj-kids",
    "name": "Lucas Lepri Brazilian Jiu-Jitsu – Kids Program",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Kids classes grouped by age and skill",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round classes",
    "areas": [
      "City",
      "West Knox"
    ],
    "location": "3325 Sutherland Ave, Knoxville, TN 37919",
    "description": "Structured kids' Brazilian jiu-jitsu with Team Alliance curriculum, a Bullyproof program and BJJ Play for younger children.",
    "website": "https://lepribjjknoxville.com/classes/Kids-Martial-Arts",
    "contact": "865-963-2207",
    "featured": false
  },
  {
    "id": "dancers-studio",
    "name": "Dancers Studio",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 3 to adult",
    "seasons": [
      "Fall",
      "Spring"
    ],
    "seasonDisplay": "Fall & Spring terms (Spring 2027 classes begin Jan 11)",
    "areas": [
      "City",
      "West Knox"
    ],
    "location": "4216 Sutherland Ave, Knoxville, TN 37919",
    "description": "Knoxville's studio since 1957 offering ballet, modern, jazz, tap, pointe and creative movement for preschoolers on up.",
    "website": "https://www.dancersstudioknox.com/",
    "contact": "(865) 584-9636 · admin@dancersstudioknox.com",
    "featured": false
  },
  {
    "id": "knox-dance-worx",
    "name": "Knox Dance Worx",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Preschool through middle school beginners (and up)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "See studio for current class schedule",
    "areas": [
      "West Knox"
    ],
    "location": "11156 Outlet Drive, Knoxville, TN 37932",
    "description": "Family-run studio with beginner classes for preschool, elementary and middle school in ballet, jazz, tap, lyrical/contemporary and leaps & turns.",
    "website": "https://knoxdanceworx.com/",
    "contact": "865-694-2002 · shelley.martin@knoxdanceworx.com",
    "featured": false
  },
  {
    "id": "gsmc-scouting-america",
    "name": "Great Smoky Mountain Council – Scouting America",
    "activities": [
      "Scouts",
      "Outdoors"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth programs, Cub Scouts through Scouts BSA — see site for age rules",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round; summer camp",
    "areas": [
      "City",
      "West Knox",
      "North Knox",
      "East Knox",
      "Farragut",
      "Maryville",
      "Alcoa",
      "Oak Ridge",
      "Powell",
      "Clinton",
      "Sevierville",
      "Mascot",
      "Strawberry Plains",
      "Corryton",
      "Blaine",
      "Dandridge",
      "Jefferson City",
      "Morristown",
      "Newport"
    ],
    "location": "Council office: 1333 Old Weisgarber Rd, Knoxville 37909; packs and troops across East Tennessee",
    "description": "Local packs, troops, crews and ships for outdoor adventure, leadership and service, plus council summer camp.",
    "website": "https://easttnscouts.org/",
    "contact": "865-588-6514 (Mon–Fri 8:30am–5pm)",
    "featured": false
  },
  {
    "id": "girl-scouts-southern-appalachians",
    "name": "Girl Scouts of the Southern Appalachians",
    "activities": [
      "Scouts",
      "Outdoors"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Girls, grades K–12",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round troops, events & camp",
    "areas": [
      "City",
      "West Knox",
      "North Knox",
      "East Knox",
      "Farragut",
      "Maryville",
      "Alcoa",
      "Oak Ridge",
      "Powell",
      "Clinton",
      "Sevierville",
      "Mascot",
      "Strawberry Plains",
      "Corryton"
    ],
    "location": "Troops and events across Knoxville and East Tennessee",
    "description": "Girl Scout troops, badge workshops, camp getaways and events; find a troop and join through the council site.",
    "website": "https://www.girlscoutcsa.org/",
    "contact": "Use 'Become a Girl Scout' / event pages at girlscoutcsa.org",
    "featured": false
  },
  {
    "id": "knoxville-childrens-theatre",
    "name": "Knoxville Children's Theatre – KCT Academy",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Age ranges vary by class",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Spring, Fall, Winter terms & summer camps",
    "areas": [
      "City"
    ],
    "location": "747 World's Fair Park Drive, Knoxville, TN 37902",
    "description": "Creative dramatics classes and camps that end in a family showcase.",
    "website": "https://knoxvillechildrenstheatre.com/classes/",
    "contact": "865-208-3677 · info@knoxvillechildrenstheatre.com",
    "featured": false
  },
  {
    "id": "ijams-camps",
    "name": "Ijams Nature Center – Camps",
    "activities": [
      "Outdoors",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Ages 6–12 (plus preschool camp)",
    "seasons": [
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Summer & school-break camps",
    "areas": [
      "City"
    ],
    "location": "2915 Island Home Ave, Knoxville, TN 37920",
    "description": "Outdoor nature camps with hikes, creek exploration, canoeing and more, including a winter break camp on Dec 21–22, 2026.",
    "website": "https://www.ijams.org/camps",
    "contact": "865-577-4717",
    "featured": false
  },
  {
    "id": "smoky-mountain-shine-lacrosse",
    "name": "Smoky Mountain Shine Lacrosse",
    "activities": [
      "Lacrosse"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Girls, youth through high school",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Clinics & travel teams — see site for current offerings",
    "areas": [
      "City",
      "West Knox"
    ],
    "location": "Knoxville area",
    "description": "Girls' travel lacrosse and training for all skill levels, coached by collegiate coaches and players.",
    "website": "https://www.smokymountainshinelacrosse.com/",
    "contact": "coachshaver@smokymountainshinelacrosse.com · 810-893-2269",
    "featured": false
  },
  {
    "id": "kaha-youth-hockey",
    "name": "Knoxville Amateur Hockey Association (KAHA) – Youth Hockey",
    "activities": [
      "Hockey"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–18 (Learn to Play to Midget U18)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round (rec leagues, spring & summer leagues, travel)",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "Cool Sports – Home of the Icearium, 110 S Watt Rd, Knoxville 37934",
    "description": "The official youth hockey association for Cool Sports, serving East Tennessee since 1962. Recreational and competitive youth hockey from Learn to Play through Midget U18 travel, plus Stick & Puck sessions.",
    "website": "https://www.wildhockeytn.com/",
    "contact": "President kahapresident@gmail.com · Registrar kaharegistrar@gmail.com",
    "featured": false
  },
  {
    "id": "kaha-little-preds-learn-to-play",
    "name": "Little Preds Learn to Play Hockey (KAHA, Cool Sports & Nashville Predators)",
    "activities": [
      "Hockey"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Ages 4–9, new to hockey",
    "seasons": [
      "Winter"
    ],
    "seasonDisplay": "Winter (8-week session; check current dates)",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "Cool Sports, 110 S Watt Rd, Knoxville 37934",
    "description": "Beginner-friendly 8-week program with on-ice instruction. No experience needed – a full equipment package, including a stick, is included to keep.",
    "website": "https://www.wildhockeytn.com/program/little-preds-ltp-hockey/19102",
    "contact": "Hockey Director Tim Sinasac · timsinasac@gmail.com",
    "featured": false
  },
  {
    "id": "kaha-spring-hockey-league",
    "name": "KAHA Spring Hockey League",
    "activities": [
      "Hockey"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "8U Mite, 10U Squirt, 12U Peewee & 14U+ Bantam/High School divisions",
    "seasons": [
      "Spring"
    ],
    "seasonDisplay": "Spring (8 weeks, late March to mid-May in the latest posting)",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "Cool Sports, 110 S Watt Rd, Knoxville 37934",
    "description": "Eight-week weeknight league for all skill levels: skill instruction at the start of each ice session followed by scrimmage play.",
    "website": "https://www.wildhockeytn.com/program/spring-league/18697",
    "contact": "Hockey Director Tim Sinasac · timsinasac@gmail.com",
    "featured": false
  },
  {
    "id": "cool-sports-hockey-learn-to-play",
    "name": "Cool Sports – Hockey & Learn to Play 2.0",
    "activities": [
      "Hockey"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–14 (Learn to Play 2.0); youth leagues through age 18",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "Cool Sports – Home of the Icearium, 110 S Watt Rd, Knoxville 37934",
    "description": "Hockey pathways for beginners to advanced players at Knoxville's NHL-sized indoor rink, including Learn to Play 2.0 for kids who can skate on their own and clinics. Youth rec leagues are run through KAHA.",
    "website": "https://coolsportstn.com/learn-to-play/",
    "contact": "(865) 218-4500",
    "featured": false
  },
  {
    "id": "cool-sports-learn-to-skate",
    "name": "Cool Sports – Learn to Skate (U.S. Figure Skating)",
    "activities": [
      "Hockey",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Kids through teens; classes grouped by age and ability",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Multiple 8-week sessions each year",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "Cool Sports – Home of the Icearium, 110 S Watt Rd, Knoxville 37934",
    "description": "U.S. Figure Skating Learn to Skate program, the starting point for both the figure skating and hockey pathways. Includes Family Skate Sundays and an end-of-session evaluation.",
    "website": "https://coolsportstn.com/learn-to-skate/",
    "contact": "(865) 218-4500",
    "featured": false
  },
  {
    "id": "apex-hockey-knoxville",
    "name": "Apex Hockey – Knoxville Spring Hockey Skills Clinics",
    "activities": [
      "Hockey"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 8–17 (Power Skating & Edge Work Clinic) and ages 10+ (High Performance Power Skating & Skills Clinic)",
    "seasons": [
      "Spring"
    ],
    "seasonDisplay": "Spring (Spring Weekend Hockey Skills Clinic starting Apr 17, 2027)",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "Cool Sports – Home of the Icearium, 110 S Watt Rd, Knoxville 37934",
    "description": "Weekend ice hockey skills clinics from Apex Hockey for intermediate to advanced youth players, focused on power skating, stride mechanics, edge control, puck handling and agility. Spring 2027 options at Cool Sports are the Power Skating & Edge Work Clinic (ages 8–17) and the High Performance Power Skating & Skills Clinic (ages 10+).",
    "website": "https://apexhockey.com/usa/knoxville/",
    "contact": "1-833-966-APEX (2739) toll-free · USA 310-362-5894",
    "featured": false
  },
  {
    "id": "knoxville-figure-skating-club",
    "name": "Knoxville Figure Skating Club",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth skaters (see membership page)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "Cool Sports, 110 S Watt Rd, Knoxville 37934",
    "description": "The only USFS-affiliated figure skating club in East Tennessee. Hosts competitions, exhibitions, shows and testing at its home rink.",
    "website": "https://knoxvillefigureskatingclub.org/",
    "contact": "Via the club website · rink (865) 218-4500",
    "featured": false
  },
  {
    "id": "camp-cool-kids",
    "name": "Camp Cool Kids at Cool Sports",
    "activities": [
      "Hockey",
      "Soccer",
      "Lacrosse",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "School-age kids (confirm ages on the camp page)",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "Summer",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "Cool Sports, 110 S Watt Rd, Knoxville 37934",
    "description": "Multi-sport summer day camp with soccer, lacrosse, Learn to Skate, stick & puck and public skate sessions. Confirm this summer's dates and ages with Cool Sports.",
    "website": "https://coolsportstn.com/camp-cool-kids/",
    "contact": "(865) 218-4500",
    "featured": false
  },
  {
    "id": "ayso-region-124",
    "name": "AYSO Region 124",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–14",
    "seasons": [
      "Spring",
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Spring & Fall (plus winter indoor)",
    "areas": [
      "City",
      "North Knox",
      "Powell"
    ],
    "location": "Powell Middle School & Northwest Middle School fields, Knoxville",
    "description": "Knoxville's oldest AYSO program (chartered 1978), serving the City of Knoxville and Powell communities. Everyone-plays recreational soccer plus competitive Alliance teams.",
    "website": "https://www.ayso124.com/",
    "contact": "aysoregion124@gmail.com",
    "featured": false
  },
  {
    "id": "ayso-region-279",
    "name": "AYSO Region 279",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth recreational soccer; competitive ALLIANCE team by tryout (confirm ages on site)",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Spring & Fall",
    "areas": [
      "West Knox",
      "City"
    ],
    "location": "Lakeshore Park, 5930 Lyons View Pike, Knoxville 37919",
    "description": "Volunteer-run AYSO region serving Bearden, West Hills, Fort Sanders and areas west of downtown, with an ALLIANCE competitive pathway for older, tryout-based players.",
    "website": "https://www.ayso279.org/",
    "contact": "ayso279@gmail.com · Commissioner Salem Sakalla",
    "featured": false
  },
  {
    "id": "ayso-region-337",
    "name": "AYSO Region 337 – Sterchi Soccer",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–18",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Three seasons a year (check site for dates)",
    "areas": [
      "North Knox",
      "Corryton"
    ],
    "location": "Sterchi Hills Soccer Complex, 2065 Rifle Range Rd, Knoxville",
    "description": "Serves Halls, Gibbs, Fountain City, Blaine, Corryton, Luttrell and Union County kids since 1982. Fields are at the Knox County Sterchi Hills Soccer Complex next to Tommy Schumpert Park.",
    "website": "https://www.ayso337.org/",
    "contact": "aysosoccer337@gmail.com · 865-556-5705 (Kellie Gilliam)",
    "featured": false
  },
  {
    "id": "ayso-region-1390",
    "name": "AYSO Region 1390",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth recreational soccer (confirm ages on site)",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Spring & Fall",
    "areas": [
      "East Knox",
      "City",
      "Strawberry Plains"
    ],
    "location": "Strawberry Plains Pike field (5428 Strawberry Plains Pike), Forks of the River Park & Gary Underwood Field",
    "description": "AYSO soccer for the East and South Knoxville areas with open registration, balanced teams and everyone-plays rules.",
    "website": "https://www.ayso1390.org/",
    "contact": "ayso1390.soccer@gmail.com · 865-332-9829 (Chloe Keener)",
    "featured": false
  },
  {
    "id": "knox-crush-soccer-academy",
    "name": "Knoxville Football Club – Knox Crush Soccer Academy",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8"
    ],
    "ageDisplay": "Ages 3–8 (Crushers & Futures)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round (indoor in winter, outdoor spring & fall)",
    "areas": [
      "City"
    ],
    "location": "Knoxville-area fields and indoor winter sessions (see club site)",
    "description": "Introductory academy that teaches the basics of soccer, sportsmanship and teamwork in a relaxed setting, preparing players for more competitive teams.",
    "website": "https://knoxvillefootballclub.ottosport.ai/academy-3-8-years/knox-crush-soccer-academy-ages-3-8-years",
    "contact": "phuffaker@knoxvillefc.org · 865-408-7308 · info@kfccrush.com",
    "featured": false
  },
  {
    "id": "knoxville-soccer-club",
    "name": "Knoxville Soccer Club (Knoxville Soccer Academy)",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth club teams (confirm ages with the club)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "West Knox"
    ],
    "location": "Johnny Long Training Academy, Knoxville",
    "description": "Youth club soccer listed as a Knox County Parks & Recreation community soccer partner. Confirm teams, ages and tryouts with the club.",
    "website": "https://www.knoxcounty.org/parks/team_partners.php",
    "contact": "soccer@knoxvillesocceracademy.com · Derek Broadley",
    "featured": false
  },
  {
    "id": "emerald-youth-soccer",
    "name": "Emerald Youth – Emerald Force Soccer Club",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "PreK–5th grade academy; competitive club teams for older youth",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "City"
    ],
    "location": "Inner-city Knoxville neighborhoods (Emerald Youth, 1014 Heiskell Ave)",
    "description": "Academy (recreational) soccer for PreK–5th graders, pick-up soccer, school-sponsored teams and competitive club teams. Priority goes to youth in Five Points, Burlington, Mechanicsville, Lonsdale, Whittle Springs, Oakwood-Lincoln Park, Vestal and Woodlawn.",
    "website": "https://www.emeraldyouth.org/soccer",
    "contact": "etoler@emeraldyouth.org · (865) 637-3227",
    "featured": false
  },
  {
    "id": "soccer-shots-knoxville",
    "name": "Soccer Shots Knoxville",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8"
    ],
    "ageDisplay": "Ages 18 months–8 years",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round (weekly sessions & leagues)",
    "areas": [
      "West Knox",
      "Farragut",
      "North Knox",
      "Powell",
      "Oak Ridge"
    ],
    "location": "Sites near Bearden, Farragut, Fountain City, Hardin Valley, Powell, Oak Ridge & Maryville",
    "description": "Character-building soccer classes for toddlers, preschoolers and early elementary kids, with a winter league for ages 4½–8.",
    "website": "https://www.soccershots.com/knoxville/",
    "contact": "Knoxvilleadmin@soccershots.com · 865-310-4159",
    "featured": false
  },
  {
    "id": "upward-sports-knoxville",
    "name": "Upward Sports – Church-Hosted Leagues (Knoxville area)",
    "activities": [
      "Basketball",
      "Soccer",
      "Flag Football",
      "Cheer",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Varies by church league",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Basketball, cheer, soccer, flag football, volleyball & more through the year",
    "areas": [
      "West Knox",
      "Farragut",
      "North Knox",
      "East Knox",
      "City",
      "Mascot",
      "Strawberry Plains"
    ],
    "location": "Local churches – search by zip code",
    "description": "Upward leagues are hosted by local churches and open to the public. Use the finder to see basketball, cheerleading, flag football, soccer, volleyball, baseball and softball near you.",
    "website": "https://play.upward.org/",
    "contact": "Use the finder to contact the hosting church",
    "featured": false
  },
  {
    "id": "farragut-baseball-inc",
    "name": "Farragut Baseball, Inc.",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 3–18",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Spring & Fall (Spring 2027 registration opens Jan 4)",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "Farragut Baseball Ballpark, off S Northshore Dr across from The Cove",
    "description": "Non-profit recreational youth baseball since the mid-1990s serving about 1,300 boys and girls each year.",
    "website": "https://www.farragutbaseballinc.org/",
    "contact": "farragutbaseball@gmail.com",
    "featured": false
  },
  {
    "id": "cbfo-sports",
    "name": "CBFO – Cedar Bluff Farragut Optimist Youth Sports",
    "activities": [
      "Basketball",
      "Baseball/Softball",
      "Flag Football",
      "Cheer",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–19",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "Football (fall), basketball (winter), softball & volleyball (see site)",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "West Knoxville / Farragut",
    "description": "Non-profit youth sports serving 1,500+ kids each year: boys' football, girls fast-pitch softball, girls volleyball, and boys & girls basketball, plus a scholarship program.",
    "website": "https://cbfoclub.org/home/",
    "contact": "Basketball: cbfo.basketball@gmail.com · 865-773-2446 · Softball: 865-300-7353 (Tim Seaton)",
    "featured": false
  },
  {
    "id": "farragut-youth-football",
    "name": "Farragut Youth Football",
    "activities": [
      "Flag Football",
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Elementary through 8th grade (MAC middle school teams)",
    "seasons": [
      "Fall"
    ],
    "seasonDisplay": "Fall",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "Farragut / West Knoxville",
    "description": "Tackle football run under the CBFO umbrella, including MAC league 7th and 8th grade teams, with a positive-coaching approach.",
    "website": "https://www.farragutyouthfootball.com/",
    "contact": "Via the website",
    "featured": false
  },
  {
    "id": "powell-levi-recreation",
    "name": "Powell Levi Recreation (Powell Youth Baseball & Softball)",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth baseball & softball (see site for divisions)",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "Spring, summer softball & fall",
    "areas": [
      "North Knox",
      "Powell"
    ],
    "location": "Powell Levi Ballpark, Powell",
    "description": "Community baseball and softball for Powell-area kids with online registration each season.",
    "website": "https://www.powelllevi.org/",
    "contact": "powellsports@comcast.net · 865-414-8464 (Joey Brewer)",
    "featured": false
  },
  {
    "id": "halls-youth-baseball",
    "name": "Halls Youth Baseball",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Multiple age divisions (up to 14U)",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Spring & Fall",
    "areas": [
      "North Knox"
    ],
    "location": "Halls Community Park, 6900 Recreation Ln, Knoxville 37918",
    "description": "Community baseball with schedules, standings and tournaments for all age groups at Halls Community Park and nearby fields.",
    "website": "https://www.hometeamsonline.com/teams/?u=HALLSYOUTHBASEBALL1&s=baseball",
    "contact": "Commissioner Danny Wallace · 865-207-6373",
    "featured": false
  },
  {
    "id": "halls-community-park",
    "name": "Halls Community Park Youth Sports",
    "activities": [
      "Baseball/Softball",
      "Basketball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth (see park site for divisions)",
    "seasons": [
      "Spring",
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Baseball spring & fall; basketball winter",
    "areas": [
      "North Knox"
    ],
    "location": "Halls Community Park, 6900 Recreation Ln, Knoxville 37918",
    "description": "Home of Halls community youth baseball and basketball leagues, a Knox County Parks & Recreation community partner.",
    "website": "https://leagues.bluesombrero.com/Default.aspx?tabid=1751424",
    "contact": "hallscommunitypark@gmail.com · 865-621-1132",
    "featured": false
  },
  {
    "id": "gibbs-youth-sports",
    "name": "Gibbs Youth Sports",
    "activities": [
      "Basketball",
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Basketball: Kindergarten–8th grade",
    "seasons": [
      "Winter",
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Basketball early Dec–mid Feb (draft in fall); baseball in season",
    "areas": [
      "North Knox",
      "Corryton",
      "Blaine"
    ],
    "location": "Gibbs Youth Sports, 7827 Tazewell Pike, Corryton 37721",
    "description": "Community association with a draft-based basketball league that keeps teams balanced and lets every child play. Baseball is listed as a Gibbs Knox County partner program.",
    "website": "https://tshq.bluesombrero.com/Default.aspx?tabid=1718470",
    "contact": "gibbsyouthsports@gmail.com · 865-556-9329 (Shannon Marsh)",
    "featured": false
  },
  {
    "id": "karns-youth-sports",
    "name": "Karns Youth Sports",
    "activities": [
      "Basketball",
      "Flag Football",
      "Cheer",
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Elementary-age basketball, football & cheer (confirm divisions)",
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Fall football & cheer; winter basketball",
    "areas": [
      "West Knox"
    ],
    "location": "Karns community, Knoxville",
    "description": "Community youth sports association that runs basketball, football and cheer registration each season. Basketball commissioner listed by Knox County Parks & Rec.",
    "website": "https://www.facebook.com/karnssports",
    "contact": "Basketball commissioner Scott Ritter · 865-603-9262",
    "featured": false
  },
  {
    "id": "carter-youth-sports",
    "name": "Carter Youth Sports",
    "activities": [
      "Baseball/Softball",
      "Basketball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth baseball, softball & basketball",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "seasonDisplay": "Spring league; winter basketball",
    "areas": [
      "East Knox",
      "Strawberry Plains"
    ],
    "location": "Carter Sports Park, East Knox County",
    "description": "Rebuilding community baseball and softball through a partnership between Sandlot Sports Authority and Knox County Parks & Recreation, plus Carter Youth Basketball.",
    "website": "https://www.carteryouthsports.org/",
    "contact": "sportsauthority2025@gmail.com · Basketball: carteryouthbasketball@gmail.com · 865-257-1535",
    "featured": false
  },
  {
    "id": "hardin-valley-youth-sports",
    "name": "Hardin Valley Youth Sports",
    "activities": [
      "Flag Football",
      "Basketball",
      "Cheer",
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Elementary ages (football/flag); cheer; basketball",
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Football & cheer (fall); basketball (winter)",
    "areas": [
      "West Knox"
    ],
    "location": "Hardin Valley, Knoxville",
    "description": "Tackle or flag football for elementary ages, cheerleading and basketball for the Hardin Valley community.",
    "website": "https://hvys.carrd.co/",
    "contact": "Commissioner Keith Galloway · 423-653-8310",
    "featured": false
  },
  {
    "id": "bearden-mac-football-cheer",
    "name": "Bearden MAC Football & Cheer",
    "activities": [
      "Flag Football",
      "Cheer",
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 6–8 zoned to Bearden High School",
    "seasons": [
      "Fall"
    ],
    "seasonDisplay": "Fall",
    "areas": [
      "West Knox"
    ],
    "location": "Bearden area, Knoxville",
    "description": "Middle school football and cheer club helping kids transition to high school-level play.",
    "website": "https://leagues.bluesombrero.com/beardenmac",
    "contact": "info@BeardenMAC.com",
    "featured": false
  },
  {
    "id": "ball-camp-baseball-softball",
    "name": "Ball Camp Baseball & Softball",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth baseball & softball",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Spring & Fall",
    "areas": [
      "West Knox"
    ],
    "location": "Ball Camp community, Knox County",
    "description": "Community recreational baseball and softball listed by Knox County Parks & Recreation. Contact the commissioner for registration.",
    "website": "https://www.knoxcounty.org/parks/youth_softball&baseball.php",
    "contact": "Commissioner Jay Brock · 865-850-3098",
    "featured": false
  },
  {
    "id": "south-doyle-youth-basketball",
    "name": "South Doyle Youth Basketball",
    "activities": [
      "Basketball"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Youth basketball (confirm divisions)",
    "seasons": [
      "Winter"
    ],
    "seasonDisplay": "Winter",
    "areas": [
      "City"
    ],
    "location": "South Knoxville / South-Doyle area",
    "description": "Community youth basketball listed as a Knox County Parks & Rec partner.",
    "website": "https://www.knoxcounty.org/parks/team_partners.php",
    "contact": "Commissioner David Scott · 865-384-0039",
    "featured": false
  },
  {
    "id": "girlpower-flag-knoxville",
    "name": "GirlPower Flag Football – Knoxville",
    "activities": [
      "Flag Football"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Girls, grades K–8",
    "seasons": [
      "Spring"
    ],
    "seasonDisplay": "Spring (2027 season starts Mar 21; register by Feb 28)",
    "areas": [
      "West Knox"
    ],
    "location": "Webb School of Knoxville area, 9800 Webb School Dr, Knoxville 37923",
    "description": "NFL FLAG-style girls-only flag football with divisions for K–1, 2–3, 4–5 and middle school.",
    "website": "https://girlpowerflag.com/girlpower-knoxville/",
    "contact": "von@girlpowerflag.com · 423-505-6996",
    "featured": false
  },
  {
    "id": "farragut-youth-lacrosse",
    "name": "Farragut Youth Lacrosse",
    "activities": [
      "Lacrosse"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth boys & girls (see site for divisions)",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Fall & Spring",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "Farragut / West Knoxville",
    "description": "Non-profit youth lacrosse established in 2010 with fall and spring programs, summer clinics and an annual jamboree.",
    "website": "https://farragutyouthlacrosse.com/about",
    "contact": "farragutyouthlacrosse@gmail.com",
    "featured": false
  },
  {
    "id": "knoxville-youth-rugby",
    "name": "Knoxville Youth Rugby (Smoky Mountain Athletic Club)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Elementary, middle & high school boys and girls (Rookie Rugby for beginners)",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Check site for current seasons",
    "areas": [
      "City"
    ],
    "location": "Knoxville area",
    "description": "Safe-tackling, footwork and teamwork development program registered with USA Rugby and the Tennessee Rugby Association.",
    "website": "https://smacrugby.com/about/",
    "contact": "youthrugbyknoxville@gmail.com · smacyouthrugby@gmail.com (Rookie Rugby)",
    "featured": false
  },
  {
    "id": "city-youth-baseball-softball",
    "name": "City of Knoxville – Youth Baseball & Softball",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth leagues (see city page)",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "See city page",
    "areas": [
      "City"
    ],
    "location": "City of Knoxville ballfields",
    "description": "City Parks & Recreation youth baseball and softball information and registration.",
    "website": "https://www.knoxvilletn.gov/government/city_departments_offices/parks_and_recreation/sports/baseball/youth_baseball___softball",
    "contact": "City Athletics · 865-215-4311 (or 311)",
    "featured": false
  },
  {
    "id": "knoxville-youth-athletics",
    "name": "Knoxville Youth Athletics (KYA)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 5–18",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round (outdoor & indoor track, cross country, running)",
    "areas": [
      "West Knox",
      "Farragut",
      "North Knox",
      "East Knox",
      "City"
    ],
    "location": "Meets and programs across the Knoxville area",
    "description": "Track & field, cross country and running programs serving over 10,000 kids with 43 events and 9 instructional programs, at low cost.",
    "website": "https://knoxvilleyouthathletics.org/about-us/",
    "contact": "knoxvilleyouthathletics1@gmail.com · 865-385-6237",
    "featured": false
  },
  {
    "id": "first-tee-greater-knoxville",
    "name": "First Tee – Greater Knoxville",
    "activities": [
      "Golf"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth (see schedule for levels)",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "Seasonal sessions (see schedule)",
    "areas": [
      "City"
    ],
    "location": "Knoxville-area golf courses (see Knoxville Locations page)",
    "description": "Youth golf and life-skills program teaching goal-setting, conflict resolution and core values through golf.",
    "website": "https://firstteetennessee.org/knoxville/",
    "contact": "mwhite@tngolf.org · 865.673.8584 (Micah White)",
    "featured": false
  },
  {
    "id": "play-tennis-knoxville-junior",
    "name": "Play Tennis Knoxville – Junior Lessons (City of Knoxville)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Ages 2–10+ (Little Hot Shots, Tots, Red Aces, Orange Crushers)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round classes & summer camps",
    "areas": [
      "City",
      "West Knox"
    ],
    "location": "Tyson Family Tennis Center (Tyson Park) & West Hills Tennis Center (West Hills Park)",
    "description": "Progressive junior tennis classes using scaled courts, low-compression balls and smaller racquets, plus junior summer camps.",
    "website": "https://www.playtennisknoxville.org/junior-lessons.html",
    "contact": "865-522-3303 · 865-357-0720",
    "featured": false
  },
  {
    "id": "k2-volleyball",
    "name": "K2 Volleyball",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth club teams (10U–13U and up; see tryout info)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Club season (tryouts in fall)",
    "areas": [
      "West Knox"
    ],
    "location": "Louisville, TN (Knoxville area)",
    "description": "Club volleyball founded in 2009 with a large indoor and beach court facility, plus youth tryouts and boys' programs.",
    "website": "https://www.k2volleyball.com/site/?slug=about-us",
    "contact": "K2volleyball@gmail.com · (865) 982-8870",
    "featured": false
  },
  {
    "id": "club-unite-volleyball",
    "name": "Club Unite Volleyball",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Girls club teams (see tryout info)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Club season (tryouts annually)",
    "areas": [
      "City"
    ],
    "location": "Knoxville location (also Morristown)",
    "description": "Girls club volleyball with 39 travel teams in 2026, skill development and a team-culture approach.",
    "website": "https://www.clubunitevolleyball.com/about/about-us/117274",
    "contact": "info@clubunitevolleyball.com",
    "featured": false
  },
  {
    "id": "premier-athletics-knox-west",
    "name": "Premier Athletics – Gymnastics & All-Star Cheer",
    "activities": [
      "Cheer",
      "Gymnastics",
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Gymnastics classes ages 6+; all-star cheer teams",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "West Knox"
    ],
    "location": "11250 Gilbert Dr, Knoxville 37932",
    "description": "Gymnastics classes and teams, all-star cheer and tumbling for boys and girls, with free trial evaluation classes.",
    "website": "https://www.premierathleticsknoxwest.com/gymnastics",
    "contact": "info@premierathletics.com · 865-671-6333",
    "featured": false
  },
  {
    "id": "gymtek-academy",
    "name": "GymTek Academy",
    "activities": [
      "Gymnastics",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Preschool through youth (see classes)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "City"
    ],
    "location": "5331 Western Ave, Knoxville 37921",
    "description": "Gymnastics and tumbling training plus ninja classes in a positive, confidence-building environment.",
    "website": "https://gymtekacademy.com/",
    "contact": "865-375-0559 · hospitality@gymtekacademy.com",
    "featured": false
  },
  {
    "id": "heidis-gymnastics",
    "name": "Heidi's Gymnastics",
    "activities": [
      "Gymnastics",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "18 months–12 years",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "159 West End, Farragut 37934",
    "description": "Gymnastics classes by age from toddler parent-and-child through elementary, serving the Knoxville area since 1999.",
    "website": "https://heidisgymnastics.com/classes.html",
    "contact": "(865) 671-4116",
    "featured": false
  },
  {
    "id": "tatarus-gymnastics",
    "name": "Tataru's Gymnastics & Tumbling",
    "activities": [
      "Gymnastics",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Preschool through elite",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "City"
    ],
    "location": "Knoxville (see website for address)",
    "description": "Gymnastics and tumbling classes from preschool through elite level, open gyms and parents' night out events.",
    "website": "https://tatarusgym.com/",
    "contact": "tatarusgym@gmail.com · 865-675-5988",
    "featured": false
  },
  {
    "id": "knoxville-twisters-cheer",
    "name": "Knoxville Twisters Cheer & Tumbling",
    "activities": [
      "Cheer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–18 (all-star cheer)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "North Knox"
    ],
    "location": "3720 Neal Dr, Knoxville 37918",
    "description": "All-star competitive cheerleading from novice minis to senior level plus tumbling classes.",
    "website": "https://www.knoxvilletwisters.com/cheerleading",
    "contact": "knoxvilletwisters@outlook.com · 865-377-3783",
    "featured": false
  },
  {
    "id": "diamonds-all-stars",
    "name": "Diamonds All Stars Cheer",
    "activities": [
      "Cheer"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth all-star cheer (see site for levels)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "West Knox"
    ],
    "location": "631 American Glass Way, Knoxville 37932",
    "description": "USASF all-star cheerleading program in Knoxville.",
    "website": "https://diamondsallstars.com/about/",
    "contact": "info@diamondsallstars.com · 865-333-0023",
    "featured": false
  },
  {
    "id": "prime-aquatics",
    "name": "Prime Aquatics",
    "activities": [
      "Swimming"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Age-group training groups (Junior group ages 11–14)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "City"
    ],
    "location": "Knoxville-area pools (see team site)",
    "description": "USA Swimming club team with age-group and junior training groups and a masters program.",
    "website": "https://www.gomotionapp.com/team/sepa/page/swim-team-information/junior",
    "contact": "Head Coach Cameron Higdon · cameron.higdon.ch@gmail.com",
    "featured": false
  },
  {
    "id": "tennessee-aquatics-tnaq",
    "name": "Tennessee Aquatics (TNAQ) – Competitive Swimming & Tridents",
    "activities": [
      "Swimming"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Competitive ages 18 & under; TNAQ Tridents ages 6–18",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round (short-course fall/winter, long-course spring/summer)",
    "areas": [
      "City"
    ],
    "location": "Greater Knoxville",
    "description": "The year-round competitive swim club for Greater Knoxville, plus TNAQ Tridents, a non-competitive program for kids with other activities.",
    "website": "https://www.gomotionapp.com/team/sepac/page/about-tnaq/about-swimming",
    "contact": "Via the TNAQ website",
    "featured": false
  },
  {
    "id": "national-fitness-center-sharks",
    "name": "National Fitness Center Sharks (year-round recreational swim)",
    "activities": [
      "Swimming"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 5–18",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "West Knox"
    ],
    "location": "National Fitness Center, West Knoxville",
    "description": "Recreational non-USA year-round swim team with inner-squad and dual meets; no gym membership required.",
    "website": "https://allknoxswim.com/swim-teams-knoxville-tn/",
    "contact": "sharksnfc@gmail.com",
    "featured": false
  },
  {
    "id": "tn-youth-wrestling-region-1",
    "name": "Tennessee Youth Wrestling (TNAAU) – Region 1 Club Directory",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth wrestlers (club-dependent)",
    "seasons": [
      "Winter"
    ],
    "seasonDisplay": "Winter",
    "areas": [
      "City",
      "North Knox"
    ],
    "location": "East Tennessee clubs (see region page)",
    "description": "Region 1 page for East Tennessee youth wrestling clubs, tournaments and membership/insurance requirements. Find a club near you here.",
    "website": "https://www.tnyouthwrestling.com/page/show/2763699-region-1",
    "contact": "Via the region page",
    "featured": false
  },
  {
    "id": "atomic-rowing-juniors",
    "name": "Oak Ridge Rowing Association – Atomic Juniors",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "13-15"
    ],
    "ageDisplay": "Development ages 13–16 (no experience needed); Varsity team",
    "seasons": [
      "Fall",
      "Spring"
    ],
    "seasonDisplay": "Fall & Spring racing seasons (Learn to Row days offered)",
    "areas": [
      "West Knox",
      "Oak Ridge"
    ],
    "location": "697 Melton Lake Dr, Oak Ridge 37830",
    "description": "Junior rowing on Melton Lake with a development squad for new rowers and a performance-based varsity team. Located in Oak Ridge, a short drive west of Knoxville.",
    "website": "https://orra.org/atomic-rowing/junior-programs/",
    "contact": "info@orra.org · 865-482-6538",
    "featured": false
  },
  {
    "id": "onsight-rock-gym-youth",
    "name": "Onsight Rock Gym – Youth Climbing",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth & teen programs (see site)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "City"
    ],
    "location": "5335 Western Ave, Knoxville 37921",
    "description": "Indoor climbing gym with youth coaching, a youth team and school climbing leagues.",
    "website": "https://www.onsightrockgym.com/icl",
    "contact": "info@onsightrockgym.com · (865) 888-9123",
    "featured": false
  },
  {
    "id": "grace-youth-sports-archery",
    "name": "Grace Youth Sports – Archery",
    "activities": [
      "Outdoors",
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 4–12 (Archery 101 for grades 4–8)",
    "seasons": [
      "Winter"
    ],
    "seasonDisplay": "Winter 2027 session",
    "areas": [
      "West Knox"
    ],
    "location": "See registration page for location",
    "description": "Beginner (101) and advanced (102) archery for boys and girls in a faith-based setting.",
    "website": "https://teamsideline.com/GraceYouthSports",
    "contact": "Via the registration page",
    "featured": false
  },
  {
    "id": "knox-bike-racing-juniors",
    "name": "Knox Bike Racing – Junior Category",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Juniors (age-based categories for kids & teens)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Race events through the year (see calendar)",
    "areas": [
      "City"
    ],
    "location": "Trails and venues around Knoxville",
    "description": "Affordable bike racing events with an age-based Juniors class for kids and teens, plus beginner categories.",
    "website": "https://knoxbikeracing.com/",
    "contact": "Via the website",
    "featured": false
  },
  {
    "id": "p3-sportsplex-martial-arts",
    "name": "P3 Sportsplex – Kids Karate & Martial Arts",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Preschool to adult",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "Farragut",
      "West Knox"
    ],
    "location": "11805 Kingston Pike, Knoxville 37934",
    "description": "Taekwondo and Jiu-Jitsu classes with a free first class.",
    "website": "https://p3sportsplex.com/martial-arts",
    "contact": "(865) 272-4853",
    "featured": false
  },
  {
    "id": "stephen-strouss-taekwondo",
    "name": "Stephen Strouss Taekwondo",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Preschool (ages 4–6) through youth",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "West Knox"
    ],
    "location": "120 N Martinwood Rd, Knoxville 37923",
    "description": "Taekwondo school with preschool martial arts and kids classes.",
    "website": "https://sstaekwondo.com/",
    "contact": "info@sstaekwondo.com · 865-240-1698",
    "featured": false
  },
  {
    "id": "emerald-youth-foundation",
    "name": "Emerald Youth Foundation – Sports Ministry",
    "activities": [
      "Baseball/Softball",
      "Basketball",
      "Flag Football",
      "Soccer",
      "Swimming",
      "Golf",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "PreK–teens",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round leagues, teams & clinics",
    "areas": [
      "City"
    ],
    "location": "1014 Heiskell Ave, Knoxville 37921",
    "description": "Year-round leagues, teams and clinics in baseball, basketball, flag football, golf, soccer, softball, swimming, tennis, track, volleyball, wrestling and performance training for youth in inner-city neighborhoods (Five Points, Burlington, Mechanicsville, Lonsdale and others).",
    "website": "https://www.emeraldyouth.org/sports",
    "contact": "(865) 637-3227",
    "featured": false
  },
  {
    "id": "emerald-youth-basketball",
    "name": "Emerald Force Basketball",
    "activities": [
      "Basketball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Boys & girls (recreational and AAU)",
    "seasons": [
      "Spring",
      "Fall",
      "Summer"
    ],
    "seasonDisplay": "AAU March–May; recreational leagues, clinics & summer camps",
    "areas": [
      "City"
    ],
    "location": "Inner-city Knoxville (Emerald Youth, 1014 Heiskell Ave)",
    "description": "Recreational league, boys' and girls' AAU teams, clinics, the annual Basketball Bootcamp and the Elston Turner Basketball Camp.",
    "website": "https://www.emeraldyouth.org/basketball",
    "contact": "(865) 637-3227",
    "featured": false
  },
  {
    "id": "boys-girls-clubs-tn-valley-knox",
    "name": "Boys & Girls Clubs of the Tennessee Valley – Knox County",
    "activities": [
      "Other",
      "Parks & Rec"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades K–12",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "After school & summer (summer registration Apr 1; fall Jul 1)",
    "areas": [
      "North Knox"
    ],
    "location": "DeBusk Family Club, 1819 Dry Gap Pike, Knoxville 37918",
    "description": "After-school and summer programs with arts, sports and youth development for kids and teens.",
    "website": "https://bgctnv.org/knox-county/",
    "contact": "info@bgctnv.org · (865) 232-1218 · main 865-232-1200",
    "featured": false
  },
  {
    "id": "knox-county-4h",
    "name": "Knox County 4-H Youth Development (UT Extension)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth (see 4-H Clubs page for grade levels)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round clubs & project groups",
    "areas": [
      "West Knox",
      "Farragut",
      "North Knox",
      "East Knox",
      "City",
      "Powell",
      "Mascot",
      "Strawberry Plains",
      "Corryton"
    ],
    "location": "Knox County UT Extension office, Knoxville",
    "description": "Volunteer-led 4-H clubs and project groups in leadership, agriculture, STEM and more, run by UT Extension agents.",
    "website": "https://knox.tennessee.edu/4-h-home/",
    "contact": "sadavis@tennessee.edu (Sharon Davis, 4-H agent)",
    "featured": false
  },
  {
    "id": "muse-knoxville-camps",
    "name": "Muse Knoxville – Camp Muse",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8"
    ],
    "ageDisplay": "Ages 4–8 for the winter break camp (other camps vary)",
    "seasons": [
      "Winter",
      "Summer"
    ],
    "seasonDisplay": "Winter break, MLK Day, Presidents' Day, fall break & summer camps",
    "areas": [
      "City"
    ],
    "location": "Muse Knoxville",
    "description": "Hands-on STEAM day camps (science of snow, ice and engineering challenges) at Knoxville's children's science museum.",
    "website": "https://themuseknoxville.org/camp-muse/",
    "contact": "info@themuseknoxville.org · (865) 594-1494",
    "featured": false
  },
  {
    "id": "knoxville-symphony-youth-orchestras",
    "name": "Knoxville Symphony Youth Orchestras (KSYO)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Six ensembles; Chamber 6th grade+, Symphony 8th grade+ (ages 14–18)",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "School-year rehearsals & concerts",
    "areas": [
      "City"
    ],
    "location": "Knoxville",
    "description": "Five string orchestras and a full symphony orchestra led by KSO musicians with weekly rehearsals; audition or placement through the youth orchestra manager.",
    "website": "https://knoxvillesymphony.com/education-community/ksyo/",
    "contact": "khart@knoxvillesymphony.com · 865.291.3310 (Kathy Hart)",
    "featured": false
  },
  {
    "id": "joy-of-music-school",
    "name": "Joy of Music School",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–18 (group classes by age)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "City"
    ],
    "location": "Downtown Knoxville and partner sites across East Tennessee",
    "description": "Tuition-free music lessons and instruments for underserved children and teens, taught by volunteer teachers.",
    "website": "https://joyofmusicschool.org/group-classes/",
    "contact": "See https://joyofmusicschool.org/contact-us/",
    "featured": false
  },
  {
    "id": "zoo-knoxville-camps",
    "name": "Zoo Knoxville – Youth Camps",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Age-based camps (Safari Sprouts through Junior Zoo Crew)",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "Summer camps plus spring & fall break camps",
    "areas": [
      "City"
    ],
    "location": "Zoo Knoxville",
    "description": "Week-long day camps (9am–3pm) with age-appropriate animal and conservation programming.",
    "website": "https://www.zooknoxville.org/",
    "contact": "Via zooknoxville.org",
    "featured": false
  },
  {
    "id": "yo-stem-robotics",
    "name": "YO-STEM – Youth Outreach in STEM (Robotics)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Boys & girls (VEX robotics)",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "School year (Tue & Thu 4:00–5:30 pm)",
    "areas": [
      "City"
    ],
    "location": "2425 Martin Luther King Jr. Ave, Knoxville 37915",
    "description": "VEX robotics club that teaches design, building, coding and driving, with teams competing across Tennessee.",
    "website": "https://www.yostem.org/robotics",
    "contact": "Via the YO-STEM website",
    "featured": false
  },
  {
    "id": "icode-knoxville",
    "name": "iCode Knoxville – Coding & Robotics",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 5–15",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "After-school sessions & camps",
    "areas": [
      "West Knox"
    ],
    "location": "108 N Peters Rd, Ste 13, Knoxville 37923 (inside Knox E-Sports)",
    "description": "After-school programs and camps in programming, robotics, drones and AI.",
    "website": "https://icodeschool.com/knoxville-tn/",
    "contact": "knoxville@icodeschool.com · 865-213-2526",
    "featured": false
  },
  {
    "id": "tn-valley-robotics",
    "name": "Tennessee Valley Robotics",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "K–12 students",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "School-year teams & competitions",
    "areas": [
      "West Knox",
      "Farragut",
      "North Knox",
      "East Knox",
      "City"
    ],
    "location": "Schools and teams across the Tennessee Valley",
    "description": "Non-profit supporting hands-on robotics and STEM teams and competitions for students.",
    "website": "https://www.tnvrobotics.org/",
    "contact": "cwspencer@tnvrobotics.org",
    "featured": false
  },
  {
    "id": "tgf-knoxville-kids-play-free",
    "name": "Kids Play Free – TGF Knoxville Junior Golf (Scott Stallings Initiative)",
    "activities": [
      "Golf"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Juniors under 18 (Youth on Course members)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round, 365 days a year",
    "areas": [
      "City",
      "West Knox",
      "East Knox"
    ],
    "location": "The Barn Short Course at Beverly Park, Concord Park Par 3, Williams Creek Par 3 & The Wee Course at Williams Creek (plus Knoxville Municipal & Whittle Springs for $3)",
    "description": "Free or discounted rounds of golf for Tennessee juniors at Knoxville-area courses through the Tennessee Golf Foundation's Kids Play Free initiative. Tennessee junior golfers can get a free Youth on Course membership to use the published rates.",
    "website": "https://tgfknoxville.org/kpf/",
    "contact": "TGF Knoxville · free Youth on Course membership: hechols@tngolf.org",
    "featured": false
  },
  {
    "id": "tgf-knoxville-junior-leagues-camps",
    "name": "TGF Knoxville Junior Golf Leagues & Summer Camps (Fall Ball, Sub-48)",
    "activities": [
      "Golf"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Fall Ball: grades 2–8; Sub-48 League: grades 6–8; summer camps (see site)",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "Spring Sub-48 League, summer camps, fall Fall Ball team league",
    "areas": [
      "City",
      "West Knox"
    ],
    "location": "Concord Park Par 3 Golf Course & The Barn Short Course at Beverly Park",
    "description": "Tennessee Golf Foundation junior programs in Knoxville: the fall \"Fall Ball\" team-scramble league for grades 2–8, the 8-week spring Sub-48 development league for grades 6–8 beginners, and June–July junior summer camps.",
    "website": "https://tgfknoxville.org/junior-golf/fall-ball/",
    "contact": "Nash Gosser · ngosser@tngolf.org",
    "featured": false
  },
  {
    "id": "sneds-tour-junior-golf",
    "name": "Sneds Tour – Tennessee Junior Golf Tour (TN Golf Foundation)",
    "activities": [
      "Golf"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Junior golfers (see site for divisions)",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "Tournament season (see schedule)",
    "areas": [
      "West Knox",
      "Farragut",
      "North Knox",
      "East Knox",
      "City",
      "Maryville",
      "Alcoa",
      "Oak Ridge",
      "Powell",
      "Clinton",
      "Sevierville",
      "Mascot",
      "Strawberry Plains",
      "Corryton",
      "Blaine",
      "Dandridge",
      "Jefferson City",
      "Morristown",
      "Newport"
    ],
    "location": "Golf courses across Tennessee, including the Knoxville region",
    "description": "Tennessee's premier junior golf tour, a Tennessee Golf Foundation program in partnership with the Snedeker Family Foundation, giving young golfers competitive tournament experience across the state.",
    "website": "https://www.snedstour.org/",
    "contact": "TN Golf Foundation junior golf · tnjuniorgolf@tngolf.org",
    "featured": false
  },
  {
    "id": "fairways-and-greens-junior-lessons",
    "name": "Fairways and Greens Golf Center – Junior Lessons",
    "activities": [
      "Golf"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Junior lessons ages 6–17",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round lessons",
    "areas": [
      "West Knox"
    ],
    "location": "626 Simmons Rd, Knoxville",
    "description": "Golf lessons for juniors ages 6–17 with PGA/LPGA instructors at a Top 50 stand-alone driving range, with Trackman bays, putting greens and a short course on site.",
    "website": "https://fairwaysandgreens.com/golf-lessons/",
    "contact": "(865) 777-GOLF (4653)",
    "featured": false
  },
  {
    "id": "blount-parks-rec-youth-programs",
    "name": "Maryville-Alcoa-Blount County Parks & Recreation – Youth Programs",
    "activities": [
      "Parks & Rec",
      "Dance",
      "Martial Arts",
      "Gymnastics",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 3–15 (varies by class)",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter",
      "Year-round"
    ],
    "seasonDisplay": "Year-round classes, camps and seasonal leagues",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "316 S. Everett High Rd, Maryville 37804; Everett & Springbrook Recreation Centers and area parks",
    "description": "The countywide parks commission serving Maryville, Alcoa and Blount County. Beyond youth soccer, basketball and football leagues, it runs tumbling and preschool gymnastics, Dance Stars and Dancing Tots, karate, musical theater, youth chess, junior tennis, disc golf and school-break camps.",
    "website": "https://www.parksrec.com/recreation-program/youth-programs",
    "contact": "865-983-9244 · info@parksrec.com",
    "featured": false
  },
  {
    "id": "blount-parks-rec-youth-soccer",
    "name": "Blount County Parks & Rec – Youth Soccer",
    "activities": [
      "Soccer",
      "Parks & Rec"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Soccer for Fun for 4-year-olds; Youth Soccer ages 5–16",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Spring & Fall",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "Everett Athletic Complex (318 S. Everett High Rd, Maryville) and area parks",
    "description": "Recreational soccer for boys and girls with all-boys/all-girls teams through age 12, small-sided play for ages 5–6, and a non-competitive Soccer for Fun program for 4-year-olds. Every participant plays in every game.",
    "website": "https://www.parksrec.com/sports/youth-soccer",
    "contact": "865-983-9244 · info@parksrec.com",
    "featured": false
  },
  {
    "id": "blount-parks-rec-youth-basketball",
    "name": "Blount County Parks & Rec – Youth Basketball",
    "activities": [
      "Basketball",
      "Parks & Rec"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Basketball for Fun for 5-year-olds; Youth Basketball ages 6–16",
    "seasons": [
      "Winter"
    ],
    "seasonDisplay": "Winter (registration in fall)",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "Everett and Springbrook Recreation Centers and area schools",
    "description": "Winter basketball leagues for boys and girls, with all-boys/all-girls teams through age 12 and co-ed teams for ages 13–16, plus a low-key Basketball for Fun program for 5-year-olds. Teams are drafted and each child plays in every game.",
    "website": "https://www.parksrec.com/sports/youth-basketball",
    "contact": "865-983-9244 · info@parksrec.com",
    "featured": false
  },
  {
    "id": "blount-parks-rec-youth-football",
    "name": "Blount County Parks & Rec – Youth Flag & Tackle Football",
    "activities": [
      "Flag Football",
      "Other",
      "Parks & Rec"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Flag football ages 6–12; tackle football ages 7–12 (Grasshoppers, Peewees, Midgets)",
    "seasons": [
      "Fall"
    ],
    "seasonDisplay": "Fall",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "Everett Athletic Complex, Maryville",
    "description": "A coed flag football league for boys and girls ages 6–12 with Sunday afternoon games, plus three tackle football leagues (Grasshoppers, Peewees and Midgets) for ages 7–12.",
    "website": "https://www.parksrec.com/sports/youth-football",
    "contact": "865-983-9244 · info@parksrec.com",
    "featured": false
  },
  {
    "id": "blount-parks-rec-swim-lessons",
    "name": "Blount County Parks & Rec – Swim Lessons (John Sevier Pool)",
    "activities": [
      "Swimming",
      "Parks & Rec"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Right Start ages 3–5; Beginner ages 5+; Advanced ages 6+",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "Summer (late May–early July)",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "John Sevier Pool & Springbrook Pool (636 Vose Rd, Alcoa)",
    "description": "Summer swim lessons in two-week sessions: parent-assisted Right Start classes for ages 3–5, beginner learn-to-swim levels for ages 5 and up, and advanced classes for ages 6 and up. Pre-registration is required.",
    "website": "https://www.parksrec.com/recreation-program/aquatic-programs",
    "contact": "865-983-9244 · info@parksrec.com",
    "featured": false
  },
  {
    "id": "blount-united-soccer-club",
    "name": "Blount United Rush Soccer Club & Academy",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Academy 5U–8U; competitive club teams",
    "seasons": [
      "Spring",
      "Fall",
      "Summer",
      "Year-round"
    ],
    "seasonDisplay": "Competitive season July–May; spring academy",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "Vulcan Fields, 1850 S. Court St, Maryville 37803",
    "description": "Nonprofit club soccer for Blount County youth, with a licensed-coach Academy for 5U–8U players and competitive club teams that hold placement tryouts each May and travel for tournaments.",
    "website": "https://www.blountunited.com/programs",
    "contact": "865-773-4747 · info@blountunited.com",
    "featured": false
  },
  {
    "id": "ayso-region-1159-blount",
    "name": "AYSO Region 1159 – Blount County",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth divisions (see the region's 2026/2027 age guide)",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "Seasonal play, plus Winter Gymnasium Soccer",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "Blount County (region mailing address: PO Box 1073, Alcoa 37701)",
    "description": "AYSO's volunteer-run recreational soccer region for Blount County, serving Maryville and Alcoa families, with seasonal registration and a Winter Gymnasium Soccer program.",
    "website": "https://www.blountsoccer.org/",
    "contact": "Contact via blountsoccer.org (Blount County AYSO Region 1159, PO Box 1073, Alcoa)",
    "featured": false
  },
  {
    "id": "maryville-little-league",
    "name": "Maryville Little League – Baseball & Softball",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "League ages 4–16 (baseball); girls softball through Junior League",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Spring & Fall",
    "areas": [
      "Maryville"
    ],
    "location": "1400 Sevierville Rd, Maryville 37804 (next to Blount Memorial Hospital)",
    "description": "Volunteer-run Little League with Wee Ball (league age 4), Tee Ball, Coach Pitch, Little League Minors/Majors and Junior/Senior baseball, plus matching softball divisions for girls. 2027 spring registration is open.",
    "website": "https://www.maryvillelittleleague.com/",
    "contact": "maryvillelittleleague@gmail.com",
    "featured": false
  },
  {
    "id": "alcoa-youth-sports",
    "name": "Alcoa Youth Sports – Baseball, Basketball & Football",
    "activities": [
      "Baseball/Softball",
      "Basketball",
      "Flag Football",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Baseball ages 4–12 (5U, 7U, 9U, 12U)",
    "seasons": [
      "Spring",
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Spring baseball; fall football; winter basketball",
    "areas": [
      "Alcoa"
    ],
    "location": "Alcoa, TN",
    "description": "Community youth sports organization offering youth baseball for ages 4–12 (tee ball through 12U), plus basketball, flag football and tackle football.",
    "website": "https://www.alcoayouthsports.com/",
    "contact": "865-309-5457 · AlcoaYouthSports@gmail.com",
    "featured": false
  },
  {
    "id": "outward-baseball-softball",
    "name": "Outward Baseball & Softball (East Maryville Baptist Church)",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Ages 4–13 (per Blount County Parks & Rec)",
    "seasons": [
      "Spring"
    ],
    "seasonDisplay": "Spring (registration opens around February)",
    "areas": [
      "Maryville"
    ],
    "location": "East Maryville Baptist Church, 1150 Brown School Rd, Maryville 37804",
    "description": "Faith-based youth baseball and softball league focused on fundamentals, sportsmanship and character. Listed by Blount County Parks & Rec as one of the area's youth baseball and softball organizations.",
    "website": "https://www.embc.us/outward",
    "contact": "1150 Brown School Rd, Maryville · 865-982-4960 · info@embc.us",
    "featured": false
  },
  {
    "id": "maryville-alcoa-flying-dolphins",
    "name": "Maryville-Alcoa Flying Dolphins (MAFD) Summer Swim Team",
    "activities": [
      "Swimming"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 6–18 who can swim 25 yards unassisted",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "Summer",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "Springbrook Pool, 636 Vose Rd, Alcoa",
    "description": "Summer club swim team founded in 1973 for Blount County swimmers, a GKAISA member operating with Parks & Rec. Flexible practice attendance, home meets at Springbrook Pool, and a trial week for new swimmers.",
    "website": "https://www.flyingdolphins.org/",
    "contact": "Register through Blount County Parks & Rec · 865-983-9244",
    "featured": false
  },
  {
    "id": "boys-girls-clubs-tn-valley-blount",
    "name": "Boys & Girls Clubs of the Tennessee Valley – Blount County",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "School-age youth and teens",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "After school during the school year; summer when school is out",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "Alcoa Club, 819 Gilbert St, Alcoa 37701; school-based site at Eagleton College & Career Academy, Maryville",
    "description": "After-school and summer youth development programs including homework help (Power Hour), robotics, gardening, music, nutrition and healthy habits, with transportation from many Maryville and Alcoa schools to the Alcoa Club.",
    "website": "https://bgctnv.org/blount-county/",
    "contact": "Alcoa Club (865) 232-1240 · main 865-232-1200 · info@bgctnv.org",
    "featured": false
  },
  {
    "id": "blount-county-4h",
    "name": "Blount County 4-H Youth Development (UT Extension)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 4–12",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "Club meetings September–April/May",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "Blount County Extension Office and school/community clubs across Blount County",
    "description": "4-H clubs and project groups for grades 4–12, from school clubs to evening community clubs, with projects such as livestock, horses, horticulture, food science, beekeeping and performing arts, plus speaking and demonstration contests. No dues or uniforms.",
    "website": "https://blount.tennessee.edu/4-h-youth-development/",
    "contact": "Blount County Extension Office (865) 982-6420 ext. 3",
    "featured": false
  },
  {
    "id": "new-era-martial-arts-alcoa",
    "name": "New Era Martial Arts – Alcoa",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Kids, teens and adults (junior martial arts programs)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round classes",
    "areas": [
      "Alcoa",
      "Maryville"
    ],
    "location": "New Midland Plaza (Inside the Square), 232 S. Calderwood St, Alcoa 37701",
    "description": "Family-focused martial arts school with age-tailored junior programs that build self-defense skills, focus, discipline and confidence for kids in Alcoa, Maryville and Blount County.",
    "website": "https://neweratn.com/",
    "contact": "(865) 724-0069 · info@neweratn.com",
    "featured": false
  },
  {
    "id": "maryville-isshin-ryu-karate",
    "name": "Maryville Isshin-Ryu Karate School (MIKS)",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth class ages 7–12; teen & adult class ages 12+",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Ongoing weekly classes; new students accepted anytime",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "Springbrook Recreation Center, 1537 Dalton St, Alcoa 37703",
    "description": "Traditional Okinawan Isshin-Ryu karate school established in 1967, the oldest martial arts school in Blount County, with a youth class for ages 7–12 and no contracts or hidden fees.",
    "website": "https://maryvilleisshinryu.com/",
    "contact": "865-599-0452",
    "featured": false
  },
  {
    "id": "gym-counts-maryville",
    "name": "Gym Counts (Gymnastics Counts) – Maryville",
    "activities": [
      "Gymnastics",
      "Other",
      "Cheer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Toddlers (18 months–2) through 11+",
    "seasons": [
      "Year-round",
      "Summer"
    ],
    "seasonDisplay": "Year-round classes; school-break camps",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "1824 Clydesdale St, Maryville 37801",
    "description": "Maryville gymnastics gym offering recreational gymnastics, ninja, tumbling, preschool movement classes, camps and trial classes.",
    "website": "https://www.gymnasticscounts.com/",
    "contact": "(865) 984-6200",
    "featured": false
  },
  {
    "id": "van-metre-school-of-dance",
    "name": "Van Metre School of Dance",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 3 and up",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "Dance season follows the school year (2026/2027 registration open)",
    "areas": [
      "Maryville"
    ],
    "location": "215 W. Broadway Ave, Maryville 37801",
    "description": "Maryville dance school since 1958 and home of the Appalachian Ballet Company, offering ballet, tap, modern, jazz, hip-hop, creative movement, musical theatre and contemporary.",
    "website": "https://www.vanmetreschoolofdance.org/",
    "contact": "(865) 982-8463 · vanmetredance@gmail.com",
    "featured": false
  },
  {
    "id": "artistic-dance-unlimited-alcoa",
    "name": "Artistic Dance Unlimited – Alcoa",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "All ages and skill levels",
    "seasons": [
      "Fall",
      "Winter",
      "Spring",
      "Summer"
    ],
    "seasonDisplay": "August–May dance year, plus summer camps and classes",
    "areas": [
      "Alcoa",
      "Maryville"
    ],
    "location": "314 Gill St, Alcoa 37701",
    "description": "Alcoa dance studio with professional instructors in a structured, welcoming setting for serious dancers and kids who just want to move, with a seasonal brochure and summer camp and classes.",
    "website": "https://www.artisticdanceunlimited.com/",
    "contact": "(865) 982-1993",
    "featured": false
  },
  {
    "id": "oak-ridge-rec-parks-youth",
    "name": "City of Oak Ridge Recreation & Parks – Youth Programs",
    "activities": [
      "Parks & Rec",
      "Basketball",
      "Swimming"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Toddlers through teens (varies by program)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round; winter basketball, swim lessons, school-break camps",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge Recreation Center, 1403 Oak Ridge Turnpike, Oak Ridge 37830",
    "description": "City-run recreation programs including winter teen basketball leagues (open to anyone 18 or younger who is not playing TSSAA basketball that season), swim lessons, Toddler Time, sports clinics, and summer and fall break camps. The department's Youth Sports page also links local leagues.",
    "website": "https://orrecparks.oakridgetn.gov/athletics/youth-sports/",
    "contact": "(865) 425-3450 · Oak Ridge Recreation Center",
    "featured": false
  },
  {
    "id": "ayso-region-390-oak-ridge",
    "name": "AYSO Region 390 – Oak Ridge",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth divisions (see region site)",
    "seasons": [
      "Fall",
      "Spring"
    ],
    "seasonDisplay": "Fall season registration online (see site for spring)",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge fields incl. First Presbyterian Church, LaSalle, Milt Dickens & Energy Solutions",
    "description": "AYSO's volunteer-run recreational soccer region for Oak Ridge, built on everyone-plays, balanced teams and positive coaching.",
    "website": "https://www.ayso390.org/",
    "contact": "registrar@aysoregion390.org",
    "featured": false
  },
  {
    "id": "scor-soccer-oak-ridge",
    "name": "Soccer Club of Oak Ridge (SCOR)",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–19 (Jr. Academy U5–U8, Academy U9–U12, U13–U19)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Club seasons (see tryouts page)",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge, TN",
    "description": "Youth soccer club for all levels of play, from an intro Jr. Academy through competitive local-league and state-league teams, focused on skill development, teamwork and sportsmanship.",
    "website": "https://www.scorsoccer.org/",
    "contact": "Via scorsoccer.org (club FAQ and tryouts pages)",
    "featured": false
  },
  {
    "id": "orya-baseball-softball",
    "name": "ORYA – Oak Ridge Baseball & Softball",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 3–18 (Blastball through 18U softball)",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Spring & Fall",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge Town Park and Oak Ridge Elementary School",
    "description": "Recreational youth baseball and softball for all levels, from Blastball and girls' T-ball (Pony Tails) through coach-pitch, player-pitch and older softball divisions, with all-star opportunities for select players.",
    "website": "https://www.orya.org/page/show/7261708-baseball",
    "contact": "Registration and FAQ at orya.org",
    "featured": false
  },
  {
    "id": "girls-inc-tn-valley-softball",
    "name": "Girls Inc. of the Tennessee Valley – Softball League (Oak Ridge)",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Girls ages 5–14",
    "seasons": [
      "Fall",
      "Spring"
    ],
    "seasonDisplay": "Fall & Spring",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Local softball fields in the Tennessee Valley area (listed by Oak Ridge Recreation & Parks)",
    "description": "Free girls' softball league with teams organized by age and skill, weekly practices and games, and coaching on hitting, pitching, fielding and base-running.",
    "website": "https://www.girlsinctnv.org/softball",
    "contact": "Contact Athletics via girlsinctnv.org",
    "featured": false
  },
  {
    "id": "boys-girls-club-oak-ridge",
    "name": "Boys & Girls Club of Oak Ridge",
    "activities": [
      "Basketball",
      "Baseball/Softball",
      "Flag Football",
      "Cheer",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 5–17",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "After school, summer & holiday breaks; seasonal athletics",
    "areas": [
      "Oak Ridge"
    ],
    "location": "102 South Jefferson Circle, Oak Ridge 37830",
    "description": "Since 1958, an after-school and summer club with a long athletic tradition: basketball, baseball, cheerleading, cross country and football, plus social, craft and educational programs.",
    "website": "https://bgcor.org/",
    "contact": "(865) 482-4433 · info@bgcor.org",
    "featured": false
  },
  {
    "id": "oak-ridge-city-aquatics-orca",
    "name": "ORCA – Oak Ridge City Aquatics Swim Team",
    "activities": [
      "Swimming"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 5–18",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Spring & fall/winter sessions plus summer meet season (GKAISA)",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge Recreation Center pool, 1403 Oak Ridge Turnpike",
    "description": "Youth swim team that teaches competitive strokes and fitness. Swimmers must be able to swim 50 yards unassisted; the summer program competes in GKAISA league 6.",
    "website": "https://oakridgecityaquatics.swimtopia.com/about-orca",
    "contact": "Via oakridgecityaquatics.swimtopia.com",
    "featured": false
  },
  {
    "id": "atomic-city-aquatic-club",
    "name": "Atomic City Aquatic Club (ACAC)",
    "activities": [
      "Swimming"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Competitive training groups (see site)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round USA Swimming club",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge (P.O. Box 4725, Oak Ridge 37831)",
    "description": "Non-profit USA Swimming club providing competitive swim instruction since 1951, supported by families from Oak Ridge, Knoxville, Norris, Kingston, Lenoir City and nearby, and SafeSport certified.",
    "website": "https://www.swim4acac.com/",
    "contact": "membership@swimacac.org",
    "featured": false
  },
  {
    "id": "oak-ridge-civic-ballet",
    "name": "Oak Ridge Civic Ballet Association (ORCBA)",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ballet dancers ages 6 & up (audition)",
    "seasons": [
      "Fall",
      "Spring"
    ],
    "seasonDisplay": "Fall Nutcracker & spring productions",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge, TN",
    "description": "Non-profit that has staged twice-yearly ballets for 60 years, giving area dancers affordable performance opportunities. Dancers attend at least one ballet class a week at a studio of their choice.",
    "website": "https://www.orcba.org/",
    "contact": "Via orcba.org",
    "featured": false
  },
  {
    "id": "oak-ridge-academy-of-dance",
    "name": "Oak Ridge Academy of Dance",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "All ages and levels",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "School-year classes",
    "areas": [
      "Oak Ridge"
    ],
    "location": "112 Jefferson Ct, Oak Ridge 37830",
    "description": "Dance academy founded in 1975 offering classical training in ballet, jazz, tap, lyrical and hip-hop for every age group and level.",
    "website": "https://www.oradance.com/",
    "contact": "(865) 482-4900",
    "featured": false
  },
  {
    "id": "dance-centre-of-oak-ridge",
    "name": "The Dance Centre of Oak Ridge",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Multiple age levels (see class schedule)",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "2026–27 season (35th) – school-year classes",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge, TN",
    "description": "Long-running studio with ballet technique, pre-pointe/pointe, musical theatre, tap, jazz, lyrical and hip-hop classes on a posted weekly schedule.",
    "website": "https://dancecentrekor.weebly.com/classes.html",
    "contact": "See website for contact details",
    "featured": false
  },
  {
    "id": "creative-edge-dance-oak-ridge",
    "name": "Creative Edge Dance Studio – Oak Ridge",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "All ages and abilities",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "2026–27 season; second semester begins Jan 11",
    "areas": [
      "Oak Ridge"
    ],
    "location": "297 Oak Ridge Turnpike, Oak Ridge 37830",
    "description": "Dance studio for all ages and abilities with semester registration, holiday and spring recitals and competition-team auditions.",
    "website": "https://www.creativedanceor.com/",
    "contact": "Wendie Aurin 865-567-6092 · Amanda Johnson 865-803-8597",
    "featured": false
  },
  {
    "id": "pma-oak-ridge",
    "name": "Progressive Martial Arts Academy (PMA) – Oak Ridge & Farragut",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Kids programs incl. Lil' Dragons",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "Oak Ridge",
      "Farragut"
    ],
    "location": "Locations in Oak Ridge and Farragut/Knoxville",
    "description": "Family-oriented martial arts academy with supervised, age-appropriate kids classes that emphasize safety, character, focus and bully prevention.",
    "website": "https://www.pmaoakridge.com/for-parents",
    "contact": "See pmaoakridge.com",
    "featured": false
  },
  {
    "id": "resolute-martial-arts-oak-ridge",
    "name": "Resolute Martial Arts & Fitness – Kids BJJ & Karate",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Kids BJJ ages 3–13; kids karate (see site)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge Turnpike, Oak Ridge 37830",
    "description": "Family-friendly academy offering kids Brazilian jiu-jitsu and kids karate that build confidence, discipline and self-defense skills.",
    "website": "https://resolutemartialartsfitness.com/",
    "contact": "Request info at resolutemartialartsfitness.com",
    "featured": false
  },
  {
    "id": "oak-ridge-playhouse-jr",
    "name": "Oak Ridge Playhouse – Jr. Playhouse Youth Theatre",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth casts (see auditions page)",
    "seasons": [
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Youth productions and summer theatre camp",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge, TN",
    "description": "The official state community theatre of Tennessee runs a Jr. Playhouse with youth auditions and productions and a summer theatre camp.",
    "website": "https://www.orplayhouse.com/auditions/",
    "contact": "See orplayhouse.com",
    "featured": false
  },
  {
    "id": "powell-youth-football-cheer",
    "name": "Powell Youth Football & Cheer",
    "activities": [
      "Flag Football",
      "Cheer",
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth divisions (see site)",
    "seasons": [
      "Fall"
    ],
    "seasonDisplay": "Fall (registration opens in March)",
    "areas": [
      "Powell"
    ],
    "location": "Powell Levi Park, Powell High School, John Tarleton Park & Tommy Schumpert Park; 7222 Martingale Drive, Powell 37849",
    "description": "Community tackle football and cheerleading program for Powell families, supported by local sponsors.",
    "website": "https://www.pyfootball.org/",
    "contact": "info@pyfootball.org",
    "featured": false
  },
  {
    "id": "premier-martial-arts-powell",
    "name": "Premier Martial Arts Powell",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Kids programs incl. Little Champions (ages 5–7)",
    "seasons": [
      "Year-round",
      "Summer"
    ],
    "seasonDisplay": "Year-round classes and summer camps",
    "areas": [
      "Powell"
    ],
    "location": "Powell, TN",
    "description": "Kids martial arts and karate classes by age group, summer camps, events and intro classes.",
    "website": "https://premiermartialarts.com/tennessee-powell/camps/",
    "contact": "(865) 291-5873",
    "featured": false
  },
  {
    "id": "wheeler-academy-powell",
    "name": "The Wheeler Academy – Karate, Jiu-Jitsu & Kickboxing",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Kids, teens and adults",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round trial program",
    "areas": [
      "Powell",
      "North Knox"
    ],
    "location": "3553 W Emory Road, Powell",
    "description": "Martial arts academy offering karate, jiu-jitsu and kickboxing for kids and teens, with a trial program that includes an intro lesson and free uniform belt.",
    "website": "https://www.wheeleracademy.com/",
    "contact": "Trial program form at wheeleracademy.com",
    "featured": false
  },
  {
    "id": "clinton-parks-rec-community-center",
    "name": "City of Clinton Parks & Recreation – Community Center",
    "activities": [
      "Parks & Rec",
      "Swimming",
      "Basketball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Swim lessons ages 4–17; other programs vary",
    "seasons": [
      "Year-round",
      "Summer"
    ],
    "seasonDisplay": "Year-round; summer swim lessons (registration opens May 1)",
    "areas": [
      "Clinton",
      "Oak Ridge"
    ],
    "location": "101 South Hicks Street, Clinton 37716",
    "description": "City community center with an indoor heated pool, two indoor basketball courts, a softball field and a 10-lane bowling alley, plus summer swim lessons for ages 4–17.",
    "website": "https://www.clintontn.net/o/recreation/page/community-center",
    "contact": "(865) 457-0642",
    "featured": false
  },
  {
    "id": "clinton-baseball-inc",
    "name": "Clinton Baseball Inc.",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–14",
    "seasons": [
      "Spring"
    ],
    "seasonDisplay": "Recreational seasons (see site)",
    "areas": [
      "Clinton"
    ],
    "location": "Jaycee Park, Clinton",
    "description": "Local baseball organization giving Clinton-area youth the chance to learn and play baseball on recreational teams.",
    "website": "https://clubs.bluesombrero.com/clintontnbaseball",
    "contact": "clintonbaseballinc@gmail.com",
    "featured": false
  },
  {
    "id": "bgctnv-clinton-community-center",
    "name": "Boys & Girls Clubs of the Tennessee Valley – Clinton Community Center",
    "activities": [
      "Other",
      "Parks & Rec"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "School-age youth",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "After school & school-out days (summer registration Apr 1; fall Jul 1)",
    "areas": [
      "Clinton",
      "Oak Ridge"
    ],
    "location": "101 S. Hicks Street, Clinton 37716 (also a school-based site at Lake City Elementary, Rocky Top)",
    "description": "After-school and summer club with homework help, cooking and science clubs, gym games, DIY club, and access to the community center bowling alley and indoor pool.",
    "website": "https://bgctnv.org/clinton-community-center/",
    "contact": "(865) 356-9974 · info@bgctnv.org",
    "featured": false
  },
  {
    "id": "anderson-county-4h",
    "name": "Anderson County 4-H Youth Development (UT Extension)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 4–12",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round clubs, camps & contests",
    "areas": [
      "Clinton",
      "Oak Ridge"
    ],
    "location": "Anderson County UT Extension, Clinton",
    "description": "4-H through school clubs, community clubs, special interest groups, after-school programs, judging teams, contests and camps.",
    "website": "https://anderson.tennessee.edu/4-h-youth-development-2/",
    "contact": "(865) 457-6246",
    "featured": false
  },
  {
    "id": "mad-science-judo-bjj-clinton",
    "name": "Mad Science Judo & Jiu-Jitsu – Clinton",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth and adult programs",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round (evening classes Mon–Thu)",
    "areas": [
      "Clinton",
      "Oak Ridge"
    ],
    "location": "Clinton, TN",
    "description": "Judo, Brazilian jiu-jitsu and kickboxing school whose youth program uses game theory to build skills, confidence, self-defense and anti-bullying techniques.",
    "website": "https://madsciencejudoandjiujitsu.com/",
    "contact": "See madsciencejudoandjiujitsu.com",
    "featured": false
  },
  {
    "id": "dream-dance-studio-clinton",
    "name": "Dream Dance Studio, Inc.",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "All ages and levels",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "School-year classes",
    "areas": [
      "Clinton"
    ],
    "location": "371 Market Street, Clinton 37716",
    "description": "Clinton dance studio for more than 25 years, teaching dancers from first steps to experienced performers with an emphasis on discipline, confidence and the arts.",
    "website": "http://www.dreamdancestudioinc.com/",
    "contact": "(865) 457-7271 · dreamdancestudioinc1@gmail.com",
    "featured": false
  },
  {
    "id": "sevierville-parks-rec-youth",
    "name": "City of Sevierville Parks & Recreation – Youth Programs",
    "activities": [
      "Parks & Rec",
      "Basketball",
      "Swimming"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Varies (basketball clinic ages 9–12)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round; January youth basketball clinic; swim lessons",
    "areas": [
      "Sevierville"
    ],
    "location": "Sevierville Community Center, 200 Gary Wade Blvd, Sevierville 37862",
    "description": "City recreation programs including a four-session January youth basketball clinic (ages 9–12), Red Cross swim lessons at Blalock Natatorium and the Family Aquatics Center, and registration through the city's online portal.",
    "website": "https://www.seviervilletn.org/266/Youth-Sports",
    "contact": "865-453-5441",
    "featured": false
  },
  {
    "id": "smoky-mountain-youth-baseball",
    "name": "Smoky Mountain Youth Baseball & Softball (Sevierville & Pigeon Forge)",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Ages 3–12 (Wee Ball to Major; softball 9–12)",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "March–May and August–October",
    "areas": [
      "Sevierville"
    ],
    "location": "Sevierville City Park and Wear Farm Park area",
    "description": "Joint league of the Sevierville and Pigeon Forge parks departments with Wee Ball, T-Ball, Coach Pitch, Minor and Major baseball plus softball.",
    "website": "https://www.seviervilletn.org/266/Youth-Sports",
    "contact": "865-453-6946 · Chris Betta, cbetta@seviervilletn.org",
    "featured": false
  },
  {
    "id": "one-knox-sevier",
    "name": "One Knox Sevier (One Knoxville Sporting Club)",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Monsters ages 2–5; Futures ages 6–12; competitive teams",
    "seasons": [
      "Fall",
      "Spring"
    ],
    "seasonDisplay": "Seasonal programs and tryouts (see site)",
    "areas": [
      "Sevierville"
    ],
    "location": "Sevier County (Seymour, Kodak and Sevierville sites)",
    "description": "Local One Knox soccer pathway in Sevier County with fun intro classes for the youngest players and competitive teams, including recent TSSA State Cup winners.",
    "website": "https://www.oneknoxsc.com/sevier/",
    "contact": "laura@oneknoxsc.com",
    "featured": false
  },
  {
    "id": "bgc-smoky-mountains-sevierville",
    "name": "Boys & Girls Club of the Smoky Mountains – Sevierville Branch",
    "activities": [
      "Other",
      "Parks & Rec"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "School-age youth and teens",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "After school & school-out days",
    "areas": [
      "Sevierville"
    ],
    "location": "209 McMahan Ave, Sevierville 37862",
    "description": "Sevier County club serving youth with art, education, health and physical fitness, social enrichment and teen programs.",
    "website": "https://www.bgcsmoky.com/Club-locations",
    "contact": "865-428-5437",
    "featured": false
  },
  {
    "id": "sevier-county-4h",
    "name": "Sevier County 4-H Youth Development (UT Extension)",
    "activities": [
      "Outdoors",
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 4–12",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round clubs, camps & contests",
    "areas": [
      "Sevierville"
    ],
    "location": "752 Old Knoxville Highway, Sevierville 37862",
    "description": "4-H clubs, after-school programs, camps and workshops, contests, and teams and sports with hands-on learning in animals, science, public speaking and leadership. Includes 4-H shooting sports teams in archery, air rifle, smallbore and shotgun.",
    "website": "https://sevier.tennessee.edu/4-h-youth-development/",
    "contact": "865-453-3695",
    "featured": false
  },
  {
    "id": "seymour-youth-football-cheer",
    "name": "Seymour Youth Football & Cheer (Sevier County)",
    "activities": [
      "Flag Football",
      "Cheer",
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth divisions (see site)",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Spring mini camps; fall season",
    "areas": [
      "Sevierville"
    ],
    "location": "Seymour area, Sevier County",
    "description": "Football and cheerleading for kids who attend a Seymour-area school in Sevier County, playing in the English Mountain league.",
    "website": "https://www.seymouryouthfootball.com/",
    "contact": "seymouryouthfootball@gmail.com",
    "featured": false
  },
  {
    "id": "g-force-cheer-athletics",
    "name": "G Force Cheer & Athletics",
    "activities": [
      "Cheer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "All ages (Tiny Tumblers to advanced)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round classes Mon–Thu",
    "areas": [
      "Sevierville"
    ],
    "location": "Sevierville, TN",
    "description": "Faith-based cheer and tumbling gym (since 2013) with tumbling classes from Tiny Tumblers to Level 5, group and co-ed stunting, and cheer classes.",
    "website": "https://gforcecheerathletics.com/",
    "contact": "See gforcecheerathletics.com",
    "featured": false
  },
  {
    "id": "elizabeth-williams-school-of-dance",
    "name": "Elizabeth Williams School of Dance",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "All ages and levels",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round enrollment; first lesson free",
    "areas": [
      "Sevierville"
    ],
    "location": "126 Kilby Street, Sevierville 37862",
    "description": "Established 1980 with five studios offering ballet, pointe, jazz, hip-hop, lyrical, contemporary, tumbling, clogging and tap.",
    "website": "https://www.elizabethwilliamsschoolofdance.com/",
    "contact": "See website",
    "featured": false
  },
  {
    "id": "mountain-movement-dance-center",
    "name": "Mountain Movement Dance Center",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "All levels",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "2026–27 season (classes started Sept 14)",
    "areas": [
      "Sevierville"
    ],
    "location": "Sevierville, TN",
    "description": "Dance studio with a wide range of dance classes and skill levels in a positive environment.",
    "website": "https://www.mountainmovementdancetn.com/",
    "contact": "See website",
    "featured": false
  },
  {
    "id": "twra-hunter-education-knoxville",
    "name": "TWRA Hunter Education – John Sevier Hunter Education Center (Knoxville)",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 9+ to certify (free; parents encouraged to attend)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Classes offered through the year – check the TWRA schedule",
    "areas": [
      "City",
      "North Knox",
      "East Knox",
      "West Knox",
      "Farragut",
      "Powell",
      "Mascot",
      "Strawberry Plains",
      "Corryton"
    ],
    "location": "John Sevier Hunter Education Center, 2327 Rifle Range Rd, Knoxville 37918 (TWRA also lists classes at other East Tennessee sites)",
    "description": "Free Tennessee Wildlife Resources Agency classroom-and-field course on firearm safety, hunter ethics, wildlife management and first aid. Required for youth hunters age 10+ and for scholastic shooting teams. Pre-registration required. TWRA also runs Young Sportsman hunts for ages 6–16.",
    "website": "https://www.tn.gov/twra/hunting/hunter-education/in-person-hunting-education.html",
    "contact": "Pre-register at twraapps.tn.gov/HunterEdEventRegistration · TWRA 615-781-6500 · Ask.TWRA@tn.gov",
    "featured": false
  },
  {
    "id": "knox-county-reel-fun-fishing-fest",
    "name": "Knox County Parks & Rec – Reel Fun Free Fishing Fest (The Cove at Concord Park)",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Kids of all ages (free; families welcome)",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "Early June, on Tennessee's Free Fishing Day (annual)",
    "areas": [
      "West Knox",
      "Farragut"
    ],
    "location": "The Cove at Concord Park, 11808 S Northshore Dr, Knoxville 37922",
    "description": "Free family fishing event with free equipment rentals, live demonstrations, prizes for biggest and most unique catch, and a bait swap. No registration needed at the June 6, 2026 event; confirm next year's date with the park.",
    "website": "https://www.knoxcounty.org/parks/",
    "contact": "Knox County Parks & Rec · 865-215-6600",
    "featured": false
  },
  {
    "id": "alcoa-duck-pond-fishing-derby",
    "name": "Duck Pond Fishing Derby for Kids (Blount County Parks & Rec)",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 3–15 (divisions 3–4, 5–7, 8–10, 11–12, 13–15)",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "Early June, Saturday morning (annual)",
    "areas": [
      "Alcoa",
      "Maryville"
    ],
    "location": "Alcoa Duck Pond, Alcoa",
    "description": "Long-running kids' bank-fishing derby run with TWRA: trophies by age division for largest fish and most fish, goody bags and door prizes. Pre-register ($10) or sign up on site ($15); no license needed on event day and an adult must accompany each child. The 2026 derby was June 6.",
    "website": "https://www.parksrec.com/special-events/fishing-derby",
    "contact": "Blount Parks & Rec · 865-983-9244 · info@parksrec.com",
    "featured": false
  },
  {
    "id": "blount-just-get-outdoors-camp",
    "name": "“Just Get Outdoors” Nature Adventure Camp (Blount County Parks & Rec)",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Ages 8–12",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonDisplay": "4-day day camp (late May in 2026)",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "Springbrook Park Pavilion (Blount County Parks & Rec)",
    "description": "Day camp led by a naturalist and wildlife biologist covering stream and forest ecology, plant and animal biology, animal signs and tracking, and nature crafts. Bring lunch, water and rain gear.",
    "website": "https://parksrec.com/recreation-program/summer-day-camps",
    "contact": "Blount Parks & Rec · 865-983-9244 · info@parksrec.com",
    "featured": false
  },
  {
    "id": "clinch-river-tu-kids-fish-free-day",
    "name": "Clinch River Trout Unlimited – Kids Fish Free Day (Norris)",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 3–16 (free)",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "Early June, on Tennessee's Free Fishing Day (annual)",
    "areas": [
      "Clinton",
      "Oak Ridge"
    ],
    "location": "Miller Island boat access, River Rd, Norris (Clinch River below Norris Dam)",
    "description": "Free annual morning of fishing, fly tying, boat rides and lunch for kids, with rods, reels and gear supplied. The 2024 edition ran 9am–1pm with TVA and TWRA; registration is through the chapter website. Confirm the current year's date.",
    "website": "https://www.crctu.org/",
    "contact": "Registration form and event calendar at crctu.org",
    "featured": false
  },
  {
    "id": "manhattan-project-nhp-lets-go-fishing",
    "name": "Manhattan Project National Historical Park – Let's Go Fishing (Oak Ridge)",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Ages 12 and under",
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "Monthly, June–September (2026 season)",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Manhattan Project National Historical Park, Oak Ridge",
    "description": "Free youth fishing education with park rangers and volunteers: knot-tying, fishing basics and river stewardship. Kids earn a Junior Ranger angler badge and keep a fishing pole and basic tackle. Offered June–September 2026 with National Park Foundation support; confirm future dates.",
    "website": "https://www.nps.gov/mapr/learn/news/fishingeducation.htm",
    "contact": "Park Visitor Center · 865-482-1942",
    "featured": false
  },
  {
    "id": "tn-bass-nation-youth-high-school",
    "name": "Tennessee BASS Nation – Youth & High School Bass Fishing",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Junior and high school divisions (see site for eligibility)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Tournament trail through the year",
    "areas": [
      "West Knox",
      "Farragut",
      "North Knox",
      "East Knox",
      "City",
      "Maryville",
      "Alcoa",
      "Oak Ridge",
      "Powell",
      "Clinton",
      "Sevierville",
      "Mascot",
      "Strawberry Plains",
      "Corryton",
      "Blaine",
      "Dandridge",
      "Jefferson City",
      "Morristown",
      "Newport"
    ],
    "location": "East Tennessee lakes and regional trail ramps (see schedule)",
    "description": "Bassmaster-affiliated youth and high school tournament bass fishing with 167 school and community teams statewide and 30–36 tournaments a year on statewide and regional trails, including an East Tennessee region. Run by volunteers.",
    "website": "https://tbnhsy.com/",
    "contact": "Via tbnhsy.com (East Tennessee director listed on the site)",
    "featured": false
  },
  {
    "id": "ijams-nature-preschool-play-club",
    "name": "Ijams Nature Center – Nature Preschool & Nature Play Club",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "3-5"
    ],
    "ageDisplay": "Ages 3–5 (must be potty-trained)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "School-year programs; Play Club Tue & Thu 9:30am–12:30pm",
    "areas": [
      "City"
    ],
    "location": "Ijams Nature Center, 2915 Island Home Ave, Knoxville 37920",
    "description": "Full-time licensed Nature Preschool with at least half of each day outdoors, plus a part-time Nature Play Club that spends every morning outside in a forest-school style program on Ijams' protected acreage. Spots fill quickly.",
    "website": "https://www.ijams.org/nature-preschool",
    "contact": "865-577-4717 ext. 1018 (Early Learning Programs)",
    "featured": false
  },
  {
    "id": "knoxville-botanical-garden-story-thyme",
    "name": "Knoxville Botanical Garden – Story Thyme",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "3-5"
    ],
    "ageDisplay": "Preschool-age (all ages welcome)",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "April–October, Tuesdays 10–11am",
    "areas": [
      "City"
    ],
    "location": "Every Child Outdoors (ECO) Garden, Knoxville Botanical Garden & Arboretum, 2743 Wimpole Ave, Knoxville 37914",
    "description": "Free weekly preschool program with stories, nature exploration, planting, watering and harvesting in the garden. Enter at 2649 Boyds Bridge Pike; yearly family registration form.",
    "website": "https://www.knoxgarden.org/storythyme",
    "contact": "865-862-8717",
    "featured": false
  },
  {
    "id": "gsmit-tremont-youth-camps",
    "name": "Great Smoky Mountains Institute at Tremont – Youth Summer Camps",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–17 (by camp)",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "Multi-day overnight camps, June–July",
    "areas": [
      "Maryville",
      "Alcoa",
      "Sevierville"
    ],
    "location": "9275 Tremont Rd, Townsend, TN 37882 (Great Smoky Mountains National Park)",
    "description": "All-inclusive overnight camps in the Smokies: Firefly Camp (ages 4–8 with an adult), Discovery Camp (ages 9–12), Girls in Science, teen backpacking and high-adventure treks, and the John Thurman Trout Adventure fly-fishing camp (ages 12–15). Early-bird discount through Dec 31 for 2027 camps.",
    "website": "https://gsmit.org/summer-youth/",
    "contact": "865-448-6709",
    "featured": false
  },
  {
    "id": "gsmnp-junior-ranger",
    "name": "Great Smoky Mountains National Park – Junior Ranger Program",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Kids of all ages (with a parent or guardian)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round at the park",
    "areas": [
      "Sevierville",
      "Maryville",
      "Alcoa",
      "Newport"
    ],
    "location": "Park visitor centers; park headquarters at 107 Park Headquarters Rd, Gatlinburg 37738",
    "description": "Kids complete at least five activities and five experiences in the Junior Ranger Activity Guide (sold at visitor centers and online) and are sworn in as Junior Rangers at any park visitor center.",
    "website": "https://www.nps.gov/grsm/learn/kidsyouth/junior-ranger.htm",
    "contact": "Park information · 865-436-1200",
    "featured": false
  },
  {
    "id": "seven-islands-youth-programs",
    "name": "Seven Islands State Birding Park – Junior Ranger & Kids' Birding Programs",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 6–14 (about $5 per child in 2026)",
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "Summer Junior Ranger and birding sessions; fall homeschool programs",
    "areas": [
      "East Knox",
      "Sevierville"
    ],
    "location": "Seven Islands State Birding Park, 2809 Kelly Ln, Kodak, TN 37764",
    "description": "Ranger-led programs on plants, wildlife, outdoor safety and water safety for a Junior Ranger badge, plus kids' birding programs and homeschool sessions (recommended ages 6–12). Registration online through Tennessee State Parks / Legacy Parks.",
    "website": "https://tnstateparks.com/parks/seven-islands",
    "contact": "Seven Islands State Birding Park · 865-407-8335",
    "featured": false
  },
  {
    "id": "norris-dam-junior-ranger-camp",
    "name": "Norris Dam State Park – Junior Ranger Camp",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Ages 8–12",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "4-day camp in July (Mon–Thu; 2026 session)",
    "areas": [
      "Clinton",
      "Oak Ridge"
    ],
    "location": "Norris Dam State Park, 125 Village Green Cir, Rocky Top, TN 37769",
    "description": "Day camp (10am–3pm Mon–Wed, evening program and graduation Thu) with hiking, wildlife, wilderness skills, history demonstrations and time on the water. Registration required; $55 in 2026.",
    "website": "https://tnstateparks.com/parks/norris-dam",
    "contact": "Norris Dam State Park · 865-425-4500",
    "featured": false
  },
  {
    "id": "big-ridge-junior-ranger-camp",
    "name": "Big Ridge State Park – Junior Ranger Camp",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Ages 8–12",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "4-day camp in June (Mon–Thu, 9am–3pm; 2026 session)",
    "areas": [
      "Powell",
      "North Knox",
      "Blaine"
    ],
    "location": "Big Ridge State Park, 1015 Big Ridge Park Rd, Maynardville, TN 37807 (Union County, about 30 minutes north of Powell)",
    "description": "Day camp with hikes, games, crafts and water activities at Big Ridge Lake, covering safety, flora, fauna, history and conservation. Registration required; $65 in 2026.",
    "website": "https://tnstateparks.com/parks/big-ridge",
    "contact": "Big Ridge State Park · 865-992-5523",
    "featured": false
  },
  {
    "id": "ut-arboretum-bug-camp",
    "name": "UT Arboretum – Bug Camp for Children",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Rising 3rd–5th graders (limited to 16 campers)",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "3-day camp each June (June 10–12 in 2026)",
    "areas": [
      "Oak Ridge"
    ],
    "location": "UT Arboretum, 901 S Illinois Ave, Oak Ridge 37830",
    "description": "Kids get up close with insects through bug crafts, nature walks, science activities and the UT Insect Zoo. Application required; the 2026 camp was full with a waitlist, so contact the Arboretum early for next June.",
    "website": "https://utarboretum.tennessee.edu/bug-camp/",
    "contact": "865-483-7277 (Education Programs Coordinator)",
    "featured": false
  },
  {
    "id": "oak-ridge-nature-school",
    "name": "Oak Ridge Nature School",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Preschool, plus homeschool enrichment for ages 5½–10",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round enrollment",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge, TN (see website)",
    "description": "Nature-based preschool with daily outdoor exploration, a homeschool outdoor enrichment program for ages 5½–10, and a summer program for enrolled families.",
    "website": "https://www.oakridgenatureschool.com/oak-ridge-nature-based-education",
    "contact": "oakridgenatureschool@gmail.com",
    "featured": false
  },
  {
    "id": "sevier-4h-smoky-mountain-archers",
    "name": "Sevier County 4-H – Smoky Mountain Archers",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 4–12 (4-H members; beginners welcome)",
    "seasons": [
      "Winter",
      "Spring",
      "Summer"
    ],
    "seasonDisplay": "Practices start late January; spring and summer competitions",
    "areas": [
      "Sevierville"
    ],
    "location": "UT Extension – Sevier County, 752 Old Knoxville Hwy, Sevierville 37862",
    "description": "4-H archery team teaching technique, safety and sportsmanship, with weekly practices, county and state competitions and Target SMART camp. $150 per archer (2027 season); loaner bows for first- and second-year shooters.",
    "website": "https://sevier.tennessee.edu/sevier-county-4-h-enrichment-club/smoky-mountain-archers/",
    "contact": "UT Extension Sevier County · 865-453-3695",
    "featured": false
  },
  {
    "id": "sevier-4h-smoky-mountain-top-guns",
    "name": "Sevier County 4-H – Smoky Mountain Top Guns (Shotgun Team)",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Current 5th–12th graders (4-H members)",
    "seasons": [
      "Winter",
      "Spring",
      "Summer"
    ],
    "seasonDisplay": "Season starts in winter; practices and competitions through summer",
    "areas": [
      "Sevierville"
    ],
    "location": "UT Extension – Sevier County, 752 Old Knoxville Hwy, Sevierville 37862",
    "description": "4-H shotgun team practicing trap, skeet and sporting clays. Hunter Education is required, 4-H members under 16 need an adult at practices and team families help with fundraising.",
    "website": "https://sevier.tennessee.edu/shooting-sports/smtg/",
    "contact": "UT Extension Sevier County · 865-453-3695",
    "featured": false
  },
  {
    "id": "william-blount-shooting-team",
    "name": "William Blount Shooting Team (TNSCTP Shotgun & Scholastic Pistol)",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Age 9+ and enrolled in school; Hunter Education required",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "September–June; practices Mondays and Thursdays",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "Practices at the Blount County Sheriff's Firing Range (Mon) and Smoky Mountain Sportsman Club (Thu)",
    "description": "Tennessee Scholastic Clay Target Program shotgun team (trap, skeet, five-stand) and Scholastic Pistol team for Blount County Schools students. $30 TNSCTP registration, no team membership fee, and $5 per round of 25 shells; athletes supply their own shotgun, with loaners available for new shooters.",
    "website": "https://www.wbshootingteam.org/",
    "contact": "Contact form at wbshootingteam.org",
    "featured": false
  },
  {
    "id": "tn-scholastic-clay-target-program",
    "name": "Tennessee Scholastic Clay Target Program – Find a Team",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 9 through 12th grade",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonDisplay": "Most teams practice from Feb–Mar; state tournaments in May–July",
    "areas": [
      "West Knox",
      "Farragut",
      "North Knox",
      "East Knox",
      "City",
      "Maryville",
      "Alcoa",
      "Oak Ridge",
      "Powell",
      "Clinton",
      "Sevierville",
      "Mascot",
      "Strawberry Plains",
      "Corryton",
      "Blaine",
      "Dandridge",
      "Jefferson City",
      "Morristown",
      "Newport"
    ],
    "location": "Teams across Tennessee, including East Tennessee; the program matches you with a nearby coach",
    "description": "Statewide youth shotgun program from the Tennessee Wildlife Federation covering trap, skeet and sporting clays. Hunter Education certification and team safety training are required. Fill in the form to be connected with the head coach of the team that fits you.",
    "website": "https://tnwf.org/tennessee-scholastic-clay-target-program/",
    "contact": "Team-match form at tnwf.org",
    "featured": false
  },
  {
    "id": "concord-sailing-center-sail-camp",
    "name": "Concord Sailing Center – Youth Sail Camp",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 8–16 (must swim 50 yards)",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "One-week June sessions, 9am–5pm; after-school youth sailing in spring and fall",
    "areas": [
      "West Knox",
      "Farragut"
    ],
    "location": "Concord Sailing Center, Fort Loudoun Lake (near Concord Park), Knoxville",
    "description": "Beginner-friendly sailing instruction on Fort Loudoun Lake with Optimist, Fusion, O'Pen Skiff and Club 420 boats from the Concord Yacht Club's nonprofit sailing center. Registration for Sail Camp 2026 has closed, so check the site for next summer.",
    "website": "https://concordyachtclub.org/education/",
    "contact": "concordsail@gmail.com",
    "featured": false
  },
  {
    "featured": false,
    "id": "morristown-parks-rec-athletics",
    "name": "City of Morristown Parks & Recreation – Youth Athletics",
    "activities": [
      "Parks & Rec",
      "Basketball",
      "Baseball/Softball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Varies by sport (flag football ages 5–14, cheer ages 5–13)",
    "seasons": [
      "Winter",
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Basketball in winter, baseball & softball in spring, flag football & cheer in fall",
    "areas": [
      "Morristown"
    ],
    "location": "Athletics office: 415 W. Louise Ave, Morristown 37813; games at city parks and the Talley Ward Recreation Center (324 S. James St)",
    "description": "The city's Athletics Department runs youth baseball and softball, a Challenger League, youth basketball, flag football and cheerleading. All registration is online through the city's RecDesk portal.",
    "website": "https://www.mymorristown.com/departments/parks_and_recreation/athletics.php",
    "contact": "Athletics: (423) 586-0260"
  },
  {
    "featured": false,
    "id": "morristown-little-league",
    "name": "Morristown Little League Baseball (City Parks & Rec)",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Minors 9–10, Little League 11–12, Junior 13–14, Senior 15–16 (see site for younger divisions)",
    "seasons": [
      "Spring"
    ],
    "seasonDisplay": "Registration opens the last Monday in January; practices start in March; games April–June",
    "areas": [
      "Morristown"
    ],
    "location": "City of Morristown ballfields; run by Morristown Parks & Recreation, 415 W. Louise Ave",
    "description": "Chartered Little League program run by the city with multiple age divisions, an inclement-weather policy and all-star tournament play that can advance to district, state and regional tournaments.",
    "website": "https://www.mymorristown.com/departments/parks_and_recreation/baseball_-_little_league.php",
    "contact": "Parks & Rec: (423) 586-0260"
  },
  {
    "featured": false,
    "id": "morristown-flag-football",
    "name": "Morristown Parks & Rec – Co-Ed Flag Football",
    "activities": [
      "Flag Football"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Boys & girls ages 5–14",
    "seasons": [
      "Fall"
    ],
    "seasonDisplay": "Late summer/early fall; registration in summer, practices start in July",
    "areas": [
      "Morristown"
    ],
    "location": "City of Morristown Parks & Recreation athletic fields",
    "description": "Co-ed recreational flag football league run by the city, with posted schedules and standings during the season.",
    "website": "https://www.mymorristown.com/departments/parks_and_recreation/flag_football.php",
    "contact": "Parks & Rec: (423) 581-0100"
  },
  {
    "featured": false,
    "id": "morristown-parks-rec-cheer",
    "name": "Morristown Parks & Rec – Cheerleading",
    "activities": [
      "Cheer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Girls ages 5–13",
    "seasons": [
      "Fall"
    ],
    "seasonDisplay": "Late July to October; registration begins in summer",
    "areas": [
      "Morristown"
    ],
    "location": "City of Morristown Parks & Recreation",
    "description": "City cheer team that cheers at the Parks & Recreation flag football games throughout the fall season.",
    "website": "https://www.mymorristown.com/departments/parks_and_recreation/cheerleading.php",
    "contact": "Parks & Rec: (423) 581-0100"
  },
  {
    "featured": false,
    "id": "morristown-landing",
    "name": "Morristown Landing – Swim Lessons & Summer Camp",
    "activities": [
      "Swimming",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Swim lessons age 3 and up (infant classes 6–36 months); Take Flight summer camp ages 6–12",
    "seasons": [
      "Summer",
      "Year-round"
    ],
    "seasonDisplay": "Swim lessons year-round; 8-week summer camp",
    "areas": [
      "Morristown"
    ],
    "location": "Morristown Landing, 4355 Durham Landing, Morristown 37814",
    "description": "Sports, fitness and aquatics center offering group, semi-private, private and adaptive swim lessons plus the Take Flight summer camp with sports challenges, water activities, crafts and science.",
    "website": "https://morristownlanding.com/swim-lessons/",
    "contact": "Contact form at morristownlanding.com"
  },
  {
    "featured": false,
    "id": "lakeway-soccer-club",
    "name": "Lakeway Soccer Club",
    "activities": [
      "Soccer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth academy for ages 4+; team tryouts ages 8–17",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Academy programs through the year; team tryouts in early June",
    "areas": [
      "Morristown",
      "Jefferson City",
      "Dandridge",
      "Newport",
      "Blaine"
    ],
    "location": "5501 Air Park Blvd, Morristown 37813",
    "description": "Lakeway-area club soccer since 1992 with a player-development academy and competitive teams. Players come from Hamblen, Jefferson, Cocke, Grainger and neighboring counties, and teams often have room to add players after tryouts.",
    "website": "https://tshq.bluesombrero.com/lakewaysoccer",
    "contact": "Contact form at lakewaysoccer"
  },
  {
    "featured": false,
    "id": "red-dragon-martial-arts-morristown",
    "name": "Red Dragon Martial Arts & BJJ",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Kids martial arts ages 3–14; kids Brazilian Jiu-Jitsu ages 5–14",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round classes (first classes by appointment)",
    "areas": [
      "Morristown"
    ],
    "location": "284 S Daisy St, Morristown",
    "description": "Serving the Lakeway area since 1999 with age-based kids teams (Tiny Tiger, Tiger, Dragon, Eagle) covering kenpo karate, boxing, kickboxing and self-defense, plus kids jiu-jitsu and family classes. Trial offer available.",
    "website": "https://rdkarate.com/kids-martial-arts/",
    "contact": "(423) 353-5799"
  },
  {
    "featured": false,
    "id": "summit-ata-morristown",
    "name": "Summit ATA Martial Arts",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "ATA Tigers ages 4–6, Karate for Kids ages 7–12, teens 13+",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round classes",
    "areas": [
      "Morristown"
    ],
    "location": "Morristown, TN (see website for address)",
    "description": "ATA taekwondo-based leadership academy with character-building kids programs, a trial-class web special and teen and adult classes.",
    "website": "https://summitata.com/programs/children-martial-arts/karate-for-kids",
    "contact": "423-307-8489"
  },
  {
    "featured": false,
    "id": "morristown-school-of-dance-arts",
    "name": "The Morristown School of Dance Arts",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 3 and up",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "School-year dance season with an annual spring performance",
    "areas": [
      "Morristown"
    ],
    "location": "442 W 2nd N St (2nd floor), Morristown 37814",
    "description": "Lakeway-area studio since 1973 teaching pointe, ballet, jazz, tap, lyrical, modern and children's dance, with competition teams and a yearly Nutcracker and spring show. Tuition ranges from about $30 to $160 per class.",
    "website": "https://www.morristownschoolofdancearts.com/schedule",
    "contact": "Call or text (423) 438-2777"
  },
  {
    "featured": false,
    "id": "dance-elite-morristown",
    "name": "Dance Elite – Morristown",
    "activities": [
      "Dance",
      "Cheer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Classes for all ages; Petite Elite team ages 6–9, Elite teams ages 8–19",
    "seasons": [
      "Summer",
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "Fall–spring season (starts Aug 2) plus summer classes June 14–July 23",
    "areas": [
      "Morristown"
    ],
    "location": "West Andrew Johnson Hwy, Morristown (recital at the Lakeway Performing Arts Center)",
    "description": "Professional training in all genres of dance with online registration, a competition team program with auditions each July and an annual spring concert.",
    "website": "https://www.danceelitemorristown.com/",
    "contact": "Online registration; Facebook: DanceEliteMorristown"
  },
  {
    "featured": false,
    "id": "boys-girls-club-morristown",
    "name": "Boys & Girls Club of Morristown",
    "activities": [
      "Other",
      "Swimming",
      "Basketball"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "School-age kids and teens (TEENSupreme evenings for teens)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "After school Mon–Fri; school holidays and summer 9am–4pm",
    "areas": [
      "Morristown"
    ],
    "location": "311 Sulphur Springs Rd, Morristown 37813",
    "description": "Long-running club in a 40,000 sq ft building with a gymnasium, a heated indoor pool with beginner swim lessons, a travel swim team, a games room and a teen center.",
    "website": "https://bgcmorristown.org/sports-fitness-and-recreation",
    "contact": "(423) 586-2331"
  },
  {
    "featured": false,
    "id": "hamblen-county-4h",
    "name": "Hamblen County 4-H Youth Development (UT Extension)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 4–12 (Clover Bud program for younger siblings at some meetings)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "School-year in-school clubs; homeschool club every 6 weeks; summer events",
    "areas": [
      "Morristown"
    ],
    "location": "Hamblen County UT Extension office, Morristown, and county schools",
    "description": "In-school clubs at no cost, a homeschool club, animal projects including a horse club, and leadership and life-skills programs run by UT Extension.",
    "website": "https://hamblen.tennessee.edu/4-h-youth-development/",
    "contact": "Hamblen County Extension office"
  },
  {
    "featured": false,
    "id": "hamblen-4h-shooting-sports",
    "name": "Hamblen County 4-H Shooting Sports (Archery, Rifle & Shotgun)",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 4–12 (rifle BB grades 4–10; air rifle grades 5–12)",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "Archery Jan–May; rifle Nov–May; shotgun/trap Jan–May; signing day each fall",
    "areas": [
      "Morristown"
    ],
    "location": "Practices set by the volunteer instructors; start at the Hamblen County 4-H office",
    "description": "Volunteer-led program teaching safety and technique in archery, rifle, shotgun/trap and hunting, with state 4-H jamborees each spring. Athletes in the trap program can also join the ATA AIM youth program.",
    "website": "https://hamblen.tennessee.edu/hamblen-county-4-h-shooting-sports/",
    "contact": "Hamblen County 4-H office (see page for coordinator)"
  },
  {
    "featured": false,
    "id": "panther-creek-state-park-junior-ranger",
    "name": "Panther Creek State Park – Junior Ranger & Trails",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Junior Ranger program for kids (camp ages vary; see park)",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "Free self-paced Junior Ranger guide year-round; camps scheduled by the park",
    "areas": [
      "Morristown"
    ],
    "location": "Panther Creek State Park, 2010 Panther Creek Park Rd, Morristown 37814 (Cherokee Lake)",
    "description": "Tennessee State Parks Junior Rangers can pick up a free Adventure Guide at the park or attend a ranger camp. The 1,444-acre park has Cherokee Lake shoreline, 28+ miles of trails, a disc golf course and a playground.",
    "website": "https://tnstateparks.com/parks/panther-creek",
    "contact": "Park office (423) 587-7046"
  },
  {
    "featured": false,
    "id": "jefferson-city-parks-rec",
    "name": "Jefferson City Parks & Recreation",
    "activities": [
      "Parks & Rec",
      "Baseball/Softball",
      "Basketball",
      "Swimming"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Tee-ball, youth basketball and swim lessons (confirm ages with the Community Center)",
    "seasons": [
      "Spring",
      "Winter",
      "Year-round"
    ],
    "seasonDisplay": "Tee-ball in spring, basketball in winter, swim lessons through the year",
    "areas": [
      "Jefferson City"
    ],
    "location": "Jefferson City Community Center, 1247 N Hwy 92, Jefferson City 37760",
    "description": "City-run youth athletics and aquatics, including tee-ball, youth basketball, swim lessons and an indoor pool. Register by turning in the player registration form at the Community Center.",
    "website": "https://jeffersoncitytn.gov/city_services/parks_recreation/index.php",
    "contact": "(865) 475-2924"
  },
  {
    "featured": false,
    "id": "carson-newman-baseball-camps",
    "name": "Carson-Newman Baseball Camps",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth camps (see the C-N baseball camp site for age ranges)",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "June camps (2026: all-phase, hitting and catching camps; check for 2027 dates)",
    "areas": [
      "Jefferson City",
      "Dandridge"
    ],
    "location": "Carson-Newman University, Jefferson City",
    "description": "The Carson-Newman baseball staff runs multi-week June summer camps including an all-phase camp, a hitting camp and the Catch, Block, Throw catching camp.",
    "website": "https://www.cneagles.com/sports/m-basebl/2025-26/releases/20260406okoy7w",
    "contact": "Sign up at the C-N Baseball Camp website"
  },
  {
    "featured": false,
    "id": "jefferson-county-4h",
    "name": "Jefferson County 4-H Youth Development (UT Extension)",
    "activities": [
      "Other",
      "Outdoors"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 4–12",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Clubs through the school year; camps and trap shooting in season",
    "areas": [
      "Jefferson City",
      "Dandridge"
    ],
    "location": "Jefferson County UT Extension office and county schools",
    "description": "4-H for homeschool and public-school youth with animal science, leadership, life skills, camping and 4-H trap shooting programs.",
    "website": "https://jefferson.tennessee.edu/4-h-youth-development/",
    "contact": "Jefferson County Extension office"
  },
  {
    "featured": false,
    "id": "dandridge-field-of-dreams",
    "name": "Town of Dandridge Parks & Recreation – Field of Dreams",
    "activities": [
      "Parks & Rec",
      "Baseball/Softball",
      "Basketball",
      "Flag Football",
      "Cheer",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Varies by league (Dandridge Broncos football & cheer ages 5–11)",
    "seasons": [
      "Spring",
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Baseball/softball in spring, football & cheer in fall, basketball and volleyball in winter",
    "areas": [
      "Dandridge"
    ],
    "location": "Grace Shrader Park, Field of Dreams Recreational Complex & Activity Center, Dandridge 37725",
    "description": "Town recreation hub with baseball and softball diamonds, a football field that hosts the Dandridge Broncos youth football and cheerleading, and an indoor activity center with basketball and volleyball courts.",
    "website": "https://dandridgetn.gov/field-of-dreams/",
    "contact": "Activity Center (865) 397-7420"
  },
  {
    "featured": false,
    "id": "south-jefferson-little-league",
    "name": "South Jefferson Little League",
    "activities": [
      "Baseball/Softball"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Little League divisions (confirm ages on site)",
    "seasons": [
      "Spring"
    ],
    "seasonDisplay": "Spring season; district tournaments in early summer",
    "areas": [
      "Dandridge"
    ],
    "location": "Dandridge Field of Dreams Activity Center, 1110 Treadway Dr, Dandridge 37725",
    "description": "Little League Baseball and softball charter in Tennessee District 4, playing at the Field of Dreams in Dandridge.",
    "website": "https://leagues.bluesombrero.com/southjeffersoncountyll",
    "contact": "Contact through the league website"
  },
  {
    "featured": false,
    "id": "precision-dance-center-dandridge",
    "name": "Precision Dance Center of the Arts",
    "activities": [
      "Dance",
      "Cheer"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 2 through adult",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "School-year classes starting in August",
    "areas": [
      "Dandridge"
    ],
    "location": "880 TN-92 (Old Hwy 92), Dandridge 37725",
    "description": "Ballet, tap, jazz, hip hop, acro/tumbling and pointe classes plus an award-winning competition team.",
    "website": "https://www.precisiondancecenterofthearts.com/",
    "contact": "Contact through the studio website"
  },
  {
    "featured": false,
    "id": "newport-parks-rec-basketball",
    "name": "Newport Parks & Recreation – Youth Basketball",
    "activities": [
      "Basketball"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Elementary-age boys & girls (booster league for Newport Grammar School)",
    "seasons": [
      "Winter"
    ],
    "seasonDisplay": "Registration opens early September; evaluations early November",
    "areas": [
      "Newport"
    ],
    "location": "Newport Community Center, Prospect Ave, Newport 37821",
    "description": "Open to Newport and Cocke County residents. The $50 fee includes insurance, uniform and game fees, and teams play other elementary booster programs at the Cocke County Rec Center.",
    "website": "https://www.cityofnewport-tn.com/index.asp?Design=PrintView&SEC=%7B67E828DF-20B6-4638-9A6F-F5F4E54104D3%7D&Type=B_BASIC",
    "contact": "Register online at newporttn.recdesk.com"
  },
  {
    "featured": false,
    "id": "newport-parks-rec",
    "name": "Newport Parks & Recreation – Little League, Football & Aquatics",
    "activities": [
      "Parks & Rec",
      "Baseball/Softball",
      "Swimming",
      "Flag Football",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Varies by program",
    "seasons": [
      "Spring",
      "Fall",
      "Year-round"
    ],
    "seasonDisplay": "Little League spring/summer, Roosters football fall, aquatics year-round",
    "areas": [
      "Newport"
    ],
    "location": "Newport Community Center (Prospect Ave) with a regulation gym and Olympic-size indoor pool; Newport City Park",
    "description": "Home of Smoky Mountain Little League and the Newport Roosters Little League Football program, plus group fitness, aquatic programs and youth activities year-round.",
    "website": "https://www.cityofnewport-tn.com/index.asp?SEC=E0F5CA3F-8BD8-4B12-9504-8A71BFB59DFC&Type=B_BASIC",
    "contact": "Newport Parks & Rec office"
  },
  {
    "featured": false,
    "id": "cocke-county-recreation",
    "name": "Cocke County Recreation Department & Cocke County United Youth Football",
    "activities": [
      "Basketball",
      "Baseball/Softball",
      "Flag Football",
      "Cheer",
      "Parks & Rec"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Basketball Pre-K–9th grade; football & cheer ages 5–11 (Aug 1 cutoff)",
    "seasons": [
      "Winter",
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Basketball Oct–Mar, little league softball in spring, flag football and youth football & cheer in fall",
    "areas": [
      "Newport"
    ],
    "location": "466 Learning Way, Newport 37821",
    "description": "The county's main provider of youth athletics, with grade-based recreational basketball (including instructional Pre-K–K), spring softball, fall flag football and the new Cocke County United youth football and cheerleading program. Registration runs through the department's RecDesk site.",
    "website": "https://www.cockecountytn.gov/recreation-department",
    "contact": "(423) 623-6769"
  },
  {
    "featured": false,
    "id": "newport-dance-cheer-academy",
    "name": "Newport Dance & Cheer Academy (Newport Arts & Athletics)",
    "activities": [
      "Dance",
      "Cheer",
      "Martial Arts",
      "Gymnastics",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "All ages",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Classes through the year",
    "areas": [
      "Newport"
    ],
    "location": "232 East Broadway, Newport 37821",
    "description": "Dance, gymnastics, cheerleading, fitness and martial arts instruction for all ages, with a faith-based mission to help students succeed in their passion and in life.",
    "website": "https://www.newportdancecheeracademyinc.com/",
    "contact": "(423) 623-4113"
  },
  {
    "featured": false,
    "id": "cocke-county-4h",
    "name": "Cocke County 4-H Youth Development (UT Extension)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 4–12",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "School and community clubs through the year; overnight camps each summer",
    "areas": [
      "Newport"
    ],
    "location": "Cocke County UT Extension office and county schools",
    "description": "School 4-H clubs, community clubs, special-interest groups, after-school programs and overnight camps such as Junior Camp, Culinary Camp and Electric Camp.",
    "website": "https://cocke.tennessee.edu/4-h-youth-development/",
    "contact": "Cocke County Extension office"
  },
  {
    "featured": false,
    "id": "cocke-4h-angler-target-smart-camps",
    "name": "Cocke County 4-H Camps – Angler Adventure & Target Smart",
    "activities": [
      "Outdoors"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Angler Adventure grades 4–8; Target Smart grades 4–12",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonDisplay": "Angler Adventure Apr 17–18, 2027; Target Smart May 31–Jun 4, 2027 (registration opens in March)",
    "areas": [
      "Newport"
    ],
    "location": "4-H overnight camps (see registration brochure for site)",
    "description": "Hands-on outdoor camps from Cocke County 4-H: an Angler Adventure fishing camp and a Target Smart shooting-safety camp.",
    "website": "https://cocke.tennessee.edu/4-h-camp/",
    "contact": "Cocke County Extension office"
  },
  {
    "featured": false,
    "id": "grainger-county-parks-rec",
    "name": "Grainger County Parks & Recreation",
    "activities": [
      "Parks & Rec",
      "Basketball"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth basketball ages 4–14 (Pre-K–12th grade); Kids Camp in summer",
    "seasons": [
      "Winter",
      "Summer"
    ],
    "seasonDisplay": "Winter basketball; seasonal Kids Camp",
    "areas": [
      "Blaine"
    ],
    "location": "Grainger County Courthouse, 8095 Rutledge Pike, Rutledge 37861; Grainger County Park near Cherokee Lake",
    "description": "County recreation department with a youth basketball league (online registration form, boys and girls league charts), a seasonal Kids Camp, pavilions, a playground and community buildings.",
    "website": "https://graingerparks.com/basketball/",
    "contact": "(865) 828-9900"
  },
  {
    "featured": false,
    "id": "grainger-county-4h",
    "name": "Grainger County 4-H Youth Development (UT Extension)",
    "activities": [
      "Other",
      "Outdoors"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "4-H club ages (see site)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Club meetings through the year; summer 4-H camps",
    "areas": [
      "Blaine"
    ],
    "location": "Grainger County UT Extension office, Rutledge",
    "description": "Club meetings, honor club, 4-H camp, livestock and poultry, judging teams and shooting sports run by UT Extension.",
    "website": "https://grainger.tennessee.edu/4-h-youth-development/",
    "contact": "Grainger County Extension office"
  },
  {
    "featured": false,
    "id": "carter-youth-football-cheer",
    "name": "Carter Youth Football Association (Football, Cheer & Basketball)",
    "activities": [
      "Flag Football",
      "Cheer",
      "Basketball",
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Youth divisions (see site)",
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Football & cheer registration opens in March; basketball registration opens Aug 31",
    "areas": [
      "Strawberry Plains"
    ],
    "location": "Carter Youth Athletics Association, 1107 Cooper Rd, Strawberry Plains 37871",
    "description": "Community football and cheer program for the Carter and Strawberry Plains area, with installment plans for football and a winter basketball season.",
    "website": "https://leagues.bluesombrero.com/Default.aspx?tabid=2066849",
    "contact": "865-602-8823"
  },
  {
    "id": "premier-athletics-knox-north",
    "name": "Premier Athletics Knoxville North – Gymnastics, Cheer & Dance",
    "activities": [
      "Gymnastics",
      "Cheer",
      "Dance",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Preschool through teens (classes by age and level)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round classes, camps and clinics",
    "areas": [
      "North Knox"
    ],
    "location": "906 Callahan Dr, Knoxville 37912",
    "description": "Gymnastics, preschool classes, tumbling, ninja, cheerleading and dance classes plus all-star cheer and dance teams for kids of all ages.",
    "website": "https://www.premierathleticsknoxnorth.com/gymnastics",
    "contact": "865-588-2105",
    "featured": false
  },
  {
    "id": "one-knox-adaptive-soccer",
    "name": "One Knox SC – Adaptive Soccer (TOPSoccer & Power Soccer)",
    "activities": [
      "Soccer",
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "TOPSoccer ages 5–18; power wheelchair soccer team",
    "seasons": [
      "Fall"
    ],
    "seasonDisplay": "TOPSoccer fall season",
    "areas": [
      "City"
    ],
    "location": "UTK Rec Fields, 3620 Sutherland Ave, Knoxville",
    "description": "TOPSoccer gives young athletes with physical or intellectual disabilities a supportive way to play soccer; One Knox also fields the Dynamos power wheelchair soccer team.",
    "website": "https://www.oneknoxsc.com/adaptive-soccer/",
    "contact": "See oneknoxsc.com/adaptive-soccer",
    "featured": false
  },
  {
    "id": "star-therapeutic-riding",
    "name": "Shangri-La Therapeutic Academy of Riding (STAR)",
    "activities": [
      "Other",
      "Outdoors"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Children and adults with disabilities or special challenges",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Lessons and programs through the year",
    "areas": [
      "Farragut"
    ],
    "location": "11800 Highway 11 E, Lenoir City 37772 (near Farragut)",
    "description": "Nonprofit therapeutic riding center offering equine-assisted lessons and activities for people with disabilities or other special challenges.",
    "website": "https://www.rideatstar.org/",
    "contact": "865-988-4711",
    "featured": false
  },
  {
    "id": "catalyst-sports-knoxville",
    "name": "Catalyst Sports Knoxville – Adaptive Climbing, Biking & Kayaking",
    "activities": [
      "Outdoors",
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth and adults with physical disabilities",
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "Monthly sessions (2026 dates June–December)",
    "areas": [
      "City",
      "West Knox"
    ],
    "location": "River Sports, 2918 Sutherland Ave; Baker Creek Preserve; Concord Park",
    "description": "Adaptive adventure sports for people with physical disabilities: monthly adaptive climbing clinics (plus a paraclimbing team), adaptive mountain biking at Baker Creek and adaptive kayaking at Concord Park.",
    "website": "https://www.catalystsports.org/knoxville",
    "contact": "knoxville@catalystsports.org",
    "featured": false
  },
  {
    "id": "knoxville-opera-childrens-choir",
    "name": "Knoxville Opera Children's Choir",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Grades 3–5",
    "seasons": [
      "Fall",
      "Spring"
    ],
    "seasonDisplay": "Fall and spring sessions; Saturdays 10–11:30 am",
    "areas": [
      "City"
    ],
    "location": "Knoxville Opera, 612 E. Depot Ave, Knoxville 37917",
    "description": "Tuition-free, inclusive children's choir where 3rd–5th graders explore their voices and musical heritage. Spring 2027 enrollment opens in January 2027.",
    "website": "https://www.knoxvilleopera.org/childrens-choir",
    "contact": "See knoxvilleopera.org (interest form)",
    "featured": false
  },
  {
    "id": "orya-girls-lacrosse",
    "name": "Oak Ridge Youth Association – Girls Lacrosse",
    "activities": [
      "Lacrosse"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 3–8 (elementary and middle school teams)",
    "seasons": [
      "Spring"
    ],
    "seasonDisplay": "Spring",
    "areas": [
      "Oak Ridge"
    ],
    "location": "Oak Ridge",
    "description": "Oak Ridge Youth Association girls lacrosse for elementary (grades 3–5) and middle school (grades 6–8) players.",
    "website": "https://www.orya.org/page/show/7262073-girls-lacrosse",
    "contact": "See orya.org",
    "featured": false
  },
  {
    "id": "angela-floyd-schools",
    "name": "Angela Floyd Schools for Dance & Music",
    "activities": [
      "Dance",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Preschool (ages 3–5) through teens",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round classes and lessons",
    "areas": [
      "Powell",
      "Farragut"
    ],
    "location": "6732 Jubilee Center Way, Knoxville 37912 and 10845 Kingston Pike, Knoxville 37934",
    "description": "Dance classes for preschool through teens, music lessons and a preschool program for ages 3–5, at Powell and Farragut locations.",
    "website": "https://www.angelafloydschools.com/",
    "contact": "865-947-9894 · 865-675-9894",
    "featured": false
  },
  {
    "id": "backstage-dance-company",
    "name": "Backstage Dance Company",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Children and teens of all ages and levels",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "2026–27 season classes; performance teams",
    "areas": [
      "North Knox"
    ],
    "location": "5548 Washington Pike, Knoxville 37918",
    "description": "Dance training for children and teens from absolute beginner to advanced, plus performance teams.",
    "website": "https://www.backstagedanceco.net/",
    "contact": "865-524-2300 · dance@backstagedanceco.net",
    "featured": false
  },
  {
    "id": "studio-arts-for-dancers",
    "name": "Studio Arts for Dancers",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Children's program ages 3–7; youth ages 8–13; pre-professional ages 14–18",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "West Knox"
    ],
    "location": "1234 Rocky Hill Rd, Knoxville 37919",
    "description": "Ballet-centered dance school with a children's program (ages 3–7), youth program (ages 8–13) and pre-professional program (ages 14–18).",
    "website": "https://www.studioartsfordancers.com/programs",
    "contact": "See studioartsfordancers.com",
    "featured": false
  },
  {
    "id": "revolution-dance-knoxville",
    "name": "Revolution Dance",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 3 and up (classes by age and grade)",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "School-year classes start mid-August; registration opens in June",
    "areas": [
      "West Knox"
    ],
    "location": "201 Sherway Rd, Knoxville 37922",
    "description": "Dance studio offering classes from age 3 up through grade-level classes; registration opens in June for classes starting mid-August.",
    "website": "https://www.revolutiondance.net/",
    "contact": "hello@revolutiondance.net",
    "featured": false
  },
  {
    "id": "tennessee-taekwondo-judo-college",
    "name": "Tennessee Taekwondo Judo College",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Children, teens and adults",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "West Knox",
      "City",
      "Powell"
    ],
    "location": "400 N Winston Rd, Knoxville 37909; 616 Jessamine St, Knoxville 37917; 7540 Dannaher Dr, Powell 37849",
    "description": "Taekwondo and judo classes for children, teens and adults at West Knoxville, Jessamine Street and Powell locations.",
    "website": "https://www.defenseking.com/",
    "contact": "865-694-7777",
    "featured": false
  },
  {
    "id": "knoxville-martial-arts-academy-chapman",
    "name": "Knoxville Martial Arts Academy – Little Dragons & Youth BJJ/MMA",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12"
    ],
    "ageDisplay": "Little Dragons ages 3–5; Youth BJJ & MMA ages 6–12",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "City"
    ],
    "location": "6514 Chapman Hwy, Knoxville 37920",
    "description": "South Knoxville academy with Little Dragons classes for ages 3–5 and youth Brazilian jiu-jitsu and MMA for ages 6–12.",
    "website": "https://knoxmma.com/",
    "contact": "(865) 771-9775",
    "featured": false
  },
  {
    "id": "knoxville-academy-of-martial-arts-farragut",
    "name": "Knoxville Academy of Martial Arts (Farragut)",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Classes for ages 3–5, 5–10, 6–10 and 11–15",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "Farragut"
    ],
    "location": "10961 Kingston Pike, Knoxville 37934",
    "description": "Kids martial arts classes grouped by age, from preschool Little Dragons through teens.",
    "website": "https://rbkama.com/classes/Kids-Martial-Arts",
    "contact": "865-675-4499",
    "featured": false
  },
  {
    "id": "premier-martial-arts-hardin-valley",
    "name": "Premier Martial Arts Hardin Valley",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Kids, teens and adults",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "West Knox"
    ],
    "location": "10845 Hardin Valley Rd, Knoxville 37932",
    "description": "Kids classes blending karate, taekwondo, Krav Maga and kickboxing, plus adult martial arts and self-defense.",
    "website": "https://premiermartialarts.com/tennessee-hardinvalley/",
    "contact": "See premiermartialarts.com",
    "featured": false
  },
  {
    "id": "premier-martial-arts-west-town",
    "name": "Premier Martial Arts Knoxville (West Town)",
    "activities": [
      "Martial Arts"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Kids, teens and adults",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round",
    "areas": [
      "West Knox"
    ],
    "location": "8231 Kingston Pike, Knoxville 37919",
    "description": "Kids classes blending karate, taekwondo, Krav Maga and kickboxing, plus adult martial arts and self-defense.",
    "website": "https://premiermartialarts.com/tennessee-knoxville-west-town/",
    "contact": "See premiermartialarts.com",
    "featured": false
  },
  {
    "id": "topline-equestrian",
    "name": "Topline Equestrian – Riding Lessons, Camps & IEA Team",
    "activities": [
      "Other",
      "Outdoors"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Lessons for all ages; summer camps from age 3; IEA team grades 4–12",
    "seasons": [
      "Year-round",
      "Summer"
    ],
    "seasonDisplay": "Lessons year-round; summer camps",
    "areas": [
      "West Knox"
    ],
    "location": "1413 Cooper Ln, Knoxville 37932 (Hardin Valley)",
    "description": "Equestrian facility in Hardin Valley offering riding lessons for all ages, summer camps from age 3 and an Interscholastic Equestrian Association (IEA) team for grades 4–12.",
    "website": "https://www.toplineeq.com/",
    "contact": "321-303-2105",
    "featured": false
  },
  {
    "id": "blount-parks-rec-youth-tennis",
    "name": "Maryville-Alcoa-Blount County Parks & Rec – Youth Tennis",
    "activities": [
      "Other",
      "Parks & Rec"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 6–17",
    "seasons": [
      "Fall"
    ],
    "seasonDisplay": "Fall sessions (Sept–Oct 2026 at John Sevier and Sandy Springs)",
    "areas": [
      "Maryville",
      "Alcoa"
    ],
    "location": "John Sevier Park and Sandy Springs Park, Maryville",
    "description": "Youth tennis instruction for ages 6–17 from Maryville-Alcoa-Blount County Parks & Recreation.",
    "website": "https://www.parksrec.com/sports/youth-tennis",
    "contact": "See parksrec.com",
    "featured": false
  },
  {
    "id": "fountain-city-recreation-commission",
    "name": "Fountain City Recreation Commission",
    "activities": [
      "Baseball/Softball",
      "Basketball",
      "Flag Football",
      "Cheer",
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Basketball ages 3–18; other sports by age division",
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonDisplay": "Seasonal leagues (baseball, softball, football, cheer, basketball, cross country)",
    "areas": [
      "North Knox"
    ],
    "location": "Fountain City Ballpark, 3701 Ludo Rd, Knoxville 37918",
    "description": "Community youth sports at the Fountain City Ballpark: baseball, softball, football, cheer, basketball (ages 3–18) and cross country.",
    "website": "https://fountaincitysports.org/",
    "contact": "info@fountaincitysports.org",
    "featured": false
  },
  {
    "id": "sevier-aquatic-club",
    "name": "Sevier Aquatic Club (SAC)",
    "activities": [
      "Swimming"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Ages 4–18, all ability levels",
    "seasons": [
      "Year-round",
      "Summer"
    ],
    "seasonDisplay": "Year-round USA Swimming; GKAISA summer league",
    "areas": [
      "Sevierville"
    ],
    "location": "Sevierville Family Aquatic Center, 1005 Park Rd, Sevierville 37862",
    "description": "Nonprofit year-round competitive swim team for novice to advanced swimmers, competing in USA Swimming and the GKAISA summer league.",
    "website": "https://sevieraquatic.swimtopia.com/about-us",
    "contact": "See sevieraquatic.swimtopia.com",
    "featured": false
  },
  {
    "id": "knoxville-dynamic-recreation",
    "name": "City of Knoxville – Dynamic Recreation (Adaptive Programs)",
    "activities": [
      "Parks & Rec",
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Youth and adults with disabilities (program-specific)",
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonDisplay": "Seasonal sessions (e.g., spring softball, summer wheelchair basketball)",
    "areas": [
      "City",
      "North Knox"
    ],
    "location": "Inskip-Norwood Community Center, 301 W Inskip Dr, Knoxville 37912; Caswell Park; Christenberry Community Center",
    "description": "City recreation for people with disabilities: adaptive softball, wheelchair basketball (with a youth skill-development session) and power soccer, plus monthly social programs.",
    "website": "https://www.knoxvilletn.gov/573/Dynamic-Recreation-Program",
    "contact": "865-687-6321",
    "featured": false
  },
  {
    "id": "girls-on-the-run-greater-knoxville",
    "name": "Girls on the Run Greater Knoxville",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Girls in grades 3–5 (GOTR) and 6–8 (Heart & Sole)",
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonDisplay": "Seasonal program; spring 2027 registration opens Feb 1 and ends with a 5K on May 8",
    "areas": [
      "West Knox",
      "City",
      "North Knox",
      "Maryville",
      "Oak Ridge",
      "Clinton",
      "Sevierville"
    ],
    "location": "School and community sites in Knox, Anderson, Blount, Loudon and Sevier counties",
    "description": "Running and life-skills program for girls led by volunteer coaches, ending with a season-culminating 5K. Maximum fee $150.",
    "website": "https://www.gotrknoxville.org/3rd-5th-grade-program-details",
    "contact": "info@gotrknoxville.org · (865) 309-5173",
    "featured": false
  },
  {
    "id": "knoxville-museum-of-art-summer-art-academy",
    "name": "Knoxville Museum of Art – Summer Art Academy",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Morning classes ages 3–12; afternoon workshops for teens 13+",
    "seasons": [
      "Summer"
    ],
    "seasonDisplay": "Summer",
    "areas": [
      "City"
    ],
    "location": "1050 World's Fair Park Dr, Knoxville 37916",
    "description": "Summer art classes at the museum: morning classes for ages 3–12 and afternoon classes for teens 13 and up.",
    "website": "https://knoxart.org/kids-families/",
    "contact": "See knoxart.org",
    "featured": false
  },
  {
    "id": "british-swim-school-maryville",
    "name": "British Swim School at National Fitness Center – Maryville",
    "activities": [
      "Swimming"
    ],
    "ageGroups": [
      "3-5",
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Babies through adults",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round indoor lessons",
    "areas": [
      "Maryville"
    ],
    "location": "National Fitness Center, 1644 W Broadway Ave, Maryville",
    "description": "Year-round swim lessons for babies, kids and adults at the National Fitness Center pool in Maryville.",
    "website": "https://britishswimschool.com/smoky-mountains/location/national-fitness-center-maryville/",
    "contact": "See britishswimschool.com/smoky-mountains",
    "featured": false
  },
  {
    "id": "knoxville-symphony-youth-choir",
    "name": "Knoxville Symphony Youth Choir (KSYC)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Grades 3–12",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "School-year season (auditions; late auditions by request)",
    "areas": [
      "City"
    ],
    "location": "Knoxville",
    "description": "Auditioned youth choir of the Knoxville Symphony for singers in grades 3–12, separate from the KSO youth orchestras.",
    "website": "https://knoxvillesymphony.com/youth-ensembles/youth-choir/",
    "contact": "ejohnson@knoxvillesymphony.com",
    "featured": false
  },
  {
    "id": "special-olympics-tn-greater-knoxville",
    "name": "Special Olympics Tennessee – Greater Knoxville (Area 5)",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "6-8",
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Athletes with intellectual disabilities (see eligibility)",
    "seasons": [
      "Year-round"
    ],
    "seasonDisplay": "Year-round sports calendar",
    "areas": [
      "City",
      "West Knox",
      "North Knox",
      "Oak Ridge",
      "Clinton"
    ],
    "location": "Knox County, Anderson County and Oak Ridge",
    "description": "Year-round sports training and competition for athletes with intellectual disabilities across Knox County, Anderson County and Oak Ridge.",
    "website": "https://www.specialolympicstn.org/get-involved/find-special-olympics-near-you",
    "contact": "See specialolympicstn.org (Greater Knoxville – Area 5)",
    "featured": false
  },
  {
    "id": "fuzion-school-of-the-arts",
    "name": "Fuzion School of the Arts",
    "activities": [
      "Dance"
    ],
    "ageGroups": [
      "9-12",
      "13-15"
    ],
    "ageDisplay": "Classes by age (e.g., Ballet I ages 9–10, Ballet I/II ages 9–13; teen/adult)",
    "seasons": [
      "Fall",
      "Winter",
      "Spring"
    ],
    "seasonDisplay": "School-year classes",
    "areas": [
      "Jefferson City"
    ],
    "location": "280 W Old Andrew Johnson Hwy, Jefferson City 37760",
    "description": "Arts school in Jefferson City offering ballet, hip hop and other dance classes by age and level.",
    "website": "https://www.fuzionschool.com/",
    "contact": "See fuzionschool.com",
    "featured": false
  },
  {
    "id": "knoxville-ultimate-youth",
    "name": "Knoxville Ultimate – Youth Ultimate Frisbee",
    "activities": [
      "Other"
    ],
    "ageGroups": [
      "13-15"
    ],
    "ageDisplay": "Middle and high school players (fall league grades 9–12)",
    "seasons": [
      "Fall"
    ],
    "seasonDisplay": "Fall league (Sept); middle school pickup night",
    "areas": [
      "City"
    ],
    "location": "Parks around Knoxville",
    "description": "Independent 5v5 youth ultimate frisbee fall league for high school players (grades 9–12), with a middle school pickup night.",
    "website": "https://knoxvilleultimate.com/2026-youth-fall-league/",
    "contact": "See knoxvilleultimate.com",
    "featured": false
  }
];
