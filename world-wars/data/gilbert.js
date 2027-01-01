/* Chapters of Martin Gilbert's The Second World War, matched to events by the dates in the chapter titles, and corrected from the pages themselves on 29 December 2026.
   This is a reading guide. The pages that back a claim are in the "sources" of each event. "chapters" is the book's contents list. "events" gives [first, last] chapter for an event id. */
WWH.gilbert = {
  contents: "https://www.perlego.com/book/2441176/the-second-world-war-a-complete-history-pdf",
  chapters: [
    "The German invasion of Poland, September 1939", "Poland defeated, October 1939", "Finland defiant, November 1939", "The Scandinavian cockpit, winter 1939–1940", "The German attack in the West, May 1940",
    "Dunkirk, May 1940", "The battle for France, June 1940", "France's agony, Britain's resolve, June–July 1940", "The battle for Britain, August–September 1940", "\"The war is won!\" (Hitler), October 1940",
    "The \"new order of tyranny\" (Roosevelt), winter 1940–1941", "The widening war, January–March 1941", "The German conquest of Yugoslavia and Greece, April 1941", "The fall of Crete; war in Africa, April–May 1941", "The German invasion of Russia, June 1941",
    "Terror in the East, July–August 1941", "Towards Leningrad, Moscow and Kiev, September 1941", "Russia at bay, September–October 1941", "\"Deciding the fate of Europe\" (Hitler), November 1941", "The limits of German conquest, December 1941",
    "Japan strikes, December 1941", "\"We are no longer alone\" (Churchill), New Year 1942", "Global war, February–April 1942", "The spread of resistance and terror, summer 1942", "Axis triumphs, July 1942",
    "Guadalcanal, Dieppe, El Alamein, August–September 1942", "Stalingrad and \"Torch\", September–October 1942", "The turn of the tide for the Allies, winter 1942", "Casablanca: blueprint for victory, January 1943", "The German armies in danger, February 1943",
    "\"Drive the enemy into the sea\" (Montgomery), spring 1943", "\"The first crack in the Axis\" (Roosevelt), summer 1943", "Germany and Japan in retreat, autumn 1943", "\"Bleeding to death in the East\" (Goebbels), winter 1943", "Anzio, Cassino, Kwajalein, January–February 1944",
    "Bombing, deportation, and mass murder, February–March 1944", "Resistance, sabotage and deception, spring 1944", "D-Day, June 1944", "Germany encircled, July 1944", "The battles for Poland and France, summer 1944",
    "The bitter-sweet path of liberation, autumn 1944", "Into Germany; towards the Philippines, September 1944", "Fighting for every mile, October–November 1944", "Flying bombs, suicide pilots, death marches, January 1945", "Berlin, Manila, Dresden, Tokyo, February–March 1945",
    "The Axis in disarray; the Allies in conflict, March–April 1945", "The deaths of Roosevelt, Mussolini and Hitler, April 1945", "The end of the war in Europe, May 1945", "Germany in defeat, Japan unbowed, May–July 1945", "Alamogordo, Potsdam, Hiroshima, July–August 1945",
    "The defeat of Japan, August 1945", "Retribution and Remembrance, 1945–1952", "\"Unfinished business\", 1953–1989"
  ],
  events: {
    "nazi-soviet-pact": [1, 1], "invasion-of-poland": [1, 2], "soviet-invasion-poland": [1, 1], "winter-war": [3, 4], "katyn": [4, 4], "denmark-norway": [4, 7], "fall-of-france": [5, 8], "dunkirk": [6, 6], "battle-of-britain": [8, 10], "eagle-day": [8, 9], "hardest-day": [9, 9], "battle-of-britain-day": [9, 9], "sea-lion": [8, 10], "tripartite-pact": [10, 10], "warsaw-ghetto": [10, 11],
    "balkans-1941": [11, 13], "denmark-strait": [14, 14], "bismarck-sunk": [14, 17], "barbarossa": [14, 15], "atlantic-charter": [17, 17], "leningrad": [17, 29], "babyn-yar": [17, 18], "moscow-1941": [20, 20], "pearl-harbor": [21, 21], "germany-declares-war-us": [20, 21],
    "wannsee": [22, 22], "singapore": [22, 23], "bataan": [23, 23], "midway": [24, 24], "treblinka-deportations": [25, 26], "guadalcanal": [26, 29], "el-alamein": [27, 28], "stalingrad": [26, 30], "casablanca": [29, 29],
    "u-559": [27, 28], "operation-torch": [27, 28], "new-guinea-1942": [25, 29], "naval-battle-guadalcanal": [27, 27], "toulon-scuttling": [28, 28], "barents-sea": [28, 29], "sidi-bou-zid": [30, 30], "kasserine": [30, 30], "kharkov-1943": [30, 31], "convoy-battles-1943": [30, 31],
    "ghetto-uprising": [31, 31], "kursk": [32, 34], "italy-surrenders": [32, 33], "fall-of-mussolini": [32, 32], "gran-sasso-raid": [33, 33], "verona-trial": [35, 35], "mussolini-killed": [47, 47], "moscow-declaration": [33, 33], "tehran": [33, 34], "hungary-deportations": [36, 39], "overlord": [38, 40], "d-day": [38, 38], "bagration": [38, 40],
    "airborne-normandy": [38, 38], "ardenne-abbey": [38, 38], "cherbourg-1944": [38, 39], "battle-of-caen": [39, 39], "operation-cobra": [40, 40], "mortain": [40, 40], "falaise-pocket": [40, 41],
    "vercors": [39, 39], "saint-malo-1944": [40, 40], "operation-dragoon": [40, 40], "toulon-marseille-1944": [41, 41], "battle-for-brest": [42, 42],
    "antwerp-liberated": [41, 41], "battle-of-the-scheldt": [42, 43], "walcheren-dykes": [42, 42], "walcheren-landings": [43, 43], "antwerp-v-weapons": [42, 45], "antwerp-port-opens": [43, 43],
    "dompaire": [42, 42], "arracourt": [42, 42], "market-garden": [42, 42], "oosterbeek": [42, 42],
    "battle-of-aachen": [42, 43], "hurtgen-forest": [43, 43],
    "remagen-bridge": [46, 46], "oppenheim-crossing": [46, 46], "operation-plunder": [46, 46],
    "july-20-plot": [39, 39], "warsaw-uprising": [40, 42], "paris-liberated": [41, 41], "leyte": [43, 43], "bulge": [43, 44], "auschwitz-liberated": [44, 44], "yalta": [45, 45], "iwo-jima": [45, 45], "okinawa": [46, 49],
    "berlin": [47, 49], "ve-day": [48, 48], "potsdam": [50, 50], "hiroshima": [50, 50], "nagasaki": [50, 51], "japan-surrenders": [51, 51], "london-charter": [51, 51], "indictment": [52, 52], "nuremberg-opens": [52, 52],
    "tokyo-trial": [52, 52], "nuremberg-verdicts": [52, 52], "nuremberg-executions": [52, 52], "subsequent-trials": [52, 52],
    "battle-of-the-atlantic": [1, 48], "rationing-britain": [4, 4], "ultra": [3, 48], "blitz": [9, 14], "lend-lease": [12, 12], "war-bonds": [14, 14], "sorge-arrest": [18, 18], "women-ww2": [20, 20],
    "japanese-american-internment": [23, 23], "doolittle-raid": [23, 23], "coral-sea": [24, 24], "bombing-of-germany": [24, 45], "propaganda-ww2": [24, 24], "manhattan-project": [26, 50], "mincemeat": [31, 31], "hamburg-1943": [32, 32],
    "fortitude": [37, 38], "dresden": [45, 45], "atomic-spies": [49, 49], "marshall-plan": [52, 52],
    "canaris-protest": [1, 1], "canaris-execution": [46, 47], "hess-flight": [14, 14],
    "heydrich-lidice": [24, 24], "posen-speech": [33, 33], "oradour": [38, 38], "malmedy-massacre": [43, 43], "himmler-suicide": [49, 49],
    "liberty-ships": [18, 18], "drumbeat": [22, 24], "pq-17": [25, 25],
    "chelmno-begins": [21, 21], "belzec-begins": [23, 23], "treblinka-uprising": [32, 32], "sobibor-uprising": [33, 33], "harvest-festival": [34, 34], "majdanek-liberated": [39, 39], "sonderkommando-revolt": [43, 43]
  }
};
