/* The aircraft carriers of Japan in the Second World War. The fields are explained in README.md, under "Add a warship". */
WWH.shipClasses({
  "jp-hosho": { name: "Hosho", navy: "jp" },
  "jp-akagi": { name: "Akagi", navy: "jp" },
  "jp-kaga": { name: "Kaga", navy: "jp" },
  "jp-ryujo": { name: "Ryujo", navy: "jp" },
  "jp-soryu": { name: "Soryu", navy: "jp" },
  "jp-hiryu": { name: "Hiryu", navy: "jp" },
  "jp-shokaku": { name: "Shokaku", navy: "jp" },
  "jp-zuiho": { name: "Zuiho", navy: "jp" },
  "jp-ryuho": { name: "Ryuho", navy: "jp" },
  "jp-hiyo": { name: "Hiyo", navy: "jp" },
  "jp-chitose": { name: "Chitose", navy: "jp" },
  "jp-taiho": { name: "Taiho", navy: "jp" },
  "jp-unryu": { name: "Unryu", navy: "jp" },
  "jp-shinano": { name: "Shinano", navy: "jp" },
  "jp-taiyo": { name: "Taiyo", navy: "jp" },
  "jp-kaiyo": { name: "Kaiyo", navy: "jp" },
  "jp-shinyo": { name: "Shinyo", navy: "jp" },
  "jp-akitsu": { name: "Akitsu Maru", navy: "jp" },
  "jp-kumano": { name: "Kumano Maru", navy: "jp" },
  "jp-1tl": { name: "Special 1TL type", navy: "jp" },
  "jp-2tl": { name: "Special 2TL type", navy: "jp" },
  "jp-ibuki": { name: "Ibuki", navy: "jp" }
});
WWH.ships([
{
  id: "hosho",
  name: "Hosho",
  navy: "jp",
  type: "carrier",
  role: "Light carrier",
  cls: "jp-hosho",
  war: ["ww2"],
  builder: "Asano Shipbuilding, Tsurumi, and Yokosuka Naval Arsenal",
  laid: "1920-12-16",
  launched: "1921-11-13",
  commissioned: "1922-12-27",
  fate: "scrapped",
  fateText: "Scrapped at Osaka, 1946 to 1947",
  text: "The first warship in the world finished as a purpose-built aircraft carrier. She survived the whole war.",
  carried: "At Midway, eight old Yokosuka B4Y torpedo bombers. After 1942, training aircraft.",
  log: [
    { d: "1941-12-07", k: "s", t: "Sails with the battleships as distant cover for the attack on Pearl Harbor, and turns back after a few days." },
    { d: "1942-06-05", k: "b", t: "At Midway with Yamamoto's main body. One of her aircraft finds and photographs the burning Hiryu." },
    { d: "1942-08", to: "1945", k: "s", t: "Training carrier in the Inland Sea." },
    { d: "1945-03-19", k: "d", t: "Hit by bombs in the American raid on Kure. Six men are killed." },
    { d: "1945-07-24", k: "d", t: "Slightly damaged in the last raids on Kure." },
    { d: "1945-10", to: "1946-08", k: "s", t: "Brings some 40,000 Japanese home from overseas." },
    { d: "1946-09-02", k: "f", t: "Scrapping begins." }
  ],
  losses: [
    { d: "1945-03-19", t: "American raid on Kure", killed: "6", wounded: "not found" },
    { d: "1945-07-24", t: "American raid on Kure", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Kaoru Umetani", from: "1941-09-05", to: "1942-08-01" },
    { name: "Bunjiro Yamaguchi", from: "1942-08-01", to: "1942-11-15" },
    { name: "Katsuji Hattori", from: "1942-11-15", to: "1943-07-05" },
    { name: "Takeo Kaizuka", from: "1943-07-05", to: "1943-12-18", person: "kaizuka" },
    { name: "Yoshi Matsuura", from: "1943-12-18", to: "1944-03-01" },
    { name: "Kiyoshi Kofuda", from: "1944-03-01", to: "1944-07-06" },
    { name: "Yujiro Murota", from: "1944-07-06", to: "1945-03-05" },
    { name: "Shuichi Osuga", from: "1945-03-05", to: "1945-05-18" },
    { name: "Keiji Furutani", from: "1945-05-18", to: "1945-09-20" },
    { name: "Kunizo Kaneoka", from: "1945-09-20" }
  ],
  photo: { src: "ships/hosho.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_H%C5%8Dsh%C5%8D_Tokyo_Bay.jpg", alt: "Photograph of the ship Hosho", caption: "Hosho on trials in Tokyo Bay, December 1922." },
  sources: [
    { title: "Hosho, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Hosho.htm" },
    { title: "Japanese aircraft carrier Hōshō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_H%C5%8Dsh%C5%8D" },
    { title: "Commanding officers of Hosho", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "akagi",
  name: "Akagi",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-akagi",
  war: ["ww2"],
  builder: "Kure Naval Arsenal",
  laid: "1920-12-06",
  launched: "1925-04-22",
  commissioned: "1927-03-25",
  fate: "sunk",
  fateText: "Sunk at the Battle of Midway, 5 June 1942",
  text: "Converted from a battlecruiser. She was Admiral Nagumo's flagship at Pearl Harbor and at Midway.",
  carried: "At Pearl Harbor and Midway: Zero fighters, Aichi D3A dive bombers and Nakajima B5N torpedo bombers, about 60 to 66 aircraft in all.",
  log: [
    { d: "1941-12-07", k: "b", t: "Attack on Pearl Harbor. Her torpedo bombers strike the battleships. She loses one Zero and four dive bombers." },
    { d: "1942-01-20", to: "1942-01-22", k: "b", t: "Strikes Rabaul and Kavieng." },
    { d: "1942-02-19", k: "b", t: "Bombing of Darwin, Australia." },
    { d: "1942-04-05", to: "1942-04-09", k: "b", t: "Indian Ocean raid, Colombo and Trincomalee." },
    { d: "1942-06-04", k: "d", t: "Battle of Midway. Enterprise's dive bombers score one direct hit among armed and fueled aircraft, and her fires cannot be stopped." },
    { d: "1942-06-05", k: "f", t: "Scuttled by torpedoes from Japanese destroyers before sunrise. 267 men are killed.", one: true },
    { d: "2019-10-20", k: "s", t: "The research vessel Petrel finds her wreck." }
  ],
  lost: "1942-06-05",
  losses: [
    { d: "1942-06-04", to: "1942-06-05", t: "Battle of Midway", killed: "263 to 267", wounded: "not found", note: "Combined Fleet counts 263. Most books give 267." }
  ],
  doubt: [
    "The figure of 267 dead is widely given. Combined Fleet counts 263 men lost."
  ],
  captains: [
    { name: "Kiichi Hasegawa", from: "1941-03-25", to: "1942-04-25", photo: { src: "ships/captains/hasegawa.jpg", url: "https://commons.wikimedia.org/wiki/File:%E9%95%B7%E8%B0%B7%E5%B7%9D%E5%96%9C%E4%B8%80.png" } },
    { name: "Taijiro Aoki", from: "1942-04-25", to: "1942-06-05", photo: { src: "ships/captains/aoki.jpg", url: "https://commons.wikimedia.org/wiki/File:%E9%9D%92%E6%9C%A8%E6%B3%B0%E4%BA%8C%E9%83%8E.jpg" } }
  ],
  photo: { src: "ships/akagi.jpg", credit: "Imperial Japanese Navy", url: "https://commons.wikimedia.org/wiki/File:AkagiDeckApril42.jpg", alt: "Photograph of the ship Akagi", caption: "Akagi in April 1942, seen from an aircraft that has just taken off." },
  sources: [
    { title: "Akagi, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Akagi.htm" },
    { title: "Japanese aircraft carrier Akagi", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Akagi" },
    { title: "Commanding officers of Akagi", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "kaga",
  name: "Kaga",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-kaga",
  war: ["ww2"],
  builder: "Kawasaki, Kobe, and Yokosuka Naval Arsenal",
  laid: "1920-07-19",
  launched: "1921-11-17",
  commissioned: "1929-11-30",
  fate: "sunk",
  fateText: "Sunk at the Battle of Midway, 4 June 1942",
  text: "Converted from a battleship. She fought in China from 1932 and at Pearl Harbor.",
  carried: "At Midway 27 Zeros, 20 Aichi D3A dive bombers and 27 Nakajima B5N torpedo bombers.",
  log: [
    { d: "1941-12-07", k: "b", t: "Attack on Pearl Harbor. She loses 15 aircraft, more than any other Japanese carrier." },
    { d: "1942-01-20", to: "1942-01-22", k: "b", t: "Strikes Rabaul and Kavieng." },
    { d: "1942-02-09", k: "d", t: "Hits a reef at Palau." },
    { d: "1942-02-19", k: "b", t: "Bombing of Darwin, Australia." },
    { d: "1942-03-27", to: "1942-05-04", k: "r", t: "In dock at Sasebo. She misses the Indian Ocean raid." },
    { d: "1942-06-04", k: "f", t: "Battle of Midway. Enterprise's dive bombers hit her at least four times. She burns and sinks in the evening. 811 men are killed, among them Captain Okada.", one: true },
    { d: "2019-10", k: "s", t: "The research vessel Petrel finds her wreck." }
  ],
  lost: "1942-06-04",
  losses: [
    { d: "1942-02-09", t: "Hit a reef at Palau", killed: "not found", wounded: "not found" },
    { d: "1942-06-04", t: "Battle of Midway", killed: "811", wounded: "not found", one: true }
  ],
  captains: [
    { name: "Sadayoshi Yamada", to: "1941-09-15" },
    { name: "Jisaku Okada", from: "1941-09-15", to: "1942-06-04", killed: true, person: "okada-jisaku" }
  ],
  photo: { src: "ships/kaga.jpg", credit: "Mr. Fukami", url: "https://commons.wikimedia.org/wiki/File:Japanese_Navy_Aircraft_Carrier_Kaga.jpg", alt: "Photograph of the ship Kaga", caption: "Kaga in 1936, after her rebuilding." },
  sources: [
    { title: "Kaga, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/kaga.htm" },
    { title: "Japanese aircraft carrier Kaga", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Kaga" },
    { title: "Commanding officers of Kaga", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "ryujo",
  name: "Ryujo",
  navy: "jp",
  type: "carrier",
  role: "Light carrier",
  cls: "jp-ryujo",
  war: ["ww2"],
  builder: "Mitsubishi, Yokohama, and Yokosuka Naval Arsenal",
  laid: "1929-11-26",
  launched: "1931-04-02",
  commissioned: "1933-05-09",
  fate: "sunk",
  fateText: "Sunk at the Battle of the Eastern Solomons, 24 August 1942",
  text: "A light carrier that supported the conquest of the Philippines and the Dutch East Indies.",
  carried: "December 1941: 18 Nakajima B5N torpedo bombers and Mitsubishi A5M fighters. At Midway time and later: Zeros and B5Ns.",
  log: [
    { d: "1941-12", to: "1942-02", k: "b", t: "Covers the landings in Malaya, on Sumatra and on Java." },
    { d: "1941-12-08", k: "b", t: "Strikes Davao in the Philippines." },
    { d: "1942-03-01", k: "b", t: "Second Battle of the Java Sea. Her aircraft bomb the destroyer Pope." },
    { d: "1942-04-06", k: "b", t: "Raids shipping in the Bay of Bengal, while Nagumo's carriers attack Ceylon.", one: true },
    { d: "1942-06-03", to: "1942-06-05", k: "b", t: "Bombs Dutch Harbor in the Aleutians." },
    { d: "1942-08-24", k: "f", t: "Battle of the Eastern Solomons. After her aircraft attack Guadalcanal, Saratoga's aircraft sink her with bombs and a torpedo. About 120 men are killed.", one: true }
  ],
  lost: "1942-08-24",
  losses: [
    { d: "1942-08-24", t: "Battle of the Eastern Solomons", killed: "120", wounded: "not found", note: "Seven officers and 113 men." }
  ],
  captains: [
    { name: "Ushie Sugimoto", from: "1940-06-21", to: "1942-04-25" },
    { name: "Tadao Kato", from: "1942-04-25", to: "1942-08-24" }
  ],
  photo: { src: "ships/ryujo.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Ry%C5%ABj%C5%8D_underway_on_6_September_1934.jpg", alt: "Photograph of the ship Ryujo", caption: "Ryujo on 6 September 1934." },
  sources: [
    { title: "Ryujo, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/ryujo.htm" },
    { title: "Japanese aircraft carrier Ryūjō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Ry%C5%ABj%C5%8D" },
    { title: "Commanding officers of Ryujo", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "soryu",
  name: "Soryu",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-soryu",
  war: ["ww2"],
  builder: "Kure Naval Arsenal",
  laid: "1934-11-20",
  launched: "1935-12-23",
  commissioned: "1937-12-29",
  fate: "sunk",
  fateText: "Sunk at the Battle of Midway, 4 June 1942",
  text: "A fast fleet carrier, flagship of the Second Carrier Division before Hiryu.",
  carried: "At Pearl Harbor 21 Zeros, 18 Aichi D3A dive bombers and 18 Nakajima B5N torpedo bombers.",
  log: [
    { d: "1941-12-07", k: "b", t: "Attack on Pearl Harbor." },
    { d: "1941-12-21", to: "1941-12-23", k: "b", t: "Strikes Wake Island before it falls." },
    { d: "1942-02-19", k: "b", t: "Bombing of Darwin, Australia.", one: true },
    { d: "1942-04-05", to: "1942-04-09", k: "b", t: "Indian Ocean raid. Her dive bombers help to sink the British cruisers Cornwall and Dorsetshire." },
    { d: "1942-06-04", k: "f", t: "Battle of Midway. Three bombs from Yorktown's dive bombers set her on fire within minutes. 711 of her 1,103 men are killed, among them Captain Yanagimoto.", one: true }
  ],
  lost: "1942-06-04",
  losses: [
    { d: "1942-06-04", t: "Battle of Midway", killed: "711 to 713", wounded: "not found" }
  ],
  captains: [
    { name: "Kanae Kosaka", to: "1941-09-12" },
    { name: "Kiichi Hasegawa", acting: true, from: "1941-09-12", to: "1941-10-06", photo: { src: "ships/captains/hasegawa.jpg", url: "https://commons.wikimedia.org/wiki/File:%E9%95%B7%E8%B0%B7%E5%B7%9D%E5%96%9C%E4%B8%80.png" } },
    { name: "Ryusaku Yanagimoto", from: "1941-10-06", to: "1942-06-04", killed: true, person: "yanagimoto" }
  ],
  photo: { src: "ships/soryu.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Soryu_1938.jpg", alt: "Photograph of the ship Soryu", caption: "Soryu on trials, 22 January 1938." },
  sources: [
    { title: "Soryu, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/soryu.htm" },
    { title: "Japanese aircraft carrier Sōryū", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_S%C5%8Dry%C5%AB" },
    { title: "Commanding officers of Soryu", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "hiryu",
  name: "Hiryu",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-hiryu",
  war: ["ww2"],
  builder: "Yokosuka Naval Arsenal",
  laid: "1936-07-08",
  launched: "1937-11-16",
  commissioned: "1939-07-05",
  fate: "sunk",
  fateText: "Sunk at the Battle of Midway, 5 June 1942",
  text: "The last Japanese carrier in action at Midway. Her aircraft crippled Yorktown.",
  carried: "At Pearl Harbor 21 Zeros, 18 Aichi D3A dive bombers and 18 Nakajima B5N torpedo bombers.",
  log: [
    { d: "1941-12-07", k: "b", t: "Attack on Pearl Harbor." },
    { d: "1941-12-21", to: "1941-12-23", k: "b", t: "Strikes Wake Island before it falls." },
    { d: "1942-02-19", k: "b", t: "Bombing of Darwin, Australia.", one: true },
    { d: "1942-04-05", to: "1942-04-09", k: "b", t: "Indian Ocean raid." },
    { d: "1942-06-04", k: "b", t: "Battle of Midway. Her aircraft hit Yorktown twice, with bombs and then torpedoes." },
    { d: "1942-06-04", k: "d", t: "Late in the afternoon four bombs wreck her forward flight deck." },
    { d: "1942-06-05", k: "f", t: "Scuttled by torpedoes and sinks after 09:00. About 390 men are killed, among them Rear Admiral Yamaguchi and Captain Kaku." }
  ],
  lost: "1942-06-05",
  losses: [
    { d: "1942-06-04", to: "1942-06-05", t: "Battle of Midway", killed: "383 to 392", wounded: "not found", note: "35 men left on board were later picked up by the US Navy." }
  ],
  doubt: [
    "Counts of her dead run from 383, on Combined Fleet, to 392 in later books."
  ],
  captains: [
    { name: "Shikazo Yano", from: "1940-11-15", to: "1941-09-08" },
    { name: "Tomeo Kaku", from: "1941-09-08", to: "1942-06-05", killed: true, person: "kaku" }
  ],
  photo: { src: "ships/hiryu.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Hiryu_1939.jpg", alt: "Photograph of the ship Hiryu", caption: "Hiryu at Yokosuka, 5 July 1939." },
  sources: [
    { title: "Hiryu, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/hiryu.htm" },
    { title: "Japanese aircraft carrier Hiryū", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Hiry%C5%AB" },
    { title: "Commanding officers of Hiryu", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "shokaku",
  name: "Shokaku",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-shokaku",
  war: ["ww2"],
  builder: "Yokosuka Naval Arsenal",
  laid: "1937-12-12",
  launched: "1939-06-01",
  commissioned: "1941-08-08",
  fate: "sunk",
  fateText: "Torpedoed by USS Cavalla, 19 June 1944",
  text: "With her sister Zuikaku, the backbone of the Japanese carrier force after Midway.",
  carried: "December 1941: 18 Zeros, 27 Aichi D3A dive bombers and 27 Nakajima B5N torpedo bombers.",
  log: [
    { d: "1941-12-07", k: "b", t: "Attack on Pearl Harbor." },
    { d: "1942-04-05", to: "1942-04-09", k: "b", t: "Indian Ocean raid. Her aircraft help to sink the British carrier Hermes." },
    { d: "1942-05-08", k: "d", t: "Battle of the Coral Sea. Three bombs hit her, and she can no longer launch aircraft. About 108 men are killed." },
    { d: "1942-05-17", to: "1942-07", k: "r", t: "Repaired at Kure. She misses Midway." },
    { d: "1942-08-24", k: "b", t: "Battle of the Eastern Solomons." },
    { d: "1942-10-26", k: "d", t: "Battle of the Santa Cruz Islands. Her aircraft help to sink Hornet. At least three bombs hit her." },
    { d: "1942-11", to: "1943-03", k: "r", t: "Repaired at Yokosuka." },
    { d: "1943-11", k: "b", t: "Her aircraft fight from Rabaul with heavy losses." },
    { d: "1944-06-19", k: "f", t: "Battle of the Philippine Sea. Three or four torpedoes from the submarine Cavalla hit her at about 11:22. She sinks with 1,272 men lost." }
  ],
  lost: "1944-06-19",
  losses: [
    { d: "1942-05-08", t: "Battle of the Coral Sea", killed: "108", wounded: "40" },
    { d: "1942-10-26", t: "Battle of the Santa Cruz Islands", killed: "more than 130", wounded: "not found", note: "Added up from the losses at the guns and in the hangars, as Combined Fleet gives them.", one: true },
    { d: "1944-06-19", t: "Battle of the Philippine Sea", killed: "1,272", wounded: "not found", note: "570 men were saved." }
  ],
  captains: [
    { name: "Takatsugu Jojima", from: "1941-08-08", to: "1942-05-25", photo: { src: "ships/captains/jojima.jpg", url: "https://commons.wikimedia.org/wiki/File:Takatsugu_Jojima.jpg" } },
    { name: "Masafumi Arima", from: "1942-05-25", to: "1943-02-16", photo: { src: "ships/captains/arima.jpg", url: "https://commons.wikimedia.org/wiki/File:Arima_Masafumi_(cropped).jpg" } },
    { name: "Tametsugu Okada", from: "1943-02-16", to: "1943-11-17", photo: { src: "ships/captains/okada-tametsugu.jpg", url: "https://commons.wikimedia.org/wiki/File:%E5%B2%A1%E7%94%B0_%E7%82%BA%E6%AC%A1.jpg" } },
    { name: "Hiroshi Matsubara", from: "1943-11-17", to: "1944-06-19" }
  ],
  photo: { src: "ships/shokaku.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_shokaku_1941.jpg", alt: "Photograph of the ship Shokaku", caption: "Shokaku just after completion, 23 August 1941." },
  sources: [
    { title: "Shokaku, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/shokaku.htm" },
    { title: "Japanese aircraft carrier Shōkaku", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Sh%C5%8Dkaku" },
    { title: "Commanding officers of Shokaku", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "zuikaku",
  name: "Zuikaku",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-shokaku",
  war: ["ww2"],
  builder: "Kawasaki, Kobe",
  laid: "1938-05-25",
  launched: "1939-11-27",
  commissioned: "1941-09-25",
  fate: "sunk",
  fateText: "Sunk off Cape Engano, 25 October 1944",
  text: "The last survivor of the six carriers that attacked Pearl Harbor.",
  carried: "December 1941: 18 Zeros, 27 Aichi D3A dive bombers and 27 Nakajima B5N torpedo bombers.",
  log: [
    { d: "1941-12-07", k: "b", t: "Attack on Pearl Harbor." },
    { d: "1942-04-05", to: "1942-04-09", k: "b", t: "Indian Ocean raid." },
    { d: "1942-05-08", k: "b", t: "Battle of the Coral Sea. Hidden by a squall, she is not hit, but loses so many aircraft that she misses Midway." },
    { d: "1942-08-24", k: "b", t: "Battle of the Eastern Solomons." },
    { d: "1942-10-26", k: "b", t: "Battle of the Santa Cruz Islands. Her aircraft help to sink Hornet." },
    { d: "1943-02", k: "b", t: "Covers the evacuation of Guadalcanal." },
    { d: "1944-06-20", k: "d", t: "Battle of the Philippine Sea. One bomb hits her, and the fire is put out." },
    { d: "1944-07", to: "1944-08", k: "r", t: "Repaired at Kure." },
    { d: "1944-10-25", k: "f", t: "Flagship of Ozawa's decoy fleet at Leyte Gulf. Seven torpedoes and nine bombs hit her. 842 men are lost, among them Captain Kaizuka.", one: true }
  ],
  lost: "1944-10-25",
  losses: [
    { d: "1944-06-20", t: "Battle of the Philippine Sea", killed: "not found", wounded: "not found" },
    { d: "1944-10-25", t: "Battle of Leyte Gulf", killed: "843", wounded: "not found", note: "Captain Kaizuka and 842 men. 862 were saved." }
  ],
  captains: [
    { name: "Ichibei Yokokawa", from: "1941-09-25", to: "1942-06-05", photo: { src: "ships/captains/yokokawa.jpg", url: "https://commons.wikimedia.org/wiki/File:Yokokawa_Ichihei.jpg" } },
    { name: "Tameki Nomoto", from: "1942-06-05", to: "1943-06-20", photo: { src: "ships/captains/nomoto.jpg", url: "https://commons.wikimedia.org/wiki/File:Tameki_Nomoto.jpg" } },
    { name: "Tomozo Kikuchi", from: "1943-06-20", to: "1943-12-18", photo: { src: "ships/captains/kikuchi.jpg", url: "https://commons.wikimedia.org/wiki/File:Tomoz%C5%8D_Kikuchi.jpg" } },
    { name: "Takeo Kaizuka", from: "1943-12-18", to: "1944-10-25", killed: true, person: "kaizuka" }
  ],
  photo: { src: "ships/zuikaku.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese.aircraft.carrier.zuikaku.jpg", alt: "Photograph of the ship Zuikaku", caption: "Zuikaku. The date is not recorded." },
  sources: [
    { title: "Zuikaku, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Zuikak.htm" },
    { title: "Japanese aircraft carrier Zuikaku", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Zuikaku" },
    { title: "Commanding officers of Zuikaku", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "zuiho",
  name: "Zuiho",
  navy: "jp",
  type: "carrier",
  role: "Light carrier",
  cls: "jp-zuiho",
  war: ["ww2"],
  builder: "Yokosuka Naval Arsenal",
  laid: "1935-06-20",
  launched: "1936-06-19",
  commissioned: "1940-12-27",
  fate: "sunk",
  fateText: "Sunk off Cape Engano, 25 October 1944",
  text: "A light carrier converted from a submarine support ship.",
  carried: "At Midway: 6 A5M and 6 Zero fighters and 12 Nakajima B5N torpedo bombers.",
  log: [
    { d: "1941-12", k: "s", t: "With the battleships in home waters." },
    { d: "1942-06-05", k: "b", t: "With the invasion force at Midway, but not in the battle." },
    { d: "1942-10-26", k: "d", t: "Battle of the Santa Cruz Islands. Bombs from two Enterprise scouts open her flight deck at 08:30." },
    { d: "1942-11", to: "1942-12-16", k: "r", t: "Repaired in Japan." },
    { d: "1943-02", k: "b", t: "Covers the evacuation of Guadalcanal." },
    { d: "1943-12-04", k: "s", t: "In the group from which the submarine Sailfish sinks Chuyo.", one: true },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea. She is not hit." },
    { d: "1944-10-25", k: "f", t: "Part of Ozawa's decoy fleet. She sinks in mid-afternoon after bombs, a torpedo and dozens of near misses." }
  ],
  lost: "1944-10-25",
  losses: [
    { d: "1942-10-26", t: "Battle of the Santa Cruz Islands", killed: "not found", wounded: "not found" },
    { d: "1944-10-25", t: "Battle of Leyte Gulf", killed: "215", wounded: "not found", one: true }
  ],
  captains: [
    { name: "Tameki Nomoto", to: "1941-09-20", photo: { src: "ships/captains/nomoto.jpg", url: "https://commons.wikimedia.org/wiki/File:Tameki_Nomoto.jpg" } },
    { name: "Sueo Obayashi", from: "1941-09-20", to: "1942-12-05" },
    { name: "Bunjiro Yamaguchi", from: "1942-12-05", to: "1943-07-05" },
    { name: "Katsuji Hattori", from: "1943-07-05", to: "1944-02-15" },
    { name: "Kuro Sugiura", from: "1944-02-15", to: "1944-10-25" }
  ],
  photo: { src: "ships/zuiho.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Zuih%C5%8D.jpg", alt: "Photograph of the ship Zuiho", caption: "Zuiho at Yokosuka, 28 December 1940." },
  sources: [
    { title: "Zuiho, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Zuiho.htm" },
    { title: "Japanese aircraft carrier Zuihō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Zuih%C5%8D" },
    { title: "Commanding officers of Zuiho", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "shoho",
  name: "Shoho",
  navy: "jp",
  type: "carrier",
  role: "Light carrier",
  cls: "jp-zuiho",
  war: ["ww2"],
  builder: "Yokosuka Naval Arsenal",
  laid: "1934-12-03",
  launched: "1935-06-01",
  commissioned: "1941-11-30",
  fate: "sunk",
  fateText: "Sunk at the Battle of the Coral Sea, 7 May 1942",
  text: "The first Japanese carrier lost in the war.",
  carried: "At the Coral Sea 8 Zeros, 4 A5M fighters and 6 Nakajima B5N torpedo bombers.",
  log: [
    { d: "1942-01", to: "1942-02", k: "s", t: "Ferries aircraft to Truk." },
    { d: "1942-05-07", k: "f", t: "Escorting the invasion force for Port Moresby, she is hit by up to 13 bombs and 7 torpedoes from Lexington's and Yorktown's aircraft. 203 of some 834 men are saved.", one: true }
  ],
  lost: "1942-05-07",
  losses: [
    { d: "1942-05-07", t: "Battle of the Coral Sea", killed: "about 631", wounded: "72", note: "Only 203 of some 834 men were saved. The wounded are those among them." }
  ],
  doubt: [
    "Dates for the finish of her conversion range from 30 November 1941 to 26 January 1942. The number of hits is an estimate."
  ],
  captains: [
    { name: "Ishinosuke Izawa", from: "1941", to: "1942-05-07" }
  ],
  photo: { src: "ships/shoho.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Sh%C5%8Dh%C5%8D.jpg", alt: "Photograph of the ship Shoho", caption: "Shoho at Yokosuka, 20 December 1941." },
  sources: [
    { title: "Shoho, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/shoho.htm" },
    { title: "Japanese aircraft carrier Shōhō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Sh%C5%8Dh%C5%8D" },
    { title: "Commanding officers of Shoho", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "ryuho",
  name: "Ryuho",
  navy: "jp",
  type: "carrier",
  role: "Light carrier",
  cls: "jp-ryuho",
  war: ["ww2"],
  builder: "Yokosuka Naval Arsenal",
  laid: "1933-04-12",
  launched: "1933-11-16",
  commissioned: "1942-11-30",
  service: "1942-11-30",
  fate: "scrapped",
  fateText: "Scrapped at Kure, 1946",
  text: "A light carrier converted from the submarine tender Taigei.",
  carried: "Planned for 31 aircraft: Zeros and Nakajima B5N torpedo bombers.",
  log: [
    { d: "1942-04-18", k: "d", t: "Still in dock at Yokosuka, she is hit by a bomb from one of the Doolittle raiders." },
    { d: "1942-12-12", k: "d", t: "On her first voyage as a carrier the submarine Drum torpedoes her. 64 of her crew and 49 passengers are killed.", one: true },
    { d: "1943-02-10", k: "r", t: "Repairs finished.", one: true },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea. Near misses cause slight damage." },
    { d: "1945-03-19", k: "d", t: "Bombs and rockets badly damage her at Kure. About 20 men are killed, and she never sails again." }
  ],
  losses: [
    { d: "1942-04-18", t: "The Doolittle Raid, Yokosuka", killed: "not found", wounded: "7 killed or wounded" },
    { d: "1942-12-12", t: "Torpedoed by USS Drum", killed: "113", wounded: "31", note: "64 of the crew and 49 passengers killed.", one: true },
    { d: "1944-06-20", t: "Battle of the Philippine Sea", killed: "not found", wounded: "not found" },
    { d: "1945-03-19", t: "American raid on Kure", killed: "20", wounded: "30" }
  ],
  doubt: [
    "She was commissioned as Taigei on 31 March 1934. The date given here is the end of her conversion, which other lists put on 28 November."
  ],
  captains: [
    { name: "Yoshio Kamei", from: "1942-11-01", to: "1944-03-16", photo: { src: "ships/captains/kamei.jpg", url: "https://commons.wikimedia.org/wiki/File:Kamei_Yoshio.jpg" } },
    { name: "Yoshi Matsuura", from: "1944-03-16", to: "1945-01-20" },
    { name: "Chojuro Takahashi", from: "1945-01-20", to: "1945-04-28" },
    { name: "Kiyoji Sasaki", from: "1945-04-28" }
  ],
  photo: { src: "ships/ryuho.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Ry%C5%ABh%C5%8D.jpg", alt: "Photograph of the ship Ryuho", caption: "Ryuho on trials in Tokyo Bay, November 1942." },
  sources: [
    { title: "Ryuho, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Ryuho.htm" },
    { title: "Japanese aircraft carrier Ryūhō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Ry%C5%ABh%C5%8D" },
    { title: "Commanding officers of Ryuho", publisher: "Japanese Wikipedia and Combined Fleet" },
    { title: "Attack on Kure (March 1945)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Attack_on_Kure_(March_1945)" }
  ]
},
{
  id: "hiyo",
  name: "Hiyo",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-hiyo",
  war: ["ww2"],
  builder: "Kawasaki, Kobe",
  laid: "1939-11-30",
  launched: "1941-06-24",
  commissioned: "1942-07-31",
  fate: "sunk",
  fateText: "Sunk at the Battle of the Philippine Sea, 20 June 1944",
  text: "Built as the liner Izumo Maru and finished as a carrier.",
  carried: "1942: 21 to 27 Zeros, 12 to 18 Aichi D3A dive bombers and 9 Nakajima B5N torpedo bombers.",
  log: [
    { d: "1942-10-17", k: "b", t: "Her aircraft attack American ships off Guadalcanal.", one: true },
    { d: "1942-10-21", k: "d", t: "A fire in the generator room slows her, and she misses the Battle of the Santa Cruz Islands." },
    { d: "1942-11", k: "b", t: "Her aircraft fight from land bases in the Solomons." },
    { d: "1943-06", to: "1943-09", k: "r", t: "Repaired at Yokosuka." },
    { d: "1943-06-10", k: "d", t: "Torpedoed by the submarine Trigger off Miyake Island.", one: true },
    { d: "1944-06-20", k: "f", t: "Battle of the Philippine Sea. One torpedo from Belleau Wood's Avengers starts fires, and gasoline vapor explodes two hours later. 247 men are lost.", one: true }
  ],
  lost: "1944-06-20",
  losses: [
    { d: "1942-10-21", t: "Fire in the generator room", killed: "not found", wounded: "not found" },
    { d: "1943-06-10", t: "Torpedoed by USS Trigger", killed: "not found", wounded: "not found" },
    { d: "1944-06-20", t: "Battle of the Philippine Sea", killed: "247", wounded: "not found", note: "35 officers and 212 men." }
  ],
  captains: [
    { name: "Akitomo Beppu", from: "1942-07-31", to: "1942-11" },
    { name: "Michio Sumikawa", from: "1942-11", to: "1943-08", photo: { src: "ships/captains/sumikawa.jpg", url: "https://commons.wikimedia.org/wiki/File:Sumikawamitio01.jpg", license: "CC BY-SA 4.0", credit: "Mousechan0108" } },
    { name: "Tamotsu Furukawa", from: "1943-08", to: "1944-02" },
    { name: "Toshiyuki Yokoi", from: "1944-02", to: "1944-06-20" }
  ],
  photo: { src: "ships/hiyo.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Hiyo.jpg", alt: "Photograph of the ship Hiyo", caption: "Hiyo at anchor. The date is not recorded." },
  sources: [
    { title: "Hiyo, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/hiyo.htm" },
    { title: "Japanese aircraft carrier Hiyō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Hiy%C5%8D" },
    { title: "Commanding officers of Hiyo", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "junyo",
  name: "Junyo",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-hiyo",
  war: ["ww2"],
  builder: "Mitsubishi, Nagasaki",
  laid: "1939-03-20",
  launched: "1941-06-26",
  commissioned: "1942-05-03",
  fate: "scrapped",
  fateText: "Scrapped at Sasebo, 1946 to 1947",
  text: "Built as the liner Kashiwara Maru and finished as a carrier. Too damaged to sail again after December 1944.",
  carried: "Late 1942: 27 Zeros, 12 Aichi D3A dive bombers and 9 Nakajima B5N torpedo bombers.",
  log: [
    { d: "1942-06-03", to: "1942-06-05", k: "b", t: "Bombs Dutch Harbor in the Aleutians." },
    { d: "1942-10-26", k: "b", t: "Battle of the Santa Cruz Islands. Her aircraft attack Enterprise and Hornet." },
    { d: "1942-11-13", to: "1942-11-14", k: "b", t: "Gives air cover to the force sent against Guadalcanal.", one: true },
    { d: "1943-11", to: "1944-02-29", k: "r", t: "Repaired at Kure." },
    { d: "1943-11-05", k: "d", t: "Torpedoed by the submarine Halibut near Japan. Four men are killed." },
    { d: "1944-06-20", k: "d", t: "Battle of the Philippine Sea. Two bombs hit near the island. 53 men are killed.", one: true },
    { d: "1944-12-09", k: "d", t: "Torpedoed by the submarines Sea Devil and Redfish near Nagasaki. She reaches Sasebo with 19 dead." },
    { d: "1945-03", k: "r", t: "Repairs stop for want of material." },
    { d: "1946-06-01", k: "f", t: "Scrapping begins." }
  ],
  losses: [
    { d: "1943-11-05", t: "Torpedoed by USS Halibut", killed: "4", wounded: "not found" },
    { d: "1944-06-20", t: "Battle of the Philippine Sea", killed: "53", wounded: "not found", one: true },
    { d: "1944-12-09", t: "Torpedoed near Nagasaki", killed: "19", wounded: "not found" }
  ],
  captains: [
    { name: "Shizue Ishii", from: "1942-05-03", to: "1942-07-20" },
    { name: "Tametsugu Okada", from: "1942-07-20", to: "1943-02-12", photo: { src: "ships/captains/okada-tametsugu.jpg", url: "https://commons.wikimedia.org/wiki/File:%E5%B2%A1%E7%94%B0_%E7%82%BA%E6%AC%A1.jpg" } },
    { name: "Mitsuru Nagai", from: "1943-02-12", to: "1943-12-25" },
    { name: "Masanao Ofuji", from: "1943-12-25", to: "1944-02-21" },
    { name: "Kiyomi Shibuya", from: "1944-02-21", to: "1944-12" },
    { name: "Tomiyoshi Maehara", from: "1945-05" }
  ],
  photo: { src: "ships/junyo.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Juny%C5%8D_moored_at_Sasebo,_Japan,_in_1945_(80-G-701429).jpg", alt: "Photograph of the ship Junyo", caption: "Junyo at Sasebo, autumn 1945." },
  sources: [
    { title: "Junyo, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/junyo.htm" },
    { title: "Japanese aircraft carrier Jun'yō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Jun'y%C5%8D" },
    { title: "Commanding officers of Junyo", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "chitose",
  name: "Chitose",
  navy: "jp",
  type: "carrier",
  role: "Light carrier",
  cls: "jp-chitose",
  war: ["ww2"],
  builder: "Kure Naval Arsenal",
  laid: "1934-11-26",
  launched: "1936-11-29",
  commissioned: "1938-07-25",
  service: "1944-01-01",
  fate: "sunk",
  fateText: "Sunk off Cape Engano, 25 October 1944",
  text: "Fought first as a seaplane carrier, and was then rebuilt as a light carrier.",
  carried: "As a carrier 30 aircraft: 21 Zeros and 9 torpedo bombers.",
  log: [
    { d: "1941-12", to: "1942-03", k: "b", t: "As a seaplane carrier covers the landings in the Philippines and the Dutch East Indies." },
    { d: "1942-06-05", k: "b", t: "With the invasion force at Midway.", one: true },
    { d: "1942-08-24", k: "d", t: "Battle of the Eastern Solomons. Near misses flood her engine room.", one: true },
    { d: "1943-01", to: "1944-01", k: "r", t: "Rebuilt as a light carrier at Sasebo." },
    { d: "1944-06-19", to: "1944-06-20", k: "b", t: "Battle of the Philippine Sea. She is not hit." },
    { d: "1944-10-25", k: "f", t: "Part of Ozawa's decoy fleet. The first American strike sinks her at 09:37 with 903 men, among them Captain Kishi.", one: true }
  ],
  lost: "1944-10-25",
  losses: [
    { d: "1942-08-24", t: "Battle of the Eastern Solomons", killed: "not found", wounded: "not found" },
    { d: "1944-10-25", t: "Battle of Leyte Gulf", killed: "904", wounded: "not found", note: "Captain Kishi and 903 men. 601 were saved." }
  ],
  doubt: [
    "Her conversion was finished on 1 November 1943 or 1 January 1944, depending on the source."
  ],
  captains: [
    { name: "Tamotsu Furukawa", from: "1941-08-20", to: "1942-11-01" },
    { name: "Seigo Sasaki", from: "1942-11-01", to: "1943-04-14" },
    { name: "Tsutau Araki", from: "1943-04-14", to: "1943-07-01" },
    { name: "Yoshio Kobara", from: "1943-07-01", to: "1943-08-04" },
    { name: "Kanzo Miura", from: "1943-08-04", to: "1944-04-07" },
    { name: "Yoshiyuki Kishi", from: "1944-04-07", to: "1944-10-25", killed: true, person: "kishi" }
  ],
  photo: { src: "ships/chitose.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_seaplane_carrier_Chitose.jpg", alt: "Photograph of the ship Chitose", caption: "Chitose as a seaplane carrier, 18 July 1938, before her rebuilding." },
  sources: [
    { title: "Chitose, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/ChitoseCV_t.htm" },
    { title: "Japanese aircraft carrier Chitose", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Chitose" },
    { title: "Commanding officers of Chitose", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "chiyoda",
  name: "Chiyoda",
  navy: "jp",
  type: "carrier",
  role: "Light carrier",
  cls: "jp-chitose",
  war: ["ww2"],
  builder: "Kure Naval Arsenal",
  laid: "1936-12-14",
  launched: "1937-11-19",
  commissioned: "1938-12-15",
  service: "1943-12-21",
  fate: "sunk",
  fateText: "Sunk off Cape Engano, 25 October 1944",
  text: "Sister of Chitose. She was lost with her whole crew.",
  carried: "As a carrier 30 aircraft: 21 Zeros and 9 torpedo bombers.",
  log: [
    { d: "1942-06-05", k: "s", t: "At Midway with Yamamoto's main body, carrying midget submarines.", one: true },
    { d: "1942-07-05", k: "s", t: "Lands midget submarines at Kiska in the Aleutians." },
    { d: "1943-01-16", to: "1943-12-21", k: "r", t: "Rebuilt as a light carrier at Yokosuka." },
    { d: "1944-06-20", k: "d", t: "Battle of the Philippine Sea. One bomb kills 20 men and wounds 30." },
    { d: "1944-10-25", k: "f", t: "Part of Ozawa's decoy fleet. Aircraft leave her dead in the water, and American cruisers sink her in the afternoon. No one of about 1,470 men survives." }
  ],
  lost: "1944-10-25",
  losses: [
    { d: "1944-06-20", t: "Battle of the Philippine Sea", killed: "20", wounded: "30" },
    { d: "1944-10-25", t: "Battle of Leyte Gulf", killed: "about 1,470", wounded: "none", note: "No one was saved." }
  ],
  captains: [
    { name: "Kaku Harada", from: "1940-08-20", to: "1943-01-09" },
    { name: "Akitomo Beppu", from: "1943-01-09", to: "1944-02-15" },
    { name: "Eiichiro Jo", from: "1944-02-15", to: "1944-10-25", killed: true, person: "jo-eiichiro" }
  ],
  photo: { src: "ships/chiyoda.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Chiyoda.jpg", alt: "Photograph of the ship Chiyoda", caption: "Chiyoda on trials as a carrier in Tokyo Bay, 1 December 1943." },
  sources: [
    { title: "Chiyoda, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Chiyoda_t.htm" },
    { title: "Japanese aircraft carrier Chiyoda", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Chiyoda" },
    { title: "Commanding officers of Chiyoda", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "taiho",
  name: "Taiho",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-taiho",
  war: ["ww2"],
  builder: "Kawasaki, Kobe",
  laid: "1941-07-10",
  launched: "1943-04-07",
  commissioned: "1944-03-07",
  fate: "sunk",
  fateText: "Torpedoed by USS Albacore, 19 June 1944",
  text: "Japan's newest fleet carrier and the first with an armored flight deck. She sank in her first battle.",
  carried: "June 1944: 22 Zeros, 22 Yokosuka D4Y and 3 Aichi D3A dive bombers, and 18 Nakajima B6N torpedo bombers.",
  log: [
    { d: "1944-06-19", k: "b", t: "Battle of the Philippine Sea, as flagship of Admiral Ozawa.", one: true },
    { d: "1944-06-19", k: "f", t: "One torpedo from the submarine Albacore hits her in the morning. Gasoline vapor spreads through the ship and explodes at about 14:30. She sinks with 1,650 of her 2,150 men.", one: true }
  ],
  lost: "1944-06-19",
  losses: [
    { d: "1944-06-19", t: "Battle of the Philippine Sea", killed: "660 to 1,650", wounded: "not found", note: "Combined Fleet counts 28 officers and 632 men. Wikipedia gives 1,650." }
  ],
  doubt: [
    "Counts of the dead range from about 660 to 1,650."
  ],
  captains: [
    { name: "Tomozo Kikuchi", from: "1944-03-07", to: "1944-06-19", photo: { src: "ships/captains/kikuchi.jpg", url: "https://commons.wikimedia.org/wiki/File:Tomoz%C5%8D_Kikuchi.jpg" } }
  ],
  photo: { src: "ships/taiho.jpg", credit: "Imperial Japanese Navy", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Taiho_02.jpg", alt: "Photograph of the ship Taiho", caption: "Taiho at Tawi-Tawi, May 1944." },
  sources: [
    { title: "Taiho, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Taiho.htm" },
    { title: "Japanese aircraft carrier Taihō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Taih%C5%8D" },
    { title: "Commanding officers of Taiho", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "unryu",
  name: "Unryu",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-unryu",
  war: ["ww2"],
  builder: "Yokosuka Naval Arsenal",
  laid: "1942-08-01",
  launched: "1943-09-25",
  commissioned: "1944-08-06",
  fate: "sunk",
  fateText: "Torpedoed by USS Redfish, 19 December 1944",
  text: "First of a class of simplified fleet carriers. She never took a full air group to sea.",
  carried: "Planned: 27 Zeros, 12 Yokosuka D4Y dive bombers and 9 Nakajima B6N torpedo bombers. On her last voyage she carried 30 Ohka rocket bombs as cargo.",
  log: [
    { d: "1944-12-17", k: "s", t: "Leaves Kure for Manila with troops and rocket bombs." },
    { d: "1944-12-19", k: "f", t: "Two torpedoes from the submarine Redfish hit her in the East China Sea, and her cargo explodes. She sinks within minutes. 1,238 crewmen are lost, besides passengers." }
  ],
  lost: "1944-12-19",
  losses: [
    { d: "1944-12-19", t: "Torpedoed by USS Redfish", killed: "1,238 or more", wounded: "not found", note: "It is not certain how many passengers are counted. About 146 people were saved." }
  ],
  captains: [
    { name: "Kaname Konishi", from: "1944-08-06", to: "1944-12-19", killed: true }
  ],
  photo: { src: "ships/unryu.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrierUnryu.jpg", alt: "Photograph of the ship Unryu", caption: "Unryu leaving Yokosuka, 16 July 1944." },
  sources: [
    { title: "Unryu, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Unryu.htm" },
    { title: "Japanese aircraft carrier Unryū", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Unry%C5%AB" },
    { title: "Commanding officers of Unryu", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "amagi",
  name: "Amagi",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-unryu",
  war: ["ww2"],
  builder: "Mitsubishi, Nagasaki",
  laid: "1942-10-01",
  launched: "1943-10-15",
  commissioned: "1944-08-10",
  fate: "wrecked",
  fateText: "Capsized at Kure, 29 July 1945, and scrapped 1946 to 1947",
  text: "Finished without a trained air group, and sunk at her moorings.",
  carried: "Planned: 27 Zeros, 12 Yokosuka D4Y dive bombers and 9 Nakajima B6N torpedo bombers. The group never came on board.",
  log: [
    { d: "1945-03-19", k: "d", t: "Hit in the first carrier raid on Kure." },
    { d: "1945-07-24", k: "d", t: "Hit by heavy bombs at Kure. Her hangar deck is torn open and she floods." },
    { d: "1945-07-29", k: "f", t: "She rolls over in shallow water after a further raid on 28 July." }
  ],
  lost: "1945-07-29",
  losses: [
    { d: "1945-03-19", t: "American raid on Kure", killed: "not found", wounded: "not found" },
    { d: "1945-07-24", to: "1945-07-28", t: "American raids on Kure", killed: "not found", wounded: "not found", note: "Combined Fleet says only that the losses were light." }
  ],
  captains: [
    { name: "Kamenosuke Yamamori", from: "1944-08-10", to: "1944-10-23" },
    { name: "Toshio Miyazaki", from: "1944-10-23", to: "1945-04-20", photo: { src: "ships/captains/miyazaki.jpg", url: "https://commons.wikimedia.org/wiki/File:Miyazaki_Toshio.jpg" } },
    { name: "Shiro Hiratsuka", from: "1945-04-20" }
  ],
  photo: { src: "ships/amagi.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Amagi.jpg", alt: "Photograph of the ship Amagi", caption: "Amagi when finished at Nagasaki, August 1944." },
  sources: [
    { title: "Amagi, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/amagi.htm" },
    { title: "Japanese aircraft carrier Amagi", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Amagi" },
    { title: "Commanding officers of Amagi", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "katsuragi",
  name: "Katsuragi",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-unryu",
  war: ["ww2"],
  builder: "Kure Naval Arsenal",
  laid: "1942-12-08",
  launched: "1944-01-19",
  commissioned: "1944-10-15",
  fate: "scrapped",
  fateText: "Scrapped at Osaka, 1946 to 1947",
  text: "The last large Japanese carrier commissioned. After the war she brought home about 50,000 people.",
  carried: "Planned: 27 Zeros, 12 Yokosuka D4Y dive bombers and 9 Nakajima B6N torpedo bombers. The group never came on board.",
  log: [
    { d: "1945-03-19", k: "d", t: "Lightly damaged at Kure. One man is killed." },
    { d: "1945-07-24", k: "d", t: "A bomb hits at Kure. 13 men are killed.", one: true },
    { d: "1945-07-28", k: "d", t: "Another heavy bomb blows open the flight deck. 13 men are killed.", one: true },
    { d: "1945-10-13", to: "1946", k: "s", t: "Repaired and used to bring Japanese soldiers and civilians home.", one: true },
    { d: "1946-12-22", k: "f", t: "Scrapping begins." }
  ],
  losses: [
    { d: "1945-03-19", t: "American raid on Kure", killed: "1", wounded: "3" },
    { d: "1945-07-24", t: "American raid on Kure", killed: "13", wounded: "5", one: true },
    { d: "1945-07-28", t: "American raid on Kure", killed: "13", wounded: "12", one: true }
  ],
  captains: [
    { name: "Masaharu Kawabata", from: "1944-10-15", to: "1945-04-01" },
    { name: "Shiro Hiratsuka", from: "1945-04-01", to: "1945-04-20" },
    { name: "Toshio Miyazaki", from: "1945-04-20", photo: { src: "ships/captains/miyazaki.jpg", url: "https://commons.wikimedia.org/wiki/File:Miyazaki_Toshio.jpg" } }
  ],
  photo: { src: "ships/katsuragi.jpg", credit: "Australian War Memorial", url: "https://commons.wikimedia.org/wiki/File:Katsuragi_(AWM_099798).jpg", alt: "Photograph of the ship Katsuragi", caption: "Katsuragi at Rabaul, 31 January 1946, bringing Japanese troops home." },
  sources: [
    { title: "Katsuragi, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Katsuragi_t.htm" },
    { title: "Japanese aircraft carrier Katsuragi", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Katsuragi" },
    { title: "Commanding officers of Katsuragi", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "shinano",
  name: "Shinano",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-shinano",
  war: ["ww2"],
  builder: "Yokosuka Naval Arsenal",
  laid: "1940-05-04",
  launched: "1944-10-08",
  commissioned: "1944-11-19",
  fate: "sunk",
  fateText: "Torpedoed by USS Archerfish, 29 November 1944",
  text: "Begun as a Yamato-class battleship. She was the largest carrier of the war, and the largest ship ever sunk by a submarine.",
  carried: "Planned: 18 fighters, 18 bombers and 6 scouts, all new types that were not ready. She sailed with rocket bombs and motorboats as cargo and no air group.",
  log: [
    { d: "1942-07", k: "s", t: "After Midway she is redesigned as a carrier." },
    { d: "1944-11-28", k: "s", t: "Leaves Yokosuka for Kure with much of the work unfinished." },
    { d: "1944-11-29", k: "f", t: "Four torpedoes from the submarine Archerfish hit her at 03:17. Water spreads through unfinished bulkheads, and she sinks before 11:00. 1,435 men are lost, among them Captain Abe." }
  ],
  lost: "1944-11-29",
  losses: [
    { d: "1944-11-29", t: "Torpedoed by USS Archerfish", killed: "1,435", wounded: "not found", note: "1,080 people were saved." }
  ],
  captains: [
    { name: "Toshio Abe", to: "1944-11-29", killed: true, person: "abe-toshio" }
  ],
  photo: { src: "ships/shinano.jpg", credit: "Hiroshi Arakawa", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Shinano.jpg", alt: "Photograph of the ship Shinano", caption: "Shinano on trials, 11 November 1944." },
  sources: [
    { title: "Shinano, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Shinano.htm" },
    { title: "Japanese aircraft carrier Shinano", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Shinano" },
    { title: "Commanding officers of Shinano", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "taiyo",
  name: "Taiyo",
  navy: "jp",
  type: "carrier",
  role: "Escort carrier",
  cls: "jp-taiyo",
  war: ["ww2"],
  builder: "Mitsubishi, Nagasaki",
  laid: "1940-01-06",
  launched: "1940-09-19",
  commissioned: "1941-09-15",
  fate: "sunk",
  fateText: "Torpedoed by USS Rasher, 18 August 1944",
  text: "The first Japanese escort carrier, converted from the liner Kasuga Maru.",
  carried: "Up to 23 aircraft and 4 spares. She mostly carried aircraft as cargo.",
  log: [
    { d: "1941-09", to: "1942", k: "s", t: "Ferries aircraft to Palau, Truk and Rabaul." },
    { d: "1942-09-28", k: "d", t: "Torpedoed by the submarine Trout near Truk. 13 men are killed." },
    { d: "1943-09-24", k: "d", t: "Torpedoed by the submarine Cabrilla. Her sister Chuyo tows her to Yokosuka.", one: true },
    { d: "1943-11", to: "1944-03", k: "r", t: "Rebuilt as a convoy escort." },
    { d: "1944-04-29", k: "b", t: "First of her voyages escorting convoys to Singapore.", one: true },
    { d: "1944-08-18", k: "f", t: "A torpedo from the submarine Rasher sets off her gasoline off Luzon, and she sinks in 26 minutes with most of the men on board." }
  ],
  lost: "1944-08-18",
  losses: [
    { d: "1942-09-28", t: "Torpedoed by USS Trout", killed: "13", wounded: "not found" },
    { d: "1943-09-24", t: "Torpedoed by USS Cabrilla", killed: "not found", wounded: "not found" },
    { d: "1944-08-18", t: "Torpedoed by USS Rasher", killed: "747", wounded: "not found", note: "From Combined Fleet, with passengers. Wikipedia estimates about 390 of the crew. 417 people were saved.", one: true }
  ],
  doubt: [
    "Dates of 2, 5 and 15 September 1941 are given for the end of her conversion."
  ],
  captains: [
    { name: "Kanichi Takatsugu", to: "1942-10-24" },
    { name: "Tarohachi Shinoda", from: "1942-10-24", to: "1943-05-29" },
    { name: "Takatomo Matsuda", from: "1943-05-29", to: "1943-11-17" },
    { name: "Toshiro Matsuno", from: "1943-11-17", to: "1944-02-15" },
    { name: "Akitomo Beppu", from: "1944-02-15", to: "1944-03-20" },
    { name: "Shuichi Sugino", from: "1944-03-20", to: "1944-08-18" }
  ],
  photo: { src: "ships/taiyo.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Taiy%C5%8D_cropped.JPG", alt: "Photograph of the ship Taiyo", caption: "Taiyo at Yokosuka. The date is not recorded." },
  sources: [
    { title: "Taiyo, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/taiyo.htm" },
    { title: "Japanese aircraft carrier Taiyō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Taiy%C5%8D" },
    { title: "Commanding officers of Taiyo", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "unyo",
  name: "Unyo",
  navy: "jp",
  type: "carrier",
  role: "Escort carrier",
  cls: "jp-taiyo",
  war: ["ww2"],
  builder: "Mitsubishi, Nagasaki",
  laid: "1938-12-14",
  launched: "1939-10-31",
  commissioned: "1942-05-31",
  fate: "sunk",
  fateText: "Torpedoed by USS Barb, 17 September 1944",
  text: "Converted from the liner Yawata Maru.",
  carried: "Up to 30 aircraft with spares. She mostly carried aircraft as cargo.",
  log: [
    { d: "1942-07", to: "1942-10", k: "s", t: "Ferries aircraft to Truk, Saipan and Rabaul." },
    { d: "1944-01-19", k: "d", t: "Torpedoed by the submarine Haddock southeast of Guam. After temporary repair at Saipan she reaches Yokosuka on 8 February without most of her bow." },
    { d: "1944-02", to: "1944-06", k: "r", t: "Repaired at Yokosuka." },
    { d: "1944-08-25", k: "b", t: "Sails for Singapore as a convoy escort." },
    { d: "1944-09-17", k: "f", t: "Two torpedoes from the submarine Barb hit her near Hong Kong. She sinks the next morning, about seven hours later. 761 people are rescued." }
  ],
  lost: "1944-09-17",
  losses: [
    { d: "1944-01-19", t: "Torpedoed by USS Haddock", killed: "not found", wounded: "not found" },
    { d: "1944-09-17", t: "Torpedoed by USS Barb", killed: "about 200 to more than 800", wounded: "not found", note: "The number of passengers is not known. 761 people were saved." }
  ],
  doubt: [
    "About 200 dead if some 1,000 people were on board, or more than 800 by accounts that count more passengers."
  ],
  captains: [
    { name: "Keijo Minato", from: "1942-05-31", to: "1943-01-28", photo: { src: "ships/captains/minato.jpg", url: "https://commons.wikimedia.org/wiki/File:Minato_Keij%C5%8D.jpg" } },
    { name: "Ichiro Aitoku", from: "1943-01-28", to: "1943-04-14" },
    { name: "Ikuya Seki", from: "1943-04-14", to: "1944-03-01" },
    { name: "Shiro Hiratsuka", from: "1944-03-01", to: "1944-07-01" },
    { name: "Ikuzo Kimura", from: "1944-07-01", to: "1944-09-17", killed: true }
  ],
  photo: { src: "ships/unyo.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:IJN_CV_Unyo_in_1943_cropped.jpg", alt: "Photograph of the ship Unyo", caption: "Unyo at sea between Truk and Yokosuka. The date is not recorded." },
  sources: [
    { title: "Unyo, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/unyo.htm" },
    { title: "Japanese aircraft carrier Un'yō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Un'y%C5%8D" },
    { title: "Commanding officers of Unyo", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "chuyo",
  name: "Chuyo",
  navy: "jp",
  type: "carrier",
  role: "Escort carrier",
  cls: "jp-taiyo",
  war: ["ww2"],
  builder: "Mitsubishi, Nagasaki",
  laid: "1938-05-09",
  launched: "1939-05-20",
  commissioned: "1942-11-25",
  fate: "sunk",
  fateText: "Torpedoed by USS Sailfish, 4 December 1943",
  text: "Converted from the liner Nitta Maru. She made about 13 voyages to Truk.",
  carried: "Up to 30 aircraft with spares. She mostly carried aircraft as cargo.",
  log: [
    { d: "1942-12", to: "1943-11", k: "s", t: "Ferries aircraft, cargo and passengers from Yokosuka to Truk." },
    { d: "1943-09-24", k: "s", t: "Tows the torpedoed Taiyo to Yokosuka." },
    { d: "1943-12-04", k: "f", t: "In a storm the submarine Sailfish attacks her three times within ten hours. Of some 1,280 people on board 161 are saved, and only one of 21 American prisoners from the submarine Sculpin.", one: true }
  ],
  lost: "1943-12-04",
  losses: [
    { d: "1943-12-04", t: "Torpedoed by USS Sailfish", killed: "about 1,250", wounded: "not found", note: "513 of the crew and 737 passengers, by the usual count. About 160 people were saved." }
  ],
  doubt: [
    "Combined Fleet counts 514 dead of the crew and reports that nearly 3,000 people may have been on board. The Japanese Wikipedia names Yoshiro Kato as captain until 27 September 1943. Combined Fleet names only Tomesaburo Okura."
  ],
  captains: [
    { name: "Shizue Ishii", from: "1942-11-20", to: "1943-02-01" },
    { name: "Yoshiro Kato", from: "1943-02-01", to: "1943-09-27" },
    { name: "Tomesaburo Okura", from: "1943-09-27", to: "1943-12-04", killed: true }
  ],
  photo: { src: "ships/chuyo.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Ch%C5%ABy%C5%8D.jpg", alt: "Photograph of the ship Chuyo", caption: "Chuyo at Truk, May 1943." },
  sources: [
    { title: "Chuyo, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/chuyo.htm" },
    { title: "Japanese aircraft carrier Chūyō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Ch%C5%ABy%C5%8D" },
    { title: "Commanding officers of Chuyo", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "kaiyo",
  name: "Kaiyo",
  navy: "jp",
  type: "carrier",
  role: "Escort carrier",
  cls: "jp-kaiyo",
  war: ["ww2"],
  builder: "Mitsubishi, Nagasaki",
  laid: "1938",
  launched: "1938-12-09",
  commissioned: "1943-11-23",
  fate: "wrecked",
  fateText: "Wrecked in Beppu Bay, July 1945, and scrapped 1946 to 1948",
  text: "Converted from the liner Argentina Maru.",
  carried: "24 aircraft. As a convoy escort, Nakajima B5N torpedo bombers of Air Group 931.",
  log: [
    { d: "1944-01", k: "s", t: "Ferries aircraft to Singapore and Truk." },
    { d: "1944-04-01", k: "b", t: "Escorts convoys between Japan and Singapore.", one: true },
    { d: "1945-03-19", k: "d", t: "Hit in the raid on Kure." },
    { d: "1945-07-24", k: "d", t: "Attacked by British carrier aircraft and hits a mine near Beppu Bay.", one: true },
    { d: "1945-07-28", k: "d", t: "Bombed again. She is given up soon afterward." },
    { d: "1946-09-01", k: "f", t: "Scrapping begins." }
  ],
  lost: "1945-07-28",
  losses: [
    { d: "1945-03-19", t: "American raid on Kure", killed: "3", wounded: "not found", one: true },
    { d: "1945-07-24", to: "1945-07-28", t: "British and American raids, and a mine", killed: "20", wounded: "not found" }
  ],
  doubt: [
    "Her keel was laid down in early 1938. The exact day differs between sources."
  ],
  captains: [
    { name: "Yoshimi Takao", from: "1943-11-23", to: "1944-07-24" },
    { name: "Yuzo Arita", to: "1945-03-15" },
    { name: "Kiyoshi Kofuda", from: "1945-03-15", to: "1945-05-01" },
    { name: "Shuichi Osuga", from: "1945-05-01" }
  ],
  photo: { src: "ships/kaiyo.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Kaiy%C5%8D.jpg", alt: "Photograph of the ship Kaiyo", caption: "Kaiyo leaving Tokuyama, 15 November 1943." },
  sources: [
    { title: "Kaiyo, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Kaiyo.htm" },
    { title: "Japanese aircraft carrier Kaiyō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Kaiy%C5%8D" },
    { title: "Commanding officers of Kaiyo", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "shinyo",
  name: "Shinyo",
  navy: "jp",
  type: "carrier",
  role: "Escort carrier",
  cls: "jp-shinyo",
  war: ["ww2"],
  builder: "AG Weser, Bremen, Germany. Converted at Kure Naval Arsenal",
  launched: "1934-12-14",
  commissioned: "1943-11-15",
  fate: "sunk",
  fateText: "Torpedoed by USS Spadefish, 17 November 1944",
  text: "Converted from the German liner Scharnhorst, which was stranded in Japan when war began in 1939.",
  carried: "27 aircraft and 6 spares. As a convoy escort, Nakajima B5N torpedo bombers of Air Group 931.",
  log: [
    { d: "1942", k: "s", t: "Bought by the Japanese Navy and rebuilt at Kure." },
    { d: "1944-07", k: "b", t: "Begins escorting convoys between Japan and Singapore." },
    { d: "1944-11-17", k: "f", t: "The submarine Spadefish hits her with four torpedoes in the Yellow Sea, and her gasoline explodes. She sinks with nearly all of her crew.", one: true }
  ],
  lost: "1944-11-17",
  losses: [
    { d: "1944-11-17", t: "Torpedoed by USS Spadefish", killed: "about 1,130", wounded: "not found", note: "About 70 of some 1,200 men survived.", one: true }
  ],
  doubt: [
    "Commissioned on 15 November or 15 December 1943, depending on the source. About 1,130 dead and some 60 to 70 survivors are usually given."
  ],
  captains: [
    { name: "Shizue Ishii", from: "1943-12", to: "1944-11-17", killed: true }
  ],
  photo: { src: "ships/shinyo.jpg", credit: "Imperial Japanese Navy", url: "https://commons.wikimedia.org/wiki/File:Aircraft_carrier_Shinyo.JPG", alt: "Photograph of the ship Shinyo", caption: "Shinyo, November 1943." },
  sources: [
    { title: "Japanese aircraft carrier Shin'yō", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Shin'y%C5%8D" },
    { title: "Commanding officers of Shinyo", publisher: "Japanese Wikipedia and Combined Fleet" }
  ]
},
{
  id: "akitsu-maru",
  name: "Akitsu Maru",
  navy: "jp",
  type: "carrier",
  role: "Army carrier",
  cls: "jp-akitsu",
  war: ["ww2"],
  builder: "Harima Shipbuilding, Aioi",
  launched: "1941-09-24",
  commissioned: "1942-01-30",
  fate: "sunk",
  fateText: "Torpedoed by USS Queenfish, 15 November 1944",
  text: "A landing craft carrier of the Imperial Japanese Army with a flight deck. Aircraft could take off from it, and only the slowest could land.",
  carried: "From 1944 Kokusai Ki-76 observation aircraft and Kayaba Ka-1 autogyros against submarines.",
  log: [
    { d: "1942-02", to: "1942-03", k: "b", t: "Lands troops on Java." },
    { d: "1942-11-05", k: "s", t: "Photographed at Rabaul by Allied aircraft." },
    { d: "1944-04", to: "1944-07", k: "r", t: "Refitted for convoy escort with a wider flight deck." },
    { d: "1944-11-15", k: "f", t: "Torpedoes from the submarine Queenfish set off her depth charges west of Kyushu. 2,046 men are lost, most of them soldiers of the 64th Infantry Regiment.", one: true }
  ],
  lost: "1944-11-15",
  losses: [
    { d: "1944-11-15", t: "Torpedoed by USS Queenfish", killed: "2,046 to 2,300", wounded: "not found", note: "Wikipedia gives 2,046. Combined Fleet counts 2,093 soldiers, 140 gunners and 67 crewmen." }
  ],
  doubt: [
    "The day of her completion rests on a single source."
  ],
  photo: { src: "ships/akitsu-maru.jpg", credit: "Imperial Japanese Army", url: "https://commons.wikimedia.org/wiki/File:AkitsuMaru.jpg", alt: "Photograph of the ship Akitsu Maru", caption: "Akitsu Maru, 1944." },
  sources: [
    { title: "Akitsu Maru, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Akitsu_t.htm" },
    { title: "Japanese landing craft carrier Akitsu Maru", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_landing_craft_carrier_Akitsu_Maru" }
  ]
},
{
  id: "nigitsu-maru",
  name: "Nigitsu Maru",
  navy: "jp",
  type: "carrier",
  role: "Army carrier",
  cls: "jp-akitsu",
  war: ["ww2"],
  builder: "Harima Shipbuilding, Aioi",
  launched: "1942",
  commissioned: "1943-03",
  fate: "sunk",
  fateText: "Torpedoed by USS Hake, 12 January 1944",
  text: "Sister of Akitsu Maru, often listed as an army aircraft carrier. Newer research says that she was finished without a flight deck.",
  log: [
    { d: "1943", k: "s", t: "Army transport and landing craft carrier." },
    { d: "1944-01-12", k: "f", t: "Two torpedoes from the submarine Hake sink her in eight minutes. 456 soldiers, 83 gunners and 35 crewmen are killed." }
  ],
  lost: "1944-01-12",
  losses: [
    { d: "1944-01-12", t: "Torpedoed by USS Hake", killed: "574", wounded: "not found", note: "456 soldiers, 83 gunners and 35 crewmen." }
  ],
  doubt: [
    "Included because many lists count her as a carrier. Her building dates are uncertain, and no photograph of her could be found."
  ],
  sources: [
    { title: "Nigitsu Maru, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Nigitsu_t.htm" },
    { title: "Japanese landing craft carrier Nigitsu Maru", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_landing_craft_carrier_Nigitsu_Maru" }
  ]
},
{
  id: "kumano-maru",
  name: "Kumano Maru",
  navy: "jp",
  type: "carrier",
  role: "Army carrier",
  cls: "jp-kumano",
  war: ["ww2"],
  builder: "Hitachi Shipbuilding, Innoshima",
  laid: "1944-08-15",
  launched: "1945-01-28",
  commissioned: "1945-03-31",
  fate: "scrapped",
  fateText: "Scrapped at Kobe, 1947 to 1948",
  text: "An army landing craft carrier with a flight deck. She was finished too late to sail on operations.",
  carried: "Planned: eight Kokusai Ki-76 aircraft with depth charges.",
  log: [
    { d: "1945", k: "s", t: "Lies unused for want of fuel." },
    { d: "1945", to: "1947", k: "s", t: "Brings Japanese soldiers home." },
    { d: "1947-11-04", k: "f", t: "Scrapping begins.", one: true }
  ],
  photo: { src: "ships/kumano-maru.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:Kumano_Maru_war's_end.jpg", alt: "Photograph of the ship Kumano Maru", caption: "Kumano Maru at the end of the war, 1945." },
  sources: [
    { title: "Kumano Maru, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/KumanoM_t.htm" },
    { title: "Japanese landing craft carrier Kumano Maru", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_landing_craft_carrier_Kumano_Maru" }
  ]
},
{
  id: "shimane-maru",
  name: "Shimane Maru",
  navy: "jp",
  type: "carrier",
  role: "Escort carrier",
  cls: "jp-1tl",
  war: ["ww2"],
  builder: "Kawasaki, Kobe",
  laid: "1944-06-08",
  launched: "1944-12-17",
  commissioned: "1945-02-28",
  fate: "sunk",
  fateText: "Sunk by British carrier aircraft at Shido Bay, 24 July 1945",
  text: "A tanker with a flight deck, meant to protect convoys. She was never used on operations.",
  carried: "Planned: 12 aircraft.",
  log: [
    { d: "1945-07-24", k: "f", t: "Aircraft of the British carrier Victorious break her in two at her anchorage in the Inland Sea." }
  ],
  lost: "1945-07-24",
  losses: [
    { d: "1945-07-24", t: "British carrier raid", killed: "6", wounded: "not found", one: true }
  ],
  doubt: [
    "Combined Fleet prints her completion date as 29 February 1944, which is before her keel was laid. A sister, Otakisan Maru, was launched but never finished."
  ],
  photo: { src: "ships/shimane-maru.jpg", credit: "Royal Navy, Fleet Air Arm", url: "https://commons.wikimedia.org/wiki/File:ShimaneMaru-1945.jpg", alt: "Photograph of the ship Shimane Maru", caption: "Shimane Maru, broken in Shido Bay, 28 July 1945." },
  sources: [
    { title: "Shimane Maru, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/Shimane_t.htm" },
    { title: "Special 1TL Type escort carrier", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Special_1TL_Type_escort_carrier" }
  ]
},
{
  id: "yamashio-maru",
  name: "Yamashio Maru",
  navy: "jp",
  type: "carrier",
  role: "Army carrier",
  cls: "jp-2tl",
  war: ["ww2"],
  builder: "Mitsubishi, Yokohama",
  launched: "1944",
  commissioned: "1945-01-27",
  fate: "sunk",
  fateText: "Sunk by American carrier aircraft at Yokohama, 17 February 1945",
  text: "An army tanker with a flight deck, lost three weeks after she was finished.",
  carried: "Planned: eight Kokusai Ki-76 aircraft, kept on deck because she had no hangar.",
  log: [
    { d: "1945-02-17", k: "f", t: "Bombed at Yokohama before she could be used." }
  ],
  lost: "1945-02-17",
  losses: [
    { d: "1945-02-17", t: "Bombed at Yokohama", killed: "not found", wounded: "not found" }
  ],
  doubt: [
    "A sister, Chigusa Maru, was not finished. The building dates could not be confirmed."
  ],
  photo: { src: "ships/yamashio-maru.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:YamashioMaru-1945.jpg", alt: "Photograph of the ship Yamashio Maru", caption: "Yamashio Maru, 1945." },
  sources: [
    { title: "Yamashio Maru, record of movement", publisher: "Combined Fleet", url: "https://www.combinedfleet.com/YamashioM_t.htm" },
    { title: "Special 2TL Type escort carrier", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Special_2TL_Type_escort_carrier" }
  ]
},
{
  id: "ibuki",
  name: "Ibuki",
  navy: "jp",
  type: "carrier",
  role: "Light carrier",
  cls: "jp-ibuki",
  war: ["ww2"],
  builder: "Kure Naval Arsenal",
  laid: "1942-04-24",
  launched: "1943-05-21",
  fate: "unfinished",
  fateText: "Never finished. Scrapped at Sasebo, 1946 to 1947",
  text: "A heavy cruiser redesigned as a light carrier in 1943.",
  carried: "Planned: 27 aircraft.",
  log: [
    { d: "1943-08-25", k: "s", t: "The navy decides to finish her as a carrier." },
    { d: "1945-03-16", k: "s", t: "Work stops when she is about 80 percent complete." },
    { d: "1946-11-22", k: "f", t: "Scrapping begins." }
  ],
  photo: { src: "ships/ibuki.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Ibuki_at_Sasebo,_1945.jpg", alt: "Photograph of the ship Ibuki", caption: "The unfinished Ibuki at Sasebo, 22 September 1945." },
  sources: [
    { title: "Japanese cruiser Ibuki (1943)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Japanese_cruiser_Ibuki_(1943)" }
  ]
},
{
  id: "kasagi",
  name: "Kasagi",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-unryu",
  war: ["ww2"],
  builder: "Mitsubishi, Nagasaki",
  laid: "1943-04-14",
  launched: "1944-10-19",
  fate: "unfinished",
  fateText: "Never finished. Scrapped at Sasebo, 1946 to 1947",
  text: "Third ship of the Unryu type to be launched but not finished. Work stopped on 1 April 1945, when she was 84 percent complete.",
  log: [
    
  ],
  doubt: [
    "Dates from Wikipedia's page on the class only."
  ],
  photo: { src: "ships/kasagi.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Kasagi_cropped.jpg", alt: "Photograph of the ship Kasagi", caption: "The unfinished Kasagi at Sasebo, November 1945." },
  sources: [
    { title: "Unryū-class aircraft carrier", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Unry%C5%AB-class_aircraft_carrier" }
  ]
},
{
  id: "aso",
  name: "Aso",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-unryu",
  war: ["ww2"],
  builder: "Kure Naval Arsenal",
  laid: "1943-06-08",
  launched: "1944-11-01",
  fate: "unfinished",
  fateText: "Never finished. Scrapped from December 1946",
  text: "Work stopped on 9 November 1944, when she was 60 percent complete. She was sunk in July 1945 and later raised.",
  log: [
    
  ],
  doubt: [
    "Dates from Wikipedia's page on the class only."
  ],
  photo: { src: "ships/aso.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Aso.jpg", alt: "Photograph of the ship Aso", caption: "The unfinished Aso at Kure, 20 December 1946." },
  sources: [
    { title: "Unryū-class aircraft carrier", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Unry%C5%AB-class_aircraft_carrier" }
  ]
},
{
  id: "ikoma",
  name: "Ikoma",
  navy: "jp",
  type: "carrier",
  role: "Fleet carrier",
  cls: "jp-unryu",
  war: ["ww2"],
  builder: "Kawasaki, Kobe",
  laid: "1943-07-05",
  launched: "1944-11-17",
  fate: "unfinished",
  fateText: "Never finished. Scrapped 1946 to 1947",
  text: "Work stopped on 9 November 1944, when she was 60 percent complete.",
  log: [
    
  ],
  doubt: [
    "Dates from Wikipedia's page on the class only."
  ],
  photo: { src: "ships/ikoma.jpg", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Ikoma.jpg", alt: "Photograph of the ship Ikoma", caption: "The unfinished Ikoma near Shodo Island, 23 May 1946." },
  sources: [
    { title: "Unryū-class aircraft carrier", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Unry%C5%AB-class_aircraft_carrier" }
  ]
}
]);
