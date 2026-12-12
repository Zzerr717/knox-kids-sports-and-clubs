/**
 * Knoxville Kids Sports & Clubs – listings data
 * ------------------------------------------------------------
 * Add or edit programs here; no build step needed. See README.md.
 * Allowed values (must match exactly):
 *   ageGroups  : "3-5" | "6-8" | "9-12" | "13-15"
 *   activities : Soccer | Baseball/Softball | Basketball | Flag Football | Lacrosse |
 *                Martial Arts | Swimming | Dance | Scouts | Parks & Rec | Other
 *   seasons    : Spring | Summer | Fall | Winter | Year-round
 *   areas      : West Knox | Farragut | North Knox | East Knox | City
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
      "East Knox"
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
      "East Knox"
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
      "Farragut"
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
      "Scouts"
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
      "Farragut"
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
      "Scouts"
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
      "Farragut"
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
  }
];
