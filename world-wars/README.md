# World War History Index

A static website: plain HTML, CSS and JavaScript, with nothing to build. Open `index.html` in a browser to see it, or publish the folder with GitHub Pages.

## Where things are

| File | What it holds |
| --- | --- |
| `data/events-1-road-to-war.js` to `data/events-5-nuremberg.js` | The events, one file for each period |
| `data/backstories.js` | The longer articles |
| `data/people.js` | The biographies. The first mention of a person on a page links to theirs |
| `data/ships-*.js` | Warships, one or more files for each navy |
| `data/fleet-timeline.js` | The combined timeline of the fleets |
| `data/maps.js` | The campaign maps: places, arrows and lines. The comment at the top explains the fields |
| `data/map-shapes.js` | Coasts and rivers for the maps, made by `tools/build-map-shapes.js` |
| `data/gilbert.js` | Which chapters of Martin Gilbert's The Second World War cover each event |
| `data/log.js` | What was added to the site and when |
| `data/sources.js` | Sources that several events share |
| `sitemap.xml` | Every page, for search engines, made by `tools/build-sitemap.js` |
| `assets/` | The design and the code that draws the pages |

The timeline, index, counts and links are all drawn from the data files, so you never edit a page to add an event.

## Add an event

Copy an existing entry in the file for its period and change it.

```js
{
  id: "short-name",              // unique, used in the web address
  date: "1916-07-01",            // or "1916-07", or "1916"
  end: "1916-11-18",             // optional
  title: "Battle of the Somme",
  era: "ww1",                    // road, ww1, peace, ww2 or trials
  place: "Western Front",
  topics: ["Battle"],
  who: "The people, armies or countries involved.",  // shown under Who
  summary: "What happened.",     // What
  why: "Why it happened.",       // Why
  result: "What came of it.",    // Aftermath
  more: [{ h: "Optional heading" }, "Optional extra paragraph."],  // also { list }, { table }, { gallery } as in backstories, { map: "map-id" } and { video: { id, title, note } }
  sources: ["iwm-somme", { title: "A book", publisher: "Its author", url: "https://..." }],
  check: "open",                 // checked, partly or open
  uncertain: "Optional note on what is disputed.",
  related: ["verdun"]            // ids of connected events
}
```

Every event page answers five questions in the same order: Who, When, What, Why and Aftermath. When comes from `date`, `end` and `place`. Leave out a part that has no source yet: the page then says "Not yet researched", and the sitemap tool lists it.

Put a comma between entries. If a page loses all the events of one period after an edit, that period's file probably has a missing comma or quotation mark.

## Add a backstory

Copy an entry in `data/backstories.js`. The comment at the top explains the parts. Each one needs a `photo`: put a public domain black and white picture in `assets/photos/` and give its alt text, caption, credit and the address of the page that shows its rights.

Give it `five`, short answers to the same five questions as on the event pages: `{ who, when, what, why, after }`. They stand at the top, above the full account, and say only what the account says. A part left out shows as "Not yet researched".

Small portraits of the people named in a paragraph appear beside it, linked to their biographies. Each person is shown at most once per section, and not again within eight paragraphs. On a phone each person is shown once per backstory, at the first mention. That needs no step: it uses `names` and `photo` in `data/people.js`. If a paragraph uses only a first name, or a surname that is not in `names`, add it to the backstory's `faces`.

Give it a `topic`, a short name, to put it among the photo cards on the home page. `era` decides its group there and on the Backstories page.

## Add a warship

Each navy has its own files, named `data/ships-<navy>.js`. Copy a record from `data/ships-jp-carriers.js` and change it.

```js
WWH.shipClasses({ "jp-shokaku": { name: "Shokaku", navy: "jp", aircraft: "Optional: usual for the class." } });
WWH.ships([{
  id: "zuikaku",                 // unique over all the ship files
  name: "Zuikaku", hull: "CV-6", // hull number is optional
  navy: "jp", type: "carrier",   // keys of "navies" and "shipTypes" in assets/core.js
  role: "Fleet carrier",         // optional, a narrower kind
  flags: ["japan"],              // only if she changed flags; else "shipFlags" in assets/core.js picks by navy and war
  cls: "jp-shokaku", war: ["ww2"], builder: "Kawasaki, Kobe",
  laid: "1938-05-25", launched: "1939-11-27", commissioned: "1941-09-25",
  service: "1944-01-01",         // optional, when she entered service as this type after a rebuilding
  fate: "sunk", fateText: "Sunk off Cape Engano, 25 October 1944", lost: "1944-10-25",
  text: "One or two sentences.", carried: "Aircraft, or main weapons.",
  log: [{ d: "1942-10-26", to: "1942-10-27", k: "b", t: "What happened.", one: true, big: true }],
  captains: [{ name: "A name", from: "1941-09-25", to: "1942-06-05", killed: true, person: "biography-id", photo: { src, url } }],
  boats: [{ name: "U-35", text: "What it did.", fate: "What became of it." }],  // for a record of a whole class
  losses: [{ d: "1942-10-26", t: "Where the men were lost", killed: "148", wounded: "not found", note: "Optional.", one: true }],
  doubt: ["What is uncertain."], photo: { src, credit, url, alt, caption }, sources: ["key", { title, publisher, url }]
}]);
```

Every ship that was sunk, destroyed or damaged gets `losses`: the men killed and wounded each time. Both are text, so "about 600", "none" and "not found" work.

In `log`, `k` is b (battle), d (damage), r (repair), s (service) or f (fate). `one: true` marks an entry that only one source confirms. `big: true` puts it on the combined timeline.

A large class (destroyers, torpedo boats, submarines) gets one record with `roster`, and its ships go in a list that only ship.html loads. `roster: "destroyers"` reads `data/rosters/<navy>-destroyers.js`; `roster: true` reads `<navy>-submarines.js`. The file calls `WWH.rosters({ "record-id": [["Name", "Type or number", "Builder", "Commissioned", "What became of her", "Men lost", "Where sources differ"]] })`. `last` is the date of the last ship commissioned, and `rosterNote` a sentence above the list. Raise `rosterVersion` in `assets/core.js` when a list changes.

Submarines have a timeline of their own for each navy, `submarine-timeline.html?navy=de` (de, us, jp, gb, it, ru or fr), read from the `events` of the submarine classes in `data/ships-*submarines.js`.

For a new file, add it to `shipFiles` in `assets/core.js` and to the script list of ships.html, ship.html, fleet-timeline.html, search.html and log.html. The sitemap tool checks this. Photos go in `assets/photos/ships/`.

When a text or a "Died" line says that someone died on a listed ship, link her name. Give the event, backstory or person a `ships` field with the ship's id and the words around her name, the name itself in brackets: `ships: { "gb-hood": ["lost with HMS [Hood]", "magazine of the [Hood]"] }`. Only those words become a link, so a ship that shares her name with a person or another ship is safe. The words must stand exactly once in the entry; the sitemap tool checks that. A ship that is only in a list links to the record of her class.

## Add a weapon

Weapons other than ships are in `data/weapons-<category>.js`, for now `data/weapons-tanks.js` and `data/weapons-aircraft.js`. Copy an entry. `cat` and `kind` are keys of `weaponCats` in `assets/core.js`, `nation` is a key of `weaponNations`, and `year` is when it entered service. `war` lists every war it fought in; it stands under the first one, and one with both is marked "Used in both wars". `specs` holds the key figures in the order that the category lists them. `log` is the "In battle" list of dates and texts. `doubt` says where the sources differ. `events` and `people` are ids. Every weapon needs a `photo` and `sources`. Photos go in `assets/photos/weapons/`, and a photo under a Creative Commons license needs `license`.

Raise the file's number in `weaponFiles` in `assets/core.js` and in the pages that load it: `weapons.html`, `weapon.html`, `search.html` and `log.html`. Other pages fetch it when someone uses the search box. Log new weapons under `weapons` in `data/log.js`.

To add a category, add it to `weaponCats` and `weaponFiles` (`first` is the label of the first use, "First battle" when left out), make its data file, and take it out of the "Still to come" line in `weapons.html`. Ships keep their own pages.

## Add a map

Copy an entry in `data/maps.js`, then run `node tools/build-map-shapes.js <folder>` with the Natural Earth files (public domain) that its comment lists. Raise `maps.js?v=` and `map-shapes.js?v=` in every HTML page that has them. A map with `story` appears in that backstory, and every event named in `places` links to it. Arrows and lines are drawn by hand, so keep the `note` that says they are approximate.

## Search

The box in the menu searches events, backstories, biographies, weapons, ships and maps. It reads the data files, so new entries are found without any extra step.

## Search engines

Run `node tools/build-sitemap.js` in every update. It rewrites `sitemap.xml` and reports a page that misses a data file, a person without `roles` and a map without coasts. Titles and descriptions of event, backstory and biography pages come from the data, in `describe` in `assets/app.js`. The other pages have theirs in their HTML.

## Without JavaScript

Visitors with JavaScript turned off see a plain home page: the introduction, the sections, and lists of every backstory, event and biography. `tools/build-plain.js` writes those lists into `index.html`, and `tools/build-sitemap.js` runs it, so it needs no extra step. The other pages show only a notice.

## Revised date

Every page shows a "Revised Date" under the menu. It is `REVISED` in `assets/app.js`. It holds the date, the time and the offset from UTC, and is shown in US Central time. Change it each time you update the site, and raise the `app.js?v=` number in every HTML page.

## Visitor counter

Every HTML page ends with a GoatCounter script tag, after `app.js`. Copy it to any new page. The part before `.goatcounter.com` is the site code. The tag on `search.html` also sets a fixed path and title, so that the words visitors search for do not show in the statistics.

## Log every update
The working time under the menu adds itself up from `data/log.js`. If the last entry is more than 30 minutes old when a new piece of work begins, give the new entry a `from`: the time the request came in.


`log.html` shows what was added and when, and each event, backstory and biography shows the date it was added. Both come from `data/log.js`. For every update, add an entry at the end of that file in the same commit, and raise its `log.js?v=` number in every HTML page. The comment at the top explains the fields. Anything without an entry is listed on the log page under "Not logged yet".

## Add a biography

Copy an entry in `data/people.js`. The comment at the top of that file explains each field. `names` lists the ways the events and backstories refer to the person; those become links by themselves. Leave out a surname that could mean someone else.

`flags` lists the flags to show, from the list in `assets/core.js`. Use the country or armed forces the person belonged to at the time. Add `"ss"` after the national flag for anyone a source shows belonged to or worked for the SS; SA members do not get it. Japanese soldiers get `"japan-army"` and sailors and naval airmen of the Second World War `"japan-navy"` after `"japan"`: both are Rising Sun flags, but the navy's sun sits toward the pole (drawn after Joe's picture). Japanese civilians keep only the national flag. To add a flag, put an SVG in `assets/flags/` and a line in that list.

`branch` lists the service the person was in at the time of the action, with keys from `branches` in `assets/core.js`. Add it to everyone who served in an army, navy, air force, marine corps or intelligence service. Leave it out for civilians and for SS men, whose flag already shows it. One exception is not a service: `japan-emperor`, the Imperial Seal of Japan, for Hirohito only (Joe's choice); keep its `credit`, as the drawing is CC BY-SA 3.0. The drawings are in `assets/emblems/`; the site's own drawings are original, so do not replace them with official insignia. `marines.svg` is the Marine Corps emblem, by Joe's choice, and needs the disclaimer in its `note`. American soldiers of the First World War get `us-army-ww1`, a drawing of the bronze "US" collar disc (Joe's choice). Those of the Second World War get `us-army`, the white star in a broken ring from army vehicles (Joe's choice), and those who served in both wars get both keys. An American who served only after 1945 gets `us-army-postwar`. Men of the 29th Infantry Division in the Second World War get `us-29th-division` after `us-army`, and those of the 4th Armored Division get `us-4th-armored`. Men of the 82nd and 101st Airborne Divisions in that war get `us-82nd-airborne` and `us-101st-airborne`, or both if they served in both. Men whose corps or division was assigned to the Third Army get `us-third-army`, before any division patch, with a `branchNote` that gives the dates when it was only for a time. People of the US Navy in the Second World War get `us-navy-ww2` (the Navy's own emblem, with a disclaimer in its `note`), before `us-naval-air` if they flew; `us-navy` is for the First World War. Airmen of the US Army in the Second World War get `us-army-air-forces`, the star and bars of American aircraft (Joe's choice); those of the First World War get `us-air-service`. American merchant mariners get `us-merchant-marine`, although they were civilians (Joe's choice). American war correspondents get `us-war-correspondent` when a source shows them working with the US forces, although they were civilians too (Joe's choice); other countries' reporters do not. Soldiers and officers of the Soviet Red Army, called the Soviet Army from 1946, get `red-army`, the red star with hammer and sickle (Joe's choice). The Soviet navy and the NKVD keep their own keys. German officers shown by a source to have served in the Army High Command (OKH) between 1938 and 1942, and who were not in the SS, get `de-okh-1938-1942` after `german-army` (Joe's choice), with their post and dates in `branchNote`. The armed forces high command (OKW: Keitel, Jodl, the Abwehr) is a different staff and does not count. `branchNote` is an optional line that explains the choice.

`roles` lists what kind of person this is, with keys from `roles` in `assets/core.js`. Together with the countries of the flags, it feeds the filters on the Biographies page.

## Portraits in the biographies

A person without `photo` is shown as a black silhouette, `assets/silhouette-man.svg`. For a woman, add `silhouette: "woman"`. Adding a `photo` replaces the silhouette.

Everyone in `data/people.js` should have a `photo` when a public domain one can be verified. If there is none, a Creative Commons photo from Wikimedia Commons may be used with its credit and a `license` field, which shows the license beside the photo. Fair use pictures are not used. Save it as `assets/photos/people/<id>.jpg`, black and white, at most 480 by 640 pixels. Give `src`, `credit` and `url`, the page that states the rights. If none can be verified, leave the field out. The alt text is made from the name ("Portrait of ..."); add `alt` when the picture is not a plain portrait, such as a bust, a drawing or a person doing something.
