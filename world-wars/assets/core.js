/* Loads first. Data files call WWH.sources, WWH.events, WWH.stories, WWH.people, WWH.maps, WWH.ships, WWH.weapons, WWH.fleet and WWH.log. */
const WWH = {
  src: {}, ev: [], st: [], pe: [], lg: [], mp: [], sh: [], we: [], fl: [], shapes: {}, cls: {}, ro: {},
  sources(o) { Object.assign(this.src, o); },
  events(a) { this.ev.push(...a); },
  eventPhotos(m) { for (const e of this.ev) if (m[e.id] && !e.gallery) e.gallery = [m[e.id]]; },
  stories(a) { this.st.push(...a); },
  people(a) { this.pe.push(...a); },
  log(a) { this.lg.push(...a); },
  maps(a) { this.mp.push(...a); },
  ships(a) { this.sh.push(...a); },
  weapons(a) { this.we.push(...a); },
  shipClasses(o) { Object.assign(this.cls, o); },
  fleet(a) { this.fl.push(...a); },
  rosters(o) { Object.assign(this.ro, o); }, /* data/rosters/, loaded by ship.html for a class with "roster" */
  /* The ship records are large, so only the pages that show them have them in their script list.
     The other pages load these files when someone starts to use the search box. Raise the numbers here and in the pages together. */
  rosterVersion: 2, // raise when a file in data/rosters/ changes
  shipFiles: ["ships-us-carriers.js?v=2", "ships-jp-carriers.js?v=2", "ships-de.js?v=6", "ships-it.js?v=2", "ships-de-submarines.js?v=1", "ships-us-submarines.js?v=1", "ships-ru.js?v=3", "ships-jp-submarines.js?v=1", "ships-gb-submarines.js?v=1", "ships-it-submarines.js?v=1", "ships-ru-submarines.js?v=1", "ships-fr.js?v=3", "ships-fr-submarines.js?v=1", "ships-de-classes.js?v=1", "ships-fr-classes.js?v=1", "ships-it-classes.js?v=1", "ships-gb.js?v=2", "ships-ru-classes.js?v=1", "ships-gb-classes.js?v=1"],
  weaponFiles: ["weapons-tanks.js?v=2", "weapons-aircraft.js?v=2"], // the same, for the weapons that are not ships
  /* Navies, kinds of ship and what became of them, for the ship pages. "flag" is a key of "flags" below. */
  navies: {
    us: { name: "US Navy", flag: "us" },
    jp: { name: "Japan", flag: "japan" },
    de: { name: "Germany", flag: "german-empire" },
    it: { name: "Italy", flag: "italy" },
    ru: { name: "Russia and the Soviet Union", flag: "russia" },
    gb: { name: "Royal Navy", flag: "uk" },
    fr: { name: "France", flag: "france" }
  },
  /* The categories on weapons.html, in order. Each has its own data file, except the warships, which have their own pages ("url").
     Add a category here only when its weapons are written, so that no page is empty, and take it out of the line in weapons.html about what comes later. */
  weaponCats: {
    warships: { name: "Warships", url: "ships.html", text: "Battleships, carriers, cruisers, submarines and every smaller type, ship by ship or class by class.", photo: { src: "ships/enterprise-cv6.jpg", alt: "An aircraft carrier at sea" } },
    tanks: { name: "Tanks and armored vehicles", text: "From the first tanks on the Somme to the T-34, the Sherman and the Tiger.", lead: "The tank was a new idea in 1916, made to cross trenches and barbed wire. By 1940 fast columns of tanks decided whole campaigns.", photo: { src: "cambrai-tank-1917.jpg", alt: "A British tank stuck in a trench" },
      kinds: { light: "Light tanks", medium: "Medium tanks", heavy: "Heavy tanks", gun: "Assault guns and tank destroyers", car: "Armored cars and carriers" }, specs: ["Crew", "Weight", "Weapons", "Armor", "Top speed"] },
    aircraft: { name: "Aircraft", text: "Fighters, bombers, naval aircraft, transports and airships, from the B.E.2 to the first jets.", lead: "In 1914 aircraft were unarmed scouts. By 1918 they fought, bombed cities and attacked ships, and by 1945 no army or fleet could win without them.", photo: { src: "weapons/spitfire.jpg", alt: "A Spitfire fighter above the clouds" }, first: "First action",
      kinds: { fighter: "Fighters", bomber: "Bombers", attack: "Ground attack and dive bombers", naval: "Naval aircraft", transport: "Reconnaissance and transport", airship: "Airships" }, specs: ["Crew", "Wingspan", "Weapons", "Bombs or load", "Top speed"] }
  },
  weaponNations: { gb: "Britain", fr: "France", de: "Germany", it: "Italy", jp: "Japan", ru: "Soviet Union", us: "United States" },
  /* The national flag a ship or a weapon had in each war. A ship that changed flags gives its own "flags" instead. */
  shipFlags: { us: "us", jp: "japan", gb: "uk", fr: "france", it: "italy", de: { ww1: "german-empire", ww2: "nazi" }, ru: { ww1: "russia", ww2: "ussr" } },
  shipTypes: { "carrier": "Aircraft carriers", "battleship": "Battleships", "old-battleship": "Older battleships", "battlecruiser": "Battlecruisers", "armored-cruiser": "Armored cruisers", "heavy-cruiser": "Heavy cruisers", "light-cruiser": "Light cruisers", "coast-defense": "Coast defense ships", "auxiliary-cruiser": "Auxiliary cruisers", "destroyer": "Destroyers", "torpedo-boat": "Torpedo boats", "motor-torpedo-boat": "Motor torpedo boats", "escort": "Escort ships", "gunboat": "Gunboats", "minelayer": "Minelayers", "minesweeper": "Minesweepers", "landing-craft": "Landing craft", "submarine": "Submarines" },
  fates: { sunk: "Sunk", scuttled: "Scuttled by her crew", seized: "Handed over or seized", wrecked: "Wrecked", scrapped: "Scrapped", unfinished: "Never finished", surviving: "Still exists" },
  /* Mercator projection for one map, 1000 units wide. The result has the size as w and h. */
  project(m) {
    const [w, s, e, n] = m.box, y = d => Math.log(Math.tan(Math.PI / 4 + d * Math.PI / 360)) * 180 / Math.PI, k = 1000 / (e - w);
    return Object.assign((lon, lat) => [(lon - w) * k, (y(n) - y(lat)) * k], { w: 1000, h: (y(n) - y(s)) * k });
  },
  eras: [
    { id: "road", name: "The road to war", years: "1870 to 1914", text: "Rival alliances, a naval race and trouble in the Balkans." },
    { id: "ww1", name: "The First World War", years: "1914 to 1918", text: "From Sarajevo to the Armistice, and the empires it destroyed." },
    { id: "peace", name: "The broken peace", years: "1919 to 1939", text: "Versailles, the Depression, dictators and appeasement." },
    { id: "ww2", name: "The Second World War", years: "1939 to 1945", text: "Poland to Hiroshima, and the Holocaust." },
    { id: "trials", name: "The reckoning", years: "1945 to 1953", text: "Nuremberg, Tokyo and a new kind of law, and the last years of Stalin." }
  ],
  /* Kinds of people, for the filter on the biographies page. Each person in data/people.js has one or more in "roles". */
  roles: {
    leader: "Heads of state and government",
    politics: "Ministers, officials and politicians",
    military: "Military commanders and soldiers",
    ss: "SS, police and secret police",
    law: "Judges, lawyers and investigators",
    accused: "Indicted at the main Nuremberg trial",
    royal: "Royal families and their households",
    resistance: "Resistance, rescuers and witnesses",
    writers: "Writers, journalists and historians",
    other: "Science, arts, business and faith"
  },
  topics: ["Turning point", "Flashpoint", "Battle", "Diplomacy", "Treaty", "Naval", "Air war", "Civilian bombing", "Empire", "Revolution and politics", "Economy", "Technology", "Intelligence", "Resistance", "Home front and society", "Holocaust", "Genocide and war crimes", "War crimes trials"],
  /* Period flags for the biographies. Each file is in assets/flags/. The drawings are simplified.
     "country" is the name in the country filter, when it differs from "name". */
  flags: {
    "prussia": { name: "Kingdom of Prussia, black and white colours", file: "prussia", country: "Germany" },
    "german-empire": { name: "German Empire", file: "german-empire", country: "Germany" },
    "weimar": { name: "Germany, Weimar Republic", file: "black-red-gold", country: "Germany" },
    "nazi": { name: "Nazi Germany", file: "nazi-germany", country: "Germany" },
    "ss": { name: "SS flag", file: "ss", country: "Germany" },
    "wehrmacht": { name: "Wehrmacht, war flag", file: "wehrmacht", country: "Germany" },
    "west-germany": { name: "West Germany", file: "black-red-gold", country: "Germany" },
    "habsburg": { name: "Austria-Hungary, imperial colours", file: "habsburg", country: "Austria-Hungary" },
    "serb": { name: "Serb tricolour", file: "serb", country: "Bosnian Serbs" },
    "russia": { name: "Russian Empire", file: "russia", country: "Russia and the Soviet Union" },
    "soviet-russia": { name: "Soviet Russia, from 1918", file: "soviet-russia", country: "Russia and the Soviet Union" },
    "ussr": { name: "Soviet Union", file: "ussr", country: "Russia and the Soviet Union" },
    "uk": { name: "United Kingdom", file: "uk" },
    "us": { name: "United States, 48 stars", file: "us-48", country: "United States" },
    "france": { name: "France", file: "france" },
    "free-france": { name: "Free France", file: "free-france", country: "France" },
    "italy": { name: "Kingdom of Italy", file: "italy-kingdom", country: "Italy" },
    "rsi": { name: "Italian Social Republic, plain version", file: "italy-plain", country: "Italy" },
    "italian-republic": { name: "Italian Republic", file: "italy-plain", country: "Italy" },
    "japan": { name: "Japan", file: "japan" },
    "japan-army": { name: "Imperial Japanese Army, war flag", file: "japan-army", country: "Japan" },
    "japan-navy": { name: "Imperial Japanese Navy, Rising Sun ensign", file: "japan-navy", country: "Japan" },
    "poland": { name: "Poland", file: "poland" },
    "belgium": { name: "Belgium", file: "belgium" },
    "czechoslovakia": { name: "Czechoslovakia", file: "czechoslovakia" },
    "hungary": { name: "Kingdom of Hungary, plain version", file: "hungary", country: "Hungary" },
    "greece": { name: "Greece, land flag with white cross", file: "greece", country: "Greece" },
    "norway": { name: "Norway", file: "norway" },
    "denmark": { name: "Denmark", file: "denmark" },
    "finland": { name: "Finland", file: "finland" },
    "netherlands": { name: "Netherlands", file: "netherlands" },
    "sweden": { name: "Sweden", file: "sweden" },
    "spain-republic": { name: "Spanish Republic", file: "spain-republic", country: "Spain" },
    "spain-nationalist": { name: "Nationalist Spain, plain version", file: "spain-nationalist", country: "Spain" },
    "switzerland": { name: "Switzerland", file: "switzerland" },
    "russian-federation": { name: "Russian Federation", file: "russia", country: "Russia and the Soviet Union" },
    "australia": { name: "Australia", file: "australia" },
    "new-zealand": { name: "New Zealand", file: "new-zealand" },
    "canada": { name: "Canada, Red Ensign, plain version", file: "canada-red-ensign", country: "Canada" },
    "ottoman": { name: "Ottoman Empire", file: "turkey", country: "Ottoman Empire and Turkey" },
    "bolivia": { name: "Bolivia", file: "bolivia" },
    "turkey": { name: "Turkey", file: "turkey", country: "Ottoman Empire and Turkey" },
    "irish-republic": { name: "Irish Republic, tricolour", file: "ireland", country: "Ireland" },
    "arab-revolt": { name: "Arab Revolt, 1916", file: "arab-revolt", country: "Arab lands" }
  },
  /* Service branches for the biographies. "file" is a drawing in assets/emblems/, one for each kind of service.
     They are this site's own drawings, not official insignia, except us-army-ww1.svg, air-service.svg and us-29th-division.svg,
     drawn after the real collar disc, aircraft star and shoulder patch (Joe's choice), us-4th-armored.svg, the shoulder patch
     from Wikimedia Commons ("shape" keeps a patch from being cut to a circle), us-82nd-airborne.svg and us-101st-airborne.svg, the
     shoulder patches from Wikimedia Commons (File:82nd Airborne Division CSIB.svg, File:US 101st Airborne Division patch.svg, both public domain; the 101st was redrawn with a light edge that keeps it visible on the dark page), us-navy-ww2.svg, the Navy's emblem from Wikimedia
     Commons for its people of the Second World War, us-merchant-marine.svg, our drawing
     after a patch Joe sent, us-war-correspondent.svg, our drawing after the patch he sent (for civilians; the light edge keeps it visible on the dark page), us-army-air-forces.svg, our drawing after the aircraft star and bars he sent (the white edge keeps it
     visible on the dark page), us-third-army.svg, our drawing after the Third Army shoulder patch he sent,
     us-army-ww2.svg, our drawing after the army vehicle star he sent, for "us-army" (the Second World War), okh-army-command.svg, our drawing after the flag he sent (crwflags.com/FOTW/flags/de^933rk.html has its dates), red-army.svg, our drawing after the red star with hammer and sickle he sent, raf-roundel.svg, our drawing after the roundel he sent (the thin white edge keeps it visible on the dark page), and marines.svg: the eagle, globe and anchor from the Marine Corps flag
     on Wikimedia Commons (Joe's choice). "note" is shown under the emblem on a biography; the Marine Corps rules ask for that disclaimer. */
  /* "japan-emperor" is a state symbol, not a service emblem (Joe's choice, for Hirohito only). A "file" with a dot in it is used as written, without ".svg".
     Its "credit" line must stay: the drawing is CC BY-SA 3.0. */
  branches: {
    "japan-emperor": { name: "Imperial Seal of Japan", file: "japan-emperor.png", shape: "patch", alt: "Emblem: the sixteen-petal gold chrysanthemum of the Imperial Seal of Japan, inside the collar of the Order of the Golden Fleece", note: "The sixteen-petal gold chrysanthemum is the Imperial Seal of Japan, the emblem of the emperor and a state symbol, not the badge of a service. The ring around it, with a golden ram hanging from it, is the collar of Spain's Order of the Golden Fleece.", credit: { by: "Heralder, with elements by Philip Nilsson, Wikimedia Commons (reduced in size)", url: "https://commons.wikimedia.org/wiki/File:Emblem_of_Japanese_Emperor_(Golden_Fleece_Variant).svg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" } },
    "us-navy": { name: "US Navy", file: "navy" },
    "us-navy-ww2": { name: "US Navy", file: "us-navy-ww2", note: "The eagle, anchor and shield is the official emblem of the US Navy. The Navy and the Department of Defense have not approved, endorsed or authorized this site." },
    "us-naval-air": { name: "US Navy, naval aviation", file: "naval-air" },
    "us-marines": { name: "US Marine Corps", file: "marines", note: "The eagle, globe and anchor is the modern emblem of the US Marine Corps. The Marine Corps and the Department of Defense have not approved, endorsed or authorized this site." },
    "us-coast-guard": { name: "US Coast Guard", file: "navy" },
    "us-merchant-marine": { name: "US Merchant Marine", file: "us-merchant-marine" },
    "us-war-correspondent": { name: "US War Correspondent", file: "us-war-correspondent", alt: "Emblem: a round dark green patch with U.S. in gold in the center and the words War Correspondent around it", note: "The green and gold patch was worn in the Second World War by war correspondents accredited to the US forces. They were civilians, in officers' uniform without badges of rank. The Department of Defense has not approved, endorsed or authorized this site." },
    "us-army": { name: "US Army", file: "us-army-ww2", note: "The white star in a broken ring was painted on American army vehicles in the Second World War, above all from 1943 and 1944. The Army and the Department of Defense have not approved, endorsed or authorized this site." },
    "us-army-postwar": { name: "US Army", file: "army" },
    "us-third-army": { name: "Third Army", file: "us-third-army", note: "The white A in a red ring on blue is the shoulder patch of the US Third Army. The Army and the Department of Defense have not approved, endorsed or authorized this site." },
    "us-4th-armored": { name: "4th Armored Division", file: "us-4th-armored", shape: "patch" },
    "us-29th-division": { name: "29th Infantry Division", file: "us-29th-division" },
    "us-82nd-airborne": { name: "82nd Airborne Division", file: "us-82nd-airborne", shape: "patch", note: "The two letters A on the shoulder patch of the 82nd Airborne Division stand for its name, All American. The Army and the Department of Defense have not approved, endorsed or authorized this site." },
    "us-101st-airborne": { name: "101st Airborne Division", file: "us-101st-airborne", shape: "patch", note: "The eagle on the shoulder patch of the 101st Airborne Division recalls Old Abe, the mascot of a Wisconsin regiment in the Civil War. The Army and the Department of Defense have not approved, endorsed or authorized this site." },
    "us-army-ww1": { name: "US Army, First World War", file: "us-army-ww1" },
    "us-signal-corps": { name: "US Army Signal Corps", file: "us-army-ww1" },
    "us-air-service": { name: "US Army Air Service", file: "air-service" },
    "us-army-air-forces": { name: "US Army Air Forces (Air Corps)", file: "us-army-air-forces", shape: "patch", note: "The star and bars was the marking on American military aircraft from August 1943 to January 1947. Before that the aircraft carried the star without the bars. The Department of Defense has not approved, endorsed or authorized this site." },
    "us-navy-intelligence": { name: "US Navy intelligence", file: "intelligence" },
    "uk-army": { name: "British Army", file: "army" },
    "uk-navy": { name: "Royal Navy", file: "navy" },
    "uk-naval-air": { name: "Royal Navy, Fleet Air Arm", file: "naval-air" },
    "raf": { name: "Royal Air Force", file: "raf-roundel", alt: "Emblem: the roundel of the Royal Air Force, a dark blue ring, a white ring and a red center", note: "The roundel is the marking on Royal Air Force aircraft. This form dates from 1947. In the Second World War the rings had other proportions, and many aircraft also carried a yellow outer ring. The Royal Air Force and the Ministry of Defence have not approved, endorsed or authorized this site." },
    "waaf": { name: "Women's Auxiliary Air Force (British)", file: "air" },
    "polish-air-force": { name: "Polish Air Force", file: "air" },
    "uk-navy-intelligence": { name: "British naval intelligence", file: "intelligence" },
    "uk-arab-bureau": { name: "British military intelligence, Cairo", file: "intelligence" },
    "mi5": { name: "MI5, British security service", file: "intelligence" },
    "gccs": { name: "British codebreakers, Bletchley Park", file: "intelligence" },
    "uk-intelligence": { name: "British intelligence", file: "intelligence" },
    "prussian-army": { name: "Prussian Army", file: "army" },
    "bolivian-army": { name: "Bolivian Army", file: "army" },
    "imperial-german-army": { name: "Imperial German Army", file: "army" },
    "schutztruppe": { name: "German colonial force in East Africa", file: "army" },
    "imperial-german-navy": { name: "Imperial German Navy", file: "navy" },
    "reichswehr": { name: "German army, 1919", file: "army" },
    "german-army": { name: "German Army", file: "army" },
    "de-okh-1938-1942": { name: "Army High Command (OKH)", file: "okh-army-command", shape: "patch", alt: "Emblem: a square flag with a red border, a white field and a black Iron Cross", note: "The red-bordered flag with the Iron Cross was the command flag of the commander in chief of the German army from 1935 to 1941. It stands here for officers who served in the Army High Command (OKH) at any time from 1938 to 1942. It was not a badge that they wore. This site's own drawing, shown for history only." },
    "german-navy": { name: "German Navy", file: "navy" },
    "luftwaffe": { name: "Luftwaffe, German air force", file: "air" },
    "abwehr": { name: "Abwehr, German military intelligence", file: "intelligence" },
    "sd": { name: "SD, SS intelligence service", file: "intelligence" },
    "japan-army": { name: "Imperial Japanese Army", file: "army" },
    "japan-navy": { name: "Imperial Japanese Navy", file: "navy" },
    "japan-naval-air": { name: "Imperial Japanese Navy, naval aviation", file: "naval-air" },
    "japan-navy-intelligence": { name: "Japanese naval intelligence", file: "intelligence" },
    "russian-army": { name: "Imperial Russian Army", file: "army" },
    "russian-navy": { name: "Imperial Russian Navy", file: "navy" },
    "soviet-navy": { name: "Soviet Navy", file: "navy" },
    "white-army": { name: "White forces, Russian Civil War", file: "army" },
    "red-army": { name: "Red Army", file: "red-army", shape: "patch", note: "The red star was the emblem of the Red Army. It carried a hammer and plough from 1918 and the hammer and sickle from 1922. The Red Army was renamed the Soviet Army in February 1946." },
    "soviet-air-force": { name: "Soviet Air Force", file: "soviet-air-force", shape: "patch", note: "The red star was the marking on Soviet military aircraft. This drawing is not an official badge." },
    "nkvd": { name: "NKVD, Soviet secret police", file: "intelligence" },
    "gru": { name: "Soviet military intelligence", file: "intelligence" },
    "french-army": { name: "French Army", file: "army" },
    "soe": { name: "Special Operations Executive (British)", file: "intelligence" },
    "canadian-army": { name: "Canadian Army", file: "army" },
    "australian-army": { name: "Australian Army", file: "army" },
    "australian-navy": { name: "Royal Australian Navy", file: "navy" },
    "canadian-navy": { name: "Royal Canadian Navy", file: "navy" },
    "french-navy": { name: "French Navy", file: "navy" },
    "free-french-navy": { name: "Free French Naval Forces", file: "navy" },
    "free-french": { name: "Free French Forces", file: "army" },
    "italian-navy": { name: "Royal Italian Navy", file: "navy" },
    "italian-army": { name: "Royal Italian Army", file: "army" },
    "polish-navy": { name: "Polish Navy", file: "navy" },
    "polish-army": { name: "Polish Army", file: "army" },
    "polish-cipher": { name: "Polish Cipher Bureau", file: "intelligence" },
    "spanish-nationalist-army": { name: "Nationalist army, Spain", file: "army" },
    "greek-army": { name: "Greek Army", file: "army" },
    "finnish-army": { name: "Finnish Army", file: "army" },
    "ottoman-army": { name: "Ottoman Army", file: "army" },
    "arab-army": { name: "Arab Revolt forces", file: "army" },
    "czechoslovak-army": { name: "Czechoslovak Army in exile", file: "army" },
    "danish-army": { name: "Danish Army", file: "army" },
    "danish-intelligence": { name: "Danish military intelligence", file: "intelligence" }
  },
  checks: { checked: "Checked against sources", partly: "Partly checked", open: "Not yet checked" }
};
