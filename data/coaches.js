/**
 * Knox Kids Sports & Clubs - private coaches
 * ------------------------------------------------------------
 * Private coaches and trainers who signed up for a Private Coaches spot.
 * Loaded by scripts/build-seo-pages.js (via Node's vm). After editing, run:
 *   node scripts/build-seo-pages.js
 *
 * EMPTY ON PURPOSE until real coaches sign up through /for-coaches-and-programs/.
 * Never add placeholder, sample or invented coaches. Only add a coach after
 * checking their details with them.
 *
 * Shape: an array of coach objects.
 *   window.KNOX_COACHES = [
 *     {
 *       id: "coach-id",              // unique, kebab-case
 *       name: "Coach name",          // as the coach wants it shown
 *       business: "",                // optional business name
 *       sport: "Soccer",             // one activity value, exactly as in data/listings.js:
 *                                    //   Soccer | Baseball/Softball | Basketball | Flag Football | Lacrosse | Hockey |
 *                                    //   Martial Arts | Swimming | Dance | Gymnastics | Scouts | Parks & Rec | Golf |
 *                                    //   Cheer | Outdoors | Other
 *       areas: ["Farragut"],         // area values from data/listings.js the coach serves; [] = all Knoxville-area towns
 *       ages: "Ages 6-14",           // ages coached, as the coach describes them
 *       bio: "Short bio.",           // 1-2 sentences from the coach
 *       website: "https://...",      // optional https URL
 *       phone: "",                   // optional public phone the coach wants shown
 *       email: ""                    // optional public email the coach wants shown
 *     }
 *   ];
 */
window.KNOX_COACHES = [];
