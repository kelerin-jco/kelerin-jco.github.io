/* Whole classes of smaller and older warships of Germany, one record for each class.
   The fields are explained in README.md, under "Add a warship". The list of every ship is in data/rosters/de-classes.js. */
WWH.ships([
{
  id: "de-brandenburg",
  name: "Brandenburg class",
  navy: "de",
  type: "old-battleship",
  war: ["ww1"],
  builder: "AG Vulcan, Stettin; Germaniawerft, Kiel; Imperial Dockyard, Wilhelmshaven",
  commissioned: "1893-10-31",
  last: "1893-11-19",
  fateText: "Two in German service in 1914; both scrapped by 1920",
  text: "Germany's first seagoing battleships. Four were built, and two were sold to the Ottoman Empire in 1910. The other two guarded the coast for a few months of the war.",
  carried: "Six 28 cm guns in three turrets, eight 10.5 cm guns, eight 8.8 cm guns, torpedo tubes.",
  log: [
    { d: "1893-10-31", k: "s", t: "Wörth enters service, followed by Brandenburg on 19 November." },
    { d: "1894-02-16", k: "d", t: "A steam pipe bursts in Brandenburg on trials." },
    { d: "1900", k: "s", t: "The class carries the German marines sent to the Boxer war in China." },
    { d: "1910", k: "s", t: "Kurfürst Friedrich Wilhelm and Weissenburg are sold to the Ottoman Empire. A British submarine sinks the first of them, as Barbaros Hayreddin, on 8 August 1915." },
    { d: "1914-08", k: "s", t: "Brandenburg and Wörth return to service in the squadron of old coast defense ships." },
    { d: "1916", k: "f", t: "Both are out of service and disarmed, used as barracks ships." },
    { d: "1919-05-13", k: "f", t: "Struck from the list and sold for scrap." }
  ],
  losses: [
    { d: "1894-02-16", t: "Steam pipe explosion in Brandenburg", killed: "44", wounded: "7", one: true }
  ],
  photo: { src: "ships/de-brandenburg.jpg", credit: "Hugo Graf", url: "https://commons.wikimedia.org/wiki/File:S.M._Linienschiff_Brandenburg.jpg", alt: "Photograph: Brandenburg, in a print of 1902", caption: "Brandenburg, in a print of 1902." },
  sources: [
    { title: "Brandenburg-class battleship", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Brandenburg-class_battleship" },
    { title: "SMS Brandenburg", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Brandenburg" },
    { title: "SMS Wörth", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_W%C3%B6rth" },
    { title: "Brandenburg", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/battleships/brandenburg/index.html" },
    { title: "Wörth", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/battleships/worth/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-kaiser-friedrich",
  name: "Kaiser Friedrich III class",
  navy: "de",
  type: "old-battleship",
  war: ["ww1"],
  builder: "Imperial Dockyard, Wilhelmshaven; Germaniawerft, Kiel; Schichau, Danzig; Blohm & Voss, Hamburg",
  commissioned: "1898-10-07",
  last: "1902-02-04",
  fateText: "Five ships, all scrapped between 1919 and 1922",
  text: "Five battleships of 1898 to 1902 with many small guns and few large ones. They were too weak to fight by 1914 and were disarmed within two years.",
  carried: "Four 24 cm guns, eighteen 15 cm guns, twelve 8.8 cm guns, six 45 cm torpedo tubes.",
  log: [
    { d: "1914-08-05", k: "s", t: "The five ships are called up as the V Battle Squadron for coast defense, with Kaiser Wilhelm II as flagship." },
    { d: "1914-09", k: "s", t: "The squadron makes a sweep into the Baltic toward Gotland and meets nobody." },
    { d: "1915", k: "s", t: "The ships are paid off one after another. Kaiser Barbarossa serves as a torpedo target until November." },
    { d: "1916", k: "s", t: "Disarmed. Kaiser Wilhelm II stays in use as headquarters ship of the fleet commander at Wilhelmshaven." },
    { d: "1919", to: "1922", k: "f", t: "Struck from the list and broken up." }
  ],
  photo: { src: "ships/de-kaiser-friedrich.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:SMS_Kaiser_Friedrich_III_um_1900.jpg", alt: "Photograph: Kaiser Friedrich III, about 1900", caption: "Kaiser Friedrich III, about 1900." },
  sources: [
    { title: "Kaiser Friedrich III-class battleship", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Kaiser_Friedrich_III-class_battleship" },
    { title: "SMS Kaiser Friedrich III", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Kaiser_Friedrich_III" },
    { title: "SMS Kaiser Barbarossa", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Kaiser_Barbarossa" },
    { title: "Kaiser Friedrich III", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/battleships/kaiserfriedrich/index.html" },
    { title: "Kaiser Barbarossa", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/battleships/kaiserbarbarossa/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-wittelsbach",
  name: "Wittelsbach class",
  navy: "de",
  type: "old-battleship",
  war: ["ww1", "ww2"],
  builder: "Imperial Dockyard, Wilhelmshaven; Schichau, Danzig; Germaniawerft, Kiel; AG Vulcan, Stettin",
  commissioned: "1902-10-01",
  last: "1904-04-13",
  fateText: "Five ships: four scrapped in 1921 and 1922, Zähringen sunk as a blockship in 1945",
  text: "Five battleships of 1902 to 1904 that fought the Russians in the Baltic until the shortage of crews took them out of service in 1916. One was still afloat in the Second World War.",
  carried: "Four 24 cm guns, eighteen 15 cm guns, twelve 8.8 cm guns, six 45 cm torpedo tubes.",
  log: [
    { d: "1914-08", k: "s", t: "Called up as part of the IV Battle Squadron under Vice Admiral Ehrhard Schmidt." },
    { d: "1914-08-26", k: "s", t: "Sent to save the stranded cruiser Magdeburg. Her crew blow her up before they arrive." },
    { d: "1915-05", k: "s", t: "The squadron covers the capture of Libau." },
    { d: "1915-08-08", k: "b", t: "The squadron takes part in the first attack on the Gulf of Riga.", one: true },
    { d: "1916", k: "s", t: "Paid off and used for training. Zähringen becomes a target ship." },
    { d: "1919", k: "s", t: "Wittelsbach and Schwaben become depot ships for minesweepers." },
    { d: "1928", k: "r", t: "Zähringen is rebuilt as a target ship steered by radio." },
    { d: "1944-12-18", k: "d", t: "Bombs sink Zähringen in shallow water at Gotenhafen." },
    { d: "1945-03-26", k: "f", t: "Zähringen is refloated and sunk in the harbor entrance to block it." }
  ],
  photo: { src: "ships/de-wittelsbach.jpg", credit: "Bundesarchiv, DVM 10 Bild-23-61-16", url: "https://commons.wikimedia.org/wiki/File:Bundesarchiv_DVM_10_Bild-23-61-16,_Linienschiff_%22SMS_Wittelsbach%22.jpg", alt: "Photograph: Wittelsbach, 1902", caption: "Wittelsbach, 1902.", license: "CC BY-SA 3.0 DE" },
  sources: [
    { title: "Wittelsbach-class battleship", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Wittelsbach-class_battleship" },
    { title: "SMS Wittelsbach", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Wittelsbach" },
    { title: "SMS Zähringen", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Z%C3%A4hringen" },
    { title: "Wittelsbach", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/battleships/wittelsbach/index.html" },
    { title: "Zähringen", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/battleships/zahringen/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-braunschweig",
  name: "Braunschweig class",
  navy: "de",
  type: "old-battleship",
  war: ["ww1", "ww2"],
  builder: "Germaniawerft, Kiel; Schichau, Danzig; AG Vulcan, Stettin",
  commissioned: "1904-10-15",
  last: "1906-05-18",
  fateText: "Five ships, scrapped between 1931 and 1960",
  text: "Five battleships of 1904 to 1906. Hessen fought at Jutland, and three of the class were the backbone of the small navy that Germany was allowed after the war.",
  carried: "Four 28 cm guns, fourteen 17 cm guns, eighteen 8.8 cm guns, six 45 cm torpedo tubes.",
  log: [
    { d: "1914-08", k: "s", t: "Braunschweig and Elsass go to the Baltic. Hessen, Preussen and Lothringen stay with the fleet in the North Sea." },
    { d: "1914-09-12", k: "d", t: "An accidental explosion aboard Braunschweig.", one: true },
    { d: "1914-12-15", to: "1914-12-16", k: "s", t: "Hessen, Preussen and Lothringen are with the fleet covering the raid on Scarborough." },
    { d: "1915-08", k: "b", t: "Battle of the Gulf of Riga. Braunschweig and Elsass fight the Russian battleship Slava at the Irben Strait." },
    { d: "1916-05-31", to: "1916-06-01", k: "b", t: "Hessen is the only ship of the class at Jutland. She is not hit." },
    { d: "1917", k: "s", t: "The class is withdrawn from the front and used for training and as barracks." },
    { d: "1919", k: "s", t: "Preussen and Lothringen carry small motor minesweepers to clear the North Sea of mines.", one: true },
    { d: "1921-12", k: "s", t: "Braunschweig, Elsass and Hessen are rebuilt for the Reichsmarine in the following years." },
    { d: "1935", k: "r", t: "Hessen becomes a target ship steered by radio." },
    { d: "1945-04", k: "d", t: "Bombs sink the surviving part of Preussen's hull.", one: true },
    { d: "1946-01-02", k: "f", t: "Hessen goes to the Soviet Union as Tsel. She is broken up about 1960." }
  ],
  losses: [
    { d: "1914-09-12", t: "Explosion aboard Braunschweig", killed: "6", wounded: "16", one: true }
  ],
  photo: { src: "ships/de-braunschweig.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:SMS_Preussen_NH_46833.jpg", alt: "Photograph: Preussen, 1907", caption: "Preussen, 1907." },
  sources: [
    { title: "Braunschweig-class battleship", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Braunschweig-class_battleship" },
    { title: "SMS Braunschweig", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Braunschweig" },
    { title: "SMS Hessen", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Hessen" },
    { title: "SMS Preussen (1903)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Preussen_(1903)" },
    { title: "Braunschweig", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/battleships/braunschweig/index.html" },
    { title: "Hessen", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/battleships/hessen/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-siegfried",
  name: "Siegfried and Odin classes",
  navy: "de",
  type: "coast-defense",
  war: ["ww1"],
  builder: "Germaniawerft, Kiel; AG Weser, Bremen; Imperial Dockyards, Wilhelmshaven, Kiel and Danzig",
  commissioned: "1890-04-29",
  last: "1896-10-15",
  fateText: "Eight ships; all survived the war",
  text: "Eight small armored ships built to guard the river mouths and the Kiel Canal. They did so for a year in 1914 and 1915, then gave up their crews.",
  carried: "Three 24 cm guns, eight to ten 8.8 cm guns, three or four torpedo tubes.",
  log: [
    { d: "1890-04-29", k: "s", t: "Siegfried enters service." },
    { d: "1898", to: "1904", k: "r", t: "All eight are cut in half and lengthened to carry more coal." },
    { d: "1914-08", k: "s", t: "Mobilized as the VI Battle Squadron to guard the Jade, the Elbe and the Weser.", one: true },
    { d: "1915-05-07", k: "b", t: "Beowulf takes part in the attack on Libau.", one: true },
    { d: "1915-08-31", k: "s", t: "The squadron is disbanded. The ships become barracks and target ships.", one: true },
    { d: "1919-06-17", k: "f", t: "Most are struck from the list. Several are rebuilt as freighters." },
    { d: "1919-12-21", k: "f", t: "Hildebrand runs aground off the Dutch coast on the way to the breakers. The wreck is blown up in 1933.", one: true },
    { d: "1929-12-08", k: "f", t: "Ägir, now a freighter, is wrecked on Gotland." }
  ],
  photo: { src: "ships/de-siegfried.jpg", credit: "Hugo Graf", url: "https://commons.wikimedia.org/wiki/File:S.M._Küstenpanzerschiff_Frithjof.jpg", alt: "Photograph: Frithjof, in a print of 1902", caption: "Frithjof, in a print of 1902." },
  sources: [
    { title: "Siegfried-class coastal defense ship", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Siegfried-class_coastal_defense_ship" },
    { title: "Odin-class coastal defense ship", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Odin-class_coastal_defense_ship" },
    { title: "SMS Beowulf", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Beowulf" },
    { title: "Siegfried", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/coastdefence/siegfried/index.html" },
    { title: "Beowulf", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/coastdefence/beowulf/index.html" },
    { title: "Hildebrand", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/coastdefence/hildebrand/index.html" },
    { title: "Ägir", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/coastdefence/agir/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-furst-bismarck",
  name: "Fürst Bismarck and the Victoria Louise class",
  navy: "de",
  type: "armored-cruiser",
  war: ["ww1"],
  builder: "Imperial Dockyards, Kiel and Danzig; AG Weser, Bremen; AG Vulcan, Stettin",
  commissioned: "1898-07-23",
  last: "1900-04-01",
  fateText: "Six ships, all scrapped between 1919 and 1923",
  text: "Germany's first armored cruiser and five large protected cruisers. The cadets of the navy learned the sea in them. They were called up in 1914 and sent home within months as too weak.",
  carried: "Fürst Bismarck: four 24 cm and twelve 15 cm guns. Victoria Louise class: two 21 cm and eight 15 cm guns.",
  log: [
    { d: "1900-06", k: "b", t: "Men from Hertha and Hansa fight ashore in China during the Boxer war." },
    { d: "1914-08", k: "s", t: "The five protected cruisers form the V Scouting Group in the Baltic." },
    { d: "1914-10-18", k: "b", t: "The British submarine E1 fires a torpedo at Victoria Louise and misses, the first submarine attack in the Baltic.", one: true },
    { d: "1914-11", k: "s", t: "All five are paid off and become barracks and training ships." },
    { d: "1918-12-31", k: "f", t: "Fürst Bismarck, a training ship for engine crews during the war, is paid off." },
    { d: "1919", to: "1923", k: "f", t: "All six are broken up. Victoria Louise is first tried as a freighter." }
  ],
  losses: [
    { d: "1900", t: "Boxer war, men of Hertha", killed: "7", wounded: "not found", one: true }
  ],
  photo: { src: "ships/de-furst-bismarck.jpg", credit: "Detroit Publishing Company, Library of Congress", url: "https://commons.wikimedia.org/wiki/File:SMS_Victoria_Luise_LOC_det.4a19530.jpg", alt: "Photograph: Victoria Louise at New York, 1909", caption: "Victoria Louise at New York, 1909." },
  sources: [
    { title: "SMS Fürst Bismarck", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_F%C3%BCrst_Bismarck" },
    { title: "Victoria Louise-class cruiser", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Victoria_Louise-class_cruiser" },
    { title: "SMS Victoria Louise", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Victoria_Louise" },
    { title: "SMS Hertha (1897)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Hertha_(1897)" },
    { title: "Fürst Bismarck", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/armoredcruiser/furstbismarck/index.html" },
    { title: "Victoria Louise", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/armoredcruiser/victorialouise/index.html" },
    { title: "Herta", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/armoredcruiser/herta/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-old-small-cruisers",
  name: "Old small cruisers and dispatch vessels",
  navy: "de",
  type: "light-cruiser",
  war: ["ww1"],
  builder: "Germaniawerft, Kiel; Schichau, Danzig; AG Vulcan, Stettin; Imperial Dockyards, Danzig and Kiel; AG Weser, Bremen",
  commissioned: "1887-07-09",
  last: "1896-05-03",
  fateText: "Two lost in the war: Hela and Seeadler",
  text: "The small cruisers and dispatch vessels of the 1880s and 1890s that were still on the list in 1914. Most were hulks. Hela, used as a patrol ship, was the first German warship sunk by a British submarine.",
  carried: "Eight or ten 10.5 cm guns in the cruisers, 8.8 cm guns in the dispatch vessels.",
  log: [
    { d: "1914", k: "s", t: "Kaiserin Augusta serves as a gunnery training ship for the whole war." },
    { d: "1914-08-28", k: "b", t: "Hela is on the patrol line in the Battle of Heligoland Bight and gets away unhurt.", one: true },
    { d: "1914-09-13", k: "f", t: "The British submarine E9 torpedoes Hela south of Heligoland. She sinks in 25 minutes and almost all her crew are saved.", one: true },
    { d: "1914-09-28", k: "f", t: "The old Cormoran, whose guns had gone to the raider of the same name, is scuttled at Tsingtao.", one: true },
    { d: "1917-04-19", k: "f", t: "Seeadler, a mine storage hulk off Wilhelmshaven, is destroyed by an explosion.", one: true },
    { d: "1920", k: "s", t: "Gefion is turned into the motor freighter Adolf Sommerfeld. She is scrapped in 1923." }
  ],
  boats: [
    { name: "SMS Hela", text: "A dispatch vessel of 1895, sunk within six weeks of the outbreak of war.", fate: "Torpedoed by HMS E9 on 13 September 1914" }
  ],
  losses: [
    { d: "1914-09-13", t: "Hela torpedoed by HMS E9", killed: "2", wounded: "not found", note: "German Naval History says that all but two men were saved.", one: true }
  ],
  doubt: ["The loss of Cormoran and the date of her commissioning rest on Wikipedia alone."],
  photo: { src: "ships/de-old-small-cruisers.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:SMS_Hela_NH_65773.jpg", alt: "Photograph: Hela", caption: "Hela." },
  sources: [
    { title: "SMS Hela", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Hela" },
    { title: "SMS Gefion", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Gefion" },
    { title: "SMS Kaiserin Augusta", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Kaiserin_Augusta" },
    { title: "Bussard-class cruiser", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Bussard-class_cruiser" },
    { title: "Hela", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/avisos/hela/index.html" },
    { title: "Gefion", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/avisos/gefion/index.html" },
    { title: "Seeadler", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/avisos/seeadler/index.html" },
    { title: "Kaiserin Augusta", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/armoredcruiser/kaiserinaugusta/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-gazelle",
  name: "Gazelle class, the ships that survived",
  navy: "de",
  type: "light-cruiser",
  war: ["ww1", "ww2"],
  builder: "Germaniawerft, Kiel; AG Weser, Bremen; Imperial Dockyard, Danzig",
  commissioned: "1900-06-25",
  last: "1903-05-12",
  fateText: "Seven ships survived the First World War; three were lost in the Second",
  text: "Seven of the ten Gazelles. They patrolled the coast in the First World War. Some served the Weimar navy, and two were floating anti-aircraft batteries at the end of the Second. Ariadne, Undine and Frauenlob have pages of their own.",
  carried: "Ten 10.5 cm guns, two or three 45 cm torpedo tubes.",
  log: [
    { d: "1914-08", k: "s", t: "The old ships go back into service for coast defense in the North Sea and the Baltic." },
    { d: "1915-01-25", to: "1915-01-26", k: "d", t: "Gazelle strikes Russian mines north of Cape Arkona. Both her screws are torn off and she is never repaired." },
    { d: "1915-05-07", k: "b", t: "Thetis takes part in the bombardment of Libau.", one: true },
    { d: "1925-06-24", k: "s", t: "Niobe is sold to Yugoslavia and becomes Dalmacija." },
    { d: "1943-12-22", k: "f", t: "Back in German hands under her old name, Niobe has run aground on the island of Silba when British motor torpedo boats destroy her.", one: true },
    { d: "1945-05-03", k: "f", t: "Medusa and Arcona, anti-aircraft batteries at Wilhelmshaven, are blown up by their crews as the British approach." }
  ],
  boats: [
    { name: "SMS Niobe", text: "Built for the kaiser, she served Yugoslavia, Italy and Germany again.", fate: "Aground off Silba on 19 December 1943, torpedoed three days later" }
  ],
  losses: [
    { d: "1915-01-26", t: "Gazelle struck a mine", killed: "not found", wounded: "not found" },
    { d: "1943-12-22", t: "Niobe torpedoed while aground", killed: "19", wounded: "not found", one: true }
  ],
  photo: { src: "ships/de-gazelle.jpg", credit: "Max Schröder-Greifswald", url: "https://commons.wikimedia.org/wiki/File:SMS_Gazelle.png", alt: "Photograph: Gazelle, in a painting of 1901", caption: "Gazelle, in a painting of 1901." },
  sources: [
    { title: "Gazelle-class cruiser", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Gazelle-class_cruiser" },
    { title: "SMS Gazelle", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Gazelle" },
    { title: "SMS Niobe", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Niobe" },
    { title: "SMS Thetis", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Thetis" },
    { title: "SMS Medusa", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Medusa" },
    { title: "SMS Arcona (1902)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Arcona_(1902)" },
    { title: "Gazelle", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/smallcruiser/gazelle/index.html" },
    { title: "Niobe", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/smallcruiser/niobe/index.html" },
    { title: "Thetis", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/smallcruiser/thetis/index.html" },
    { title: "Medusa", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/smallcruiser/medusa/index.html" },
    { title: "Arcona", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/smallcruiser/arcona/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-gunboats",
  name: "Iltis class and Eber, the colonial gunboats",
  navy: "de",
  type: "gunboat",
  war: ["ww1"],
  builder: "Schichau, Danzig; Imperial Dockyard, Danzig; AG Vulcan, Stettin",
  commissioned: "1898-12-01",
  last: "1903-09-15",
  fateText: "Six ships: five lost in 1914 and 1917, Panther scrapped in 1931",
  text: "Six gunboats that showed the flag in China, Africa and the Caribbean. Panther's visit to Agadir in 1911 nearly started a European war. Four ended at Tsingtao.",
  carried: "Four 8.8 cm guns or two 10.5 cm guns, and six machine guns.",
  log: [
    { d: "1900-06-17", k: "b", t: "Iltis fights the Taku forts in China at close range. Her captain, Wilhelm Lans, is badly wounded and wins the Pour le Mérite.", one: true },
    { d: "1911-07-01", k: "s", t: "Panther anchors at Agadir in Morocco and sets off the second Morocco crisis.", one: true },
    { d: "1914-08", k: "s", t: "Iltis, Tiger, Luchs and Jaguar lie at Tsingtao. Some give their guns and crews to the raider Prinz Eitel Friedrich." },
    { d: "1914-08-31", k: "s", t: "Eber meets the liner Cap Trafalgar at sea and hands over her guns.", one: true },
    { d: "1914-09-28", k: "f", t: "Iltis and Luchs are blown up during the siege of Tsingtao." },
    { d: "1914-10-29", k: "f", t: "Tiger is scuttled at Tsingtao.", one: true },
    { d: "1914-11-07", k: "f", t: "Jaguar, the last ship afloat, is scuttled when Tsingtao surrenders to the Japanese." },
    { d: "1917-10-26", k: "f", t: "Eber is burned by her crew at Bahia when Brazil enters the war." }
  ],
  boats: [
    { name: "SMS Panther", text: "The gunboat of the Agadir crisis. She spent the war guarding the coast at home.", fate: "Scrapped in 1931" }
  ],
  losses: [
    { d: "1900-06-17", t: "Iltis at the Taku forts", killed: "7", wounded: "11", one: true }
  ],
  doubt: ["Eber is sometimes counted as a class of her own."],
  photo: { src: "ships/de-gunboats.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:SMS_Jaguar_NH_47875.jpg", alt: "Photograph: Jaguar, 1899", caption: "Jaguar, 1899." },
  sources: [
    { title: "Iltis-class gunboat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Iltis-class_gunboat" },
    { title: "SMS Panther (1901)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Panther_(1901)" },
    { title: "SMS Iltis (1898)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Iltis_(1898)" },
    { title: "SMS Jaguar", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Jaguar" },
    { title: "SMS Eber (1903)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_Eber_(1903)" },
    { title: "Iltis", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/gunboats/iltis/index.html" },
    { title: "Jaguar", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/gunboats/jaguar/index.html" },
    { title: "Panther", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/gunboats/panther/index.html" },
    { title: "Eber", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/gunboats/eber/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-mine-ferries",
  name: "Auxiliary minelayers of the First World War",
  navy: "de",
  type: "minelayer",
  war: ["ww1"],
  builder: "Various yards",
  commissioned: "1905-04-08",
  last: "1914-08-14",
  fateText: "Fifteen ferries and coasters besides Königin Luise; none known to have been sunk by the enemy",
  text: "Seaside steamers and railway ferries that were fitted with mine rails in August 1914. Königin Luise, the first to sail and the first to be lost, has a page of her own.",
  carried: "Light guns and 100 to 420 mines.",
  log: [
    { d: "1914-08", k: "s", t: "The Baltic ferries Deutschland, Prinz Adalbert and Prinz Waldemar are taken over in the first days of the war and mine the Danish straits.", one: true },
    { d: "1914-08", to: "1918-11", k: "s", t: "The minelayers close the Baltic entrances and support operations off the Russian coast.", one: true }
  ],
  doubt: ["Everything on this page rests on one source, German Naval History."],
  sources: [
    { title: "Deutschland", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/minelayers/deutschland/index.html" },
    { title: "Preussen", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/minelayers/preussen/index.html" },
    { title: "Kaiser", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/minelayers/kaiser/index.html" },
    { title: "Rügen", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/minelayers/rugen/index.html" },
    { title: "Naval mine", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Naval_mine" }
  ],
  roster: "classes"
},
{
  id: "de-tb-small",
  name: "Small torpedo boats, S7 to G89",
  navy: "de",
  type: "torpedo-boat",
  war: ["ww1"],
  builder: "Schichau, Elbing; Germaniawerft, Kiel",
  commissioned: "1885-07-31",
  last: "1898-08-18",
  fateText: "Built from 1885 to 1898; used as minesweepers and patrol boats in the war",
  text: "The little coal-burning torpedo boats of the 1880s and 1890s. In 1914 they were converted to sweep mines and guard harbors, and many were lost doing it.",
  carried: "One or two 5 cm guns, three torpedo tubes before conversion.",
  log: [
    { d: "1885-08-13", k: "s", t: "S7 enters service.", one: true },
    { d: "1917-10", k: "b", t: "Several work off the islands of the Gulf of Riga in Operation Albion, where S66 is lost to a mine.", one: true },
    { d: "1921", k: "f", t: "Most of the survivors are sold for scrap." }
  ],
  doubt: ["The list comes from one source, German Naval History. Men lost were not found for these boats."],
  photo: { src: "ships/de-tb-small.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Torpedoboot_S_42.jpg", alt: "Photograph: The torpedo boat S42", caption: "The torpedo boat S42." },
  sources: [
    { title: "Torpedo-boats of the German Navy (1871–1919)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Torpedo-boats_of_the_German_Navy_(1871%E2%80%931919)" },
    { title: "sBoats of the ", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/tb1885/index.html" },
    { title: "Small torpedo boats, S7 to G89", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/tb1892/index.html" },
    { title: "Small torpedo boats, S7 to G89", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/tb1897/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-tb-s90",
  name: "S90 to G137",
  navy: "de",
  type: "torpedo-boat",
  war: ["ww1"],
  builder: "Schichau, Elbing; Germaniawerft, Kiel",
  commissioned: "1899-10-24",
  last: "1907-07-24",
  fateText: "48 boats: nine lost in the war",
  text: "The first German torpedo boats that could go to sea with the fleet. By 1914 they were old, but four of them were sent on a mission to the Thames that nobody expected to return from.",
  carried: "Three 5 cm guns or later 8.8 cm guns, three 45 cm torpedo tubes.",
  log: [
    { d: "1899-10-24", k: "s", t: "S90 enters service." },
    { d: "1914-10-06", k: "f", t: "S116 is torpedoed by the British submarine E9 off the Ems." },
    { d: "1914-10-17", k: "f", t: "Battle off Texel. S115, S117, S118 and S119, on the way to mine the Thames, are sunk by the cruiser HMS Undaunted and four destroyers. A codebook from S119 reaches British naval intelligence." },
    { d: "1914-10-17", k: "b", t: "S90 slips out of besieged Tsingtao at night and sinks the Japanese cruiser Takachiho, then runs aground and is blown up by her crew." },
    { d: "1916-05-01", k: "f", t: "S123 sinks on a mine off Sylt." }
  ],
  boats: [
    { name: "S90", text: "The only ship of the Tsingtao garrison to strike back at the Japanese fleet.", fate: "Beached and blown up on the Chinese coast, 17 October 1914" }
  ],
  losses: [
    { d: "1914-10-06", to: "1918-10-05", t: "11 ships of this group for which a figure was found", killed: "335", wounded: "not found", note: "Added up from the figure for each ship in the list below. The figures come from one source.", one: true }
  ],
  doubt: ["The sources give a different date or end for 4 ships. The list of ships shows both."],
  photo: { src: "ships/de-tb-s90.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:SMS_S_90_NH_45589.jpg", alt: "Photograph: S90, 1901", caption: "S90, 1901." },
  sources: [
    { title: "S90-class torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/S90-class_torpedo_boat" },
    { title: "German ocean-going torpedo boats and destroyers of World War I", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_ocean-going_torpedo_boats_and_destroyers_of_World_War_I" },
    { title: "Battle off Texel", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battle_off_Texel" },
    { title: "SMS S90", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_S90" },
    { title: "S90 to G137", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/gtb1898/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-tb-s138",
  name: "S138 to G197",
  navy: "de",
  type: "torpedo-boat",
  war: ["ww1", "ww2"],
  builder: "Schichau, Elbing; AG Vulcan, Stettin; Germaniawerft, Kiel",
  commissioned: "1907-05-07",
  last: "1911-11-10",
  fateText: "60 boats: eleven lost in the First World War; some served until 1945",
  text: "The torpedo boats built between 1906 and 1911. They did the patrol work of the first years of the war. Those that the peace treaty left to Germany served on, a few of them into 1945.",
  carried: "One or two 8.8 cm guns, three or four torpedo tubes.",
  log: [
    { d: "1914-08-28", k: "f", t: "V187, a flotilla leader, is surrounded by British destroyers in the Battle of Heligoland Bight and sinks fighting." },
    { d: "1915-07-26", k: "f", t: "V188 is torpedoed by the British submarine E16." },
    { d: "1915-12-17", k: "f", t: "V191 strikes a mine off Windau. The cruiser Bremen, coming to help, is mined too." },
    { d: "1916-03-26", k: "f", t: "The cruiser HMS Cleopatra rams and sinks G194 in the North Sea. There are no survivors." },
    { d: "1919", k: "s", t: "The peace treaty leaves a number of these boats to the Reichsmarine.", one: true }
  ],
  boats: [
    { name: "V187", text: "Lost in the first sea battle of the war. British sailors who stopped to pick up her crew were driven off and had to be rescued by a submarine.", fate: "Sunk 28 August 1914" }
  ],
  losses: [
    { d: "1914", to: "1918-07-07", t: "13 ships of this group for which a figure was found", killed: "406", wounded: "not found", note: "Added up from the figure for each ship in the list below. The figures come from one source.", one: true }
  ],
  doubt: ["The sources give a different date or end for 3 ships. The list of ships shows both."],
  photo: { src: "ships/de-tb-s138.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:SMS_V150_NH_45405.jpg", alt: "Photograph: V150, about 1908", caption: "V150, about 1908." },
  sources: [
    { title: "S138-class torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/S138-class_torpedo_boat" },
    { title: "German ocean-going torpedo boats and destroyers of World War I", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_ocean-going_torpedo_boats_and_destroyers_of_World_War_I" },
    { title: "SMS V187", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_V187" },
    { title: "SMS G194", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_G194" },
    { title: "S138 to G197", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/gtb1906/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-tb-v1",
  name: "V1 to S24",
  navy: "de",
  type: "torpedo-boat",
  war: ["ww1", "ww2"],
  builder: "AG Vulcan, Stettin; Germaniawerft, Kiel; Schichau, Elbing",
  commissioned: "1912-01-12",
  last: "1913-11-01",
  fateText: "26 boats: thirteen lost in the First World War",
  text: "Smaller boats ordered in 1911 to work closely with the submarines. They were called Admiral von Lans's cripples because they were so poor in a sea.",
  carried: "Two 8.8 cm guns, four 50 cm torpedo tubes, 18 mines.",
  log: [
    { d: "1914-11-06", k: "f", t: "S13 is lost when one of her own torpedoes explodes.", one: true },
    { d: "1915-04-21", k: "f", t: "S21 is cut in two by the cruiser Hamburg.", one: true },
    { d: "1916-05-31", to: "1916-06-01", k: "b", t: "Battle of Jutland. V4 loses her bow to an explosion in the night, probably a drifting torpedo or a mine, and is sunk by her own side." },
    { d: "1917-06-05", k: "f", t: "S20 is sunk off the coast of Flanders by HMS Centaur and other British cruisers." },
    { d: "1939", to: "1945", k: "s", t: "The survivors serve as escorts and training boats. G10 and G11 are lost in the last weeks of the war.", one: true }
  ],
  losses: [
    { d: "1914", to: "1918-05-03", t: "11 ships of this group for which a figure was found", killed: "392", wounded: "not found", note: "Added up from the figure for each ship in the list below. The figures come from one source.", one: true }
  ],
  photo: { src: "ships/de-tb-v1.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:SMS_V_2.jpg", alt: "Photograph: V2", caption: "V2." },
  sources: [
    { title: "V1-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/V1-class_destroyer" },
    { title: "German ocean-going torpedo boats and destroyers of World War I", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_ocean-going_torpedo_boats_and_destroyers_of_World_War_I" },
    { title: "SMS V4", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_V4" },
    { title: "SMS S20 (1912)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_S20_(1912)" },
    { title: "V1 to S24", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/gtb1911/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-tb-v25",
  name: "V25 to H147",
  navy: "de",
  type: "torpedo-boat",
  war: ["ww1"],
  builder: "AG Vulcan, Stettin and Hamburg; Schichau, Elbing; Germaniawerft, Kiel; Howaldtswerke, Kiel",
  commissioned: "1914-06-27",
  last: "1920-07-13",
  fateText: "About 95 boats completed; about 40 lost in the war",
  text: "The workhorses of the German flotillas. They attacked at Jutland, raided the Dover Strait from Flanders and followed the fleet to Scapa Flow. One night in November 1916 seven of them were lost to Russian mines.",
  carried: "Three 8.8 cm guns, later three 10.5 cm guns, six 50 cm torpedo tubes, 24 mines.",
  log: [
    { d: "1914-06-27", k: "s", t: "V25 enters service.", one: true },
    { d: "1916-05-31", to: "1916-06-01", k: "b", t: "Battle of Jutland. V27, V29, V48 and S35 are lost. The attack of the flotillas makes the British battle fleet turn away at the decisive moment." },
    { d: "1916-10-26", to: "1916-10-27", k: "b", t: "Boats from Flanders break into the Dover Strait and sink the destroyer HMS Flirt, a transport and six drifters." },
    { d: "1916-11-10", to: "1916-11-11", k: "f", t: "In the Gulf of Finland a raiding flotilla runs into Russian minefields. V75, S57, V72, G90, S58, S59 and V76 sink in one night.", one: true },
    { d: "1917-03-30", k: "f", t: "G87, G93 and G94 are lost on mines in the North Sea on the same day.", one: true },
    { d: "1917-04-21", k: "f", t: "G42 and G85 are sunk by the destroyers HMS Swift and HMS Broke in the Dover Strait." },
    { d: "1918-10", k: "f", t: "Boats that cannot leave Flanders are scuttled at Ghent and Bruges." },
    { d: "1919-06-21", k: "f", t: "Most of the boats interned at Scapa Flow go down with the fleet." }
  ],
  boats: [
    { name: "S35", text: "Lost at Jutland with everyone aboard, including men she had just saved from V29.", fate: "Sunk 31 May 1916" },
    { name: "V44 and V82", text: "Beached at Portsmouth after use as gunnery targets. Their remains can still be seen at low tide.", fate: "Hulks in Portsmouth Harbour" }
  ],
  losses: [
    { d: "1914", to: "1918-11-20", t: "31 ships of this group for which a figure was found", killed: "737", wounded: "not found", note: "Added up from the figure for each ship in the list below. The figures come from one source.", one: true }
  ],
  doubt: ["The sources give a different date or end for 12 ships. The list of ships shows both."],
  photo: { src: "ships/de-tb-v25.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:SMS_V_43.jpg", alt: "Photograph: V43, between 1915 and 1918", caption: "V43, between 1915 and 1918." },
  sources: [
    { title: "V25-class torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/V25-class_torpedo_boat" },
    { title: "German ocean-going torpedo boats and destroyers of World War I", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_ocean-going_torpedo_boats_and_destroyers_of_World_War_I" },
    { title: "Battle of Dover Strait (1916)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battle_of_Dover_Strait_(1916)" },
    { title: "Battle of Dover Strait (1917)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battle_of_Dover_Strait_(1917)" },
    { title: "V25 to H147", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/gtb1913/index.html" },
    { title: "V25 to H147", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/gtb1916mob/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-tb-b97",
  name: "B97 to B112, the first German destroyers",
  navy: "de",
  type: "destroyer",
  war: ["ww1"],
  builder: "Blohm & Voss, Hamburg; AG Vulcan, Stettin",
  commissioned: "1915-02-13",
  last: "1915-09-03",
  fateText: "Eight ships: V99 lost in 1915; six scuttled or beached at Scapa Flow",
  text: "Large, fast ships built around turbines that German yards had made for Russian destroyers. The Germans called them torpedo boat destroyers.",
  carried: "Four 8.8 cm guns, later four 10.5 cm guns, six 50 cm torpedo tubes, 24 mines.",
  log: [
    { d: "1915-02-13", k: "s", t: "B97 enters service." },
    { d: "1915-08-17", k: "f", t: "V99 fights the Russian destroyer Novik in the Irben Strait, runs onto mines and is lost." },
    { d: "1916-05-31", to: "1916-06-01", k: "b", t: "B98, V100, B109, B110, B111 and B112 are at Jutland. None is lost.", one: true },
    { d: "1919-06-22", k: "b", t: "B98, the mail boat, is the last German ship taken at Scapa Flow, a day after the fleet has sunk itself." }
  ],
  losses: [
    { d: "1915-08-17", t: "1 ships of this group for which a figure was found", killed: "21", wounded: "not found", note: "Added up from the figure for each ship in the list below. The figures come from one source.", one: true }
  ],
  photo: { src: "ships/de-tb-b97.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:SMS_V_99.jpg", alt: "Photograph: V99", caption: "V99." },
  sources: [
    { title: "B97-class torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/B97-class_torpedo_boat" },
    { title: "German ocean-going torpedo boats and destroyers of World War I", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_ocean-going_torpedo_boats_and_destroyers_of_World_War_I" },
    { title: "B97 to B112, the first German destroyers", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/torpedobootzerstorer/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-tb-s113",
  name: "S113 class and the unfinished boats of 1918",
  navy: "de",
  type: "destroyer",
  war: ["ww1"],
  builder: "Schichau, Elbing; AG Vulcan, Stettin; Germaniawerft, Kiel; Blohm & Voss, Hamburg; Howaldtswerke, Kiel",
  commissioned: "1918-07-31",
  last: "1919-08-05",
  fateText: "Two completed, for France and Italy; the rest broken up unfinished",
  text: "The largest destroyers of the First World War, with 15 cm guns like a cruiser's. The war ended before any of them could fight.",
  carried: "Four 15 cm guns, four 60 cm torpedo tubes, 40 mines.",
  log: [
    { d: "1918-07-31", k: "s", t: "V116 is finished for trials.", one: true },
    { d: "1920-05", k: "f", t: "Italy receives V116, which becomes Premuda, and France receives S113, which becomes Amiral Sénès.", one: true },
    { d: "1921", k: "f", t: "The unfinished hulls are broken up.", one: true }
  ],
  sources: [
    { title: "S113 class and the unfinished boats of 1918", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/gtb1916/index.html" },
    { title: "S113 class and the unfinished boats of 1918", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/gtb1918mob/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-tb-a",
  name: "A1 to A113, the coastal boats",
  navy: "de",
  type: "torpedo-boat",
  war: ["ww1"],
  builder: "AG Vulcan, Hamburg and Stettin; Schichau, Elbing",
  commissioned: "1915-01-29",
  last: "1918-09-20",
  fateText: "92 boats completed; about 20 lost",
  text: "Small torpedo boats for the shallow waters off Flanders. The first could be sent there in pieces by rail.",
  carried: "One 5 cm gun and two 45 cm torpedo tubes in the first series; two 8.8 cm guns and one tube in the later ones.",
  log: [
    { d: "1915-01-29", k: "s", t: "A1 enters service." },
    { d: "1915-05-01", k: "f", t: "A2 and A6 are sunk by British destroyers in a fight off the Noordhinder Bank." },
    { d: "1918-03-21", k: "b", t: "A7 and A19 are sunk in a night battle off Dunkirk with British and French destroyers." },
    { d: "1918-10", k: "f", t: "Many are abandoned or scuttled when the Germans leave Flanders. Belgium takes over a number of them.", one: true }
  ],
  doubt: ["The sources give a different date or end for 5 ships. The list of ships shows both."],
  photo: { src: "ships/de-tb-a.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:SMS_A_68.jpg", alt: "Photograph: A68", caption: "A68." },
  sources: [
    { title: "A-class torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/A-class_torpedo_boat" },
    { title: "German ocean-going torpedo boats and destroyers of World War I", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_ocean-going_torpedo_boats_and_destroyers_of_World_War_I" },
    { title: "A1 to A113, the coastal boats", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/tb1914/index.html" },
    { title: "A1 to A113, the coastal boats", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/tb1915/index.html" },
    { title: "A1 to A113, the coastal boats", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/torpedoboats/tb1916/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-mb-ww1",
  name: "M1 to M176, the first minesweepers",
  navy: "de",
  type: "minesweeper",
  war: ["ww1", "ww2"],
  builder: "Seebeck and Tecklenborg, Geestemünde; AG Neptun, Rostock; AG Vulcan and others",
  commissioned: "1915-07-17",
  last: "1920-10-26",
  fateText: "About 140 completed; about 30 lost in the First World War",
  text: "Until 1914 the Imperial Navy had no ships built for sweeping mines. These were so good that the design was built again in the Second World War, and some of the old ones served in it.",
  carried: "One or two 8.8 cm guns, or two or three 10.5 cm guns, and 30 mines.",
  log: [
    { d: "1915-07-17", k: "s", t: "M1 enters service.", one: true },
    { d: "1917-10", k: "b", t: "Minesweepers open the way for the landings on the islands of the Gulf of Riga.", one: true },
    { d: "1919", k: "s", t: "The boats clear the minefields of the North Sea and the Baltic.", one: true },
    { d: "1939-10-01", k: "f", t: "M85 strikes a mine and sinks.", one: true }
  ],
  losses: [
    { d: "1939-10-01", t: "M85 struck a mine", killed: "not found", wounded: "not found" }
  ],
  doubt: ["Men lost were not found for the boats sunk in the First World War. The list itself comes from one source, German Naval History."],
  sources: [
    { title: "M-class minesweeper (Germany)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/M-class_minesweeper_(Germany)" },
    { title: "M1 to M176, the first minesweepers", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/minehunters/m1914/index.html" },
    { title: "M1 to M176, the first minesweepers", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/minehunters/m1915/index.html" },
    { title: "M1 to M176, the first minesweepers", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/minehunters/m1916/index.html" },
    { title: "M1 to M176, the first minesweepers", publisher: "German Naval History", url: "https://german-navy.de/hochseeflotte/ships/minehunters/fm/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-z1934",
  name: "Type 1934 destroyers, Z1 to Z4",
  navy: "de",
  type: "destroyer",
  war: ["ww2"],
  builder: "Deutsche Werke, Kiel",
  commissioned: "1937-01-14",
  last: "1937-05-13",
  fateText: "Three sunk in 1940; Z4 broken up after the war",
  text: "Germany's first destroyers since the First World War. They were fast and heavily armed, and their engines and seaworthiness were poor. Two were lost in one night, attacked by a German bomber.",
  carried: "Five 12.7 cm guns, four 3.7 cm guns, six 2 cm guns, eight 53.3 cm torpedo tubes, 60 mines.",
  log: [
    { d: "1937-01-14", k: "s", t: "Z1 Leberecht Maass enters service, named after the admiral killed in 1914." },
    { d: "1939-08-27", k: "d", t: "Z3 Max Schultz rams and sinks the torpedo boat Tiger in the dark.", one: true },
    { d: "1939-09-03", k: "b", t: "Leberecht Maass is hit by a Polish coastal battery at Hela." },
    { d: "1940-02-22", k: "f", t: "Operation Wikinger. A German bomber attacks the flotilla by mistake near the Dogger Bank. Leberecht Maass is hit and sinks. Max Schultz sinks minutes later, probably on a British mine." },
    { d: "1940-04-10", k: "b", t: "First Battle of Narvik. Georg Thiele helps to sink the destroyers HMS Hardy and HMS Hunter and is badly damaged.", one: true },
    { d: "1940-04-13", k: "f", t: "Second Battle of Narvik. Georg Thiele blows the bow off HMS Eskimo with a torpedo, then is run ashore in the Rombaksfjord." },
    { d: "1942-12-31", k: "b", t: "Richard Beitzen is in the Battle of the Barents Sea.", one: true },
    { d: "1945-05-14", k: "f", t: "Richard Beitzen is handed to the British." }
  ],
  losses: [
    { d: "1939-09-03", t: "Leberecht Maass hit by a battery at Hela", killed: "4", wounded: "4", one: true },
    { d: "1940-02-22", t: "Leberecht Maass bombed in Operation Wikinger", killed: "280", wounded: "not found", note: "60 men were rescued.", one: true },
    { d: "1940-02-22", t: "Max Schultz mined in Operation Wikinger", killed: "308, all hands", wounded: "none", one: true },
    { d: "1940-04-10", t: "Georg Thiele, First Battle of Narvik", killed: "13", wounded: "not found", one: true },
    { d: "1940-04-13", t: "Georg Thiele, Second Battle of Narvik", killed: "14", wounded: "28", one: true }
  ],
  photo: { src: "ships/de-z1934.jpg", credit: "Imperial War Museums, A 24", url: "https://commons.wikimedia.org/wiki/File:GeorgThieleRunAground.jpg", alt: "Photograph: Z2 Georg Thiele aground in the Rombaksfjord near Narvik, 13 April 1940", caption: "Z2 Georg Thiele aground in the Rombaksfjord near Narvik, 13 April 1940." },
  sources: [
    { title: "Type 1934-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_1934-class_destroyer" },
    { title: "German destroyer Z1 Leberecht Maass", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z1_Leberecht_Maass" },
    { title: "German destroyer Z2 Georg Thiele", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z2_Georg_Thiele" },
    { title: "German destroyer Z3 Max Schultz", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z3_Max_Schultz" },
    { title: "German destroyer Z4 Richard Beitzen", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z4_Richard_Beitzen" },
    { title: "Operation Wikinger", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Operation_Wikinger" },
    { title: "Z1 Leberecht Maas", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1934/z1leberechtmaas/index.html" },
    { title: "Z2 Georg Thiele", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1934/z2georgthiele/index.html" },
    { title: "Z3 Max Schulz", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1934/z3maxschulz/index.html" },
    { title: "Z4 Richard Beitzen", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1934/z4richardbeitzen/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-z1934a",
  name: "Type 1934A destroyers, Z5 to Z16",
  navy: "de",
  type: "destroyer",
  war: ["ww2"],
  builder: "Deschimag, Bremen; Germaniawerft, Kiel; Blohm & Voss, Hamburg",
  commissioned: "1937-06-29",
  last: "1939-03-28",
  fateText: "Twelve ships: seven lost, five survived the war",
  text: "Improved versions of the first four destroyers. Four of the twelve were lost at Narvik in April 1940.",
  carried: "Five 12.7 cm guns, four 3.7 cm guns, six 2 cm guns, eight 53.3 cm torpedo tubes, 60 mines.",
  log: [
    { d: "1937-06-29", k: "s", t: "Z5 Paul Jacobi enters service." },
    { d: "1939-10", to: "1940-02", k: "b", t: "Night after night the destroyers lay mines off the English east coast. They sink dozens of merchant ships and three destroyers." },
    { d: "1940-04-13", k: "f", t: "Second Battle of Narvik. Erich Giese and Erich Koellner are sunk by gunfire. Wolfgang Zenker and Bernd von Arnim are scuttled when their ammunition is gone." },
    { d: "1940-06-08", k: "b", t: "Hans Lody helps to sink the liner Orama off Norway.", one: true },
    { d: "1942-01-25", k: "f", t: "Bruno Heinemann strikes two mines off Belgium and sinks." },
    { d: "1942-05-02", k: "f", t: "Hermann Schoemann is disabled by the cruiser HMS Edinburgh while attacking a convoy and is scuttled." },
    { d: "1942-12-31", k: "f", t: "Battle of the Barents Sea. Friedrich Eckoldt mistakes HMS Sheffield for Admiral Hipper and is destroyed at close range." }
  ],
  losses: [
    { d: "1939-09-04", t: "Hans Lody, a mine explodes while loading", killed: "2", wounded: "6", one: true },
    { d: "1940-04-13", t: "Erich Giese, Second Battle of Narvik", killed: "85", wounded: "not found", note: "83 in the battle and two later of wounds.", one: true },
    { d: "1940-04-13", t: "Erich Koellner, Second Battle of Narvik", killed: "31", wounded: "34", one: true },
    { d: "1940-10-10", t: "Hans Lody, air raid on Brest", killed: "2", wounded: "7", one: true },
    { d: "1941-12-29", t: "Paul Jacobi, bomb splinters at Wilhelmshaven", killed: "3", wounded: "not found", one: true },
    { d: "1942-01-25", t: "Bruno Heinemann mined", killed: "98", wounded: "not found", one: true },
    { d: "1942-05-02", t: "Hermann Schoemann, attack on convoy QP 11", killed: "8", wounded: "45", one: true },
    { d: "1942-12-31", t: "Friedrich Eckoldt, Battle of the Barents Sea", killed: "all hands", wounded: "none", one: true }
  ],
  photo: { src: "ships/de-z1934a.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Paul_Jakobi.jpg", alt: "Photograph: Z5 Paul Jacobi, 1938", caption: "Z5 Paul Jacobi, 1938." },
  sources: [
    { title: "Type 1934A-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_1934A-class_destroyer" },
    { title: "German destroyer Z7 Hermann Schoemann", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z7_Hermann_Schoemann" },
    { title: "German destroyer Z8 Bruno Heinemann", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z8_Bruno_Heinemann" },
    { title: "German destroyer Z12 Erich Giese", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z12_Erich_Giese" },
    { title: "German destroyer Z13 Erich Koellner", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z13_Erich_Koellner" },
    { title: "German destroyer Z16 Friedrich Eckoldt", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z16_Friedrich_Eckoldt" },
    { title: "Z7 Hermann Schoemann", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1934a/z7hermannschoemann/index.html" },
    { title: "Z8 Bruno Heinemann", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1934a/z8brunoheinemann/index.html" },
    { title: "Z10 Hans Lody", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1934a/z10hanslody/index.html" },
    { title: "Z16 Friedrich Eckoldt", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1934a/z16friedricheckoldt/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-z1936",
  name: "Type 1936 destroyers, Z17 to Z22",
  navy: "de",
  type: "destroyer",
  war: ["ww2"],
  builder: "Deschimag, Bremen",
  commissioned: "1938-08-29",
  last: "1939-09-24",
  fateText: "Six ships: five lost at Narvik; Karl Galster went to the Soviet Union",
  text: "The last destroyers finished before the war reached the fleet. Five of the six were gone after seven months, all at Narvik.",
  carried: "Five 12.7 cm guns, four 3.7 cm guns, seven 2 cm guns, eight 53.3 cm torpedo tubes, 60 mines.",
  log: [
    { d: "1938-08-29", k: "s", t: "Z17 Diether von Roeder enters service." },
    { d: "1940-04-09", k: "b", t: "Wilhelm Heidkamp leads ten destroyers with 2,000 mountain troops into Narvik and sinks the Norwegian coast defense ship Eidsvold." },
    { d: "1940-04-10", k: "f", t: "First Battle of Narvik. A British torpedo hits Wilhelm Heidkamp and kills Commodore Friedrich Bonte. Anton Schmitt is torpedoed and breaks in two." },
    { d: "1940-04-13", k: "f", t: "Second Battle of Narvik. Diether von Roeder, Hans Lüdemann and Hermann Künne are destroyed or scuttled." },
    { d: "1941-07", k: "b", t: "Karl Galster fights Soviet convoys and escorts in the Arctic." },
    { d: "1946", k: "f", t: "Karl Galster goes to the Soviet Union as Prochny." }
  ],
  losses: [
    { d: "1940-04-10", t: "Wilhelm Heidkamp, First Battle of Narvik", killed: "81", wounded: "not found", one: true },
    { d: "1940-04-10", t: "Anton Schmitt, First Battle of Narvik", killed: "more than 50 killed or wounded", wounded: "see killed", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/de-z1936.jpg", credit: "Royal Navy official photographer", url: "https://commons.wikimedia.org/wiki/File:Hermann_kunne_on_fire_13apr1940.jpg", alt: "Photograph: Z19 Hermann Künne burning near Narvik, 13 April 1940", caption: "Z19 Hermann Künne burning near Narvik, 13 April 1940." },
  sources: [
    { title: "Type 1936-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_1936-class_destroyer" },
    { title: "Battles of Narvik", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battles_of_Narvik" },
    { title: "German destroyer Z21 Wilhelm Heidkamp", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z21_Wilhelm_Heidkamp" },
    { title: "German destroyer Z22 Anton Schmitt", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z22_Anton_Schmitt" },
    { title: "German destroyer Z20 Karl Galster", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z20_Karl_Galster" },
    { title: "Z17 Diether von Roeder", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936/z17diethervonroeder/index.html" },
    { title: "Z20 Karl Galster", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936/z20karlgalster/index.html" },
    { title: "Z21 Wilhelm Heidkamp", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936/z21wilhelmheidkamp/index.html" },
    { title: "Z22 Anton Schmitt", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936/z22antonschmitt/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-z1936a",
  name: "Type 1936A destroyers, Z23 to Z39",
  navy: "de",
  type: "destroyer",
  war: ["ww2"],
  builder: "Deschimag, Bremen; Germaniawerft, Kiel",
  commissioned: "1940-01-11",
  last: "1943-08-21",
  fateText: "Fifteen ships: six lost in the war",
  text: "Often called the Narvik class, though they came after that battle. Their 15 cm guns were too heavy for them and made them wet and slow to load.",
  carried: "Four or five 15 cm guns, four 3.7 cm guns, five to eight 2 cm guns, eight 53.3 cm torpedo tubes, 60 mines.",
  log: [
    { d: "1940-09-15", k: "s", t: "Z23 enters service." },
    { d: "1942-03-29", k: "f", t: "Z26 is sunk by the cruiser HMS Trinidad and the destroyer HMS Eclipse while attacking convoy PQ 13." },
    { d: "1943-12-28", k: "f", t: "Battle of the Bay of Biscay. The cruisers HMS Glasgow and HMS Enterprise sink Z27 and two torpedo boats. Captain Hans Erdmenger, who led the destroyers, is killed aboard Z27." },
    { d: "1944-06-09", k: "f", t: "Battle off Ushant. Z32 is driven ashore by the Canadian destroyers Haida and Huron." },
    { d: "1944-08-25", k: "f", t: "Z24 sinks after an attack by rocket-firing aircraft off Le Verdon." },
    { d: "1945-03", k: "f", t: "British bombers sink Z28 at Sassnitz." }
  ],
  doubt: ["Neither source gives the dead of Z26, Z27, Z24, Z32 and Z28.", "The sources give a different date or end for 2 ships. The list of ships shows both."],
  photo: { src: "ships/de-z1936a.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:German_destroyer_Z39_underway_off_Boston_on_12_September_1945.jpg", alt: "Photograph: Z39 off Boston in American hands, 12 September 1945", caption: "Z39 off Boston in American hands, 12 September 1945." },
  sources: [
    { title: "Type 1936A-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_1936A-class_destroyer" },
    { title: "Battle of the Bay of Biscay", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battle_of_the_Bay_of_Biscay" },
    { title: "Battle of Ushant (1944)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battle_of_Ushant_(1944)" },
    { title: "Z24", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936a/z24/index.html" },
    { title: "Z26", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936a/z26/index.html" },
    { title: "Z27", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936a/z27/index.html" },
    { title: "Z28", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936a/z28/index.html" },
    { title: "Z32", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936amob/z32/index.html" },
    { title: "Z37", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936amob/z37/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-z1936b",
  name: "Type 1936B and foreign destroyers",
  navy: "de",
  type: "destroyer",
  war: ["ww2"],
  builder: "Deschimag, Bremen; Rotterdam Dry Dock; Yarrow, Glasgow",
  commissioned: "1942-03-21",
  last: "1944-03-24",
  fateText: "All five that saw service were lost",
  text: "The last new destroyers, and two foreign ones finished or repaired for German use: the Dutch Gerard Callenburgh and the Greek Vasilefs Georgios.",
  carried: "Five 12.7 cm guns, eight 53.3 cm torpedo tubes, 76 mines, and a growing number of anti-aircraft guns.",
  log: [
    { d: "1942-03-21", k: "s", t: "The repaired Greek destroyer enters service in the Mediterranean as ZG3, later Hermes.", one: true },
    { d: "1943-04-21", k: "b", t: "Hermes sinks the British submarine Splendid.", one: true },
    { d: "1943-05-07", k: "f", t: "Bombed and beyond repair, Hermes is sunk as a blockship at La Goulette, Tunis.", one: true },
    { d: "1944-06-09", k: "f", t: "Battle off Ushant. ZH1 is crippled and her crew scuttle her.", one: true },
    { d: "1944-12-12", k: "f", t: "Z35 and Z36 run into a German minefield off Estonia in the dark. Both blow up." },
    { d: "1945-05-03", k: "f", t: "Z43, worn out by weeks of shelling the advancing Soviets, is scuttled in the Geltinger Bucht." }
  ],
  losses: [
    { d: "1944-06-09", t: "ZH1, Battle off Ushant", killed: "39", wounded: "not found", one: true },
    { d: "1944-12-12", t: "Z35 mined off Estonia", killed: "all but 70 of the crew", wounded: "not found", one: true },
    { d: "1944-12-12", t: "Z36 mined off Estonia", killed: "all hands", wounded: "none", one: true }
  ],
  doubt: ["Hermes, ZH1 and their dates rest on Wikipedia alone.", "The sources give a different date or end for 1 ship. The list of ships shows both."],
  sources: [
    { title: "Type 1936B destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_1936B_destroyer" },
    { title: "German destroyer Z35", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z35" },
    { title: "German destroyer Z36", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z36" },
    { title: "German destroyer Z43", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Z43" },
    { title: "German destroyer ZH1", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_ZH1" },
    { title: "German destroyer Hermes (ZG3)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_destroyer_Hermes_(ZG3)" },
    { title: "Z35", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936b/z35/index.html" },
    { title: "Z36", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936b/z36/index.html" },
    { title: "Z43", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/destroyer/zerstorer1936b/z43/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-t1923",
  name: "Types 23 and 24, the birds and beasts of prey",
  navy: "de",
  type: "torpedo-boat",
  war: ["ww2"],
  builder: "Naval Dockyard, Wilhelmshaven",
  commissioned: "1926-10-01",
  last: "1929-06-01",
  fateText: "Twelve boats, all lost",
  text: "The first warships of any size that Germany built after 1918. Six were named after birds of prey and six after animals. They served off Spain in the civil war and in Norway and the Channel, and not one saw the end of the war.",
  carried: "Three 10.5 cm or 12.7 cm guns, six 53.3 cm torpedo tubes, 30 mines.",
  log: [
    { d: "1926-10-01", k: "s", t: "Möwe enters service." },
    { d: "1937-05-31", k: "b", t: "The boats escort Admiral Scheer when she shells Almería in Spain.", one: true },
    { d: "1939-08-27", k: "f", t: "Tiger is rammed by the destroyer Max Schultz and sinks.", one: true },
    { d: "1940-04-09", k: "b", t: "Albatros fights the Norwegian minelayer Olav Tryggvason at Horten and runs aground the next day." },
    { d: "1940-04-30", k: "f", t: "Leopard is rammed by the minelayer Preussen and sinks." },
    { d: "1940-07-26", k: "f", t: "Luchs, escorting the damaged Gneisenau, is hit by a torpedo." },
    { d: "1941-01-08", k: "f", t: "Wolf strikes a mine off Dover." },
    { d: "1942-05-13", k: "f", t: "Iltis and Seeadler are sunk by British motor torpedo boats while escorting the raider Stier through the Channel." },
    { d: "1944-05", to: "1944-06", k: "f", t: "Greif and Kondor are lost in May. In the night of 14 June 1944 a bombing raid on Le Havre destroys Falke, Jaguar and Möwe." }
  ],
  losses: [
    { d: "1939-08-27", t: "Tiger rammed by Max Schultz", killed: "2", wounded: "6", one: true },
    { d: "1940-04-30", t: "Leopard rammed by Preussen", killed: "1", wounded: "not found", note: "German Naval History says that he was the son of the fleet commander.", one: true },
    { d: "1940-07-26", t: "Luchs torpedoed", killed: "102", wounded: "not found", one: true },
    { d: "1941-01-08", t: "Wolf mined off Dover", killed: "45", wounded: "not found", one: true },
    { d: "1942-05-13", t: "Iltis torpedoed", killed: "115", wounded: "not found", note: "33 men were rescued.", one: true },
    { d: "1942-05-13", t: "Seeadler torpedoed", killed: "85", wounded: "not found", one: true },
    { d: "1944-06-14", t: "Jaguar bombed at Le Havre", killed: "16", wounded: "not found", one: true }
  ],
  doubt: ["Tiger was lost on 25 August 1939 in one source and on 27 August in the other. Sources also differ by a day or two on the loss of several boats, because the attacks came at night. Wikipedia credits the torpedo that sank Luchs to HMS Thames.", "The sources give a different date or end for 8 ships. The list of ships shows both."],
  photo: { src: "ships/de-t1923.jpg", credit: "US Naval History and Heritage Command", url: "https://commons.wikimedia.org/wiki/File:Type_23_torpedo_boat_NH_83007.jpg", alt: "Photograph: Boats of Type 23 in harbor, 1938", caption: "Boats of Type 23 in harbor, 1938." },
  sources: [
    { title: "Type 23 torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_23_torpedo_boat" },
    { title: "Type 24 torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_24_torpedo_boat" },
    { title: "German torpedo boat Luchs", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_Luchs" },
    { title: "German torpedo boat Iltis", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_Iltis" },
    { title: "German torpedo boat Seeadler", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_Seeadler" },
    { title: "German torpedo boat Wolf", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_Wolf" },
    { title: "German torpedo boat Tiger (1928)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_Tiger_(1928)" },
    { title: "Möwe", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/torpedoboot1923/mowe/index.html" },
    { title: "Albatros", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/torpedoboot1923/albatros/index.html" },
    { title: "Iltis", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/torpedoboot1924/iltis/index.html" },
    { title: "Leopard", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/torpedoboot1924/leopard/index.html" },
    { title: "Jaguar", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/torpedoboot1924/jaguar/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-t1935",
  name: "Types 35 and 37, T1 to T21",
  navy: "de",
  type: "torpedo-boat",
  war: ["ww2"],
  builder: "Schichau, Elbing; Deschimag, Bremen",
  commissioned: "1939-10-08",
  last: "1942-07-11",
  fateText: "21 boats: twelve lost",
  text: "Small fast torpedo boats that were meant to slip under the treaty limits. Their steam plants broke down so often that several spent most of the war in dock.",
  carried: "One 10.5 cm gun, one 3.7 cm gun, two to eight 2 cm guns, six 53.3 cm torpedo tubes, 30 mines.",
  log: [
    { d: "1939-10-08", k: "s", t: "T8 enters service, the first of the class." },
    { d: "1940-09-18", k: "d", t: "Bombs sink T3 at Le Havre. She is raised and repaired." },
    { d: "1940-11-07", k: "f", t: "On a raid toward Scotland, T6 strikes a mine and sinks." },
    { d: "1942-02-11", to: "1942-02-13", k: "b", t: "The boats escort Scharnhorst, Gneisenau and Prinz Eugen up the Channel." },
    { d: "1944-07-29", k: "f", t: "T2 and T7 are sunk by American bombers at Bremen." },
    { d: "1945-03-14", k: "f", t: "T3 and T5 strike Soviet mines off Hela while carrying refugees." }
  ],
  losses: [
    { d: "1940-09-18", t: "T3 bombed at Le Havre", killed: "9", wounded: "not found", one: true },
    { d: "1940-11-07", t: "T6 mined", killed: "48", wounded: "not found", one: true },
    { d: "1941-11-28", t: "T7 in a fight with British motor torpedo boats", killed: "3", wounded: "3", one: true },
    { d: "1945-03-14", t: "T3 mined off Hela", killed: "about 300, refugees included", wounded: "not found", one: true },
    { d: "1945-03-14", t: "T5 mined off Hela", killed: "20", wounded: "not found", one: true },
    { d: "1945-04-09", t: "T1 bombed at Kiel", killed: "9", wounded: "not found", one: true }
  ],
  doubt: ["The sources give a different date or end for 5 ships. The list of ships shows both."],
  photo: { src: "ships/de-t1935.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:German_Torpedo_Boat_T_21_at_sea_on_2_July_1946.jpg", alt: "Photograph: T21 at sea in American hands, 2 July 1946", caption: "T21 at sea in American hands, 2 July 1946." },
  sources: [
    { title: "Type 35 torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_35_torpedo_boat" },
    { title: "Type 37 torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_37_torpedo_boat" },
    { title: "German torpedo boat T3", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_T3" },
    { title: "German torpedo boat T6", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_T6" },
    { title: "German torpedo boat T5", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_T5" },
    { title: "T3", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/torpedoboot1935/t3/index.html" },
    { title: "T6", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/torpedoboot1935/t6/index.html" },
    { title: "T2", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/torpedoboot1935/t2/index.html" },
    { title: "T13", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/torpedoboot1937/t13/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-t1939",
  name: "Type 39 fleet torpedo boats, T22 to T36",
  navy: "de",
  type: "torpedo-boat",
  war: ["ww2"],
  builder: "Schichau, Elbing",
  commissioned: "1942-02-28",
  last: "1944-12-09",
  fateText: "Fifteen boats: eleven lost",
  text: "Really small destroyers, and the best torpedo boats Germany built. They fought in the Channel, the Bay of Biscay and the Gulf of Finland. T36 saved 564 people from the liner Wilhelm Gustloff.",
  carried: "Four 10.5 cm guns, four 3.7 cm guns, eight or more 2 cm guns, six 53.3 cm torpedo tubes, 50 mines.",
  log: [
    { d: "1942-02-28", k: "s", t: "T22 enters service." },
    { d: "1943-10-23", k: "b", t: "Battle of Sept-Îles. T22, T23 and their consorts torpedo the cruiser HMS Charybdis and the destroyer HMS Limbourne without loss to themselves." },
    { d: "1943-12-28", k: "f", t: "T25 and T26 are sunk by British cruisers in the Bay of Biscay." },
    { d: "1944-04-26", k: "f", t: "T29 is sunk by four Allied destroyers off Brittany." },
    { d: "1944-04-29", k: "b", t: "T24 torpedoes the Canadian destroyer Athabaskan. T27 is driven ashore." },
    { d: "1944-06-20", k: "f", t: "T31 is sunk by Soviet motor torpedo boats off Finland." },
    { d: "1944-08-18", k: "f", t: "T22, T30 and T32 run into a German minefield in Narva Bay." },
    { d: "1944-08-24", k: "f", t: "T24 is sunk by aircraft off Le Verdon." },
    { d: "1944-11-20", k: "f", t: "T34 is mined off Cape Arkona." },
    { d: "1945-01-30", k: "s", t: "T36 rescues 564 people from the torpedoed Wilhelm Gustloff.", one: true },
    { d: "1945-05", k: "f", t: "T36 is sunk by Soviet aircraft in the last days of the war." }
  ],
  losses: [
    { d: "1943-12-28", t: "T25, Battle of the Bay of Biscay", killed: "85", wounded: "not found", one: true },
    { d: "1943-12-28", t: "T26, Battle of the Bay of Biscay", killed: "90", wounded: "not found", one: true },
    { d: "1944-04-26", t: "T29 sunk off Brittany", killed: "137", wounded: "not found", one: true },
    { d: "1944-04-29", t: "T27 driven ashore", killed: "11", wounded: "not found", one: true },
    { d: "1944-06-20", t: "T31 torpedoed off Finland", killed: "82", wounded: "not found", one: true },
    { d: "1944-08-18", t: "T22 mined in Narva Bay", killed: "143", wounded: "not found", one: true },
    { d: "1944-08-18", t: "T30 mined in Narva Bay", killed: "137", wounded: "not found", one: true },
    { d: "1944-08-18", t: "T32 mined in Narva Bay", killed: "137", wounded: "not found", one: true },
    { d: "1944-08-24", t: "T24 bombed off Le Verdon", killed: "18", wounded: "not found", one: true },
    { d: "1944-11-20", t: "T34 mined off Cape Arkona", killed: "62", wounded: "not found", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/de-t1939.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:T_35_August_1945_as_DD_395.jpg", alt: "Photograph: T35 as the American DD-935, 1945", caption: "T35 as the American DD-935, 1945." },
  sources: [
    { title: "Type 39 torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_39_torpedo_boat" },
    { title: "Battle of Sept-Îles", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battle_of_Sept-%C3%8Eles" },
    { title: "German torpedo boat T29", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_T29" },
    { title: "German torpedo boat T24", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_T24" },
    { title: "German torpedo boat T31", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_T31" },
    { title: "German torpedo boat T36", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_T36" },
    { title: "T23", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/flottentorpedoboot1939/t23/index.html" },
    { title: "T24", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/flottentorpedoboot1939/t24/index.html" },
    { title: "T25", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/flottentorpedoboot1939/t25/index.html" },
    { title: "T29", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/flottentorpedoboot1939/t29/index.html" },
    { title: "T36", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/flottentorpedoboot1939/t36/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-t-unfinished",
  name: "Types 40 and 41, never finished",
  navy: "de",
  type: "torpedo-boat",
  war: ["ww2"],
  builder: "Wilton-Fijenoord and other Dutch yards; Schichau, Elbing",
  fateText: "None completed",
  text: "Large torpedo boats ordered in the occupied Netherlands and at Elbing. The first Dutch-built hull was torpedoed on tow to Germany, and T37, the most advanced of the Schichau boats, was taken west in January 1945 almost complete.",
  carried: "Four 12.7 cm guns or four 10.5 cm guns, six or eight 53.3 cm torpedo tubes planned.",
  log: [
    { d: "1944-09-12", k: "f", t: "T61 is hit by an air-launched torpedo off Den Helder and beached." },
    { d: "1945-01-26", k: "s", t: "T37, almost complete, is towed west from Elbing.", one: true }
  ],
  sources: [
    { title: "Type 40 torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_40_torpedo_boat" },
    { title: "Type 41 torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Type_41_torpedo_boat" },
    { title: "Types 40 and 41, never finished", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/flottentorpedoboot1940/index.html" },
    { title: "Types 40 and 41, never finished", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/torpedoboats/flottentorpedoboot1941/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-ta-boats",
  name: "Captured torpedo boats, TA1 to TA49 and others",
  navy: "de",
  type: "torpedo-boat",
  war: ["ww2"],
  builder: "French, Italian, Greek, Norwegian and Yugoslav yards",
  fateText: "49 numbers given out; about 40 boats served, and almost all were lost",
  text: "After Italy surrendered in September 1943 the German navy took over dozens of Italian, Greek and Yugoslav destroyers and torpedo boats. They carried on the war in the Aegean and the Adriatic until they were bombed, mined or scuttled.",
  carried: "Two to four guns of 10 cm to 14 cm, up to six torpedo tubes.",
  log: [
    { d: "1940", k: "s", t: "Six Norwegian torpedo boats are taken over under names such as Löwe and Tiger.", one: true },
    { d: "1943-09", k: "s", t: "Italian ships are seized in the ports of the Aegean, the Adriatic and the Ligurian Sea.", one: true },
    { d: "1945-03-18", k: "b", t: "Battle of the Ligurian Sea, the last surface action the Kriegsmarine fights. The British destroyers Lookout and Meteor sink TA24 and TA29. TA32 escapes.", one: true },
    { d: "1945-04-24", k: "f", t: "The last boats are scuttled at Genoa.", one: true }
  ],
  doubt: ["The list comes from one source, Wikipedia. TA7 was used twice, and the boats taken over at the start of the German occupation of Greece and France were not all used."],
  sources: [
    { title: "Battle of the Ligurian Sea", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battle_of_the_Ligurian_Sea" },
    { title: "German torpedo boat TA32", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_torpedo_boat_TA32" },
    { title: "Torpedoboot Ausland", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Torpedoboot_Ausland" }
  ],
  roster: "classes"
},
{
  id: "de-f-boats",
  name: "F1 to F10, the fleet escorts",
  navy: "de",
  type: "escort",
  war: ["ww2"],
  builder: "Germaniawerft, Kiel; Blohm & Voss, Hamburg; Naval Dockyard, Wilhelmshaven",
  commissioned: "1935-12-15",
  last: "1938-08-12",
  fateText: "Ten ships: four or five lost",
  text: "Escorts whose high-pressure boilers failed so often, and which were so wet, that they were withdrawn from the front in 1939 and used as tenders.",
  carried: "Two 10.5 cm guns, four 3.7 cm guns, four 2 cm guns, depth charges, 62 mines.",
  log: [
    { d: "1935-12-15", k: "s", t: "F1 enters service.", one: true },
    { d: "1939-12-14", k: "f", t: "F9 is torpedoed by the British submarine Ursula while screening the damaged cruiser Leipzig.", one: true },
    { d: "1940", to: "1945", k: "s", t: "The others serve as tenders and headquarters ships." },
    { d: "1945-01-29", k: "f", t: "F5 is sunk." },
    { d: "1945-03-30", k: "f", t: "F6 is sunk by bombs." }
  ],
  losses: [
    { d: "1939-12-14", t: "F9 torpedoed by HMS Ursula", killed: "not found", wounded: "not found" }
  ],
  photo: { src: "ships/de-f-boats.jpg", credit: "National Museum of the US Navy", url: "https://commons.wikimedia.org/wiki/File:Lot-2275-31_(26582519310).jpg", alt: "Photograph: A fleet escort of the F class", caption: "A fleet escort of the F class." },
  sources: [
    { title: "F-class escort ship", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/F-class_escort_ship" },
    { title: "F1", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/escorts/flottenbegleiter/f1/index.html" },
    { title: "F5", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/escorts/flottenbegleiter/f5/index.html" },
    { title: "F6", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/escorts/flottenbegleiter/f6/index.html" },
    { title: "F9", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/escorts/flottenbegleiter/f9/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-ml-ww2",
  name: "Minelayers of the Second World War",
  navy: "de",
  type: "minelayer",
  war: ["ww2"],
  builder: "Deschimag, Bremen; Naval Dockyard, Wilhelmshaven; and foreign yards",
  commissioned: "1932-07-14",
  last: "1942-07-19",
  fateText: "Most lost between 1940 and 1944",
  text: "The gunnery training ships Brummer and Bremse, which were built to lay mines in wartime, and captured or requisitioned ships that joined them. Bremse sacrificed herself in 1941 to save two troopships.",
  carried: "Brummer and Bremse: four 10.5 cm to 12.7 cm guns and up to 450 mines. The others carried light guns and mines.",
  log: [
    { d: "1940-04-14", to: "1940-04-15", k: "f", t: "Brummer, on the way back from Norway, is torpedoed by the British submarine Sterlet and loses her bow. She sinks after hours in tow.", one: true },
    { d: "1941-09-07", k: "f", t: "Bremse is overwhelmed by the cruisers HMS Nigeria and HMS Aurora off the Arctic coast. The two troopships she was escorting get away." },
    { d: "1943-09-21", k: "f", t: "Brandenburg is sunk by the British submarine Unseen off Bastia.", one: true },
    { d: "1944-02-12", k: "f", t: "Niedersachsen is sunk in the Mediterranean by a British submarine.", one: true },
    { d: "1944-09-22", k: "f", t: "Drache, the best known minelayer of the Aegean, is destroyed by aircraft at Samos." }
  ],
  boats: [
    { name: "Drache", text: "The former Yugoslav Zmaj. In 1942 she tested the Fl 282, one of the first helicopters to work from a ship.", fate: "Destroyed at Vathy, Samos, 22 September 1944" }
  ],
  losses: [
    { d: "1940-04-14", t: "Brummer torpedoed by HMS Sterlet", killed: "not found", wounded: "not found" },
    { d: "1941-09-07", t: "Bremse sunk by HMS Nigeria and HMS Aurora", killed: "160", wounded: "not found", one: true },
    { d: "1944-09-22", t: "Drache bombed at Samos", killed: "not found", wounded: "not found" }
  ],
  photo: { src: "ships/de-ml-ww2.jpg", credit: "Royal Air Force official photographer", url: "https://commons.wikimedia.org/wiki/File:Zmaj_C4711.jpg", alt: "Photograph: The attack that destroyed Drache at Vathy on Samos, 22 September 1944", caption: "The attack that destroyed Drache at Vathy on Samos, 22 September 1944." },
  sources: [
    { title: "German training ship Bremse", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_training_ship_Bremse" },
    { title: "German training ship Brummer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_training_ship_Brummer" },
    { title: "German minelayer Drache", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_minelayer_Drache" },
    { title: "German minelayer Hansestadt Danzig", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_minelayer_Hansestadt_Danzig" },
    { title: "Bremse", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/training/bremse/index.html" },
    { title: "Brummer", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/training/brummer/index.html" },
    { title: "Drache", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/minelayer/drache/index.html" },
    { title: "Brummer", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/minelayer/brummer/index.html" },
    { title: "Brandenburg", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/minelayer/brandenburg/index.html" },
    { title: "Niedersachsen", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/minelayer/niedersachsen/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-tenders",
  name: "Fleet tenders and the state yacht Grille",
  navy: "de",
  type: "escort",
  war: ["ww2"],
  builder: "Various yards",
  commissioned: "1934-09-24",
  last: "1943-11-06",
  fateText: "Two or three lost at the end of the war",
  text: "Headquarters and supply ships for submarines and motor torpedo boats, armed well enough to look after themselves, and Hitler's state yacht, which also laid mines.",
  carried: "Up to four 10.5 cm or 12.7 cm guns and light anti-aircraft guns. Grille: three 12.7 cm guns and 228 mines.",
  log: [
    { d: "1935-05-19", k: "s", t: "Grille enters service." },
    { d: "1939-09", k: "s", t: "Grille joins the minelayers in the North Sea." },
    { d: "1944-12-18", k: "f", t: "Waldemar Kophamel is sunk by bombs at Gotenhafen.", one: true },
    { d: "1945-04-08", k: "f", t: "Wilhelm Bauer is burned out off Warnemünde after an air attack.", one: true },
    { d: "1945-05-10", k: "f", t: "Carl Peters strikes a mine after the surrender." },
    { d: "1951", k: "f", t: "Grille is scrapped in the United States." }
  ],
  photo: { src: "ships/de-tenders.jpg", credit: "Gerd Urbahns, Bundesarchiv, DVM 10 Bild-23-63-30", url: "https://commons.wikimedia.org/wiki/File:Bundesarchiv_DVM_10_Bild-23-63-30,_Staatsjacht_Aviso_%22Grille%22.jpg", alt: "Photograph: The state yacht Grille, between 1935 and 1939", caption: "The state yacht Grille, between 1935 and 1939.", license: "CC BY-SA 3.0 DE" },
  sources: [
    { title: "German aviso Grille", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_aviso_Grille" },
    { title: "German fleet tender Adolf Lüderitz", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_fleet_tender_Adolf_L%C3%BCderitz" },
    { title: "German fleet tender Carl Peters", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_fleet_tender_Carl_Peters" },
    { title: "Grille", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/misc/grille/index.html" },
    { title: "Tsingtau", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/fleettender/tsingtau/index.html" },
    { title: "Carl Peters", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/fleettender/carlpeters/index.html" },
    { title: "Waldemar Kophamel", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/fleettender/waldemarkophamel/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-m35",
  name: "Minesweepers of Types 35, 40 and 43",
  navy: "de",
  type: "minesweeper",
  war: ["ww2"],
  builder: "Stülcken, Hamburg; Oderwerke, Stettin; AG Neptun, Rostock; and other yards",
  commissioned: "1938-09-01",
  last: "1945-10-05",
  fateText: "About 214 completed; about 90 lost",
  text: "The all-purpose ships of the Kriegsmarine. They swept and laid mines, escorted convoys, hunted submarines and brought troops and refugees home. Type 35 burned oil. Type 40 went back to coal, which Germany had.",
  carried: "One or two 10.5 cm guns, one or two 3.7 cm guns, up to nine 2 cm guns, 30 mines, depth charges.",
  log: [
    { d: "1938-09-01", k: "s", t: "M1 enters service.", one: true },
    { d: "1944-08", k: "f", t: "A large part of the flotillas in western France is lost or scuttled in the Biscay ports.", one: true },
    { d: "1945", to: "1947", k: "s", t: "The survivors clear European waters for the Allies, crewed by Germans." },
    { d: "1946", to: "1951", k: "f", t: "They are shared out among the Allies. Most go to the Soviet Union, the United States, Britain and France." }
  ],
  doubt: ["Men lost were not found for single boats. The list comes from one source, German Naval History."],
  photo: { src: "ships/de-m35.jpg", credit: "Vater, Bundesarchiv, Bild 101II-M2KBK-249-32", url: "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_101II-M2KBK-249-32,_Frankreich,_M-Boot_auf_See.jpg", alt: "Photograph: A minesweeper off France, 1941", caption: "A minesweeper off France, 1941.", license: "CC BY-SA 3.0 DE" },
  sources: [
    { title: "M-class minesweeper (Germany)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/M-class_minesweeper_(Germany)" },
    { title: "Minesweepers of Types 35, 40 and 43", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/minehunter/mboot35/index.html" },
    { title: "Minesweepers of Types 35, 40 and 43", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/minehunter/mboot40/index.html" },
    { title: "Minesweepers of Types 35, 40 and 43", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/minehunter/mboot43/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-s-boats",
  name: "S-boats of the Second World War",
  navy: "de",
  type: "motor-torpedo-boat",
  war: ["ww2"],
  builder: "Lürssen, Vegesack; Schlichting, Travemünde; Danziger Waggonfabrik",
  commissioned: "0942-03-27",
  last: "1945-04-19",
  fateText: "About 230 boats; about 140 lost",
  text: "The fast motor torpedo boats that the British called E-boats. They ruled the Channel at night for years. In April 1944 they sank two American landing ships off Slapton Sands in a rehearsal for D-Day.",
  carried: "Two 53.3 cm torpedo tubes with four torpedoes, 2 cm to 4 cm guns, mines.",
  log: [
    { d: "1932-04-22", k: "s", t: "S2, the first boat of the series, enters service." },
    { d: "1941-11", k: "s", t: "Boats reach the Mediterranean by way of the Rhine and the French canals. In 1942 others go to the Black Sea by road and river." },
    { d: "1942-06", k: "b", t: "Boats in the Mediterranean sink or damage British cruisers and destroyers on the way to Malta." },
    { d: "1944-04-28", k: "b", t: "Nine boats from Cherbourg attack an American convoy in Lyme Bay during Exercise Tiger. Two landing ships sink and 749 Americans die." },
    { d: "1944-06-14", k: "f", t: "British bombers destroy most of the boats at Le Havre." },
    { d: "1945-05", k: "f", t: "The survivors surrender or are scuttled." }
  ],
  doubt: ["Men lost were not found for single boats. The list comes from one source, German Naval History. Some boats stand in it as a group, because they were canceled or never finished."],
  photo: { src: "ships/de-s-boats.jpg", credit: "Lieutenant J.E. Russell, Royal Navy", url: "https://commons.wikimedia.org/wiki/File:German_E-Boat_S_204_surrenders_at_Felixstowe_on_13_May_1945.jpg", alt: "Photograph: S204 surrenders at Felixstowe, 13 May 1945", caption: "S204 surrenders at Felixstowe, 13 May 1945." },
  sources: [
    { title: "E-boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/E-boat" },
    { title: "Exercise Tiger", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Exercise_Tiger" },
    { title: "S-boats of the Second World War", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/fastattack/schnellboot1931/index.html" },
    { title: "S-boats of the Second World War", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/fastattack/schnellboot1933/index.html" },
    { title: "S-boats of the Second World War", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/fastattack/schnellboot1934/index.html" },
    { title: "S-boats of the Second World War", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/fastattack/schnellboot1937/index.html" },
    { title: "S-boats of the Second World War", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/fastattack/schnellboot1939/index.html" },
    { title: "S-boats of the Second World War", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/fastattack/schnellboot1940/index.html" }
  ],
  roster: "classes"
},
{
  id: "de-small-fast",
  name: "Light motor boats, LS and KM types",
  navy: "de",
  type: "motor-torpedo-boat",
  war: ["ww2"],
  builder: "Dornier, Friedrichshafen; Danish and German boatyards",
  commissioned: "1940-06-14",
  last: "1944-07-12",
  fateText: "About 60 boats; few survived",
  text: "Tiny craft. The LS boats were carried by the raiders and launched for night attacks, and one of them, Esau, sank ships from the raider Michel. The KM boats laid mines on Lake Peipus and in the Adriatic.",
  carried: "LS type: two 45 cm torpedoes or mines and one 2 cm gun. KM type: four mines.",
  log: [
    { d: "1940-06-14", k: "s", t: "LS2 Meteorit goes aboard the raider Komet.", one: true },
    { d: "1942-04-22", k: "b", t: "LS4 Esau, launched by Michel, sinks the American tanker Connecticut.", one: true },
    { d: "1944-02", k: "s", t: "Some KM boats, now called KS, serve in the flotilla on Lake Peipus." }
  ],
  sources: [
    { title: "Light motor boats, LS and KM types", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/fastattack/ls/index.html" },
    { title: "Light motor boats, LS and KM types", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/fastattack/km/index.html" },
    { title: "German auxiliary cruiser Michel", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/German_auxiliary_cruiser_Michel" }
  ],
  roster: "classes"
},
{
  id: "de-r-boats",
  name: "R-boats, the motor minesweepers",
  navy: "de",
  type: "minesweeper",
  war: ["ww2"],
  builder: "Abeking & Rasmussen, Lemwerder; Schlichting, Travemünde; Burmester, Bremen",
  fateText: "424 built",
  text: "Small wooden motor boats that swept mines, escorted convoys and laid mines close to the enemy's coast. British sailors knew them from the night battles of the Channel. They were given numbers, not names, and no source used here lists what became of each of them.",
  carried: "One 3.7 cm gun, up to six 2 cm guns, 10 to 12 mines.",
  log: [
    { d: "1939", to: "1945", k: "s", t: "The boats serve in every theater from Norway to the Black Sea.", one: true },
    { d: "1945", to: "1957", k: "s", t: "Many sweep mines for the Allies after the war, and 24 join the new West German navy.", one: true }
  ],
  doubt: ["There is no list of single boats, and men lost were not found."],
  photo: { src: "ships/de-r-boats.jpg", credit: "Werner Willmann", url: "https://commons.wikimedia.org/wiki/File:Räumboot_Algol.jpg", alt: "Photograph: The motor minesweeper Algol in 1958, serving the West German navy", caption: "The motor minesweeper Algol in 1958, serving the West German navy." },
  sources: [
    { title: "R boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/R_boat" },
    { title: "R-boats, the motor minesweepers", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/minehunter/rboat/index.html" }
  ]
},
{
  id: "de-sperrbrecher",
  name: "Barrage breakers and patrol boats",
  navy: "de",
  type: "escort",
  war: ["ww1", "ww2"],
  builder: "Merchant ships and trawlers",
  fateText: "Thirty barrage breakers in the First World War, eight of them lost; over 100 in the Second, about half of them lost",
  text: "The unglamorous end of the navy: merchant ships filled with buoyant cargo that steamed ahead of others through minefields, and fishing boats armed as patrol vessels, the Vorpostenboote.",
  carried: "Barrage breakers: 10.5 cm guns, many light anti-aircraft guns and a large magnet in the bow. Patrol boats: one 8.8 cm gun and light guns.",
  log: [
    { d: "1914", to: "1918", k: "s", t: "Sperrbrecher are used in the First World War to test swept channels.", one: true },
    { d: "1939", k: "s", t: "The idea is taken up again. Over 100 ships serve in the Second World War." },
    { d: "1942-03-28", k: "b", t: "Sperrbrecher 137 fires on the British force that attacks Saint-Nazaire and is badly hit.", one: true }
  ],
  doubt: ["There is no list of single vessels here, and men lost were not found."],
  photo: { src: "ships/de-sperrbrecher.jpg", credit: "Commons, KuK", url: "https://commons.wikimedia.org/wiki/File:Sperrbrecher_131_-_2.jpg", alt: "Photograph: Sperrbrecher 131", caption: "Sperrbrecher 131." },
  sources: [
    { title: "Sperrbrecher", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Sperrbrecher" },
    { title: "Vorpostenboot", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Vorpostenboot" },
    { title: "Barrage breakers and patrol boats", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/minehunter/sperrbrecher/index.html" },
    { title: "Barrage breakers and patrol boats", publisher: "German Naval History", url: "https://german-navy.de/kriegsmarine/ships/misc/vorpostenboot/index.html" }
  ]
}
]);
