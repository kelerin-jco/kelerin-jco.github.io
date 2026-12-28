/* The aircraft carriers of the US Navy in the Second World War. The fields are explained in README.md, under "Add a warship". */
WWH.shipClasses({
  "us-langley": { name: "Langley", navy: "us" },
  "us-lexington": { name: "Lexington", navy: "us" },
  "us-ranger": { name: "Ranger", navy: "us" },
  "us-yorktown": { name: "Yorktown", navy: "us" },
  "us-wasp": { name: "Wasp", navy: "us" },
  "us-essex": { name: "Essex", navy: "us", aircraft: "About 90 to 100 aircraft in the war years." },
  "us-independence": { name: "Independence", navy: "us", aircraft: "Usually about 24 Hellcat fighters and 9 Avenger torpedo bombers." },
  "us-long-island": { name: "Long Island", navy: "us" },
  "us-bogue": { name: "Bogue", navy: "us", aircraft: "Up to 28 aircraft of her own, or many more as cargo." },
  "us-sangamon": { name: "Sangamon", navy: "us", aircraft: "About 30 aircraft." },
  "us-charger": { name: "Charger", navy: "us" },
  "us-casablanca": { name: "Casablanca", navy: "us", aircraft: "Up to 28 aircraft of her own, or many more as cargo." },
  "us-commencement": { name: "Commencement Bay", navy: "us", aircraft: "About 33 aircraft." },
  "us-lakes": { name: "Great Lakes training carriers", navy: "us" }
});
WWH.ships([
{
  id: "langley-cv1",
  name: "USS Langley",
  navy: "us",
  type: "carrier",
  role: "Seaplane tender, former carrier",
  cls: "us-langley",
  war: ["ww2"],
  builder: "Mare Island Navy Yard, California",
  hull: "CV-1",
  laid: "1911-10-18",
  launched: "1912-08-24",
  commissioned: "1922-03-20",
  fate: "sunk",
  fateText: "Scuttled south of Java after Japanese bombing, 27 February 1942",
  text: "America's first aircraft carrier, rebuilt from the collier Jupiter. By 1941 she was a seaplane tender, and she was lost ferrying fighters to Java.",
  carried: "As a carrier, about 30 biplanes. As a seaplane tender from 1937 she tended flying boats. On her last voyage she carried 32 Army P-40 fighters as cargo.",
  log: [
    { d: "1937-04-21", k: "s", t: "After the forward part of her flight deck was removed she returned to service as a seaplane tender, renumbered AV-3." },
    { d: "1941-12-08", k: "s", t: "Leaves Cavite in the Philippines when war begins, and moves south to Australia by way of Borneo." },
    { d: "1942-02-22", k: "s", t: "Leaves Fremantle, Australia, with P-40 fighters and their pilots, bound for Tjilatjap on Java." },
    { d: "1942-02-27", k: "d", t: "Bombers from Bali hit her five times south of Java. Sixteen of her crew are killed, and she loses way." },
    { d: "1942-02-27", k: "f", t: "Her escorts sink her so that she cannot be captured. Many of the men rescued are lost when the oiler Pecos is sunk on 1 March." }
  ],
  lost: "1942-02-27",
  losses: [
    { d: "1942-02-27", t: "Bombed south of Java", killed: "16", wounded: "not found", note: "Many of the men rescued died when the oiler Pecos was sunk on 1 March. In 1945 the Navy counted 319 dead from both ships, 288 of Langley's crew and 31 Army pilots." }
  ],
  doubt: [
    "Commissioned as the collier Jupiter on 7 April 1913. The date given here is her commissioning as a carrier."
  ],
  captains: [
    { name: "Robert Perche McConnell", from: "1942-01-13", to: "1942-02-27" }
  ],
  photo: { src: "ships/langley-cv1.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Langley_(CV-1)_underway_in_June_1927_(cropped).jpg", alt: "Photograph of the ship USS Langley", caption: "USS Langley, June 1927." },
  sources: [
    { title: "USS Langley, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/l/langley-i.html" },
    { title: "USS Langley (CV-1)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Langley_(CV-1)" }
  ]
},
{
  id: "lexington-cv2",
  name: "USS Lexington",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-lexington",
  war: ["ww2"],
  builder: "Bethlehem Steel, Fore River yard, Quincy, Massachusetts",
  hull: "CV-2",
  laid: "1921-01-08",
  launched: "1925-10-03",
  commissioned: "1927-12-14",
  fate: "sunk",
  fateText: "Sunk at the Battle of the Coral Sea, 8 May 1942",
  text: "A battlecruiser hull finished as a carrier. She was the first American fleet carrier lost in the war.",
  carried: "In May 1942: Wildcat fighters, 37 Dauntless dive bombers and 12 Devastator torpedo bombers.",
  log: [
    { d: "1941-12-07", k: "s", t: "At sea, carrying Marine dive bombers to Midway, when Pearl Harbor is attacked. She joins the search for the Japanese fleet." },
    { d: "1942-02-20", k: "b", t: "Her fighters break up a bomber attack off Bougainville. Lieutenant Edward O'Hare is credited with five bombers and receives the Medal of Honor.", one: true },
    { d: "1942-03-10", k: "b", t: "Her aircraft and Yorktown's cross New Guinea's mountains and strike Japanese shipping at Lae and Salamaua." },
    { d: "1942-05-07", k: "b", t: "Battle of the Coral Sea. Her aircraft and Yorktown's sink the light carrier Shoho." },
    { d: "1942-05-08", k: "d", t: "Two torpedoes and two bombs hit her. Fires are controlled at first, but leaking gasoline vapor explodes.", one: true },
    { d: "1942-05-08", k: "f", t: "Abandoned in the evening and sunk by torpedoes from the destroyer Phelps. 216 of her crew are killed.", one: true },
    { d: "2018-03-04", k: "s", t: "The research vessel Petrel finds her wreck in the Coral Sea.", one: true }
  ],
  lost: "1942-05-08",
  losses: [
    { d: "1942-05-08", t: "Battle of the Coral Sea", killed: "216", wounded: "not found", note: "The figure is on Wikipedia. The Navy's ship history gives none.", one: true }
  ],
  captains: [
    { name: "Frederick Carl Sherman", from: "1940-06-13", to: "1942-05-08", photo: { src: "ships/captains/frederick-sherman.jpg", url: "https://commons.wikimedia.org/wiki/File:Admiral_Frederick_C._Sherman,_USN.jpg" } }
  ],
  photo: { src: "ships/lexington-cv2.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Lexington_(CV-2)_leaving_San_Diego_on_14_October_1941_(80-G-416362).jpg", alt: "Photograph of the ship USS Lexington", caption: "USS Lexington, 14 October 1941." },
  sources: [
    { title: "USS Lexington, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/l/lexington-cv-2-iv.html" },
    { title: "USS Lexington (CV-2)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Lexington_(CV-2)" },
    { title: "USS Lexington, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2632.html" }
  ]
},
{
  id: "saratoga-cv3",
  name: "USS Saratoga",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-lexington",
  war: ["ww2"],
  builder: "New York Shipbuilding, Camden, New Jersey",
  hull: "CV-3",
  laid: "1920-09-25",
  launched: "1925-04-07",
  commissioned: "1927-11-16",
  fate: "sunk",
  fateText: "Sunk as an atomic bomb target at Bikini, 25 July 1946",
  text: "Sister of Lexington. She was torpedoed twice and badly hit off Iwo Jima, and survived the war.",
  carried: "Early 1945: 53 Hellcat fighters and 17 Avenger torpedo bombers. Earlier in the war: Wildcats, Dauntlesses and Avengers.",
  log: [
    { d: "1941-12-07", k: "s", t: "Entering San Diego to load her aircraft when Pearl Harbor is attacked. She sails as the center of a relief force for Wake Island, which is recalled." },
    { d: "1942-01-11", k: "d", t: "Torpedoed by a Japanese submarine southwest of Oahu. Six firemen are killed." },
    { d: "1942-02", to: "1942-05", k: "r", t: "Repaired and modernized at Bremerton, Washington. Her 8-inch guns are replaced." },
    { d: "1942-08-07", k: "b", t: "Covers the landings on Guadalcanal and Tulagi." },
    { d: "1942-08-24", k: "b", t: "Battle of the Eastern Solomons. Her aircraft sink the light carrier Ryujo." },
    { d: "1942-08-31", k: "d", t: "Torpedoed again, by I-26. No one is killed, but short circuits stop her. She is repaired at Pearl Harbor." },
    { d: "1943-11-05", k: "b", t: "With Princeton she raids Rabaul and damages the cruisers gathering to attack the Bougainville landing." },
    { d: "1943-11-19", k: "b", t: "Strikes Nauru during the Gilbert Islands landings." },
    { d: "1944-04-19", k: "b", t: "With the British Eastern Fleet and HMS Illustrious, strikes Sabang in the Dutch East Indies." },
    { d: "1944-05-17", k: "b", t: "Strikes Surabaya on Java with Illustrious." },
    { d: "1945-02-21", k: "d", t: "Off Iwo Jima, bombs and suicide aircraft wreck the forward flight deck. 123 of her crew are dead or missing." },
    { d: "1945-05-22", k: "r", t: "Leaves Puget Sound fully repaired, and trains pilots at Pearl Harbor until the end of the war." },
    { d: "1945-09", k: "s", t: "Carries troops home in Operation Magic Carpet." },
    { d: "1946-07-25", k: "f", t: "Sunk by the second atomic test at Bikini Atoll." }
  ],
  lost: "1946-07-25",
  losses: [
    { d: "1942-01-11", t: "Torpedoed southwest of Oahu", killed: "6", wounded: "not found" },
    { d: "1942-08-31", t: "Torpedoed by I-26", killed: "none", wounded: "12" },
    { d: "1945-02-21", t: "Off Iwo Jima", killed: "123", wounded: "192", note: "The killed include the missing." }
  ],
  doubt: [
    "The Navy's ship history names I-16 as the submarine of 11 January 1942. Newer research, followed by Wikipedia, names I-6. The Navy counts seven battle stars, Wikipedia eight."
  ],
  captains: [
    { name: "Archibald Hugh Douglas", from: "1940-06-06", to: "1942-05-12" },
    { name: "DeWitt Clinton Ramsey", from: "1942-05-12", to: "1942-09-27", photo: { src: "ships/captains/dewitt-ramsey.jpg", url: "https://commons.wikimedia.org/wiki/File:CINCPAC_ADM_Ramsey.jpg" } },
    { name: "Gerald Francis Bogan", from: "1942-09-27", to: "1943-03-29", photo: { src: "ships/captains/bogan.jpg", url: "https://commons.wikimedia.org/wiki/File:Vice_Admiral_Gerald_F._Bogan.jpg" } },
    { name: "Edgar Allen Cruise", from: "1943-03-29", to: "1943-04-07" },
    { name: "Henry Maston Mullinnix", from: "1943-04-07", to: "1943-08-22", person: "mullinnix" },
    { name: "John Howard Cassady", from: "1943-08-22", to: "1944-06-22", photo: { src: "ships/captains/cassady.jpg", url: "https://commons.wikimedia.org/wiki/File:L38-13.08.01_Admiral_John_H._Cassady.jpg" } },
    { name: "Thomas Upton Sisson", from: "1944-06-22", to: "1944-07-31" },
    { name: "Lucian Ancel Moebus", from: "1944-07-31", to: "1945-04-27" },
    { name: "Frank Akers", from: "1945-04-27", to: "1946-02-04" }
  ],
  photo: { src: "ships/saratoga-cv3.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Saratoga_(CV-3)_underway,_circa_in_1942_(80-G-K-459).jpg", alt: "Photograph of the ship USS Saratoga", caption: "USS Saratoga, about 1942." },
  sources: [
    { title: "USS Saratoga, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/saratoga-v.html" },
    { title: "USS Saratoga (CV-3)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Saratoga_(CV-3)" },
    { title: "USS Saratoga, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2633.html" }
  ]
},
{
  id: "ranger-cv4",
  name: "USS Ranger",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-ranger",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-4",
  laid: "1931-09-26",
  launched: "1933-02-25",
  commissioned: "1934-06-04",
  fate: "scrapped",
  fateText: "Sold for scrap, 31 January 1947",
  text: "The first American ship designed as a carrier from the start. Judged too small and slow for the Pacific, she fought in the Atlantic.",
  carried: "November 1942: Wildcat fighters and Dauntless dive bombers. By 1943 also Avenger torpedo bombers.",
  log: [
    { d: "1941-12-07", k: "s", t: "Returning to Norfolk from an ocean patrol to Trinidad when war begins." },
    { d: "1942-05-10", k: "s", t: "Launches Army P-40 fighters to Accra on the African coast, the first of several ferry trips to Africa." },
    { d: "1942-11-08", to: "1942-11-11", k: "b", t: "Operation Torch. The largest carrier supporting the landings in French Morocco. Her aircraft hit the French battleship Jean Bart and wreck the forward half of the destroyer leader Albatros." },
    { d: "1943-10-04", k: "b", t: "Operation Leader. Attacks German shipping at Bodo in Norway, the only American carrier strike of the war in northern European waters." },
    { d: "1944", k: "s", t: "Trains pilots, first on the East Coast and then, from the summer, at San Diego and in Hawaiian waters." },
    { d: "1946-10-18", k: "f", t: "Decommissioned at Norfolk, and sold for scrap the following January." }
  ],
  captains: [
    { name: "Alfred Eugene Montgomery", from: "1940-06-03", to: "1941-06-13", photo: { src: "ships/captains/montgomery.jpg", url: "https://commons.wikimedia.org/wiki/File:Rear_Adm._Alfred_E._Montgomery.jpg" } },
    { name: "William Keen Harrill", from: "1941-06-13", to: "1942-05-30" },
    { name: "Calvin Thornton Durgin", from: "1942-05-30", to: "1943-03-17", photo: { src: "ships/captains/durgin.jpg", url: "https://commons.wikimedia.org/wiki/File:Calvin_T._Durgin_on_USS_Makin_Island_(CVE-93),_1944-45.pg.jpg" } },
    { name: "Gordon Rowe", from: "1943-03-17", to: "1944-04-22" },
    { name: "Arthur Gavin", from: "1944-04-22", to: "1945-01-15" },
    { name: "Douglas Pollock Johnson", from: "1945-01-15", to: "1946-05-01" }
  ],
  photo: { src: "ships/ranger-cv4.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Ranger_(CV-4)_underway_at_sea_during_the_later_1930s.jpg", alt: "Photograph of the ship USS Ranger", caption: "USS Ranger, about 1938." },
  sources: [
    { title: "USS Ranger, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/r/ranger-ix.html" },
    { title: "USS Ranger (CV-4)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Ranger_(CV-4)" },
    { title: "USS Ranger, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/5512.html" }
  ]
},
{
  id: "yorktown-cv5",
  name: "USS Yorktown",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-yorktown",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-5",
  laid: "1934-05-21",
  launched: "1936-04-04",
  commissioned: "1937-09-30",
  fate: "sunk",
  fateText: "Sunk after the Battle of Midway, 7 June 1942",
  text: "Fought at the Coral Sea and Midway within one month, and was lost after disabling one Japanese carrier and drawing the attacks of another.",
  carried: "February 1942: Wildcat fighters, Dauntless dive bombers and Devastator torpedo bombers. At Midway most of her squadrons came from Saratoga.",
  log: [
    { d: "1941-12-16", k: "s", t: "Leaves Norfolk for the Pacific." },
    { d: "1942-02-01", k: "b", t: "Raids Jaluit, Makin and Mili in the Marshall and Gilbert Islands.", one: true },
    { d: "1942-03-10", k: "b", t: "Raids Lae and Salamaua in New Guinea with Lexington." },
    { d: "1942-05-04", k: "b", t: "Strikes the Japanese landing at Tulagi in three waves." },
    { d: "1942-05-08", k: "d", t: "Battle of the Coral Sea. Her bombers damage Shokaku. One bomb goes through her decks and kills or seriously wounds 66 men." },
    { d: "1942-05-27", to: "1942-05-30", k: "r", t: "Patched at Pearl Harbor in about three days so that she can sail for Midway." },
    { d: "1942-06-04", k: "b", t: "Battle of Midway. Her dive bombers sink Soryu." },
    { d: "1942-06-04", k: "d", t: "Hiryu's aircraft hit her with three bombs and later two torpedoes. The crew abandons ship." },
    { d: "1942-06-06", k: "d", t: "While a salvage party works on board, the submarine I-168 torpedoes her and sinks the destroyer Hammann alongside.", one: true },
    { d: "1942-06-07", k: "f", t: "She rolls over and sinks early in the morning. 141 of her men are killed in the battle.", one: true },
    { d: "1998-05-19", k: "s", t: "Her wreck is found by an expedition led by Robert Ballard.", one: true }
  ],
  lost: "1942-06-07",
  losses: [
    { d: "1942-05-08", t: "Battle of the Coral Sea", killed: "66 killed or badly wounded", wounded: "counted with the killed" },
    { d: "1942-06-04", to: "1942-06-07", t: "Battle of Midway", killed: "141", wounded: "not found", note: "The total is on Wikipedia. The Navy's ship history gives none.", one: true }
  ],
  captains: [
    { name: "Elliott Buckmaster", from: "1941-02-05", to: "1942-06-07", person: "buckmaster" }
  ],
  photo: { src: "ships/yorktown-cv5.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Yorktown_(CV-5)_Jul1937.jpg", alt: "Photograph of the ship USS Yorktown", caption: "USS Yorktown, 21 July 1937." },
  sources: [
    { title: "USS Yorktown, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/y/yorktown-iii.html" },
    { title: "USS Yorktown (CV-5)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Yorktown_(CV-5)" },
    { title: "USS Yorktown, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/5511.html" }
  ]
},
{
  id: "enterprise-cv6",
  name: "USS Enterprise",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-yorktown",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-6",
  laid: "1934-07-16",
  launched: "1936-10-03",
  commissioned: "1938-05-12",
  fate: "scrapped",
  fateText: "Scrapped at Kearny, New Jersey, 1958 to 1960",
  text: "The most decorated American warship of the war, with 20 battle stars. She fought in nearly every major carrier action of the Pacific war except the Coral Sea.",
  carried: "December 1941: Wildcats, Dauntlesses and Devastators. From 1943: Hellcats, Dauntlesses, then Helldivers, and Avengers. In 1945 she flew mainly night fighters and night Avengers.",
  log: [
    { d: "1941-12-07", k: "d", t: "Returning from Wake Island. Eighteen of her Dauntlesses fly into the attack on Pearl Harbor and several are shot down." },
    { d: "1941-12-10", k: "b", t: "Her aircraft sink the submarine I-70, the first large Japanese warship sunk by American aircraft in the war." },
    { d: "1942-02-01", k: "b", t: "Raids Kwajalein, Wotje and Maloelap in the Marshall Islands." },
    { d: "1942-02-24", k: "b", t: "Raids Wake Island, and Marcus Island on 4 March." },
    { d: "1942-04-18", k: "b", t: "Provides fighter cover for the Doolittle Raid on Japan." },
    { d: "1942-06-04", k: "b", t: "Battle of Midway. Her dive bombers set Kaga and Akagi on fire, and in the afternoon help to destroy Hiryu." },
    { d: "1942-08-07", k: "b", t: "Covers the landings on Guadalcanal." },
    { d: "1942-08-24", k: "d", t: "Battle of the Eastern Solomons. Three bombs hit her. 74 men are killed and 95 wounded." },
    { d: "1942-09-10", to: "1942-10-16", k: "r", t: "Repaired at Pearl Harbor." },
    { d: "1942-10-26", k: "d", t: "Battle of the Santa Cruz Islands. Two bombs hit her. 44 men are killed and 75 wounded." },
    { d: "1942-11-13", to: "1942-11-15", k: "b", t: "Naval Battle of Guadalcanal. Her aircraft help to sink the battleship Hiei and enemy transports." },
    { d: "1943-07-20", to: "1943-10", k: "r", t: "First long overhaul of the war, at Bremerton, Washington." },
    { d: "1943-11-19", k: "b", t: "Supports the landing on Makin in the Gilbert Islands." },
    { d: "1944-02-17", k: "b", t: "Raid on Truk. Her Avengers make the first night radar bombing attack from an American carrier." },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea." },
    { d: "1944-10-24", to: "1944-10-25", k: "b", t: "Battle of Leyte Gulf. Strikes the battleship Musashi and then the Japanese carriers off Cape Engano." },
    { d: "1945-01", k: "b", t: "Night operations over Luzon, Formosa and the China coast." },
    { d: "1945-02", k: "b", t: "Night fighters over Tokyo and Iwo Jima." },
    { d: "1945-03-18", k: "d", t: "Hit by a bomb off Kyushu, and two days later damaged by American anti-aircraft shells." },
    { d: "1945-04-11", k: "d", t: "Damaged by suicide aircraft off Okinawa." },
    { d: "1945-05-14", k: "d", t: "A suicide aircraft goes through the flight deck and blows the forward elevator high into the air. She leaves the war for repair at Puget Sound." },
    { d: "1945-09", k: "s", t: "Brings troops home from the Pacific and from Europe in Operation Magic Carpet." },
    { d: "1947-02-17", k: "f", t: "Decommissioned. Efforts to save her as a memorial fail, and she is sold in 1958." }
  ],
  losses: [
    { d: "1941-12-07", t: "Her aircraft over Pearl Harbor", killed: "at least 8", wounded: "2", note: "Airmen of the Dauntlesses. Some of her fighter pilots were killed that evening by American guns." },
    { d: "1942-08-24", t: "Battle of the Eastern Solomons", killed: "74", wounded: "95", note: "Four of the wounded died later." },
    { d: "1942-10-26", t: "Battle of the Santa Cruz Islands", killed: "44", wounded: "75" },
    { d: "1944-06-15", t: "Off Saipan, hit by shells from other American ships", killed: "1", wounded: "26", one: true },
    { d: "1945-03-18", t: "Off Kyushu, hit by a bomb that did not explode", killed: "1", wounded: "2", one: true },
    { d: "1945-03-20", t: "Off Japan, hit by American anti-aircraft shells", killed: "2", wounded: "not found", one: true },
    { d: "1945-04-11", t: "Off Okinawa", killed: "none", wounded: "5", one: true },
    { d: "1945-05-14", t: "Off Okinawa", killed: "14", wounded: "68", note: "One list gives 34 wounded." }
  ],
  captains: [
    { name: "George Dominic Murray", from: "1941-03-21", to: "1942-06-30", person: "murray" },
    { name: "Arthur Cayley Davis", from: "1942-06-30", to: "1942-10-21", photo: { src: "ships/captains/arthur-davis.jpg", url: "https://commons.wikimedia.org/wiki/File:Vice_Adm._Arthur_C._Davis,_USN_(cropped).jpg" } },
    { name: "Osborne Bennett Hardison", from: "1942-10-21", to: "1943-04-07" },
    { name: "Carlos Wilhelm Wieber", from: "1943-04-07", to: "1943-04-16" },
    { name: "Samuel Paul Ginder", from: "1943-04-16", to: "1943-11-07" },
    { name: "Matthias Bennett Gardner", from: "1943-11-07", to: "1944-07-10" },
    { name: "Thomas James Hamilton", from: "1944-07-10", to: "1944-07-29", photo: { src: "ships/captains/tom-hamilton.jpg", url: "https://commons.wikimedia.org/wiki/File:Tom_Hamilton_(American_football).jpg" } },
    { name: "Cato Douglass Glover, Jr.", from: "1944-07-29", to: "1944-12-14" },
    { name: "Grover Budd Hartley Hall", from: "1944-12-14", to: "1945-09-25" }
  ],
  photo: { src: "ships/enterprise-cv6.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Enterprise_(CV-6)_in_Puget_Sound,_September_1945.jpg", alt: "Photograph of the ship USS Enterprise", caption: "USS Enterprise, 13 September 1945." },
  sources: [
    { title: "USS Enterprise, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/e/enterprise-cv-6-vii.html" },
    { title: "USS Enterprise (CV-6)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Enterprise_(CV-6)" },
    { title: "USS Enterprise, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/5509.html" },
    { title: "US fleet carriers, kamikaze damage", publisher: "NavWeaps", url: "http://www.navweaps.com/index_tech/tech-042.php" }
  ]
},
{
  id: "wasp-cv7",
  name: "USS Wasp",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-wasp",
  war: ["ww2"],
  builder: "Bethlehem Steel, Fore River yard, Quincy, Massachusetts",
  hull: "CV-7",
  laid: "1936-04-01",
  launched: "1939-04-04",
  commissioned: "1940-04-25",
  fate: "sunk",
  fateText: "Torpedoed by I-19 and sunk, 15 September 1942",
  text: "A smaller carrier built to use up the tonnage left under the naval treaties. She delivered fighters to Malta before going to the Pacific.",
  carried: "Summer 1942: Wildcat fighters, Dauntless dive bombers and Avenger torpedo bombers.",
  log: [
    { d: "1941-08", k: "s", t: "Carries Army P-40 fighters to Iceland." },
    { d: "1942-04-20", k: "s", t: "Launches Spitfires to the besieged island of Malta." },
    { d: "1942-05-09", k: "s", t: "Launches a second group of Spitfires to Malta with HMS Eagle. Churchill signals: \"Who said a Wasp couldn't sting twice?\"" },
    { d: "1942-08-07", k: "b", t: "Covers the landings on Guadalcanal and Tulagi." },
    { d: "1942-09-15", k: "d", t: "Escorting a troop convoy to Guadalcanal, she is hit by torpedoes from the submarine I-19. Gasoline and ammunition explode.", one: true },
    { d: "1942-09-15", k: "f", t: "Sunk by the destroyer Lansdowne in the evening. 193 men are killed and 366 wounded.", one: true },
    { d: "2019-01-14", k: "s", t: "The research vessel Petrel finds her wreck." }
  ],
  lost: "1942-09-15",
  losses: [
    { d: "1942-09-15", t: "Torpedoed by I-19", killed: "193", wounded: "366", note: "The Navy's ship history counts 175 officers and men, and the reporter Jack Singer." }
  ],
  doubt: [
    "Accounts differ on whether two or three torpedoes hit her."
  ],
  captains: [
    { name: "John Walter Reeves, Jr.", from: "1940-04-25", to: "1942-05-31", photo: { src: "ships/captains/reeves.jpg", url: "https://commons.wikimedia.org/wiki/File:38-MCN-438_Rear_Admiral_John_W._Reeves,_Jr.jpg" } },
    { name: "Forrest Percival Sherman", from: "1942-05-31", to: "1942-09-15", photo: { src: "ships/captains/forrest-sherman.jpg", url: "https://commons.wikimedia.org/wiki/File:Forrest_P_SHerman.jpg" } }
  ],
  photo: { src: "ships/wasp-cv7.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Wasp_(CV-7)_entering_Hampton_Roads_on_26_May_1942.jpg", alt: "Photograph of the ship USS Wasp", caption: "USS Wasp, 26 May 1942." },
  sources: [
    { title: "USS Wasp, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/w/wasp-viii.html" },
    { title: "USS Wasp (CV-7)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Wasp_(CV-7)" },
    { title: "USS Wasp, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2408.html" }
  ]
},
{
  id: "hornet-cv8",
  name: "USS Hornet",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-yorktown",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-8",
  laid: "1939-09-25",
  launched: "1940-12-14",
  commissioned: "1941-10-20",
  fate: "sunk",
  fateText: "Sunk at the Battle of the Santa Cruz Islands, night of 26 to 27 October 1942",
  text: "Launched the Doolittle Raid on Japan. She was in commission for one year and six days.",
  carried: "For the Doolittle Raid, 16 Army B-25 bombers on deck. At Midway: Wildcats, Dauntlesses and Devastators. By October 1942 Avengers had replaced the Devastators.",
  log: [
    { d: "1942-04-18", k: "b", t: "Launches sixteen B-25 bombers under James Doolittle against Tokyo and other cities." },
    { d: "1942-06-04", k: "b", t: "Battle of Midway. All 15 aircraft of Torpedo Squadron 8 from the ship are shot down. One pilot, George Gay, survives." },
    { d: "1942-06-06", k: "b", t: "Her aircraft help to sink the heavy cruiser Mikuma.", one: true },
    { d: "1942-08", to: "1942-10", k: "b", t: "Covers the sea lanes to Guadalcanal, for a time as the only undamaged American carrier in the South Pacific." },
    { d: "1942-10-26", k: "d", t: "Battle of the Santa Cruz Islands. Bombs, torpedoes and two crashing aircraft leave her without power, and another torpedo ends the attempt to tow her." },
    { d: "1942-10-27", k: "f", t: "American destroyers fail to sink her. The Japanese destroyers Makigumo and Akigumo finish her with torpedoes early in the morning.", one: true },
    { d: "2019-01", k: "s", t: "The research vessel Petrel finds her wreck." }
  ],
  lost: "1942-10-27",
  losses: [
    { d: "1942-06-04", t: "Battle of Midway, a damaged fighter's guns fired on landing", killed: "5", wounded: "20", note: "The airmen lost in the battle are not included.", one: true },
    { d: "1942-10-26", to: "1942-10-27", t: "Battle of the Santa Cruz Islands", killed: "118", wounded: "not found", note: "The Navy's ship history counts 76 officers and men of the crew, 15 Marines and 27 airmen.", one: true }
  ],
  doubt: [
    "uboat.net gives 25 October 1941 for her commissioning. The Navy and Wikipedia give 20 October."
  ],
  captains: [
    { name: "Marc Andrew Mitscher", from: "1941-10-20", to: "1942-06-15", person: "mitscher" },
    { name: "Charles Perry Mason", from: "1942-06-15", to: "1942-10-27", photo: { src: "ships/captains/mason.jpg", url: "https://commons.wikimedia.org/wiki/File:Charles_P._Mason.jpg" } }
  ],
  photo: { src: "ships/hornet-cv8.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:Aft_view_of_USS_Hornet_(CV-8),_circa_in_late_1941_(NH_81313).jpg", alt: "Photograph of the ship USS Hornet", caption: "USS Hornet, late 1941." },
  sources: [
    { title: "USS Hornet, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/h/hornet-vii.html" },
    { title: "USS Hornet (CV-8)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Hornet_(CV-8)" },
    { title: "USS Hornet, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/5510.html" }
  ]
},
{
  id: "essex-cv9",
  name: "USS Essex",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-9",
  laid: "1941-04-28",
  launched: "1942-07-31",
  commissioned: "1942-12-31",
  fate: "scrapped",
  fateText: "Sold for scrap, 1975",
  text: "First of the largest class of fleet carriers ever built.",
  carried: "1943: Hellcats, Dauntlesses and Avengers of Air Group 9. In 1944 Air Group 15 under David McCampbell, the Navy's leading ace, flew Hellcats, Helldivers and Avengers.",
  log: [
    { d: "1943-08-31", k: "b", t: "Raid on Marcus Island." },
    { d: "1943-10-05", k: "b", t: "Raid on Wake Island." },
    { d: "1943-11-11", k: "b", t: "Raid on Rabaul." },
    { d: "1943-11-18", to: "1943-11-23", k: "b", t: "Supports the landing on Tarawa." },
    { d: "1944-02-17", to: "1944-02-18", k: "b", t: "Raid on Truk." },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea." },
    { d: "1944-10-24", to: "1944-10-25", k: "b", t: "Battle of Leyte Gulf. McCampbell shoots down nine aircraft in one flight on 24 October." },
    { d: "1944-11-25", k: "d", t: "A suicide aircraft hits the port edge of the flight deck among fueled aircraft. 15 men are killed and 44 wounded." },
    { d: "1945-02-16", k: "b", t: "Raids on Tokyo, then support for the landing on Iwo Jima." },
    { d: "1945-03-23", to: "1945-05-28", k: "b", t: "Off Okinawa for most of the campaign." },
    { d: "1945-07-10", to: "1945-08-15", k: "b", t: "Final strikes on Japan." },
    { d: "1973-06-01", k: "f", t: "Struck from the Navy list and later scrapped, after service in the Korean War and as an anti-submarine carrier.", one: true }
  ],
  losses: [
    { d: "1944-11-25", t: "Off Luzon", killed: "15", wounded: "44" }
  ],
  doubt: [
    "The year of scrapping is given as 1973 on Wikipedia, which is the year she was struck from the Navy list. The Navy gives her sale as 1 June 1975."
  ],
  captains: [
    { name: "Donald Bradley Duncan", from: "1942-12-31", to: "1943-11-06", photo: { src: "ships/captains/duncan.jpg", url: "https://commons.wikimedia.org/wiki/File:Donald_B_Duncan.jpg" } },
    { name: "Ralph Andrew Ofstie", from: "1943-11-06", to: "1944-08-07", photo: { src: "ships/captains/ofstie.jpg", url: "https://commons.wikimedia.org/wiki/File:Vice_Adm._Ralph_A._Ofstie_(1)_(cropped).jpg" } },
    { name: "Carlos Wilhelm Wieber", from: "1944-08-07", to: "1945-06-30" },
    { name: "Roscoe Leroy Bowman", from: "1945-06-30", to: "1945-11-01" }
  ],
  photo: { src: "ships/essex-cv9.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Essex_(CV-9)_underway_in_May_1943_(80-G-68097).jpg", alt: "Photograph of the ship USS Essex", caption: "USS Essex, May 1943." },
  sources: [
    { title: "USS Essex, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/e/essex-iv.html" },
    { title: "USS Essex (CV-9)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Essex_(CV-9)" },
    { title: "USS Essex, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2399.html" }
  ]
},
{
  id: "yorktown-cv10",
  name: "USS Yorktown",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-10",
  laid: "1941-12-01",
  launched: "1943-01-21",
  commissioned: "1943-04-15",
  fate: "surviving",
  fateText: "Museum ship at Patriots Point, Mount Pleasant, South Carolina, since 1975",
  text: "Laid down as Bon Homme Richard, and renamed after Yorktown was lost at Midway. The film The Fighting Lady (1944) was largely made on board.",
  carried: "1943: Hellcats, Dauntlesses, then Helldivers, and Avengers of Air Group 5.",
  log: [
    { d: "1943-08-31", k: "b", t: "First combat, a raid on Marcus Island." },
    { d: "1943-11-19", k: "b", t: "Strikes Jaluit and Mili during the Gilbert Islands landings.", one: true },
    { d: "1944-02-17", k: "b", t: "Raid on Truk." },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea." },
    { d: "1944-08", to: "1944-10", k: "r", t: "Overhaul at Puget Sound. She rejoins the fleet for the Philippines in November." },
    { d: "1945-01-12", k: "b", t: "Strikes shipping off Saigon and the Indochina coast." },
    { d: "1945-02-16", k: "b", t: "Raids on the Tokyo area." },
    { d: "1945-03-18", k: "d", t: "One bomb hits off Kyushu and explodes near her hull. Five men are killed and 26 wounded, and she stays in action." },
    { d: "1945-04-07", k: "b", t: "Her aircraft share in sinking the battleship Yamato and the cruiser Yahagi." },
    { d: "1945-07-10", to: "1945-08-15", k: "b", t: "Final strikes on Japan." },
    { d: "1975-10-13", k: "s", t: "Opened as a museum ship after service in the Vietnam War." }
  ],
  losses: [
    { d: "1945-03-18", t: "Off Kyushu", killed: "5", wounded: "26" }
  ],
  captains: [
    { name: "Joseph James Clark", from: "1943-04-15", to: "1944-02-10", photo: { src: "ships/captains/jj-clark.jpg", url: "https://commons.wikimedia.org/wiki/File:Admiral_Joseph_J._Clark_(cropped).jpg" } },
    { name: "Ralph Edward Jennings", from: "1944-02-10", to: "1944-09-29" },
    { name: "Thomas Selby Combs", from: "1944-09-29", to: "1945-04-23" },
    { name: "Walter Frederick Boone", from: "1945-04-23", to: "1945-11-19", photo: { src: "ships/captains/boone.jpg", url: "https://commons.wikimedia.org/wiki/File:Adm._Walter_F._Boone.jpg" } }
  ],
  photo: { src: "ships/yorktown-cv10.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Yorktown_(CV-10)_underway_during_the_Marianas_operation,_in_June_1944_(80-G-238298).jpg", alt: "Photograph of the ship USS Yorktown", caption: "USS Yorktown, June 1944." },
  sources: [
    { title: "USS Yorktown, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/y/yorktown-cv-10-iv.html" },
    { title: "USS Yorktown (CV-10)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Yorktown_(CV-10)" },
    { title: "USS Yorktown, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2400.html" },
    { title: "H-043-1: The Ship That Wouldn't Die, USS Franklin, 19 March 1945", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-043/h-043-1.html" }
  ]
},
{
  id: "intrepid-cv11",
  name: "USS Intrepid",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-11",
  laid: "1941-12-01",
  launched: "1943-04-26",
  commissioned: "1943-08-16",
  fate: "surviving",
  fateText: "Museum ship in New York City since 1982",
  text: "Hit by one torpedo and by suicide aircraft on several occasions, more than any other American carrier.",
  carried: "1944: Hellcats, Helldivers and Avengers of Air Group 18. In 1945 many Corsairs of Air Group 10.",
  log: [
    { d: "1944-01-29", to: "1944-02-02", k: "b", t: "Destroys the aircraft on Roi and Namur before the landings at Kwajalein." },
    { d: "1944-02-17", k: "d", t: "Off Truk, an aerial torpedo hits near the stern and jams her rudder. The crew rigs a sail to help steer her home." },
    { d: "1944-03", to: "1944-06", k: "r", t: "Repaired at Hunters Point, San Francisco." },
    { d: "1944-09", k: "b", t: "Strikes Peleliu and the Philippines." },
    { d: "1944-10-24", k: "b", t: "Battle of the Sibuyan Sea. Her aircraft are among those that sink the battleship Musashi." },
    { d: "1944-10-29", k: "d", t: "A suicide aircraft hits a gun position. Ten men are killed.", one: true },
    { d: "1944-11-25", k: "d", t: "Two suicide aircraft hit within minutes. 69 men are killed.", one: true },
    { d: "1945-03-18", k: "d", t: "A bomber explodes 50 feet from the ship off Kyushu." },
    { d: "1945-04-07", k: "b", t: "Her aircraft join the attack on Yamato." },
    { d: "1945-04-16", k: "d", t: "A suicide aircraft goes through the flight deck off Okinawa. Eight men are killed and 21 wounded, and she returns to San Francisco for repair." },
    { d: "1982-08", k: "s", t: "Opened as a museum on the Hudson River." }
  ],
  losses: [
    { d: "1944-02-17", t: "Torpedoed off Truk", killed: "11", wounded: "not found", one: true },
    { d: "1944-10-29", t: "Off Luzon", killed: "10", wounded: "6", note: "The Navy's ship history dates the hit 30 October." },
    { d: "1944-11-25", t: "Off Luzon", killed: "65 to 69", wounded: "not found", note: "The Navy counts 65 killed, Wikipedia 69." },
    { d: "1945-03-18", t: "Off Kyushu", killed: "2", wounded: "43", one: true },
    { d: "1945-04-16", t: "Off Okinawa", killed: "8", wounded: "21" }
  ],
  captains: [
    { name: "Thomas Lamison Sprague", from: "1943-08-16", to: "1944-03-28", photo: { src: "ships/captains/thomas-sprague.jpg", url: "https://commons.wikimedia.org/wiki/File:Thomas_L._Sprague_(cropped).jpg" } },
    { name: "Richard Kenna Gaines", from: "1944-03-28", to: "1944-05-19" },
    { name: "William Dodge Sample", from: "1944-05-19", to: "1944-05-30" },
    { name: "Joseph Francis Bolger", from: "1944-05-30", to: "1945-02-15" },
    { name: "Giles Ezra Short", from: "1945-02-15", to: "1946-01-31" }
  ],
  photo: { src: "ships/intrepid-cv11.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Intrepid_(CV-11)_operating_in_the_Philippine_Sea_in_November_1944_(NH_97468).jpg", alt: "Photograph of the ship USS Intrepid", caption: "USS Intrepid, November 1944." },
  sources: [
    { title: "USS Intrepid, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/i/intrepid-iv.html" },
    { title: "USS Intrepid (CV-11)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Intrepid_(CV-11)" },
    { title: "USS Intrepid, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2401.html" },
    { title: "H-043-1: The Ship That Wouldn't Die, USS Franklin, 19 March 1945", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-043/h-043-1.html" }
  ]
},
{
  id: "hornet-cv12",
  name: "USS Hornet",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-12",
  laid: "1942-08-03",
  launched: "1943-08-30",
  commissioned: "1943-11-29",
  fate: "surviving",
  fateText: "Museum ship at Alameda, California, since 1998",
  text: "Laid down as Kearsarge, and renamed after Hornet was lost at Santa Cruz. She was never hit by a bomb, torpedo or suicide aircraft in the war.",
  carried: "1944: Hellcats, Helldivers and Avengers of Air Group 2.",
  log: [
    { d: "1944-03-30", k: "b", t: "Strikes Palau.", one: true },
    { d: "1944-06-11", to: "1944-06-20", k: "b", t: "The Marianas campaign and the Battle of the Philippine Sea." },
    { d: "1944-10-25", k: "b", t: "Battle of Leyte Gulf. Strikes Kurita's force off Samar." },
    { d: "1945-02-16", k: "b", t: "Raids on Tokyo, then support for Iwo Jima." },
    { d: "1945-04-07", k: "b", t: "Her aircraft score the first hits on the battleship Yamato." },
    { d: "1945-06-05", k: "d", t: "A typhoon collapses about 25 feet of the forward flight deck. She returns to San Francisco for repair." },
    { d: "1998-10-17", k: "s", t: "Opens as a museum, after recovering the crews of Apollo 11 and Apollo 12 in 1969.", one: true }
  ],
  losses: [
    { d: "1945-06-05", t: "Typhoon", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Miles Rutherford Browning", from: "1943-11-29", to: "1944-05-29", person: "browning" },
    { name: "William Dodge Sample", from: "1944-05-29", to: "1944-08-09" },
    { name: "Austin Kelvin Doyle", from: "1944-08-09", to: "1945-08-01", photo: { src: "ships/captains/doyle.jpg", url: "https://commons.wikimedia.org/wiki/File:Austin_K._Doyle.jpg" } },
    { name: "Charles Randall Brown", from: "1945-08-01", to: "1946-02-14", photo: { src: "ships/captains/charles-brown.jpg", url: "https://commons.wikimedia.org/wiki/File:NH_56283-KN_Admiral_Charles_Randall_Brown,_USN.jpg" } }
  ],
  photo: { src: "ships/hornet-cv12.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Hornet_(CV-12)_underway_at_sea_on_27_March_1945_(80-G-K-14466).jpg", alt: "Photograph of the ship USS Hornet", caption: "USS Hornet, 27 March 1945." },
  sources: [
    { title: "USS Hornet, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/h/hornet-viii.html" },
    { title: "USS Hornet (CV-12)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Hornet_(CV-12)" },
    { title: "USS Hornet, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2402.html" }
  ]
},
{
  id: "franklin-cv13",
  name: "USS Franklin",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-13",
  laid: "1942-12-07",
  launched: "1943-10-14",
  commissioned: "1944-01-31",
  fate: "scrapped",
  fateText: "Sold for scrap, 27 July 1966",
  text: "The most heavily damaged American carrier to survive the war.",
  carried: "1944: Hellcats, Helldivers and Avengers of Air Group 13. In March 1945 Corsairs, Hellcats, Helldivers and Avengers of Air Group 5.",
  log: [
    { d: "1944-07", to: "1944-08", k: "b", t: "Supports the landings on Guam and Tinian." },
    { d: "1944-07-04", k: "b", t: "Strikes Iwo Jima, Chichi Jima and Haha Jima." },
    { d: "1944-10-15", k: "d", t: "A bomb hits the corner of the deck-edge elevator during attacks off Luzon. Three men are killed." },
    { d: "1944-10-24", to: "1944-10-25", k: "b", t: "Battle of Leyte Gulf. Her aircraft attack Musashi and the carriers off Cape Engano." },
    { d: "1944-10-30", k: "d", t: "A suicide aircraft goes through the flight deck. 56 men are killed and 60 wounded." },
    { d: "1944-11-28", to: "1945-02", k: "r", t: "Repaired at Puget Sound.", one: true },
    { d: "1945-03-19", k: "d", t: "About 50 miles off Japan, two bombs from a single aircraft set off the fueled and armed aircraft on her decks. She lies dead in the water, listing and on fire, but is saved." },
    { d: "1945-04-28", k: "r", t: "Reaches New York under her own power and is repaired, but never goes back to sea as a fleet carrier." },
    { d: "1966-07-27", k: "f", t: "Sold for scrap." }
  ],
  losses: [
    { d: "1944-10-13", t: "Off Formosa", killed: "1", wounded: "10", one: true },
    { d: "1944-10-15", t: "Off Luzon", killed: "3", wounded: "22 to 32", note: "The Navy counts 32 wounded, Wikipedia 22." },
    { d: "1944-10-30", t: "Off Samar", killed: "56", wounded: "60" },
    { d: "1945-03-19", t: "Off Japan", killed: "about 800", wounded: "265 to 487", note: "The Navy's ship history counts 796 killed, newer research 807. Older books give 724." }
  ],
  doubt: [
    "Deaths on 19 March 1945 are given as 724 in older books, 798 or 807 in newer counts. Wikipedia counts 924 killed in the ship's whole war. Wikipedia gives 15 September 1944 for the bomb hit of 15 October."
  ],
  captains: [
    { name: "James Marshall Shoemaker", from: "1944-01-31", to: "1944-11-07" },
    { name: "Leslie Edward Gehres", from: "1944-11-07", to: "1945-06-30", photo: { src: "ships/captains/gehres.jpg", url: "https://commons.wikimedia.org/wiki/File:Leslie_Edward_Gehres.jpg" } },
    { name: "Henry Henderson Hale", from: "1945-06-30", to: "1946-06-08" }
  ],
  photo: { src: "ships/franklin-cv13.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Franklin_(CV-13)_in_the_Elizabeth_River,_off_Norfolk,_Virginia_(USA),_21_February_1944_(80-G-224596).jpg", alt: "Photograph of the ship USS Franklin", caption: "USS Franklin, 21 February 1944." },
  sources: [
    { title: "USS Franklin, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/f/franklin-v.html" },
    { title: "USS Franklin (CV-13)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Franklin_(CV-13)" },
    { title: "USS Franklin, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2403.html" },
    { title: "H-043-1: The Ship That Wouldn't Die, USS Franklin, 19 March 1945", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-043/h-043-1.html" }
  ]
},
{
  id: "ticonderoga-cv14",
  name: "USS Ticonderoga",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-14",
  laid: "1943-02-01",
  launched: "1944-02-07",
  commissioned: "1944-05-08",
  fate: "scrapped",
  fateText: "Sold for scrap, 1 September 1974",
  text: "Laid down as Hancock. She was the first of the longer Essex ships to enter service.",
  carried: "1944: Hellcats, Helldivers and Avengers of Air Group 80.",
  log: [
    { d: "1944-11-05", to: "1944-11-06", k: "b", t: "First combat, strikes on Luzon. Her aircraft help to sink the heavy cruiser Nachi." },
    { d: "1944-12-18", k: "s", t: "Rides out the typhoon that sinks three destroyers of the Third Fleet." },
    { d: "1945-01-12", k: "b", t: "Strikes shipping off Indochina.", one: true },
    { d: "1945-01-21", k: "d", t: "Off Formosa, two suicide aircraft hit within an hour. The ship burns, and Captain Dixie Kiefer is among the many wounded." },
    { d: "1945-02", to: "1945-04", k: "r", t: "Repaired at Puget Sound." },
    { d: "1945-05-22", k: "b", t: "Back with the fast carriers for strikes on Okinawa and Kyushu." },
    { d: "1945-07-24", to: "1945-07-28", k: "b", t: "Strikes on the Japanese fleet at Kure." },
    { d: "1973-09-01", k: "f", t: "Decommissioned after service in the Vietnam War, and then sold for scrap." }
  ],
  losses: [
    { d: "1945-01-21", t: "Off Formosa", killed: "143", wounded: "202", note: "The Navy's ship history gives no total. These figures are from a published list of carrier damage.", one: true }
  ],
  doubt: [
    "The casualties of 21 January 1945 are counted differently: later lists give 143 killed and 202 wounded. The Navy's ship history says only that the second hit killed or injured another 100 men."
  ],
  captains: [
    { name: "Dixie Kiefer", from: "1944-05-08", to: "1945-01-21", person: "kiefer" },
    { name: "Harmon Vedder Briner", from: "1945-01-21", to: "1945-01-28" },
    { name: "Giles Ezra Short", from: "1945-01-28", to: "1945-02-07" },
    { name: "William Sinton", from: "1945-02-07", to: "1946-05-07" }
  ],
  photo: { src: "ships/ticonderoga-cv14.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Ticonderoga_(CV-14)_in_Hampton_Roads_on_26_June_1944.jpg", alt: "Photograph of the ship USS Ticonderoga", caption: "USS Ticonderoga, 26 June 1944." },
  sources: [
    { title: "USS Ticonderoga, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/t/ticonderoga-cv-14-iv.html" },
    { title: "USS Ticonderoga (CV-14)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Ticonderoga_(CV-14)" },
    { title: "USS Ticonderoga, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2404.html" },
    { title: "US fleet carriers, kamikaze damage", publisher: "NavWeaps", url: "http://www.navweaps.com/index_tech/tech-042.php" }
  ]
},
{
  id: "randolph-cv15",
  name: "USS Randolph",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-15",
  laid: "1943-05-10",
  launched: "1944-06-28",
  commissioned: "1944-10-09",
  fate: "scrapped",
  fateText: "Sold for scrap, 1975",
  text: "Hit at anchor in what was thought to be a safe harbor.",
  carried: "1945: Hellcats, Helldivers and Avengers of Air Group 12, later Air Group 16.",
  log: [
    { d: "1945-02-16", to: "1945-02-17", k: "b", t: "Raids on Tokyo airfields, then support for Iwo Jima." },
    { d: "1945-03-11", k: "d", t: "At anchor at Ulithi, a suicide bomber hits aft just below the flight deck. More than 25 men are killed and more than 100 wounded. The repair ship Jason mends her there." },
    { d: "1945-04-08", to: "1945-05", k: "b", t: "Strikes on Okinawa and Kyushu. She becomes flagship of Task Force 58 on 15 May." },
    { d: "1945-07-10", to: "1945-08-15", k: "b", t: "Final strikes on Japan." },
    { d: "1945-09", k: "s", t: "Brings troops home from the Mediterranean." },
    { d: "1969-02-13", k: "f", t: "Decommissioned, and later scrapped." }
  ],
  losses: [
    { d: "1945-03-11", t: "At anchor, Ulithi", killed: "25 to 27", wounded: "105 or 106" },
    { d: "1945-06-07", t: "Leyte, an American fighter crashed on deck", killed: "13", wounded: "not found", one: true }
  ],
  doubt: [
    "The Navy counts 25 killed and 106 wounded at Ulithi, Wikipedia 27 and 105. The Navy's ship history gives 29 June 1944 for her launch, one day later than Wikipedia."
  ],
  captains: [
    { name: "Felix Locke Baker", from: "1944-10-09", to: "1945-07-25" },
    { name: "Jackson Rogers Tate", from: "1945-07-25", to: "1946-09-22", photo: { src: "ships/captains/tate.jpg", url: "https://commons.wikimedia.org/wiki/File:Captain_Jackson_R._Tate,_USN,_announces_the_surrender_of_Japan_aboard_the_aircraft_carrier_USS_Randolph_(CV-15)_on_15_August_1945.jpg" } }
  ],
  photo: { src: "ships/randolph-cv15.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Randolph_(CV-15)_underway_in_Chesapeake_Bay_on_12_November_1944_(80-G-287672).jpg", alt: "Photograph of the ship USS Randolph", caption: "USS Randolph, 12 November 1944." },
  sources: [
    { title: "USS Randolph, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/r/randolph-ii.html" },
    { title: "USS Randolph (CV-15)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Randolph_(CV-15)" },
    { title: "USS Randolph, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2405.html" }
  ]
},
{
  id: "lexington-cv16",
  name: "USS Lexington",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Bethlehem Steel, Fore River yard, Quincy, Massachusetts",
  hull: "CV-16",
  laid: "1941-07-15",
  launched: "1942-09-23",
  commissioned: "1943-02-17",
  fate: "surviving",
  fateText: "Museum ship at Corpus Christi, Texas, since 1992",
  text: "Laid down as Cabot. Japanese radio reported her sunk so often that her crew called her the Blue Ghost.",
  carried: "1943: Hellcats, Dauntlesses and Avengers of Air Group 16.",
  log: [
    { d: "1943-09-18", k: "b", t: "First combat, a raid on Tarawa." },
    { d: "1943-11-23", to: "1943-11-24", k: "b", t: "Her fighters claim 29 aircraft over the Gilberts for one Hellcat lost." },
    { d: "1943-12-04", k: "d", t: "During the raid on Kwajalein a torpedo hits on the starboard side and jams her rudder. Nine men are killed and 35 wounded." },
    { d: "1943-12-22", to: "1944-02-20", k: "r", t: "Repaired at Bremerton, Washington." },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea, as flagship of Marc Mitscher." },
    { d: "1944-10-24", to: "1944-10-25", k: "b", t: "Battle of Leyte Gulf. Her aircraft help to sink Musashi, then take part in sinking Zuikaku, Chitose and Zuiho." },
    { d: "1944-11-05", k: "d", t: "A suicide aircraft wrecks part of her island. 50 men are killed and 132 wounded.", one: true },
    { d: "1945-02-16", k: "b", t: "Raids on Tokyo, then support for Iwo Jima." },
    { d: "1945-07-10", to: "1945-08-15", k: "b", t: "Final strikes on Japan." },
    { d: "1991-11-08", k: "s", t: "Decommissioned for the last time after many years as the Navy's training carrier, and preserved.", one: true }
  ],
  losses: [
    { d: "1943-12-04", t: "Torpedoed off Kwajalein", killed: "9", wounded: "35" },
    { d: "1944-11-05", t: "Off Luzon", killed: "50", wounded: "132", one: true }
  ],
  doubt: [
    "The Navy's ship history gives 26 September 1942 for her launch. Wikipedia and uboat.net give 23 September."
  ],
  captains: [
    { name: "Felix Budwell Stump", from: "1943-02-17", to: "1944-04-10", photo: { src: "ships/captains/stump.jpg", url: "https://commons.wikimedia.org/wiki/File:NH_83118_Admiral_Felix_B._Stump,_USN_(cropped).jpg" } },
    { name: "Ernest Wheeler Litch", from: "1944-04-10", to: "1945-01-30" },
    { name: "Thomas Hinckley Robbins, Jr.", from: "1945-01-30", to: "1945-11-18" }
  ],
  photo: { src: "ships/lexington-cv16.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Lexington_(CV-16)_underway_on_12_November_1943.jpg", alt: "Photograph of the ship USS Lexington", caption: "USS Lexington, 12 November 1943." },
  sources: [
    { title: "USS Lexington, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/l/lexington-cv-16-v.html" },
    { title: "USS Lexington (CV-16)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Lexington_(CV-16)" },
    { title: "USS Lexington, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2406.html" },
    { title: "USS Enterprise, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/e/enterprise-cv-6-vii.html" }
  ]
},
{
  id: "bunker-hill-cv17",
  name: "USS Bunker Hill",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Bethlehem Steel, Fore River yard, Quincy, Massachusetts",
  hull: "CV-17",
  laid: "1941-09-15",
  launched: "1942-12-07",
  commissioned: "1943-05-25",
  fate: "scrapped",
  fateText: "Sold for scrap, 1973",
  text: "Fought from Rabaul to Okinawa until two suicide aircraft hit her within a minute.",
  carried: "1943: Hellcats, Helldivers and Avengers of Air Group 17. Her Corsair squadron, VF-17, was sent ashore to the Solomons before she entered combat. In 1945 Air Group 84 flew Corsairs, Helldivers and Avengers.",
  log: [
    { d: "1943-11-11", k: "b", t: "First combat, a raid on Rabaul." },
    { d: "1943-11-20", k: "b", t: "Supports the landing on Tarawa." },
    { d: "1944-02-17", k: "b", t: "Raid on Truk." },
    { d: "1944-06-19", k: "d", t: "Battle of the Philippine Sea. Fragments of a near miss kill two men and wound more than 80." },
    { d: "1944-11", to: "1945-01", k: "r", t: "Refit at Bremerton, Washington." },
    { d: "1945-02-16", k: "b", t: "Raids on Tokyo, then support for Iwo Jima." },
    { d: "1945-04-07", k: "b", t: "Her aircraft join the attack on Yamato." },
    { d: "1945-05-11", k: "d", t: "Flagship of Marc Mitscher off Okinawa. Two suicide aircraft and their bombs set her on fire. 396 men are killed or missing and 264 wounded.", one: true },
    { d: "1945-06", k: "r", t: "Reaches Bremerton. She is repaired but never again sails as a combat carrier." },
    { d: "1973", k: "f", t: "Sold for scrap." }
  ],
  losses: [
    { d: "1944-06-19", t: "Battle of the Philippine Sea", killed: "2", wounded: "about 80", note: "The Navy's ship history counts 83 wounded." },
    { d: "1945-05-11", t: "Off Okinawa", killed: "396", wounded: "264", note: "The killed include 43 missing. The Navy's ship history gives 393 of the crew." }
  ],
  doubt: [
    "Commissioned on 25 May 1943 according to Wikipedia, 24 May according to uboat.net and other lists. Counts of the dead on 11 May 1945 range from 346 killed and 43 missing to 396 in all."
  ],
  captains: [
    { name: "John Jennings Ballentine", from: "1943-05-24", to: "1944-02-02", photo: { src: "ships/captains/ballentine.jpg", url: "https://commons.wikimedia.org/wiki/File:ADM_John_J._Ballentine.jpg" } },
    { name: "Thomas Powers Jeter", from: "1944-02-02", to: "1944-08-21" },
    { name: "Marshall Raymond Greer", from: "1944-08-21", to: "1945-02-24" },
    { name: "George Albert Seitz", from: "1945-02-24", to: "1945-08-18" }
  ],
  photo: { src: "ships/bunker-hill-cv17.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Bunker_Hill_(CV-17)_at_sea_in_1945_(NH_42373).jpg", alt: "Photograph of the ship USS Bunker Hill", caption: "USS Bunker Hill, 1945." },
  sources: [
    { title: "USS Bunker Hill, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/bunker-hill-i.html" },
    { title: "USS Bunker Hill (CV-17)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Bunker_Hill_(CV-17)" },
    { title: "USS Bunker Hill, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2407.html" }
  ]
},
{
  id: "wasp-cv18",
  name: "USS Wasp",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Bethlehem Steel, Fore River yard, Quincy, Massachusetts",
  hull: "CV-18",
  laid: "1942-03-18",
  launched: "1943-08-17",
  commissioned: "1943-11-24",
  fate: "scrapped",
  fateText: "Sold for scrap, 21 May 1973",
  text: "Laid down as Oriskany, and renamed after Wasp was lost off Guadalcanal.",
  carried: "1944: Hellcats, Helldivers and Avengers of Air Group 14. In early 1945 Air Group 86, with Corsairs.",
  log: [
    { d: "1944-05-19", k: "b", t: "First combat, a raid on Marcus Island." },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea." },
    { d: "1944-10-25", k: "b", t: "Battle of Leyte Gulf. Flies long-range strikes against Kurita's force off Samar." },
    { d: "1945-02-16", k: "b", t: "Raids on Tokyo, then support for Iwo Jima." },
    { d: "1945-03-19", k: "d", t: "Off Shikoku a 500-pound bomb goes through several decks. 101 men are killed and 269 wounded. She recovers aircraft within the hour." },
    { d: "1945-04", to: "1945-06", k: "r", t: "Repaired at Puget Sound." },
    { d: "1945-08-09", k: "b", t: "A suicide aircraft just misses her." },
    { d: "1945-08-25", k: "d", t: "A typhoon damages the forward flight deck." },
    { d: "1972-07-01", k: "f", t: "Decommissioned, and then sold for scrap." }
  ],
  losses: [
    { d: "1945-03-19", t: "Off Shikoku", killed: "101", wounded: "269", one: true },
    { d: "1945-08-25", t: "Typhoon", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Clifton Albert Frederick Sprague", from: "1943-11-24", to: "1944-07-22", photo: { src: "ships/captains/clifton-sprague.jpg", url: "https://commons.wikimedia.org/wiki/File:Clifton_Sprague.jpg" } },
    { name: "Oscar Arthur Weller", from: "1944-07-22", to: "1945-06-07" },
    { name: "Wendell Gray Switzer", from: "1945-06-07", to: "1946-03-04" }
  ],
  photo: { src: "ships/wasp-cv18.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Wasp_(CV-18)_at_sea_in_the_Western_Pacific_on_6_August_1945_(80-G-261904).jpg", alt: "Photograph of the ship USS Wasp", caption: "USS Wasp, 6 August 1945." },
  sources: [
    { title: "USS Wasp, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/w/wasp-ix.html" },
    { title: "USS Wasp (CV-18)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Wasp_(CV-18)" },
    { title: "USS Wasp, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/5690.html" },
    { title: "Attack on Kure (March 1945)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Attack_on_Kure_(March_1945)" }
  ]
},
{
  id: "hancock-cv19",
  name: "USS Hancock",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Bethlehem Steel, Fore River yard, Quincy, Massachusetts",
  hull: "CV-19",
  laid: "1943-01-26",
  launched: "1944-01-24",
  commissioned: "1944-04-15",
  fate: "scrapped",
  fateText: "Sold for scrap, 1 September 1976",
  text: "Laid down as Ticonderoga. She exchanged names with CV-14.",
  carried: "1944: Hellcats, Helldivers and Avengers of Air Group 7. In early 1945 Air Group 80, then Air Group 6.",
  log: [
    { d: "1944-10-10", k: "b", t: "First combat, strikes on Okinawa and then Formosa." },
    { d: "1944-10-25", k: "b", t: "Battle of Leyte Gulf. Strikes Kurita's force off Samar." },
    { d: "1944-11-25", k: "d", t: "Parts of a suicide aircraft shot down overhead start a fire that is soon put out." },
    { d: "1945-01-21", k: "d", t: "A returning aircraft explodes on deck. 50 men are killed and 75 injured." },
    { d: "1945-02-16", k: "b", t: "Raids on Tokyo, then support for Iwo Jima." },
    { d: "1945-04", to: "1945-06", k: "r", t: "Repaired at Pearl Harbor." },
    { d: "1945-04-07", k: "d", t: "A suicide aircraft and its bomb hit the flight deck off Okinawa. 62 men are killed and 71 wounded." },
    { d: "1945-07-10", to: "1945-08-15", k: "b", t: "Final strikes on Japan." },
    { d: "1976-01-30", k: "f", t: "Decommissioned after service in the Vietnam War, and scrapped.", one: true }
  ],
  losses: [
    { d: "1944-11-25", t: "Off Luzon", killed: "not found", wounded: "not found", note: "One list gives 15 killed. The Navy's ship history mentions no dead." },
    { d: "1945-01-21", t: "Off Formosa, one of her own aircraft exploded", killed: "50", wounded: "75" },
    { d: "1945-04-07", t: "Off Okinawa", killed: "62", wounded: "71" }
  ],
  captains: [
    { name: "Frederick Clinton Dickey", from: "1944-04-15", to: "1944-11-30" },
    { name: "Robert Ferdinand Hickey", from: "1944-11-30", to: "1945-09-07" },
    { name: "Daniel Vincent Gallery, Jr.", from: "1945-09-07", to: "1945-12-10", photo: { src: "ships/captains/gallery.jpg", url: "https://commons.wikimedia.org/wiki/File:Daniel_V._Gallery_Portrait.jpg" } }
  ],
  photo: { src: "ships/hancock-cv19.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Hancock_(CV-19)_at_Philippines,_December_1944.jpg", alt: "Photograph of the ship USS Hancock", caption: "USS Hancock, 15 December 1944." },
  sources: [
    { title: "USS Hancock, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/h/hancock-iv.html" },
    { title: "USS Hancock (CV-19)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Hancock_(CV-19)" },
    { title: "USS Hancock, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2409.html" },
    { title: "US fleet carriers, kamikaze damage", publisher: "NavWeaps", url: "http://www.navweaps.com/index_tech/tech-042.php" }
  ]
},
{
  id: "bennington-cv20",
  name: "USS Bennington",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "New York Navy Yard, Brooklyn",
  hull: "CV-20",
  laid: "1942-12-15",
  launched: "1944-02-28",
  commissioned: "1944-08-06",
  fate: "scrapped",
  fateText: "Sold for scrap, 12 January 1994",
  text: "Joined the fast carriers for the last six months of the war.",
  carried: "1945: Air Group 82, with Hellcats, Helldivers and Avengers, and two Marine Corsair squadrons.",
  log: [
    { d: "1945-02-16", k: "b", t: "First combat, raids on the Tokyo area, then support for Iwo Jima." },
    { d: "1945-03-18", k: "b", t: "Strikes on Kyushu before the Okinawa landings." },
    { d: "1945-04-07", k: "b", t: "Her aircraft claim torpedo hits on Yamato." },
    { d: "1945-06-05", k: "d", t: "A typhoon damages her forward flight deck. She is repaired at Leyte." },
    { d: "1945-07-10", to: "1945-08-15", k: "b", t: "Final strikes on Japan." },
    { d: "1970-01-15", k: "f", t: "Decommissioned, and scrapped in the 1990s." }
  ],
  losses: [
    { d: "1945-06-05", t: "Typhoon", killed: "not found", wounded: "not found" },
    { d: "1954-05-26", t: "After the war, an explosion off Rhode Island", killed: "103", wounded: "more than 200" }
  ],
  doubt: [
    "The Navy's ship history gives 26 February 1944 for her launch. Wikipedia gives 28 February."
  ],
  captains: [
    { name: "James Bennett Sykes", from: "1944-08-06", to: "1945-06-30" },
    { name: "Boynton Lewis Braun", from: "1945-06-30", to: "1946-07-08" }
  ],
  photo: { src: "ships/bennington-cv20.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Bennington_(CV-20)_underway_at_sea_on_20_October_1944.jpg", alt: "Photograph of the ship USS Bennington", caption: "USS Bennington, 20 October 1944." },
  sources: [
    { title: "USS Bennington, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/bennington-ii.html" },
    { title: "USS Bennington (CV-20)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Bennington_(CV-20)" },
    { title: "USS Bennington, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2410.html" }
  ]
},
{
  id: "boxer-cv21",
  name: "USS Boxer",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Newport News Shipbuilding, Virginia",
  hull: "CV-21",
  laid: "1943-09-13",
  launched: "1944-12-14",
  commissioned: "1945-04-16",
  fate: "scrapped",
  fateText: "Sold for scrap, February 1971",
  text: "Commissioned in April 1945, but too late to see combat in the Second World War.",
  carried: "Designed for about 90 to 100 aircraft of the usual Essex-class types.",
  log: [
    { d: "1945-08", k: "s", t: "Still working up when Japan surrenders. She joins the Pacific Fleet and serves off occupied Japan." },
    { d: "1969-12-01", k: "f", t: "Decommissioned, after service in the Korean War and as a helicopter ship." }
  ],
  captains: [
    { name: "Donald Francis Smith", from: "1945-04-16", to: "1946-06-03" }
  ],
  photo: { src: "ships/boxer-cv21.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Boxer_(CV-21)_at_sea_c1945.jpg", alt: "Photograph of the ship USS Boxer", caption: "USS Boxer, about 1945." },
  sources: [
    { title: "USS Boxer, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/boxer-v.html" },
    { title: "USS Boxer (CV-21)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Boxer_(CV-21)" },
    { title: "USS Boxer, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2411.html" }
  ]
},
{
  id: "bon-homme-richard-cv31",
  name: "USS Bon Homme Richard",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "New York Navy Yard, Brooklyn",
  hull: "CV-31",
  laid: "1943-02-01",
  launched: "1944-04-29",
  commissioned: "1944-11-26",
  fate: "scrapped",
  fateText: "Sold for scrap, 1992",
  text: "Served as a night carrier in the last weeks of the war.",
  carried: "1945: Night Air Group 91, with Hellcat night fighters and night Avengers.",
  log: [
    { d: "1945-06-06", k: "b", t: "Joins the fast carriers off Okinawa." },
    { d: "1945-07-02", to: "1945-08-15", k: "b", t: "Night fighter patrols and strikes over Japan." },
    { d: "1945-09", k: "s", t: "Brings troops home from the Pacific." },
    { d: "1971-07-02", k: "f", t: "Decommissioned after service in Korea and Vietnam, and later scrapped." }
  ],
  captains: [
    { name: "Adrian Ogle Rule, Jr.", from: "1944-11-26", to: "1945-08-23" },
    { name: "Harold Foster Fick", from: "1945-08-23", to: "1946-02-28" }
  ],
  photo: { src: "ships/bon-homme-richard-cv31.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Bon_Homme_Richard_(CV-31)_anchored_in_New_York_harbor_on_9_January_1945.jpg", alt: "Photograph of the ship USS Bon Homme Richard", caption: "USS Bon Homme Richard, 9 January 1945." },
  sources: [
    { title: "USS Bon Homme Richard, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/bon-homme-richard-ii.html" },
    { title: "USS Bon Homme Richard (CV-31)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Bon_Homme_Richard_(CV-31)" },
    { title: "USS Bon Homme Richard, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2415.html" }
  ]
},
{
  id: "antietam-cv36",
  name: "USS Antietam",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Philadelphia Navy Yard",
  hull: "CV-36",
  laid: "1943-03-15",
  launched: "1944-08-20",
  commissioned: "1945-01-28",
  fate: "scrapped",
  fateText: "Sold for scrap, 28 February 1974",
  text: "On her way to the war zone when Japan surrendered.",
  carried: "Designed for about 90 to 100 aircraft of the usual Essex-class types.",
  log: [
    { d: "1945-08-15", k: "s", t: "Three days out of Pearl Harbor when the fighting ends. She supports the occupation of Japan, North China, Manchuria and Korea." },
    { d: "1963-05-08", k: "f", t: "Decommissioned. In 1952 she had been the first carrier fitted with an angled flight deck." }
  ],
  captains: [
    { name: "James Robert Tague", from: "1945-01-28", to: "1945-11-05" }
  ],
  photo: { src: "ships/antietam-cv36.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Antietam_(CV-36)_off_Philadelphia_Navy_Yard_1945.jpg", alt: "Photograph of the ship USS Antietam", caption: "USS Antietam, 2 March 1945." },
  sources: [
    { title: "USS Antietam, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/a/antietam-ii.html" },
    { title: "USS Antietam (CV-36)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Antietam_(CV-36)" },
    { title: "USS Antietam, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/5502.html" }
  ]
},
{
  id: "shangri-la-cv38",
  name: "USS Shangri-La",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Norfolk Navy Yard, Virginia",
  hull: "CV-38",
  laid: "1943-01-15",
  launched: "1944-02-24",
  commissioned: "1944-09-15",
  fate: "scrapped",
  fateText: "Sold for scrap, 9 August 1988",
  text: "Named after President Roosevelt's joke that the Doolittle raiders had come from Shangri-La, the hidden valley in a novel.",
  carried: "1945: Air Group 85, with Corsairs, Hellcats, Helldivers and Avengers.",
  log: [
    { d: "1945-04-25", k: "b", t: "First strike of the war, against Okino Daito Jima." },
    { d: "1945-06-02", to: "1945-06-08", k: "b", t: "Strikes on Kyushu." },
    { d: "1945-07-10", to: "1945-08-15", k: "b", t: "Final strikes on Japan, among them the battleship Nagato at Yokosuka and the fleet at Kure." },
    { d: "1971-07-30", k: "f", t: "Decommissioned after service in the Vietnam War, and scrapped in 1988." }
  ],
  captains: [
    { name: "James Duke Barner", from: "1944-09-15", to: "1945-07-16" },
    { name: "Richard Francis Whitehead", from: "1945-07-16", to: "1945-11-26" }
  ],
  photo: { src: "ships/shangri-la-cv38.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Shangri-La_(CV-38)_underway_in_the_Pacific_Ocean,_17_August_1946_(80-G-278827).jpg", alt: "Photograph of the ship USS Shangri-La", caption: "USS Shangri-La, 17 August 1946." },
  sources: [
    { title: "USS Shangri-La, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/shangri-la.html" },
    { title: "USS Shangri-La", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Shangri-La" },
    { title: "USS Shangri-La, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/5504.html" }
  ]
},
{
  id: "lake-champlain-cv39",
  name: "USS Lake Champlain",
  navy: "us",
  type: "carrier",
  role: "Fleet carrier",
  cls: "us-essex",
  war: ["ww2"],
  builder: "Norfolk Navy Yard, Virginia",
  hull: "CV-39",
  laid: "1943-03-15",
  launched: "1944-11-02",
  commissioned: "1945-06-03",
  fate: "scrapped",
  fateText: "Sold for scrap, 28 April 1972",
  text: "Commissioned in June 1945, but too late to see combat in the Second World War.",
  carried: "Designed for about 90 to 100 aircraft of the usual Essex-class types.",
  log: [
    { d: "1945-10", k: "s", t: "Brings troops home from Europe in Operation Magic Carpet." },
    { d: "1945-11-26", k: "s", t: "Crosses from Gibraltar to Hampton Roads in 4 days, 8 hours and 51 minutes, a record at the time." },
    { d: "1966-05-02", k: "f", t: "Decommissioned, after service in the Korean War and as an anti-submarine carrier." }
  ],
  captains: [
    { name: "Logan Carlisle Ramsey", from: "1945-06-03" }
  ],
  photo: { src: "ships/lake-champlain-cv39.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Lake_Champlain_(CV-39)_underway_at_sea_on_23_June_1945_(80-G-265465).jpg", alt: "Photograph of the ship USS Lake Champlain", caption: "USS Lake Champlain, 23 June 1945." },
  sources: [
    { title: "USS Lake Champlain, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/l/lake-champlain-ii.html" },
    { title: "USS Lake Champlain (CV-39)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Lake_Champlain_(CV-39)" },
    { title: "USS Lake Champlain, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/5506.html" }
  ]
},
{
  id: "independence-cvl22",
  name: "USS Independence",
  navy: "us",
  type: "carrier",
  role: "Light carrier",
  cls: "us-independence",
  war: ["ww2"],
  builder: "New York Shipbuilding, Camden, New Jersey",
  hull: "CVL-22",
  laid: "1941-05-01",
  launched: "1942-08-22",
  commissioned: "1943-01-14",
  fate: "sunk",
  fateText: "Scuttled off California after the Bikini tests, 29 January 1951",
  text: "First of nine light carriers built on cruiser hulls. Later she was the fleet's first full night carrier.",
  carried: "1943: Hellcats and Avengers. From August 1944 Night Air Group 41, with radar-equipped Hellcats and Avengers.",
  log: [
    { d: "1943-08-31", k: "b", t: "Raid on Marcus Island, and on Wake Island on 5 October." },
    { d: "1943-11-11", k: "b", t: "Raid on Rabaul." },
    { d: "1943-11-20", k: "d", t: "Off Tarawa a torpedo from a Japanese aircraft hits the starboard quarter and does serious damage. 17 men are killed and 43 wounded." },
    { d: "1944-01-02", to: "1944-07", k: "r", t: "Repaired at San Francisco." },
    { d: "1944-10-24", to: "1944-10-25", k: "b", t: "Battle of Leyte Gulf. Her night aircraft shadow the Japanese fleets." },
    { d: "1945-03-30", to: "1945-06-10", k: "b", t: "Off Okinawa." },
    { d: "1945-07", to: "1945-08", k: "b", t: "Final strikes on Japan." },
    { d: "1946-07", k: "s", t: "Used as a target in both atomic tests at Bikini, and survives them." },
    { d: "1951-01-29", k: "f", t: "Sunk near the Farallon Islands. The wreck was surveyed in 2015 and 2016." }
  ],
  lost: "1951-01-29",
  losses: [
    { d: "1943-11-20", t: "Torpedoed off Tarawa", killed: "17", wounded: "43" },
    { d: "1944-12-18", t: "Typhoon", killed: "1", wounded: "none", one: true }
  ],
  doubt: [
    "The Navy's history dates the Marcus Island raid 1 September, other ships' histories 31 August."
  ],
  captains: [
    { name: "George Richardson Fairlamb, Jr.", from: "1943-01-14", to: "1943-09-27" },
    { name: "Rudolf Lincoln Johnson", from: "1943-09-27", to: "1944-07-26" },
    { name: "Edward Coyle Ewen", from: "1944-07-26", to: "1945-03-06" },
    { name: "Nolan Martin Kindell", from: "1945-03-06", to: "1946-08-28" }
  ],
  photo: { src: "ships/independence-cvl22.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Independence_(CVL-22)_in_San_Francisco_Bay_on_15_July_1943_(80-G-74436).jpg", alt: "Photograph of the ship USS Independence", caption: "USS Independence, 15 July 1943." },
  sources: [
    { title: "USS Independence, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/i/independence-iv.html" },
    { title: "USS Independence (CVL-22)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Independence_(CVL-22)" },
    { title: "USS Independence, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2530.html" },
    { title: "Personnel Casualties Suffered by Third Fleet, 17-18 December 1944", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/p/pacific-typhoon-18-december-1944/personnel-casualties-suffered-by-third-fleet-17-18-december-1944-compiled-from-official-sources.html" },
    { title: "USS Bunker Hill, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/bunker-hill-i.html" }
  ]
},
{
  id: "princeton-cvl23",
  name: "USS Princeton",
  navy: "us",
  type: "carrier",
  role: "Light carrier",
  cls: "us-independence",
  war: ["ww2"],
  builder: "New York Shipbuilding, Camden, New Jersey",
  hull: "CVL-23",
  laid: "1941-06-02",
  launched: "1942-10-18",
  commissioned: "1943-02-25",
  fate: "sunk",
  fateText: "Sunk in the Battle of Leyte Gulf, 24 October 1944",
  text: "The last American fast carrier lost in the war.",
  carried: "October 1944: Hellcats and Avengers of Air Group 27.",
  log: [
    { d: "1943-09-18", k: "b", t: "Raids on Tarawa and Makin." },
    { d: "1943-11-05", k: "b", t: "With Saratoga, raids Rabaul, and again on 11 November." },
    { d: "1944-02", k: "b", t: "Supports the Marshall Islands landings at Eniwetok." },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea." },
    { d: "1944-10-24", k: "d", t: "One bomb from a dive bomber goes through the flight deck and starts fires among armed torpedo bombers. After more than five hours her after magazine explodes, and debris kills hundreds of men on the cruiser Birmingham alongside.", one: true },
    { d: "1944-10-24", k: "f", t: "Sunk by torpedoes from the cruiser Reno. 108 of her crew are lost, among them Commander Harwood, who led the firefighters. 1,361 are rescued.", one: true }
  ],
  lost: "1944-10-24",
  losses: [
    { d: "1944-10-24", t: "Battle of Leyte Gulf", killed: "108", wounded: "not found", note: "On the cruiser Birmingham alongside, 233 men were killed by the Navy's count." }
  ],
  doubt: [
    "The dead on Birmingham are given as 241 on Wikipedia, and as 229 or 233 in other accounts."
  ],
  captains: [
    { name: "George Raymond Henderson", from: "1943-02-25", to: "1944-02-07" },
    { name: "William Houck Buracker", from: "1944-02-07", to: "1944-10-24" }
  ],
  photo: { src: "ships/princeton-cvl23.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Princeton_(CVL-23)_underway_in_Puget_Sound_on_3_January_1944_(NH_95651).jpg", alt: "Photograph of the ship USS Princeton", caption: "USS Princeton, 3 January 1944." },
  sources: [
    { title: "USS Princeton, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/p/princeton-iv.html" },
    { title: "USS Princeton (CVL-23)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Princeton_(CVL-23)" },
    { title: "USS Princeton, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2531.html" }
  ]
},
{
  id: "belleau-wood-cvl24",
  name: "USS Belleau Wood",
  navy: "us",
  type: "carrier",
  role: "Light carrier",
  cls: "us-independence",
  war: ["ww2"],
  builder: "New York Shipbuilding, Camden, New Jersey",
  hull: "CVL-24",
  laid: "1941-08-11",
  launched: "1942-12-06",
  commissioned: "1943-03-31",
  fate: "scrapped",
  fateText: "Sold for scrap, 21 November 1960",
  text: "Served with the fast carriers from the Gilberts to the surrender.",
  carried: "1943: Hellcats and Avengers of Air Group 24.",
  log: [
    { d: "1943-09-18", k: "b", t: "Raid on Tarawa." },
    { d: "1943-11", k: "b", t: "Supports the Gilbert Islands landings." },
    { d: "1944-02-17", k: "b", t: "Raid on Truk." },
    { d: "1944-06-20", k: "b", t: "Battle of the Philippine Sea. Her Avengers hit the carrier Hiyo with a torpedo, and Hiyo sinks." },
    { d: "1944-10-24", to: "1944-10-25", k: "b", t: "Battle of Leyte Gulf." },
    { d: "1944-10-30", k: "d", t: "A suicide aircraft crashes on the after flight deck among 11 aircraft. 92 men are killed or missing." },
    { d: "1944-11-29", to: "1945-01", k: "r", t: "Repaired at Hunters Point, San Francisco." },
    { d: "1945-02-16", k: "b", t: "Raids on Tokyo, then support for Iwo Jima." },
    { d: "1945-07-10", to: "1945-08-15", k: "b", t: "Final strikes on Japan." },
    { d: "1953", k: "s", t: "Lent to France, where she serves as Bois Belleau until 1960." }
  ],
  losses: [
    { d: "1944-10-30", t: "Off Samar", killed: "92", wounded: "97", note: "One list gives 54 wounded." }
  ],
  doubt: [
    "Wikipedia and most lists count 92 dead on 30 October 1944. The number of wounded is given as 54 or 97."
  ],
  captains: [
    { name: "Alfred Melville Pride", from: "1943-03-31", to: "1944-04-12", photo: { src: "ships/captains/pride.jpg", url: "https://commons.wikimedia.org/wiki/File:Alfred_M._Pride.jpeg" } },
    { name: "John Perry", from: "1944-04-12", to: "1945-01-26" },
    { name: "William Gosnell Tomlinson", from: "1945-01-26", to: "1945-12-15" }
  ],
  photo: { src: "ships/belleau-wood-cvl24.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Belleau_Wood_(CVL-24)_underway_on_22_December_1943_(NH_97269).jpg", alt: "Photograph of the ship USS Belleau Wood", caption: "USS Belleau Wood, 22 December 1943." },
  sources: [
    { title: "USS Belleau Wood, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/belleau-wood-cv-24-i.html" },
    { title: "USS Belleau Wood (CVL-24)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Belleau_Wood_(CVL-24)" },
    { title: "USS Belleau Wood, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2532.html" },
    { title: "US fleet carriers, kamikaze damage", publisher: "NavWeaps", url: "http://www.navweaps.com/index_tech/tech-042.php" }
  ]
},
{
  id: "cowpens-cvl25",
  name: "USS Cowpens",
  navy: "us",
  type: "carrier",
  role: "Light carrier",
  cls: "us-independence",
  war: ["ww2"],
  builder: "New York Shipbuilding, Camden, New Jersey",
  hull: "CVL-25",
  laid: "1941-11-17",
  launched: "1943-01-17",
  commissioned: "1943-05-28",
  fate: "scrapped",
  fateText: "Sold for scrap, 1960",
  text: "Called the Mighty Moo by her crew. She was the first American carrier to enter Tokyo Bay.",
  carried: "1943: Hellcats and Avengers of Air Group 25. From autumn 1944 Air Group 22.",
  log: [
    { d: "1943-10-05", k: "b", t: "First combat, a raid on Wake Island." },
    { d: "1943-11", k: "b", t: "Supports the Gilbert Islands landings, and then the Marshalls." },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea." },
    { d: "1944-10-10", to: "1944-10-14", k: "b", t: "Strikes on Okinawa and Formosa, then covers the damaged cruisers Canberra and Houston." },
    { d: "1944-10-25", k: "b", t: "Battle of Leyte Gulf." },
    { d: "1944-12-18", k: "d", t: "A typhoon washes aircraft overboard. One man is lost." },
    { d: "1945-02-16", k: "b", t: "Raids on Tokyo, then support for Iwo Jima." },
    { d: "1945-08-30", k: "s", t: "Enters Tokyo Bay with the occupation forces." },
    { d: "1947-01-13", k: "f", t: "Decommissioned, and sold for scrap in 1960." }
  ],
  losses: [
    { d: "1944-12-18", t: "Typhoon", killed: "1", wounded: "none" }
  ],
  captains: [
    { name: "Robert Perche McConnell", from: "1943-05-28", to: "1944-05-15" },
    { name: "Herbert Watson Taylor, Jr.", from: "1944-05-15", to: "1944-11-24" },
    { name: "George Harbord de Baun", from: "1944-11-24", to: "1945-09-10" },
    { name: "Herbert Spencer Duckworth", from: "1945-09-10", to: "1945-12-13" }
  ],
  photo: { src: "ships/cowpens-cvl25.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Cowpens_(CVL-25)_at_sea_on_31_August_1944.jpg", alt: "Photograph of the ship USS Cowpens", caption: "USS Cowpens, 31 August 1944." },
  sources: [
    { title: "USS Cowpens, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/cowpens.html" },
    { title: "USS Cowpens (CVL-25)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Cowpens_(CVL-25)" },
    { title: "USS Cowpens, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2533.html" },
    { title: "Personnel Casualties Suffered by Third Fleet, 17-18 December 1944", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/p/pacific-typhoon-18-december-1944/personnel-casualties-suffered-by-third-fleet-17-18-december-1944-compiled-from-official-sources.html" }
  ]
},
{
  id: "monterey-cvl26",
  name: "USS Monterey",
  navy: "us",
  type: "carrier",
  role: "Light carrier",
  cls: "us-independence",
  war: ["ww2"],
  builder: "New York Shipbuilding, Camden, New Jersey",
  hull: "CVL-26",
  laid: "1941-12-29",
  launched: "1943-02-28",
  commissioned: "1943-06-17",
  fate: "scrapped",
  fateText: "Sold for scrap, May 1971",
  text: "The ship on which future President Gerald Ford served.",
  carried: "1943: Hellcats and Avengers of Air Group 30. In 1944 Air Group 28.",
  log: [
    { d: "1943-11-19", k: "b", t: "Supports the landing on Makin in the Gilbert Islands." },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea." },
    { d: "1944-10-24", to: "1944-10-25", k: "b", t: "Battle of Leyte Gulf." },
    { d: "1944-12-18", k: "d", t: "In a typhoon, aircraft break loose and start fires on the hangar deck." },
    { d: "1945-01", k: "r", t: "Overhauled at Bremerton, Washington." },
    { d: "1945-05-09", to: "1945-06-01", k: "b", t: "Off Okinawa." },
    { d: "1945-07-01", to: "1945-08-15", k: "b", t: "Final strikes on Japan." },
    { d: "1956-01-16", k: "f", t: "Decommissioned after years as a training ship, and sold in 1971." }
  ],
  losses: [
    { d: "1944-12-18", t: "Typhoon and hangar fire", killed: "3", wounded: "34", one: true }
  ],
  captains: [
    { name: "Lester Thomas Hundt", from: "1943-06-17", to: "1944-04-10" },
    { name: "Stuart Howe Ingersoll", from: "1944-04-10", to: "1945-01-28", photo: { src: "ships/captains/ingersoll.jpg", url: "https://commons.wikimedia.org/wiki/File:80-G-1029988_Vice_Admiral_Stuart_Howe_Ingersoll,_USN_(cropped).jpg" } },
    { name: "Frank Blake Miller", from: "1945-01-28", to: "1945-03-20" },
    { name: "John Ballachey Lyon", from: "1945-03-20", to: "1946-02-11" }
  ],
  photo: { src: "ships/monterey-cvl26.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Monterey_(CVL-26)_in_Gulf_of_Mexico.jpg", alt: "Photograph of the ship USS Monterey", caption: "USS Monterey, 28 August 1951." },
  sources: [
    { title: "USS Monterey, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/m/monterey-iii.html" },
    { title: "USS Monterey (CVL-26)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Monterey_(CVL-26)" },
    { title: "USS Monterey, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2534.html" },
    { title: "Personnel Casualties Suffered by Third Fleet, 17-18 December 1944", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/p/pacific-typhoon-18-december-1944/personnel-casualties-suffered-by-third-fleet-17-18-december-1944-compiled-from-official-sources.html" }
  ]
},
{
  id: "langley-cvl27",
  name: "USS Langley",
  navy: "us",
  type: "carrier",
  role: "Light carrier",
  cls: "us-independence",
  war: ["ww2"],
  builder: "New York Shipbuilding, Camden, New Jersey",
  hull: "CVL-27",
  laid: "1942-04-11",
  launched: "1943-05-22",
  commissioned: "1943-08-31",
  fate: "scrapped",
  fateText: "Scrapped in 1964",
  text: "Named after the first American carrier.",
  carried: "1944: Hellcats and Avengers of Air Group 32. From late 1944 Air Group 44.",
  log: [
    { d: "1944-01-29", to: "1944-02-06", k: "b", t: "First combat, raids on Wotje and Taroa for the landings at Kwajalein." },
    { d: "1944-04-29", k: "b", t: "Raid on Truk." },
    { d: "1944-06-19", k: "b", t: "Battle of the Philippine Sea." },
    { d: "1944-10-24", to: "1944-10-25", k: "b", t: "Battle of Leyte Gulf. Her aircraft share in sinking Zuiho and Zuikaku." },
    { d: "1945-01-21", k: "d", t: "A small bomb hits the forward flight deck off Formosa. Three men are killed.", one: true },
    { d: "1945-02-10", to: "1945-03-18", k: "b", t: "Raids on Tokyo and support for Iwo Jima." },
    { d: "1945-04", to: "1945-05-11", k: "b", t: "Off Okinawa and Kyushu." },
    { d: "1951", k: "s", t: "Lent to France, where she serves as La Fayette until 1963." }
  ],
  losses: [
    { d: "1945-01-21", t: "Off Formosa", killed: "3", wounded: "not found", one: true }
  ],
  captains: [
    { name: "Wallace Myron Dillon", from: "1943-08-31", to: "1944-09-27" },
    { name: "John Fred Wegforth", from: "1944-09-27", to: "1945-08-10" },
    { name: "Herbert Edward Regan", from: "1945-08-10", to: "1946-01-15" }
  ],
  photo: { src: "ships/langley-cvl27.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Langley_(CVL-27)_underway_off_Cape_Henry_on_6_October_1943_(80-G-87113).jpg", alt: "Photograph of the ship USS Langley", caption: "USS Langley, 6 October 1943." },
  sources: [
    { title: "USS Langley, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/l/langley-cvl-27-ii.html" },
    { title: "USS Langley (CVL-27)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Langley_(CVL-27)" },
    { title: "USS Langley, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2535.html" }
  ]
},
{
  id: "cabot-cvl28",
  name: "USS Cabot",
  navy: "us",
  type: "carrier",
  role: "Light carrier",
  cls: "us-independence",
  war: ["ww2"],
  builder: "New York Shipbuilding, Camden, New Jersey",
  hull: "CVL-28",
  laid: "1942-03-16",
  launched: "1943-04-04",
  commissioned: "1943-07-24",
  fate: "scrapped",
  fateText: "Scrapped at Brownsville, Texas, 2002",
  text: "The last of the light carriers to exist. She served in the Spanish Navy until 1989.",
  carried: "1944: Hellcats and Avengers of Air Group 31. From 6 October 1944 Air Group 29.",
  log: [
    { d: "1944-02-04", k: "b", t: "First combat, strikes on Roi and Namur in the Marshalls." },
    { d: "1944-02-16", k: "b", t: "Raid on Truk." },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea." },
    { d: "1944-10", k: "b", t: "Protects the damaged cruisers Canberra and Houston off Formosa." },
    { d: "1944-10-25", to: "1944-10-26", k: "b", t: "Battle of Leyte Gulf." },
    { d: "1944-11-25", k: "d", t: "A suicide aircraft hits the port side of the flight deck and another crashes close by. 62 men are killed or wounded." },
    { d: "1945-02-16", k: "b", t: "Raids on Tokyo, then support for Iwo Jima." },
    { d: "1945-04-07", k: "b", t: "Her aircraft join the attack on Yamato." },
    { d: "1967-08-30", k: "s", t: "Lent to Spain as Dedalo, and sold to Spain in 1972." },
    { d: "2002", k: "f", t: "Broken up after attempts to make her a museum fail." }
  ],
  losses: [
    { d: "1944-11-25", t: "Off Luzon", killed: "62 killed or wounded", wounded: "counted with the killed" }
  ],
  doubt: [
    "The dead of 25 November 1944 are often given as 36. The Navy gives 62 killed and wounded together."
  ],
  captains: [
    { name: "Malcolm Francis Schoeffel", from: "1943-07-24", to: "1944-05-05" },
    { name: "Stanley John Michael", from: "1944-05-05", to: "1945-02-06" },
    { name: "Walton Wiley Smith", from: "1945-02-06", to: "1945-12-18" }
  ],
  photo: { src: "ships/cabot-cvl28.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Cabot_(CVL-28)_underway_at_sea,_26_July_1945_(80-G-262768).jpg", alt: "Photograph of the ship USS Cabot", caption: "USS Cabot, 26 July 1945." },
  sources: [
    { title: "USS Cabot, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/cabot-ii.html" },
    { title: "USS Cabot (CVL-28)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Cabot_(CVL-28)" },
    { title: "USS Cabot, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2536.html" }
  ]
},
{
  id: "bataan-cvl29",
  name: "USS Bataan",
  navy: "us",
  type: "carrier",
  role: "Light carrier",
  cls: "us-independence",
  war: ["ww2"],
  builder: "New York Shipbuilding, Camden, New Jersey",
  hull: "CVL-29",
  laid: "1942-08-31",
  launched: "1943-08-01",
  commissioned: "1943-11-17",
  fate: "scrapped",
  fateText: "Sold for scrap, 19 June 1961",
  text: "The first American carrier named after a battle of the war then being fought.",
  carried: "1944: Hellcats and Avengers of Air Group 50. In 1945 Air Group 47.",
  log: [
    { d: "1944-04-21", k: "b", t: "First combat, strikes supporting the landings at Hollandia, New Guinea." },
    { d: "1944-04-29", k: "b", t: "Raid on Truk." },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea." },
    { d: "1944-07", to: "1944-08", k: "r", t: "Goes home with a broken forward elevator, and is overhauled at Hunters Point." },
    { d: "1945-03-18", k: "b", t: "Strikes on Kyushu, then Okinawa." },
    { d: "1945-04-07", k: "b", t: "Her aircraft join the attack on Yamato." },
    { d: "1945-04-18", k: "b", t: "Her aircraft help to sink the submarine I-56 near Okinawa." },
    { d: "1945-07-10", to: "1945-08-15", k: "b", t: "Final strikes on Japan." },
    { d: "1954-04-09", k: "f", t: "Decommissioned after service in the Korean War, and later sold." }
  ],
  captains: [
    { name: "Valentine Hixon Schaeffer", from: "1943-11-17", to: "1944-08-26" },
    { name: "John Postell Heath", from: "1944-08-26", to: "1945-06-05" },
    { name: "Ward Carr Gilbert", from: "1945-06-05", to: "1946-03-22" }
  ],
  photo: { src: "ships/bataan-cvl29.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Bataan_(CVL-29)_in_the_Delaware_River_on_2_March_1944.jpg", alt: "Photograph of the ship USS Bataan", caption: "USS Bataan, 2 March 1944." },
  sources: [
    { title: "USS Bataan, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/bataan-i.html" },
    { title: "USS Bataan (CVL-29)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Bataan_(CVL-29)" },
    { title: "USS Bataan, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2537.html" }
  ]
},
{
  id: "san-jacinto-cvl30",
  name: "USS San Jacinto",
  navy: "us",
  type: "carrier",
  role: "Light carrier",
  cls: "us-independence",
  war: ["ww2"],
  builder: "New York Shipbuilding, Camden, New Jersey",
  hull: "CVL-30",
  laid: "1942-10-26",
  launched: "1943-09-26",
  commissioned: "1943-11-15",
  fate: "scrapped",
  fateText: "Sold for scrap, 15 December 1971",
  text: "The ship from which future President George H. W. Bush flew.",
  carried: "1944: Hellcats and Avengers of Air Group 51. From November 1944 Air Group 45.",
  log: [
    { d: "1944-05-21", k: "b", t: "First combat, raids on Marcus and Wake Islands.", one: true },
    { d: "1944-06-19", k: "b", t: "Battle of the Philippine Sea." },
    { d: "1944-09-02", k: "b", t: "Lieutenant (junior grade) George Bush is shot down over Chichi Jima, and is rescued by the submarine Finback." },
    { d: "1944-10-24", to: "1944-10-25", k: "b", t: "Battle of Leyte Gulf." },
    { d: "1944-12-18", k: "d", t: "Damaged in a typhoon." },
    { d: "1945-02-16", k: "b", t: "Raids on Tokyo, then support for Iwo Jima." },
    { d: "1945-04-07", k: "b", t: "Her aircraft help to sink the destroyer Hamakaze during the last voyage of Yamato." },
    { d: "1945-07-10", to: "1945-08-15", k: "b", t: "Final strikes on Japan." },
    { d: "1947-03-01", k: "f", t: "Decommissioned, and sold in 1971." }
  ],
  losses: [
    { d: "1944-10-17", t: "A fighter's guns fired into the island on landing", killed: "2", wounded: "24" },
    { d: "1944-12-18", t: "Typhoon", killed: "none", wounded: "none", note: "Not named in the fleet's official list of men lost in the storm.", one: true }
  ],
  doubt: [
    "uboat.net gives 29 September 1943 for her launch and 15 December 1943 for her commissioning. The Navy and Wikipedia give 26 September and 15 November."
  ],
  captains: [
    { name: "Harold Montgomery Martin", from: "1943-11-15", to: "1944-10-14", photo: { src: "ships/captains/harold-martin.jpg", url: "https://commons.wikimedia.org/wiki/File:NH_97358_Vice_Admiral_Harold_M._Martin,_USN.jpg" } },
    { name: "Michael Holt Kernodle", from: "1944-10-14", to: "1945-08-24" },
    { name: "Hugh Hilton Goodwin", from: "1945-08-24", to: "1946-01", photo: { src: "ships/captains/goodwin.jpg", url: "https://commons.wikimedia.org/wiki/File:Hugh_H._Goodwin.png" } }
  ],
  photo: { src: "ships/san-jacinto-cvl30.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_San_Jacinto_(CVL-30)_underway_at_sea_on_23_January_1944_(80-G-212799).jpg", alt: "Photograph of the ship USS San Jacinto", caption: "USS San Jacinto, 23 January 1944." },
  sources: [
    { title: "USS San Jacinto, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/san-jacinto-ii.html" },
    { title: "USS San Jacinto (CVL-30)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_San_Jacinto_(CVL-30)" },
    { title: "USS San Jacinto, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2538.html" },
    { title: "Personnel Casualties Suffered by Third Fleet, 17-18 December 1944", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/p/pacific-typhoon-18-december-1944/personnel-casualties-suffered-by-third-fleet-17-18-december-1944-compiled-from-official-sources.html" }
  ]
},
{
  id: "long-island-cve1",
  name: "USS Long Island",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-long-island",
  war: ["ww2"],
  builder: "Sun Shipbuilding, Chester, Pennsylvania",
  hull: "CVE-1",
  laid: "1939-07-07",
  launched: "1940-01-11",
  commissioned: "1941-06-02",
  fate: "scrapped",
  fateText: "Sold as a merchant ship, and scrapped in Belgium in 1977",
  text: "The first American escort carrier, converted from the freighter Mormacmail to prove that the idea worked.",
  carried: "In August 1942 she delivered 19 Wildcats and 12 Dauntlesses of the Marine Corps to Guadalcanal.",
  log: [
    { d: "1941", k: "s", t: "Flight trials from Norfolk, Virginia." },
    { d: "1942-06", k: "s", t: "Joins the older battleships that guard the West Coast during the Battle of Midway." },
    { d: "1942-08-20", k: "b", t: "Launches two Marine squadrons, the first aircraft to reach Henderson Field on Guadalcanal." },
    { d: "1942-09", to: "1945", k: "s", t: "Trains pilots at San Diego, then ferries aircraft across the Pacific." },
    { d: "1946-03-26", k: "f", t: "Decommissioned at Puget Sound, and sold as a merchant ship." }
  ],
  captains: [
    { name: "Donald Bradley Duncan", from: "1941-06-02", to: "1941-12-26", photo: { src: "ships/captains/duncan.jpg", url: "https://commons.wikimedia.org/wiki/File:Donald_B_Duncan.jpg" } },
    { name: "John Jennings Ballentine", from: "1941-12-26", to: "1942-04-18", photo: { src: "ships/captains/ballentine.jpg", url: "https://commons.wikimedia.org/wiki/File:ADM_John_J._Ballentine.jpg" } },
    { name: "James Duke Barner", from: "1942-04-18", to: "1943-02-01" },
    { name: "James Homer McKay", from: "1943-02-01", to: "1944-07-18" },
    { name: "Edward Orrick McDonnell", from: "1944-07-18", to: "1944-12", photo: { src: "ships/captains/mcdonnell.jpg", url: "https://commons.wikimedia.org/wiki/File:Edward_O._McDonnell_4.jpg" } },
    { name: "William Millage Nation", from: "1944-12", to: "1945-08-27" },
    { name: "Lex Leroy Black", from: "1945-08-27", to: "1946-01" }
  ],
  photo: { src: "ships/long-island-cve1.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Long_Island_(CVE-1)_in_San_Francisco_Bay,_California_(USA),_on_10_June_1944_(80-G-236393).jpg", alt: "Photograph of the ship USS Long Island", caption: "USS Long Island, 10 June 1944." },
  sources: [
    { title: "USS Long Island, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/l/long-island-ii.html" },
    { title: "USS Long Island (CVE-1)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Long_Island_(CVE-1)" },
    { title: "USS Long Island, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2479.html" }
  ]
},
{
  id: "bogue-cve9",
  name: "USS Bogue",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-bogue",
  war: ["ww2"],
  builder: "Seattle-Tacoma Shipbuilding, Tacoma, Washington",
  hull: "CVE-9",
  laid: "1941-10-01",
  launched: "1942-01-15",
  commissioned: "1942-09-26",
  fate: "scrapped",
  fateText: "Scrapped in Japan, 1960",
  text: "The most successful anti-submarine carrier of the war. She led the first American hunter-killer group in the Atlantic.",
  carried: "Composite squadrons of Wildcats and Avengers, among them VC-9.",
  log: [
    { d: "1943-03", k: "s", t: "Begins escorting Atlantic convoys." },
    { d: "1943-05-22", k: "b", t: "Her aircraft sink U-569, the first submarine sunk by aircraft of an American escort carrier on convoy duty." },
    { d: "1943-06-05", k: "b", t: "Her aircraft sink U-217, and on 12 June U-118.", one: true },
    { d: "1943-07-23", k: "b", t: "Her aircraft sink U-527, and the destroyer George E. Badger sinks U-613.", one: true },
    { d: "1943-11-29", to: "1943-12-20", k: "b", t: "Her most productive patrol. U-86, U-172 and U-850 are credited to her group.", one: true },
    { d: "1944-03-13", k: "b", t: "Shares in sinking U-575 with British and Canadian forces." },
    { d: "1944-06-24", k: "b", t: "Her Avengers sink the Japanese submarine I-52, on a voyage to France with gold and passengers." },
    { d: "1944-08-20", k: "b", t: "Her aircraft sink U-1229." },
    { d: "1945-04-24", k: "b", t: "Her escorts help to sink U-546." },
    { d: "1945-07-24", k: "s", t: "Reaches Guam, and after the surrender carries troops home." }
  ],
  doubt: [
    "U-86 was credited to her on 29 November 1943. Later research says that the submarine was lost on another date by an unknown cause."
  ],
  captains: [
    { name: "Giles Ezra Short", from: "1942-09-26", to: "1943-07-09" },
    { name: "Joseph Brantley Dunn", from: "1943-07-09", to: "1944-07-02" },
    { name: "Aurelius Bartlett Vosseller", from: "1944-07-02", to: "1944-10-05" },
    { name: "George John Dufek", from: "1944-10-05", to: "1945-09-07", photo: { src: "ships/captains/dufek.jpg", url: "https://commons.wikimedia.org/wiki/File:George_Dufek.jpg" } }
  ],
  photo: { src: "ships/bogue-cve9.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Bogue_(ACV-9)_underway_near_Norfolk,_Virginia_(USA),_20_June_1943_(80-G-71314).jpg", alt: "Photograph of the ship USS Bogue", caption: "USS Bogue, 20 June 1943." },
  sources: [
    { title: "USS Bogue, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/bogue-i.html" },
    { title: "USS Bogue", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Bogue" },
    { title: "USS Bogue, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2486.html" }
  ]
},
{
  id: "card-cve11",
  name: "USS Card",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-bogue",
  war: ["ww2"],
  builder: "Seattle-Tacoma Shipbuilding, Tacoma, Washington",
  hull: "CVE-11",
  laid: "1941-10-27",
  launched: "1942-02-21",
  commissioned: "1942-11-08",
  fate: "scrapped",
  fateText: "Sold for scrap, 14 May 1971",
  text: "Her group sank more submarines in late 1943 than any other. She received the Presidential Unit Citation.",
  carried: "Composite squadrons of Wildcats and Avengers, among them VC-1 and VC-9.",
  log: [
    { d: "1943-08-07", to: "1943-08-27", k: "b", t: "Her aircraft sink U-117, U-664, U-525 and U-847." },
    { d: "1943-10-04", k: "b", t: "Her aircraft surprise four submarines refueling, and sink U-460 and U-422." },
    { d: "1943-10-13", k: "b", t: "Her aircraft sink U-402, and on 31 October U-584.", one: true },
    { d: "1943-11-01", k: "b", t: "Her escort Borie rams U-405 and sinks it, but is damaged beyond saving." },
    { d: "1943-12-24", k: "b", t: "The destroyer Schenck of her group sinks U-645. The destroyer Leary is torpedoed and lost.", one: true },
    { d: "1944-07-05", k: "b", t: "Her escorts Thomas and Baker sink U-233, a minelayer." },
    { d: "1945", k: "s", t: "Trains pilots, then ferries aircraft and supplies to Pearl Harbor and Guam." },
    { d: "1964-05-02", k: "s", t: "As a civilian-manned transport she is sunk at her pier in Saigon by a Viet Cong mine, then raised and repaired.", one: true }
  ],
  captains: [
    { name: "James Bennett Sykes", from: "1942-11-08", to: "1943-04-17" },
    { name: "Arnold Jay Isbell", from: "1943-04-17", to: "1944-03-09", photo: { src: "ships/captains/isbell.jpg", url: "https://commons.wikimedia.org/wiki/File:Arnold_J._Isbell.jpg" } },
    { name: "Rufus Calhoun Young, Jr.", from: "1944-03-09", to: "1945-03-15" },
    { name: "Paul Lee Dudley", from: "1945-03-15", to: "1946-02-10" }
  ],
  photo: { src: "ships/card-cve11.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Card_(CVE-11).jpg", alt: "Photograph of the ship USS Card", caption: "USS Card under way, 26 March 1943." },
  sources: [
    { title: "USS Card, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/card.html" },
    { title: "USS Card", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Card" },
    { title: "USS Card, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2487.html" }
  ]
},
{
  id: "copahee-cve12",
  name: "USS Copahee",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-bogue",
  war: ["ww2"],
  builder: "Seattle-Tacoma Shipbuilding, Tacoma, Washington",
  hull: "CVE-12",
  laid: "1941-06-18",
  launched: "1941-10-21",
  commissioned: "1942-06-15",
  fate: "scrapped",
  fateText: "Scrapped in 1961",
  text: "Carried aircraft to the fronts of the Pacific throughout the war.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1942-10-07", to: "1942-10-11", k: "b", t: "Launches 20 Marine fighters for Henderson Field on Guadalcanal." },
    { d: "1944-06", k: "b", t: "Supplies replacement aircraft and pilots to the fast carriers during the Marianas campaign." },
    { d: "1944-07", k: "s", t: "Brings captured Japanese aircraft from Saipan to the United States for study." },
    { d: "1945-09-06", to: "1945-12-21", k: "s", t: "Carries troops home from Saipan, Guam, Eniwetok and the Philippines." }
  ],
  captains: [
    { name: "John Gerald Farrell", from: "1942-06-15", to: "1943-05-05" },
    { name: "Ralph Edward Jennings", from: "1943-05-05", to: "1944-01-21" },
    { name: "Dale Harris", from: "1944-01-21", to: "1944-08-01" },
    { name: "William James Mullins", from: "1944-08-01", to: "1945-08-27" },
    { name: "William Henry Ashford, Jr.", from: "1945-08-27", to: "1946-07-07" }
  ],
  photo: { src: "ships/copahee-cve12.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Copahee_(CVE-12)_underway_in_the_Pacific_Ocean_on_8_July_1944_(80-G-276964).jpg", alt: "Photograph of the ship USS Copahee", caption: "USS Copahee, 8 July 1944." },
  sources: [
    { title: "USS Copahee, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/copahee.html" },
    { title: "USS Copahee", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Copahee" },
    { title: "USS Copahee, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2488.html" }
  ]
},
{
  id: "core-cve13",
  name: "USS Core",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-bogue",
  war: ["ww2"],
  builder: "Seattle-Tacoma Shipbuilding, Tacoma, Washington",
  hull: "CVE-13",
  laid: "1942-01-02",
  launched: "1942-05-15",
  commissioned: "1942-12-10",
  fate: "scrapped",
  fateText: "Sold for scrap, 1971",
  text: "Atlantic hunter-killer carrier.",
  carried: "Composite squadrons of Wildcats and Avengers, among them VC-13.",
  log: [
    { d: "1943-07-13", k: "b", t: "Her aircraft sink U-487, a supply submarine, and on 16 July U-67." },
    { d: "1943-08-24", k: "b", t: "Her aircraft sink U-84 and U-185 on the same day.", one: true },
    { d: "1943-10-20", k: "b", t: "Her aircraft sink U-378." },
    { d: "1945", k: "s", t: "Carries aircraft to Pearl Harbor and Samar." },
    { d: "1945-04-24", k: "b", t: "Her escorts help to sink U-546, which has just torpedoed the destroyer escort Frederick C. Davis." }
  ],
  doubt: [
    "The Navy's ship history names U-86 for 24 August 1943. Later research names U-84."
  ],
  captains: [
    { name: "Marshall Raymond Greer", from: "1942-12-10", to: "1943-09" },
    { name: "James Rogers Dudley", from: "1943-09", to: "1944-10-12" },
    { name: "Robert Selden Purvis, Jr.", from: "1944-10-12", to: "1945-09-04" }
  ],
  photo: { src: "ships/core-cve13.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Core_(CVE-13)_underway_at_sea,_circa_in_1944_(NNAM.1986.150.003.026).jpg", alt: "Photograph of the ship USS Core", caption: "USS Core, about 1944." },
  sources: [
    { title: "USS Core, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/core.html" },
    { title: "USS Core", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Core" },
    { title: "USS Core, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2489.html" }
  ]
},
{
  id: "nassau-cve16",
  name: "USS Nassau",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-bogue",
  war: ["ww2"],
  builder: "Seattle-Tacoma Shipbuilding, Tacoma, Washington",
  hull: "CVE-16",
  laid: "1941-11-27",
  launched: "1942-04-04",
  commissioned: "1942-08-20",
  fate: "scrapped",
  fateText: "Sold for scrap, 1961",
  text: "The first escort carrier to give air support to an amphibious landing in the Pacific.",
  carried: "At Attu Wildcats of VC-21. At Tarawa Hellcats of VF-1.",
  log: [
    { d: "1943-05-11", to: "1943-05-20", k: "b", t: "Air cover and ground support for the landing on Attu in the Aleutians." },
    { d: "1943-11-20", k: "b", t: "Brings half of Fighting Squadron 1 to Tarawa." },
    { d: "1944-01-29", k: "b", t: "Strikes Taroa in the Marshall Islands." },
    { d: "1944-10", k: "s", t: "Supplies the fast carriers during the Philippine campaign, and carries survivors of Princeton home." },
    { d: "1945", k: "s", t: "Transport and ferry voyages until the end of the war." }
  ],
  captains: [
    { name: "Austin Kelvin Doyle", from: "1942-08-20", to: "1943-09-16", photo: { src: "ships/captains/doyle.jpg", url: "https://commons.wikimedia.org/wiki/File:Austin_K._Doyle.jpg" } },
    { name: "Stanley John Michael", from: "1943-09-16", to: "1944-04-15" },
    { name: "Norman Wyatt Ellis", from: "1944-04-15", to: "1945-03-23" },
    { name: "Frank Turner", from: "1945-03-23" }
  ],
  photo: { src: "ships/nassau-cve16.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Nassau_(ACV-16)_underway_off_Attu_in_May_1943.jpg", alt: "Photograph of the ship USS Nassau", caption: "USS Nassau, May 1943." },
  sources: [
    { title: "USS Nassau, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/n/nassau.html" },
    { title: "USS Nassau (CVE-16)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Nassau_(CVE-16)" },
    { title: "USS Nassau, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2490.html" }
  ]
},
{
  id: "altamaha-cve18",
  name: "USS Altamaha",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-bogue",
  war: ["ww2"],
  builder: "Seattle-Tacoma Shipbuilding, Tacoma, Washington",
  hull: "CVE-18",
  laid: "1941-12-19",
  launched: "1942-05-22",
  commissioned: "1942-09-15",
  fate: "scrapped",
  fateText: "Sold for scrap, 1961",
  text: "Ferried aircraft and served as a replenishment carrier. She was in the great typhoon of December 1944.",
  carried: "In early 1944 Composite Squadron 66 with Avengers and Wildcats.",
  log: [
    { d: "1943", k: "s", t: "Ferries aircraft to the South Pacific and to India." },
    { d: "1944-03-30", to: "1944-04", k: "b", t: "Hunts submarines east of the Marshall Islands." },
    { d: "1944-12-18", k: "d", t: "Damaged in the typhoon while with the replenishment group.", one: true },
    { d: "1945-03", k: "r", t: "Repaired at Hunters Point, San Francisco." }
  ],
  losses: [
    { d: "1944-12-18", t: "Typhoon", killed: "none", wounded: "none" }
  ],
  doubt: [
    "The Navy's ship history names Composite Squadron 6 for March 1944. Other lists name VC-66."
  ],
  captains: [
    { name: "Jackson Rogers Tate", from: "1942-09-15", to: "1943-10-14", photo: { src: "ships/captains/tate.jpg", url: "https://commons.wikimedia.org/wiki/File:Captain_Jackson_R._Tate,_USN,_announces_the_surrender_of_Japan_aboard_the_aircraft_carrier_USS_Randolph_(CV-15)_on_15_August_1945.jpg" } },
    { name: "Alfred Clarence Olney, Jr.", from: "1943-10-20", to: "1945-02-28" },
    { name: "William Alexander Sutherland, Jr.", from: "1945-02-28", to: "1946-02-15" }
  ],
  photo: { src: "ships/altamaha-cve18.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Altamaha_(CVE-18)_off_the_Mare_Island_Naval_Shipyard,_California_(USA),_9_November_1943_(7542-43).jpg", alt: "Photograph of the ship USS Altamaha", caption: "USS Altamaha, 9 November 1943." },
  sources: [
    { title: "USS Altamaha, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/a/altamaha-i.html" },
    { title: "USS Altamaha (CVE-18)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Altamaha_(CVE-18)" },
    { title: "USS Altamaha, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2491.html" }
  ]
},
{
  id: "barnes-cve20",
  name: "USS Barnes",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-bogue",
  war: ["ww2"],
  builder: "Seattle-Tacoma Shipbuilding, Tacoma, Washington",
  hull: "CVE-20",
  laid: "1942-01-19",
  launched: "1942-05-22",
  commissioned: "1943-02-20",
  fate: "scrapped",
  fateText: "Sold for scrap in 1959",
  text: "Brought fighters to Tarawa, then supplied the fast carriers.",
  carried: "At Tarawa Hellcats of VF-1.",
  log: [
    { d: "1943-11-20", k: "b", t: "Launches Hellcats of Fighting Squadron 1 over the landing on Tarawa." },
    { d: "1943-11-25", k: "b", t: "Sends the squadron ashore to the captured airfield on Betio." },
    { d: "1944-09-16", k: "b", t: "Delivers replacement aircraft to the Third Fleet southeast of the Palaus.", one: true },
    { d: "1944-10", k: "b", t: "Supplies Essex, Princeton, Hancock, Intrepid and Langley during the Philippine campaign." },
    { d: "1945", k: "s", t: "Ferry voyages across the Pacific until the end of the war." }
  ],
  doubt: [
    "Her launch is given as 2 May 1942 on Wikipedia and 22 May 1942 in the Navy's ship history."
  ],
  captains: [
    { name: "Cato Douglass Glover, Jr.", from: "1943-02-20", to: "1943-07-01" },
    { name: "George Adrian Dussalt", from: "1943-07-01", to: "1944-06-01" },
    { name: "Daniel Nicol Logan", from: "1944-06-01", to: "1945-07-10" },
    { name: "William Kennedy Rhodes", from: "1945-07-10", to: "1946-08-29" }
  ],
  photo: { src: "ships/barnes-cve20.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Barnes_(CVE-20)_transporting_P-38s_and_P-47s_1943.jpeg", alt: "Photograph of the ship USS Barnes", caption: "USS Barnes, 1 July 1943." },
  sources: [
    { title: "USS Barnes, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/barnes-i.html" },
    { title: "USS Barnes (CVE-20)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Barnes_(CVE-20)" },
    { title: "USS Barnes, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2492.html" }
  ]
},
{
  id: "block-island-cve21",
  name: "USS Block Island",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-bogue",
  war: ["ww2"],
  builder: "Seattle-Tacoma Shipbuilding, Tacoma, Washington",
  hull: "CVE-21",
  laid: "1942-01-19",
  launched: "1942-06-06",
  commissioned: "1943-03-08",
  fate: "sunk",
  fateText: "Torpedoed by U-549, 29 May 1944",
  text: "The only American carrier sunk in the Atlantic.",
  carried: "Nine Wildcats and twelve Avengers were usual. Squadrons VC-1, VC-6, VC-58 and VC-55.",
  log: [
    { d: "1943-10-28", k: "b", t: "Her aircraft sink U-220, a minelayer.", one: true },
    { d: "1944-01-11", k: "b", t: "Her aircraft make the first American rocket attack on a submarine. U-758 escapes with damage.", one: true },
    { d: "1944-03-17", k: "b", t: "Aircraft and escorts sink U-801, and on 19 March aircraft sink U-1059.", one: true },
    { d: "1944-05-06", k: "b", t: "The destroyer escort Buckley rams and sinks U-66 after her aircraft track it." },
    { d: "1944-05-29", k: "f", t: "U-549 slips through the screen near the Canary Islands and torpedoes her. Six men on board are killed. Her escorts sink U-549 the same night." }
  ],
  lost: "1944-05-29",
  losses: [
    { d: "1944-05-29", t: "Torpedoed by U-549", killed: "6 or 7", wounded: "not found", note: "Four of her fighter pilots in the air that evening were also lost." }
  ],
  doubt: [
    "Her launch is given as 1 May 1942 on Wikipedia and 6 June 1942 in the Navy's ship history."
  ],
  captains: [
    { name: "Logan Carlisle Ramsey", from: "1943-03-08", to: "1944-03-10" },
    { name: "Francis Massie Hughes", from: "1944-03-10", to: "1944-05-29" }
  ],
  photo: { src: "ships/block-island-cve21.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Block_Island_(CVE-21)_underway_Atlantic_Ocean_on_15_October_1943_(NH_106576).jpg", alt: "Photograph of the ship USS Block Island", caption: "USS Block Island, 15 October 1943." },
  sources: [
    { title: "USS Block Island, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/block-island-cve-106-i.html" },
    { title: "USS Block Island (CVE-21)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Block_Island_(CVE-21)" },
    { title: "USS Block Island, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2493.html" }
  ]
},
{
  id: "breton-cve23",
  name: "USS Breton",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-bogue",
  war: ["ww2"],
  builder: "Seattle-Tacoma Shipbuilding, Tacoma, Washington",
  hull: "CVE-23",
  laid: "1942-02-25",
  launched: "1942-06-27",
  commissioned: "1943-04-12",
  fate: "scrapped",
  fateText: "Sold for scrap in 1971 or 1972",
  text: "Pacific transport and replenishment carrier.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1943", k: "s", t: "Trains pilots at San Diego, then ferries aircraft to the South Pacific." },
    { d: "1944-06-17", k: "b", t: "Sails for Saipan with replacement aircraft and pilots for the fast carriers.", one: true },
    { d: "1945", k: "s", t: "Supports the occupation of Japan." },
    { d: "1945-04-07", k: "b", t: "Off Okinawa one of her Corsairs helps to shoot down a suicide aircraft close to Sitkoh Bay." }
  ],
  doubt: [
    "Sources give 1971 and 1972 for her sale."
  ],
  captains: [
    { name: "Edward Coyle Ewen", from: "1943-04-12", to: "1943-12-02" },
    { name: "Frederick MacKay Trapnell", from: "1943-12-02", to: "1944-10-07", photo: { src: "ships/captains/trapnell.jpg", url: "https://commons.wikimedia.org/wiki/File:Frederick_Trapnell.jpg" } },
    { name: "Frank O'Beirne", from: "1944-10-07", to: "1945-07-04" },
    { name: "Hysell Prater Cooper", from: "1945-07-04", to: "1946-08-30" }
  ],
  photo: { src: "ships/breton-cve23.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Breton_(CVE-23)_underway_1943.jpeg", alt: "Photograph of the ship USS Breton", caption: "USS Breton, 9 May 1943." },
  sources: [
    { title: "USS Breton, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/breton-i.html" },
    { title: "USS Breton (CVE-23)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Breton_(CVE-23)" },
    { title: "USS Breton, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2495.html" }
  ]
},
{
  id: "croatan-cve25",
  name: "USS Croatan",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-bogue",
  war: ["ww2"],
  builder: "Seattle-Tacoma Shipbuilding, Tacoma, Washington",
  hull: "CVE-25",
  laid: "1942-04-15",
  launched: "1942-08-01",
  commissioned: "1943-04-28",
  fate: "scrapped",
  fateText: "Sold for scrap, 1971",
  text: "Atlantic hunter-killer carrier whose escorts sank six submarines.",
  carried: "Composite squadrons of Wildcats and Avengers.",
  log: [
    { d: "1943-08-05", k: "s", t: "First anti-submarine patrol." },
    { d: "1944-04-07", k: "b", t: "Her escorts sink U-856." },
    { d: "1944-04-26", k: "b", t: "Four of her escorts sink the supply submarine U-488." },
    { d: "1944-06-11", k: "b", t: "Forces U-490 to the surface. All 60 men are rescued before the submarine sinks." },
    { d: "1944-07-03", k: "b", t: "Her escorts sink U-154." },
    { d: "1945-04-16", k: "b", t: "Her escorts sink U-880 and U-1235." }
  ],
  captains: [
    { name: "John Ballachey Lyon", from: "1943-04-28", to: "1943-11-23" },
    { name: "John Pinckney Wheeler Vest", from: "1943-11-23", to: "1944-11-16" },
    { name: "Kenneth Craig", from: "1944-11-16", to: "1945-09-15" },
    { name: "Paul David Stroop", from: "1945-09-15", to: "1945-11-13", photo: { src: "ships/captains/stroop.jpg", url: "https://commons.wikimedia.org/wiki/File:80-G-642725_Rear_Admiral_Paul_D._Stroop,_U.S._Navy.jpg" } }
  ],
  photo: { src: "ships/croatan-cve25.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Croatan_(CVE-25)_anchored_in_the_Hudson_River,_off_New_York_City_(USA),_in_October_1945_(NH_105559).jpg", alt: "Photograph of the ship USS Croatan", caption: "USS Croatan, late October 1945." },
  sources: [
    { title: "USS Croatan, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/croatan.html" },
    { title: "USS Croatan (CVE-25)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Croatan_(CVE-25)" },
    { title: "USS Croatan, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2497.html" }
  ]
},
{
  id: "sangamon-cve26",
  name: "USS Sangamon",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-sangamon",
  war: ["ww2"],
  builder: "Federal Shipbuilding, Kearny, New Jersey",
  hull: "CVE-26",
  laid: "1939-03-13",
  launched: "1939-11-04",
  commissioned: "1942-08-25",
  fate: "scrapped",
  fateText: "Sold in 1948, and scrapped at Osaka, Japan, in 1960",
  text: "Converted from a fleet oiler. She fought from Morocco to Okinawa.",
  carried: "Operation Torch: Wildcats, Dauntlesses and Avengers. From 1944 Air Group 37 with Hellcats and Avengers, and in 1945 Air Group 33.",
  log: [
    { d: "1942-11-08", k: "b", t: "Operation Torch. Supports the landing at Port Lyautey in Morocco." },
    { d: "1943", k: "b", t: "Escorts supply convoys to Guadalcanal." },
    { d: "1943-11-20", k: "b", t: "Supports the landing on Tarawa." },
    { d: "1944-01-25", k: "d", t: "A fighter misses the wires on landing and starts a fire on deck. Seven men are killed.", one: true },
    { d: "1944-01-31", k: "b", t: "Supports the landing at Kwajalein." },
    { d: "1944-06", to: "1944-08", k: "b", t: "The Marianas campaign, Saipan and then Guam." },
    { d: "1944-10-25", k: "b", t: "Battle of Leyte Gulf with Taffy 1. A bomb hits her side but does little harm." },
    { d: "1945-05-04", k: "d", t: "Off Okinawa a suicide aircraft and its bomb go through the flight deck. 11 men are dead, 25 missing and 21 seriously wounded." },
    { d: "1945-06-12", k: "r", t: "Reaches Norfolk for repair. The work stops when the war ends.", one: true },
    { d: "1945-10-24", k: "f", t: "Decommissioned." }
  ],
  losses: [
    { d: "1944-01-25", t: "Fire on deck", killed: "7", wounded: "7", note: "Two more men went over the side and were not found." },
    { d: "1944-10-25", t: "Battle of Leyte Gulf", killed: "1", wounded: "not found", note: "Several men were wounded." },
    { d: "1945-05-04", t: "Off Okinawa", killed: "36", wounded: "21", note: "The killed include 25 missing. The wounded are the serious cases only." }
  ],
  doubt: [
    "She had been commissioned as an oiler on 23 October 1940. The date given here is her commissioning as a carrier."
  ],
  captains: [
    { name: "Carlos Wilhelm Wieber", from: "1942-08-25", to: "1943-04-05" },
    { name: "Edward Peerman Moore", from: "1943-04-05", to: "1944-03-15" },
    { name: "Maurice Eugene Browder", from: "1944-03-15", to: "1945-02-03" },
    { name: "Alvin Ingersoll Malstrom", from: "1945-02-03", to: "1945-08-06" },
    { name: "Warren Joseph Bettens", from: "1945-08-06", to: "1945-10-24" }
  ],
  photo: { src: "ships/sangamon-cve26.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:Uss_sangamon_CVE-26.jpg", alt: "Photograph of the ship USS Sangamon", caption: "USS Sangamon, September 1942." },
  sources: [
    { title: "USS Sangamon, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/sangamon-ii.html" },
    { title: "USS Sangamon (CVE-26)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Sangamon_(CVE-26)" },
    { title: "USS Sangamon, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2425.html" }
  ]
},
{
  id: "suwannee-cve27",
  name: "USS Suwannee",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-sangamon",
  war: ["ww2"],
  builder: "Federal Shipbuilding, Kearny, New Jersey",
  hull: "CVE-27",
  laid: "1938-06-03",
  launched: "1939-03-04",
  commissioned: "1942-09-24",
  fate: "scrapped",
  fateText: "Sold for scrap, and broken up at Bilbao, Spain, in 1962",
  text: "Survived two suicide attacks on two successive days at Leyte Gulf. She earned 13 battle stars.",
  carried: "Operation Torch: Wildcats and Avengers. From 1944 Air Group 60 with Hellcats and Avengers, and in 1945 Air Group 40.",
  log: [
    { d: "1942-11-08", to: "1942-11-11", k: "b", t: "Operation Torch. Flies 255 sorties, and sinks the French submarine Sidi Ferruch, first thought to be German." },
    { d: "1943-02", to: "1943-09", k: "b", t: "Covers transports bound for Guadalcanal and the Solomons." },
    { d: "1943-11-19", to: "1943-11-23", k: "b", t: "Her aircraft bomb Tarawa." },
    { d: "1944-01-31", k: "b", t: "Supports the landings on Roi and Namur in the Marshalls." },
    { d: "1944-06-19", k: "b", t: "One of her Avengers sinks the submarine I-184 off Saipan." },
    { d: "1944-10-25", k: "d", t: "Battle of Leyte Gulf with Taffy 1. A suicide aircraft and its bomb tear open the hangar deck. She is flying again within hours." },
    { d: "1944-10-26", k: "d", t: "A second suicide aircraft hits parked aircraft on deck and starts a fire that burns for hours. The two days cost 107 dead and 160 wounded.", one: true },
    { d: "1944-11-26", to: "1945-01-31", k: "r", t: "Repaired at Puget Sound.", one: true },
    { d: "1945-04-01", to: "1945-06", k: "b", t: "Off Okinawa, and against the airfields of Sakishima." },
    { d: "1945-07-01", k: "b", t: "Supports the Australian landing at Balikpapan, Borneo." }
  ],
  losses: [
    { d: "1944-10-25", to: "1944-10-26", t: "Battle of Leyte Gulf", killed: "107", wounded: "160", note: "The Navy's ship history counts 93 killed, 58 missing, some of them later found, and 102 wounded." }
  ],
  doubt: [
    "She had been commissioned as an oiler on 16 July 1941. Counts of her dead on 25 and 26 October 1944 differ. The figure of 107 is from Wikipedia."
  ],
  captains: [
    { name: "Joseph James Clark", from: "1942-09-24", to: "1943-01-21", photo: { src: "ships/captains/jj-clark.jpg", url: "https://commons.wikimedia.org/wiki/File:Admiral_Joseph_J._Clark_(cropped).jpg" } },
    { name: "Frederick William McMahon", from: "1943-01-21", to: "1943-12-30" },
    { name: "William David Johnson", from: "1943-12-30", to: "1944-12-08" },
    { name: "Delbert Strother Cornwell", from: "1944-12-08", to: "1945-09-02" },
    { name: "Charles Clarke McDonald", from: "1945-09-02", to: "1945-10-02" }
  ],
  photo: { src: "ships/suwannee-cve27.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Suwannee_(CVE-27)_underway_in_Puget_Sound_on_31_January_1945.jpg", alt: "Photograph of the ship USS Suwannee", caption: "USS Suwannee, 31 January 1945." },
  sources: [
    { title: "USS Suwannee, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/suwannee.html" },
    { title: "USS Suwannee (CVE-27)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Suwannee_(CVE-27)" },
    { title: "USS Suwannee, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2426.html" }
  ]
},
{
  id: "chenango-cve28",
  name: "USS Chenango",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-sangamon",
  war: ["ww2"],
  builder: "Sun Shipbuilding, Chester, Pennsylvania",
  hull: "CVE-28",
  laid: "1938-07-10",
  launched: "1939-04-01",
  commissioned: "1942-09-19",
  fate: "scrapped",
  fateText: "Sold for scrap, 12 February 1960",
  text: "Converted from a fleet oiler, with 11 battle stars.",
  carried: "In 1943 Wildcats, Dauntlesses and Avengers of Escort Squadron 28. In 1944 Air Group 35 with Hellcats and Avengers. In 1945 Air Group 25.",
  log: [
    { d: "1942-11-10", k: "b", t: "Operation Torch. Flies off 77 Army P-40 fighters to Port Lyautey, Morocco." },
    { d: "1943", k: "b", t: "Covers supply convoys in the Solomons." },
    { d: "1943-11-20", k: "b", t: "Supports the landing on Tarawa." },
    { d: "1944-01", to: "1944-02", k: "b", t: "Roi, Kwajalein and Eniwetok in the Marshalls." },
    { d: "1944-06", to: "1944-08", k: "b", t: "The Marianas campaign, from Saipan to Guam." },
    { d: "1944-10-20", k: "b", t: "Strikes on Leyte. She is away loading new aircraft during the Battle of Leyte Gulf." },
    { d: "1945-04-09", k: "d", t: "Off Okinawa a fighter crash-lands and sets loaded aircraft on fire. The crew saves the ship." },
    { d: "1945-09", k: "s", t: "Takes some 1,900 Allied prisoners of war and 1,500 civilians out of Japan." }
  ],
  losses: [
    { d: "1945-04-09", t: "Fire on deck off Okinawa", killed: "not found", wounded: "not found" }
  ],
  doubt: [
    "She had been commissioned as an oiler on 20 June 1941. The date given here is her commissioning as a carrier."
  ],
  captains: [
    { name: "Ben Harrison Wyatt", from: "1942-09-19", to: "1943-10-01" },
    { name: "Dixwell Ketcham", from: "1943-10-01", to: "1944-08-13" },
    { name: "George van Deurs", from: "1944-08-13", to: "1945-05-02" },
    { name: "Harry Donald Felt", from: "1945-05-02", to: "1946-01-13", photo: { src: "ships/captains/felt.jpg", url: "https://commons.wikimedia.org/wiki/File:CINCPAC_ADM_Felt.jpg" } }
  ],
  photo: { src: "ships/chenango-cve28.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Chenango_CVE28.jpg", alt: "Photograph of the ship USS Chenango", caption: "USS Chenango off Mare Island, California, 22 September 1943." },
  sources: [
    { title: "USS Chenango, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/chenango-ii.html" },
    { title: "USS Chenango (CVE-28)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Chenango_(CVE-28)" },
    { title: "USS Chenango, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2427.html" }
  ]
},
{
  id: "santee-cve29",
  name: "USS Santee",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-sangamon",
  war: ["ww2"],
  builder: "Sun Shipbuilding, Chester, Pennsylvania",
  hull: "CVE-29",
  laid: "1938-05-31",
  launched: "1939-03-04",
  commissioned: "1942-08-24",
  fate: "scrapped",
  fateText: "Sold in 1959, and scrapped at Bremerhaven, West Germany, in 1960",
  text: "The first carrier hit in the organized suicide attacks that began on 25 October 1944.",
  carried: "Operation Torch: Wildcats, Dauntlesses and Avengers. From 1944 Air Group 26, and in 1945 Air Group 24, with Hellcats and Avengers.",
  log: [
    { d: "1942-11-08", k: "b", t: "Operation Torch. Supports the landing at Safi in Morocco." },
    { d: "1943-07-14", k: "b", t: "Her aircraft sink U-160, U-509 the next day, and U-43 on 30 July." },
    { d: "1943-11-17", k: "s", t: "Gives air cover to the battleship Iowa, carrying President Roosevelt.", one: true },
    { d: "1944-03", to: "1944-04", k: "b", t: "Palau, and the landings at Hollandia." },
    { d: "1944-10-25", k: "d", t: "Battle of Leyte Gulf with Taffy 1. A suicide aircraft goes through the flight deck at 07:40, and a torpedo from a submarine hits her 16 minutes later. She stays in action." },
    { d: "1944-12", to: "1945-01", k: "r", t: "Repaired at Los Angeles." },
    { d: "1945-04-01", to: "1945-06", k: "b", t: "Off Okinawa and Sakishima, with strikes on 42 successive days." }
  ],
  losses: [
    { d: "1944-10-25", t: "Battle of Leyte Gulf", killed: "16", wounded: "not found", note: "From a published list of carrier damage. The ship histories give no figure.", one: true }
  ],
  doubt: [
    "Neither the Navy's ship history nor Wikipedia names the submarines sunk in July 1943. The numbers come from lists of German losses."
  ],
  captains: [
    { name: "William Dodge Sample", from: "1942-08-24", to: "1943-05-22" },
    { name: "Harold Foster Fick", from: "1943-05-22", to: "1944-07-11" },
    { name: "Robert Edwin Blick", from: "1944-07-11", to: "1945-01-27" },
    { name: "John Valdemar Peterson", from: "1945-01-27", to: "1946-02-21" }
  ],
  photo: { src: "ships/santee-cve29.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Santee_(ACV-29)_in_October_1942_(80-G-K-436).jpg", alt: "Photograph of the ship USS Santee", caption: "USS Santee, about 16 October 1942." },
  sources: [
    { title: "USS Santee, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/santee-ii.html" },
    { title: "USS Santee (CVE-29)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Santee_(CVE-29)" },
    { title: "USS Santee, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2428.html" },
    { title: "US fleet carriers, kamikaze damage", publisher: "NavWeaps", url: "http://www.navweaps.com/index_tech/tech-042.php" }
  ]
},
{
  id: "charger-cve30",
  name: "USS Charger",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-charger",
  war: ["ww2"],
  builder: "Sun Shipbuilding, Chester, Pennsylvania",
  hull: "CVE-30",
  laid: "1940-01-19",
  launched: "1941-03-01",
  commissioned: "1942-03-03",
  fate: "scrapped",
  fateText: "Sold as a merchant ship in 1947, and scrapped in 1969",
  text: "Built for Britain and kept by the US Navy as a training ship on Chesapeake Bay.",
  carried: "Training aircraft of many squadrons.",
  log: [
    { d: "1942", to: "1945", k: "s", t: "Trains pilots and ships' crews in carrier operations on Chesapeake Bay, with two voyages to Bermuda." },
    { d: "1945-09", k: "s", t: "Goes to Guantanamo Bay, Cuba, at the end of the war." },
    { d: "1946-03-15", k: "f", t: "Decommissioned. She later carried emigrants as the liner Fairsea." }
  ],
  captains: [
    { name: "Thomas Lamison Sprague", from: "1942-03-03", to: "1942-12-15", photo: { src: "ships/captains/thomas-sprague.jpg", url: "https://commons.wikimedia.org/wiki/File:Thomas_L._Sprague_(cropped).jpg" } },
    { name: "Grover Budd Hartley Hall", from: "1942-12-15", to: "1943-11-06" },
    { name: "Ralph Walter Dunstan Woods", from: "1943-11-06", to: "1944-08-26" },
    { name: "Robert Ruffin Johnson", from: "1944-08-26", to: "1945-07-05" },
    { name: "William Mason Walsh", from: "1945-07-05", to: "1946-01-15" }
  ],
  photo: { src: "ships/charger-cve30.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Charger_(CVE-30)_underway_at_sea,_in_1943.jpg", alt: "Photograph of the ship USS Charger", caption: "USS Charger, 1943." },
  sources: [
    { title: "USS Charger, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/charger.html" },
    { title: "USS Charger", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Charger" },
    { title: "USS Charger, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2484.html" }
  ]
},
{
  id: "prince-william-cve31",
  name: "USS Prince William",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-bogue",
  war: ["ww2"],
  builder: "Seattle-Tacoma Shipbuilding, Tacoma, Washington",
  hull: "CVE-31",
  laid: "1942-05-18",
  launched: "1942-08-23",
  commissioned: "1943-04-09",
  fate: "scrapped",
  fateText: "Scrapped in Japan, 1961",
  text: "Ferry and training carrier in both oceans.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1943", k: "s", t: "Carries aircraft and men to the South Pacific." },
    { d: "1944", k: "s", t: "Trains pilots at San Diego and in Chesapeake Bay, and carries aircraft to Casablanca in August." },
    { d: "1945", k: "s", t: "Trains pilots off Rhode Island and Key West, then returns to the Pacific as a transport." }
  ],
  doubt: [
    "Wikipedia mixes in the earlier hull of the same name, which became HMS Striker. The dates here are from the Navy's ship history.",
    "No list of commanding officers was found for this ship."
  ],
  photo: { src: "ships/prince-william-cve31.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Prince_William_(CVE-31).jpg", alt: "Photograph of the ship USS Prince William", caption: "USS Prince William, 13 February 1944." },
  sources: [
    { title: "USS Prince William, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/p/prince-william-i.html" },
    { title: "USS Prince William (CVE-31)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Prince_William_(CVE-31)" }
  ]
},
{
  id: "casablanca-cve55",
  name: "USS Casablanca",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-55",
  laid: "1942-11-03",
  launched: "1943-04-05",
  commissioned: "1943-07-08",
  fate: "scrapped",
  fateText: "Sold for scrap, 23 April 1947",
  text: "First of 50 carriers built by Henry Kaiser's yard in one year. Eleanor Roosevelt sponsored her.",
  carried: "Mostly training aircraft and aircraft as cargo.",
  log: [
    { d: "1943-07", to: "1944-08", k: "s", t: "Trains the crews of her sister ships in the Strait of Juan de Fuca." },
    { d: "1944-08-24", k: "s", t: "Carries men, aircraft and gasoline to Manus in the Admiralty Islands." },
    { d: "1945-03", to: "1945-05", k: "s", t: "Transport between Guam, Samar, Manus and Palau." },
    { d: "1945-09", k: "s", t: "Brings troops home." }
  ],
  doubt: [
    "uboat.net and Wikipedia give 8 July 1943 for her commissioning. Another figure of 15 July appears in some lists."
  ],
  captains: [
    { name: "Steven Ward Callaway", from: "1943-07-08", to: "1945-02-12" },
    { name: "John Lewis Murphy", from: "1945-02-12", to: "1945-10-06" }
  ],
  photo: { src: "ships/casablanca-cve55.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Casablanca_(CVE-55)_underway_at_sea_on_2_March_1945_(80-G-320296).jpg", alt: "Photograph of the ship USS Casablanca", caption: "USS Casablanca, 2 March 1945." },
  sources: [
    { title: "USS Casablanca, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/casablanca.html" },
    { title: "USS Casablanca", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Casablanca" },
    { title: "USS Casablanca, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2429.html" }
  ]
},
{
  id: "liscome-bay-cve56",
  name: "USS Liscome Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-56",
  laid: "1942-12-12",
  launched: "1943-04-19",
  commissioned: "1943-08-07",
  fate: "sunk",
  fateText: "Torpedoed by I-175, 24 November 1943",
  text: "The deadliest loss of a carrier in the history of the US Navy.",
  carried: "Composite Squadron 39: 16 Wildcats and 12 Avengers.",
  log: [
    { d: "1943-11-20", k: "b", t: "Supports the landing on Makin in the Gilbert Islands." },
    { d: "1943-11-24", k: "f", t: "Before dawn a torpedo from I-175 sets off her bombs. She sinks 23 minutes later, with Rear Admiral Henry Mullinnix, Captain Irving Wiltsie and the Pearl Harbor hero Doris Miller. 272 men survive.", one: true }
  ],
  lost: "1943-11-24",
  losses: [
    { d: "1943-11-24", t: "Torpedoed by I-175", killed: "644 to 702", wounded: "not found", note: "The Navy's ship history counts 683 dead, Wikipedia 702. 272 men survived." }
  ],
  doubt: [
    "The dead were long given as 644 or 645. Wikipedia now gives 702, which counts the crew, the admiral's staff and the squadron."
  ],
  captains: [
    { name: "Irving Day Wiltsie", from: "1943-08-07", to: "1943-11-24", person: "wiltsie" }
  ],
  photo: { src: "ships/liscome-bay-cve56.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Liscome_Bay_CVE56.jpg", alt: "Photograph of the ship USS Liscome Bay", caption: "USS Liscome Bay with aircraft on deck." },
  sources: [
    { title: "USS Liscome Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/l/liscome-bay.html" },
    { title: "USS Liscome Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Liscome_Bay" },
    { title: "USS Liscome Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2430.html" }
  ]
},
{
  id: "anzio-cve57",
  name: "USS Anzio (first Coral Sea)",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-57",
  laid: "1942-12-12",
  launched: "1943-05-01",
  commissioned: "1943-08-27",
  fate: "scrapped",
  fateText: "Sold for scrap, 24 November 1959",
  text: "Began as Coral Sea and was renamed Anzio on 15 September 1944. Her groups helped to sink five Japanese submarines.",
  carried: "Wildcats and Avengers of VC-33, then VC-82 and VC-13.",
  log: [
    { d: "1943-11-20", to: "1943-11-28", k: "b", t: "Strikes on Makin in the Gilbert Islands." },
    { d: "1944-01-31", k: "b", t: "Supports the landing at Kwajalein." },
    { d: "1944-06-15", k: "b", t: "Supports the landing on Saipan." },
    { d: "1944-12-18", k: "s", t: "Rides out the typhoon, and searches for survivors of the lost destroyers.", one: true },
    { d: "1945-02-16", to: "1945-03-08", k: "b", t: "Off Iwo Jima. Her aircraft sink the submarines I-368 on 26 February and RO-43 the same day.", one: true },
    { d: "1945-04-01", to: "1945-06", k: "b", t: "Off Okinawa." },
    { d: "1945-05-31", k: "b", t: "Her aircraft sink the submarine I-361, and I-13 on 16 July with her escorts.", one: true }
  ],
  captains: [
    { name: "Herbert Watson Taylor, Jr.", from: "1943-08-27", to: "1944-05-14" },
    { name: "Paul Wesley Watson", from: "1944-05-14", to: "1944-12-04" },
    { name: "George Cannon Montgomery", from: "1944-12-04", to: "1946-04" }
  ],
  photo: { src: "ships/anzio-cve57.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Coral_Sea_(CVE-57)_1943-1944.jpg", alt: "Photograph of the ship USS Anzio", caption: "USS Anzio, 1943 to 1944." },
  sources: [
    { title: "USS Anzio, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/a/anzio-cve-57-i.html" },
    { title: "USS Anzio (CVE-57)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Anzio_(CVE-57)" },
    { title: "USS Anzio, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2431.html" }
  ]
},
{
  id: "corregidor-cve58",
  name: "USS Corregidor",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-58",
  laid: "1942-12-17",
  launched: "1943-05-12",
  commissioned: "1943-08-31",
  fate: "scrapped",
  fateText: "Sold for scrap, 28 April 1959",
  text: "Commanded from September 1944 by Wade McClusky, who had led Enterprise's dive bombers at Midway.",
  carried: "Wildcats and Avengers of VC-41, later VC-83 and VC-42.",
  log: [
    { d: "1943-11-20", k: "b", t: "Supports the Gilbert Islands landings." },
    { d: "1944-01", to: "1944-03", k: "b", t: "Supports the landing at Kwajalein." },
    { d: "1944-04-22", to: "1944-04-26", k: "b", t: "Supports the landings at Hollandia, New Guinea." },
    { d: "1944-06", to: "1944-07", k: "b", t: "Saipan and Guam." },
    { d: "1945-01", to: "1945-04", k: "b", t: "Hunts submarines between Hawaii and the Marshall Islands." },
    { d: "1945-10-02", k: "s", t: "Begins voyages that bring troops home." }
  ],
  captains: [
    { name: "Roscoe Leroy Bowman", from: "1943-08-31", to: "1944-09-21" },
    { name: "Clarence Wade McClusky, Jr.", from: "1944-09-21", to: "1946-04-15", person: "mcclusky" }
  ],
  photo: { src: "ships/corregidor-cve58.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Corregidor_CVE58.png", alt: "Photograph of the ship USS Corregidor", caption: "USS Corregidor under way." },
  sources: [
    { title: "USS Corregidor, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/corregidor.html" },
    { title: "USS Corregidor", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Corregidor" },
    { title: "USS Corregidor, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2432.html" }
  ]
},
{
  id: "mission-bay-cve59",
  name: "USS Mission Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-59",
  laid: "1942-12-28",
  launched: "1943-05-26",
  commissioned: "1943-09-13",
  fate: "scrapped",
  fateText: "Sold for scrap, 30 April 1959",
  text: "Served in the Atlantic. She guarded President Roosevelt on his way home from Yalta.",
  carried: "Composite squadrons of Wildcats and Avengers.",
  log: [
    { d: "1943-12-26", k: "s", t: "Leaves for Casablanca on convoy duty.", one: true },
    { d: "1944", k: "s", t: "Carries Army aircraft to India and Casablanca." },
    { d: "1944-09", to: "1944-11", k: "b", t: "Hunts submarines in the Atlantic. Her escort Fessenden sinks U-1062 on 30 September." },
    { d: "1945-02-23", k: "s", t: "Meets the cruiser Quincy near Gibraltar, carrying President Roosevelt home from Yalta.", one: true },
    { d: "1945-03-29", to: "1945-05-14", k: "b", t: "Last anti-submarine patrols in the North Atlantic." }
  ],
  doubt: [
    "The loss of U-1062 is not in either history of the carrier. It comes from lists of German losses."
  ],
  captains: [
    { name: "William Lehigh Rees", from: "1943-09-13", to: "1944-06-29" },
    { name: "William Ellis Gentner, Jr.", from: "1944-06-29", to: "1944-07-12" },
    { name: "John Roger Ruhsenberger", from: "1944-07-12", to: "1945-05-31" },
    { name: "John Patrick Fitzsimmons", from: "1945-05-31", to: "1946-03-10" }
  ],
  photo: { src: "ships/mission-bay-cve59.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Mission_Bay_(CVE-59)_underway_on_10_August_1944_(NH_106582).jpg", alt: "Photograph of the ship USS Mission Bay", caption: "USS Mission Bay, 10 August 1944." },
  sources: [
    { title: "USS Mission Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/m/mission-bay.html" },
    { title: "USS Mission Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Mission_Bay" },
    { title: "USS Mission Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2433.html" }
  ]
},
{
  id: "guadalcanal-cve60",
  name: "USS Guadalcanal",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-60",
  laid: "1943-01-05",
  launched: "1943-06-05",
  commissioned: "1943-09-25",
  fate: "scrapped",
  fateText: "Sold for scrap, 30 April 1959",
  text: "Under Daniel Gallery her group captured the German submarine U-505.",
  carried: "Wildcats and Avengers of VC-13, VC-58 and VC-8.",
  log: [
    { d: "1944-01-16", k: "b", t: "Her aircraft sink U-544, a supply submarine." },
    { d: "1944-04-09", k: "b", t: "Aircraft and escorts sink U-515, and the next day aircraft sink U-68." },
    { d: "1944-06-04", k: "b", t: "Her group captures U-505 off West Africa, with its code books. It was the first enemy warship boarded and taken by the US Navy at sea since 1815.", one: true },
    { d: "1944-06-19", k: "s", t: "Brings U-505 into Bermuda under tow. The submarine is now a museum ship in Chicago." },
    { d: "1945", k: "s", t: "Qualifies pilots in carrier landings off Florida and in Cuban waters." }
  ],
  captains: [
    { name: "Daniel Vincent Gallery, Jr.", from: "1943-09-25", to: "1944-09-16", photo: { src: "ships/captains/gallery.jpg", url: "https://commons.wikimedia.org/wiki/File:Daniel_V._Gallery_Portrait.jpg" } },
    { name: "Burnham Clough McCaffree", from: "1944-09-16", to: "1945-08-08" },
    { name: "Shirley Snow Miller", from: "1945-08-08", to: "1946-07-15" }
  ],
  photo: { src: "ships/guadalcanal-cve60.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:Captured_German_submarine_U-505_lies_near_USS_Guadalcanal_(CVE-60)_on_4_June_1944_(80-G-49170).jpg", alt: "Photograph of the ship USS Guadalcanal", caption: "USS Guadalcanal with the captured submarine U-505 near her, 4 June 1944." },
  sources: [
    { title: "USS Guadalcanal, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/g/guadalcanal-i.html" },
    { title: "USS Guadalcanal (CVE-60)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Guadalcanal_(CVE-60)" },
    { title: "USS Guadalcanal, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2434.html" }
  ]
},
{
  id: "manila-bay-cve61",
  name: "USS Manila Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-61",
  laid: "1943-01-15",
  launched: "1943-07-10",
  commissioned: "1943-10-05",
  fate: "scrapped",
  fateText: "Sold for scrap, 2 September 1959",
  text: "Fought with Taffy 2 at Leyte Gulf, and was back in action one day after a suicide attack.",
  carried: "Wildcats and Avengers of VC-7, from September 1944 VC-80.",
  log: [
    { d: "1944-01-31", k: "b", t: "Supports the landing at Kwajalein." },
    { d: "1944-06-23", k: "b", t: "Launches Army P-47 fighters to Saipan while under air attack." },
    { d: "1944-10-25", k: "b", t: "Battle off Samar. Her aircraft attack Kurita's ships." },
    { d: "1945-01-05", k: "d", t: "Off Luzon a suicide aircraft goes through the flight deck and a second one grazes her. 14 men are killed and 52 wounded.", one: true },
    { d: "1945-02", to: "1945-04", k: "r", t: "Repaired in the United States." },
    { d: "1945-06-13", k: "b", t: "Strikes in the Ryukyu Islands." }
  ],
  losses: [
    { d: "1945-01-05", t: "Off Luzon", killed: "14 or 15", wounded: "52" }
  ],
  captains: [
    { name: "Boynton Lewis Braun", from: "1943-10-05", to: "1944-09-02" },
    { name: "Fitzhugh Lee", from: "1944-09-02", to: "1945-03-12", photo: { src: "ships/captains/fitzhugh-lee.jpg", url: "https://commons.wikimedia.org/wiki/File:VADM_Fitzhugh_Lee_III.jpg" } },
    { name: "Leon Wyman Johnson", from: "1945-03-12", to: "1946-07-31" }
  ],
  photo: { src: "ships/manila-bay-cve61.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Manila_Bay_(CVE-61)_underway_circa_1944.jpg", alt: "Photograph of the ship USS Manila Bay", caption: "USS Manila Bay, 1944." },
  sources: [
    { title: "USS Manila Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/m/manila-bay.html" },
    { title: "USS Manila Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Manila_Bay" },
    { title: "USS Manila Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2435.html" }
  ]
},
{
  id: "natoma-bay-cve62",
  name: "USS Natoma Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-62",
  laid: "1943-01-17",
  launched: "1943-07-20",
  commissioned: "1943-10-14",
  fate: "scrapped",
  fateText: "Sold for scrap, 30 July 1959",
  text: "Flagship of Taffy 2 at Leyte Gulf. She received the Presidential Unit Citation.",
  carried: "Wildcats and Avengers of VC-63, then VC-81, and in 1945 VC-9.",
  log: [
    { d: "1944-01-31", k: "b", t: "Supports the landings in the Marshall Islands." },
    { d: "1944-06-23", k: "b", t: "Launches Army P-47 fighters to Saipan.", one: true },
    { d: "1944-10-25", k: "b", t: "Battle off Samar. Her aircraft make repeated attacks on Kurita's force." },
    { d: "1945-01", k: "b", t: "Supports the Lingayen Gulf landing on Luzon." },
    { d: "1945-02-16", k: "b", t: "Off Iwo Jima." },
    { d: "1945-06-07", k: "d", t: "Off Okinawa a suicide aircraft tears a hole of 12 by 20 feet in the flight deck. One officer is killed and four men are wounded." },
    { d: "1945-06-20", k: "r", t: "Leaves for repair at Guam and then in the United States." }
  ],
  losses: [
    { d: "1945-06-07", t: "Off Okinawa", killed: "1", wounded: "4" }
  ],
  captains: [
    { name: "Harold Letcher Meadow", from: "1943-10-14", to: "1944-08-07" },
    { name: "Albert Kellogg Morehouse", from: "1944-08-07", to: "1945-03-01" },
    { name: "Bromfield Bradford Nichol", from: "1945-03-01", to: "1946-03-22" }
  ],
  photo: { src: "ships/natoma-bay-cve62.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Natoma_Bay_(CVE-62)_at_Tulagi_on_8_April_1944_(80-G-235018).jpg", alt: "Photograph of the ship USS Natoma Bay", caption: "USS Natoma Bay, 8 April 1944." },
  sources: [
    { title: "USS Natoma Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/n/natoma-bay.html" },
    { title: "USS Natoma Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Natoma_Bay" },
    { title: "USS Natoma Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2436.html" }
  ]
},
{
  id: "st-lo-cve63",
  name: "USS St. Lo (first Midway)",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-63",
  laid: "1943-01-23",
  launched: "1943-08-17",
  commissioned: "1943-10-23",
  fate: "sunk",
  fateText: "Sunk by a suicide aircraft off Samar, 25 October 1944",
  text: "The first major warship sunk by an organized suicide attack. She was named Midway until 10 October 1944.",
  carried: "Composite Squadron 65: Wildcats and Avengers.",
  log: [
    { d: "1944-06-15", k: "b", t: "Supports the landing on Saipan, and later Tinian.", one: true },
    { d: "1944-09", k: "b", t: "Supports the landing on Morotai." },
    { d: "1944-10-25", k: "b", t: "Battle off Samar with Taffy 3. Kurita's shells straddle her but do not hit.", one: true },
    { d: "1944-10-25", k: "f", t: "At 10:51 a Zero crashes through the flight deck. Bombs and torpedoes in the hangar explode, and she sinks about half an hour later. 113 men are killed or missing, and about 30 more die of their wounds.", one: true }
  ],
  lost: "1944-10-25",
  losses: [
    { d: "1944-10-25", t: "Battle off Samar", killed: "about 143", wounded: "about 400", note: "113 killed or missing, and about 30 who died of their wounds." }
  ],
  captains: [
    { name: "Francis Joseph McKenna", from: "1943-10-23", to: "1944-10-25" }
  ],
  photo: { src: "ships/st-lo-cve63.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_St._Lo_Cve63.jpg", alt: "Photograph of the ship USS St. Lo", caption: "USS St. Lo, first named Midway." },
  sources: [
    { title: "USS St. Lo, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/m/midway-ii.html" },
    { title: "USS St. Lo", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_St._Lo" },
    { title: "USS St. Lo, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2437.html" }
  ]
},
{
  id: "tripoli-cve64",
  name: "USS Tripoli",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-64",
  laid: "1943-02-01",
  launched: "1943-07-13",
  commissioned: "1943-10-31",
  fate: "scrapped",
  fateText: "Sold for scrap, January 1960",
  text: "Hunted submarines in the Atlantic, then ferried aircraft in the Pacific.",
  carried: "Wildcats and Avengers of VC-13, later VC-6.",
  log: [
    { d: "1944-04-19", k: "b", t: "One of her Avengers attacks a German submarine off the Cape Verde Islands, probably U-543. It escapes.", one: true },
    { d: "1944-09", k: "b", t: "Hunts submarines in the South Atlantic from Recife, Brazil." },
    { d: "1945", k: "s", t: "Ferry and training voyages in the Pacific." }
  ],
  doubt: [
    "The Navy's online history garbles the number of the submarine."
  ],
  captains: [
    { name: "Wendell Gray Switzer", from: "1943-10-31", to: "1944-07-20" },
    { name: "Thayer Talbot Tucker", from: "1944-07-20", to: "1945-05-06" },
    { name: "Louis Henry Hunte", from: "1945-05-06", to: "1946-04-30" }
  ],
  photo: { src: "ships/tripoli-cve64.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Tripoli_(CVE-64)_underway_in_April_1944_(2016.11.01).jpg", alt: "Photograph of the ship USS Tripoli", caption: "USS Tripoli, April 1944." },
  sources: [
    { title: "USS Tripoli, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/t/tripoli-i.html" },
    { title: "USS Tripoli (CVE-64)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Tripoli_(CVE-64)" },
    { title: "USS Tripoli, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2438.html" }
  ]
},
{
  id: "wake-island-cve65",
  name: "USS Wake Island",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-65",
  laid: "1943-02-06",
  launched: "1943-09-15",
  commissioned: "1943-11-07",
  fate: "scrapped",
  fateText: "Sold for scrap, 19 April 1946",
  text: "Fought in the Atlantic and the Pacific.",
  carried: "Atlantic: VC-58. In early 1945 VC-9 and VC-81 with Wildcats and Avengers.",
  log: [
    { d: "1944-07-02", k: "b", t: "One of her Avengers sinks U-543 near the Canary Islands." },
    { d: "1944-08-02", k: "b", t: "The destroyer escort Fiske of her group is torpedoed and lost in the North Atlantic." },
    { d: "1945-01", k: "b", t: "Supports the Lingayen Gulf landing on Luzon." },
    { d: "1945-02-16", to: "1945-03-08", k: "b", t: "Off Iwo Jima for 24 days." },
    { d: "1945-04-03", k: "d", t: "Off Okinawa a suicide aircraft explodes beside her and tears a hole 45 feet long below the waterline." },
    { d: "1945-04-10", to: "1945-05-20", k: "r", t: "Repaired in dry dock at Guam. She is judged unsafe for further front-line duty." }
  ],
  losses: [
    { d: "1945-04-03", t: "Off Okinawa", killed: "none", wounded: "none" }
  ],
  captains: [
    { name: "James Robert Tague", from: "1943-11-07", to: "1944-10-03" },
    { name: "Austen Volker Magly", from: "1944-10-03", to: "1945-11-02" }
  ],
  photo: { src: "ships/wake-island-cve65.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Wake_Island_(CVE-65)_underway_on_5_January_1945_(80-G-301306).jpg", alt: "Photograph of the ship USS Wake Island", caption: "USS Wake Island, 5 January 1945." },
  sources: [
    { title: "USS Wake Island, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/w/wake-island.html" },
    { title: "USS Wake Island", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Wake_Island" },
    { title: "USS Wake Island, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2439.html" }
  ]
},
{
  id: "white-plains-cve66",
  name: "USS White Plains",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-66",
  laid: "1943-02-11",
  launched: "1943-09-27",
  commissioned: "1943-11-15",
  fate: "scrapped",
  fateText: "Sold for scrap, 29 July 1958",
  text: "The first American carrier fired on at Samar. A near miss from Yamato almost stopped her engines.",
  carried: "Composite Squadron 4: Wildcats and Avengers.",
  log: [
    { d: "1944-06-15", k: "b", t: "Supports the landing on Saipan, then Tinian.", one: true },
    { d: "1944-09", k: "b", t: "Supports the landing on Peleliu." },
    { d: "1944-10-25", k: "d", t: "Battle off Samar with Taffy 3. Shells straddle and shake her but do not hit. At 11:08 a suicide aircraft crashes yards astern. Eleven men are injured." },
    { d: "1944-11-27", k: "r", t: "Reaches San Diego for repair." },
    { d: "1945", k: "s", t: "Ferries aircraft across the Pacific until the end of the war." }
  ],
  losses: [
    { d: "1944-10-25", t: "Battle off Samar", killed: "none", wounded: "11" }
  ],
  doubt: [
    "Her 5-inch gun is often said to have hit the cruiser Chokai and set off her torpedoes. A 2019 survey of the wreck found the torpedoes intact."
  ],
  captains: [
    { name: "Oscar Arthur Weller", from: "1943-11-15", to: "1944-07-16" },
    { name: "Dennis Joseph Sullivan", from: "1944-07-16", to: "1945-05-20" },
    { name: "Frederick Funke, Jr.", from: "1945-05-20", to: "1946-04" }
  ],
  photo: { src: "ships/white-plains-cve66.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_White_Plains_(CVE-66)_at_San_Diego,_8_March_1944.jpg", alt: "Photograph of the ship USS White Plains", caption: "USS White Plains, 8 March 1944." },
  sources: [
    { title: "USS White Plains, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/w/white-plains-i.html" },
    { title: "USS White Plains (CVE-66)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_White_Plains_(CVE-66)" },
    { title: "USS White Plains, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2440.html" }
  ]
},
{
  id: "solomons-cve67",
  name: "USS Solomons",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-67",
  laid: "1943-03-19",
  launched: "1943-10-06",
  commissioned: "1943-11-21",
  fate: "scrapped",
  fateText: "Scrapped in 1947",
  text: "Hunted submarines in the South Atlantic from Recife, Brazil.",
  carried: "Composite Squadron 9: Wildcats and Avengers.",
  log: [
    { d: "1944-03", k: "b", t: "First patrol from Recife." },
    { d: "1944-06-15", k: "b", t: "Her aircraft sink U-860 south of St. Helena. Several aircraft crews are lost in the fight.", one: true },
    { d: "1944-08", k: "s", t: "Returns to Norfolk, and trains pilots along the East Coast until the end of the war." }
  ],
  doubt: [
    "The Navy's online ship history is wrong for this ship: it says that she spent the war ferrying at Midway and gives the building dates of another vessel. The dates here are from Wikipedia and uboat.net."
  ],
  captains: [
    { name: "Marion Edward Crist", from: "1943-11-21", to: "1945-01-08" },
    { name: "Richard Stanley Moss", from: "1945-01-08", to: "1946-02-15" }
  ],
  photo: { src: "ships/solomons-cve67.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Solomons_CVE67.jpg", alt: "Photograph of the ship USS Solomons", caption: "USS Solomons, about 1945." },
  sources: [
    { title: "USS Solomons, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/solomons-i.html" },
    { title: "USS Solomons", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Solomons" },
    { title: "USS Solomons, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2441.html" }
  ]
},
{
  id: "kalinin-bay-cve68",
  name: "USS Kalinin Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-68",
  laid: "1943-04-26",
  launched: "1943-10-15",
  commissioned: "1943-11-27",
  fate: "scrapped",
  fateText: "Sold for scrap, 8 December 1946",
  text: "Hit by 15 shells at Samar and then by two suicide aircraft, and still reached port.",
  carried: "Composite Squadron 3: Wildcats and Avengers.",
  log: [
    { d: "1944-06", to: "1944-07", k: "b", t: "Supports the landings on Saipan and Guam." },
    { d: "1944-09", k: "b", t: "Supports the landings on Peleliu and Angaur." },
    { d: "1944-10-25", k: "d", t: "Battle off Samar with Taffy 3. The Navy counts 15 shell hits, the first at 07:50. Two suicide aircraft then hit her. Five men are killed and 55 wounded." },
    { d: "1944-11-27", to: "1945-01-18", k: "r", t: "Repaired at San Diego. Afterward she ferries aircraft." }
  ],
  losses: [
    { d: "1944-10-25", t: "Battle off Samar", killed: "5", wounded: "about 55", note: "Four of her airmen were also killed." }
  ],
  doubt: [
    "Wikipedia describes fewer shell hits than the Navy's ship history."
  ],
  captains: [
    { name: "Charles Randall Brown", from: "1943-11-27", to: "1944-10-03", photo: { src: "ships/captains/charles-brown.jpg", url: "https://commons.wikimedia.org/wiki/File:NH_56283-KN_Admiral_Charles_Randall_Brown,_USN.jpg" } },
    { name: "Thomas Binney Williamson", from: "1944-10-03", to: "1945-05-30" },
    { name: "Julian David Greer", from: "1945-05-30", to: "1946-05-15" }
  ],
  photo: { src: "ships/kalinin-bay-cve68.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Kalinin_Bay_(CVE-68)_underway_at_sea,_circa_in_1944.jpg", alt: "Photograph of the ship USS Kalinin Bay", caption: "USS Kalinin Bay, about 1944." },
  sources: [
    { title: "USS Kalinin Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/k/kalinin-bay.html" },
    { title: "USS Kalinin Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Kalinin_Bay" },
    { title: "USS Kalinin Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2442.html" }
  ]
},
{
  id: "kasaan-bay-cve69",
  name: "USS Kasaan Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-69",
  laid: "1943-05-11",
  launched: "1943-10-24",
  commissioned: "1943-12-04",
  fate: "scrapped",
  fateText: "Scrapped in March 1960",
  text: "One of two American carriers that supported the invasion of southern France.",
  carried: "For southern France: Hellcats of VF-74.",
  log: [
    { d: "1944-06-17", k: "s", t: "Brings 342 survivors of Block Island to New York." },
    { d: "1944-08-15", to: "1944-08-30", k: "b", t: "Operation Dragoon. Strikes German forces in southern France.", one: true },
    { d: "1945-01", k: "s", t: "Moves to the Pacific, and carries replacement aircraft to Guam and Ulithi." },
    { d: "1945-06", to: "1945-08", k: "b", t: "Hunts submarines between the Marshalls and the Marianas." }
  ],
  captains: [
    { name: "Bradford Ellsworth Grow", from: "1943-12-04", to: "1944-11-22" },
    { name: "Albert Noble Perkins", from: "1944-11-22", to: "1946-03" }
  ],
  photo: { src: "ships/kasaan-bay-cve69.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Kasaan_Bay_(CVE-69)_in_Narragansett_Bay_1944.jpg", alt: "Photograph of the ship USS Kasaan Bay", caption: "USS Kasaan Bay, 16 September 1944." },
  sources: [
    { title: "USS Kasaan Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/k/kasaan-bay.html" },
    { title: "USS Kasaan Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Kasaan_Bay" },
    { title: "USS Kasaan Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2443.html" }
  ]
},
{
  id: "fanshaw-bay-cve70",
  name: "USS Fanshaw Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-70",
  laid: "1943-05-18",
  launched: "1943-11-01",
  commissioned: "1943-12-09",
  fate: "scrapped",
  fateText: "Sold for scrap, 26 August 1959",
  text: "Flagship of Clifton Sprague's Taffy 3 at Samar.",
  carried: "Wildcats and Avengers of VC-68. At Okinawa VOC-2.",
  log: [
    { d: "1944-06-15", k: "b", t: "Supports the landing on Saipan." },
    { d: "1944-06-17", k: "d", t: "A bomb goes through the after elevator. 14 men are killed and 23 wounded.", one: true },
    { d: "1944-07", k: "r", t: "Repaired at Pearl Harbor." },
    { d: "1944-09-15", k: "b", t: "Supports the landing on Morotai." },
    { d: "1944-10-25", k: "d", t: "Battle off Samar. Several 8-inch shells hit her. Four men are killed." },
    { d: "1945-03-25", to: "1945-05-28", k: "b", t: "Off Okinawa.", one: true }
  ],
  losses: [
    { d: "1944-06-17", t: "Off Saipan", killed: "14", wounded: "23" },
    { d: "1944-10-25", t: "Battle off Samar", killed: "4", wounded: "4" }
  ],
  doubt: [
    "Counts of the shells that hit her at Samar range from four to six, and wounded from four to twenty."
  ],
  captains: [
    { name: "Douglas Pollock Johnson", from: "1943-12-09", to: "1945-01-10" },
    { name: "Murr Edward Arnold", from: "1945-01-10", to: "1945-09-09" }
  ],
  photo: { src: "ships/fanshaw-bay-cve70.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Fanshaw_Bay_(CVE-70)_transporting_aircraft_on_17_January_1944_(NH_106573).jpg", alt: "Photograph of the ship USS Fanshaw Bay", caption: "USS Fanshaw Bay, 17 January 1944." },
  sources: [
    { title: "USS Fanshaw Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/f/fanshaw-bay.html" },
    { title: "USS Fanshaw Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Fanshaw_Bay" },
    { title: "USS Fanshaw Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2444.html" }
  ]
},
{
  id: "kitkun-bay-cve71",
  name: "USS Kitkun Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-71",
  laid: "1943-05-03",
  launched: "1943-11-08",
  commissioned: "1943-12-15",
  fate: "scrapped",
  fateText: "Sold for scrap, 18 November 1946",
  text: "Hit by suicide aircraft at Samar and again off Luzon.",
  carried: "Wildcats and Avengers of VC-5, then VC-91.",
  log: [
    { d: "1944-06", to: "1944-08", k: "b", t: "Supports the landings on Saipan and Tinian." },
    { d: "1944-09", k: "b", t: "Supports the landings on Peleliu and Angaur." },
    { d: "1944-10-25", k: "d", t: "Battle off Samar with Taffy 3. A suicide aircraft hits the port walkway and its bomb explodes. One man is killed and 16 are wounded." },
    { d: "1945-01-08", k: "d", t: "Off Lingayen Gulf a suicide aircraft hits at the waterline and a stray American shell hits her bow. 16 men are killed and 37 wounded.", one: true },
    { d: "1945-02-28", to: "1945-04", k: "r", t: "Repaired at San Pedro, California." },
    { d: "1945-07", k: "b", t: "Joins the fleet off Japan at the end of the war." }
  ],
  losses: [
    { d: "1944-10-25", t: "Battle off Samar", killed: "1", wounded: "16" },
    { d: "1945-01-08", t: "Off Lingayen Gulf", killed: "16", wounded: "37" }
  ],
  captains: [
    { name: "John Perry Whitney", from: "1943-12-15", to: "1944-11-04" },
    { name: "Albert Handly", from: "1944-11-04", to: "1945-08-11" },
    { name: "John Francis Greenslade", from: "1945-08-11", to: "1946-02-28" }
  ],
  photo: { src: "ships/kitkun-bay-cve71.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Kitkun_Bay_cve71.jpg", alt: "Photograph of the ship USS Kitkun Bay", caption: "USS Kitkun Bay under way." },
  sources: [
    { title: "USS Kitkun Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/k/kitkun-bay.html" },
    { title: "USS Kitkun Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Kitkun_Bay" },
    { title: "USS Kitkun Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2445.html" }
  ]
},
{
  id: "tulagi-cve72",
  name: "USS Tulagi",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-72",
  laid: "1943-06-07",
  launched: "1943-11-15",
  commissioned: "1943-12-21",
  fate: "scrapped",
  fateText: "Sold for scrap in 1946",
  text: "Fought in the Mediterranean and the Pacific.",
  carried: "For southern France: Hellcats of VOF-1, trained to direct naval gunfire. In 1945 VC-92 with Wildcats and Avengers.",
  log: [
    { d: "1944-06-06", k: "s", t: "Delivers Army aircraft at Casablanca." },
    { d: "1944-08-15", to: "1944-08-21", k: "b", t: "Operation Dragoon. Her aircraft fly 68 missions and 276 sorties over southern France." },
    { d: "1945-01", k: "b", t: "Supports the Lingayen Gulf landing on Luzon." },
    { d: "1945-03", to: "1945-06", k: "b", t: "Off Okinawa, with a strike on Miyako Jima." }
  ],
  captains: [
    { name: "Joseph Campbell Cronin", from: "1943-12-21", to: "1945-05-08" },
    { name: "William Virginius Davis, Jr.", from: "1945-05-08", to: "1946-03-18" }
  ],
  photo: { src: "ships/tulagi-cve72.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Tulagi_(CVE-72)_at_anchor_off_Norfolk,_Virginia_(USA),_on_18_May_1944_(80-G-230516).jpg", alt: "Photograph of the ship USS Tulagi", caption: "USS Tulagi, 18 May 1944." },
  sources: [
    { title: "USS Tulagi, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/t/tulagi.html" },
    { title: "USS Tulagi", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Tulagi" },
    { title: "USS Tulagi, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2446.html" }
  ]
},
{
  id: "gambier-bay-cve73",
  name: "USS Gambier Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-73",
  laid: "1943-07-10",
  launched: "1943-11-22",
  commissioned: "1943-12-28",
  fate: "sunk",
  fateText: "Sunk by gunfire off Samar, 25 October 1944",
  text: "The only American carrier sunk by the guns of surface ships in the war.",
  carried: "Composite Squadron 10: Wildcats and Avengers.",
  log: [
    { d: "1944-06-15", to: "1944-07", k: "b", t: "Supports the landings on Saipan and Tinian." },
    { d: "1944-09", k: "b", t: "Supports the landings on Peleliu and Angaur." },
    { d: "1944-10-25", k: "f", t: "Battle off Samar with Taffy 3. Cruisers and battleships of Kurita's force hit her repeatedly from about 08:10. She capsizes at 09:07 and sinks at 09:11. 147 men are killed by one count, and the survivors spend up to two days in the water.", one: true }
  ],
  lost: "1944-10-25",
  losses: [
    { d: "1944-10-25", t: "Battle off Samar", killed: "122 to 147", wounded: "not found" }
  ],
  doubt: [
    "Whether Yamato or a cruiser made the first or the fatal hits is disputed. Counts of the dead range from 122 to about 147."
  ],
  captains: [
    { name: "Hugh Hilton Goodwin", from: "1943-12-28", to: "1944-08-18", photo: { src: "ships/captains/goodwin.jpg", url: "https://commons.wikimedia.org/wiki/File:Hugh_H._Goodwin.png" } },
    { name: "Walter Victor Rudolph Vieweg", from: "1944-08-18", to: "1944-10-25" }
  ],
  photo: { src: "ships/gambier-bay-cve73.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:CVE_73_Gambier_Bay.jpg", alt: "Photograph of the ship USS Gambier Bay", caption: "USS Gambier Bay under way." },
  sources: [
    { title: "USS Gambier Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/g/gambier-bay.html" },
    { title: "USS Gambier Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Gambier_Bay" },
    { title: "USS Gambier Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2447.html" }
  ]
},
{
  id: "nehenta-bay-cve74",
  name: "USS Nehenta Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-74",
  laid: "1943-07-20",
  launched: "1943-11-28",
  commissioned: "1944-01-03",
  fate: "scrapped",
  fateText: "Sold for scrap, 29 June 1960",
  text: "Guarded the oilers that kept the fast carriers at sea.",
  carried: "Wildcats and Avengers of VC-11.",
  log: [
    { d: "1944-07", k: "b", t: "Supports the landing on Tinian, then patrols off Guam and Saipan." },
    { d: "1944-08", to: "1945-01", k: "b", t: "Escorts the replenishment group of the Third Fleet." },
    { d: "1944-12-18", k: "d", t: "Damaged in the typhoon.", one: true },
    { d: "1945-01-12", k: "b", t: "Shoots down an attacking aircraft." },
    { d: "1945-06-07", k: "b", t: "Under suicide attack off Okinawa." },
    { d: "1945-08-31", k: "s", t: "Supports the occupation of Japan, and drops supplies to prisoners of war." }
  ],
  losses: [
    { d: "1944-12-18", t: "Typhoon", killed: "none", wounded: "none", note: "Not named in the fleet's official list of men lost in the storm.", one: true }
  ],
  captains: [
    { name: "Horace Bushnell Butterfield", from: "1944-01-03", to: "1944-12-27" },
    { name: "Edward Orrick McDonnell", from: "1944-12-27", to: "1945-09-25", photo: { src: "ships/captains/mcdonnell.jpg", url: "https://commons.wikimedia.org/wiki/File:Edward_O._McDonnell_4.jpg" } }
  ],
  photo: { src: "ships/nehenta-bay-cve74.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Nehenta_Bay_(CVE-74)_underway_at_sea,_in_1944_(L45-196.03.01).jpg", alt: "Photograph of the ship USS Nehenta Bay", caption: "USS Nehenta Bay, 1944." },
  sources: [
    { title: "USS Nehenta Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/n/nehenta-bay.html" },
    { title: "USS Nehenta Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Nehenta_Bay" },
    { title: "USS Nehenta Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2448.html" },
    { title: "Personnel Casualties Suffered by Third Fleet, 17-18 December 1944", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/p/pacific-typhoon-18-december-1944/personnel-casualties-suffered-by-third-fleet-17-18-december-1944-compiled-from-official-sources.html" }
  ]
},
{
  id: "hoggatt-bay-cve75",
  name: "USS Hoggatt Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-75",
  laid: "1943-08-17",
  launched: "1943-12-04",
  commissioned: "1944-01-11",
  fate: "scrapped",
  fateText: "Scrapped in May 1960",
  text: "Led the group in which the destroyer escort England finished her record run against submarines.",
  carried: "Wildcats and Avengers of VC-14, later VC-88.",
  log: [
    { d: "1944-05-31", k: "b", t: "England of her group sinks the submarine RO-105.", one: true },
    { d: "1944-06-11", k: "b", t: "Taylor of her group sinks RO-111.", one: true },
    { d: "1944-07", to: "1944-10", k: "b", t: "The Marianas and Palau campaigns." },
    { d: "1945-01-06", to: "1945-01-17", k: "b", t: "Supports the Lingayen Gulf landing on Luzon." },
    { d: "1945-05-08", k: "b", t: "Arrives off Okinawa." },
    { d: "1945-09", k: "s", t: "Supports the occupation of northern Japan." }
  ],
  captains: [
    { name: "William Vincent Saunders", from: "1944-01-11", to: "1944-12-22" },
    { name: "Josephus Asa Briggs", from: "1944-12-22", to: "1945-09-14" }
  ],
  photo: { src: "ships/hoggatt-bay-cve75.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Hoggat_Bay_(CVE-75)_in_January_1944.jpeg", alt: "Photograph of the ship USS Hoggatt Bay", caption: "USS Hoggatt Bay, January 1944." },
  sources: [
    { title: "USS Hoggatt Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/h/hoggatt-bay.html" },
    { title: "USS Hoggatt Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Hoggatt_Bay" },
    { title: "USS Hoggatt Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2449.html" }
  ]
},
{
  id: "kadashan-bay-cve76",
  name: "USS Kadashan Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-76",
  laid: "1943-09-02",
  launched: "1943-12-11",
  commissioned: "1944-01-18",
  fate: "scrapped",
  fateText: "Sold for scrap in 1959 or 1960",
  text: "One of her pilots, Hans Jensen, first sighted Kurita's fleet approaching Samar.",
  carried: "Wildcats and Avengers of VC-20.",
  log: [
    { d: "1944-09-15", k: "b", t: "Supports the landing on Peleliu." },
    { d: "1944-10-25", k: "b", t: "Battle off Samar with Taffy 2. Ensign Hans Jensen reports Kurita's ships and attacks alone.", one: true },
    { d: "1945-01-08", k: "d", t: "Off Luzon a suicide aircraft hits at the waterline. Fires and flooding are controlled after an hour and a half.", one: true },
    { d: "1945-02-13", k: "r", t: "Reaches San Francisco for repair." },
    { d: "1945-09", k: "s", t: "Brings troops home." }
  ],
  losses: [
    { d: "1945-01-08", t: "Off Luzon", killed: "none", wounded: "3" }
  ],
  doubt: [
    "The Navy's ship history gives 13 August 1959 for her scrapping. Wikipedia gives a sale in February 1960."
  ],
  captains: [
    { name: "Robert Nisbet Hunter", from: "1944-01-18", to: "1945-02-06" },
    { name: "Jack Pendleton Monroe", from: "1945-02-06", to: "1946-02-08" }
  ],
  photo: { src: "ships/kadashan-bay-cve76.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Kadashan_Bay_(CVE-76)_transporting_aircraft_c1945.jpeg", alt: "Photograph of the ship USS Kadashan Bay", caption: "USS Kadashan Bay, about 1945." },
  sources: [
    { title: "USS Kadashan Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/k/kadashan-bay.html" },
    { title: "USS Kadashan Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Kadashan_Bay" },
    { title: "USS Kadashan Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2450.html" }
  ]
},
{
  id: "marcus-island-cve77",
  name: "USS Marcus Island",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-77",
  laid: "1943-09-15",
  launched: "1943-12-16",
  commissioned: "1944-01-26",
  fate: "scrapped",
  fateText: "Sold for scrap, 29 February 1960",
  text: "Fought in the Palaus, at Leyte Gulf, Mindoro, Lingayen and Okinawa.",
  carried: "Wildcats and Avengers of VC-21, from February 1945 VC-87.",
  log: [
    { d: "1944-09-12", k: "b", t: "Strikes on Peleliu and Angaur before the landings." },
    { d: "1944-10-25", k: "b", t: "Battle off Samar with Taffy 2." },
    { d: "1944-12-15", k: "d", t: "Off Mindoro two suicide aircraft crash close to her bow, causing minor damage and several casualties.", one: true },
    { d: "1945-01-09", k: "b", t: "Supports the Lingayen Gulf landing.", one: true },
    { d: "1945-03-26", to: "1945-04-29", k: "b", t: "Off Okinawa." }
  ],
  losses: [
    { d: "1944-12-15", t: "Off Mindoro", killed: "1", wounded: "7", one: true }
  ],
  captains: [
    { name: "Charles Frederick Greber", from: "1944-01-26", to: "1945-02-01" },
    { name: "Howard Vaniman Hopkins", from: "1945-02-01", to: "late 1945" }
  ],
  photo: { src: "ships/marcus-island-cve77.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Marcus_Island_(CVE-77)_in_San_Pedro_Bay,_8_May_1944.jpg", alt: "Photograph of the ship USS Marcus Island", caption: "USS Marcus Island, 8 May 1944." },
  sources: [
    { title: "USS Marcus Island, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/m/marcus-island.html" },
    { title: "USS Marcus Island", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Marcus_Island" },
    { title: "USS Marcus Island, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2451.html" }
  ]
},
{
  id: "savo-island-cve78",
  name: "USS Savo Island",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-78",
  laid: "1943-09-27",
  launched: "1943-12-22",
  commissioned: "1944-02-03",
  fate: "scrapped",
  fateText: "Sold for scrap, 29 February 1960",
  text: "Received the Presidential Unit Citation for service from the Palaus to Okinawa.",
  carried: "Wildcats and Avengers of VC-27, the highest-scoring composite squadron. In 1945 VC-91.",
  log: [
    { d: "1944-09", k: "b", t: "Supports the landing on Peleliu." },
    { d: "1944-10-25", k: "b", t: "Battle off Samar with Taffy 2. Her aircraft make six strikes on the Japanese ships.", one: true },
    { d: "1945-01-05", k: "d", t: "Off Luzon a suicide aircraft grazes the ship.", one: true },
    { d: "1945-03-26", to: "1945-04-27", k: "b", t: "Kerama Retto, Okinawa and Sakishima." }
  ],
  losses: [
    { d: "1945-01-05", t: "Off Luzon", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Clarence Eugene Ekstrom", from: "1944-02-03", to: "1945-01-19", photo: { src: "ships/captains/ekstrom.jpg", url: "https://commons.wikimedia.org/wiki/File:Vice_Adm._Clarence_Ekstrom_(cropped).jpg" } },
    { name: "William Donald Anderson", from: "1945-01-19", to: "1945-12-15" }
  ],
  photo: { src: "ships/savo-island-cve78.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Savo_Island_(CVE-78)_underway_on_25_May_1944_(80-G-409217).jpg", alt: "Photograph of the ship USS Savo Island", caption: "USS Savo Island, 25 May 1944." },
  sources: [
    { title: "USS Savo Island, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/savo-island.html" },
    { title: "USS Savo Island", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Savo_Island" },
    { title: "USS Savo Island, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2452.html" }
  ]
},
{
  id: "ommaney-bay-cve79",
  name: "USS Ommaney Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-79",
  laid: "1943-10-06",
  launched: "1943-12-29",
  commissioned: "1944-02-11",
  fate: "sunk",
  fateText: "Sunk after a suicide attack in the Sulu Sea, 4 January 1945",
  text: "Lost on the way to the Luzon landings.",
  carried: "Composite Squadron 75: Wildcats and Avengers.",
  log: [
    { d: "1944-09", k: "b", t: "Supports the landings on Peleliu and Angaur." },
    { d: "1944-10-25", k: "b", t: "Battle off Samar with Taffy 2. Her aircraft bomb the cruiser Mogami." },
    { d: "1944-12-12", to: "1944-12-17", k: "b", t: "Supports the landing on Mindoro.", one: true },
    { d: "1945-01-04", k: "f", t: "A twin-engined suicide aircraft reaches her unseen. One bomb explodes among fueled aircraft and one near the engine rooms. She burns, and the destroyer Burns sinks her." }
  ],
  lost: "1945-01-04",
  losses: [
    { d: "1945-01-04", t: "Sulu Sea", killed: "93", wounded: "65", note: "Two or three men of the ship that came to help were also killed. The Navy counts 95 in all." }
  ],
  doubt: [
    "The dead are given as 95 by the Navy, including two men on a rescue ship, and as 93 and three rescuers by Wikipedia."
  ],
  captains: [
    { name: "Howard Leyland Young", from: "1944-02-11", to: "1945-01-04" }
  ],
  photo: { src: "ships/ommaney-bay-cve79.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Ommaney_Bay_(CVE-79)_underway_off_Hawaii_July_1944.jpg", alt: "Photograph of the ship USS Ommaney Bay", caption: "USS Ommaney Bay, July 1944." },
  sources: [
    { title: "USS Ommaney Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/o/ommaney_bay.html" },
    { title: "USS Ommaney Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Ommaney_Bay" },
    { title: "USS Ommaney Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2453.html" }
  ]
},
{
  id: "petrof-bay-cve80",
  name: "USS Petrof Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-80",
  laid: "1943-10-15",
  launched: "1944-01-05",
  commissioned: "1944-02-18",
  fate: "scrapped",
  fateText: "Scrapped in September 1959",
  text: "Missed by several suicide aircraft on 25 October 1944.",
  carried: "Wildcats and Avengers of VC-76, and in 1945 VC-93.",
  log: [
    { d: "1944-09-15", k: "b", t: "Supports the landings on Peleliu and Angaur." },
    { d: "1944-10-25", k: "b", t: "Battle of Leyte Gulf with Taffy 1. Four suicide aircraft dive at her about noon, and none hits." },
    { d: "1945-01", k: "b", t: "Supports the Lingayen Gulf landing." },
    { d: "1945-02", to: "1945-03", k: "b", t: "Off Iwo Jima, 786 sorties." },
    { d: "1945-03", to: "1945-05", k: "b", t: "Off Okinawa. Her fighters shoot down 17 aircraft." }
  ],
  captains: [
    { name: "Joseph Lester Kane", from: "1944-02-18", to: "1944-12-05" },
    { name: "Ralph Sperry Clarke", from: "1944-12-05", to: "1945-08-10" },
    { name: "Raymond Randolph Waller", from: "1945-08-10" }
  ],
  photo: { src: "ships/petrof-bay-cve80.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Petrof_Bay_(CVE-80)_underway_on_21_June_1944_(NH_64672).jpg", alt: "Photograph of the ship USS Petrof Bay", caption: "USS Petrof Bay, 21 June 1944." },
  sources: [
    { title: "USS Petrof Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/p/petrof-bay.html" },
    { title: "USS Petrof Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Petrof_Bay" },
    { title: "USS Petrof Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2454.html" }
  ]
},
{
  id: "rudyerd-bay-cve81",
  name: "USS Rudyerd Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-81",
  laid: "1943-10-24",
  launched: "1944-01-12",
  commissioned: "1944-02-25",
  fate: "scrapped",
  fateText: "Sold for scrap, January 1960",
  text: "Escorted the oilers of the fast carriers, then supported two landings.",
  carried: "Wildcats and Avengers of VC-77, from March 1945 VC-96.",
  log: [
    { d: "1944-10-18", k: "b", t: "Takes on survivors of the torpedoed cruiser Houston.", one: true },
    { d: "1945", k: "s", t: "Brings troops home." },
    { d: "1945-02-18", to: "1945-03-08", k: "b", t: "Off Iwo Jima." },
    { d: "1945-03-25", to: "1945-04-17", k: "b", t: "Off Okinawa. VC-96 flies 1,257 missions.", one: true }
  ],
  captains: [
    { name: "Curtis Stanton Smiley", from: "1944-02-25", to: "1945-02-03" },
    { name: "John Golden Foster, Jr.", from: "1945-02-03" }
  ],
  photo: { src: "ships/rudyerd-bay-cve81.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Rudyerd_Bay_(CVE-81)_underway_in_1944.jpeg", alt: "Photograph of the ship USS Rudyerd Bay", caption: "USS Rudyerd Bay, 19 July 1944." },
  sources: [
    { title: "USS Rudyerd Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/r/rudyerd-bay.html" },
    { title: "USS Rudyerd Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Rudyerd_Bay" },
    { title: "USS Rudyerd Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2455.html" }
  ]
},
{
  id: "saginaw-bay-cve82",
  name: "USS Saginaw Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-82",
  laid: "1943-11-01",
  launched: "1944-01-19",
  commissioned: "1944-03-02",
  fate: "scrapped",
  fateText: "Sold for scrap, 27 November 1959",
  text: "Flagship of an escort carrier group in the Palaus and at Leyte.",
  carried: "Wildcats and Avengers of VC-78, and in 1945 VC-88.",
  log: [
    { d: "1944-09-15", k: "b", t: "Supports the landings on Peleliu and Angaur." },
    { d: "1944-10-24", k: "s", t: "Sent to Morotai for new aircraft, and so misses the Battle of Leyte Gulf." },
    { d: "1944-11-10", k: "d", t: "Slightly damaged when the ammunition ship Mount Hood explodes at Manus." },
    { d: "1945-01-02", to: "1945-01-21", k: "b", t: "Supports the Lingayen Gulf landing." },
    { d: "1945-02-19", to: "1945-03-11", k: "b", t: "Off Iwo Jima." },
    { d: "1945-03-25", to: "1945-04-29", k: "b", t: "Off Okinawa.", one: true }
  ],
  losses: [
    { d: "1944-11-10", t: "Explosion of the Mount Hood, Manus", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Frank Carlin Sutton, Jr.", from: "1944-03-02", to: "1945-03-15" },
    { name: "Robert Goldthwaite", from: "1945-03-15", to: "1946-03-01" }
  ],
  photo: { src: "ships/saginaw-bay-cve82.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Saginaw_Bay_(CVE-82)_underway_at_sea,_circa_1944.jpg", alt: "Photograph of the ship USS Saginaw Bay", caption: "USS Saginaw Bay, about 1944." },
  sources: [
    { title: "USS Saginaw Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/saginaw-bay.html" },
    { title: "USS Saginaw Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Saginaw_Bay" },
    { title: "USS Saginaw Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2456.html" }
  ]
},
{
  id: "sargent-bay-cve83",
  name: "USS Sargent Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-83",
  laid: "1943-11-08",
  launched: "1944-01-31",
  commissioned: "1944-03-09",
  fate: "scrapped",
  fateText: "Sold for scrap, 30 July 1959",
  text: "Supported the fleet's oilers, then Iwo Jima and Okinawa.",
  carried: "Wildcats and Avengers of VC-79, and in 1945 VC-83.",
  log: [
    { d: "1944-08", to: "1945-01", k: "b", t: "Escorts the replenishment groups of the Third Fleet." },
    { d: "1945-02-16", to: "1945-03-11", k: "b", t: "Off Iwo Jima." },
    { d: "1945-03-25", to: "1945-06-20", k: "b", t: "Off Okinawa, with repairs at Guam from 15 May to 2 June." }
  ],
  doubt: [
    "Decommissioned on 23 June or 23 July 1946, depending on the source."
  ],
  captains: [
    { name: "William Theodore Rassieur", from: "1944-03-09", to: "1945-03-16" },
    { name: "Richard Maxey Oliver", from: "1945-03-16" }
  ],
  photo: { src: "ships/sargent-bay-cve83.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Sargent_Bay_(CVE-83)_underway_1944.jpg", alt: "Photograph of the ship USS Sargent Bay", caption: "USS Sargent Bay, 1944." },
  sources: [
    { title: "USS Sargent Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/sargent-bay.html" },
    { title: "USS Sargent Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Sargent_Bay" },
    { title: "USS Sargent Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2457.html" }
  ]
},
{
  id: "shamrock-bay-cve84",
  name: "USS Shamrock Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-84",
  laid: "1943-11-15",
  launched: "1944-02-04",
  commissioned: "1944-03-15",
  fate: "scrapped",
  fateText: "Scrapped in November 1959",
  text: "Began in the Atlantic, and was sent to the Pacific after the losses at Leyte Gulf.",
  carried: "12 Avengers and 20 Wildcats of VC-94, later VC-96.",
  log: [
    { d: "1944", k: "s", t: "Two transport voyages to Casablanca." },
    { d: "1945-01-09", to: "1945-01-17", k: "b", t: "Supports the Lingayen Gulf landing with 571 sorties.", one: true },
    { d: "1945-02-16", k: "b", t: "Escorts the supply ships of the Iwo Jima operation." },
    { d: "1945-04-07", to: "1945-05-11", k: "b", t: "Off Okinawa, and again until mid-June." }
  ],
  captains: [
    { name: "Frank Trenwith Ward, Jr.", from: "1944-03-15", to: "1945-05-20" },
    { name: "James Edward Leeper", from: "1945-05-20" }
  ],
  photo: { src: "ships/shamrock-bay-cve84.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Shamrock_Bay_(CVE-84)_underway_on_11_November_1944_Birds_Eye.jpg", alt: "Photograph of the ship USS Shamrock Bay", caption: "USS Shamrock Bay, 11 November 1944." },
  sources: [
    { title: "USS Shamrock Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/shamrock-bay.html" },
    { title: "USS Shamrock Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Shamrock_Bay" },
    { title: "USS Shamrock Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2458.html" }
  ]
},
{
  id: "shipley-bay-cve85",
  name: "USS Shipley Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-85",
  laid: "1943-11-22",
  launched: "1944-02-12",
  commissioned: "1944-03-21",
  fate: "scrapped",
  fateText: "Sold for scrap, 2 October 1959",
  text: "Supplied aircraft to the fast carriers off the Philippines.",
  carried: "Aircraft as cargo. Off Okinawa VC-96.",
  log: [
    { d: "1944-10-17", to: "1945-01-12", k: "b", t: "Three supply voyages to the fast carriers off Samar and Luzon." },
    { d: "1945-05", k: "b", t: "Combat operations off Okinawa." },
    { d: "1945-05-16", k: "d", t: "Her gasoline tanks are damaged while refueling. She is repaired at Guam and returns on 9 June." },
    { d: "1945-09-26", k: "s", t: "Brings troops home." }
  ],
  losses: [
    { d: "1945-05-16", t: "Refueling accident", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Edgar Tilghman Neale", from: "1944-03-21", to: "1945-02-01" },
    { name: "Austin Wadsworth Wheelock", from: "1945-02-01", to: "1945-10-18" }
  ],
  photo: { src: "ships/shipley-bay-cve85.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Shipley_Bay_(CVE-85).jpg", alt: "Photograph of the ship USS Shipley Bay", caption: "USS Shipley Bay, 18 May 1944." },
  sources: [
    { title: "USS Shipley Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/shipley-bay.html" },
    { title: "USS Shipley Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Shipley_Bay" },
    { title: "USS Shipley Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2459.html" }
  ]
},
{
  id: "sitkoh-bay-cve86",
  name: "USS Sitkoh Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-86",
  laid: "1943-11-23",
  launched: "1944-02-19",
  commissioned: "1944-03-28",
  fate: "scrapped",
  fateText: "Scrapped in January 1961",
  text: "Ferry and replenishment carrier.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1944", k: "s", t: "Carries aircraft to the Marshalls, the Marianas and Manus." },
    { d: "1945-04-07", k: "b", t: "Delivers Marine Air Group 31 to Okinawa. A suicide aircraft is shot down 100 yards short of her." },
    { d: "1945-09", k: "s", t: "Voyages between Guam, Samar and Okinawa." }
  ],
  captains: [
    { name: "Robert Green Lockhart", from: "1944-03-28", to: "1945-02-01" },
    { name: "James Paul Walker", from: "1945-02-01" }
  ],
  photo: { src: "ships/sitkoh-bay-cve86.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:CVE86.jpeg", alt: "Photograph of the ship USS Sitkoh Bay", caption: "USS Sitkoh Bay. The date is not recorded." },
  sources: [
    { title: "USS Sitkoh Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/sitkoh-bay.html" },
    { title: "USS Sitkoh Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Sitkoh_Bay" },
    { title: "USS Sitkoh Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2460.html" }
  ]
},
{
  id: "steamer-bay-cve87",
  name: "USS Steamer Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-87",
  laid: "1943-12-04",
  launched: "1944-02-26",
  commissioned: "1944-04-04",
  fate: "scrapped",
  fateText: "Sold for scrap, 29 August 1959",
  text: "Six battle stars in one year of service.",
  carried: "Wildcats and Avengers of VC-90.",
  log: [
    { d: "1944-09", to: "1944-11", k: "b", t: "Supplies replacement aircraft and pilots to the fast carriers off Palau and the Philippines." },
    { d: "1945-01", k: "b", t: "Supports the Lingayen Gulf landing." },
    { d: "1945-02-16", to: "1945-03-07", k: "b", t: "Off Iwo Jima." },
    { d: "1945-04-01", to: "1945-05-26", k: "b", t: "Off Okinawa." },
    { d: "1945-07", k: "b", t: "Escorts the supply ships of the fast carriers off Japan." }
  ],
  captains: [
    { name: "Steadman Teller", from: "1944-04-04", to: "1945-01-21" },
    { name: "Joe Bennett Paschal", from: "1945-01-21" }
  ],
  photo: { src: "ships/steamer-bay-cve87.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:CVE-87_USS_Steamer_Bay.JPG", alt: "Photograph of the ship USS Steamer Bay", caption: "USS Steamer Bay. The date is not recorded." },
  sources: [
    { title: "USS Steamer Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/steamer-bay.html" },
    { title: "USS Steamer Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Steamer_Bay" },
    { title: "USS Steamer Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2461.html" }
  ]
},
{
  id: "cape-esperance-cve88",
  name: "USS Cape Esperance",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-88",
  laid: "1943-12-11",
  launched: "1944-03-03",
  commissioned: "1944-04-09",
  fate: "scrapped",
  fateText: "Sold for scrap, 14 May 1959",
  text: "Replenishment carrier of the Third Fleet.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1944-11-02", k: "b", t: "Supplies the fast carriers during the strikes on Leyte and Luzon." },
    { d: "1944-12-18", k: "d", t: "In the typhoon an aircraft breaks loose and starts a fire on deck. She loses most of her cargo of aircraft.", one: true },
    { d: "1945", k: "s", t: "Carries aircraft to Guam for the Iwo Jima, Okinawa and Japan operations." }
  ],
  losses: [
    { d: "1944-12-18", t: "Typhoon", killed: "none", wounded: "none" }
  ],
  doubt: [
    "Her loss of aircraft in the typhoon is not in the Navy's short ship history."
  ],
  captains: [
    { name: "Robert Wurts Bockius", from: "1944-09-04", to: "1945-05-03" },
    { name: "Patrick Henry, Jr.", from: "1945-05-03" }
  ],
  photo: { src: "ships/cape-esperance-cve88.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Cape_Esperance_(CVE-88)_underway_c1945.jpg", alt: "Photograph of the ship USS Cape Esperance", caption: "USS Cape Esperance, about 1945." },
  sources: [
    { title: "USS Cape Esperance, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/cape-esperance.html" },
    { title: "USS Cape Esperance", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Cape_Esperance" },
    { title: "USS Cape Esperance, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2462.html" }
  ]
},
{
  id: "takanis-bay-cve89",
  name: "USS Takanis Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-89",
  laid: "1943-12-16",
  launched: "1944-03-10",
  commissioned: "1944-04-15",
  fate: "scrapped",
  fateText: "Sold for scrap, 29 June 1960",
  text: "Spent the war training pilots off California.",
  carried: "Training aircraft.",
  log: [
    { d: "1944-05-24", to: "1945-08-28", k: "s", t: "Qualifies 2,509 pilots in carrier landings." },
    { d: "1945-09", k: "s", t: "Moves to Hawaii as a transport." }
  ],
  captains: [
    { name: "Anthony Rodgers Brady", from: "1944-04-15", to: "1945-06-03" },
    { name: "Courtney Shands", from: "1945-06-03", to: "1945-09-21" }
  ],
  photo: { src: "ships/takanis-bay-cve89.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Takanis_Bay_(CVE-89)_underway_in_May_1944.jpeg", alt: "Photograph of the ship USS Takanis Bay", caption: "USS Takanis Bay, 8 May 1944." },
  sources: [
    { title: "USS Takanis Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/t/takanis-bay.html" },
    { title: "USS Takanis Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Takanis_Bay" },
    { title: "USS Takanis Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2463.html" }
  ]
},
{
  id: "thetis-bay-cve90",
  name: "USS Thetis Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-90",
  laid: "1943-12-22",
  launched: "1944-03-16",
  commissioned: "1944-04-21",
  fate: "scrapped",
  fateText: "Sold for scrap, December 1964",
  text: "Later the Navy's first helicopter assault carrier.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1944-06-05", k: "s", t: "First voyage, carrying aircraft to the Marshalls." },
    { d: "1945-07-12", to: "1945-08-14", k: "b", t: "Supplies aircraft to the fast carriers off Japan." },
    { d: "1956-07-20", k: "s", t: "Recommissioned as an assault helicopter carrier. She serves in the Cuban missile crisis of 1962." }
  ],
  doubt: [
    "Wikipedia gives 12 April 1944 for her commissioning. The Navy and uboat.net give 21 April."
  ],
  captains: [
    { name: "Donald Edmund Wilcox", from: "1944-04-21", to: "1945-01-21" },
    { name: "Benjamin Eugene Moore, Jr.", from: "1945-01-21", to: "1945-10" }
  ],
  photo: { src: "ships/thetis-bay-cve90.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Thetis_Bay_(CVE-90)_in_August_1944.jpg", alt: "Photograph of the ship USS Thetis Bay", caption: "USS Thetis Bay, 7 August 1944." },
  sources: [
    { title: "USS Thetis Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/t/thetis-bay.html" },
    { title: "USS Thetis Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Thetis_Bay" },
    { title: "USS Thetis Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2464.html" }
  ]
},
{
  id: "makassar-strait-cve91",
  name: "USS Makassar Strait",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-91",
  laid: "1943-12-29",
  launched: "1944-03-22",
  commissioned: "1944-04-27",
  fate: "wrecked",
  fateText: "Wrecked off California as a target ship, April 1961",
  text: "Trained pilots, then fought off Okinawa.",
  carried: "Wildcats and Avengers of VC-97.",
  log: [
    { d: "1944-10", to: "1945-01", k: "s", t: "Trains pilots off Hawaii, with more than 6,700 landings." },
    { d: "1945-04-08", to: "1945-05-07", k: "b", t: "Off Okinawa." },
    { d: "1945-05", to: "1945-07", k: "s", t: "Trains pilots between Guam and Saipan." },
    { d: "1961-04", k: "f", t: "Runs aground on San Nicolas Island while under tow as a target, and is abandoned." }
  ],
  lost: "1961-04",
  captains: [
    { name: "Warren Kenneth Berner", from: "1944-04-27", to: "1945-01-10" },
    { name: "Herbert Douglas Riley", from: "1945-01-10", to: "1945-07-29", photo: { src: "ships/captains/riley.jpg", url: "https://commons.wikimedia.org/wiki/File:VADM_Herbert_D._Riley_(1904-1973).jpg" } },
    { name: "John Osgood Lambrecht", from: "1945-07-29" }
  ],
  photo: { src: "ships/makassar-strait-cve91.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:CVE-91_CVE-90_at_dock.jpg", alt: "Photograph of the ship USS Makassar Strait", caption: "USS Makassar Strait, nearer, with Thetis Bay behind her at Tacoma, Washington, 1951." },
  sources: [
    { title: "USS Makassar Strait, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/m/makassar-strait.html" },
    { title: "USS Makassar Strait", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Makassar_Strait" },
    { title: "USS Makassar Strait, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2465.html" }
  ]
},
{
  id: "windham-bay-cve92",
  name: "USS Windham Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-92",
  laid: "1944-01-05",
  launched: "1944-03-29",
  commissioned: "1944-05-03",
  fate: "scrapped",
  fateText: "Scrapped in Japan, February 1961",
  text: "Ferry and replenishment carrier.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1944-06", to: "1944-07", k: "s", t: "Carries Marine night fighters to Saipan." },
    { d: "1945-02", to: "1945-06", k: "b", t: "Supplies the fast carriers during the Iwo Jima and Okinawa operations." },
    { d: "1945-06-05", k: "d", t: "A typhoon damages the forward end of her flight deck." },
    { d: "1945-07-11", k: "r", t: "Reaches San Diego for repair." }
  ],
  losses: [
    { d: "1945-06-05", t: "Typhoon", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Charles William Oexle", from: "1944-05-03" },
    { name: "George Theodore Mundorff", from: "1944-12-19" }
  ],
  photo: { src: "ships/windham-bay-cve92.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Windham_Bay_(CVE-92)_transporting_F-86s_1950s.jpeg", alt: "Photograph of the ship USS Windham Bay", caption: "USS Windham Bay, 1958." },
  sources: [
    { title: "USS Windham Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/w/windham-bay.html" },
    { title: "USS Windham Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Windham_Bay" },
    { title: "USS Windham Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2466.html" }
  ]
},
{
  id: "makin-island-cve93",
  name: "USS Makin Island",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-93",
  laid: "1944-01-12",
  launched: "1944-04-05",
  commissioned: "1944-05-09",
  fate: "scrapped",
  fateText: "Sold for scrap, 1 January 1947",
  text: "Flagship of the escort carriers at Lingayen, Iwo Jima and Okinawa under Calvin Durgin.",
  carried: "Wildcats and Avengers of VC-84, later VC-91.",
  log: [
    { d: "1944-11", k: "b", t: "Covers convoys to Leyte." },
    { d: "1945-01-03", k: "b", t: "On the way to Lingayen Gulf under almost continuous air attack." },
    { d: "1945-02-16", k: "b", t: "Off Iwo Jima." },
    { d: "1945-03-25", to: "1945-05", k: "b", t: "Off Okinawa for 67 days.", one: true },
    { d: "1945-09-09", k: "s", t: "Occupation duty in southern Honshu." }
  ],
  captains: [
    { name: "William Baynard Whaley, Jr.", from: "1944-05-09", to: "1945-06-16" },
    { name: "Ira Earl Hobbs", from: "1945-06-16" }
  ],
  photo: { src: "ships/makin-island-cve93.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Makin_Island_(CVE-93)_underway_in_the_Pacific_Ocean_on_18_November_1944_(NH_99120).jpg", alt: "Photograph of the ship USS Makin Island", caption: "USS Makin Island, 18 November 1944." },
  sources: [
    { title: "USS Makin Island, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/m/makin-island.html" },
    { title: "USS Makin Island (CVE-93)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Makin_Island_(CVE-93)" },
    { title: "USS Makin Island, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2467.html" }
  ]
},
{
  id: "lunga-point-cve94",
  name: "USS Lunga Point",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-94",
  laid: "1944-01-19",
  launched: "1944-04-11",
  commissioned: "1944-05-14",
  fate: "scrapped",
  fateText: "Sold for scrap, 3 August 1960",
  text: "Received the Presidential Unit Citation. She came through many suicide attacks with little damage.",
  carried: "Wildcats and Avengers of VC-85, later VC-98.",
  log: [
    { d: "1944-11", k: "b", t: "Covers convoys to Leyte." },
    { d: "1945-01-04", k: "d", t: "A suicide aircraft crashes close to her in the Sulu Sea." },
    { d: "1945-01-06", to: "1945-01-17", k: "b", t: "Supports the Lingayen Gulf landing." },
    { d: "1945-02-21", k: "d", t: "Off Iwo Jima three torpedo bombers are shot down close by. Damage is minor." },
    { d: "1945-03-24", to: "1945-06-27", k: "b", t: "Off Okinawa." },
    { d: "1945-09", k: "s", t: "Evacuates Allied prisoners of war from Wakayama and Nagasaki." }
  ],
  losses: [
    { d: "1945-01-04", t: "Sulu Sea", killed: "none", wounded: "2", one: true },
    { d: "1945-02-21", t: "Off Iwo Jima", killed: "none", wounded: "11", one: true }
  ],
  captains: [
    { name: "George Arthur Tappan Washburn", from: "1944-05-14", to: "1945-07-05" },
    { name: "William Right Hollingsworth", from: "1945-07-05" }
  ],
  photo: { src: "ships/lunga-point-cve94.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Lunga_Point_(CVE-94),_in_May_1944.jpg", alt: "Photograph of the ship USS Lunga Point", caption: "USS Lunga Point, May 1944." },
  sources: [
    { title: "USS Lunga Point, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/l/lunga-point.html" },
    { title: "USS Lunga Point", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Lunga_Point" },
    { title: "USS Lunga Point, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2468.html" }
  ]
},
{
  id: "bismarck-sea-cve95",
  name: "USS Bismarck Sea",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-95",
  laid: "1944-01-31",
  launched: "1944-04-17",
  commissioned: "1944-05-20",
  fate: "sunk",
  fateText: "Sunk by suicide aircraft off Iwo Jima, 21 February 1945",
  text: "The last American carrier sunk in the war.",
  carried: "Composite Squadron 86: Wildcats and Avengers.",
  log: [
    { d: "1944-11", k: "b", t: "Covers convoys east of Leyte." },
    { d: "1945-01", k: "b", t: "Supports the Lingayen Gulf landing." },
    { d: "1945-02-16", k: "b", t: "Supports the landing on Iwo Jima." },
    { d: "1945-02-21", k: "f", t: "In the evening two suicide aircraft hit near the after elevator. Fires set off torpedoes and gasoline, and she sinks after about two hours. 318 men are lost." }
  ],
  lost: "1945-02-21",
  losses: [
    { d: "1945-02-21", t: "Off Iwo Jima", killed: "318", wounded: "not found" }
  ],
  captains: [
    { name: "John Lockwood Pratt", from: "1944-05-20", to: "1945-02-21" }
  ],
  photo: { src: "ships/bismarck-sea-cve95.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Bismarck_Sea_(CVE-95)_underway_on_24_June_1944_(80-G-240135).jpg", alt: "Photograph of the ship USS Bismarck Sea", caption: "USS Bismarck Sea, 24 June 1944." },
  sources: [
    { title: "USS Bismarck Sea, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/bismarck-sea-cve-95.html" },
    { title: "USS Bismarck Sea", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Bismarck_Sea" },
    { title: "USS Bismarck Sea, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2469.html" }
  ]
},
{
  id: "salamaua-cve96",
  name: "USS Salamaua",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-96",
  laid: "1944-02-04",
  launched: "1944-04-22",
  commissioned: "1944-05-26",
  fate: "scrapped",
  fateText: "Sold for scrap, 18 November 1946",
  text: "Hit by a suicide aircraft off Lingayen Gulf.",
  carried: "Wildcats and Avengers of VC-87, later VC-70.",
  log: [
    { d: "1944-11-14", to: "1944-11-23", k: "b", t: "Covers convoys in the Leyte Gulf area.", one: true },
    { d: "1945-01-13", k: "d", t: "A suicide aircraft with two bombs goes through the flight deck off Lingayen. 15 men are killed and 88 wounded.", one: true },
    { d: "1945-02-26", to: "1945-04-21", k: "r", t: "Repaired at San Francisco." },
    { d: "1945-05-26", k: "b", t: "Off Okinawa." },
    { d: "1945-06-05", k: "d", t: "Damaged in a typhoon, and repaired at Guam.", one: true },
    { d: "1945-09-02", k: "s", t: "Escorts a troop convoy into Tokyo Bay on the day of the surrender." }
  ],
  losses: [
    { d: "1945-01-13", t: "Off Lingayen Gulf", killed: "15", wounded: "88", note: "The Navy's ship history says that more than 80 were injured." },
    { d: "1945-06-05", t: "Typhoon", killed: "1", wounded: "not found", one: true }
  ],
  doubt: [
    "The Navy's ship history gives 6 January 1945 as the day she was hit. The history of Kitkun Bay, and Wikipedia, give 13 January."
  ],
  captains: [
    { name: "Joseph Irwin Taylor, Jr.", from: "1944-05-26", to: "1945-08-05" },
    { name: "John Hook Griffin", from: "1945-08-05" }
  ],
  photo: { src: "ships/salamaua-cve96.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Salamaua_(CVE-96)_underway_off_San_Francisco_c1945.jpeg", alt: "Photograph of the ship USS Salamaua", caption: "USS Salamaua, about 1945." },
  sources: [
    { title: "USS Salamaua, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/salamaua.html" },
    { title: "USS Salamaua", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Salamaua" },
    { title: "USS Salamaua, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2470.html" }
  ]
},
{
  id: "hollandia-cve97",
  name: "USS Hollandia",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-97",
  laid: "1944-02-12",
  launched: "1944-04-28",
  commissioned: "1944-06-01",
  fate: "scrapped",
  fateText: "Sold for scrap, July 1960",
  text: "Ferry and replenishment carrier.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1944-07", k: "s", t: "First voyage to the South Pacific with aircraft." },
    { d: "1945", k: "s", t: "Brings troops home." },
    { d: "1945-04-02", k: "b", t: "Joins the Okinawa operation.", one: true }
  ],
  captains: [
    { name: "Charles Loomis Lee", from: "1944-06-01", to: "1945-05-05" },
    { name: "John Thompson Brown, Jr.", from: "1945-05-05", to: "1945-09-03" }
  ],
  photo: { src: "ships/hollandia-cve97.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Hollandia_(CVE-97)_underway,_circa_1944_(NNAM.1996.488.034.005).jpg", alt: "Photograph of the ship USS Hollandia", caption: "USS Hollandia, about 1944." },
  sources: [
    { title: "USS Hollandia, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/h/hollandia.html" },
    { title: "USS Hollandia", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Hollandia" },
    { title: "USS Hollandia, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2471.html" }
  ]
},
{
  id: "kwajalein-cve98",
  name: "USS Kwajalein",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-98",
  laid: "1944-02-19",
  launched: "1944-05-04",
  commissioned: "1944-06-07",
  fate: "scrapped",
  fateText: "Sold for scrap in 1961",
  text: "Replenishment carrier of the fast carriers.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1944-07-19", k: "s", t: "First voyage, to Espiritu Santo." },
    { d: "1944-10", to: "1944-12", k: "b", t: "Supplies aircraft to the fast carriers off the Philippines." },
    { d: "1944-12-18", k: "d", t: "Rides out the typhoon, and loses aircraft from the deck.", one: true },
    { d: "1945-03", to: "1945-08", k: "b", t: "Three voyages to supply the fast carriers off Japan." }
  ],
  losses: [
    { d: "1944-12-18", t: "Typhoon", killed: "none", wounded: "none", note: "Not named in the fleet's official list of men lost in the storm.", one: true }
  ],
  doubt: [
    "Loss of aircraft in the typhoon is reported by Wikipedia only."
  ],
  captains: [
    { name: "Robert Crawford Warrack", from: "1944-06-07", to: "1945-07-15" },
    { name: "Charles Muller Heberton", from: "1945-07-15" }
  ],
  photo: { src: "ships/kwajalein-cve98.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Kwajalein_(CVE-98)_June_1944.jpg", alt: "Photograph of the ship USS Kwajalein", caption: "USS Kwajalein, 11 June 1944." },
  sources: [
    { title: "USS Kwajalein, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/k/kwajalein.html" },
    { title: "USS Kwajalein", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Kwajalein" },
    { title: "USS Kwajalein, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2472.html" },
    { title: "Personnel Casualties Suffered by Third Fleet, 17-18 December 1944", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/p/pacific-typhoon-18-december-1944/personnel-casualties-suffered-by-third-fleet-17-18-december-1944-compiled-from-official-sources.html" }
  ]
},
{
  id: "admiralty-islands-cve99",
  name: "USS Admiralty Islands",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-99",
  laid: "1944-02-26",
  launched: "1944-05-10",
  commissioned: "1944-06-13",
  fate: "scrapped",
  fateText: "Sold for scrap, 2 January 1947",
  text: "Ferry and replenishment carrier with three battle stars.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1944-09", k: "s", t: "Voyage to Finschhafen, New Guinea." },
    { d: "1945-02", k: "b", t: "Supplies the fast carriers during the Iwo Jima operation." },
    { d: "1945-03-13", to: "1945-06", k: "b", t: "Supplies the fast carriers during the Okinawa operation." },
    { d: "1945-07", k: "b", t: "Supplies the fast carriers off Japan." }
  ],
  captains: [
    { name: "Marcel Emile Alcan Gouin", from: "1944-06-13", to: "1945-05-29" },
    { name: "Edward Hastings Eldredge", from: "1945-05-29" }
  ],
  photo: { src: "ships/admiralty-islands-cve99.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Admiralty_Islands_(CVE-99)_ferrying_planes,_31_December_1944.jpg", alt: "Photograph of the ship USS Admiralty Islands", caption: "USS Admiralty Islands, 31 December 1944." },
  sources: [
    { title: "USS Admiralty Islands, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/a/admiralty-islands.html" },
    { title: "USS Admiralty Islands", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Admiralty_Islands" },
    { title: "USS Admiralty Islands, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2473.html" }
  ]
},
{
  id: "bougainville-cve100",
  name: "USS Bougainville",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-100",
  laid: "1944-03-03",
  launched: "1944-05-16",
  commissioned: "1944-06-18",
  fate: "scrapped",
  fateText: "Sold for scrap, 29 August 1960",
  text: "Ferry and replenishment carrier.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1944-07-25", k: "s", t: "First voyage, to Majuro in the Marshalls." },
    { d: "1945-02", to: "1945-05", k: "b", t: "Supplies the fast carriers during the Iwo Jima and Okinawa operations." },
    { d: "1945-06-05", k: "d", t: "Damaged in a typhoon.", one: true },
    { d: "1945-09-27", k: "s", t: "At Okinawa, then brings troops home." }
  ],
  losses: [
    { d: "1945-06-05", t: "Typhoon", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Charles Alonzo Bond", from: "1944-06-18", to: "1945-05-28" },
    { name: "Thurston Booth Clark", from: "1945-05-28" }
  ],
  photo: { src: "ships/bougainville-cve100.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Bougainville_(CVE-100)_at_Pearl_Harbor,_circa_1945.jpg", alt: "Photograph of the ship USS Bougainville", caption: "USS Bougainville, about 1945." },
  sources: [
    { title: "USS Bougainville, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/bougainville-i.html" },
    { title: "USS Bougainville (CVE-100)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Bougainville_(CVE-100)" },
    { title: "USS Bougainville, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2474.html" }
  ]
},
{
  id: "matanikau-cve101",
  name: "USS Matanikau",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-101",
  laid: "1944-03-10",
  launched: "1944-05-22",
  commissioned: "1944-06-24",
  fate: "scrapped",
  fateText: "Sold for scrap, 27 July 1960",
  text: "Trained pilots off California for most of the war.",
  carried: "Training aircraft.",
  log: [
    { d: "1944-08-23", k: "s", t: "Delivers aircraft and men to Manus." },
    { d: "1944-10-14", to: "1945-07", k: "s", t: "Trains naval and Marine pilots.", one: true },
    { d: "1945-09-25", k: "s", t: "Supports the landing of occupation troops at Aomori, Japan." }
  ],
  captains: [
    { name: "William Lawrence Erdmann", from: "1944-06-24", to: "1945-03-27" },
    { name: "Francis Benedict Johnson", from: "1945-03-27" }
  ],
  photo: { src: "ships/matanikau-cve101.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Matanikau_(CVE-101)_in_July_1944.jpeg", alt: "Photograph of the ship USS Matanikau", caption: "USS Matanikau, July 1944." },
  sources: [
    { title: "USS Matanikau, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/m/matanikau.html" },
    { title: "USS Matanikau", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Matanikau" },
    { title: "USS Matanikau, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2475.html" }
  ]
},
{
  id: "attu-cve102",
  name: "USS Attu",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-102",
  laid: "1944-03-16",
  launched: "1944-05-27",
  commissioned: "1944-06-30",
  fate: "scrapped",
  fateText: "Sold for scrap, 3 January 1947",
  text: "Ferry and replenishment carrier.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1944-08-07", k: "s", t: "First voyage, to Hawaii, Guadalcanal and Espiritu Santo." },
    { d: "1945-02", to: "1945-06", k: "b", t: "Supplies the fast carriers during the Iwo Jima and Okinawa operations." },
    { d: "1945-06-05", k: "d", t: "Damaged in a typhoon.", one: true }
  ],
  losses: [
    { d: "1945-06-05", t: "Typhoon", killed: "not found", wounded: "not found" }
  ],
  doubt: [
    "The typhoon damage could be confirmed only in the list of ships caught in the storm."
  ],
  captains: [
    { name: "Henry Fahnestock MacComsey", from: "1944-06-30", to: "1945-08" },
    { name: "Paul Hubert Ramsey", from: "1945-08" }
  ],
  photo: { src: "ships/attu-cve102.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Attu_(CVE-102)_in_the_western_Pacific,_after_passing_through_a_typhoon.jpg", alt: "Photograph of the ship USS Attu", caption: "USS Attu, 5 June 1945." },
  sources: [
    { title: "USS Attu, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/a/attu.html" },
    { title: "USS Attu", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Attu" },
    { title: "USS Attu, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2476.html" }
  ]
},
{
  id: "roi-cve103",
  name: "USS Roi",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-103",
  laid: "1944-03-22",
  launched: "1944-06-02",
  commissioned: "1944-07-06",
  fate: "scrapped",
  fateText: "Sold for scrap, 31 December 1946",
  text: "Ferry and replenishment carrier.",
  carried: "61 replacement aircraft as cargo in July 1945.",
  log: [
    { d: "1944-10-21", k: "s", t: "Second voyage, to Manus." },
    { d: "1945-07-04", to: "1945-07-21", k: "b", t: "Supplies the fast carriers off Japan." },
    { d: "1945-08-14", k: "b", t: "Meets the fast carriers again just before the fighting ends." }
  ],
  captains: [
    { name: "Percy Haverly Lyon", from: "1944-07-06" }
  ],
  photo: { src: "ships/roi-cve103.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_ROI_(CVE-103).jpg", alt: "Photograph of the ship USS Roi", caption: "USS Roi. The date is not recorded." },
  sources: [
    { title: "USS Roi, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/r/roi.html" },
    { title: "USS Roi", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Roi" },
    { title: "USS Roi, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2477.html" }
  ]
},
{
  id: "munda-cve104",
  name: "USS Munda",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-casablanca",
  war: ["ww2"],
  builder: "Kaiser Shipbuilding, Vancouver, Washington",
  hull: "CVE-104",
  laid: "1944-03-29",
  launched: "1944-05-27",
  commissioned: "1944-07-08",
  fate: "scrapped",
  fateText: "Sold for scrap, 17 June 1960",
  text: "The last of the 50 Casablanca-class carriers, commissioned one year after the first.",
  carried: "Aircraft as cargo.",
  log: [
    { d: "1944-08-16", k: "s", t: "First voyage, to the South Pacific." },
    { d: "1945-07-20", to: "1945-07-26", k: "b", t: "Supplies the fast carriers off Japan." },
    { d: "1945-10-02", k: "s", t: "Leaves Tokyo, and brings troops home." }
  ],
  doubt: [
    "Decommissioned on 24 April or 13 September 1946, depending on the source. Launch dates of 27 May and 8 June 1944 are both given."
  ],
  captains: [
    { name: "Loverne Arthur Pope", from: "1944-07-08", to: "1945-05-13" },
    { name: "Welton Dana Rowley", from: "1945-05-13" }
  ],
  photo: { src: "ships/munda-cve104.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Munda_(CVE-104)_in_San_Francisco_Bay_1945.jpeg", alt: "Photograph of the ship USS Munda", caption: "USS Munda, late 1945." },
  sources: [
    { title: "USS Munda, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/m/munda.html" },
    { title: "USS Munda", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Munda" },
    { title: "USS Munda, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2478.html" }
  ]
},
{
  id: "commencement-bay-cve105",
  name: "USS Commencement Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-commencement",
  war: ["ww2"],
  builder: "Todd-Pacific Shipyards, Tacoma, Washington",
  hull: "CVE-105",
  laid: "1943-09-23",
  launched: "1944-05-09",
  commissioned: "1944-11-27",
  fate: "scrapped",
  fateText: "Sold for scrap, 25 August 1972",
  text: "First of the last class of escort carriers, based on the Sangamon type.",
  carried: "Training aircraft of eight air groups.",
  log: [
    { d: "1945-02-01", to: "1945-10-02", k: "s", t: "Trains the crews of her sister ships in Puget Sound, 545 officers and 5,053 men, and qualifies 249 pilots.", one: true }
  ],
  doubt: [
    "Launch dates of 4 and 9 May 1944 are both given."
  ],
  captains: [
    { name: "Roscoe Leroy Bowman", from: "1944-11-27", to: "1945-04-28" },
    { name: "Walter Victor Rudolph Vieweg", from: "1945-04-28" }
  ],
  photo: { src: "ships/commencement-bay-cve105.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Commencement_Bay_(CVE-105)_c1944.jpeg", alt: "Photograph of the ship USS Commencement Bay", caption: "USS Commencement Bay, about 1944 to 1945." },
  sources: [
    { title: "USS Commencement Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/commencement-bay.html" },
    { title: "USS Commencement Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Commencement_Bay" },
    { title: "USS Commencement Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2416.html" }
  ]
},
{
  id: "block-island-cve106",
  name: "USS Block Island",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-commencement",
  war: ["ww2"],
  builder: "Todd-Pacific Shipyards, Tacoma, Washington",
  hull: "CVE-106",
  laid: "1943-10-25",
  launched: "1944-06-10",
  commissioned: "1944-12-30",
  fate: "scrapped",
  fateText: "Scrapped in 1960",
  text: "The first carrier with an all-Marine air group. Much of her crew came from the first Block Island.",
  carried: "Marine Air Group 1: Hellcat night fighters and Corsairs of VMF-511, and Avengers of VMTB-233.",
  log: [
    { d: "1945-05-10", to: "1945-06-16", k: "b", t: "Strikes on Okinawa, among them the fighting around Shuri." },
    { d: "1945-07-01", to: "1945-07-03", k: "b", t: "Supports the Australian landing at Balikpapan, Borneo." },
    { d: "1945-09", k: "s", t: "Takes Allied prisoners of war from Formosa." }
  ],
  captains: [
    { name: "Francis Massie Hughes", from: "1944-12-30", to: "1945-08-01" },
    { name: "Wallace Morris Beakley", from: "1945-08-01", photo: { src: "ships/captains/beakley.jpg", url: "https://commons.wikimedia.org/wiki/File:UA_56.03_Vice_Admiral_Wallace_M._Beakley_Collection.jpg" } }
  ],
  photo: { src: "ships/block-island-cve106.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Block_Island_(CVE-106)_underway_on_13_January_1945.jpg", alt: "Photograph of the ship USS Block Island", caption: "USS Block Island, 13 January 1945." },
  sources: [
    { title: "USS Block Island, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/block-island-cve-21-ii.html" },
    { title: "USS Block Island (CVE-106)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Block_Island_(CVE-106)" },
    { title: "USS Block Island, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2417.html" }
  ]
},
{
  id: "gilbert-islands-cve107",
  name: "USS Gilbert Islands",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-commencement",
  war: ["ww2"],
  builder: "Todd-Pacific Shipyards, Tacoma, Washington",
  hull: "CVE-107",
  laid: "1943-11-29",
  launched: "1944-07-20",
  commissioned: "1945-02-05",
  fate: "scrapped",
  fateText: "Sold for scrap, 1 November 1979",
  text: "Carried the second all-Marine air group. She was later rebuilt as the communications ship Annapolis.",
  carried: "Marine Air Group 2: Corsairs and Hellcats of VMF-512, and Avengers of VMTB-143.",
  log: [
    { d: "1945-05-21", to: "1945-06", k: "b", t: "Strikes on Okinawa and the islands to the south." },
    { d: "1945-06-30", to: "1945-07", k: "b", t: "Supports the Australian landing at Balikpapan, Borneo." },
    { d: "1945-08", k: "b", t: "With the fleet off Japan at the surrender." }
  ],
  captains: [
    { name: "Lester Kimme Rice", from: "1945-02-05", to: "1945-12-01" }
  ],
  photo: { src: "ships/gilbert-islands-cve107.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Gilbert_Islands_(CVE-107)_underway_in_1945.jpg", alt: "Photograph of the ship USS Gilbert Islands", caption: "USS Gilbert Islands, 1945." },
  sources: [
    { title: "USS Gilbert Islands, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/g/gilbert-islands.html" },
    { title: "USS Gilbert Islands", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Gilbert_Islands" },
    { title: "USS Gilbert Islands, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2418.html" }
  ]
},
{
  id: "kula-gulf-cve108",
  name: "USS Kula Gulf",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-commencement",
  war: ["ww2"],
  builder: "Todd-Pacific Shipyards, Tacoma, Washington",
  hull: "CVE-108",
  laid: "1943-12-16",
  launched: "1944-08-15",
  commissioned: "1945-05-12",
  fate: "scrapped",
  fateText: "Scrapped in 1971",
  text: "Commissioned in May 1945, but too late to see combat in the Second World War.",
  carried: "Designed for about 33 aircraft.",
  log: [
    { d: "1945-08-05", k: "s", t: "Leaves San Diego for the western Pacific." },
    { d: "1945-09-14", k: "s", t: "Reaches Leyte, and patrols the East China Sea." },
    { d: "1945-11-17", k: "s", t: "Leaves Guam with 600 troops for home." }
  ],
  captains: [
    { name: "John Warburton King", from: "1945-05-12" }
  ],
  photo: { src: "ships/kula-gulf-cve108.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Kula_Gulf_(CVE-108)_underway_at_sea_on_5_September_1945_(NNAM.1996.488.035.010).jpg", alt: "Photograph of the ship USS Kula Gulf", caption: "USS Kula Gulf, 5 September 1945." },
  sources: [
    { title: "USS Kula Gulf, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/k/kula-gulf.html" },
    { title: "USS Kula Gulf", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Kula_Gulf" },
    { title: "USS Kula Gulf, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2419.html" }
  ]
},
{
  id: "cape-gloucester-cve109",
  name: "USS Cape Gloucester",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-commencement",
  war: ["ww2"],
  builder: "Todd-Pacific Shipyards, Tacoma, Washington",
  hull: "CVE-109",
  laid: "1944-01-10",
  launched: "1944-09-12",
  commissioned: "1945-03-05",
  fate: "scrapped",
  fateText: "Scrapped in 1971",
  text: "Saw combat in the last weeks of the war with a Marine air group.",
  carried: "Marine Air Group 4: Corsairs and Hellcats of VMF-351, and Avengers of VMTB-132.",
  log: [
    { d: "1945-06-29", k: "s", t: "Arrives at Leyte to join the Third Fleet." },
    { d: "1945-07", to: "1945-08", k: "b", t: "Protects minesweepers east of Okinawa and strikes shipping off China." },
    { d: "1945-09", k: "s", t: "Helps to evacuate prisoners of war from Kyushu." }
  ],
  captains: [
    { name: "John Watts Harris", from: "1945-03-05" }
  ],
  photo: { src: "ships/cape-gloucester-cve109.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Cape_Gloucester_(CVE-109)_underway_in_1945.jpg", alt: "Photograph of the ship USS Cape Gloucester", caption: "USS Cape Gloucester, 1945." },
  sources: [
    { title: "USS Cape Gloucester, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/c/cape-gloucester.html" },
    { title: "USS Cape Gloucester", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Cape_Gloucester" },
    { title: "USS Cape Gloucester, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2420.html" }
  ]
},
{
  id: "salerno-bay-cve110",
  name: "USS Salerno Bay",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-commencement",
  war: ["ww2"],
  builder: "Todd-Pacific Shipyards, Tacoma, Washington",
  hull: "CVE-110",
  laid: "1944-02-07",
  launched: "1944-09-26",
  commissioned: "1945-05-19",
  fate: "scrapped",
  fateText: "Scrapped in 1962",
  text: "Commissioned in May 1945, but too late to see combat in the Second World War.",
  carried: "Marine squadrons VMF-514 and VMTB-144.",
  log: [
    { d: "1945-08-17", k: "s", t: "Sails west two days after Japan's surrender announcement.", one: true },
    { d: "1945-09-21", k: "s", t: "Anchors at Okinawa." }
  ],
  doubt: [
    "Launch dates of 26 and 29 September 1944 are both given."
  ],
  captains: [
    { name: "Walter Coler Holt", from: "1945-05-19" }
  ],
  photo: { src: "ships/salerno-bay-cve110.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Salerno_Bay_(CVE-110)_in_the_1950s.jpg", alt: "Photograph of the ship USS Salerno Bay", caption: "USS Salerno Bay, about 1951 to 1954." },
  sources: [
    { title: "USS Salerno Bay, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/salerno-bay.html" },
    { title: "USS Salerno Bay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Salerno_Bay" },
    { title: "USS Salerno Bay, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2421.html" }
  ]
},
{
  id: "vella-gulf-cve111",
  name: "USS Vella Gulf",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-commencement",
  war: ["ww2"],
  builder: "Todd-Pacific Shipyards, Tacoma, Washington",
  hull: "CVE-111",
  laid: "1944-02-07",
  launched: "1944-10-19",
  commissioned: "1945-04-09",
  fate: "scrapped",
  fateText: "Sold for scrap, 22 October 1971",
  text: "Fought briefly in the Marianas at the end of the war.",
  carried: "A Marine air group with Corsairs and Avengers.",
  log: [
    { d: "1945-07-24", to: "1945-07-27", k: "b", t: "Strikes on Pagan and Rota." },
    { d: "1945-08", k: "s", t: "Air cover for the ships that supply the occupation of Japan." },
    { d: "1945-08-05", k: "s", t: "Leaves Guam for Okinawa." }
  ],
  doubt: [
    "Wikipedia gives 7 March 1944 for her keel. The Navy gives 7 February."
  ],
  captains: [
    { name: "Robert Wade Morse", from: "1945-04-09" }
  ],
  photo: { src: "ships/vella-gulf-cve111.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Vella_Gulf_(CVE-111)_in_April_1945.jpg", alt: "Photograph of the ship USS Vella Gulf", caption: "USS Vella Gulf, 21 April 1945." },
  sources: [
    { title: "USS Vella Gulf, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/v/vella-gulf-cve-111-i.html" },
    { title: "USS Vella Gulf (CVE-111)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Vella_Gulf_(CVE-111)" },
    { title: "USS Vella Gulf, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2422.html" }
  ]
},
{
  id: "siboney-cve112",
  name: "USS Siboney",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-commencement",
  war: ["ww2"],
  builder: "Todd-Pacific Shipyards, Tacoma, Washington",
  hull: "CVE-112",
  laid: "1944-04-01",
  launched: "1944-11-09",
  commissioned: "1945-05-14",
  fate: "scrapped",
  fateText: "Scrapped in 1971",
  text: "Commissioned in May 1945, but too late to see combat in the Second World War.",
  carried: "Designed for about 33 aircraft.",
  log: [
    { d: "1945-09", k: "s", t: "Sails for Okinawa. On the way she searches for the missing aircraft of Rear Admiral William Sample." },
    { d: "1946-01-23", k: "s", t: "Returns to San Diego." }
  ],
  captains: [
    { name: "Stanhope Cotton Ring", from: "1945-05-14" }
  ],
  photo: { src: "ships/siboney-cve112.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Siboney_(CVE-112)_underway_in_1945.jpg", alt: "Photograph of the ship USS Siboney", caption: "USS Siboney, 1945." },
  sources: [
    { title: "USS Siboney, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/siboney-ii.html" },
    { title: "USS Siboney (CVE-112)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Siboney_(CVE-112)" },
    { title: "USS Siboney, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2423.html" }
  ]
},
{
  id: "puget-sound-cve113",
  name: "USS Puget Sound",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-commencement",
  war: ["ww2"],
  builder: "Todd-Pacific Shipyards, Tacoma, Washington",
  hull: "CVE-113",
  laid: "1944-05-12",
  launched: "1944-11-30",
  commissioned: "1945-06-18",
  fate: "scrapped",
  fateText: "Sold for scrap, 10 January 1962",
  text: "Commissioned in June 1945, but too late to see combat in the Second World War.",
  carried: "A Marine air group with Corsairs, Hellcats and Avengers.",
  log: [
    { d: "1945-09", k: "s", t: "Supports the occupation of Japan." },
    { d: "1946", k: "s", t: "Brings troops and surplus aircraft home." }
  ],
  doubt: [
    "Launch dates of 20 September, 20 November and 30 November 1944 are all given."
  ],
  captains: [
    { name: "Charles Frederick Coe", from: "1945-06-18" }
  ],
  photo: { src: "ships/puget-sound-cve113.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Puget_Sound_(CVE-113)_at_anchor_in_Tokyo_Bay_in_October_1945.jpeg", alt: "Photograph of the ship USS Puget Sound", caption: "USS Puget Sound, October 1945." },
  sources: [
    { title: "USS Puget Sound, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/p/puget-sound-i.html" },
    { title: "USS Puget Sound (CVE-113)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Puget_Sound_(CVE-113)" },
    { title: "USS Puget Sound, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2424.html" }
  ]
},
{
  id: "bairoko-cve115",
  name: "USS Bairoko",
  navy: "us",
  type: "carrier",
  role: "Escort carrier",
  cls: "us-commencement",
  war: ["ww2"],
  builder: "Todd-Pacific Shipyards, Tacoma, Washington",
  hull: "CVE-115",
  laid: "1944-07-25",
  launched: "1945-01-25",
  commissioned: "1945-07-16",
  fate: "scrapped",
  fateText: "Scrapped in 1961",
  text: "Commissioned one month before the surrender, and saw no combat in the Second World War.",
  carried: "Designed for about 33 aircraft.",
  log: [
    { d: "1945-10-18", k: "s", t: "Leaves San Diego for the western Pacific." },
    { d: "1950", k: "s", t: "Serves in the Korean War from November." }
  ],
  captains: [
    { name: "Harry Brigham Temple", from: "1945-07-16" }
  ],
  photo: { src: "ships/bairoko-cve115.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Bairoko_(CVE-115)_underway_in_1945.jpg", alt: "Photograph of the ship USS Bairoko", caption: "USS Bairoko, 1945." },
  sources: [
    { title: "USS Bairoko, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/b/bairoko.html" },
    { title: "USS Bairoko", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Bairoko" },
    { title: "USS Bairoko, building dates and commanders", publisher: "uboat.net", url: "https://uboat.net/allies/warships/ship/2160.html" }
  ]
},
{
  id: "wolverine-ix64",
  name: "USS Wolverine",
  navy: "us",
  type: "carrier",
  role: "Training carrier",
  cls: "us-lakes",
  war: ["ww2"],
  builder: "Detroit Shipbuilding, Wyandotte, Michigan. Converted at Buffalo, New York",
  hull: "IX-64",
  laid: "1912",
  launched: "1912-11-09",
  commissioned: "1942-08-12",
  fate: "scrapped",
  fateText: "Sold for scrap in December 1947",
  text: "A paddle steamer turned into a training carrier on Lake Michigan. She had no hangar and no weapons.",
  carried: "Training aircraft flown out from Glenview, Illinois.",
  log: [
    { d: "1942-08", k: "s", t: "Begins training pilots near Chicago, safe from submarines." },
    { d: "1942-08", to: "1945-09", k: "s", t: "With Sable she qualifies more than 17,000 pilots and other men." },
    { d: "1945-11-07", k: "f", t: "Decommissioned." }
  ],
  doubt: [
    "Built in 1912 as the lake steamer Seeandbee. The date she was sold for scrap is given differently in different lists."
  ],
  captains: [
    { name: "George Richardson Fairlamb, Jr.", from: "1942-08-12" }
  ],
  photo: { src: "ships/wolverine-ix64.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Wolverine_(IX-64)_underway_in_Chicago_harbor_(USA),_22_August_1943.jpg", alt: "Photograph of the ship USS Wolverine", caption: "USS Wolverine, 22 August 1943." },
  sources: [
    { title: "USS Wolverine, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/w/wolverine-ii.html" },
    { title: "USS Wolverine (IX-64)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Wolverine_(IX-64)" }
  ]
},
{
  id: "sable-ix81",
  name: "USS Sable",
  navy: "us",
  type: "carrier",
  role: "Training carrier",
  cls: "us-lakes",
  war: ["ww2"],
  builder: "American Ship Building, Lorain, Ohio. Converted at Buffalo, New York",
  hull: "IX-81",
  laid: "1923",
  launched: "1923-10-27",
  commissioned: "1943-05-08",
  fate: "scrapped",
  fateText: "Sold for scrap, 7 July 1948",
  text: "The second paddle-wheel training carrier on Lake Michigan, with a steel flight deck.",
  carried: "Training aircraft flown out from Glenview, Illinois.",
  log: [
    { d: "1943-05-26", k: "s", t: "Reaches Chicago. On her first day of training 59 pilots qualify within nine hours." },
    { d: "1943-08", k: "s", t: "Used in secret tests of an early attack drone, the TDN." },
    { d: "1945-11-07", k: "f", t: "Decommissioned." }
  ],
  doubt: [
    "Built as the lake steamer Greater Buffalo. Wikipedia gives 27 October 1924 as her launch date."
  ],
  captains: [
    { name: "Warren Kenneth Berner", from: "1943-05-08" }
  ],
  photo: { src: "ships/sable-ix81.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Sable_(IX-81)_underway_on_Lake_Michigan_(USA)_in_1944-45_(NNAM.2003.220.003).jpg", alt: "Photograph of the ship USS Sable", caption: "USS Sable, about 1944 to 1945." },
  sources: [
    { title: "USS Sable, Dictionary of American Naval Fighting Ships", publisher: "US Naval History and Heritage Command", url: "https://www.history.navy.mil/research/histories/ship-histories/danfs/s/sable.html" },
    { title: "USS Sable", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Sable" }
  ]
}
]);
