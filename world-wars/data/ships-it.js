/* The surface warships of Italy in both world wars: battleships, battlecruisers, cruisers, aircraft carriers, raiders and the smaller warships.
   The fields are explained in README.md, under "Add a warship". */
WWH.shipClasses({
  "it-dante": { name: "Dante Alighieri", navy: "it", text: "Italy's first dreadnought and the first battleship designed with triple turrets. A single ship: 19,552 metric tons normal load, 21,800 metric tons full load, 22.8 knots." },
  "it-cavour": { name: "Conte di Cavour class", navy: "it", text: "Three ships with thirteen 30.5 cm guns in five turrets: about 23,000 metric tons normal load, 21.5 to 22 knots. Conte di Cavour and Giulio Cesare were rebuilt almost completely between 1933 and 1937, with ten 32 cm guns and a speed of about 27 to 28 knots." },
  "it-doria": { name: "Andrea Doria class", navy: "it", text: "Two ships, slightly improved from the Conte di Cavour class. Both were rebuilt between 1937 and 1940, with ten 32 cm guns and much higher speed." },
  "it-littorio": { name: "Littorio class", navy: "it", text: "Italy's only fast battleships of the Second World War, with nine 38.1 cm guns. Four were laid down and three finished: about 41,000 metric tons standard, 45,000 metric tons full load, 30 knots." },
  "it-regina-elena": { name: "Regina Elena class", navy: "it", text: "Four fast, lightly armed battleships from before the dreadnoughts, with only two 30.5 cm guns: about 12,700 to 13,000 metric tons normal load, 21 to 22 knots." },
  "it-regina-margherita": { name: "Regina Margherita class", navy: "it", text: "Two battleships from before the dreadnoughts, both lost in the First World War without meeting an enemy fleet: 13,215 metric tons normal load, about 20 knots." },
  "it-garibaldi-1899": { name: "Giuseppe Garibaldi class (1899)", navy: "it", text: "A very successful Italian export design; ships of this type also served Argentina, Spain and Japan. Italy kept three: 7,234 metric tons normal load, 19 to 20 knots." },
  "it-pisa": { name: "Pisa class", navy: "it", text: "Two ships with four 25.4 cm and eight 19 cm guns: 9,832 metric tons normal load, 23 knots." },
  "it-san-giorgio": { name: "San Giorgio class", navy: "it", text: "Two ships developed from the Pisa class. San Marco was the first large Italian warship with turbines: 10,167 to 10,969 metric tons normal load, about 23 knots." },
  "it-quarto": { name: "Quarto", navy: "it", text: "A single scout cruiser, and one of the first Italian warships driven by turbines: 3,271 metric tons normal load, 28 knots." },
  "it-aquila": { name: "Aquila", navy: "it", text: "A single ship, rebuilt from the ocean liner Roma: 23,130 metric tons standard, 28,350 metric tons full load, 30 knots planned, 51 aircraft planned." },
  "it-sparviero": { name: "Sparviero", navy: "it", text: "A planned escort carrier on the hull of the liner Augustus: about 23,000 metric tons standard, 18 knots." },
  "it-miraglia": { name: "Giuseppe Miraglia", navy: "it", text: "A seaplane carrier begun as a railway ferry. She carried floatplanes, had no flight deck and served as the seaplane base and workshop of the fleet." },
  "it-trento": { name: "Trento class", navy: "it", text: "Two fast, lightly protected cruisers: about 10,340 metric tons standard, 13,330 metric tons full load, 34 to 36 knots." },
  "it-zara": { name: "Zara class", navy: "it", text: "Four heavily armored cruisers, well over the treaty limit of 10,000 tons: 11,300 to 11,700 metric tons standard, 14,000 to 14,300 metric tons full load, 32 knots. Three were lost in one night off Cape Matapan." },
  "it-bolzano": { name: "Bolzano", navy: "it", text: "A single ship, an improved Trento: 10,890 metric tons standard, 13,665 metric tons full load, 36 knots." },
  "it-giussano": { name: "Di Giussano class", navy: "it", text: "Four very fast ships with almost no armor, meant to catch French destroyers: about 5,100 to 5,200 metric tons standard, 36.5 knots; one reached 42 knots on trials. All four were lost." },
  "it-cadorna": { name: "Cadorna class", navy: "it", text: "Two ships, a slightly more stable version of the Di Giussano class: about 5,230 to 5,320 metric tons standard, 7,000 metric tons full load, 36.5 knots." },
  "it-montecuccoli": { name: "Montecuccoli class", navy: "it", text: "Two larger and better protected ships: 7,405 metric tons standard, 8,850 metric tons full load, 37 knots." },
  "it-aosta": { name: "Duca d'Aosta class", navy: "it", text: "Two ships, enlarged from the Montecuccoli class: 8,317 to 8,610 metric tons standard, 10,400 to 10,700 metric tons full load, 36.5 knots. Both were given up after the war." },
  "it-abruzzi": { name: "Duca degli Abruzzi class", navy: "it", text: "The best Italian light cruisers, with ten 15.2 cm guns and thicker armor: 9,050 to 9,440 metric tons standard, 11,100 to 11,600 metric tons full load, 34 knots. Both served into the 1960s and later." },
  "it-romani": { name: "Capitani Romani class", navy: "it", text: "Very fast unarmored flotilla leaders named after commanders of ancient Rome. Twelve were ordered; three served before the armistice: 3,686 to 3,987 metric tons standard, about 40 knots." },
  "it-bari": { name: "Bari (ex Pillau)", navy: "it", text: "A German cruiser of the First World War, given to Italy in 1920." },
  "it-taranto": { name: "Taranto (ex Strassburg)", navy: "it", text: "A German cruiser of the First World War, given to Italy in 1920." }
});
WWH.ships([
{
  id: "it-dante-alighieri",
  name: "Dante Alighieri",
  navy: "it",
  type: "battleship",
  cls: "it-dante",
  war: ["ww1"],
  builder: "Castellammare di Stabia navy yard",
  laid: "1909-06-06",
  launched: "1910-08-20",
  commissioned: "1913-01-15",
  fate: "scrapped",
  fateText: "Struck from the list in 1928 and scrapped",
  text: "Italy's first dreadnought spent the First World War guarding the mouth of the Adriatic. The Austro-Hungarian fleet stayed in port, and she never fired at an enemy ship.",
  carried: "Twelve 30.5 cm guns, twenty 12 cm guns, thirteen 7.6 cm guns, three 45 cm torpedo tubes; an aircraft platform on a turret from 1923.",
  log: [
    { d: "1913", k: "s", t: "Tested a Curtiss flying boat in 1913 and 1914." },
    { d: "1915-05", k: "s", t: "Flagship at Taranto when Italy entered the war.", one: true },
    { d: "1918-10-02", k: "b", t: "Under Admiral Paolo Thaon di Revel, covered the Allied bombardment of Durazzo in case the Austro-Hungarian fleet came out. It did not." },
    { d: "1922", k: "s", t: "Received delegates to the Genoa Conference with King Victor Emmanuel III aboard." },
    { d: "1923", k: "r", t: "Refitted with a tripod mast and an aircraft platform on one turret." },
    { d: "1928-07-01", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  captains: [
    { name: "Guido Biscaretti", from: "1915" }
  ],
  doubt: ["Navypedia gives November 1928 for the day she was struck from the list; Wikipedia gives 1 July 1928.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-dante-alighieri.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Italian_battleship_Dante_Alighieri.jpg", alt: "Photograph of the ship Dante Alighieri", caption: "Dante Alighieri in March 1914." },
  sources: [
    { title: "Italian battleship Dante Alighieri", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Dante_Alighieri" },
    { title: "Dante Alighieri, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_dante_alighieri.htm" },
    { title: "Dante Alighieri (nave da battaglia)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Dante_Alighieri_(nave_da_battaglia)" }
  ]
},
{
  id: "it-conte-di-cavour",
  name: "Conte di Cavour",
  navy: "it",
  type: "battleship",
  cls: "it-cavour",
  war: ["ww1", "ww2"],
  builder: "La Spezia navy yard",
  laid: "1910-08-10",
  launched: "1911-08-10",
  commissioned: "1915-04-01",
  fate: "sunk",
  fateText: "Sunk by one torpedo at Taranto on 12 November 1940; raised, never repaired; bombed at Trieste in February 1945 and scrapped from 1946",
  text: "A dreadnought rebuilt for a second war. One British aerial torpedo put her on the bottom at Taranto, and Italy never got her back into service.",
  carried: "As built: thirteen 30.5 cm guns, eighteen 12 cm guns, thirteen 7.6 cm guns, three 45 cm torpedo tubes. From 1937: ten 32 cm guns, twelve 12 cm guns, eight 10 cm guns and light anti-aircraft guns.",
  log: [
    { d: "1915-05", k: "s", t: "Flagship in the southern Adriatic in the First World War; no action with an enemy fleet." },
    { d: "1919", k: "s", t: "Cruise to the United States and Canada." },
    { d: "1923-08", k: "s", t: "Supported the Italian occupation of Corfu." },
    { d: "1933-10", to: "1937-06", k: "r", t: "Rebuilt at Trieste with new guns, engines and bow." },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria (Punta Stilo) against the British Mediterranean Fleet." },
    { d: "1940-11-11", to: "1940-11-12", k: "d", t: "Attack on Taranto. A Swordfish from HMS Illustrious put one torpedo under her forward turrets. The order to beach her came too late, and she settled with her deck under water." },
    { d: "1941-06-09", k: "r", t: "Refloated.", one: true },
    { d: "1941-12-22", k: "r", t: "Reached Trieste for permanent repairs, which were stopped in June 1943.", one: true },
    { d: "1943-09-10", k: "f", t: "Seized by the Germans at Trieste, still unfinished." },
    { d: "1945-02", k: "d", t: "Hit in an air raid on Trieste; she capsized on 23 February." },
    { d: "1946", k: "f", t: "Raised and scrapped.", one: true }
  ],
  losses: [
    { d: "1940-11-11", to: "1940-11-12", t: "Torpedoed at Taranto", killed: "17, or 27 by another account", wounded: "over 100", note: "Italian Wikipedia says 17 dead. English Wikipedia's page on the attack says 27 dead and more than 100 wounded." },
    { d: "1945-02", t: "Bombed and capsized at Trieste, in German hands", killed: "not found", wounded: "not found", note: "Only a small number of men is likely to have been aboard." }
  ],
  captains: [
    { name: "Ernesto Ciurlo", from: "1940", to: "1940-11" }
  ],
  doubt: ["The date of the last air raid is given as 15, 17 and 20 February 1945 in the three sources.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-conte-di-cavour.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:RNConte_di_Cavour-Original.jpg", alt: "Photograph of the ship Conte di Cavour", caption: "Conte di Cavour as built, about 1914." },
  sources: [
    { title: "Italian battleship Conte di Cavour", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Conte_di_Cavour" },
    { title: "Conte di Cavour, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_giulio_cesare.htm" },
    { title: "Conte di Cavour (nave da battaglia)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Conte_di_Cavour_(nave_da_battaglia)" }
  ]
},
{
  id: "it-giulio-cesare",
  name: "Giulio Cesare",
  navy: "it",
  type: "battleship",
  cls: "it-cavour",
  war: ["ww1", "ww2"],
  builder: "Ansaldo, Genoa",
  laid: "1910-06-24",
  launched: "1911-10-15",
  commissioned: "1914-06-07",
  fate: "seized",
  fateText: "Given to the Soviet Union in February 1949 and renamed Novorossiysk; sunk by an explosion at Sevastopol on 29 October 1955",
  text: "She took one of the longest-range gunnery hits ever made between ships, from HMS Warspite off Calabria. After the war she went to the Soviet Navy, where an explosion at Sevastopol in 1955 killed more than 600 men.",
  carried: "As built: thirteen 30.5 cm guns, eighteen 12 cm guns, thirteen 7.6 cm guns, three 45 cm torpedo tubes. From 1937: ten 32 cm guns, twelve 12 cm guns, eight 10 cm guns and light anti-aircraft guns.",
  log: [
    { d: "1915-05", k: "s", t: "Based at Taranto in the First World War; no action with an enemy fleet.", one: true },
    { d: "1923-08", k: "s", t: "Supported the Italian occupation of Corfu." },
    { d: "1933-10", to: "1937-10", k: "r", t: "Rebuilt at Genoa with new guns, engines and bow." },
    { d: "1940-07-09", k: "d", t: "Battle of Calabria. A 38.1 cm shell from HMS Warspite, fired from about 24 km away, burst in her rear funnel. Smoke drove men from four boilers and her speed fell to 18 knots." },
    { d: "1940-08-31", k: "r", t: "Back with the fleet after repairs at La Spezia.", one: true },
    { d: "1940-11-11", to: "1940-11-12", k: "s", t: "At Taranto during the British attack; not hit." },
    { d: "1940-11-27", k: "b", t: "Battle of Cape Spartivento (Teulada); did not come within range.", one: true },
    { d: "1941-01-08", to: "1941-01-09", k: "d", t: "Damaged by near misses in an air raid on Naples; repaired at Genoa by early February." },
    { d: "1941-12-17", k: "b", t: "First Battle of Sirte, covering a convoy to Libya." },
    { d: "1942", k: "s", t: "Training ship because of the shortage of fuel." },
    { d: "1943-09-12", k: "s", t: "Reached Malta after the armistice; her officers had put down a mutiny on the way." },
    { d: "1949-02-04", k: "f", t: "Transferred to the Soviet Union and renamed Novorossiysk." },
    { d: "1955-10-29", k: "d", t: "As the Soviet Novorossiysk, sunk at Sevastopol by an explosion under her hull, most likely an old German mine." }
  ],
  losses: [
    { d: "1940-07-09", t: "Shell hit at the Battle of Calabria", killed: "66", wounded: "49", note: "Other accounts give a total of 115 without dividing it.", one: true },
    { d: "1955-10-29", t: "Explosion as the Soviet Novorossiysk", killed: "609 to 617", wounded: "48 by one account", note: "Includes rescue parties sent from other ships." }
  ],
  captains: [
    { name: "Pio Lobetti Bodoni", from: "1915" },
    { name: "Angelo Varoli Piazza", from: "1940" }
  ],
  doubt: ["The cause of the 1955 explosion has never been settled; sabotage has also been claimed. The dead are given as 609 or 617.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-giulio-cesare.jpg", credit: "Italian Navy", url: "https://commons.wikimedia.org/wiki/File:Battleship_Giulio_Cesare.jpg", alt: "Photograph of the ship Giulio Cesare", caption: "Giulio Cesare after her reconstruction, about 1938." },
  sources: [
    { title: "Italian battleship Giulio Cesare", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Giulio_Cesare" },
    { title: "Giulio Cesare, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_giulio_cesare.htm" },
    { title: "Giulio Cesare (nave da battaglia)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Giulio_Cesare_(nave_da_battaglia)" }
  ]
},
{
  id: "it-leonardo-da-vinci",
  name: "Leonardo da Vinci",
  navy: "it",
  type: "battleship",
  cls: "it-cavour",
  war: ["ww1"],
  builder: "Odero, Sestri Ponente",
  laid: "1910-07-18",
  launched: "1911-10-14",
  commissioned: "1914-05-17",
  fate: "sunk",
  fateText: "Blown up and capsized at Taranto on the night of 2 August 1916; raised in 1919 and sold for scrap in 1923",
  text: "She never fought. Her magazines blew up in harbor while ammunition was being loaded, and it took three years to raise the hull, upside down.",
  carried: "Thirteen 30.5 cm guns, eighteen 12 cm guns, fourteen 7.6 cm guns, three 45 cm torpedo tubes.",
  log: [
    { d: "1915-05", k: "s", t: "With the battle fleet at Taranto when Italy entered the war.", one: true },
    { d: "1916-08-02", to: "1916-08-03", k: "d", t: "Magazine explosion at Taranto. She capsized in 11 meters of water." },
    { d: "1919-09-17", k: "r", t: "Refloated upside down." },
    { d: "1921-01-24", k: "r", t: "Turned upright.", one: true },
    { d: "1923-03", k: "f", t: "Sold for scrap." }
  ],
  losses: [
    { d: "1916-08-02", to: "1916-08-03", t: "Magazine explosion at Taranto", killed: "248 or 249", wounded: "not found", note: "21 officers and 227 or 228 men, among them Captain Galeazzo Sommi Picenardi, who died of burns." }
  ],
  captains: [
    { name: "Galeazzo Sommi Picenardi", to: "1916-08", killed: true }
  ],
  doubt: ["Italy blamed Austro-Hungarian saboteurs. Unstable propellant may be the real cause.", "The date of sale is given as 22 or 26 March 1923 within the same Wikipedia article.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-leonardo-da-vinci.jpg", credit: "Italian postcard", url: "https://commons.wikimedia.org/wiki/File:Leonardodavinci.jpg", alt: "Photograph of the ship Leonardo da Vinci", caption: "Leonardo da Vinci passing the canal at Taranto." },
  sources: [
    { title: "Italian battleship Leonardo da Vinci", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Leonardo_da_Vinci" },
    { title: "Leonardo da Vinci, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_giulio_cesare.htm" },
    { title: "Leonardo da Vinci (nave da battaglia)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Leonardo_da_Vinci_(nave_da_battaglia)" }
  ]
},
{
  id: "it-andrea-doria",
  name: "Andrea Doria",
  navy: "it",
  type: "battleship",
  cls: "it-doria",
  war: ["ww1", "ww2"],
  builder: "La Spezia navy yard",
  laid: "1912-03-24",
  launched: "1913-03-30",
  commissioned: "1916-03-13",
  fate: "scrapped",
  fateText: "Struck from the list on 1 November 1956 and scrapped at La Spezia",
  text: "She served for forty years, covered the great convoys to Libya in the winter of 1941 to 1942, and came through both wars without serious damage.",
  carried: "As built: thirteen 30.5 cm guns, sixteen 15.2 cm guns, thirteen 7.6 cm guns, three 45 cm torpedo tubes. From 1940: ten 32 cm guns, twelve 13.5 cm guns, ten 9 cm guns and light anti-aircraft guns.",
  log: [
    { d: "1916", k: "s", t: "With the battle fleet at Taranto; no action with an enemy fleet." },
    { d: "1920-12-24", to: "1920-12-26", k: "b", t: "Sent against the poet Gabriele D'Annunzio, who had seized Fiume. She fired on a destroyer that had joined him and on his headquarters.", one: true },
    { d: "1923", k: "s", t: "Took part in the Corfu incident with Greece." },
    { d: "1937-04", to: "1940-10", k: "r", t: "Rebuilt at Trieste with new guns, engines and bow." },
    { d: "1940-11-11", to: "1940-11-12", k: "s", t: "At Taranto during the British attack; not hit." },
    { d: "1941-12-17", k: "b", t: "First Battle of Sirte, covering a convoy to Libya." },
    { d: "1942-01-03", k: "s", t: "Covered another large convoy to Libya, then lay idle for want of fuel.", one: true },
    { d: "1943-09-09", k: "s", t: "Sailed to Malta under the armistice." },
    { d: "1944-06-08", k: "s", t: "Allowed to return to Italy.", one: true },
    { d: "1949-12", to: "1953-05", k: "s", t: "Flagship of the postwar fleet for most of this time." },
    { d: "1956-11-01", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  captains: [
    { name: "Giulio Valli", from: "1926-08-01", to: "1926-12-08" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-andrea-doria.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:Italian_battleship_Andrea_Doria_surrendering_at_Malta_on_9_September_1943.jpg", alt: "Photograph of the ship Andrea Doria", caption: "Andrea Doria arriving at Malta under the armistice, September 1943." },
  sources: [
    { title: "Italian battleship Andrea Doria", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Andrea_Doria" },
    { title: "Andrea Doria, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_duilio.htm" },
    { title: "Andrea Doria (nave da battaglia 1913)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Andrea_Doria_(nave_da_battaglia_1913)" }
  ]
},
{
  id: "it-duilio",
  name: "Caio Duilio",
  navy: "it",
  type: "battleship",
  cls: "it-doria",
  war: ["ww1", "ww2"],
  builder: "Castellammare di Stabia navy yard",
  laid: "1912-02-24",
  launched: "1913-04-24",
  commissioned: "1915-05-10",
  fate: "scrapped",
  fateText: "Struck from the list on 15 September 1956 and scrapped",
  text: "Torpedoed at Taranto and saved by running her aground, she was back in service in six months and covered convoys to Libya.",
  carried: "As built: thirteen 30.5 cm guns, sixteen 15.2 cm guns, thirteen 7.6 cm guns, three 45 cm torpedo tubes. From 1940: ten 32 cm guns, twelve 13.5 cm guns, ten 9 cm guns and light anti-aircraft guns.",
  log: [
    { d: "1916", k: "s", t: "With the battle fleet at Taranto; no action with an enemy fleet." },
    { d: "1919-06", to: "1919-07", k: "s", t: "In the Black Sea supporting the White Russians in their civil war." },
    { d: "1923", k: "s", t: "Took part in the Corfu incident with Greece." },
    { d: "1925-04-08", k: "d", t: "A magazine explosion wrecked the ammunition hoist of one turret. Repairs lasted until April 1928." },
    { d: "1937-03", to: "1940-07-15", k: "r", t: "Rebuilt at Genoa with new guns, engines and bow." },
    { d: "1940-11-11", to: "1940-11-12", k: "d", t: "Attack on Taranto. One torpedo tore a hole of about 11 by 7 meters and flooded her forward magazines. She was run aground to save her." },
    { d: "1941-01", to: "1941-05", k: "r", t: "Refloated and repaired at Genoa." },
    { d: "1941-12-17", k: "b", t: "Covered a convoy to Libya during the First Battle of Sirte.", one: true },
    { d: "1942-01", k: "s", t: "Covered two more convoys to Libya, then lay idle for want of fuel." },
    { d: "1943-09-09", k: "s", t: "Sailed to Malta under the armistice." },
    { d: "1947-05-01", to: "1949-11-10", k: "s", t: "Flagship of the postwar fleet." },
    { d: "1956-09-15", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  losses: [
    { d: "1925-04-08", t: "Magazine explosion", killed: "not found", wounded: "not found" },
    { d: "1940-11-11", to: "1940-11-12", t: "Torpedoed at Taranto", killed: "3", wounded: "not found", one: true }
  ],
  doubt: ["Wikipedia gives both 10 May 1915 and 10 May 1916 for her completion. The earlier year is used here."],
  photo: { src: "ships/it-duilio.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:Italian_battleship_Caio_Duilio_surrendering_at_Malta_on_9_September_1943.jpg", alt: "Photograph of the ship Caio Duilio", caption: "Caio Duilio arriving at Malta under the armistice, September 1943." },
  sources: [
    { title: "Italian battleship Duilio", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Duilio" },
    { title: "Caio Duilio, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_duilio.htm" },
    { title: "Duilio (nave da battaglia 1913)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Duilio_(nave_da_battaglia_1913)" }
  ]
},
{
  id: "it-regina-elena",
  name: "Regina Elena",
  navy: "it",
  type: "old-battleship",
  cls: "it-regina-elena",
  war: ["ww1"],
  builder: "La Spezia navy yard",
  laid: "1901-03-27",
  launched: "1904-06-19",
  commissioned: "1907-09-11",
  fate: "scrapped",
  fateText: "Struck from the list on 16 February 1923 and scrapped",
  text: "She fought in the war against Turkey in 1911 and 1912. In the First World War the submarine danger kept her in port.",
  carried: "Two 30.5 cm guns, twelve 20.3 cm guns, sixteen 7.6 cm guns, two 45 cm torpedo tubes.",
  log: [
    { d: "1911-10-18", k: "b", t: "Escorted the troops that took Benghazi from the Turks and gave them fire support.", one: true },
    { d: "1912-05-04", k: "b", t: "Covered the landing on Rhodes.", one: true },
    { d: "1915-05", k: "s", t: "At Taranto when Italy entered the war.", one: true },
    { d: "1916-02", k: "s", t: "Sortied with Roma after a false report that the Austro-Hungarian fleet was out.", one: true },
    { d: "1917-05-14", to: "1917-05-15", k: "s", t: "Raised steam during the Battle of the Strait of Otranto, but was not allowed to sail because of submarines.", one: true },
    { d: "1923-02-16", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  photo: { src: "ships/it-regina-elena.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Italian_battleship_Regina_Elena_17_May_1907.jpg", alt: "Photograph of the ship Regina Elena", caption: "Regina Elena in May 1907, a few months before she entered service." },
  sources: [
    { title: "Italian battleship Regina Elena", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Regina_Elena" },
    { title: "Regina Elena, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_regina_elena.htm" }
  ]
},
{
  id: "it-vittorio-emanuele",
  name: "Vittorio Emanuele",
  navy: "it",
  type: "old-battleship",
  cls: "it-regina-elena",
  war: ["ww1"],
  builder: "Castellammare di Stabia navy yard",
  laid: "1901-09-18",
  launched: "1904-10-12",
  commissioned: "1908-08-01",
  fate: "scrapped",
  fateText: "Struck from the list on 1 April 1923 and scrapped",
  text: "Flagship of the Italian squadron against Turkey in 1911 and 1912. In the First World War she moved between Taranto, Brindisi and Valona and saw no combat.",
  carried: "Two 30.5 cm guns, twelve 20.3 cm guns, sixteen 7.6 cm guns, two 45 cm torpedo tubes.",
  log: [
    { d: "1911-09-30", k: "b", t: "Searched the Aegean for the Turkish training squadron, without finding it.", one: true },
    { d: "1911-10-18", k: "b", t: "Escorted the troops that took Benghazi.", one: true },
    { d: "1912-05-04", k: "b", t: "Covered the landing on Rhodes.", one: true },
    { d: "1915-05", k: "s", t: "With the battle fleet in southern Italy when the country entered the war.", one: true },
    { d: "1917-05-14", to: "1917-05-15", k: "s", t: "Raised steam during the Battle of the Strait of Otranto, but was not allowed to sail because of submarines.", one: true },
    { d: "1922", k: "s", t: "At Constantinople in the summer of 1922.", one: true },
    { d: "1923-04-01", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  photo: { src: "ships/it-vittorio-emanuele.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Italian_battleship_Vittorio_Emanuele_during_World_War_I.jpg", alt: "Photograph of the ship Vittorio Emanuele", caption: "Vittorio Emanuele during the First World War." },
  sources: [
    { title: "Italian battleship Vittorio Emanuele", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Vittorio_Emanuele" },
    { title: "Vittorio Emanuele, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_regina_elena.htm" }
  ]
},
{
  id: "it-roma-1907",
  name: "Roma (1907)",
  navy: "it",
  type: "old-battleship",
  cls: "it-regina-elena",
  war: ["ww1"],
  builder: "La Spezia navy yard",
  laid: "1903-09-20",
  launched: "1907-04-21",
  commissioned: "1908-12-17",
  fate: "scrapped",
  fateText: "Struck from the list on 3 September 1926; a hulk for some years, then scrapped",
  text: "She fought in the war against Turkey, stayed in port for most of the First World War, and took part in the occupation of Constantinople in 1918.",
  carried: "Two 30.5 cm guns, twelve 20.3 cm guns, twenty-four 7.6 cm guns, two 4.7 cm guns, two 45 cm torpedo tubes.",
  log: [
    { d: "1911-10-18", k: "b", t: "Escorted the troops that took Benghazi." },
    { d: "1915-05", k: "s", t: "With the battle fleet in southern Italy when the country entered the war." },
    { d: "1916-02", k: "s", t: "Sortied with Regina Elena after a false report that the Austro-Hungarian fleet was out.", one: true },
    { d: "1917-05-14", to: "1917-05-15", k: "s", t: "Raised steam during the Battle of the Strait of Otranto, but was not allowed to sail because of submarines." },
    { d: "1918-11", k: "s", t: "Took part in the Allied occupation of Constantinople." },
    { d: "1926-09-03", k: "f", t: "Struck from the navy list." }
  ],
  doubt: ["The keel date is given as 20 August or 20 September 1903. Navypedia adds that she was a training hulk until 1932."],
  photo: { src: "ships/it-roma-1907.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Italian_battleship_Roma_(1907).jpg", alt: "Photograph of the ship Roma (1907)", caption: "Roma at anchor." },
  sources: [
    { title: "Italian battleship Roma (1907)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Roma_(1907)" },
    { title: "Roma, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_regina_elena.htm" },
    { title: "Roma (nave da battaglia 1907)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Roma_(nave_da_battaglia_1907)" }
  ]
},
{
  id: "it-napoli",
  name: "Napoli",
  navy: "it",
  type: "old-battleship",
  cls: "it-regina-elena",
  war: ["ww1"],
  builder: "Castellammare di Stabia navy yard",
  laid: "1903-10-21",
  launched: "1905-09-10",
  commissioned: "1908-09-01",
  fate: "scrapped",
  fateText: "Struck from the list on 3 September 1926 and scrapped",
  text: "She supported the landing at Derna in the war against Turkey. In the First World War she moved between Taranto, Brindisi and Valona and saw no combat.",
  carried: "Two 30.5 cm guns, twelve 20.3 cm guns, twenty-four 7.6 cm guns, two 4.7 cm guns, two 45 cm torpedo tubes.",
  log: [
    { d: "1911-10-15", k: "b", t: "With the force that brought troops to Derna in Libya.", one: true },
    { d: "1915-05", k: "s", t: "With the battle fleet in southern Italy when the country entered the war.", one: true },
    { d: "1917-05-14", to: "1917-05-15", k: "s", t: "Raised steam during the Battle of the Strait of Otranto, but was not allowed to sail because of submarines.", one: true },
    { d: "1926-09-03", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  photo: { src: "ships/it-napoli.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Italian_battleship_Napoli.jpg", alt: "Photograph of the ship Napoli", caption: "Napoli." },
  sources: [
    { title: "Italian battleship Napoli", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Napoli" },
    { title: "Napoli, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_regina_elena.htm" },
    { title: "Napoli (nave da battaglia)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Napoli_(nave_da_battaglia)" }
  ]
},
{
  id: "it-regina-margherita",
  name: "Regina Margherita",
  navy: "it",
  type: "old-battleship",
  cls: "it-regina-margherita",
  war: ["ww1"],
  builder: "La Spezia navy yard",
  laid: "1898-11-20",
  launched: "1901-05-30",
  commissioned: "1904-04-14",
  fate: "sunk",
  fateText: "Sunk by two mines off Valona, Albania, on the night of 11 December 1916",
  text: "She left Valona at night in heavy seas and ran onto mines laid by a German submarine. General Oreste Bandini, commander of the Italian troops in Albania, was among the 675 dead.",
  carried: "Four 30.5 cm guns, four 20.3 cm guns, twelve 15.2 cm guns, twenty to twenty-four 7.6 cm guns, four 45 cm torpedo tubes.",
  log: [
    { d: "1911-10-05", k: "b", t: "Joined the squadron fighting Turkey.", one: true },
    { d: "1912-05-18", k: "b", t: "Bombarded Marmaris on the coast of Turkey.", one: true },
    { d: "1915", k: "s", t: "No longer a front-line ship; used for training and to protect Valona." },
    { d: "1916-12-11", to: "1916-12-12", k: "d", t: "Struck two mines laid by the German submarine UC 14 off Valona and sank. The loss was kept secret until January 1917." }
  ],
  losses: [
    { d: "1912", t: "Accident with the anchor chain off Scarpanto", killed: "1", wounded: "5", note: "The dead man was the executive officer, Captain Proli.", one: true },
    { d: "1916-12-11", to: "1916-12-12", t: "Struck two mines", killed: "675", wounded: "not found", note: "Includes Captain Giovanbattista Bozzo Gravina and Lieutenant General Oreste Bandini. 270 men survived." }
  ],
  captains: [
    { name: "Giovanbattista Bozzo Gravina", from: "1916", to: "1916-12-11", killed: true }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-regina-margherita.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Italian_battleship_Regina_Margherita_ca._1908.jpg", alt: "Photograph of the ship Regina Margherita", caption: "Regina Margherita, about 1908." },
  sources: [
    { title: "Italian battleship Regina Margherita", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Regina_Margherita" },
    { title: "Regina Margherita, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_regina_margherita.htm" },
    { title: "Regina Margherita (nave da battaglia)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Regina_Margherita_(nave_da_battaglia)" }
  ]
},
{
  id: "it-benedetto-brin",
  name: "Benedetto Brin",
  navy: "it",
  type: "old-battleship",
  cls: "it-regina-margherita",
  war: ["ww1"],
  builder: "Castellammare di Stabia navy yard",
  laid: "1899-01-30",
  launched: "1901-11-07",
  commissioned: "1905-09-01",
  fate: "sunk",
  fateText: "Destroyed by an explosion at Brindisi on 27 September 1915",
  text: "She blew up in harbor four months after Italy entered the war. Rear Admiral Ernesto Rubin de Cervin and her captain died with 452 others.",
  carried: "Four 30.5 cm guns, four 20.3 cm guns, twelve 15.2 cm guns, twenty to twenty-four 7.6 cm guns, four 45 cm torpedo tubes.",
  log: [
    { d: "1911-10-03", to: "1911-10-04", k: "b", t: "Bombarded the forts of Tripoli.", one: true },
    { d: "1912-04", k: "b", t: "With the fleet off the Dardanelles and in the Aegean.", one: true },
    { d: "1915-09-27", k: "d", t: "Her magazines exploded in the harbor of Brindisi." },
    { d: "1915", k: "r", t: "Two of her 30.5 cm guns were later recovered and used to defend Venice." }
  ],
  losses: [
    { d: "1915-09-27", t: "Magazine explosion at Brindisi", killed: "454", wounded: "not found", note: "21 officers and 433 men, among them Rear Admiral Ernesto Rubin de Cervin and Captain Gino Fara Forni." }
  ],
  captains: [
    { name: "Gino Fara Forni", to: "1915-09-27", killed: true }
  ],
  doubt: ["Sabotage by Austro-Hungarian agents was blamed at the time. The Italian Navy now thinks the explosion was an accident.", "Survivors: 387 according to English Wikipedia, 482 according to Italian Wikipedia.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-benedetto-brin.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:BenedettoBrin.jpg", alt: "Photograph of the ship Benedetto Brin", caption: "Benedetto Brin." },
  sources: [
    { title: "Italian battleship Benedetto Brin", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Benedetto_Brin" },
    { title: "Benedetto Brin, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_regina_margherita.htm" },
    { title: "Benedetto Brin (nave da battaglia)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Benedetto_Brin_(nave_da_battaglia)" }
  ]
},
{
  id: "it-garibaldi-1899",
  name: "Giuseppe Garibaldi (1899)",
  navy: "it",
  type: "armored-cruiser",
  cls: "it-garibaldi-1899",
  war: ["ww1"],
  builder: "Ansaldo, Genoa",
  laid: "1898-06-08",
  launched: "1899-06-29",
  commissioned: "1901-01-01",
  fate: "sunk",
  fateText: "Torpedoed by the Austro-Hungarian submarine U 4 off Ragusa Vecchia (Cavtat) on 18 July 1915",
  text: "Sunk while shelling the railway to Cattaro, eleven days after Amalfi. The two losses ended Italian raids along the Dalmatian coast with large ships.",
  carried: "One 25.4 cm gun, two 20.3 cm guns, fourteen 15.2 cm guns, ten 7.6 cm guns, six 4.7 cm guns, four 45 cm torpedo tubes.",
  log: [
    { d: "1911-10-03", to: "1911-10-04", k: "b", t: "Flagship of Admiral Thaon di Revel at the bombardment of Tripoli.", one: true },
    { d: "1912-02-24", k: "b", t: "With Francesco Ferruccio, bombarded Turkish warships at Beirut. More than 140 civilians were killed." },
    { d: "1912-04-18", k: "b", t: "Bombarded the forts at the entrance to the Dardanelles." },
    { d: "1915-06-05", k: "b", t: "Bombarded the railway near Ragusa (Dubrovnik).", one: true },
    { d: "1915-07-18", k: "d", t: "Hit by one torpedo from U 4 during another raid on the railway. She sank within minutes." }
  ],
  losses: [
    { d: "1900-07-12", t: "Boiler accident during trials", killed: "1", wounded: "2", one: true },
    { d: "1915-07-18", t: "Torpedoed by U 4", killed: "53", wounded: "not found", note: "525 men were rescued.", one: true }
  ],
  captains: [
    { name: "Franco Nunez", from: "1915", to: "1915-07-18" }
  ],
  doubt: ["Navypedia gives the keel date of 8 June 1898; Wikipedia's text gives 21 September 1898.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-garibaldi-1899.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Italian_cruiser_Giuseppe_Garibaldi.jpg", alt: "Photograph of the ship Giuseppe Garibaldi (1899)", caption: "Giuseppe Garibaldi, before 1915." },
  sources: [
    { title: "Italian cruiser Giuseppe Garibaldi (1899)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Giuseppe_Garibaldi_(1899)" },
    { title: "Giuseppe Garibaldi, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_giuseppe_garibaldi.htm" },
    { title: "Giuseppe Garibaldi (incrociatore 1899)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Giuseppe_Garibaldi_(incrociatore_1899)" }
  ]
},
{
  id: "it-varese",
  name: "Varese",
  navy: "it",
  type: "armored-cruiser",
  cls: "it-garibaldi-1899",
  war: ["ww1"],
  builder: "Orlando, Livorno",
  laid: "1898-04-21",
  launched: "1899-08-06",
  commissioned: "1901-04-05",
  fate: "scrapped",
  fateText: "Struck from the list on 4 January 1923 and scrapped",
  text: "Her sailors rowed for Italy at the Athens games of 1906. She shelled the Dalmatian coast in 1915 and ended as a training ship.",
  carried: "One 25.4 cm gun, two 20.3 cm guns, fourteen 15.2 cm guns, ten 7.6 cm guns, six 4.7 cm guns, four 45 cm torpedo tubes.",
  log: [
    { d: "1911-10-16", to: "1911-10-21", k: "b", t: "Bombarded Homs in Libya and supported the landing there." },
    { d: "1912-04-18", k: "b", t: "Bombarded the forts at the entrance to the Dardanelles.", one: true },
    { d: "1915-06-05", k: "b", t: "Bombarded the railway near Ragusa (Dubrovnik).", one: true },
    { d: "1915-07-18", k: "b", t: "With Giuseppe Garibaldi when she was sunk." },
    { d: "1920", to: "1922", k: "s", t: "Training ship for cadets." },
    { d: "1923-01-04", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  captains: [
    { name: "Pasquale Salinardi", from: "1915" }
  ],
  doubt: ["The keel date is given as 24 January or 21 April 1898.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-varese.jpg", credit: "Conti-Vecchi, US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:Varese_NH_48661.jpg", alt: "Photograph of the ship Varese", caption: "Varese soon after she was built." },
  sources: [
    { title: "Italian cruiser Varese", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Varese" },
    { title: "Varese, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_giuseppe_garibaldi.htm" },
    { title: "Varese (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Varese_(incrociatore)" }
  ]
},
{
  id: "it-ferruccio",
  name: "Francesco Ferruccio",
  navy: "it",
  type: "armored-cruiser",
  cls: "it-garibaldi-1899",
  war: ["ww1"],
  builder: "Venice navy yard",
  laid: "1899-08-19",
  launched: "1902-04-23",
  commissioned: "1905-09-01",
  fate: "scrapped",
  fateText: "Struck from the list on 1 April 1930 and scrapped",
  text: "She shelled Beirut in the war against Turkey and the Dalmatian coast in 1915, then escorted convoys to Albania and trained cadets until 1929.",
  carried: "One 25.4 cm gun, two 20.3 cm guns, fourteen 15.2 cm guns, ten 7.6 cm guns, six 4.7 cm guns, four 45 cm torpedo tubes.",
  log: [
    { d: "1911-10-03", to: "1911-10-04", k: "b", t: "Bombarded Tripoli.", one: true },
    { d: "1912-02-24", k: "b", t: "With Giuseppe Garibaldi, sank the old Turkish ironclad Avnillah at Beirut. More than 140 civilians were killed." },
    { d: "1915-06-05", k: "b", t: "Bombarded the railway near Ragusa (Dubrovnik).", one: true },
    { d: "1915-07-18", k: "b", t: "With Giuseppe Garibaldi when she was sunk." },
    { d: "1915-12", to: "1918", k: "s", t: "Escorted convoys to Albania.", one: true },
    { d: "1922-07-30", k: "d", t: "Collided with the Spanish cargo ship Ayala Mendi in the Bay of Biscay. The Spanish ship sank.", one: true },
    { d: "1924", to: "1929", k: "s", t: "Training ship for cadets." },
    { d: "1930-04-01", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  losses: [
    { d: "1922-07-30", t: "Collision with Ayala Mendi", killed: "none found", wounded: "none found", note: "One of the 33 men of the Spanish ship was lost.", one: true }
  ],
  captains: [
    { name: "Diego Simonetti", from: "1915" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-ferruccio.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:RN_Ferruccio.jpg", alt: "Photograph of the ship Francesco Ferruccio", caption: "Francesco Ferruccio in 1905." },
  sources: [
    { title: "Italian cruiser Francesco Ferruccio", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Francesco_Ferruccio" },
    { title: "Francesco Ferruccio, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_giuseppe_garibaldi.htm" },
    { title: "Francesco Ferruccio (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Francesco_Ferruccio_(incrociatore)" }
  ]
},
{
  id: "it-amalfi",
  name: "Amalfi",
  navy: "it",
  type: "armored-cruiser",
  cls: "it-pisa",
  war: ["ww1"],
  builder: "Odero, Sestri Ponente",
  laid: "1905-07-24",
  launched: "1908-05-05",
  commissioned: "1909-09-01",
  fate: "sunk",
  fateText: "Torpedoed about 20 nautical miles from Venice on 7 July 1915",
  text: "Sunk by a German submarine under an Austrian flag, because Italy and Germany were not yet at war. She capsized in less than half an hour, but most of the crew were saved.",
  carried: "Four 25.4 cm guns, eight 19 cm guns, sixteen 7.6 cm guns, eight 4.7 cm guns, three 45 cm torpedo tubes.",
  log: [
    { d: "1911-10", k: "b", t: "Escorted troops to Derna in Libya." },
    { d: "1912-04-28", k: "b", t: "Landed sailors with Pisa to take the island of Astypalaia (Stampalia)." },
    { d: "1915-06-28", k: "s", t: "Sent to Venice with Pisa, San Giorgio and San Marco." },
    { d: "1915-07-07", k: "d", t: "Torpedoed at dawn by the German submarine UB 14, sailing as the Austrian U 26, on the way back from a sweep toward Pola." }
  ],
  losses: [
    { d: "1915-07-07", t: "Torpedoed by UB 14", killed: "67 or 72", wounded: "not found", note: "67 according to English Wikipedia; 72 dead and missing according to Italian Wikipedia, with 682 saved." }
  ],
  captains: [
    { name: "Giacomo Riaudo", from: "1915", to: "1915-07-07" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-amalfi.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Cruiser_Amalfi.jpg", alt: "Photograph of the ship Amalfi", caption: "Amalfi, about 1908." },
  sources: [
    { title: "Italian cruiser Amalfi", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Amalfi" },
    { title: "Amalfi, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_pisa.htm" },
    { title: "Amalfi (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Amalfi_(incrociatore)" }
  ]
},
{
  id: "it-pisa",
  name: "Pisa",
  navy: "it",
  type: "armored-cruiser",
  cls: "it-pisa",
  war: ["ww1"],
  builder: "Orlando, Livorno",
  laid: "1905-02-20",
  launched: "1907-09-15",
  commissioned: "1909-09-01",
  fate: "scrapped",
  fateText: "Struck from the list on 28 April 1937 and scrapped",
  text: "She helped take the islands of the Dodecanese in 1912, bombarded Durazzo in 1918 and spent her last years training cadets.",
  carried: "Four 25.4 cm guns, eight 19 cm guns, sixteen 7.6 cm guns, eight 4.7 cm guns, three 45 cm torpedo tubes; a flying boat from 1925.",
  log: [
    { d: "1911-10-15", k: "b", t: "Escorted troops to Derna in Libya." },
    { d: "1912-04-28", k: "b", t: "Landed sailors with Amalfi to take the island of Astypalaia (Stampalia).", one: true },
    { d: "1915-06-28", k: "s", t: "Sent to Venice; hardly left port after Amalfi was sunk." },
    { d: "1916-04", k: "s", t: "Moved to Valona in Albania.", one: true },
    { d: "1918-10-02", k: "b", t: "Bombarded the port of Durazzo with San Giorgio and San Marco." },
    { d: "1918-11-06", k: "s", t: "Sent to Pola to help occupy the Austro-Hungarian naval base.", one: true },
    { d: "1921-07-01", k: "s", t: "Became a training ship, listed as a coastal battleship." },
    { d: "1937-04-28", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  captains: [
    { name: "Giulio Valli", from: "1925-06-10", to: "1925-11-01" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-pisa.jpg", credit: "Bain News Service, Library of Congress", url: "https://commons.wikimedia.org/wiki/File:Pisa_cruiser_LOC_ggbain_10031.jpg", alt: "Photograph of the ship Pisa", caption: "Pisa in 1912." },
  sources: [
    { title: "Italian cruiser Pisa", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Pisa" },
    { title: "Pisa, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_pisa.htm" },
    { title: "Pisa (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Pisa_(incrociatore)" }
  ]
},
{
  id: "it-san-giorgio",
  name: "San Giorgio",
  navy: "it",
  type: "armored-cruiser",
  cls: "it-san-giorgio",
  war: ["ww1", "ww2"],
  builder: "Castellammare di Stabia navy yard",
  laid: "1905-07-04",
  launched: "1908-07-27",
  commissioned: "1910-07-01",
  fate: "scuttled",
  fateText: "Blown up by her own crew at Tobruk on 22 January 1941; sank under tow in 1952",
  text: "An old armored cruiser that ended as a fort. She defended Tobruk against aircraft for seven months, and her crew blew her up when the town fell.",
  carried: "Four 25.4 cm guns, eight 19 cm guns, eighteen 7.6 cm guns, two 4.7 cm guns, three 45 cm torpedo tubes. In 1940 also ten 10 cm anti-aircraft guns and many machine guns.",
  log: [
    { d: "1910-08-12", k: "d", t: "Ran onto a reef off Naples and was badly damaged.", one: true },
    { d: "1913-11-21", k: "d", t: "Ran aground in the Strait of Messina; refloated on 10 December.", one: true },
    { d: "1915-06-28", k: "s", t: "Sent to Venice; hardly left port after Amalfi was sunk.", one: true },
    { d: "1918-10-02", k: "b", t: "Bombarded the port of Durazzo." },
    { d: "1924-07", to: "1924-09", k: "s", t: "Took Crown Prince Umberto to South America.", one: true },
    { d: "1937", to: "1938", k: "r", t: "Rebuilt as a training ship for cadets." },
    { d: "1940-05-13", k: "s", t: "Reached Tobruk to serve as a floating battery.", one: true },
    { d: "1940-06-19", k: "b", t: "The British submarine HMS Parthian fired torpedoes at her; they exploded before they reached her." },
    { d: "1940-06-28", k: "b", t: "The anti-aircraft guns of Tobruk shot down by mistake the aircraft of Italo Balbo, governor of Libya. He was killed.", one: true },
    { d: "1941-01-22", k: "f", t: "Blown up by a small party under Captain Stefano Pugliese as Australian troops took Tobruk." },
    { d: "1943-03", k: "s", t: "The wreck was used by the Royal Navy as a repair ship.", one: true },
    { d: "1952", k: "f", t: "Refloated, but sank on the way to Italy." }
  ],
  losses: [
    { d: "1910-08-12", t: "Ran onto a reef", killed: "not found", wounded: "not found" },
    { d: "1913-11-21", t: "Ran aground in the Strait of Messina", killed: "not found", wounded: "not found" },
    { d: "1941-01-22", t: "Blown up at Tobruk", killed: "not found", wounded: "not found", note: "The crew had left her before she was blown up. Losses in the seven months of air attacks were not found." }
  ],
  captains: [
    { name: "Guglielmo Capomazza di Campolattaro", from: "1908-09-01" },
    { name: "Gaspare Alberga", from: "1913", to: "1913-11" },
    { name: "Rosario Viola", from: "1940-05", to: "1940-11" },
    { name: "Stefano Pugliese", from: "1940-11", to: "1941-01-22" }
  ],
  doubt: ["It is disputed whether San Giorgio's own guns hit Balbo's aircraft.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-san-giorgio.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:SangiorgioFiring.jpg", alt: "Photograph of the ship San Giorgio", caption: "San Giorgio firing her guns in 1912." },
  sources: [
    { title: "Italian cruiser San Giorgio", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_San_Giorgio" },
    { title: "San Giorgio, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_san_giorgio.htm" },
    { title: "San Giorgio (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/San_Giorgio_(incrociatore)" }
  ]
},
{
  id: "it-san-marco",
  name: "San Marco",
  navy: "it",
  type: "armored-cruiser",
  cls: "it-san-giorgio",
  war: ["ww1", "ww2"],
  builder: "Castellammare di Stabia navy yard",
  laid: "1907-01-02",
  launched: "1908-12-20",
  commissioned: "1911-02-07",
  fate: "seized",
  fateText: "Seized by the Germans at La Spezia on 9 September 1943; found sunk there in 1945 and scrapped in 1949",
  text: "She bombarded Durazzo in 1918 and later became a target ship steered by radio, which the fleet used for gunnery practice.",
  carried: "Four 25.4 cm guns, eight 19 cm guns, eighteen 7.6 cm guns, two 4.7 cm guns, three 45 cm torpedo tubes; no guns after 1931.",
  log: [
    { d: "1911-10-15", k: "b", t: "Escorted troops to Derna in Libya.", one: true },
    { d: "1912-05", k: "b", t: "Supported the occupation of Rhodes.", one: true },
    { d: "1915-06-28", k: "s", t: "Sent to Venice; hardly left port after Amalfi was sunk.", one: true },
    { d: "1918-10-02", k: "b", t: "Bombarded the port of Durazzo.", one: true },
    { d: "1923-09-21", k: "s", t: "Brought home the bodies of the Italian officers whose murder led to the Corfu incident.", one: true },
    { d: "1931", to: "1935", k: "r", t: "Converted into a target ship steered by radio." },
    { d: "1938-05-05", k: "s", t: "Target for the cruisers Fiume and Zara in the naval review for Adolf Hitler.", one: true },
    { d: "1943-09-09", k: "f", t: "Seized by the Germans at La Spezia. She was later found sunk in the harbor." },
    { d: "1949", k: "f", t: "Scrapped.", one: true }
  ],
  doubt: ["Navypedia says the Germans scuttled her in 1944; Wikipedia only says she was found sunk at the end of the war."],
  photo: { src: "ships/it-san-marco.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Ta3slz.jpg", alt: "Photograph of the ship San Marco", caption: "San Marco under way in August 1910." },
  sources: [
    { title: "Italian cruiser San Marco", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_San_Marco" },
    { title: "San Marco, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_san_giorgio.htm" },
    { title: "San Marco (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/San_Marco_(incrociatore)" }
  ]
},
{
  id: "it-quarto",
  name: "Quarto",
  navy: "it",
  type: "light-cruiser",
  cls: "it-quarto",
  war: ["ww1"],
  builder: "Venice navy yard",
  laid: "1909-11-14",
  launched: "1911-08-19",
  commissioned: "1913-03-31",
  fate: "sunk",
  fateText: "Struck from the list on 5 January 1939 and sunk in weapon tests in November 1940",
  text: "One of the few larger Italian ships to fight a surface action in the First World War. She chased the Austro-Hungarian cruiser Helgoland across the Adriatic in December 1915 and hit her five times.",
  carried: "Six 12 cm guns, six 7.6 cm guns, two 45 cm torpedo tubes, 200 mines; a seaplane in 1926 and 1927.",
  log: [
    { d: "1915-05", k: "s", t: "At Brindisi with the scouting forces when Italy entered the war.", one: true },
    { d: "1915-12-29", k: "b", t: "With HMS Dartmouth, chased the cruiser SMS Helgoland after an Austro-Hungarian raid on Durazzo. Quarto hit Helgoland five times.", one: true },
    { d: "1917-05-15", k: "s", t: "Missed the Battle of the Strait of Otranto because she did not have steam up.", one: true },
    { d: "1932", to: "1935", k: "s", t: "On the China station; visited Yokohama in April 1934.", one: true },
    { d: "1935", to: "1936", k: "s", t: "Supported the war against Ethiopia.", one: true },
    { d: "1936", to: "1938", k: "s", t: "Patrolled Spanish waters during the civil war." },
    { d: "1938-08-01", k: "d", t: "A boiler exploded off Majorca." },
    { d: "1939-01-05", k: "f", t: "Struck from the navy list." },
    { d: "1940-11-13", k: "f", t: "Sank in shallow water at La Spezia after a test of explosive motor boats.", one: true }
  ],
  losses: [
    { d: "1938-08-01", t: "Boiler explosion", killed: "7", wounded: "not found", one: true }
  ],
  doubt: ["Italian Wikipedia says she entered service on 11 May 1912."],
  photo: { src: "ships/it-quarto.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Port_Varna_-_Italian_cruiser_Quarto.jpeg", alt: "Photograph of the ship Quarto", caption: "Quarto at Varna, Bulgaria, in July 1932." },
  sources: [
    { title: "Italian cruiser Quarto", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Quarto" },
    { title: "Quarto, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_quarto.htm" },
    { title: "Quarto (esploratore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Quarto_(esploratore)" }
  ]
},
{
  id: "it-littorio",
  name: "Littorio (later Italia)",
  navy: "it",
  type: "battleship",
  cls: "it-littorio",
  war: ["ww2"],
  builder: "Ansaldo, Sestri Ponente",
  laid: "1934-10-28",
  launched: "1937-08-22",
  commissioned: "1940-05-06",
  fate: "scrapped",
  fateText: "Interned in Egypt until 1947, then scrapped at La Spezia from 1948",
  text: "Three torpedoes at Taranto, a shell and a torpedo in 1942, bombs in 1943 and a German guided bomb on the way to Malta: she was hit more often than any other Italian battleship and always came back.",
  carried: "Nine 38.1 cm guns, twelve 15.2 cm guns, four 12 cm guns, twelve 9 cm guns, twenty 3.7 cm and many 2 cm guns, three aircraft.",
  log: [
    { d: "1940-08-31", k: "s", t: "First operation, a search for a British convoy that failed to find it.", one: true },
    { d: "1940-11-11", to: "1940-11-12", k: "d", t: "Attack on Taranto. Three torpedoes hit her, two in the bow and one in the stern. A fourth was found unexploded under her keel." },
    { d: "1941-03-11", k: "r", t: "Repairs completed.", one: true },
    { d: "1941-09-27", k: "s", t: "Sailed against the British convoy \"Halberd\" without making contact.", one: true },
    { d: "1941-12-17", k: "b", t: "First Battle of Sirte, covering a convoy to Libya.", one: true },
    { d: "1942-03-22", k: "b", t: "Second Battle of Sirte. She damaged the British destroyers Havock and Kingston and was hit by one 12 cm shell.", one: true },
    { d: "1942-06-15", k: "d", t: "Sailed against the convoy \"Vigorous\" from Egypt to Malta. A bomb hit one of her forward turrets, and a torpedo from a Wellington hit her bow. The convoy turned back." },
    { d: "1942-08-27", k: "r", t: "Repairs completed.", one: true },
    { d: "1943-06-19", k: "d", t: "Hit by three bombs in an American raid on La Spezia." },
    { d: "1943-07-30", k: "s", t: "Renamed Italia after the fall of Mussolini." },
    { d: "1943-09-09", k: "d", t: "Hit near the bow by a German guided bomb in the attack that sank Roma. She reached Malta." },
    { d: "1943-10", to: "1947-02", k: "s", t: "Interned in the Great Bitter Lake in the Suez Canal.", one: true },
    { d: "1948-06-01", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  losses: [
    { d: "1940-11-11", to: "1940-11-12", t: "Three torpedoes at Taranto", killed: "32", wounded: "\"many\"", one: true },
    { d: "1942-03-22", t: "Shell hit at the Second Battle of Sirte", killed: "none found", wounded: "none found", one: true },
    { d: "1942-06-15", t: "Sailed against the convoy \"Vigorous\" from Egypt to Malta", killed: "not found", wounded: "not found" },
    { d: "1942-12-04", t: "American raid on Naples", killed: "1", wounded: "not found", one: true },
    { d: "1943-06-19", t: "Hit by three bombs in an American raid on La Spezia", killed: "not found", wounded: "not found" },
    { d: "1943-09-09", t: "Hit near the bow by a German guided bomb in the attack that sank Roma", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Massimo Girosi", from: "1940-05-06", to: "1941-04-05" },
    { name: "Giuseppe Sparzani", from: "1941-04-06", to: "1941-05-14" },
    { name: "Vittorio Bacigalupi", from: "1941-05-15", to: "1943-02-28" },
    { name: "Sabato Bottiglieri", from: "1943-03-01", to: "1945-09-17" }
  ],
  doubt: ["The date of the 1943 raid is given as 19 June by Wikipedia; the main raids on La Spezia were on 5 and 24 June.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-littorio.jpg", credit: "Italian Navy", url: "https://commons.wikimedia.org/wiki/File:Vittorio_Veneto_and_Littorio_during_WW2.jpg", alt: "Photograph of the ship Littorio (later Italia)", caption: "Littorio and Vittorio Veneto at sea during the Second World War." },
  sources: [
    { title: "Italian battleship Littorio", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Littorio" },
    { title: "Littorio, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_vittorio_veneto.htm" },
    { title: "Littorio (nave da battaglia)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Littorio_(nave_da_battaglia)" }
  ]
},
{
  id: "it-vittorio-veneto",
  name: "Vittorio Veneto",
  navy: "it",
  type: "battleship",
  cls: "it-littorio",
  war: ["ww2"],
  builder: "Cantieri Riuniti dell'Adriatico, Trieste",
  laid: "1934-10-28",
  launched: "1937-07-25",
  commissioned: "1940-04-28",
  fate: "scrapped",
  fateText: "Interned in Egypt until 1946, struck from the list on 1 February 1948 and scrapped at La Spezia",
  text: "The most active Italian battleship. She carried Admiral Angelo Iachino at Matapan, where a torpedo stopped her for a time and drew the cruisers behind her into disaster.",
  carried: "Nine 38.1 cm guns, twelve 15.2 cm guns, four 12 cm guns, twelve 9 cm guns, twenty 3.7 cm and sixteen 2 cm guns, three aircraft.",
  log: [
    { d: "1940-08-31", k: "s", t: "First operation, a search for a British convoy that failed to find it." },
    { d: "1940-11-11", to: "1940-11-12", k: "s", t: "At Taranto during the British attack; not hit." },
    { d: "1940-11-27", k: "b", t: "Battle of Cape Spartivento (Teulada); fired at British cruisers at long range." },
    { d: "1941-03-28", k: "d", t: "Battle of Cape Matapan. She fired 92 shells at British cruisers near Gavdos. In the afternoon an aircraft from HMS Formidable put a torpedo into her stern, and she took on about 4,000 metric tons of water." },
    { d: "1941-03-29", k: "r", t: "Reached Taranto; under repair until July." },
    { d: "1941-09-27", k: "s", t: "Sailed against the British convoy \"Halberd\" without making contact." },
    { d: "1941-12-14", k: "d", t: "Torpedoed by the British submarine HMS Urge near the Strait of Messina. Repairs lasted into the spring of 1942." },
    { d: "1942-06-15", k: "b", t: "Sailed against the convoy \"Vigorous\"; not hit." },
    { d: "1943-06-05", k: "d", t: "Damaged by American bombs at La Spezia." },
    { d: "1943-09-09", k: "b", t: "Attacked by German aircraft on the way to Malta, when Roma was sunk; not hit." },
    { d: "1943-10", to: "1946-10", k: "s", t: "Interned in the Great Bitter Lake in the Suez Canal.", one: true },
    { d: "1948-02-01", k: "f", t: "Struck from the navy list and scrapped.", one: true }
  ],
  losses: [
    { d: "1941-03-28", t: "Torpedoed at Matapan", killed: "not found", wounded: "not found" },
    { d: "1941-12-14", t: "Torpedoed by HMS Urge", killed: "not found", wounded: "not found" },
    { d: "1943-06-05", t: "Damaged by American bombs at La Spezia", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Giuseppe Sparzani", from: "1940", to: "1941" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-vittorio-veneto.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Vittorio_Veneto_(battleship).jpg", alt: "Photograph of the ship Vittorio Veneto", caption: "Vittorio Veneto." },
  sources: [
    { title: "Italian battleship Vittorio Veneto", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Vittorio_Veneto" },
    { title: "Vittorio Veneto, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_vittorio_veneto.htm" },
    { title: "Vittorio Veneto (nave da battaglia)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Vittorio_Veneto_(nave_da_battaglia)" }
  ]
},
{
  id: "it-roma-1940",
  name: "Roma (1940)",
  navy: "it",
  type: "battleship",
  cls: "it-littorio",
  war: ["ww2"],
  builder: "Cantieri Riuniti dell'Adriatico, Trieste",
  laid: "1938-09-18",
  launched: "1940-06-09",
  commissioned: "1942-06-14",
  fate: "sunk",
  fateText: "Sunk by a German radio-guided bomb off Sardinia on 9 September 1943",
  text: "The first large warship sunk by a guided weapon. She was leading the fleet to surrender when a German bomb set off her magazines, and Admiral Carlo Bergamini died with most of her crew.",
  carried: "Nine 38.1 cm guns, twelve 15.2 cm guns, four 12 cm guns, twelve 9 cm guns, twenty 3.7 cm and twenty-eight 2 cm guns, three aircraft.",
  log: [
    { d: "1942-08-21", k: "s", t: "Joined the fleet at Taranto. For want of fuel she never sailed against the enemy." },
    { d: "1942-11-12", k: "s", t: "Moved to Naples, then in December to La Spezia." },
    { d: "1943-06-05", k: "d", t: "Badly damaged by American bombs at La Spezia." },
    { d: "1943-06-23", to: "1943-06-24", k: "d", t: "Hit again by two bombs at La Spezia." },
    { d: "1943-08-13", k: "r", t: "Back at La Spezia after repairs at Genoa." },
    { d: "1943-09-09", k: "d", t: "The fleet was sailing to an Allied port under the armistice when German Do 217 aircraft attacked off northern Sardinia. The second of two Fritz X guided bombs blew up a forward magazine; Roma broke in two and sank." },
    { d: "2012-06", k: "s", t: "The wreck was found at a depth of about 1,000 meters.", one: true }
  ],
  losses: [
    { d: "1943-06-05", t: "Bombed at La Spezia", killed: "not found", wounded: "not found" },
    { d: "1943-06-23", to: "1943-06-24", t: "Bombed at La Spezia", killed: "not found", wounded: "not found" },
    { d: "1943-09-09", t: "Sunk by a guided bomb", killed: "1,253, or 1,393 by other accounts", wounded: "about 300 wounded survivors", note: "The official inquiry counted 1,253 dead of 1,849 aboard; 596 survived. Among the dead were Admiral Carlo Bergamini, Rear Admiral Stanislao Caraciotti and Captain Adone Del Cima." }
  ],
  captains: [
    { name: "Adone Del Cima", from: "1942-06-14", to: "1943-09-09", killed: true, photo: { src: "ships/captains/it-del-cima.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Adone_Del_Cima.jpg" } }
  ],
  doubt: ["The dead are given as 1,253 by the official inquiry and 1,393 in other accounts, which include men of the admiral's staff and men taken aboard before sailing.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-roma-1940.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Battleship_Roma.jpg", alt: "Photograph of the ship Roma (1940)", caption: "Roma in camouflage paint, about August 1942." },
  sources: [
    { title: "Italian battleship Roma (1940)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Roma_(1940)" },
    { title: "Roma, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_vittorio_veneto.htm" },
    { title: "Roma (nave da battaglia 1940)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Roma_(nave_da_battaglia_1940)" }
  ]
},
{
  id: "it-impero",
  name: "Impero",
  navy: "it",
  type: "battleship",
  cls: "it-littorio",
  war: ["ww2"],
  builder: "Ansaldo, Genoa",
  laid: "1938-05-14",
  launched: "1939-11-15",
  fate: "unfinished",
  fateText: "Never finished. Seized by the Germans in 1943, sunk by American bombs at Trieste on 20 February 1945 and scrapped at Venice",
  text: "The fourth ship of the Littorio class. Work stopped while she was still a hull, and the Germans used her as a target.",
  carried: "Planned: nine 38.1 cm guns, twelve 15.2 cm guns, four 12 cm guns, twelve 9 cm guns, light anti-aircraft guns, three aircraft.",
  log: [
    { d: "1940-06-08", k: "s", t: "Towed from Genoa to Brindisi, away from French aircraft." },
    { d: "1942-01-22", k: "s", t: "Reached Venice under her own power, then went on to Trieste." },
    { d: "1943-09", k: "f", t: "Seized by the Germans at Trieste." },
    { d: "1944-07", k: "s", t: "Used by the Germans to test explosives.", one: true },
    { d: "1945-02-20", k: "d", t: "Sunk in shallow water by American bombs." },
    { d: "1947", k: "f", t: "Raised; scrapped at Venice from 1948 to 1950." }
  ],
  losses: [
    { d: "1945-02-20", t: "Sunk in shallow water by American bombs", killed: "not found", wounded: "not found" }
  ],
  photo: { src: "ships/it-impero.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Italian_battleship_Impero_during_her_launching.jpg", alt: "Photograph of the ship Impero", caption: "The launch of Impero at Genoa, 15 November 1939." },
  sources: [
    { title: "Italian battleship Impero", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_battleship_Impero" },
    { title: "Impero, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_bb_vittorio_veneto.htm" },
    { title: "Impero (nave da battaglia)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Impero_(nave_da_battaglia)" }
  ]
},
{
  id: "it-aquila",
  name: "Aquila",
  navy: "it",
  type: "carrier",
  cls: "it-aquila",
  war: ["ww2"],
  builder: "Ansaldo, Genoa",
  laid: "1924-11-30",
  launched: "1926-02-26",
  fate: "unfinished",
  fateText: "Nearly finished when Italy left the war; damaged by Italian frogmen at Genoa on 19 April 1945 and scrapped by 1952",
  text: "Italy's only full-size aircraft carrier. The decision came after the lost battles of Taranto and Matapan, too late: she was about nine tenths complete at the armistice and never sailed.",
  carried: "Planned: fifty-one Reggiane Re.2001 fighters, eight 13.5 cm guns, twelve 6.5 cm guns, 132 light anti-aircraft guns, two catapults.",
  log: [
    { d: "1941-06-21", k: "s", t: "After Matapan, the navy and air force agreed to rebuild the liner Roma as a carrier." },
    { d: "1941-11", k: "r", t: "Conversion began at Genoa.", one: true },
    { d: "1943-08", k: "s", t: "Engines and catapults tested in harbor.", one: true },
    { d: "1943-09-09", k: "f", t: "Seized by the Germans at Genoa." },
    { d: "1944-06-16", k: "d", t: "Damaged in an Allied air raid on Genoa." },
    { d: "1945-04-19", k: "d", t: "Attacked by Italian frogmen on the Allied side, to stop the Germans from using her to block the port." },
    { d: "1949", k: "f", t: "Towed to La Spezia; scrapped by 1952." }
  ],
  photo: { src: "ships/it-aquila.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:CV_Aquila_LaSpezia_Jun51_NAN5-63.jpg", alt: "Photograph of the ship Aquila", caption: "Aquila at La Spezia in June 1951, shortly before she was scrapped." },
  sources: [
    { title: "Italian aircraft carrier Aquila", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_aircraft_carrier_Aquila" },
    { title: "Aquila, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cv_aquila.htm" },
    { title: "Aquila (portaerei)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Aquila_(portaerei)" }
  ]
},
{
  id: "it-sparviero",
  name: "Sparviero (ex Augustus)",
  navy: "it",
  type: "carrier",
  cls: "it-sparviero",
  war: ["ww2"],
  builder: "Ansaldo, Genoa",
  launched: "1926-12-13",
  fate: "unfinished",
  fateText: "Hardly begun when Italy left the war; sunk by the Germans to block the port of Genoa on 5 October 1944",
  text: "A second carrier, planned on the hull of the liner Augustus. Little more than her upper decks had been removed when work stopped.",
  carried: "Planned: 25 to 30 Reggiane Re.2001 fighters, six 15.2 cm guns, four 10.2 cm guns, light anti-aircraft guns.",
  log: [
    { d: "1926-12-13", k: "s", t: "Launched as the ocean liner Augustus." },
    { d: "1942-09", k: "r", t: "Conversion to an escort carrier began at Genoa." },
    { d: "1943-09-09", k: "f", t: "Seized by the Germans at Genoa.", one: true },
    { d: "1944-10-05", k: "f", t: "Sunk by the Germans at the entrance to the port of Genoa." },
    { d: "1947", k: "f", t: "Raised and sold for scrap." }
  ],
  doubt: ["Sources disagree on the scrapping: 1947 or 1951."],
  photo: { src: "ships/it-sparviero.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:MN_AUGUSTUS_trasformato_in_portaerei_SPARVIERO.jpg", alt: "Photograph of the ship Sparviero (ex Augustus)", caption: "The hull of the liner Augustus during her conversion to Sparviero." },
  sources: [
    { title: "Italian aircraft carrier Sparviero", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_aircraft_carrier_Sparviero" },
    { title: "Sparviero, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cv_sparviero.htm" },
    { title: "Sparviero (portaerei)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Sparviero_(portaerei)" }
  ]
},
{
  id: "it-miraglia",
  name: "Giuseppe Miraglia",
  navy: "it",
  type: "carrier",
  cls: "it-miraglia",
  war: ["ww2"],
  builder: "Taranto navy yard, converted at La Spezia",
  laid: "1921-03-05",
  launched: "1923-12-20",
  commissioned: "1927-11-01",
  fate: "scrapped",
  fateText: "Struck from the list on 15 July 1950 and scrapped",
  text: "The only aviation ship that the Italian Navy put into service between the wars. She launched and repaired the floatplanes of the battleships and cruisers, and was at Taranto on the night of the British attack.",
  carried: "About twenty seaplanes, four 10.2 cm guns, light anti-aircraft guns, two catapults.",
  log: [
    { d: "1925", k: "d", t: "Capsized in bad weather while being completed; salvaged under the engineer Umberto Pugliese." },
    { d: "1927-11-01", k: "s", t: "Entered service as an experimental catapult ship." },
    { d: "1940", k: "s", t: "Seaplane transport, training ship and workshop for the aircraft of the fleet.", one: true },
    { d: "1943-09", k: "s", t: "Sailed to Malta under the armistice.", one: true },
    { d: "1943-12-02", k: "s", t: "After the German air raid on Bari, used by the Royal Navy as a depot ship for motor torpedo boats.", one: true },
    { d: "1945", k: "s", t: "Brought Italian prisoners of war home, then became a barracks ship at Taranto.", one: true },
    { d: "1950-07-15", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  photo: { src: "ships/it-miraglia.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:RN_Miraglia_(1932).jpg", alt: "Photograph of the ship Giuseppe Miraglia", caption: "Giuseppe Miraglia in 1932." },
  sources: [
    { title: "Italian seaplane carrier Giuseppe Miraglia", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_seaplane_carrier_Giuseppe_Miraglia" },
    { title: "Giuseppe Miraglia, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cv_giuseppe_miraglia.htm" },
    { title: "Giuseppe Miraglia (nave)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Giuseppe_Miraglia_(nave)" }
  ]
},
{
  id: "it-trento",
  name: "Trento",
  navy: "it",
  type: "heavy-cruiser",
  cls: "it-trento",
  war: ["ww2"],
  builder: "Orlando, Livorno",
  laid: "1925-02-08",
  launched: "1927-10-04",
  commissioned: "1929-04-03",
  fate: "sunk",
  fateText: "Torpedoed by an aircraft and then by the British submarine HMS Umbra in the Ionian Sea on 15 June 1942",
  text: "Italy's first heavy cruiser. A torpedo from a British aircraft stopped her on the way to attack a Malta convoy, and four hours later a submarine sank her with more than half of her crew.",
  carried: "Eight 20.3 cm guns, sixteen 10 cm guns, light anti-aircraft guns, eight 53.3 cm torpedo tubes, three seaplanes.",
  log: [
    { d: "1932-01", to: "1932-06", k: "s", t: "Sent to Shanghai to protect Italians during the fighting there.", one: true },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria." },
    { d: "1940-11-11", to: "1940-11-12", k: "d", t: "Hit at Taranto by a bomb on a forward gun mounting." },
    { d: "1940-11-27", k: "b", t: "Battle of Cape Spartivento (Teulada)." },
    { d: "1941-03-28", k: "b", t: "In the daylight action off Gavdos before the Battle of Cape Matapan." },
    { d: "1941-11-08", to: "1941-11-09", k: "b", t: "In the covering force of the \"Duisburg\" convoy, which British cruisers destroyed." },
    { d: "1941-12-17", k: "b", t: "First Battle of Sirte.", one: true },
    { d: "1942-03-22", k: "b", t: "Second Battle of Sirte.", one: true },
    { d: "1942-06-15", k: "d", t: "Hit at about 05:00 by a torpedo from a British Beaufort aircraft. At 09:10 HMS Umbra torpedoed her; her forward magazines exploded." },
    { d: "1946-10-18", k: "f", t: "Struck from the navy list.", one: true }
  ],
  losses: [
    { d: "1940-11-11", to: "1940-11-12", t: "Hit at Taranto by a bomb on a forward gun mounting", killed: "not found", wounded: "not found" },
    { d: "1942-06-15", t: "Torpedoed twice and sunk", killed: "about 570, or 657 by another account", wounded: "about 200", note: "English Wikipedia: 549 went down with the ship and 21 more died of wounds. Italian Wikipedia: 657 of 1,152. Captain Stanislao Esposito was among them." }
  ],
  captains: [
    { name: "Alberto Parmigiano", from: "1939-10-17", to: "1942-04-20" },
    { name: "Stanislao Esposito", from: "1942-04-21", to: "1942-06-15", killed: true }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-trento.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:Italian_cruiser_Trento_NH_86592.jpg", alt: "Photograph of the ship Trento", caption: "Trento dressed with flags." },
  sources: [
    { title: "Italian cruiser Trento", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Trento" },
    { title: "Trento, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_trento.htm" },
    { title: "Trento (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Trento_(incrociatore)" }
  ]
},
{
  id: "it-trieste",
  name: "Trieste",
  navy: "it",
  type: "heavy-cruiser",
  cls: "it-trento",
  war: ["ww2"],
  builder: "Stabilimento Tecnico Triestino, Trieste",
  laid: "1925-06-22",
  launched: "1926-10-24",
  commissioned: "1928-12-21",
  fate: "sunk",
  fateText: "Sunk at La Maddalena, Sardinia, by American bombers on 10 April 1943",
  text: "She escorted convoys to Libya for three years, survived a submarine's torpedo, and was sunk at her moorings by B-24 bombers.",
  carried: "Eight 20.3 cm guns, sixteen 10 cm guns, light anti-aircraft guns, eight 53.3 cm torpedo tubes, three seaplanes.",
  log: [
    { d: "1938-10", k: "s", t: "Escorted 10,000 Italian volunteers home from the Spanish Civil War.", one: true },
    { d: "1940-11-27", k: "b", t: "Battle of Cape Spartivento (Teulada)." },
    { d: "1941-03-28", k: "b", t: "In the daylight action off Gavdos before the Battle of Cape Matapan." },
    { d: "1941-11-08", to: "1941-11-09", k: "b", t: "In the covering force of the \"Duisburg\" convoy, which British cruisers destroyed." },
    { d: "1941-11-21", k: "d", t: "Torpedoed by the British submarine HMS Utmost while covering a convoy. One boiler exploded; she reached Messina under her own power." },
    { d: "1942-08-12", k: "b", t: "Sailed against the \"Pedestal\" convoy to Malta; recalled." },
    { d: "1943-04-10", k: "d", t: "Hit by bombs from American B-24s at La Maddalena; she burned and sank." },
    { d: "1950", k: "f", t: "Raised. Spain bought the hull to make a small aircraft carrier, but gave up the plan; scrapped from 1956." }
  ],
  losses: [
    { d: "1941-11-21", t: "Torpedoed by HMS Utmost", killed: "not found", wounded: "not found" },
    { d: "1943-04-10", t: "Sunk by bombs at La Maddalena", killed: "66, or 77 by another account", wounded: "66, or 75 by another account", note: "English Wikipedia counts 66 killed or missing; Italian Wikipedia counts 77." }
  ],
  captains: [
    { name: "Umberto Rouselle", from: "1940-07-07" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-trieste.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:Italian_cruiser_Trieste_NH_86003.jpg", alt: "Photograph of the ship Trieste", caption: "Trieste." },
  sources: [
    { title: "Italian cruiser Trieste", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Trieste" },
    { title: "Trieste, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_trento.htm" },
    { title: "Trieste (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Trieste_(incrociatore)" }
  ]
},
{
  id: "it-bolzano",
  name: "Bolzano",
  navy: "it",
  type: "heavy-cruiser",
  cls: "it-bolzano",
  war: ["ww2"],
  builder: "Ansaldo, Genoa",
  laid: "1930-06-11",
  launched: "1932-08-31",
  commissioned: "1933-08-19",
  fate: "sunk",
  fateText: "Disabled by HMS Unbroken in August 1942; sunk at La Spezia by British and Italian frogmen on the night of 21 June 1944",
  text: "Hit in her first battle, torpedoed twice by submarines, bombed in harbor, and finally sunk by frogmen of her own country and Britain after the Germans had taken her.",
  carried: "Eight 20.3 cm guns, sixteen 10 cm guns, light anti-aircraft guns, eight 53.3 cm torpedo tubes, three seaplanes.",
  log: [
    { d: "1940-07-09", k: "d", t: "Battle of Calabria. Three 15.2 cm shells hit her and jammed her rudder." },
    { d: "1940-11-27", k: "b", t: "Battle of Cape Spartivento (Teulada)." },
    { d: "1941-03-28", k: "b", t: "In the daylight action off Gavdos before the Battle of Cape Matapan.", one: true },
    { d: "1941-08-26", k: "d", t: "Torpedoed by the British submarine HMS Triumph; three months of repairs at Messina." },
    { d: "1941-09", k: "d", t: "Hit by a bomb in an air raid on Messina." },
    { d: "1942-08-13", k: "d", t: "Torpedoed by HMS Unbroken while returning from a sortie against the \"Pedestal\" convoy. She burned and was run aground on the island of Panarea.", one: true },
    { d: "1942-09-15", k: "r", t: "Refloated and towed to Naples, later La Spezia. Never repaired." },
    { d: "1943-09-09", k: "f", t: "Seized by the Germans at La Spezia." },
    { d: "1944-06-21", to: "1944-06-22", k: "f", t: "Sunk by British and Italian frogmen riding \"Chariot\" manned torpedoes." },
    { d: "1949", k: "f", t: "Raised and scrapped.", one: true }
  ],
  losses: [
    { d: "1940-07-09", t: "Shell hits at the Battle of Calabria", killed: "2", wounded: "not found", one: true },
    { d: "1941-08-26", t: "Torpedoed by the British submarine HMS Triumph", killed: "not found", wounded: "not found" },
    { d: "1941-09", t: "Bomb hit at Messina", killed: "some, number not found", wounded: "some, number not found", one: true },
    { d: "1942-08-13", t: "Torpedoed by HMS Unbroken while returning from a sortie against the \"Pedestal\" convoy", killed: "not found", wounded: "not found" }
  ],
  doubt: ["The torpedo hit by HMS Triumph is dated 25 or 26 August 1941."],
  photo: { src: "ships/it-bolzano.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:Italian_cruiser_Bolzano_NH-85912.jpg", alt: "Photograph of the ship Bolzano", caption: "Bolzano dressed with flags." },
  sources: [
    { title: "Italian cruiser Bolzano", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Bolzano" },
    { title: "Bolzano, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_bolzano.htm" },
    { title: "Bolzano (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Bolzano_(incrociatore)" }
  ]
},
{
  id: "it-zara",
  name: "Zara",
  navy: "it",
  type: "heavy-cruiser",
  cls: "it-zara",
  war: ["ww2"],
  builder: "Odero-Terni-Orlando, Muggiano",
  laid: "1929-07-04",
  launched: "1930-04-27",
  commissioned: "1931-10-20",
  fate: "sunk",
  fateText: "Wrecked by British battleships off Cape Matapan and sunk on 29 March 1941",
  text: "Flagship of Rear Admiral Carlo Cattaneo. Sent back at night to help the crippled Pola, she met three British battleships at close range and never fired her main guns.",
  carried: "Eight 20.3 cm guns, sixteen 10 cm guns, light anti-aircraft guns, two or three seaplanes; no torpedo tubes.",
  log: [
    { d: "1939-04-07", to: "1939-04-09", k: "b", t: "Supported the Italian invasion of Albania.", one: true },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria." },
    { d: "1940-11-11", to: "1940-11-12", k: "s", t: "At Taranto during the British attack; not hit.", one: true },
    { d: "1941-03-28", k: "d", t: "Battle of Cape Matapan. At about 22:30 the battleships Warspite, Valiant and Barham opened fire on her with 38.1 cm guns." },
    { d: "1941-03-29", k: "f", t: "Her crew set scuttling charges, and the destroyer HMS Jervis finished her with torpedoes early in the morning." }
  ],
  losses: [
    { d: "1941-03-28", to: "1941-03-29", t: "Battle of Cape Matapan", killed: "782 or 783", wounded: "not found", note: "Out of 1,098 aboard. Among the dead were Rear Admiral Carlo Cattaneo and Captain Luigi Corsi. 279 survivors were taken prisoner." }
  ],
  captains: [
    { name: "Giuseppe Raineri Biscia", from: "1931-10-20", to: "1933-09-27" },
    { name: "Luigi Spalice", from: "1933-09-28", to: "1934-09-15" },
    { name: "Enrico Accorretti", from: "1934-09-16", to: "1935-08-14" },
    { name: "Pellegrino Matteucci", from: "1935-08-15", to: "1937-09-27" },
    { name: "Emilio Ferreri", from: "1937-09-28", to: "1938-10-27" },
    { name: "Antonio Muffone", from: "1938-10-28", to: "1940-03-02" },
    { name: "Luigi Corsi", from: "1940-03-03", to: "1941-03-29", killed: true }
  ],
  doubt: ["The keel date is given as 4 July 1928 or 4 July 1929.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-zara.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:Italian_cruiser_Zara_NH_111457.jpg", alt: "Photograph of the ship Zara", caption: "Zara." },
  sources: [
    { title: "Italian cruiser Zara", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Zara" },
    { title: "Zara, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_zara.htm" },
    { title: "Zara (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Zara_(incrociatore)" }
  ]
},
{
  id: "it-fiume",
  name: "Fiume",
  navy: "it",
  type: "heavy-cruiser",
  cls: "it-zara",
  war: ["ww2"],
  builder: "Stabilimento Tecnico Triestino, Trieste",
  laid: "1929-04-29",
  launched: "1930-04-27",
  commissioned: "1931-11-23",
  fate: "sunk",
  fateText: "Sunk by the guns of British battleships off Cape Matapan on 28 March 1941",
  text: "The first ship hit in the night action off Cape Matapan. HMS Warspite opened fire from less than 3,000 meters, and Fiume was finished in minutes. Of the Italian ships lost there, she had the most dead.",
  carried: "Eight 20.3 cm guns, sixteen 10 cm guns, light anti-aircraft guns, two or three seaplanes; no torpedo tubes.",
  log: [
    { d: "1935-01", k: "s", t: "Tested autogyros from a wooden platform on her stern.", one: true },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria.", one: true },
    { d: "1940-11-11", to: "1940-11-12", k: "s", t: "At Taranto during the British attack; not hit.", one: true },
    { d: "1940-11-27", k: "b", t: "Battle of Cape Spartivento (Teulada).", one: true },
    { d: "1941-03-28", k: "d", t: "Battle of Cape Matapan. Shells of 38.1 cm from Warspite and Valiant tore her apart. She sank at about 23:15." }
  ],
  losses: [
    { d: "1941-03-28", t: "Battle of Cape Matapan", killed: "812 or 813", wounded: "not found", note: "Out of 1,104 aboard. Captain Giorgio Giorgis was among the dead." }
  ],
  captains: [
    { name: "Giorgio Giorgis", to: "1941-03-28", killed: true }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-fiume.jpg", credit: "A. Bernini, Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Regia_Nave_Fiume1.JPG", alt: "Photograph of the ship Fiume", caption: "Fiume at Taranto in 1933.", license: "CC BY-SA 3.0" },
  sources: [
    { title: "Italian cruiser Fiume", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Fiume" },
    { title: "Fiume, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_zara.htm" },
    { title: "Fiume (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Fiume_(incrociatore)" }
  ]
},
{
  id: "it-pola",
  name: "Pola",
  navy: "it",
  type: "heavy-cruiser",
  cls: "it-zara",
  war: ["ww2"],
  builder: "Odero-Terni-Orlando, Livorno",
  laid: "1931-03-17",
  launched: "1931-12-05",
  commissioned: "1932-12-21",
  fate: "sunk",
  fateText: "Stopped by an aerial torpedo off Cape Matapan and sunk by British destroyers on 29 March 1941",
  text: "One torpedo stopped her at dusk, and the ships sent to save her were destroyed around her. The destroyer HMS Jervis took off 258 men who were still aboard, and then she was sunk.",
  carried: "Eight 20.3 cm guns, sixteen 10 cm guns, light anti-aircraft guns, two or three seaplanes; no torpedo tubes.",
  log: [
    { d: "1936-09-03", to: "1936-10-04", k: "s", t: "Off Spain during the civil war.", one: true },
    { d: "1939-04-07", to: "1939-04-09", k: "b", t: "Supported the Italian invasion of Albania.", one: true },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria." },
    { d: "1940-11-27", k: "b", t: "Flagship of the cruisers at the Battle of Cape Spartivento (Teulada)." },
    { d: "1940-12-14", k: "d", t: "Hit by two bombs in an air raid on Naples; repairs until February 1941." },
    { d: "1941-03-28", k: "d", t: "Battle of Cape Matapan. A torpedo from a British carrier aircraft flooded three compartments and cut all power." },
    { d: "1941-03-29", k: "f", t: "Sunk by British destroyers at about 04:00." }
  ],
  losses: [
    { d: "1940-12-14", t: "Bombed at Naples", killed: "55 killed and wounded together", wounded: "not found separately", note: "Italian Wikipedia gives one figure for both.", one: true },
    { d: "1941-03-28", to: "1941-03-29", t: "Battle of Cape Matapan", killed: "328", wounded: "not found", note: "Out of 1,041 aboard. HMS Jervis took off 258 men." }
  ],
  captains: [
    { name: "Pietro Barone", from: "1933-01-01", to: "1934-03-02" },
    { name: "Alberto Lais", from: "1934-03-03", to: "1936-03-14" },
    { name: "Antonio Legnani", from: "1936-03-15", to: "1936-11-17" },
    { name: "Amedeo Nomis di Pollone", from: "1936-11-18", to: "1938-05-31" },
    { name: "Carlo Balsamo di Specchia Normandia", from: "1938-06-01", to: "1938-09-15" },
    { name: "Franco Maugeri", from: "1938-09-16", to: "1939-08-02" },
    { name: "Manlio De Pisa", from: "1939-08-03", to: "1941-03-29" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-pola.jpg", credit: "Italian Navy", url: "https://commons.wikimedia.org/wiki/File:Pola_(incrociatore)_-_foto_ufficiale.jpg", alt: "Photograph of the ship Pola", caption: "Pola." },
  sources: [
    { title: "Italian cruiser Pola", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Pola" },
    { title: "Pola, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_zara.htm" },
    { title: "Pola (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Pola_(incrociatore)" }
  ]
},
{
  id: "it-gorizia",
  name: "Gorizia",
  navy: "it",
  type: "heavy-cruiser",
  cls: "it-zara",
  war: ["ww2"],
  builder: "Odero-Terni-Orlando, Livorno",
  laid: "1930-03-17",
  launched: "1930-12-28",
  commissioned: "1931-12-23",
  fate: "sunk",
  fateText: "Wrecked by American bombs on 10 April 1943; taken by the Germans at La Spezia, attacked there by Allied frogmen in June 1944, and scrapped after the war",
  text: "The only ship of her class not at Cape Matapan. She fought in both battles of Sirte and was wrecked by American bombers in Sardinia.",
  carried: "Eight 20.3 cm guns, sixteen 10 cm guns, light anti-aircraft guns, two or three seaplanes; no torpedo tubes.",
  log: [
    { d: "1936-07", to: "1936-08", k: "s", t: "Took Italians out of Spain at the start of the civil war, then visited Kiel for the Olympic sailing races.", one: true },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria." },
    { d: "1940-11-27", k: "b", t: "Battle of Cape Spartivento (Teulada).", one: true },
    { d: "1941-11-21", k: "d", t: "Damaged by bomb splinters at Messina." },
    { d: "1941-12-17", k: "b", t: "First Battle of Sirte." },
    { d: "1942-03-22", k: "b", t: "Second Battle of Sirte; fired 226 shells.", one: true },
    { d: "1943-04-10", k: "d", t: "Hit by three bombs in the American raid on La Maddalena that sank Trieste." },
    { d: "1943-09-09", k: "f", t: "Seized by the Germans at La Spezia, still under repair." },
    { d: "1944-06-21", to: "1944-06-22", k: "d", t: "Attacked by British and Italian frogmen at La Spezia together with Bolzano.", one: true },
    { d: "1946", k: "f", t: "Scrapped.", one: true }
  ],
  losses: [
    { d: "1941-11-21", t: "Damaged by bomb splinters at Messina", killed: "not found", wounded: "not found" },
    { d: "1943-04-10", t: "Bombed at La Maddalena", killed: "63", wounded: "97", one: true }
  ],
  doubt: ["Navypedia gives 23 December 1932 for her completion and 26 June 1944 for the attack by frogmen; Wikipedia gives 23 December 1931 and 21 to 22 June."],
  photo: { src: "ships/it-gorizia.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:Italian_cruiser_Gorizia.jpg", alt: "Photograph of the ship Gorizia", caption: "Gorizia." },
  sources: [
    { title: "Italian cruiser Gorizia", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Gorizia" },
    { title: "Gorizia, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_zara.htm" },
    { title: "Gorizia (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Gorizia_(incrociatore)" }
  ]
},
{
  id: "it-da-barbiano",
  name: "Alberico da Barbiano",
  navy: "it",
  type: "light-cruiser",
  cls: "it-giussano",
  war: ["ww2"],
  builder: "Ansaldo, Genoa",
  laid: "1928-04-16",
  launched: "1930-08-23",
  commissioned: "1931-06-09",
  fate: "sunk",
  fateText: "Torpedoed by Allied destroyers off Cape Bon, Tunisia, on 13 December 1941",
  text: "Loaded with drums of aviation fuel for Libya, she was hit by torpedoes before her guns could fire, and sank in burning fuel. Rear Admiral Antonino Toscano and her captain were lost.",
  carried: "Eight 15.2 cm guns, six 10 cm guns, light anti-aircraft guns, four 53.3 cm torpedo tubes, two seaplanes.",
  log: [
    { d: "1940-07-09", k: "b", t: "Battle of Calabria." },
    { d: "1940-09-01", to: "1941-03-01", k: "s", t: "Training ship at Pola.", one: true },
    { d: "1941-12-09", k: "b", t: "First attempt to carry fuel to Tripoli; turned back after being seen from the air." },
    { d: "1941-12-13", k: "d", t: "Battle of Cape Bon. The destroyers Sikh, Legion, Maori and the Dutch Isaac Sweers attacked out of the dark close to shore. She capsized and sank at 03:35." }
  ],
  losses: [
    { d: "1941-12-13", t: "Battle of Cape Bon", killed: "534", wounded: "not found", note: "Out of 784 aboard. Among the dead were Rear Admiral Antonino Toscano, his whole staff and Captain Giorgio Rodocanacchi." }
  ],
  captains: [
    { name: "Mario Azzi", from: "1940-05-06", to: "1941-05-01" },
    { name: "Giorgio Rodocanacchi", from: "1941-05-02", to: "1941-12-13", killed: true }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-da-barbiano.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Incrociatore_Alberico_da_Barbiano.jpg", alt: "Photograph of the ship Alberico da Barbiano", caption: "Alberico da Barbiano." },
  sources: [
    { title: "Italian cruiser Alberico da Barbiano", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Alberico_da_Barbiano" },
    { title: "Alberico da Barbiano, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_giussano.htm" },
    { title: "Alberico da Barbiano (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Alberico_da_Barbiano_(incrociatore)" }
  ]
},
{
  id: "it-di-giussano",
  name: "Alberto di Giussano",
  navy: "it",
  type: "light-cruiser",
  cls: "it-giussano",
  war: ["ww2"],
  builder: "Ansaldo, Genoa",
  laid: "1928-03-29",
  launched: "1930-04-27",
  commissioned: "1931-02-05",
  fate: "sunk",
  fateText: "Torpedoed by Allied destroyers off Cape Bon, Tunisia, on 13 December 1941",
  text: "Sunk with her sister Alberico da Barbiano while running fuel to Libya. She fired only three salvos before a torpedo stopped her.",
  carried: "Eight 15.2 cm guns, six 10 cm guns, light anti-aircraft guns, four 53.3 cm torpedo tubes, two seaplanes.",
  log: [
    { d: "1940-07-09", k: "b", t: "Battle of Calabria.", one: true },
    { d: "1940-08", k: "s", t: "Laid mines near Pantelleria." },
    { d: "1941-12-13", k: "d", t: "Battle of Cape Bon. Torpedoed and set on fire; she broke in two and sank at 04:22." }
  ],
  losses: [
    { d: "1941-12-13", t: "Battle of Cape Bon", killed: "283", wounded: "not found", note: "Out of 720 aboard according to English Wikipedia; 520 according to Italian Wikipedia." }
  ],
  captains: [
    { name: "Giuseppe Maroni", from: "1939-04-07", to: "1941-05-05" },
    { name: "Giovanni Marabotto", from: "1941-05-06", to: "1941-12-13" }
  ],
  doubt: ["Wikipedia gives 1 January 1931 as her commissioning date; Navypedia gives 5 February 1931.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-di-giussano.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:RN_Alberto_di_Giussano.jpg", alt: "Photograph of the ship Alberto di Giussano", caption: "Alberto di Giussano in the 1930s." },
  sources: [
    { title: "Italian cruiser Alberto da Giussano", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Alberto_da_Giussano" },
    { title: "Alberto di Giussano, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_giussano.htm" },
    { title: "Alberto di Giussano", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Alberto_di_Giussano" }
  ]
},
{
  id: "it-colleoni",
  name: "Bartolomeo Colleoni",
  navy: "it",
  type: "light-cruiser",
  cls: "it-giussano",
  war: ["ww2"],
  builder: "Ansaldo, Genoa",
  laid: "1928-06-21",
  launched: "1930-12-21",
  commissioned: "1932-02-10",
  fate: "sunk",
  fateText: "Sunk by HMAS Sydney and British destroyers off Cape Spada, Crete, on 19 July 1940",
  text: "Caught north of Crete by the Australian cruiser Sydney. Her captain, Umberto Novaro, died of his wounds in Alexandria and was buried by the British with military honors.",
  carried: "Eight 15.2 cm guns, six 10 cm guns, light anti-aircraft guns, four 53.3 cm torpedo tubes, two seaplanes.",
  log: [
    { d: "1937-01", to: "1937-02", k: "s", t: "Escorted four convoys of troops and supplies to Franco's side in Spain.", one: true },
    { d: "1938-12", to: "1939-10", k: "s", t: "At Shanghai to protect Italian interests." },
    { d: "1940-06-10", k: "s", t: "Laid mines in the Strait of Sicily." },
    { d: "1940-07-09", k: "s", t: "Escorted a convoy to Benghazi during the Battle of Calabria." },
    { d: "1940-07-19", k: "d", t: "Battle of Cape Spada. A shell from HMAS Sydney wrecked her boilers and stopped her. The destroyers Ilex, Hyperion and Havock sank her with torpedoes." }
  ],
  losses: [
    { d: "1940-07-19", t: "Battle of Cape Spada", killed: "121", wounded: "not found", note: "Out of 643 aboard. Captain Umberto Novaro died of his wounds in Alexandria.", one: true }
  ],
  captains: [
    { name: "Umberto Novaro", to: "1940-07-19" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-colleoni.jpg", credit: "Royal Navy official photographer", url: "https://commons.wikimedia.org/wiki/File:The_Sinking_of_Italian_Cruiser_Bartolomeo_Colleoni_by_Hmas_Sydney,_July_1940_A220.jpg", alt: "Photograph of the ship Bartolomeo Colleoni", caption: "Bartolomeo Colleoni on fire and stopped off Cape Spada, 19 July 1940." },
  sources: [
    { title: "Italian cruiser Bartolomeo Colleoni", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Bartolomeo_Colleoni" },
    { title: "Bartolomeo Colleoni, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_giussano.htm" },
    { title: "Bartolomeo Colleoni (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Bartolomeo_Colleoni_(incrociatore)" }
  ]
},
{
  id: "it-bande-nere",
  name: "Giovanni delle Bande Nere",
  navy: "it",
  type: "light-cruiser",
  cls: "it-giussano",
  war: ["ww2"],
  builder: "Castellammare di Stabia navy yard",
  laid: "1928-10-31",
  launched: "1930-04-27",
  commissioned: "1931-04",
  fate: "sunk",
  fateText: "Torpedoed by the British submarine HMS Urge off Stromboli on 1 April 1942",
  text: "She escaped from Cape Spada after hitting HMAS Sydney, and hit HMS Cleopatra at the Second Battle of Sirte. A submarine sank her while she was on the way to a shipyard to repair storm damage.",
  carried: "Eight 15.2 cm guns, six 10 cm guns, light anti-aircraft guns, four 53.3 cm torpedo tubes, mines, two seaplanes.",
  log: [
    { d: "1940-07-19", k: "d", t: "Battle of Cape Spada. Hit twice by HMAS Sydney, which she hit once in return." },
    { d: "1941-02-25", k: "s", t: "Escorted the convoy on which her sister ship Armando Diaz was lost.", one: true },
    { d: "1941-06", k: "s", t: "Laid a minefield off Tripoli.", one: true },
    { d: "1942-03-22", k: "b", t: "Second Battle of Sirte. She hit the British cruiser Cleopatra." },
    { d: "1942-03-23", k: "d", t: "Damaged in a severe storm on the way home.", one: true },
    { d: "1942-04-01", k: "d", t: "Torpedoed by HMS Urge 11 miles from Stromboli. She broke in two and sank quickly." },
    { d: "2019-03-09", k: "s", t: "The Italian Navy announced that the minesweeper Vieste had found the wreck." }
  ],
  losses: [
    { d: "1940-07-19", t: "Battle of Cape Spada", killed: "8", wounded: "16" },
    { d: "1942-04-01", t: "Torpedoed by HMS Urge", killed: "381, or 287 by another account", wounded: "not found", note: "Out of 507 aboard.", one: true }
  ],
  captains: [
    { name: "Franco Maugeri", from: "1939-08-03", to: "1940-11-16" },
    { name: "Giorgio Blasetti", from: "1940-11-17", to: "1940-11-27" },
    { name: "Roberto Caruel", from: "1940-11-28", to: "1941-01-16" },
    { name: "Mario Azzi", from: "1941-01-17", to: "1941-02-09" },
    { name: "Sesto Sestini", from: "1941-02-10", to: "1941-07-09" },
    { name: "Enrico Mirti della Valle", from: "1941-07-10", to: "1941-08-07" },
    { name: "Vittore Raccanelli", from: "1941-08-08", to: "1941-09-22", acting: true },
    { name: "Giorgio Rodocanacchi", from: "1941-09-23", to: "1941-10-19" },
    { name: "Ludovico Sitta", from: "1941-10-20", to: "1942-04-01" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-bande-nere.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Bande_Nere_2_(cropped).jpg", alt: "Photograph of the ship Giovanni delle Bande Nere", caption: "Giovanni delle Bande Nere, about 1933." },
  sources: [
    { title: "Italian cruiser Giovanni delle Bande Nere", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Giovanni_delle_Bande_Nere" },
    { title: "Giovanni delle Bande Nere, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_giussano.htm" },
    { title: "Giovanni delle Bande Nere (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Giovanni_delle_Bande_Nere_(incrociatore)" }
  ]
},
{
  id: "it-diaz",
  name: "Armando Diaz",
  navy: "it",
  type: "light-cruiser",
  cls: "it-cadorna",
  war: ["ww2"],
  builder: "Odero-Terni-Orlando, Muggiano",
  laid: "1930-07-28",
  launched: "1932-07-10",
  commissioned: "1933-04-29",
  fate: "sunk",
  fateText: "Torpedoed by the British submarine HMS Upright off the Kerkennah Islands, Tunisia, on 25 February 1941",
  text: "Named after the general who won at Vittorio Veneto. Torpedoed at night while covering a convoy to Tripoli, she sank in six minutes with three quarters of her crew.",
  carried: "Eight 15.2 cm guns, six 10 cm guns, light anti-aircraft guns, four 53.3 cm torpedo tubes, two seaplanes.",
  log: [
    { d: "1934-09", to: "1935-02", k: "s", t: "Cruise to Australia and New Zealand.", one: true },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria." },
    { d: "1940-12", to: "1941-01", k: "s", t: "Protected the sea route to Albania.", one: true },
    { d: "1941-02-25", k: "d", t: "Torpedoed at 03:43 by HMS Upright." }
  ],
  losses: [
    { d: "1941-02-25", t: "Torpedoed by HMS Upright", killed: "464, or about 500 by another account", wounded: "not found", note: "Out of 611 aboard, or 633 in the second account. Captain Francesco Mazzola was among the dead.", one: true }
  ],
  captains: [
    { name: "Francesco Mazzola", from: "1939-11-21", to: "1941-02-25", killed: true }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-diaz.jpg", credit: "Allan C. Green", url: "https://commons.wikimedia.org/wiki/File:Armando_Diaz_AllenGren3.jpg", alt: "Photograph of the ship Armando Diaz", caption: "Armando Diaz in Australia, 1934 or 1935." },
  sources: [
    { title: "Italian cruiser Armando Diaz", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Armando_Diaz" },
    { title: "Armando Diaz, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_cadorna.htm" },
    { title: "Armando Diaz (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Armando_Diaz_(incrociatore)" }
  ]
},
{
  id: "it-cadorna",
  name: "Luigi Cadorna",
  navy: "it",
  type: "light-cruiser",
  cls: "it-cadorna",
  war: ["ww2"],
  builder: "Cantieri Riuniti dell'Adriatico, Trieste",
  laid: "1930-09-19",
  launched: "1931-09-30",
  commissioned: "1933-08-11",
  fate: "scrapped",
  fateText: "Struck from the list in May 1951 and scrapped",
  text: "The only one of the first six Italian light cruisers to survive the war. She laid mines, carried fuel to Libya and trained crews.",
  carried: "Eight 15.2 cm guns, six 10 cm guns, light anti-aircraft guns, four 53.3 cm torpedo tubes, mines, two seaplanes.",
  log: [
    { d: "1939-04", k: "b", t: "Took part in the occupation of Albania.", one: true },
    { d: "1940-06-09", k: "s", t: "Laid mines near Lampedusa.", one: true },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria.", one: true },
    { d: "1941-11", to: "1941-12", k: "s", t: "Carried fuel and ammunition to Libya.", one: true },
    { d: "1942-01", k: "s", t: "Training ship at Pola.", one: true },
    { d: "1943-08", k: "s", t: "Laid mines in the Gulf of Taranto." },
    { d: "1943-09-09", k: "s", t: "Sailed from Taranto to Malta under the armistice." },
    { d: "1947", k: "s", t: "Training ship." },
    { d: "1951-05", k: "f", t: "Struck from the navy list and scrapped.", one: true }
  ],
  captains: [
    { name: "Augusto Mengotti", from: "1933-08-11", to: "1934-02-27" },
    { name: "Ettore Sportiello", from: "1934-02-28", to: "1935-11-27" },
    { name: "Gino Pavesi", from: "1935-12-04", to: "1937-01-25" },
    { name: "Salvatore Toscano", from: "1937-01-26", to: "1937-04-03" },
    { name: "Alfredo Grillo", from: "1937-04-12", to: "1938-06-01" },
    { name: "Francesco Baldizzone", from: "1938-06-02", to: "1938-10-24" },
    { name: "Enrico Baroni", from: "1939-01-01", to: "1939-03-19" },
    { name: "Romolo Polacchini", from: "1939-03-20", to: "1940-08-31" },
    { name: "Giuseppe Maroni", from: "1941-02-13", to: "1941-02-25" },
    { name: "Leone Riccati di Ceva", from: "1941-02-26", to: "1943-02-24" },
    { name: "Luigi Lombardi di Lomborgo", from: "1943-02-25", to: "1943-08-07" },
    { name: "Paolo Mengarini", from: "1943-08-08", to: "1944-02-29" },
    { name: "Francesco Camicia", from: "1944-09-02", to: "1945-05-23" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-cadorna.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:Italian_light_cruiser_Luigi_Cadorna_surrendering_at_Malta_on_9_September_1943.jpg", alt: "Photograph of the ship Luigi Cadorna", caption: "Luigi Cadorna arriving at Malta under the armistice, September 1943." },
  sources: [
    { title: "Italian cruiser Luigi Cadorna", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Luigi_Cadorna" },
    { title: "Luigi Cadorna, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_cadorna.htm" },
    { title: "Luigi Cadorna (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Luigi_Cadorna_(incrociatore)" }
  ]
},
{
  id: "it-montecuccoli",
  name: "Raimondo Montecuccoli",
  navy: "it",
  type: "light-cruiser",
  cls: "it-montecuccoli",
  war: ["ww2"],
  builder: "Ansaldo, Genoa",
  laid: "1931-10-01",
  launched: "1934-08-02",
  commissioned: "1935-06-30",
  fate: "scrapped",
  fateText: "Struck from the list on 1 June 1964 and scrapped",
  text: "She led the attack on the \"Harpoon\" convoy near Pantelleria in June 1942, one of the few clear Italian successes at sea, and lost 44 men in the American raid on Naples that December.",
  carried: "Eight 15.2 cm guns, six 10 cm guns, eight 3.7 cm guns, light anti-aircraft guns, four 53.3 cm torpedo tubes, mines, two seaplanes.",
  log: [
    { d: "1937", to: "1938-11", k: "s", t: "In the Far East to protect Italians in China; visited Australia in 1938." },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria." },
    { d: "1940-12", k: "b", t: "Shelled Greek positions north of Corfu." },
    { d: "1941-04", k: "s", t: "Laid mines off Cape Bon.", one: true },
    { d: "1942-06-15", k: "b", t: "Battle of Pantelleria. With Eugenio di Savoia, attacked the \"Harpoon\" convoy to Malta and its escort." },
    { d: "1942-12-04", k: "d", t: "Hit by an American bomb at Naples that destroyed one funnel; seven months of repairs." },
    { d: "1943-08-04", k: "b", t: "Raid toward Palermo with Eugenio di Savoia; fired on small Allied vessels.", one: true },
    { d: "1943-09-09", k: "b", t: "With the fleet when Roma was sunk; went to Malta.", one: true },
    { d: "1947", k: "s", t: "Training ship for cadets.", one: true },
    { d: "1964-06-01", k: "f", t: "Struck from the navy list and scrapped." }
  ],
  losses: [
    { d: "1942-12-04", t: "Bombed at Naples", killed: "44", wounded: "36" }
  ],
  captains: [
    { name: "Franco Zannoni", from: "1940-04-28", to: "1940-10-24" },
    { name: "Arturo Solari", from: "1940-10-25", to: "1943-01-20" },
    { name: "Carlo Unger di Löwenberg", from: "1943-01-21", to: "1943-05-16", acting: true },
    { name: "Ubaldino Mori Ubaldini", from: "1943-05-17", to: "1944-08-21" },
    { name: "Luigi Cei Martini", from: "1944-08-22", to: "1945" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-montecuccoli.jpg", credit: "Allan C. Green, State Library of Victoria", url: "https://commons.wikimedia.org/wiki/File:Italian_cruiser_Raimondo_Montecuccoli_by_Allan_C._Green.jpg", alt: "Photograph of the ship Raimondo Montecuccoli", caption: "Raimondo Montecuccoli in Australia, 1938." },
  sources: [
    { title: "Italian cruiser Raimondo Montecuccoli", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Raimondo_Montecuccoli" },
    { title: "Raimondo Montecuccoli, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_montecuccoli.htm" },
    { title: "Raimondo Montecuccoli (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Raimondo_Montecuccoli_(incrociatore)" }
  ]
},
{
  id: "it-attendolo",
  name: "Muzio Attendolo",
  navy: "it",
  type: "light-cruiser",
  cls: "it-montecuccoli",
  war: ["ww2"],
  builder: "Cantieri Riuniti dell'Adriatico, Trieste",
  laid: "1931-04-10",
  launched: "1934-09-09",
  commissioned: "1935-08-07",
  fate: "sunk",
  fateText: "Sunk at Naples by American bombers on 4 December 1942",
  text: "A submarine blew off her bow in August 1942. Her repairs at Naples were nearly complete when American B-24 bombers sank her on the feast of Saint Barbara, patron of Italian sailors.",
  carried: "Eight 15.2 cm guns, six 10 cm guns, eight 3.7 cm guns, light anti-aircraft guns, four 53.3 cm torpedo tubes, mines, two seaplanes.",
  log: [
    { d: "1936", k: "s", t: "Off Spain to protect Italians at the start of the civil war." },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria.", one: true },
    { d: "1941-04", k: "s", t: "Laid mines off Cape Bon.", one: true },
    { d: "1942-08-13", k: "d", t: "Torpedoed by HMS Unbroken, which also hit Bolzano. Her bow broke off; she reached Messina." },
    { d: "1942-12-04", k: "d", t: "Hit by one or two bombs at Naples. She burned and capsized during the night." }
  ],
  losses: [
    { d: "1942-08-13", t: "Torpedoed by HMS Unbroken", killed: "not found", wounded: "not found" },
    { d: "1942-12-04", t: "Sunk by bombs at Naples", killed: "188", wounded: "46", note: "Among the dead were Captain Mario Schiavuta and the executive officer, Commander Ugo Mazzola. English Wikipedia gives 188 as the lowest total for the three cruisers hit that day.", one: true }
  ],
  captains: [
    { name: "Manlio Tarantini", from: "1936" },
    { name: "Federico Martinengo", from: "1938-05-29", to: "1940-12-09" },
    { name: "Giorgio Conti", from: "1940-12-10", to: "1941-08-01" },
    { name: "Mario Schiavuta", from: "1941-08-02", to: "1942-12-04", killed: true }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-attendolo.jpg", credit: "Italian Navy", url: "https://commons.wikimedia.org/wiki/File:Incrociatore_Muzio_Attendolo.jpg", alt: "Photograph of the ship Muzio Attendolo", caption: "Muzio Attendolo." },
  sources: [
    { title: "Italian cruiser Muzio Attendolo", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Muzio_Attendolo" },
    { title: "Muzio Attendolo, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_montecuccoli.htm" },
    { title: "Muzio Attendolo (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Muzio_Attendolo_(incrociatore)" }
  ]
},
{
  id: "it-duca-daosta",
  name: "Emanuele Filiberto Duca d'Aosta",
  navy: "it",
  type: "light-cruiser",
  cls: "it-aosta",
  war: ["ww2"],
  builder: "Odero-Terni-Orlando, Livorno",
  laid: "1932-10-29",
  launched: "1934-04-22",
  commissioned: "1935-07-13",
  fate: "seized",
  fateText: "Given to the Soviet Union in March 1949 as Kerch; struck from the list in 1959 and scrapped",
  text: "She came through the whole war without serious damage, patrolled the South Atlantic for the Allies after the armistice, and ended her days in the Soviet Black Sea Fleet.",
  carried: "Eight 15.2 cm guns, six 10 cm guns, eight 3.7 cm guns, light anti-aircraft guns, six 53.3 cm torpedo tubes, mines, two or three seaplanes.",
  log: [
    { d: "1937-02", k: "b", t: "Shelled Valencia during the Spanish Civil War.", one: true },
    { d: "1938-11", to: "1939-03", k: "s", t: "Began a voyage around the world with Eugenio di Savoia; cut short after South America.", one: true },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria.", one: true },
    { d: "1940-12-18", k: "b", t: "Shelled Greek positions near Corfu.", one: true },
    { d: "1941-04", k: "s", t: "Laid mines off Cape Bon.", one: true },
    { d: "1941-12-17", k: "b", t: "With the covering force at the First Battle of Sirte." },
    { d: "1942-06-15", k: "b", t: "Sailed with the battle fleet against the \"Vigorous\" convoy." },
    { d: "1943-08", k: "b", t: "Attempted raid on the Allies at Palermo." },
    { d: "1943-11", to: "1944-02", k: "s", t: "Patrolled the South Atlantic from Freetown against German blockade runners." },
    { d: "1949-03-02", k: "f", t: "Handed to the Soviet Union and renamed Kerch." },
    { d: "1959-02-20", k: "f", t: "Struck from the Soviet navy list and scrapped." }
  ],
  captains: [
    { name: "Francesco Rogadeo", from: "1939-09-06", to: "1942-02-25" },
    { name: "Luciano Bigi", from: "1942-02-26", to: "1943-03-15" },
    { name: "Temistocle D'Aloia", from: "1943-03-16", to: "1944-04-17" },
    { name: "Ludovico Sitta", from: "1944-04-18", to: "1945" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-duca-daosta.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Duca_d'Aosta_1948.jpg", alt: "Photograph of the ship Emanuele Filiberto Duca d'Aosta", caption: "Emanuele Filiberto Duca d'Aosta in 1948, before she was handed over." },
  sources: [
    { title: "Italian cruiser Emanuele Filiberto Duca d'Aosta", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Emanuele_Filiberto_Duca_d'Aosta" },
    { title: "Emanuele Filiberto Duca d'Aosta, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_duca_daosta.htm" },
    { title: "Emanuele Filiberto Duca d'Aosta (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Emanuele_Filiberto_Duca_d'Aosta_(incrociatore)" }
  ]
},
{
  id: "it-eugenio-di-savoia",
  name: "Eugenio di Savoia",
  navy: "it",
  type: "light-cruiser",
  cls: "it-aosta",
  war: ["ww2"],
  builder: "Ansaldo, Genoa",
  laid: "1933-07-06",
  launched: "1935-03-16",
  commissioned: "1936-01-16",
  fate: "seized",
  fateText: "Given to Greece as Elli, 1950 to 1951; decommissioned in 1965 and scrapped in 1973",
  text: "Flagship at the Battle of Pantelleria in June 1942, where the Italians broke up a convoy to Malta. After the war she became the Greek cruiser Elli.",
  carried: "Eight 15.2 cm guns, six 10 cm guns, eight 3.7 cm guns, light anti-aircraft guns, six 53.3 cm torpedo tubes, mines, two seaplanes.",
  log: [
    { d: "1937-02-14", k: "b", t: "Shelled Barcelona during the Spanish Civil War; 18 people were killed.", one: true },
    { d: "1938-11", to: "1939-03", k: "s", t: "Began a voyage around the world with Duca d'Aosta; cut short after South America.", one: true },
    { d: "1940-07-09", k: "b", t: "Battle of Calabria.", one: true },
    { d: "1941-04", k: "s", t: "Laid mines off Cape Bon.", one: true },
    { d: "1942-06-15", k: "b", t: "Battle of Pantelleria. She crippled the British destroyer Bedouin, which an aircraft then sank.", one: true },
    { d: "1942-12-04", k: "d", t: "Damaged by a near miss in the American raid on Naples; 40 days of repairs." },
    { d: "1943-08-04", k: "b", t: "Raid toward Palermo with Raimondo Montecuccoli.", one: true },
    { d: "1943-09-09", k: "b", t: "With the fleet when Roma was sunk; went to Malta.", one: true },
    { d: "1951-06", k: "f", t: "Entered the Greek Navy as Elli." }
  ],
  losses: [
    { d: "1942-12-04", t: "Near miss at Naples", killed: "17", wounded: "46" }
  ],
  captains: [
    { name: "Carlo De Angelis", from: "1938-08-16", to: "1941-02-20" },
    { name: "Giuseppe Lubrano di Negozio", from: "1941-02-21", to: "1942-01-05" },
    { name: "Carlo Resio", from: "1942-01-06", to: "1942-02-10", acting: true },
    { name: "Franco Zannoni", from: "1942-02-11", to: "1942-10-31" },
    { name: "Pietro Sandrelli", from: "1942-11-01", to: "1943-04-16" },
    { name: "Ferrante Capponi", from: "1943-04-17", to: "1943-09-03" },
    { name: "Carlo Tallarigo", from: "1943-09-04", to: "1944-07-09" },
    { name: "Renato Lucchesini", from: "1944-07-10", to: "1944-08-16" },
    { name: "Francesco Camicia", from: "1944-08-17", to: "1945" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-eugenio-di-savoia.jpg", credit: "Italian Navy", url: "https://commons.wikimedia.org/wiki/File:Destructor_italià_Eugenio_di_Savoia.jpg", alt: "Photograph of the ship Eugenio di Savoia", caption: "Eugenio di Savoia." },
  sources: [
    { title: "Italian cruiser Eugenio di Savoia", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Eugenio_di_Savoia" },
    { title: "Eugenio di Savoia, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_duca_daosta.htm" },
    { title: "Eugenio di Savoia (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Eugenio_di_Savoia_(incrociatore)" }
  ]
},
{
  id: "it-duca-degli-abruzzi",
  name: "Luigi di Savoia Duca degli Abruzzi",
  navy: "it",
  type: "light-cruiser",
  cls: "it-abruzzi",
  war: ["ww2"],
  builder: "Odero-Terni-Orlando, Muggiano",
  laid: "1933-12-28",
  launched: "1936-04-21",
  commissioned: "1937-12-01",
  fate: "scrapped",
  fateText: "Struck from the list in 1961 and scrapped in 1972",
  text: "She fired among the first shots of the Battle of Calabria, sailed at Matapan, and in 1954 carried the flag of the squadron that brought Trieste back to Italy.",
  carried: "Ten 15.2 cm guns, eight 10 cm guns, eight 3.7 cm guns, light anti-aircraft guns, six 53.3 cm torpedo tubes, mines, up to four seaplanes.",
  log: [
    { d: "1940-07-09", k: "b", t: "Battle of Calabria; among the first Italian ships to open fire.", one: true },
    { d: "1941-03-04", k: "b", t: "Shelled the coast road and a bridge at Borsh in Albania to slow the Greek army." },
    { d: "1941-03-28", k: "b", t: "With the fleet at the Battle of Cape Matapan." },
    { d: "1941-11-22", k: "d", t: "Hit in the stern by a torpedo from a British aircraft while covering a convoy. She reached Messina.", one: true },
    { d: "1943-10", to: "1944-04", k: "s", t: "Patrolled the South Atlantic for the Allies.", one: true },
    { d: "1954-10-26", k: "s", t: "Flagship of the ships that entered Trieste when the city returned to Italy." },
    { d: "1961", k: "f", t: "Struck from the navy list; scrapped in 1972." }
  ],
  losses: [
    { d: "1941-11-22", t: "Hit in the stern by a torpedo from a British aircraft while covering a convoy", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Pietro Parenti", from: "1938-10-17", to: "1940-12-14" },
    { name: "Onorato Brugnoli", from: "1940-12-15", to: "1941-01-05" },
    { name: "Vittorio Bacigalupi", from: "1941-01-06", to: "1941-04-21" },
    { name: "Franco Zannoni", from: "1941-04-22", to: "1942-01-27" },
    { name: "Umberto Rouselle", from: "1942-01-28", to: "1942-05-04" },
    { name: "Giovanni Viansino", from: "1942-05-05", to: "1942-11-15" },
    { name: "Alberto Battaglia", from: "1942-11-16", to: "1944-03-21" }
  ],
  doubt: ["English Wikipedia dates the torpedo hit to November 1942. Every other source used here, and the history of the convoy, puts it in November 1941.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-duca-degli-abruzzi.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Duca-degli-Abruzzi.jpg", alt: "Photograph of the ship Luigi di Savoia Duca degli Abruzzi", caption: "Duca degli Abruzzi during her trials in 1938." },
  sources: [
    { title: "Italian cruiser Luigi di Savoia Duca degli Abruzzi", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Luigi_di_Savoia_Duca_degli_Abruzzi" },
    { title: "Luigi di Savoia Duca degli Abruzzi, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_abruzzi.htm" },
    { title: "Luigi di Savoia Duca degli Abruzzi (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Luigi_di_Savoia_Duca_degli_Abruzzi_(incrociatore)" }
  ]
},
{
  id: "it-garibaldi-1936",
  name: "Giuseppe Garibaldi (1936)",
  navy: "it",
  type: "light-cruiser",
  cls: "it-abruzzi",
  war: ["ww2"],
  builder: "Cantieri Riuniti dell'Adriatico, Trieste",
  laid: "1933-12-28",
  launched: "1936-04-21",
  commissioned: "1937-12-20",
  fate: "scrapped",
  fateText: "Rebuilt as a missile cruiser from 1957 to 1961, struck from the list in 1976 and scrapped",
  text: "She fought from Calabria to the convoy battles of 1942, and was rebuilt after the war as the first European cruiser with guided missiles.",
  carried: "Ten 15.2 cm guns, eight 10 cm guns, eight 3.7 cm guns, light anti-aircraft guns, six 53.3 cm torpedo tubes, mines, up to four seaplanes.",
  log: [
    { d: "1940-07-09", k: "b", t: "Battle of Calabria; among the first Italian ships to open fire." },
    { d: "1940-11-11", to: "1940-11-12", k: "s", t: "At Taranto during the British attack; not hit." },
    { d: "1941-03-04", k: "b", t: "Shelled the coast road and a bridge at Borsh in Albania to slow the Greek army." },
    { d: "1941-03-28", k: "b", t: "With the fleet at the Battle of Cape Matapan." },
    { d: "1941-07-28", k: "d", t: "Torpedoed by the British submarine HMS Upholder near the island of Marettimo. She took in 700 metric tons of water; four months of repairs." },
    { d: "1941-12-17", k: "s", t: "With the force covering the convoys at the time of the First Battle of Sirte.", one: true },
    { d: "1942-06-15", k: "b", t: "Sailed with the battle fleet against the \"Vigorous\" convoy.", one: true },
    { d: "1943-01-31", k: "d", t: "Hit by bomb splinters in an air raid on Messina.", one: true },
    { d: "1944-03", k: "s", t: "Patrolled the central Atlantic for the Allies against German blockade runners; back at Taranto on 3 April.", one: true },
    { d: "1957", to: "1961", k: "r", t: "Rebuilt as a cruiser with guided missiles." },
    { d: "1976-11", k: "f", t: "Struck from the navy list.", one: true }
  ],
  losses: [
    { d: "1941-07-28", t: "Torpedoed by the British submarine HMS Upholder near the island of Marettimo", killed: "not found", wounded: "not found" },
    { d: "1943-01-31", t: "Bomb splinters at Messina", killed: "some, number not found", wounded: "not found", one: true }
  ],
  captains: [
    { name: "Stanislao Caraciotti", from: "1940", to: "1941" }
  ],
  doubt: ["Commissioning is given as 1 or 20 December 1937, and the torpedo hit as 27 or 28 July 1941.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-garibaldi-1936.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:RN_Garibaldi_1938.jpg", alt: "Photograph of the ship Giuseppe Garibaldi (1936)", caption: "Giuseppe Garibaldi in 1938." },
  sources: [
    { title: "Italian cruiser Giuseppe Garibaldi (1936)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Giuseppe_Garibaldi_(1936)" },
    { title: "Giuseppe Garibaldi, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_abruzzi.htm" },
    { title: "Giuseppe Garibaldi (incrociatore 1936)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Giuseppe_Garibaldi_(incrociatore_1936)" }
  ]
},
{
  id: "it-attilio-regolo",
  name: "Attilio Regolo",
  navy: "it",
  type: "light-cruiser",
  cls: "it-romani",
  war: ["ww2"],
  builder: "Odero-Terni-Orlando, Livorno",
  laid: "1939-09-28",
  launched: "1940-08-28",
  commissioned: "1942-05-14",
  fate: "seized",
  fateText: "Given to France in 1948 as Châteaurenault; taken out of service in 1961 and later scrapped",
  text: "A submarine blew off her bow after one of her first missions; she received the bow of an unfinished sister. In September 1943 she helped to save the survivors of Roma and took them to Spain.",
  carried: "Eight 13.5 cm guns, eight 3.7 cm guns, eight 2 cm guns, eight 53.3 cm torpedo tubes, mines.",
  log: [
    { d: "1942-11-07", k: "d", t: "Torpedoed by the British submarine HMS Unruffled after laying mines. Her bow was blown off, and she was towed to Palermo." },
    { d: "1942-12", to: "1943", k: "r", t: "Repaired at La Spezia with the bow of her sister ship Caio Mario.", one: true },
    { d: "1943-09-09", k: "b", t: "Rescued survivors of the battleship Roma." },
    { d: "1943-09-10", k: "s", t: "Reached Port Mahon in the Balearic Islands and was interned by Spain." },
    { d: "1945-01-23", k: "s", t: "Returned to Taranto.", one: true },
    { d: "1948-07", k: "f", t: "Handed to France as Châteaurenault.", one: true }
  ],
  losses: [
    { d: "1942-11-07", t: "Torpedoed by the British submarine HMS Unruffled after laying mines", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Pietro Sandrelli", from: "1942-05-14", to: "1942-10-10" },
    { name: "Umberto Del Grande", from: "1942-10-11", to: "1943-01-31" },
    { name: "Marco Notarbartolo di Sciara", from: "1943-05-18", to: "1945-07-03" }
  ],
  doubt: ["Wikipedia gives August 1942 in one place and May 1942 in another for her commissioning.", "The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-attilio-regolo.jpg", credit: "Italian Navy", url: "https://commons.wikimedia.org/wiki/File:RN_Attilio_Regolo_-_foto_ufficiale.png", alt: "Photograph of the ship Attilio Regolo", caption: "Attilio Regolo in camouflage paint, 1942." },
  sources: [
    { title: "Italian cruiser Attilio Regolo", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Attilio_Regolo" },
    { title: "Attilio Regolo, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_regolo.htm" },
    { title: "Attilio Regolo (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Attilio_Regolo_(incrociatore)" }
  ]
},
{
  id: "it-scipione-africano",
  name: "Scipione Africano",
  navy: "it",
  type: "light-cruiser",
  cls: "it-romani",
  war: ["ww2"],
  builder: "Odero-Terni-Orlando, Livorno",
  laid: "1939-09-28",
  launched: "1941-01-12",
  commissioned: "1943-04-23",
  fate: "seized",
  fateText: "Given to France in August 1948 as Guichen; struck from the list in 1976 and scrapped",
  text: "Fast, new and fitted with Italian radar, she fought her way through the Strait of Messina at night against British torpedo boats in July 1943.",
  carried: "Eight 13.5 cm guns, eight 3.7 cm guns, eight 2 cm guns, eight 53.3 cm torpedo tubes, mines.",
  log: [
    { d: "1943-07-17", k: "b", t: "Operation Scylla. Passing the Strait of Messina at high speed at night, she fought four British torpedo boats and sank one." },
    { d: "1943-08-04", to: "1943-08-17", k: "s", t: "Laid four minefields in the gulfs of Taranto and Squillace." },
    { d: "1943-09-09", to: "1943-09-10", k: "s", t: "Sent to Pescara for the king and the government, then escorted the ship that carried them to Brindisi." },
    { d: "1943-09-29", k: "s", t: "Took Marshal Badoglio to Malta to sign the long armistice." },
    { d: "1948-08", k: "f", t: "Handed to France as Guichen." }
  ],
  losses: [
    { d: "1943-07-17", t: "Night action in the Strait of Messina", killed: "none found", wounded: "2", note: "Twelve men of the sunken British boat were killed.", one: true }
  ],
  captains: [
    { name: "Ernesto De Pellegrini Dai Coi", from: "1943-05-06", to: "1944-03-21" },
    { name: "Libero Chimenti", from: "1944-03-22", to: "1945-01-31" },
    { name: "Riccardo Imperiali di Francavilla", from: "1945-02-01", to: "1945-03-21" },
    { name: "Emilio Francardi", from: "1945-03-22", to: "1945-08-31" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-scipione-africano.jpg", credit: "Unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Scipione_Africano_alla_fonda.jpg", alt: "Photograph of the ship Scipione Africano", caption: "Scipione Africano at anchor in May 1944." },
  sources: [
    { title: "Italian cruiser Scipione Africano", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Scipione_Africano" },
    { title: "Scipione Africano, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_regolo.htm" },
    { title: "Scipione Africano (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Scipione_Africano_(incrociatore)" }
  ]
},
{
  id: "it-pompeo-magno",
  name: "Pompeo Magno",
  navy: "it",
  type: "light-cruiser",
  cls: "it-romani",
  war: ["ww2"],
  builder: "Cantieri Navali Riuniti, Ancona",
  laid: "1939-09-23",
  launched: "1941-08-24",
  commissioned: "1943-06-04",
  fate: "scrapped",
  fateText: "Rebuilt as the destroyer leader San Giorgio, a training ship from the 1960s; scrapped in 1980",
  text: "She served only three months before the armistice. Rebuilt after the war as San Giorgio, she was the last of her class in Italian service.",
  carried: "Eight 13.5 cm guns, eight 3.7 cm guns, eight 2 cm guns, eight 53.3 cm torpedo tubes, mines.",
  log: [
    { d: "1943-07-12", to: "1943-07-13", k: "b", t: "Night action with British torpedo boats in the Strait of Messina." },
    { d: "1943-09-09", k: "s", t: "Sailed from Taranto to Malta under the armistice.", one: true },
    { d: "1951", to: "1955", k: "r", t: "Rebuilt as the destroyer leader San Giorgio.", one: true },
    { d: "1980", k: "f", t: "Scrapped." }
  ],
  photo: { src: "ships/it-pompeo-magno.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:Italian_cruiser_Pompeo_Magno_surrendering_at_Malta_on_9_September_1943.jpg", alt: "Photograph of the ship Pompeo Magno", caption: "Pompeo Magno arriving at Malta under the armistice, September 1943." },
  sources: [
    { title: "Italian cruiser Pompeo Magno", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Pompeo_Magno" },
    { title: "Pompeo Magno, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_regolo.htm" },
    { title: "Classe Capitani Romani", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Classe_Capitani_Romani" }
  ]
},
{
  id: "it-bari",
  name: "Bari (ex Pillau)",
  navy: "it",
  type: "light-cruiser",
  cls: "it-bari",
  war: ["ww2"],
  builder: "Schichau, Danzig",
  laid: "1913-04-12",
  launched: "1914-04-11",
  commissioned: "1924-01-21",
  fate: "sunk",
  fateText: "Bombed by American aircraft at Livorno on 28 June 1943; the wreck was scrapped by 1948",
  text: "She was ordered by Russia, fought for Germany at Jutland as Pillau, and was sunk under the Italian flag. This page covers her Italian years; her German years are on the page of Pillau.",
  carried: "Eight 15 cm guns, 7.6 cm anti-aircraft guns, light anti-aircraft guns, 120 mines.",
  log: [
    { d: "1920-07-20", k: "s", t: "Handed to Italy at Cherbourg." },
    { d: "1925-08", k: "d", t: "Ran aground off Palermo; refloated on 20 September." },
    { d: "1935", to: "1938-05", k: "s", t: "Stationed in the Red Sea." },
    { d: "1941-05", k: "s", t: "Flagship of the force that occupied Corfu, Cephalonia and the other Ionian Islands after the fall of Greece.", one: true },
    { d: "1942-11", k: "b", t: "Took part in the landing at Bastia when Italy occupied Corsica." },
    { d: "1943-06-28", k: "d", t: "Hit by American bombs at Livorno. She sank two days later in shallow water." },
    { d: "1948", k: "f", t: "The wreck was raised and scrapped." }
  ],
  losses: [
    { d: "1925-08", t: "Ran aground off Palermo", killed: "not found", wounded: "not found" },
    { d: "1943-06-28", t: "Hit by American bombs at Livorno", killed: "not found", wounded: "not found" }
  ],
  captains: [
    { name: "Diego Pardo", from: "1935" }
  ],
  doubt: ["The names and dates of her commanding officers come from one source, the Italian Wikipedia."],
  photo: { src: "ships/it-bari.jpg", credit: "Italian postcard", url: "https://commons.wikimedia.org/wiki/File:RN_Bari9.jpg", alt: "Photograph of the ship Bari (ex Pillau)", caption: "Bari passing the canal at Taranto, 1920s." },
  sources: [
    { title: "Italian cruiser Bari", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Bari" },
    { title: "Bari, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_bari.htm" },
    { title: "Bari (incrociatore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Bari_(incrociatore)" }
  ]
},
{
  id: "it-taranto",
  name: "Taranto (ex Strassburg)",
  navy: "it",
  type: "light-cruiser",
  cls: "it-taranto",
  war: ["ww2"],
  builder: "Kaiserliche Werft, Wilhelmshaven",
  laid: "1910-10",
  launched: "1911-08-24",
  commissioned: "1925-06-02",
  fate: "scuttled",
  fateText: "Scuttled at La Spezia on 9 September 1943, then raised by the Germans and bombed by the Allies twice",
  text: "An old German cruiser that fought at Heligoland Bight as Strassburg. This page covers her Italian years; her German years are on the page of Strassburg.",
  carried: "Seven 15 cm guns, two 7.6 cm guns, light anti-aircraft guns, 120 mines, a seaplane from 1926 to 1936.",
  log: [
    { d: "1920-07-20", k: "s", t: "Handed to Italy at Cherbourg." },
    { d: "1926-05", to: "1927-01", k: "s", t: "Flagship in the Red Sea and off Somalia." },
    { d: "1935-09", to: "1936", k: "s", t: "In East African waters during the war against Ethiopia.", one: true },
    { d: "1940-07", k: "s", t: "Laid minefields in the Gulf of Taranto.", one: true },
    { d: "1942-12", k: "s", t: "Taken out of service.", one: true },
    { d: "1943-09-09", k: "f", t: "Scuttled by her crew at La Spezia." },
    { d: "1943-10-23", k: "d", t: "Sunk by Allied bombs after the Germans had raised her." },
    { d: "1944-09-23", k: "d", t: "Raised a second time and sunk again by Allied bombs." }
  ],
  losses: [
    { d: "1943-10-23", t: "Sunk by Allied bombs after the Germans had raised her", killed: "not found", wounded: "not found" },
    { d: "1944-09-23", t: "Raised a second time and sunk again by Allied bombs", killed: "not found", wounded: "not found" }
  ],
  photo: { src: "ships/it-taranto.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:SMS_Strassburg_NH_92716.jpg", alt: "Photograph of the ship Taranto (ex Strassburg)", caption: "The ship in her German years as Strassburg." },
  sources: [
    { title: "Italian cruiser Taranto", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Italian_cruiser_Taranto" },
    { title: "Taranto, building dates and history", publisher: "Navypedia", url: "https://navypedia.org/ships/italy/it_cr_taranto.htm" },
    { title: "Taranto (esploratore)", publisher: "Italian Wikipedia", url: "https://it.wikipedia.org/wiki/Taranto_(esploratore)" }
  ]
}
]);
/* The Italian part of the combined timeline, shown on fleet-timeline.html. */
WWH.fleet([
{ d: "1915-05-24", navies: ["it"], title: "Turbine is sunk on Italy's first day of war", text: "The cruiser Helgoland and Austro-Hungarian destroyers catch her during the raid on the Italian coast. Ten men of her crew are killed.", ships: ["it-nembo-1902"] },
{ d: "1915-07-07", navies: ["it"], title: "A submarine sinks Amalfi", text: "The attacker, UB 14, is a German boat under an Austrian flag, although Italy and Germany are not at war.", ships: ["it-amalfi"] },
{ d: "1915-07-18", navies: ["it"], title: "Giuseppe Garibaldi is torpedoed", text: "The Austro-Hungarian submarine U 4 sinks her off Ragusa Vecchia (Cavtat). After this second loss in eleven days, the large cruisers stay in harbor.", ships: ["it-garibaldi-1899"] },
{ d: "1915-09-27", navies: ["it"], title: "Benedetto Brin blows up at Brindisi", text: "454 men die, among them Rear Admiral Rubin de Cervin.", ships: ["it-benedetto-brin"] },
{ d: "1915-12-04", navies: ["it"], title: "Intrepido is lost on a mine", text: "She sinks off Valona with the troop transport she is escorting. Four of her men die.", ships: ["it-indomito"] },
{ d: "1915-12-29", navies: ["it"], title: "Quarto fights the cruiser Helgoland", text: "An Austro-Hungarian force raids Durazzo. Quarto and HMS Dartmouth chase it across the Adriatic.", ships: ["it-quarto", "it-bixio", "it-pilo"] },
{ d: "1916-07-10", navies: ["it"], title: "Impetuoso is torpedoed", text: "The Austro-Hungarian submarine U-17 sinks her in the Strait of Otranto; 37 men die.", ships: ["it-indomito"] },
{ d: "1916-08-02", navies: ["it"], title: "Leonardo da Vinci blows up at Taranto", text: "The dreadnought capsizes in the main base of the fleet.", ships: ["it-leonardo-da-vinci"] },
{ d: "1916-10-17", navies: ["it"], title: "Nembo and U-16 sink each other", text: "The submarine torpedoes the destroyer off Albania, and the destroyer's own depth charges destroy the submarine. Nembo loses 32 men.", ships: ["it-nembo-1902"] },
{ d: "1916-12-11", navies: ["it"], title: "Regina Margherita is lost on mines", text: "675 men die off Valona, among them the commander of the Italian troops in Albania.", ships: ["it-regina-margherita"] },
{ d: "1917-05-15", navies: ["it"], title: "Battle of the Strait of Otranto", text: "Austro-Hungarian cruisers raid the barrage across the strait. The Italian battleships raise steam but are kept in port.", ships: ["it-quarto", "it-regina-elena", "it-vittorio-emanuele", "it-roma-1907", "it-napoli", "it-bixio", "it-scouts", "it-mirabello", "it-nembo-1902", "it-europa"] },
{ d: "1917-11-16", navies: ["it"], title: "The monitor Alfredo Cappellini is lost", text: "She capsizes in a storm off Ancona. Only 4 of her 73 men are saved.", ships: ["it-monitors"] },
{ d: "1917-12-10", navies: ["it"], title: "MAS boats sink the battleship Wien", text: "Luigi Rizzo cuts through the barriers of Trieste with two motorboats.", ships: ["it-mas"] },
{ d: "1918-02-11", navies: ["it"], title: "The raid on Buccari", text: "Three motorboats with Luigi Rizzo and Gabriele D'Annunzio enter a guarded bay. No ship is hit, but the raid makes them famous.", ships: ["it-mas"] },
{ d: "1918-06-10", navies: ["it"], title: "MAS 15 sinks Szent István", text: "Luigi Rizzo torpedoes the Austro-Hungarian dreadnought off Premuda. The planned attack on the Otranto barrier is called off.", ships: ["it-mas"] },
{ d: "1918-10-02", navies: ["it"], title: "Bombardment of Durazzo", text: "Italian and British ships shell the port. It is the last large naval operation in the Adriatic.", ships: ["it-pisa", "it-san-giorgio", "it-san-marco", "it-dante-alighieri"] },
{ d: "1918-11-03", navies: ["it"], title: "Audace lands troops at Trieste", text: "The destroyer brings the first Italian soldiers to the city.", ships: ["it-scouts"] },
{ d: "1920-07-21", navies: ["it"], title: "Racchia is mined off Odessa", text: "The destroyer sinks in the Black Sea with 10 dead, two years after the war.", ships: ["it-mirabello"] },
{ d: "1923-08", navies: ["it"], title: "Italy occupies Corfu", text: "Mussolini uses the murder of an Italian general to seize the Greek island for a month.", ships: ["it-conte-di-cavour", "it-giulio-cesare"] },
{ d: "1940-06-28", navies: ["it"], title: "Espero fights five cruisers", text: "She covers the escape of two other destroyers on the way to Tobruk. About 170 men die.", ships: ["it-turbine"] },
{ d: "1940-07-05", to: "1940-07-20", navies: ["it"], title: "Swordfish sink three destroyers near Tobruk", text: "Aircraft from HMS Eagle sink Zeffiro, Nembo and Ostro. Eighty-eight men die.", ships: ["it-turbine"] },
{ d: "1940-07-09", navies: ["it"], title: "Battle of Calabria (Punta Stilo)", text: "The first fleet battle between Italy and Britain. HMS Warspite hits Giulio Cesare at about 24 km, and both sides break off.", ships: ["it-giulio-cesare", "it-conte-di-cavour", "it-bolzano", "it-zara", "it-fiume", "it-gorizia", "it-pola", "it-trento", "it-duca-degli-abruzzi", "it-garibaldi-1936"] },
{ d: "1940-07-19", navies: ["it"], title: "Battle of Cape Spada", text: "HMAS Sydney and five British destroyers sink Bartolomeo Colleoni north of Crete.", ships: ["it-colleoni", "it-bande-nere"] },
{ d: "1940-10-12", navies: ["it"], title: "Battle of Cape Passero", text: "HMS Ajax sinks the torpedo boats Ariel and Airone. The crippled destroyer Artigliere is sunk the next day.", ships: ["it-spica", "it-soldati"] },
{ d: "1940-10-21", navies: ["it"], title: "Action against convoy BN 7", text: "HMS Kimberley drives Francesco Nullo ashore in the Red Sea.", ships: ["it-sauro"] },
{ d: "1940-11-11", navies: ["it"], title: "Attack on Taranto", text: "Twenty-one Swordfish aircraft from HMS Illustrious put three of six Italian battleships out of action in one night.", ships: ["it-littorio", "it-conte-di-cavour", "it-duilio", "it-trento"] },
{ d: "1940-11-27", navies: ["it"], title: "Battle of Cape Spartivento (Teulada)", text: "An indecisive action south of Sardinia between the Italian fleet and the escort of a British convoy.", ships: ["it-vittorio-veneto", "it-giulio-cesare", "it-pola", "it-fiume", "it-gorizia", "it-trento", "it-trieste", "it-bolzano"] },
{ d: "1941-01-22", navies: ["it"], title: "San Giorgio is blown up at Tobruk", text: "The old cruiser is destroyed by her crew as Australian troops take the port.", ships: ["it-san-giorgio"] },
{ d: "1941-02-25", navies: ["it"], title: "Armando Diaz is torpedoed", text: "HMS Upright sinks her off Tunisia; she goes down in six minutes.", ships: ["it-diaz"] },
{ d: "1941-03-26", navies: ["it"], title: "Explosive boats cripple HMS York", text: "Crispi and Sella bring the small boats to Suda Bay in Crete.", ships: ["it-sella"] },
{ d: "1941-03-28", navies: ["it"], title: "Battle of Cape Matapan", text: "British battleships destroy three heavy cruisers and two destroyers at close range by night. More than 2,300 Italian sailors die, the navy's worst defeat of the war.", ships: ["it-zara", "it-fiume", "it-pola", "it-vittorio-veneto", "it-trento", "it-trieste", "it-bolzano", "it-duca-degli-abruzzi", "it-garibaldi-1936", "it-maestrale"] },
{ d: "1941-04-01", to: "1941-04-08", navies: ["it"], title: "The end of the Red Sea destroyers", text: "With Massawa about to fall, the destroyers sail on last raids. All are sunk or scuttled.", ships: ["it-leone", "it-sauro", "it-sirtori", "it-azio", "it-mas"] },
{ d: "1941-04-16", navies: ["it"], title: "The Tarigo convoy is destroyed", text: "Four British destroyers sink the whole convoy off Kerkennah. Luca Tarigo and Baleno are lost, and so is HMS Mohawk.", ships: ["it-navigatori", "it-dardo"] },
{ d: "1941-05-21", to: "1941-05-22", navies: ["it"], title: "Lupo and Sagittario save convoys off Crete", text: "Two torpedo boats stand between British cruisers and small boats full of German troops.", ships: ["it-spica"] },
{ d: "1941-11-09", navies: ["it"], title: "The Duisburg convoy is destroyed", text: "Force K sinks seven merchant ships and Fulmine. The next morning a submarine sinks Libeccio.", ships: ["it-dardo", "it-maestrale", "it-turbine"] },
{ d: "1941-12-01", navies: ["it"], title: "Alvise da Mosto turns back alone", text: "She attacks Force K to protect a burning tanker. She blows up with 138 of her men.", ships: ["it-navigatori"] },
{ d: "1941-12-13", navies: ["it"], title: "Battle of Cape Bon", text: "Four Allied destroyers sink two cruisers that are carrying fuel to Libya.", ships: ["it-da-barbiano", "it-di-giussano"] },
{ d: "1941-12-14", navies: ["it"], title: "Vittorio Veneto is torpedoed", text: "HMS Urge hits her near the Strait of Messina.", ships: ["it-vittorio-veneto"] },
{ d: "1941-12-17", navies: ["it"], title: "First Battle of Sirte", text: "Two convoys and their escorts meet at dusk. The Italian ships reach Libya.", ships: ["it-littorio", "it-andrea-doria", "it-giulio-cesare", "it-duilio", "it-gorizia", "it-trento"] },
{ d: "1942-03-22", navies: ["it"], title: "Second Battle of Sirte", text: "A strong Italian force attacks a convoy to Malta in a storm. British cruisers and destroyers hold it off with smoke and torpedoes.", ships: ["it-littorio", "it-gorizia", "it-trento", "it-bande-nere"] },
{ d: "1942-03-23", navies: ["it"], title: "Scirocco and Lanciere founder", text: "A storm after the second battle of Sirte sinks both destroyers. Only 17 men of the two crews survive.", ships: ["it-maestrale", "it-soldati"] },
{ d: "1942-04-01", navies: ["it"], title: "Giovanni delle Bande Nere is torpedoed", text: "HMS Urge sinks her near Stromboli.", ships: ["it-bande-nere"] },
{ d: "1942-06-15", navies: ["it"], title: "Convoys \"Harpoon\" and \"Vigorous\"", text: "Two convoys sail for Malta at the same time. Only two merchant ships get through. Trento is sunk.", ships: ["it-montecuccoli", "it-eugenio-di-savoia", "it-littorio", "it-vittorio-veneto", "it-trento", "it-navigatori", "it-maestrale", "it-captured-destroyers"] },
{ d: "1942-08-13", navies: ["it"], title: "HMS Unbroken hits two cruisers", text: "The Italian cruisers have been called back from an attack on the \"Pedestal\" convoy. Neither ship sails again on operations.", ships: ["it-bolzano", "it-attendolo"] },
{ d: "1942-08-13", navies: ["it"], title: "MS boats torpedo HMS Manchester", text: "Motor torpedo boats cripple the cruiser off Cape Bon and sink ships of the Pedestal convoy.", ships: ["it-ms-vas", "it-mas"] },
{ d: "1942-12-02", navies: ["it"], title: "Battle of Skerki Bank", text: "British cruisers and destroyers wipe out a convoy to Tunisia. Folgore and Lupo are sunk, and Nicoloso da Recco burns.", ships: ["it-dardo", "it-navigatori", "it-spica", "it-orsa-ciclone"] },
{ d: "1942-12-04", navies: ["it"], title: "American raid on Naples", text: "B-24 bombers sink Muzio Attendolo and damage two more cruisers. The fleet moves north to La Spezia.", ships: ["it-attendolo", "it-montecuccoli", "it-eugenio-di-savoia", "it-littorio"] },
{ d: "1943-01-20", navies: ["it"], title: "Two minesweepers sunk off Libya", text: "British destroyers sink the small craft that left Tripoli. No one in RD 36 survives.", ships: ["it-rd"] },
{ d: "1943-03-24", navies: ["it"], title: "Malocello and Ascari hit mines", text: "Ascari is lost while she saves the crew of Malocello. Only 96 of 489 men aboard the two ships are saved.", ships: ["it-navigatori", "it-soldati"] },
{ d: "1943-04-10", navies: ["it"], title: "American raid on La Maddalena", text: "Trieste is sunk and Gorizia wrecked, the last two heavy cruisers in service.", ships: ["it-trieste", "it-gorizia"] },
{ d: "1943-04-16", navies: ["it"], title: "Cigno and Cassiopea fight two destroyers", text: "Cigno is sunk. HMS Pakenham is so badly hit that the British have to sink her.", ships: ["it-spica"] },
{ d: "1943-09-09", navies: ["it"], title: "The fleet sails to the Allies; Roma is sunk", text: "A German guided bomb blows up Roma on the way. Admiral Bergamini and more than 1,200 men die. The other ships reach Malta or Spain.", ships: ["it-roma-1940", "it-littorio", "it-vittorio-veneto", "it-attilio-regolo", "it-montecuccoli", "it-eugenio-di-savoia", "it-duca-daosta"], event: "italy-surrenders" },
{ d: "1943-09-09", to: "1943-09-10", navies: ["it"], title: "Ships caught in port", text: "Ships that cannot sail are scuttled or seized by the Germans.", ships: ["it-conte-di-cavour", "it-bolzano", "it-gorizia", "it-san-marco", "it-taranto", "it-aquila", "it-sparviero", "it-impero", "it-capitani-romani", "it-ariete", "it-soldati"] },
{ d: "1943-09-09", navies: ["it"], title: "Aliseo at Bastia", text: "Carlo Fecia di Cossato's torpedo boat fights eleven German craft in the harbor entrance and sinks most of them.", ships: ["it-orsa-ciclone", "it-gabbiano"] },
{ d: "1944-06-21", to: "1944-06-22", navies: ["it"], title: "Frogmen attack La Spezia", text: "British and Italian frogmen, now on the same side, sink Bolzano so that the Germans cannot use her to block the port.", ships: ["it-bolzano", "it-gorizia", "it-maestrale"] },
{ d: "1945-03-18", navies: ["it"], title: "Battle of the Ligurian Sea", text: "Two former Italian torpedo boats under the German flag are sunk by British destroyers.", ships: ["it-ariete", "it-captured-destroyers"] },
{ d: "1945-04-19", navies: ["it"], title: "Italian frogmen attack Aquila", text: "The unfinished carrier is damaged at Genoa to keep the Germans from blocking the harbor with her.", ships: ["it-aquila"] }
]);
