/* LOG: what was added to the site and when. Newest at the bottom; the page shows it newest first.
   Add one entry for every update, in the same commit as the update.
   "at" is the date, the time and the offset from UTC: -06:00 is US Central time in winter, -05:00 in summer.
   "added" lists the ids of new events, stories and people. "changed" lists ids whose text was revised.
   "from" is when the work began. Give it whenever the entry before is more than 30 minutes older: the time the request came in.
   The working time under the menu is added up from these times (see "worked" in assets/app.js).
   "off" is a number of minutes to leave out of the working time. The 42 minutes on the first entry are the GitHub setup, 3:10 to 3:52 PM.
   "note" is optional. The times of the entries up to 26 December 2026, 5:00 PM come from the Git history. */
WWH.log([
{
  at: "2026-12-24T15:53-06:00", from: "2026-12-24T14:57-06:00", off: 42, title: "First version of the site",
  note: "125 events from 1870 to 1949, with five backstories.",
  added: {
    events: [
      "franco-prussian-war", "dual-alliance", "franco-russian-alliance", "naval-race", "triple-entente",
      "first-moroccan-crisis", "bosnian-crisis", "agadir-crisis", "balkan-wars", "sarajevo", "blank-cheque",
      "ultimatum", "war-on-serbia", "declarations-of-war", "tannenberg", "marne", "ottoman-entry",
      "christmas-truce", "second-ypres", "armenian-genocide", "gallipoli", "lusitania", "italy-enters-ww1",
      "verdun", "jutland", "brusilov", "somme", "zimmermann", "february-revolution", "us-enters-ww1",
      "passchendaele", "caporetto", "october-revolution", "fourteen-points", "brest-litovsk",
      "spring-offensive", "influenza", "hundred-days", "megiddo", "armistice", "versailles",
      "weimar-constitution", "league-of-nations", "reparations", "march-on-rome", "ruhr-hyperinflation",
      "beer-hall-putsch", "dawes-plan", "kellogg-briand", "great-depression", "mukden", "hitler-chancellor",
      "reichstag-fire", "dachau", "enabling-act", "rearmament", "nuremberg-laws", "ethiopia", "rhineland",
      "spanish-civil-war", "guernica", "marco-polo-bridge", "nanjing", "anschluss", "munich", "kristallnacht",
      "prague", "nazi-soviet-pact", "invasion-of-poland", "soviet-invasion-poland", "winter-war", "katyn",
      "denmark-norway", "fall-of-france", "dunkirk", "battle-of-britain", "tripartite-pact", "warsaw-ghetto",
      "balkans-1941", "barbarossa", "atlantic-charter", "leningrad", "babyn-yar", "moscow-1941",
      "pearl-harbor", "germany-declares-war-us", "wannsee", "singapore", "bataan", "midway",
      "treblinka-deportations", "guadalcanal", "el-alamein", "stalingrad", "casablanca", "ghetto-uprising",
      "kursk", "italy-surrenders", "moscow-declaration", "tehran", "hungary-deportations", "d-day",
      "bagration", "july-20-plot", "warsaw-uprising", "paris-liberated", "leyte", "bulge",
      "auschwitz-liberated", "yalta", "iwo-jima", "okinawa", "berlin", "ve-day", "potsdam", "hiroshima",
      "nagasaki", "japan-surrenders", "london-charter", "indictment", "nuremberg-opens", "tokyo-trial",
      "nuremberg-verdicts", "nuremberg-executions", "subsequent-trials"
    ],
    stories: ["why-1914", "versailles-to-hitler", "road-to-pearl-harbor", "the-holocaust", "making-of-nuremberg"]
  }
},
{
  at: "2026-12-24T16:15-06:00", title: "Operation Overlord",
  added: {
    events: ["overlord"]
  },
  changed: {
    events: ["d-day", "paris-liberated"]
  }
},
{
  at: "2026-12-24T16:19-06:00", title: "Add an event page removed",
  note: "New subjects are now requested in chat."
},
{
  at: "2026-12-24T16:34-06:00", title: "Detailed account of the Nuremberg trials",
  note: "It replaced the shorter backstory from the first version.",
  changed: {
    events: ["katyn", "nuremberg-opens", "nuremberg-executions", "subsequent-trials"],
    stories: ["making-of-nuremberg"]
  }
},
{
  at: "2026-12-26T15:43-06:00", from: "2026-12-26T15:38-06:00", title: "Invasion of Poland",
  note: "A detailed account, with sources for the 1939 and Katyn events.",
  added: {
    stories: ["invasion-of-poland-account"]
  },
  changed: {
    events: ["invasion-of-poland", "soviet-invasion-poland", "katyn"]
  }
},
{
  at: "2026-12-26T15:46-06:00", title: "Revised Date on every page"
},
{
  at: "2026-12-26T15:52-06:00", title: "Three German commanders in the invasion of Poland",
  changed: {
    events: ["invasion-of-poland"],
    stories: ["invasion-of-poland-account"]
  }
},
{
  at: "2026-12-26T16:05-06:00", title: "Biographies section",
  note: "The first 107 people. Names in the events and backstories now link to them.",
  added: {
    people: [
      "bismarck", "wilhelm-ii", "franz-ferdinand", "sophie", "princip", "hoyos", "bethmann-hollweg",
      "nicholas-ii", "samsonov", "haig", "foch", "falkenhayn", "ludendorff", "cadorna", "brusilov", "lenin",
      "wilson", "rankin", "hindenburg", "hitler", "mussolini", "victor-emmanuel", "dawes", "van-der-lubbe",
      "franco", "picasso", "chamberlain", "fritsch", "stalin", "fischer", "clark", "churchill", "roosevelt",
      "attlee", "truman", "de-gaulle", "eisenhower", "montgomery", "morgan", "macarthur", "zhukov",
      "heydrich", "himmler", "goebbels", "eichmann", "horthy", "wallenberg", "stauffenberg", "homma", "tojo",
      "hirohito", "nimitz", "brauchitsch", "bock", "rundstedt", "manstein", "blaskowitz", "rydz-smigly",
      "kutrzeba", "kleeberg", "sikorski", "sucharski", "starzynski", "naujocks", "hottl", "goring", "hess",
      "ribbentrop", "keitel", "kaltenbrunner", "rosenberg", "frank", "frick", "streicher", "funk", "schacht",
      "donitz", "raeder", "schirach", "sauckel", "jodl", "bormann", "papen", "seyss-inquart", "neurath",
      "ley", "krupp", "lawrence", "birkett", "shawcross", "biddle", "parker", "jackson", "donnedieu", "falco",
      "menthon", "champetier", "nikitchenko", "volchkov", "rudenko", "vaillant-couturier", "ohlendorf",
      "speer", "hoss", "milch", "flick", "fritzsche"
    ]
  },
  changed: {
    events: ["bataan", "tokyo-trial"]
  }
},
{
  at: "2026-12-26T16:16-06:00", title: "Siege of Leningrad",
  note: "A detailed account, a fuller event entry and 14 biographies.",
  added: {
    stories: ["siege-of-leningrad-account"],
    people: ["leeb", "kuchler", "mannerheim", "voroshilov", "zhdanov", "govorov", "meretskov", "vlasov", "shostakovich", "eliasberg", "savicheva", "vavilov", "berggolts", "orbeli"]
  },
  changed: {
    events: ["leningrad"],
    people: ["zhukov"]
  }
},
{
  at: "2026-12-26T16:19-06:00", title: "Period flags in the biographies",
  note: "A flag from their time for all 121 people then in the section."
},
{
  at: "2026-12-26T16:28-06:00", title: "Press coverage of The Rise and Fall of the Third Reich",
  note: "William Shirer's book, with six biographies.",
  added: {
    stories: ["shirer-third-reich"],
    people: ["shirer", "murrow", "trevor-roper", "bullock", "golo-mann", "adenauer"]
  }
},
{
  at: "2026-12-26T16:39-06:00", title: "Press coverage of Martin Gilbert's The Second World War",
  added: {
    stories: ["gilbert-second-world-war"],
    people: ["martin-gilbert"]
  }
},
{
  at: "2026-12-26T16:43-06:00", title: "Martin Gilbert's chapters on event pages",
  note: "A reading guide on the events from September 1939 on, and citations from his opening chapters.",
  changed: {
    events: ["invasion-of-poland", "soviet-invasion-poland"],
    stories: ["gilbert-second-world-war"]
  }
},
{
  at: "2026-12-26T16:59-06:00", title: "Page 85 of Martin Gilbert's book",
  note: "Cited in three events, with biographies of Hugh Dowding and Haakon VII.",
  added: {
    people: ["dowding", "haakon"]
  },
  changed: {
    events: ["denmark-norway", "fall-of-france", "battle-of-britain"],
    stories: ["gilbert-second-world-war"]
  }
},
{
  at: "2026-12-26T17:00-06:00", title: "Editions and reviews of Martin Gilbert's book",
  note: "A note on the revised edition, and where John Keegan's review ran.",
  changed: {
    stories: ["gilbert-second-world-war"]
  }
},
{
  at: "2026-12-26T17:20-06:00", title: "This log",
  note: "Every event, backstory and biography now shows when it was added."
},
{
  at: "2026-12-26T17:32-06:00", title: "Shirer's foreword",
  note: "What William Shirer said about his sources and aims, with a biography of Franz Halder.",
  added: {
    people: ["halder"]
  },
  changed: {
    stories: ["shirer-third-reich"]
  }
},
{
  at: "2026-12-26T17:38-06:00", title: "The Russian Revolution and the last tsar",
  note: "Two detailed accounts, with the events and people in them.",
  added: {
    events: [
      "bloody-sunday", "rasputin-murder", "july-days", "romanovs-to-siberia", "kornilov-affair",
      "russian-civil-war", "constituent-assembly", "romanovs-yekaterinburg", "romanov-murder",
      "alapayevsk"
    ],
    stories: ["russian-revolution-account", "last-tsar-account"],
    people: [
      "alexandra", "olga", "tatiana", "maria", "anastasia", "alexei", "grand-duke-michael",
      "elizabeth-feodorovna", "maria-feodorovna", "rasputin", "yusupov", "gapon", "lvov", "kerensky",
      "kornilov", "trotsky", "sverdlov", "goloshchyokin", "yurovsky", "yakovlev", "botkin", "demidova",
      "trupp", "kharitonov", "gilliard", "george-v", "sokolov", "kolchak", "anna-anderson",
      "prince-philip", "avdonin", "ryabov", "yeltsin"
    ]
  },
  changed: {
    events: ["february-revolution", "october-revolution"],
    people: ["nicholas-ii"]
  }
},
{
  at: "2026-12-26T17:38-06:00", title: "Photos beside the backstory titles",
  note: "Black and white public domain photos on the first four; the rest follow.",
  changed: {
    stories: ["why-1914", "versailles-to-hitler", "road-to-pearl-harbor", "siege-of-leningrad-account"]
  }
},
{
  at: "2026-12-26T17:46-06:00", title: "Photos on the remaining backstories",
  note: "Every backstory now has a black and white public domain photo beside its title.",
  changed: {
    stories: ["invasion-of-poland-account", "the-holocaust", "making-of-nuremberg", "shirer-third-reich", "gilbert-second-world-war"]
  }
},
{
  at: "2026-12-26T17:46-06:00", title: "The birth of the Nazi Party",
  note: "A detailed account, four events from 1919 to 1921, and biographies of the people involved.",
  added: {
    events: ["dap-founded", "hitler-joins-dap", "nazi-party-named", "hitler-party-leader"],
    stories: ["birth-of-the-nazi-party"],
    people: ["drexler", "harrer", "eckart", "feder", "mayr", "rohm", "epp", "sebottendorf", "eisner", "maurice"]
  }
},
{
  at: "2026-12-26T17:51-06:00", title: "Operation Sea Lion",
  note: "Germany's plan to invade Britain in 1940, with the people who planned it and prepared to meet it.",
  added: {
    events: ["sea-lion"],
    stories: ["operation-sea-lion-account"],
    people: ["alan-brooke", "franz-six", "galland"]
  },
  changed: {
    events: ["battle-of-britain"]
  }
},
{
  at: "2026-12-26T17:53-06:00", title: "Producer credit",
  note: "Conceived and produced by Joseph O'Malley: added to the home page, the About page and the foot of every page."
},
{
  at: "2026-12-26T17:55-06:00", title: "The downfall of Mussolini",
  note: "A detailed account from 1943 to 1945, with four events and 11 biographies.",
  added: {
    events: ["fall-of-mussolini", "gran-sasso-raid", "verona-trial", "mussolini-killed"],
    stories: ["mussolini-downfall-account"],
    people: ["grandi", "badoglio", "ciano", "de-bono", "student", "mors", "skorzeny", "petacci", "schuster", "audisio", "longo"]
  },
  changed: {
    people: ["mussolini", "victor-emmanuel"]
  }
},
{
  at: "2026-12-26T18:00-06:00", title: "Photo beside the birth of the Nazi Party backstory",
  note: "The beer hall where the party announced its programme, on a postcard from about 1900.",
  changed: {
    stories: ["birth-of-the-nazi-party"]
  }
},
{
  at: "2026-12-26T18:16-06:00", title: "Portraits in the biographies",
  note: "Public domain portraits for the first 89 people. The rest are being looked for.",
  changed: {
    people: ["bismarck", "wilhelm-ii", "franz-ferdinand", "princip", "hoyos", "nicholas-ii", "samsonov", "haig", "foch", "falkenhayn", "ludendorff", "cadorna", "brusilov", "wilson", "rankin", "mussolini", "dawes", "van-der-lubbe", "picasso", "chamberlain", "fritsch", "stalin", "clark", "churchill", "attlee", "truman", "montgomery", "morgan", "macarthur", "eichmann", "horthy", "wallenberg", "nimitz", "rydz-smigly", "kutrzeba", "kleeberg", "sikorski", "sucharski", "starzynski", "naujocks", "goring", "kaltenbrunner", "rosenberg", "frick", "funk", "schacht", "donitz", "schirach", "sauckel", "lawrence", "shawcross", "biddle", "parker", "jackson", "donnedieu", "falco", "menthon", "champetier", "nikitchenko", "vaillant-couturier", "fritzsche", "mannerheim", "voroshilov", "zhdanov", "savicheva", "vavilov", "berggolts", "shirer", "murrow", "martin-gilbert", "rasputin", "yusupov", "lvov", "kerensky", "trotsky", "goloshchyokin", "yurovsky", "yakovlev", "botkin", "demidova", "trupp", "kharitonov", "gilliard", "anna-anderson", "drexler", "eckart", "eisner", "lenin", "sverdlov"]
  }
},
{
  at: "2026-12-26T18:18-06:00", title: "The Wannsee Conference",
  note: "Where it was held, the 15 men who attended and what became of each, with 14 new biographies.",
  added: {
    stories: ["wannsee-conference-account"],
    people: ["heinrich-muller", "otto-hofmann", "schongarth", "rudolf-lange", "alfred-meyer", "leibbrandt", "stuckart", "erich-neumann", "freisler", "josef-buhler", "martin-luther-diplomat", "klopfer", "kritzinger", "werlemann"]
  },
  changed: {
    events: ["wannsee"]
  }
},
{
  at: "2026-12-26T18:31-06:00", title: "More portraits, and photos that link",
  note: "Public domain portraits for 83 more people. On the Biographies page each photo now links to the biography, as the name does.",
  changed: {
    people: ["shostakovich", "sophie", "bethmann-hollweg", "hitler", "hindenburg", "victor-emmanuel", "roosevelt", "de-gaulle", "eisenhower", "zhukov", "heydrich", "goebbels", "stauffenberg", "homma", "tojo", "hirohito", "dowding", "haakon", "alexandra", "tatiana", "anastasia", "olga", "maria", "grand-duke-michael", "maria-feodorovna", "gapon", "kornilov", "alexei", "elizabeth-feodorovna", "george-v", "kolchak", "sokolov", "meretskov", "harrer", "volchkov", "birkett", "rudenko", "prince-philip", "yeltsin", "adenauer", "franco", "ohlendorf", "flick", "neurath", "seyss-inquart", "hoss", "epp", "alan-brooke", "franz-six", "badoglio", "ciano", "de-bono", "skorzeny", "petacci", "schuster", "heinrich-muller", "otto-hofmann", "schongarth", "rudolf-lange", "leibbrandt", "erich-neumann", "josef-buhler", "martin-luther-diplomat", "kritzinger", "stuckart", "keitel", "jodl", "speer", "milch", "ribbentrop", "hess", "blaskowitz", "rundstedt", "manstein", "frank", "raeder", "kuchler", "leeb", "vlasov", "streicher", "papen", "krupp", "ley"]
  }
},
{
  at: "2026-12-26T18:45-06:00", title: "Photos of the executed at Nuremberg, and more portraits",
  note: "US Army photos from 16 October 1946 in the Nuremberg account, and public domain portraits for 11 more people.",
  changed: {
    stories: ["making-of-nuremberg"],
    people: ["halder", "freisler", "rohm", "grandi", "audisio", "longo", "student", "feder", "maurice", "govorov", "galland"]
  }
},
{
  at: "2026-12-26T18:46-06:00", title: "The Russo-Japanese War",
  note: "How the war of 1904 to 1905 started, its outcome and its consequences, with five events and 18 new biographies.",
  added: {
    events: ["anglo-japanese-alliance", "port-arthur-1904", "mukden-1905", "tsushima", "portsmouth-treaty"],
    stories: ["russo-japanese-war-account"],
    people: ["ito", "katsura", "komura", "oyama", "nogi", "kuroki", "togo", "alekseyev", "kuropatkin", "stessel", "kondratenko", "makarov", "vitgeft", "rozhestvensky", "nebogatov", "witte", "theodore-roosevelt", "schiff"]
  }
},
{
  at: "2026-12-26T19:04-06:00", title: "Prison guards at Nuremberg, Eichmann on trial, and the Wannsee link",
  note: "The Nuremberg account now shows the prison and explains how the Wannsee minutes came to light. A photo of Eichmann at his 1961 trial is in his biography and the Wannsee account.",
  changed: {
    stories: ["making-of-nuremberg", "wannsee-conference-account"],
    people: ["eichmann"]
  }
},
{
  at: "2026-12-26T19:17-06:00", title: "Portraits of Himmler, Bormann and five others",
  note: "These come from Wikimedia Commons under Creative Commons licenses, so each shows its credit and license.",
  changed: {
    people: ["himmler", "bormann", "brauchitsch", "trevor-roper", "bock", "klopfer", "alfred-meyer"]
  }
},
{
  at: "2026-12-26T19:23-06:00", title: "People drawing water in besieged Leningrad",
  note: "A frame from a 1942 Soviet documentary, added to the detailed account of the siege.",
  changed: {
    stories: ["siege-of-leningrad-account"]
  }
},
{
  at: "2026-12-26T19:33-06:00", title: "Site search, photo cards, filters and ten maps",
  note: "One search box in the menu covers events, backstories, biographies and maps. The home page opens with a photo card for each major subject, backstories are grouped by era, and biographies can be filtered by country and role. Ten campaign maps have their own page, and seven also appear in their backstories.",
  changed: {
    stories: ["russo-japanese-war-account", "last-tsar-account", "invasion-of-poland-account", "operation-sea-lion-account", "siege-of-leningrad-account", "road-to-pearl-harbor", "mussolini-downfall-account"]
  }
},
{
  at: "2026-12-26T19:47-06:00", title: "SS flag on the biographies",
  note: "The SS flag now stands beside the national flag of 26 people who belonged to or worked for the SS.",
  changed: {
    people: ["heydrich", "himmler", "eichmann", "naujocks", "hottl", "kaltenbrunner", "ohlendorf", "franz-six", "skorzeny", "heinrich-muller", "otto-hofmann", "schongarth", "rudolf-lange", "hitler", "hess", "ribbentrop", "bormann", "seyss-inquart", "neurath", "sauckel", "stuckart", "klopfer", "erich-neumann", "hoss", "maurice", "werlemann"]
  }
},
{
  at: "2026-12-26T19:56-06:00", title: "A fuller life of Francisco Franco",
  note: "From Ferrol and Morocco to the civil war, the Second World War, his death in 1975 and the Saturday Night Live joke about it.",
  changed: {
    people: ["franco"]
  }
},
{
  at: "2026-12-26T19:59-06:00", title: "Working time under the menu",
  note: "Every page now shows how long the site has been worked on, below the revised date, which has more space around it."
},
{
  at: "2026-12-26T20:17-06:00", from: "2026-12-26T20:17-06:00", title: "GitHub setup left out of the working time",
  note: "The 42 minutes spent connecting GitHub on 24 December no longer count."
},
{
  at: "2026-12-26T20:41-06:00", from: "2026-12-26T20:08-06:00", title: "America enters the First World War",
  note: "Why the United States went to war in 1917, where its army fought, and what became of its commanders, with a map, nine new events and 26 new biographies. The Truman Library Institute's website is now one of the sources.",
  added: {
    events: ["sussex-pledge", "selective-service", "aef-arrives", "cantigny", "belleau-wood", "saint-mihiel", "meuse-argonne", "us-german-peace", "bonus-army"],
    stories: ["america-enters-ww1-account"],
    people: ["pershing", "bliss", "peyton-march", "liggett", "bullard", "dickman", "harbord", "summerall", "lejeune", "mitchell", "sims", "benson", "conner", "drum", "marshall", "patton", "newton-baker", "daniels", "lansing", "bryan", "colonel-house", "la-follette", "bernstorff", "zimmermann-arthur", "york", "henry-johnson"]
  },
  changed: {
    events: ["us-enters-ww1"],
    people: ["wilson", "macarthur", "eisenhower", "truman", "roosevelt"]
  }
},
{
  at: "2026-12-27T09:59-06:00", from: "2026-12-27T09:57-06:00", title: "Two pictures of the Romanov murders",
  note: "The cellar room after the investigators had searched it, and an artist's idea of the shooting.",
  changed: {
    events: ["romanov-murder"],
    stories: ["last-tsar-account"]
  }
},
{
  at: "2026-12-27T10:13-06:00", title: "American infantry on the march, 1918",
  note: "A photograph from 5 November 1918, added to the account of America's entry into the war.",
  changed: {
    stories: ["america-enters-ww1-account"]
  }
},
{
  at: "2026-12-27T10:19-06:00", title: "American soldiers come home, 1919",
  note: "Men of the 2nd Division see the Statue of Liberty, a photograph added to the account of America's entry into the war.",
  changed: {
    stories: ["america-enters-ww1-account"]
  }
},
{
  at: "2026-12-27T10:20-06:00", title: "Maryland's 117th Trench Mortar Battery",
  note: "The story of the Maryland coast artillerymen who fought with the Rainbow Division, with the photo of two of them loading a mortar.",
  added: {
    events: ["badonviller-raid"],
    stories: ["maryland-117th-trench-mortar"],
    people: ["robert-gill", "james-potts", "dupont-wolf"]
  },
  changed: {
    stories: ["america-enters-ww1-account"]
  }
},
{
  at: "2026-12-27T11:02-06:00", from: "2026-12-27T11:00-06:00", title: "Four National Archives photos for the 117th",
  note: "The battery's officers, the order to go home, the march out of Kreuzberg, and the ground at Badonviller just after the raid.",
  changed: {
    events: ["badonviller-raid"],
    stories: ["maryland-117th-trench-mortar"]
  }
},
{
  at: "2026-12-27T11:09-06:00", from: "2026-12-27T11:04-06:00", title: "The Cantigny memorial in Wheaton, Illinois",
  note: "Cantigny Park and the First Division Museum, added to the Battle of Cantigny, with the biography of the officer who named the place.",
  added: {
    people: ["mccormick"]
  },
  changed: {
    events: ["cantigny"],
    stories: ["america-enters-ww1-account"]
  }
},
{
  at: "2026-12-27T11:13-06:00", title: "The \"Hello Girls\", the army's telephone operators in France",
  note: "The National Archives photograph of their arrival in March 1918, with a new section in the account of America's entry into the war.",
  added: {
    events: ["hello-girls"],
    people: ["grace-banker", "inez-crittenden", "merle-anderson"]
  },
  changed: {
    stories: ["america-enters-ww1-account"]
  }
},
{
  at: "2026-12-27T11:21-06:00", from: "2026-12-27T11:13-06:00", title: "Prussia and its place in Germany",
  note: "The page on the Franco-Prussian War now explains what Prussia was, where it lay and how it united Germany, with a dated table, a map and a painting of the proclamation at Versailles.",
  added: {
    people: ["frederick-the-great", "frederick-william-iv", "wilhelm-i", "napoleon-iii"]
  },
  changed: {
    events: ["franco-prussian-war"]
  }
},
{
  at: "2026-12-27T11:36-06:00", from: "2026-12-27T11:26-06:00", title: "The Rothschilds and the wars of the 1800s and 1900s",
  note: "What the banking family did in each war, how much influence it had, and where the myths about it came from. With the Balfour Declaration as a new event.",
  added: {
    events: ["balfour-declaration"],
    stories: ["rothschilds-and-war"],
    people: ["nathan-rothschild", "james-rothschild", "alphonse-rothschild", "natty-rothschild", "walter-rothschild", "evelyn-rothschild", "louis-rothschild", "victor-rothschild", "elisabeth-rothschild", "balfour", "weizmann", "rhodes"]
  }
},
{
  at: "2026-12-27T11:41-06:00", title: "A new look for the whole site",
  note: "A wartime photo opens the home page, with subjects grouped by period. Biographies are shown as portraits, and long backstories keep their contents list beside the text."
},
{
  at: "2026-12-27T12:01-06:00", from: "2026-12-27T12:00-06:00", title: "Bigger flags in the biographies",
  note: "The flags are larger under each portrait and on each person's page."
},
{
  at: "2026-12-27T12:33-06:00", from: "2026-12-27T12:08-06:00", title: "Flashpoints, spies, war economies, home fronts and peacetime treaties",
  note: "New events and accounts on the crises before 1914, the First World War beyond the Western Front, the treaties of the 1920s, intelligence, war bonds and rationing, Lend-Lease, the Marshall Plan, women at work, propaganda and internment. The timeline has buttons for the main topics.",
  added: {
    events: ["triple-alliance", "fashoda", "young-turks", "italo-turkish-war", "liman-crisis", "russian-mobilization", "invasion-of-belgium", "tsingtao", "first-ypres", "room-40", "coronel-falklands", "blockade", "east-africa", "twenty-one-demands", "air-raids-ww1", "gorlice-tarnow", "women-ww1", "serbia-1915", "kut", "easter-rising", "sykes-picot", "arab-revolt", "romania-ww1", "vimy-ridge", "nivelle-mutinies", "liberty-bonds", "convoys-1917", "cambrai", "jerusalem-1917", "second-marne", "vittorio-veneto", "kiel-mutiny", "scapa-flow", "washington-conference", "rapallo", "lausanne", "locarno", "battle-of-the-atlantic", "rationing-britain", "ultra", "blitz", "lend-lease", "war-bonds", "sorge-arrest", "women-ww2", "japanese-american-internment", "doolittle-raid", "coral-sea", "bombing-of-germany", "propaganda-ww2", "manhattan-project", "mincemeat", "hamburg-1943", "fortitude", "dresden", "atomic-spies", "marshall-plan"],
    stories: ["flashpoints-before-1914", "world-at-war-1914-1918", "peace-that-nearly-held", "secret-war", "paying-for-war", "home-fronts"],
    people: ["marchand", "kitchener", "enver", "liman-von-sanders", "sazonov", "spee", "lettow-vorbeck", "mackensen", "townshend", "sykes", "georges-picot", "hussein", "faisal", "te-lawrence", "pearse", "nivelle", "petain", "allenby", "lloyd-george", "diaz", "reuter", "reginald-hall", "noske", "mcadoo", "hughes", "rathenau", "chicherin", "stresemann", "briand", "austen-chamberlain", "ataturk", "turing", "rejewski", "flowers", "sorge", "ozaki", "pujol", "fuchs", "harry-gold", "greenglass", "julius-rosenberg", "ethel-rosenberg", "ted-hall", "oppenheimer", "groves", "doolittle", "fletcher", "harris", "dewitt", "korematsu", "bevin", "glyndwr-michael"]
  },
  changed: { events: ["first-moroccan-crisis", "bosnian-crisis", "agadir-crisis", "balkan-wars", "sarajevo", "ultimatum"] }
},
{
  at: "2026-12-27T12:55-06:00", from: "2026-12-27T12:55-06:00", title: "Photos on the timeline's topic buttons",
  note: "Each main topic on the timeline now has a public domain photo from the time, with credits below the buttons."
},
{
  at: "2026-12-27T13:08-06:00", from: "2026-12-27T12:55-06:00", title: "Photos for events, first batch",
  note: "Events now show a photo on the timeline and on their own page where one is in place. More are being added."
},
{
  at: "2026-12-27T13:43-06:00", from: "2026-12-27T13:35-06:00", title: "More event photos from the National Archives",
  note: "More events have a photo, from records the US National Archives marks as unrestricted."
},
{
  at: "2026-12-27T13:48-06:00", from: "2026-12-27T13:35-06:00", title: "Another batch of event photos",
  note: "More events have a photo, from records the US National Archives marks as unrestricted."
},
{
  at: "2026-12-27T13:49-06:00", from: "2026-12-27T13:28-06:00", title: "The Battle of Midway, day by day",
  note: "The Midway page now tells the battle day by day, with photos, a map and lists of the Americans and Japanese who made their mark. Most of them have a new biography.",
  added: {
    people: ["spruance", "halsey", "rochefort", "layton", "mitscher", "buckmaster", "murray", "browning", "kiefer", "shannon", "mcclusky", "best", "gallaher", "kleiss", "leslie", "thach", "waldron", "gay", "lindsey", "massey", "osmus", "oflaherty", "gaido", "henderson", "norris", "fleming", "parks", "carl", "fieberling", "earnest", "ferrier", "muri", "reid", "ford", "brockman", "true", "tinker", "yamamoto", "ugaki", "nagumo", "yamaguchi", "kusaka", "genda", "fuchida", "tomonaga", "kaku", "yanagimoto", "okada-jisaku", "egusa", "murata", "fujita", "kondo", "kurita", "tanaka-raizo", "tanabe"]
  },
  changed: { events: ["midway"] }
},
{
  at: "2026-12-27T16:49-06:00", from: "2026-12-27T16:13-06:00", title: "Admiral Canaris, Hitler's spy chief",
  note: "His life from the cruiser Dresden to Flossenbürg, with four photos, three events and 22 biographies of him and the people around him.",
  added: {
    events: ["canaris-abwehr", "canaris-protest", "canaris-execution"],
    stories: ["admiral-canaris"],
    people: ["canaris", "oster", "dohnanyi", "bonhoeffer", "lahousen", "gisevius", "schellenberg", "patzig", "hansen", "beck", "karl-sack", "gehre", "huppenkothen", "thorbeck", "vogel", "luxemburg", "liebknecht", "weygand", "giraud", "schneersohn", "vermehren", "lunding"]
  },
  changed: { events: ["july-20-plot"] }
},
{
  at: "2026-12-27T17:24-06:00", from: "2026-12-27T16:50-06:00", title: "Event photos from Wikimedia Commons",
  note: "More events have a photo, all marked public domain on Wikimedia Commons."
},
{
  at: "2026-12-27T18:19-06:00", from: "2026-12-27T18:07-06:00", title: "The battleships and the dead of Pearl Harbor",
  note: "The Pearl Harbor page now lists the battleships and their fate, the killed and wounded on each, their commanders, the civilians and the Japanese aircraft lost. It has a Navy map of the harbor, photos and a video that plays from YouTube.",
  added: { people: ["van-valkenburgh", "kidd", "bennion", "bode", "bunkley", "scanland", "cooke", "godwin", "steele", "george-welch", "kenneth-taylor"] },
  changed: { events: ["pearl-harbor"] }
},
{
  at: "2026-12-27T18:21-06:00", title: "Pearl Harbor videos",
  note: "The Pearl Harbor page plays an animated account by The Operations Room. The Minute By Minute documentary is now a link, because YouTube does not let other sites play it.",
  changed: { events: ["pearl-harbor"] }
},
{
  at: "2026-12-27T18:31-06:00", title: "Pearl Harbor: the warnings, the morning and the airfields",
  note: "Two video accounts were compared with other sources. What those confirm is now on the page: the missed warnings, the morning minute by minute, the airfields, and what the Japanese left standing.",
  added: { people: ["kimmel", "walter-short", "outerbridge", "john-finn", "cornelia-fort"] },
  changed: { events: ["pearl-harbor"] }
},
{
  at: "2026-12-27T18:40-06:00", from: "2026-12-27T18:35-06:00", title: "Pearl Harbor: the plan, the carriers and the other ships",
  note: "The Pearl Harbor page now covers how the attack was planned, the spy in Honolulu, where the American carriers were, the smaller ships that were hit, the midget submarines and the vote for war.",
  added: { people: ["yoshikawa", "sakamaki", "rasmussen", "taussig"] },
  changed: { events: ["pearl-harbor"] }
},
{
  at: "2026-12-27T18:42-06:00", title: "Four portraits for the Canaris biographies",
  note: "Photos of Hans Oster, Dietrich Bonhoeffer, Ludwig Beck and Yosef Yitzchak Schneersohn, under Creative Commons licenses with the credit shown.",
  changed: { people: ["oster", "bonhoeffer", "beck", "schneersohn"] }
},
{
  at: "2026-12-27T18:45-06:00", title: "Service emblems in the biographies",
  note: "220 biographies now show the service each person was in at the time: army, navy, marines, air force, naval aviation or intelligence. The emblems are drawings made for this site, not official insignia. The search box on the Biographies page finds services too."
},
{
  at: "2026-12-27T18:47-06:00", title: "Only public domain photos",
  note: "The site uses only public domain photos, so 18 portraits under Creative Commons licenses were taken out.",
  changed: { people: ["himmler", "brauchitsch", "bock", "bormann", "trevor-roper", "alfred-meyer", "klopfer", "elisabeth-rothschild", "lettow-vorbeck", "stresemann", "austen-chamberlain", "rejewski", "dewitt", "korematsu", "oster", "bonhoeffer", "beck", "schneersohn"] }
},
{
  at: "2026-12-27T18:53-06:00", title: "18 portraits put back",
  note: "The Creative Commons portraits taken out earlier this evening are back, each with its credit and license.",
  changed: { people: ["himmler", "brauchitsch", "bock", "bormann", "trevor-roper", "alfred-meyer", "klopfer", "elisabeth-rothschild", "lettow-vorbeck", "stresemann", "austen-chamberlain", "rejewski", "dewitt", "korematsu", "oster", "bonhoeffer", "beck", "schneersohn"] }
},
{
  at: "2026-12-27T18:57-06:00", title: "Wider space in the working time line",
  note: "The line under the menu now has two spaces between the colon and \"about\"."
},
{
  at: "2026-12-27T19:03-06:00", title: "Karl Sack's memorial plaque",
  note: "A photo of the plaque in Berlin, under a Creative Commons license. No free portrait of him was found.",
  changed: { people: ["karl-sack"] }
},
{
  at: "2026-12-27T19:10-06:00", title: "Karl Sack's plaque moved to the top",
  note: "The photo of the memorial plaque now stands beside the name and on the Biographies page.",
  changed: { people: ["karl-sack"] }
},
{
  at: "2026-12-27T19:26-06:00", title: "Nine more portraits, found through Wikidata",
  note: "Photos from Wikimedia Commons for nine people who had none. Seven are in the public domain and two are under Creative Commons licenses.",
  changed: { people: ["orbeli", "golo-mann", "mors", "inez-crittenden", "merle-anderson", "yanagimoto", "ferrier", "muri", "taussig"] }
},
{
  at: "2026-12-27T19:27-06:00", title: "Takashige Egusa at Pearl Harbor",
  note: "The leader of the second wave's dive bombers now has a portrait, under a Creative Commons license, and a place on the Pearl Harbor page.",
  changed: { people: ["egusa"], events: ["pearl-harbor"] }
},
{
  at: "2026-12-27T19:29-06:00", title: "A drawing of Takashige Egusa",
  note: "A drawing traced from the 1930 photograph now stands beside it on the Pearl Harbor page. The drawing is in the public domain.",
  changed: { events: ["pearl-harbor"] }
},
{
  at: "2026-12-27T19:41-06:00", title: "A drawing of Alexander Avdonin",
  note: "Joseph O'Malley's drawing, traced from a photograph, is now the portrait of the geologist who found the Romanov grave.",
  changed: { people: ["avdonin"] }
},
{
  at: "2026-12-27T19:52-06:00", title: "A portrait of Howard Bode",
  note: "The captain of the Oklahoma now has a portrait, from his Naval Academy yearbook. The date of his death is corrected to 20 April 1943, as the Navy gives it.",
  changed: { people: ["bode"] }
},
{
  at: "2026-12-27T20:07-06:00", title: "A fuller life of Alan Bullock",
  note: "His schooling, wartime work at the BBC, books, Oxford posts and public inquiries, from the BBC's obituary checked against the British Academy's memoir.",
  changed: { people: ["bullock"] }
},
{
  at: "2026-12-27T20:12-06:00", title: "Bruno Gaido's damaged plane",
  note: "A public domain Navy photo of the aircraft he fired from on the Enterprise now stands on his page. No free portrait of him was found.",
  changed: { people: ["gaido"] }
},
{
  at: "2026-12-27T20:16-06:00", title: "Ludwig Gehre, a fuller biography",
  note: "Expanded from the German Resistance Memorial Center's page. It no longer says as a fact that he shot his wife, because sources disagree.",
  changed: { people: ["gehre"] }
},
{
  at: "2026-12-27T20:29-06:00", title: "Georg Hansen, a fuller biography",
  note: "His career, his part in the plot of 20 July 1944 and what happened to his family, with a photo of his memorial stone in Coburg.",
  changed: { people: ["hansen"] }
},
{
  at: "2026-12-27T20:32-06:00", title: "Donald Godwin, and five Pearl Harbor portraits",
  note: "A fuller biography of the Maryland's captain. Godwin, Bunkley, Scanland, Steele and Outerbridge now have portraits from their Naval Academy yearbooks, which are in the public domain.",
  changed: { people: ["godwin", "bunkley", "scanland", "steele", "outerbridge"] }
},
{
  at: "2026-12-27T20:43-06:00", title: "Drawing of Takashige Egusa removed",
  note: "The Pearl Harbor page keeps the 1930 photograph.",
  changed: { events: ["pearl-harbor"] }
},
{
  at: "2026-12-27T20:45-06:00", title: "Animated Pearl Harbor video removed",
  note: "The Pearl Harbor page no longer plays the animated video by The Operations Room.",
  changed: { events: ["pearl-harbor"] }
},
{
  at: "2026-12-27T21:26-06:00", from: "2026-12-27T20:50-06:00", title: "Every American and Japanese aircraft carrier of the Second World War",
  note: "A new Ships section: 113 American carriers, 30 Japanese ones and four hulls that were never finished. Each has its builder, dates, service, aircraft, damage and repairs, commanding officers and fate. A combined timeline sets the two navies side by side from 1941 to 1945.",
  added: { ships: ["langley-cv1", "lexington-cv2", "saratoga-cv3", "ranger-cv4", "yorktown-cv5", "enterprise-cv6", "wasp-cv7", "hornet-cv8", "essex-cv9", "yorktown-cv10", "intrepid-cv11", "hornet-cv12", "franklin-cv13", "ticonderoga-cv14", "randolph-cv15", "lexington-cv16", "bunker-hill-cv17", "wasp-cv18", "hancock-cv19", "bennington-cv20", "boxer-cv21", "bon-homme-richard-cv31", "antietam-cv36", "shangri-la-cv38", "lake-champlain-cv39", "independence-cvl22", "princeton-cvl23", "belleau-wood-cvl24", "cowpens-cvl25", "monterey-cvl26", "langley-cvl27", "cabot-cvl28", "bataan-cvl29", "san-jacinto-cvl30", "long-island-cve1", "bogue-cve9", "card-cve11", "copahee-cve12", "core-cve13", "nassau-cve16", "altamaha-cve18", "barnes-cve20", "block-island-cve21", "breton-cve23", "croatan-cve25", "sangamon-cve26", "suwannee-cve27", "chenango-cve28", "santee-cve29", "charger-cve30", "prince-william-cve31", "casablanca-cve55", "liscome-bay-cve56", "anzio-cve57", "corregidor-cve58", "mission-bay-cve59", "guadalcanal-cve60", "manila-bay-cve61", "natoma-bay-cve62", "st-lo-cve63", "tripoli-cve64", "wake-island-cve65", "white-plains-cve66", "solomons-cve67", "kalinin-bay-cve68", "kasaan-bay-cve69", "fanshaw-bay-cve70", "kitkun-bay-cve71", "tulagi-cve72", "gambier-bay-cve73", "nehenta-bay-cve74", "hoggatt-bay-cve75", "kadashan-bay-cve76", "marcus-island-cve77", "savo-island-cve78", "ommaney-bay-cve79", "petrof-bay-cve80", "rudyerd-bay-cve81", "saginaw-bay-cve82", "sargent-bay-cve83", "shamrock-bay-cve84", "shipley-bay-cve85", "sitkoh-bay-cve86", "steamer-bay-cve87", "cape-esperance-cve88", "takanis-bay-cve89", "thetis-bay-cve90", "makassar-strait-cve91", "windham-bay-cve92", "makin-island-cve93", "lunga-point-cve94", "bismarck-sea-cve95", "salamaua-cve96", "hollandia-cve97", "kwajalein-cve98", "admiralty-islands-cve99", "bougainville-cve100", "matanikau-cve101", "attu-cve102", "roi-cve103", "munda-cve104", "commencement-bay-cve105", "block-island-cve106", "gilbert-islands-cve107", "kula-gulf-cve108", "cape-gloucester-cve109", "salerno-bay-cve110", "vella-gulf-cve111", "siboney-cve112", "puget-sound-cve113", "bairoko-cve115", "wolverine-ix64", "sable-ix81", "hosho", "akagi", "kaga", "ryujo", "soryu", "hiryu", "shokaku", "zuikaku", "zuiho", "shoho", "ryuho", "hiyo", "junyo", "chitose", "chiyoda", "taiho", "unryu", "amagi", "katsuragi", "shinano", "taiyo", "unyo", "chuyo", "kaiyo", "shinyo", "akitsu-maru", "nigitsu-maru", "kumano-maru", "shimane-maru", "yamashio-maru", "ibuki", "kasagi", "aso", "ikoma"] }
},
{
  at: "2026-12-27T21:33-06:00", from: "2026-12-27T21:09-06:00", title: "The German Navy in both world wars",
  note: "67 German battleships, battlecruisers and cruisers, and the unfinished carrier Graf Zeppelin, each with its builder, dates, weapons, battles, damage and repairs, commanders, men lost and fate. Ship pages have a new table of the men lost. The war at sea timeline now has a German part, from 1914 to 1946.",
  added: { ships: ["de-nassau", "de-westfalen", "de-rheinland", "de-posen", "de-helgoland", "de-ostfriesland", "de-thuringen", "de-oldenburg", "de-kaiser", "de-friedrich-der-grosse", "de-kaiserin", "de-prinzregent-luitpold", "de-konig-albert", "de-konig", "de-grosser-kurfurst", "de-markgraf", "de-kronprinz", "de-bayern", "de-baden", "de-von-der-tann", "de-moltke", "de-goeben", "de-seydlitz", "de-derfflinger", "de-lutzow-1913", "de-hindenburg", "de-pommern", "de-hannover", "de-deutschland-1904", "de-schlesien", "de-schleswig-holstein", "de-blucher-1908", "de-scharnhorst-1906", "de-gneisenau-1906", "de-prinz-adalbert", "de-friedrich-carl", "de-yorck", "de-roon", "de-emden-1908", "de-dresden", "de-karlsruhe-1912", "de-konigsberg-1905", "de-leipzig-1905", "de-nurnberg-1906", "de-breslau", "de-magdeburg", "de-mainz", "de-coln-1909", "de-wiesbaden", "de-frankfurt", "de-bismarck", "de-tirpitz", "de-scharnhorst", "de-gneisenau", "de-deutschland", "de-admiral-scheer", "de-graf-spee", "de-admiral-hipper", "de-blucher", "de-prinz-eugen", "de-emden", "de-konigsberg", "de-karlsruhe", "de-koln", "de-leipzig", "de-nurnberg", "de-graf-zeppelin"] }
},
{
  at: "2026-12-27T21:36-06:00", title: "Log moved out of the menu",
  note: "The link to this log is now at the foot of every page, to leave more room in the menu."
},
{
  at: "2026-12-27T21:38-06:00", title: "Men lost in the carriers, and seven officers who died with them",
  note: "The page of every American and Japanese carrier that was sunk or damaged now lists the men killed and wounded each time, and says where no figure was found. Seven new biographies are of officers lost with their ships.",
  added: { people: ["mullinnix", "wiltsie", "harwood", "kaizuka", "kishi", "jo-eiichiro", "abe-toshio"] },
  changed: { ships: ["langley-cv1", "lexington-cv2", "saratoga-cv3", "yorktown-cv5", "enterprise-cv6", "wasp-cv7", "hornet-cv8", "essex-cv9", "yorktown-cv10", "intrepid-cv11", "hornet-cv12", "franklin-cv13", "ticonderoga-cv14", "randolph-cv15", "lexington-cv16", "bunker-hill-cv17", "wasp-cv18", "hancock-cv19", "bennington-cv20", "independence-cvl22", "princeton-cvl23", "belleau-wood-cvl24", "cowpens-cvl25", "monterey-cvl26", "langley-cvl27", "cabot-cvl28", "san-jacinto-cvl30", "altamaha-cve18", "block-island-cve21", "sangamon-cve26", "suwannee-cve27", "chenango-cve28", "santee-cve29", "liscome-bay-cve56", "manila-bay-cve61", "natoma-bay-cve62", "st-lo-cve63", "wake-island-cve65", "white-plains-cve66", "kalinin-bay-cve68", "fanshaw-bay-cve70", "kitkun-bay-cve71", "gambier-bay-cve73", "nehenta-bay-cve74", "kadashan-bay-cve76", "marcus-island-cve77", "savo-island-cve78", "ommaney-bay-cve79", "saginaw-bay-cve82", "shipley-bay-cve85", "cape-esperance-cve88", "windham-bay-cve92", "lunga-point-cve94", "bismarck-sea-cve95", "salamaua-cve96", "kwajalein-cve98", "bougainville-cve100", "attu-cve102", "hosho", "akagi", "kaga", "ryujo", "soryu", "hiryu", "shokaku", "zuikaku", "zuiho", "shoho", "ryuho", "hiyo", "junyo", "chitose", "chiyoda", "taiho", "unryu", "amagi", "katsuragi", "shinano", "taiyo", "unyo", "chuyo", "kaiyo", "shinyo", "akitsu-maru", "nigitsu-maru", "shimane-maru", "yamashio-maru"] }
},
{
  at: "2026-12-27T21:46-06:00", title: "The Italian Navy in both World Wars",
  note: "51 battleships, cruisers and carriers that Italy had in service or under construction, each with a photo, her history, damage and repairs, the men lost, her wartime commanders and her fate, and a timeline of the navy from 1915 to 1945. Dates that only one source confirms are marked. Submarines, destroyers and a few smaller cruisers are not included.",
  added: { ships: ["it-dante-alighieri", "it-conte-di-cavour", "it-giulio-cesare", "it-leonardo-da-vinci", "it-andrea-doria", "it-duilio", "it-regina-elena", "it-vittorio-emanuele", "it-roma-1907", "it-napoli", "it-regina-margherita", "it-benedetto-brin", "it-garibaldi-1899", "it-varese", "it-ferruccio", "it-amalfi", "it-pisa", "it-san-giorgio", "it-san-marco", "it-quarto", "it-littorio", "it-vittorio-veneto", "it-roma-1940", "it-impero", "it-aquila", "it-sparviero", "it-miraglia", "it-trento", "it-trieste", "it-bolzano", "it-zara", "it-fiume", "it-pola", "it-gorizia", "it-da-barbiano", "it-di-giussano", "it-colleoni", "it-bande-nere", "it-diaz", "it-cadorna", "it-montecuccoli", "it-attendolo", "it-duca-daosta", "it-eugenio-di-savoia", "it-duca-degli-abruzzi", "it-garibaldi-1936", "it-attilio-regolo", "it-scipione-africano", "it-pompeo-magno", "it-bari", "it-taranto"] }
},
{
  at: "2026-12-27T21:50-06:00", from: "2026-12-27T21:11-06:00",
  title: "The German submarines of both World Wars",
  note: "31 records, one for each type of U-boat, from U-1 of 1906 to the electric boats of 1945. Each has a list of every boat with her builder, her commissioning date, what became of her and the men lost: 1,535 boats in all. Dates of loss were compared between uboat.net and Wikipedia, and where they differ both are shown. The new page Submarine timeline shows the patrols, sinkings and losses of a navy year by year; other navies will follow.",
  added: { ships: ["de-u1-u18", "de-u19", "de-u43", "de-u81", "de-ua", "de-ub1", "de-ub2", "de-ub3", "de-uc1", "de-uc2", "de-uc3", "de-ue1", "de-ue2", "de-u151", "de-u139", "de-type1", "de-type2", "de-type7a", "de-type7b", "de-type7c", "de-type7d", "de-type9a", "de-type9b", "de-type9c", "de-type9d", "de-type10", "de-type14", "de-type17", "de-type21", "de-type23", "de-midgets"] }
},
{
  at: "2026-12-27T21:57-06:00",
  title: "The US submarines of both World Wars",
  note: "29 records, one for each class, from USS Holland to the Tench class, with a list of all 436 boats: builder, commissioning date, what became of her and the men lost. The men lost come from On Eternal Patrol; loss dates were compared between Wikipedia and uboat.net.",
  added: { ships: ["us-a", "us-b", "us-c", "us-d", "us-e", "us-f", "us-g", "us-h", "us-k", "us-l", "us-t", "us-m", "us-n", "us-o", "us-r", "us-s", "us-barracuda", "us-argonaut", "us-narwhal", "us-dolphin", "us-cachalot", "us-porpoise", "us-salmon", "us-sargo", "us-tambor", "us-mackerel", "us-gato", "us-balao", "us-tench"] }
},
{
  at: "2026-12-27T21:59-06:00", title: "The Russian and Soviet Navy in both World Wars",
  note: "48 pages for the battleships, battlecruisers and cruisers of the Tsar's fleet and of the Soviet Navy, 46 of them with a photo. Each has her history, damage and repairs, the men lost, her wartime commanders and her fate, and there is a timeline of the navy from 1914 to 1944. Dates that only one source confirms are marked. Submarines and destroyers are not included.",
  added: { ships: ["ru-gangut", "ru-petropavlovsk-1911", "ru-sevastopol-1911", "ru-poltava-1911", "ru-imperatritsa-mariya", "ru-ekaterina-velikaya", "ru-aleksandr-iii", "ru-nikolai-i", "ru-izmail", "ru-slava", "ru-tsesarevich", "ru-andrei-pervozvanny", "ru-pavel-i", "ru-evstafi", "ru-ioann-zlatoust", "ru-potemkin", "ru-rostislav", "ru-tri-sviatitelia", "ru-peresvet", "ru-chesma", "ru-rurik", "ru-pallada", "ru-bayan", "ru-admiral-makarov", "ru-gromoboi", "ru-rossia", "ru-aurora", "ru-diana", "ru-askold", "ru-zhemchug", "ru-oleg", "ru-bogatyr", "ru-pamiat-merkuria", "ru-kagul", "ru-kirov", "ru-voroshilov", "ru-maxim-gorky", "ru-molotov", "ru-kalinin", "ru-kaganovich", "ru-krasny-kavkaz", "ru-krasny-krym", "ru-chervona-ukraina", "ru-arkhangelsk", "ru-murmansk", "ru-tallinn", "ru-sovetsky-soyuz", "ru-kronshtadt"] }
},
{
  at: "2026-12-27T22:02-06:00", title: "Six officers lost with their ships",
  note: "Biographies of Günther Lütjens and Ernst Lindemann of the Bismarck, Fritz Hintze of the Scharnhorst, Carlo Bergamini of the Roma, Carlo Cattaneo of the Zara and Antonino Toscano of the Alberico da Barbiano. No photo of Hintze with clear rights was found. The German ship pages now also list the German Wikipedia article that their commanders' names come from.",
  added: { people: ["lutjens", "lindemann", "hintze", "bergamini", "cattaneo", "toscano"] }
},
{
  at: "2026-12-27T22:05-06:00",
  title: "The Japanese submarines of both World Wars",
  note: "23 records, one for each type, from the Holland boats of 1905 to the submarine carriers of 1945, with the Army's own submarines, the midgets and the Kaiten, and a list of every boat found. Loss dates were compared between Wikipedia, the US Navy's list of 1949 and the Combined Fleet website. Where no count of the dead was found the page says so.",
  added: { ships: ["jp-early", "jp-ro1", "jp-type-l", "jp-i121", "jp-kaidai", "jp-kd6", "jp-kd7", "jp-junsen", "jp-type-a", "jp-type-b1", "jp-type-b2", "jp-type-c", "jp-i400", "jp-i201", "jp-type-d", "jp-ro35", "jp-ro100", "jp-ha101", "jp-ha201", "jp-yu", "jp-midgets", "jp-kaiten", "jp-axis"] }
},
{
  at: "2026-12-27T22:11-06:00", title: "Hitler's visit to the Bismarck",
  note: "Added the date, 5 May 1941, to the history of the battleship Bismarck. The sources agree on the day but not on what Lütjens told Hitler about the coming mission, and the page says so.",
  changed: { ships: ["de-bismarck"] }
},
{
  at: "2026-12-27T22:23-06:00",
  title: "The British submarines of both World Wars",
  note: "27 records, one for each class, from the petrol boats of 1903 to the A class of 1945, with the midget X craft and a list of 543 boats. Men lost come from the roll of honour of the Barrow Submariners Association, compared with Wikipedia. Loss dates were also compared with uboat.net.",
  added: { ships: ["gb-a", "gb-b", "gb-c", "gb-d", "gb-e", "gb-f", "gb-g", "gb-h", "gb-j", "gb-k", "gb-l", "gb-m", "gb-r", "gb-small", "gb-x1", "gb-odin", "gb-river", "gb-porpoise", "gb-s", "gb-t", "gb-u", "gb-v", "gb-p611", "gb-lent", "gb-graph", "gb-xcraft", "gb-a45"] }
},
{
  at: "2026-12-27T22:32-06:00",
  title: "National flags on the Ships list",
  note: "Every ship on the Ships list has the national flag of her time under her name. Ships that served in both wars, or changed flags, show each one.",
  changed: { ships: ["de-goeben", "de-breslau", "ru-oleg", "ru-andrei-pervozvanny"] }
},
{
  at: "2026-12-27T22:36-06:00", title: "Silhouettes where there is no portrait",
  note: "A biography without a photo that is free to use now shows a black silhouette of a man or a woman. So do captains without a portrait on the ship pages. The two drawings were made for this site."
},
{
  at: "2026-12-28T02:15-06:00",
  title: "The Italian submarines of both World Wars",
  note: "39 records, one for each class or group, from Delfino to the midget submarines and human torpedoes, with a list of 296 boats. Men lost come from regiamarina.net, compared with uboat.net. Dates were also compared with Wikipedia and Navypedia. Where two sources give different numbers of men lost, both are shown.",
  added: { ships: ["it-early", "it-medusa", "it-nautilus", "it-pacinotti", "it-f", "it-sw", "it-h", "it-x", "it-late", "it-midget1", "it-balilla", "it-mameli", "it-pisani", "it-fieramosca", "it-bandiera", "it-squalo", "it-bragadin", "it-settembrini", "it-archimede", "it-glauco", "it-calvi", "it-argo", "it-marcello", "it-brin", "it-liuzzi", "it-marconi", "it-cagni", "it-argonauta", "it-sirena", "it-perla", "it-adua", "it-slc", "it-acciaio", "it-flutto", "it-micca", "it-foca", "it-r", "it-midget2", "it-captured"] }
},
{
  at: "2026-12-28T02:26-06:00",
  title: "The Russian and Soviet submarines of both World Wars",
  note: "19 records, one for each class or group, from Delfin of 1903 to the K class, with a list of 342 boats commissioned before the end of the Second World War. Men lost come from Vladimir Boyko's martyrology of lost submarines, compared with uboat.net. Dates were also compared with Wikipedia and Navypedia. Where two sources give different numbers of men lost, both are shown.",
  added: { ships: ["ru-early", "ru-som", "ru-karp", "ru-kaiman", "ru-akula", "ru-krab", "ru-morzh", "ru-narval", "ru-bars", "ru-georgy", "ru-ag", "ru-d", "ru-p", "ru-shch", "ru-l", "ru-m", "ru-s", "ru-k", "ru-foreign"] }
},
{
  at: "2026-12-28T02:31-06:00",
  title: "The large French warships of both World Wars",
  note: "98 ships: battleships, battlecruisers, cruisers and aircraft carriers, with a French timeline. Dates were compared between Wikipedia, French Wikipedia and, for the Second World War, uboat.net. An entry marked \"One source\" has its day from only one of them. Where no count of the dead was found, the page says so. Destroyers and smaller types follow.",
  added: { ships: ["fr-courbet", "fr-jean-bart-1911", "fr-paris", "fr-france", "fr-bretagne", "fr-provence", "fr-lorraine", "fr-danton", "fr-condorcet", "fr-diderot", "fr-mirabeau", "fr-vergniaud", "fr-voltaire", "fr-republique", "fr-patrie", "fr-democratie", "fr-justice", "fr-verite", "fr-suffren", "fr-henri-iv", "fr-charlemagne", "fr-gaulois", "fr-saint-louis", "fr-bouvet", "fr-massena", "fr-jaureguiberry", "fr-charles-martel", "fr-carnot", "fr-brennus", "fr-requin", "fr-marceau", "fr-normandie", "fr-dunkerque", "fr-strasbourg", "fr-richelieu", "fr-jean-bart-1940", "fr-jeanne-darc-1899", "fr-gueydon", "fr-montcalm-1900", "fr-dupetit-thouars", "fr-dupleix-1900", "fr-desaix", "fr-kleber", "fr-gloire-1900", "fr-marseillaise-1900", "fr-conde", "fr-amiral-aube", "fr-leon-gambetta", "fr-jules-ferry", "fr-victor-hugo", "fr-jules-michelet", "fr-ernest-renan", "fr-edgar-quinet", "fr-waldeck-rousseau", "fr-amiral-charner", "fr-bruix", "fr-latouche-treville", "fr-pothuau", "fr-dentrecasteaux", "fr-guichen", "fr-chateaurenault", "fr-jurien", "fr-descartes", "fr-friant", "fr-du-chayla", "fr-cassard", "fr-lavoisier", "fr-destrees", "fr-cosmao", "fr-surcouf", "fr-forbin", "fr-amiral-cecille", "fr-alger", "fr-duquesne", "fr-tourville", "fr-suffren-1927", "fr-colbert", "fr-foch", "fr-dupleix", "fr-algerie", "fr-duguay-trouin", "fr-lamotte-picquet", "fr-primauguet", "fr-jeanne-darc", "fr-emile-bertin", "fr-pluton", "fr-la-galissonniere", "fr-montcalm-1935", "fr-georges-leygues", "fr-gloire", "fr-marseillaise", "fr-jean-de-vienne", "fr-de-grasse", "fr-bearn", "fr-joffre", "fr-commandant-teste", "fr-foudre", "fr-dixmude"] }
},
{
  at: "2026-12-28T02:36-06:00",
  title: "The French submarines of both World Wars",
  note: "16 records, one for each class or group, with a list of 163 boats. Most figures for men lost come from the national memorial to French sailors who died for France, compared with uboat.net and Wikipedia. Where two sources give different numbers of men lost, both are shown.",
  added: { ships: ["fr-early", "fr-emeraude", "fr-circe1907", "fr-pluviose", "fr-brumaire", "fr-experimental", "fr-amphitrite", "fr-ocean", "fr-sub-requin", "fr-redoutable", "fr-600", "fr-630", "fr-saphir", "fr-minerve", "fr-sub-surcouf", "fr-foreign"] }
},
{
  at: "2026-12-28T02:37-06:00",
  title: "The rest of the German navy, 1914 to 1945",
  note: "The small cruisers, minelayers and raiders of both wars now have pages of their own. The older battleships, coast defense ships, destroyers, torpedo boats, S-boats, escorts, gunboats, minelayers and minesweepers are shown class by class, with a list of 1,582 ships: builder, date, fate and the men lost where a source gives them. Sources: German Naval History and Wikipedia. Where the two disagree, both dates are shown. No free photo was found for 18 of the new pages.",
  added: { ships: ["de-brandenburg", "de-kaiser-friedrich", "de-wittelsbach", "de-braunschweig", "de-siegfried", "de-furst-bismarck", "de-old-small-cruisers", "de-gazelle", "de-gunboats", "de-mine-ferries", "de-tb-small", "de-tb-s90", "de-tb-s138", "de-tb-v1", "de-tb-v25", "de-tb-b97", "de-tb-s113", "de-tb-a", "de-mb-ww1", "de-z1934", "de-z1934a", "de-z1936", "de-z1936a", "de-z1936b", "de-t1923", "de-t1935", "de-t1939", "de-t-unfinished", "de-ta-boats", "de-f-boats", "de-ml-ww2", "de-tenders", "de-m35", "de-s-boats", "de-small-fast", "de-r-boats", "de-sperrbrecher", "de-prinz-heinrich", "de-ariadne", "de-undine", "de-frauenlob", "de-bremen", "de-lubeck", "de-munchen", "de-hamburg", "de-danzig", "de-berlin", "de-stettin", "de-stuttgart", "de-kolberg", "de-augsburg", "de-stralsund", "de-strassburg", "de-graudenz", "de-regensburg", "de-rostock", "de-pillau", "de-elbing", "de-konigsberg-1915", "de-karlsruhe-1916", "de-emden-1916", "de-nurnberg-1916", "de-coln-1916", "de-dresden-1917", "de-brummer", "de-bremse", "de-nautilus-1906", "de-albatross", "de-konigin-luise", "de-geier", "de-kaiser-wilhelm-der-grosse", "de-cap-trafalgar", "de-kronprinz-wilhelm", "de-prinz-eitel-friedrich", "de-cormoran", "de-berlin-1908", "de-meteor", "de-mowe", "de-wolf", "de-seeadler", "de-greif", "de-leopard", "de-vineta", "de-atlantis", "de-orion", "de-widder", "de-thor", "de-pinguin", "de-komet", "de-kormoran", "de-michel", "de-stier", "de-togo", "de-hansa"] }
},
{
  at: "2026-12-28T02:41-06:00",
  title: "19 submarine officers lost with their boats",
  note: "Biographies of captains and commanders from both wars, German, American, British, Japanese, Italian, Soviet and French. Compared with uboat.net and other ship histories. No free portrait was found for Schepke, Hartenstein, Longobardo and Morillot.",
  added: { people: ["weddigen", "schwieger", "prien", "schepke", "lemp", "hartenstein", "mush-morton", "dealey", "gilmore", "cromwell", "wanklyn", "linton", "geoffrey-white", "kinashi", "gazzana", "longobardo", "gadzhiyev", "fisanovich", "morillot"] }
},
{
  at: "2026-12-28T02:51-06:00", from: "2026-12-28T02:35-06:00",
  title: "French destroyers, escorts and all other small warships",
  note: "54 classes with a list of 506 ships: destroyers, torpedo boats, sloops, gunboats, minesweepers, corvettes, frigates, auxiliary cruisers and armed trawlers. Men lost were compared with uboat.net for ships hit by submarines in the First World War and, for how ships were lost, in the Second. Where no count was found, the list says so. 11 large French ships also have a photo now.",
  added: { ships: ["fr-durandal", "fr-framee", "fr-pertuisane", "fr-arquebuse", "fr-claymore", "fr-branlebas", "fr-spahi", "fr-voltigeur", "fr-chasseur", "fr-bouclier", "fr-bisson", "fr-enseigne-roux", "fr-aventurier", "fr-arabe", "fr-gabolde", "fr-chacal", "fr-guepard", "fr-aigle", "fr-vauquelin", "fr-le-fantasque", "fr-mogador", "fr-bourrasque", "fr-ladroit", "fr-le-hardi", "fr-la-combattante", "fr-melpomene", "fr-le-fier", "fr-numbered", "fr-wattignies", "fr-diberville", "fr-dunois", "fr-surprise", "fr-river", "fr-albatre", "fr-ardent", "fr-friponne", "fr-altair", "fr-marne", "fr-ailette", "fr-arras", "fr-dubourdieu", "fr-bougainville", "fr-elan", "fr-chamois", "fr-flower", "fr-river-class", "fr-cannon", "fr-pc", "fr-navarin", "fr-bouvines", "fr-castor", "fr-jules-verne", "fr-auxiliary", "fr-trawlers"] },
  changed: { ships: ["fr-suffren", "fr-carnot", "fr-marceau", "fr-dupleix-1900", "fr-gloire-1900", "fr-du-chayla", "fr-destrees", "fr-cosmao", "fr-pluton", "fr-dentrecasteaux", "fr-alger"] }
},
{
  at: "2026-12-28T03:01-06:00",
  title: "The rest of the Italian navy, 1914 to 1945",
  note: "Italy's older battleships and cruisers, its destroyers, torpedo boats, corvettes, MAS boats, gunboats, monitors, minelayers, auxiliary cruisers and minesweepers now have 47 pages, class by class, with a list of 438 ships: builder, date, fate and the men lost where a source gives them. Thirty new entries stand on the Italian timeline. Sources: the English and the Italian Wikipedia. Where the two disagree, both dates are shown. No free list of every MAS boat, MS boat, coastal torpedo boat and minesweeper was found, so those pages show only boats with a known history. No free photo was found for four pages.",
  added: { ships: ["it-re-umberto", "it-saint-bon", "it-old-ironclads", "it-pisani-1895", "it-marco-polo", "it-old-cruisers", "it-torpedo-cruisers", "it-bixio", "it-libia", "it-campania", "it-europa", "it-capitani-romani", "it-captured-cruisers", "it-lampo-1900", "it-nembo-1902", "it-soldato", "it-indomito", "it-pilo", "it-sirtori", "it-la-masa", "it-scouts", "it-mirabello", "it-palestro", "it-generali", "it-leone", "it-sella", "it-sauro", "it-turbine", "it-navigatori", "it-dardo", "it-maestrale", "it-soldati", "it-medaglie-doro", "it-captured-destroyers", "it-tb-ww1", "it-spica", "it-orsa-ciclone", "it-ariete", "it-other-tb", "it-gabbiano", "it-mas", "it-ms-vas", "it-azio", "it-monitors", "it-gunboats", "it-ramb", "it-rd"] }
},
{
  at: "2026-12-28T03:28-06:00", from: "2026-12-28T02:52-06:00",
  title: "Royal Navy battleships, carriers and cruisers of both World Wars",
  note: "289 ships from Dreadnought to the cruisers of 1945, with the Australian, New Zealand and Canadian ships of the same classes. Each page has the building dates, service, armament, damage and repairs, commanders, men lost and the fate. Dates were compared between Wikipedia, uboat.net and naval-history.net; 229 of 1,239 entries that rest on one source are marked. No free photo was found for the old Lancaster, Nottingham and Penelope.",
  added: { ships: ["gb-dreadnought", "gb-bellerophon", "gb-superb", "gb-temeraire", "gb-st-vincent", "gb-collingwood", "gb-vanguard", "gb-neptune-1909", "gb-colossus-1910", "gb-hercules", "gb-orion", "gb-conqueror", "gb-monarch", "gb-thunderer", "gb-king-george-v-1911", "gb-centurion", "gb-ajax-1912", "gb-audacious", "gb-erin", "gb-agincourt", "gb-canada", "gb-iron-duke", "gb-marlborough", "gb-benbow", "gb-emperor-of-india", "gb-queen-elizabeth-1913", "gb-warspite", "gb-barham", "gb-valiant", "gb-malaya", "gb-revenge-1915", "gb-resolution", "gb-ramillies", "gb-royal-oak", "gb-royal-sovereign", "gb-invincible-1907", "gb-inflexible", "gb-indomitable-1907", "gb-indefatigable-1909", "gb-new-zealand", "gb-australia-1911", "gb-lion-1910", "gb-princess-royal", "gb-queen-mary", "gb-tiger", "gb-renown-1916", "gb-repulse", "gb-hood", "gb-nelson-1925", "gb-rodney", "gb-king-george-v-1939-ship", "gb-prince-of-wales-1939", "gb-duke-of-york", "gb-anson", "gb-howe", "gb-argus", "gb-furious", "gb-eagle", "gb-hermes", "gb-courageous-1916", "gb-glorious", "gb-ark-royal-1937", "gb-illustrious-1939", "gb-formidable-1939", "gb-victorious-1939", "gb-indomitable-1940", "gb-implacable-1942", "gb-indefatigable-1942", "gb-unicorn", "gb-colossus-cvl", "gb-glory-cvl", "gb-venerable-cvl", "gb-vengeance-cvl", "gb-audacity", "gb-avenger", "gb-dasher", "gb-revenge-1892", "gb-majestic-1895", "gb-prince-george", "gb-magnificent", "gb-mars", "gb-jupiter", "gb-victorious-1895", "gb-caesar", "gb-hannibal", "gb-illustrious-1896", "gb-canopus", "gb-goliath", "gb-ocean-1898", "gb-albion", "gb-glory-1899", "gb-vengeance-1899", "gb-formidable-1898", "gb-irresistible", "gb-implacable-1899", "gb-london-1899", "gb-bulwark", "gb-venerable-1899", "gb-queen", "gb-prince-of-wales-1902", "gb-duncan", "gb-cornwallis", "gb-exmouth-1901", "gb-russell", "gb-albemarle", "gb-king-edward-vii", "gb-commonwealth", "gb-dominion", "gb-hindustan-1903", "gb-zealandia", "gb-britannia", "gb-hibernia", "gb-africa", "gb-swiftsure-1903", "gb-triumph-1903", "gb-lord-nelson", "gb-agamemnon", "gb-cressy", "gb-aboukir", "gb-hogue", "gb-sutlej", "gb-bacchante", "gb-euryalus-1901", "gb-drake", "gb-good-hope", "gb-king-alfred", "gb-leviathan", "gb-monmouth", "gb-kent-1901", "gb-essex", "gb-berwick-1902", "gb-cornwall-1902", "gb-cumberland-1902", "gb-donegal", "gb-lancaster-1902", "gb-suffolk-1903", "gb-devonshire-1904", "gb-hampshire", "gb-carnarvon", "gb-antrim", "gb-roxburgh", "gb-argyll-1904", "gb-duke-of-edinburgh", "gb-black-prince-1904", "gb-warrior", "gb-cochrane", "gb-achilles-1905", "gb-natal", "gb-minotaur-1906", "gb-shannon-1906", "gb-defence", "gb-bristol", "gb-glasgow-1909", "gb-gloucester-1909", "gb-liverpool-1909", "gb-newcastle-1909", "gb-weymouth", "gb-dartmouth", "gb-falmouth", "gb-yarmouth", "gb-chatham", "gb-dublin", "gb-southampton-1912", "gb-birmingham-1913", "gb-lowestoft-1913", "gb-nottingham", "gb-birkenhead", "gb-chester", "gb-sydney-1912", "gb-melbourne", "gb-brisbane", "gb-arethusa-1913", "gb-aurora-1913", "gb-galatea-1914", "gb-inconstant", "gb-penelope-1914", "gb-phaeton", "gb-royalist-1915", "gb-undaunted-1914", "gb-caroline", "gb-carysfort", "gb-cleopatra-1915", "gb-comus", "gb-conquest", "gb-cordelia", "gb-calliope", "gb-champion", "gb-cambrian-1916", "gb-canterbury", "gb-castor", "gb-constance", "gb-centaur", "gb-concord", "gb-cassandra", "gb-caledon", "gb-calypso", "gb-caradoc", "gb-cardiff", "gb-ceres", "gb-coventry", "gb-curacoa", "gb-curlew", "gb-cairo", "gb-calcutta", "gb-capetown", "gb-carlisle", "gb-colombo", "gb-danae", "gb-dauntless", "gb-delhi", "gb-despatch", "gb-diomede", "gb-dragon", "gb-dunedin", "gb-durban", "gb-emerald", "gb-enterprise", "gb-hawkins", "gb-effingham", "gb-frobisher", "gb-raleigh", "gb-vindictive-1918", "gb-berwick", "gb-cornwall", "gb-cumberland", "gb-kent", "gb-suffolk", "gb-australia-1927", "gb-canberra", "gb-devonshire", "gb-london", "gb-shropshire", "gb-sussex", "gb-dorsetshire", "gb-norfolk", "gb-york", "gb-exeter", "gb-ajax", "gb-achilles", "gb-leander", "gb-neptune", "gb-orion-1932", "gb-sydney-1934", "gb-perth", "gb-hobart", "gb-arethusa", "gb-aurora", "gb-galatea", "gb-penelope", "gb-birmingham", "gb-glasgow", "gb-newcastle", "gb-sheffield", "gb-southampton", "gb-gloucester", "gb-liverpool", "gb-manchester", "gb-belfast", "gb-edinburgh", "gb-bermuda", "gb-ceylon", "gb-fiji", "gb-gambia", "gb-jamaica", "gb-kenya", "gb-mauritius", "gb-newfoundland", "gb-nigeria", "gb-trinidad", "gb-uganda", "gb-argonaut", "gb-bonaventure", "gb-cleopatra", "gb-dido", "gb-euryalus", "gb-hermione", "gb-naiad", "gb-phoebe", "gb-sirius", "gb-charybdis", "gb-scylla", "gb-bellona", "gb-black-prince", "gb-diadem", "gb-royalist", "gb-spartan", "gb-swiftsure", "gb-superb-1943", "gb-ontario"] }
},
{
  at: "2026-12-28T07:16-06:00",
  title: "The rest of the Russian and Soviet navy, 1914 to 1945",
  note: "The older Russian battleships and cruisers and all the destroyers, guard ships, gunboats, river monitors, minelayers, seaplane carriers, minesweepers, submarine chasers, torpedo boats, armored boats and landing boats now have 63 pages, class by class, with a list of 1,068 ships and boats: date, fate and the men lost where a source gives them. Thirty-one new entries stand on the Russian timeline. Sources: the English and the Russian Wikipedia. The two often disagree on losses, and then both figures are shown. The small boats are listed only when a source names them as lost or damaged, because no free full list was found. No free photo was found for 13 pages.",
  added: { ships: ["ru-novik", "ru-derzky", "ru-orfey", "ru-leytenant-ilin", "ru-gavriil", "ru-izyaslav", "ru-fidonisy", "ru-leytenant-shestakov", "ru-ukraina", "ru-emir-bukharsky", "ru-gaidamak", "ru-okhotnik", "ru-zverev", "ru-burakov", "ru-deyatelny", "ru-tverdy", "ru-pushchin", "ru-sokol-1895", "ru-early-destroyers", "ru-leningrad", "ru-tashkent", "ru-gnevny", "ru-storozhevoy", "ru-opytny", "ru-lend-lease-destroyers", "ru-romanian-destroyers", "ru-uragan", "ru-yastreb", "ru-border-guard-ships", "ru-project-hula-frigates", "ru-lend-lease-minesweepers", "ru-fugas", "ru-polukhin", "ru-auxiliary-minesweepers", "ru-guard-trawlers", "ru-old-battleships-ru", "ru-varyag", "ru-almaz", "ru-prut-medzhidiye", "ru-pamiat-azova", "ru-seaplane-carriers", "ru-minelayers-ww1", "ru-gilyak", "ru-old-gunboats", "ru-torpedo-boats-ww1", "ru-golub", "ru-marti", "ru-elpidifor", "ru-baltic-lake-gunboats", "ru-volga-gunboats", "ru-dnieper-ships", "ru-dnieper-monitors", "ru-zheleznyakov", "ru-udarny", "ru-khasan", "ru-shkval-amur", "ru-azov-danube", "ru-floating-battery-3", "ru-mo-boats", "ru-motor-torpedo-boats", "ru-armored-boats", "ru-minesweeping-boats", "ru-landing-boats"] }
},
{
  at: "2026-12-28T07:33-06:00", from: "2026-12-28T03:28-06:00",
  title: "Small ships of the Royal Navy in both World Wars, and 26 officers lost with their ships",
  note: "131 pages, one for each class or kind of ship, with lists of about 7,480 ships and boats: old and small cruisers, destroyers, escorts, minesweepers, escort carriers, monitors, gunboats, landing craft, armed liners, trawlers and motor boats. Each page has the service, the weapons and the men lost. Entries that rest on one source are marked. No free photo was found for the whalers, the yachts of 1939, the Kil class of 1943 and the Dance class. Photos were added for five large ships that had none.",
  added: { ships: ["gb-apollo", "gb-astraea", "gb-eclipse", "gb-blake", "gb-edgar", "gb-powerful", "gb-diadem-1896", "gb-arrogant", "gb-pelorus", "gb-highflyer", "gb-challenger", "gb-topaze", "gb-adventure-1904", "gb-forward", "gb-pathfinder", "gb-sentinel", "gb-boadicea", "gb-blonde", "gb-active", "gb-a-1913", "gb-b-1913", "gb-c-1913", "gb-d-1913", "gb-e-river", "gb-f-tribal", "gb-g-beagle", "gb-h-acorn", "gb-i-acheron", "gb-k-acasta", "gb-l-laforey", "gb-m-admiralty", "gb-m-yards", "gb-medea", "gb-talisman-class", "gb-arno", "gb-r-1916", "gb-swift-1907", "gb-faulknor-class", "gb-marksman-class", "gb-parker-class", "gb-shakespeare", "gb-s-1917", "gb-v-w", "gb-prototype", "gb-a-b", "gb-c-d", "gb-e-f", "gb-g-h-i", "gb-tribal-1936", "gb-j-k-n", "gb-l-m", "gb-o-p", "gb-q-r", "gb-s-t-1942", "gb-u-v-w-z", "gb-c-1943", "gb-battle", "gb-town-1940", "gb-hunt-1939", "gb-bridgewater", "gb-grimsby", "gb-kingfisher", "gb-bittern", "gb-black-swan", "gb-banff", "gb-flower-corvette", "gb-castle-corvette", "gb-river-frigate", "gb-captain", "gb-colony-frigate", "gb-loch", "gb-attacker", "gb-ruler", "gb-escort-carriers", "gb-mac", "gb-abdiel", "gb-minelayers", "gb-halcyon", "gb-hunt-minesweeper", "gb-bangor", "gb-algerine", "gb-catherine", "gb-mms", "gb-erebus", "gb-insect", "gb-china-gunboats", "gb-sgb", "gb-dunnottar", "gb-boarding", "gb-aa-ships", "gb-depot", "gb-net-boom", "gb-isles", "gb-tree-trawlers", "gb-whalers", "gb-yachts-1939", "gb-kil-1943", "gb-cricket", "gb-torpedo-boats", "gb-monitors", "gb-humber", "gb-m15", "gb-fly", "gb-old-gunboats", "gb-river-gunboats", "gb-torpedo-gunboats", "gb-flower-sloop", "gb-convoy-sloops", "gb-24-class", "gb-p-class", "gb-kil-1917", "gb-racecourse", "gb-dance", "gb-paddlers", "gb-admiralty-trawlers", "gb-hired-trawlers-1914", "gb-seaplane-carriers", "gb-princess-irene", "gb-amc-1914", "gb-abs-1914", "gb-q-ships", "gb-yachts-1914", "gb-cmb", "gb-depot-1914", "gb-fairmile", "gb-mtb", "gb-mgb", "gb-motor-launches", "gb-landing-craft", "gb-tugs", "gb-hired-trawlers"], people: ["rageot-de-la-touche", "senes-victor", "andre-georges", "delage-joseph", "bouan-jean", "birot-roger", "hood-horace", "arbuthnot-robert", "cradock", "jones-loftus", "cookson-edgar", "sanders-william", "blagrove", "kennedy-edward", "roope", "warburton-lee", "doyly-hughes", "fegen", "holland-lancelot", "kerr-ralph", "burnett-joseph", "phillips-tom", "leach-john", "waller-hector", "rankin-robert", "stubbs-john"] }
},
{
  at: "2026-12-28T09:47-06:00", from: "2026-12-28T09:43-06:00",
  title: "Small portraits beside the text of the backstories",
  note: "Each paragraph of a backstory that names a person now shows that person's portrait beside it, linked to the biography: 188 people in 264 paragraphs. People without a portrait in the biographies are left out.",
  changed: { stories: ["why-1914", "rothschilds-and-war", "russo-japanese-war-account", "america-enters-ww1-account", "maryland-117th-trench-mortar", "russian-revolution-account", "last-tsar-account", "birth-of-the-nazi-party", "versailles-to-hitler", "invasion-of-poland-account", "operation-sea-lion-account", "siege-of-leningrad-account", "wannsee-conference-account", "mussolini-downfall-account", "making-of-nuremberg", "shirer-third-reich", "gilbert-second-world-war", "world-at-war-1914-1918", "peace-that-nearly-held", "secret-war", "paying-for-war", "home-fronts", "admiral-canaris"] }
},
{
  at: "2026-12-28T10:13-06:00", from: "2026-12-28T10:12-06:00",
  title: "Each portrait once per backstory on phones",
  note: "On a phone, a person's small portrait now appears only beside the first paragraph that names them. On a computer it still stands beside every paragraph.",
  changed: { stories: ["why-1914", "rothschilds-and-war", "russo-japanese-war-account", "america-enters-ww1-account", "maryland-117th-trench-mortar", "russian-revolution-account", "last-tsar-account", "birth-of-the-nazi-party", "versailles-to-hitler", "invasion-of-poland-account", "operation-sea-lion-account", "siege-of-leningrad-account", "wannsee-conference-account", "mussolini-downfall-account", "making-of-nuremberg", "shirer-third-reich", "gilbert-second-world-war", "world-at-war-1914-1918", "peace-that-nearly-held", "secret-war", "paying-for-war", "home-fronts", "admiral-canaris"] }
},
{
  at: "2026-12-28T10:17-06:00",
  title: "A portrait of Evelyn de Rothschild",
  note: "His biography now has a portrait in uniform, from a memorial book that Harrow School had printed in 1920. It is in the public domain in the United States; its status in the United Kingdom is not confirmed.",
  changed: { people: ["evelyn-rothschild"] }
},
{
  at: "2026-12-28T10:23-06:00",
  title: "Copyright line at the foot of every page",
  note: "Every page now ends with a copyright line under the credit: © 2026 Joseph O'Malley. All rights reserved."
},
{
  at: "2026-12-28T10:43-06:00",
  title: "A visitor counter on every page",
  note: "Every page now counts its visits with GoatCounter, a privacy-friendly counter. The search page counts visits without listing the words people search for."
},
{
  at: "2026-12-28T11:39-06:00", from: "2026-12-28T11:39-06:00",
  title: "Google Search Console verification file",
  note: "A small file that lets Google confirm who owns the site. No page of the site changed."
},
{
  at: "2026-12-28T12:06-06:00", from: "2026-12-28T12:05-06:00",
  title: "“Narrow It Down” above the filter boxes",
  note: "The Timeline, Biographies and Warships pages now have a small red label, “Narrow It Down”, above their search and filter boxes."
},
{
  at: "2026-12-28T12:16-06:00", from: "2026-12-28T12:11-06:00",
  title: "Who, When, What, Why and Aftermath on every event and backstory",
  note: "All 222 events and 26 backstories now answer the same five questions in the same order. The answers use the site's own text and sources. The full accounts, sources and photos are unchanged. Captions under single photos also wrap again on phones.",
  changed: {
    events: ["triple-alliance", "fashoda", "young-turks", "italo-turkish-war", "liman-crisis", "franco-prussian-war", "dual-alliance", "franco-russian-alliance", "naval-race", "anglo-japanese-alliance", "port-arthur-1904", "triple-entente", "bloody-sunday", "mukden-1905", "first-moroccan-crisis", "tsushima", "portsmouth-treaty", "bosnian-crisis", "agadir-crisis", "balkan-wars", "russian-mobilization", "invasion-of-belgium", "tsingtao", "first-ypres", "room-40", "coronel-falklands", "blockade", "east-africa", "twenty-one-demands", "air-raids-ww1", "gorlice-tarnow", "women-ww1", "serbia-1915", "kut", "easter-rising", "sykes-picot", "arab-revolt", "romania-ww1", "vimy-ridge", "nivelle-mutinies", "liberty-bonds", "convoys-1917", "cambrai", "jerusalem-1917", "second-marne", "vittorio-veneto", "kiel-mutiny", "sarajevo", "blank-cheque", "ultimatum", "war-on-serbia", "declarations-of-war", "tannenberg", "marne", "ottoman-entry", "christmas-truce", "second-ypres", "armenian-genocide", "gallipoli", "lusitania", "italy-enters-ww1", "verdun", "sussex-pledge", "jutland", "brusilov", "somme", "rasputin-murder", "zimmermann", "february-revolution", "us-enters-ww1", "selective-service", "aef-arrives", "passchendaele", "july-days", "romanovs-to-siberia", "kornilov-affair", "caporetto", "balfour-declaration", "october-revolution", "russian-civil-war", "fourteen-points", "constituent-assembly", "brest-litovsk", "badonviller-raid", "spring-offensive", "hello-girls", "romanovs-yekaterinburg", "cantigny", "belleau-wood", "influenza", "romanov-murder", "alapayevsk", "hundred-days", "saint-mihiel", "meuse-argonne", "megiddo", "armistice", "scapa-flow", "washington-conference", "rapallo", "lausanne", "locarno", "dap-founded", "versailles", "weimar-constitution", "hitler-joins-dap", "nazi-party-named", "league-of-nations", "reparations", "hitler-party-leader", "us-german-peace", "march-on-rome", "ruhr-hyperinflation", "beer-hall-putsch", "dawes-plan", "kellogg-briand", "great-depression", "mukden", "bonus-army", "hitler-chancellor", "reichstag-fire", "dachau", "enabling-act", "rearmament", "nuremberg-laws", "ethiopia", "rhineland", "spanish-civil-war", "guernica", "marco-polo-bridge", "nanjing", "anschluss", "munich", "kristallnacht", "prague", "nazi-soviet-pact", "canaris-abwehr", "battle-of-the-atlantic", "rationing-britain", "ultra", "blitz", "lend-lease", "war-bonds", "sorge-arrest", "women-ww2", "japanese-american-internment", "doolittle-raid", "coral-sea", "bombing-of-germany", "propaganda-ww2", "manhattan-project", "mincemeat", "hamburg-1943", "fortitude", "dresden", "atomic-spies", "invasion-of-poland", "soviet-invasion-poland", "winter-war", "katyn", "denmark-norway", "fall-of-france", "dunkirk", "battle-of-britain", "sea-lion", "tripartite-pact", "warsaw-ghetto", "balkans-1941", "barbarossa", "atlantic-charter", "leningrad", "babyn-yar", "moscow-1941", "pearl-harbor", "germany-declares-war-us", "wannsee", "singapore", "bataan", "midway", "treblinka-deportations", "guadalcanal", "el-alamein", "stalingrad", "casablanca", "ghetto-uprising", "kursk", "italy-surrenders", "fall-of-mussolini", "gran-sasso-raid", "moscow-declaration", "tehran", "verona-trial", "hungary-deportations", "overlord", "d-day", "bagration", "july-20-plot", "warsaw-uprising", "paris-liberated", "leyte", "bulge", "auschwitz-liberated", "yalta", "iwo-jima", "okinawa", "berlin", "mussolini-killed", "ve-day", "potsdam", "hiroshima", "nagasaki", "japan-surrenders", "canaris-protest", "canaris-execution", "marshall-plan", "london-charter", "indictment", "nuremberg-opens", "tokyo-trial", "nuremberg-verdicts", "nuremberg-executions", "subsequent-trials"],
    stories: ["why-1914", "rothschilds-and-war", "russo-japanese-war-account", "america-enters-ww1-account", "maryland-117th-trench-mortar", "russian-revolution-account", "last-tsar-account", "birth-of-the-nazi-party", "versailles-to-hitler", "road-to-pearl-harbor", "invasion-of-poland-account", "operation-sea-lion-account", "siege-of-leningrad-account", "the-holocaust", "wannsee-conference-account", "mussolini-downfall-account", "making-of-nuremberg", "shirer-third-reich", "gilbert-second-world-war", "flashpoints-before-1914", "world-at-war-1914-1918", "peace-that-nearly-held", "secret-war", "paying-for-war", "home-fronts", "admiral-canaris"]
  }
},
{
  at: "2026-12-28T12:25-06:00",
  title: "Clearer wording in the Rothschild account",
  note: "The account now keeps the documented record and the antisemitic myths further apart. Two points are corrected: Japan had four wartime loans, not three, and Walter Rothschild sent in his 1917 draft at Balfour's request. The account stays under Backstories and no longer has a card on the home page.",
  changed: { stories: ["rothschilds-and-war"], people: ["walter-rothschild"] }
},
{
  at: "2026-12-28T12:41-06:00",
  title: "Recordings and film of Pearl Harbor added as sources",
  note: "Five public sources are now linked on the Pearl Harbor page: interviews recorded after the attack, survivors' voices, Roosevelt's speech, a 1942 newsreel and a National Archives release about the ships' deck logs. The text of the page is unchanged.",
  changed: { events: ["pearl-harbor"] }
},
{
  at: "2026-12-28T12:58-06:00", from: "2026-12-28T12:26-06:00",
  title: "The winter of 1942, when the tide turned, and the Battle of Stalingrad",
  note: "Two new backstories. One follows the seven months in which the Axis was stopped in the desert, in Russia, in the Pacific and in the Atlantic. The other is a detailed account of Stalingrad. With them come eight events, 24 biographies, two maps and a photograph for El Alamein.",
  added: { stories: ["tide-turns-1942", "stalingrad-account"], events: ["u-559", "operation-torch", "naval-battle-guadalcanal", "toulon-scuttling", "barents-sea", "kasserine", "kharkov-1943", "convoy-battles-1943"], people: ["rommel", "alexander-harold", "paulus", "chuikov", "vasilevsky", "rokossovsky", "zaitsev", "hoth", "richthofen-wolfram", "arnim", "fredendall", "darlan", "vandegrift", "hyakutake", "callaghan", "scott-norman", "lee-willis", "basilone", "horton", "sherbrooke", "fasson", "grazier", "gretton", "hurley"] },
  changed: { events: ["stalingrad", "el-alamein", "guadalcanal", "casablanca", "battle-of-the-atlantic", "kursk"] }
},
{
  at: "2026-12-28T13:04-06:00",
  title: "Photographs from the Auschwitz Album in the Holocaust backstories",
  note: "Six photographs taken by the SS at Auschwitz-Birkenau in 1944 now stand in three backstories: the Holocaust, the Wannsee Conference and the Nuremberg trials. The Holocaust account also says where the album came from. Its earlier title photograph, from the Warsaw ghetto, moved into the section on resistance.",
  changed: { stories: ["the-holocaust", "wannsee-conference-account", "making-of-nuremberg"] }
},
{
  at: "2026-12-28T13:05-06:00",
  title: "New Guinea, from the Kokoda Track to Buna",
  note: "A new event on the fighting in Papua from July 1942 to January 1943, with four biographies. The backstory on the winter of 1942 now has a paragraph about it.",
  added: { events: ["new-guinea-1942"], people: ["blamey", "horii", "eichelberger", "harding"] },
  changed: { stories: ["tide-turns-1942"], events: ["coral-sea", "guadalcanal"] }
},
{
  at: "2026-12-28T20:09-06:00", from: "2026-12-28T20:07-06:00",
  title: "Fewer repeated portraits in the backstories",
  note: "The same person's portrait no longer stands beside one paragraph after another. Each person is shown once per section at most, and not again until well further down the page. Everyone shown before is still shown on every page."
},
{
  at: "2026-12-29T11:19-06:00", from: "2026-12-29T11:10-06:00",
  title: "Events checked against Martin Gilbert's history of the war",
  note: "Events from August 1939 on now cite The Second World War: A Complete History (revised edition, 1991) by chapter and page. The main differences between its figures and those used here are noted on the pages.",
  changed: { stories: ["gilbert-second-world-war"], events: ["nazi-soviet-pact", "battle-of-the-atlantic", "ultra", "blitz", "sorge-arrest", "doolittle-raid", "coral-sea", "bombing-of-germany", "manhattan-project", "mincemeat", "hamburg-1943", "fortitude", "dresden", "atomic-spies", "winter-war", "katyn", "denmark-norway", "fall-of-france", "dunkirk", "sea-lion", "tripartite-pact", "warsaw-ghetto", "balkans-1941", "barbarossa", "atlantic-charter", "leningrad", "babyn-yar", "moscow-1941", "rKqTnHGKpGc", "germany-declares-war-us", "wannsee", "singapore", "bataan", "midway", "treblinka-deportations", "guadalcanal", "el-alamein", "stalingrad", "casablanca", "ghetto-uprising", "kursk", "italy-surrenders", "fall-of-mussolini", "gran-sasso-raid", "tehran", "verona-trial", "hungary-deportations", "overlord", "d-day", "bagration", "july-20-plot", "warsaw-uprising", "paris-liberated", "leyte", "bulge", "auschwitz-liberated", "yalta", "iwo-jima", "okinawa", "berlin", "mussolini-killed", "ve-day", "potsdam", "hiroshima", "nagasaki", "japan-surrenders", "canaris-protest", "canaris-execution", "u-559", "operation-torch", "naval-battle-guadalcanal", "toulon-scuttling", "barents-sea", "kasserine", "kharkov-1943", "convoy-battles-1943", "new-guinea-1942", "marshall-plan", "london-charter", "indictment", "nuremberg-opens", "tokyo-trial", "nuremberg-verdicts", "nuremberg-executions", "subsequent-trials"] }
},
{
  at: "2026-12-29T11:28-06:00", from: "2026-12-29T11:14-06:00",
  title: "Weapons section, with tanks and armored vehicles",
  note: "Weapons takes the place of Ships in the menu. The ship pages keep their addresses and are now the first category. The second is new: 38 tanks and armored vehicles of both wars, each with its makers, key figures, battles, a place to see one and sources.",
  added: { weapons: ["mark-i", "schneider-ca1", "saint-chamond", "mark-iv", "whippet", "a7v", "renault-ft", "mark-v", "rolls-royce-armoured-car", "t-26", "panzer-i", "panzer-ii", "char-b1", "somua-s35", "type-95-ha-go", "type-97-chi-ha", "panzer-38t", "panzer-iii", "panzer-iv", "matilda-ii", "kv-1", "t-34", "m13-40", "stug-iii", "valentine", "universal-carrier", "crusader", "churchill", "m3-stuart", "m3-lee", "m4-sherman", "m10", "tiger-i", "panther", "tiger-ii", "cromwell", "is-2", "m26-pershing"] }
},
{
  at: "2026-12-29T11:36-06:00", from: "2026-12-29T11:01-06:00",
  title: "The American Expeditionary Forces, unit by unit",
  note: "Two backstories: every headquarters, army and corps of the AEF, with the Services of Supply and the separate forces, and the Americans in North Russia and Siberia. With them came twelve events and 37 biographies, each with a photograph. The main source is the army's own Order of Battle of 1937.",
  added: { stories: ["aef-units-account", "americans-in-russia-account"], events: ["ghq-chaumont", "services-of-supply", "first-army-formed", "belfort-ruse", "north-russia-expedition", "siberia-expedition", "st-quentin-canal", "heights-of-the-meuse", "second-army-formed", "third-army-rhine", "american-forces-france", "american-forces-germany"], people: ["mcandrew", "blatchford", "mason-patrick", "kernan", "william-connor", "atterbury", "brent", "heintzelman", "malin-craig", "mcglachlin", "george-bell", "henry-allen", "william-wright", "read", "simonds", "hines", "muir", "cameron", "bundy", "conger", "ballou", "menoher", "charles-martin", "cronkhite", "haan", "walter-gordon", "blondlat", "claudel", "monash", "george-stewart", "wilds-richardson", "poole", "ironside", "maynard", "graves", "otani", "semyonov"] },
  changed: { stories: ["america-enters-ww1-account"], events: ["aef-arrives", "hello-girls", "saint-mihiel", "meuse-argonne", "hundred-days", "armistice", "russian-civil-war", "versailles", "ruhr-hyperinflation"] }
},
{
  at: "2026-12-29T11:54-06:00", from: "2026-12-29T11:31-06:00",
  title: "Aircraft of both wars in the Weapons section",
  note: "61 aircraft and airships, 17 of the First World War and 44 of the Second, each with its makers, key figures, battles, a place to see one, a photograph and sources. Where the sources give different figures, the page says so.",
  added: { weapons: ["be2", "fokker-eindecker", "zeppelin", "short-184", "nieuport-17", "caproni-ca3", "albatros-d3", "sopwith-camel", "se5a", "bristol-fighter", "spad-xiii", "dh4", "breguet-14", "gotha", "handley-page-o400", "fokker-dr1", "fokker-d7", "hurricane", "spitfire", "mosquito", "wellington", "halifax", "lancaster", "swordfish", "sunderland", "bf-109", "bf-110", "fw-190", "me-262", "ju-87", "ju-88", "he-111", "ju-52", "d520", "sm79", "mc202", "i-16", "po-2", "il-2", "pe-2", "yak-9", "zero", "ki-43", "b5n", "d3a", "g4m", "p-40", "p-38", "p-47", "p-51", "f4f", "f6f", "f4u", "sbd", "tbf", "pby", "b-17", "b-24", "b-25", "b-29", "c-47"] }
},
{
  at: "2026-12-29T16:23-06:00", from: "2026-12-29T15:48-06:00",
  title: "The Battle for Normandy, and the coast today",
  note: "A detailed account from the airborne landings to the Falaise pocket, with a second half on Normandy today: bunkers, the artificial harbor, cemeteries, memorials and erosion. It has two of Joseph O'Malley's photographs from 2008, two maps, eleven events and 37 biographies.",
  added: { stories: ["battle-of-normandy-account"], events: ["airborne-normandy", "pointe-du-hoc", "ardenne-abbey", "villers-bocage", "mulberry-storm", "cherbourg-1944", "battle-of-caen", "saint-lo", "operation-cobra", "mortain", "falaise-pocket"], people: ["bradley", "collins", "roosevelt-jr", "cota", "rudder", "lomell", "mcnair", "woodson", "ridgway", "maxwell-taylor", "tedder", "leigh-mallory", "ramsay", "dempsey", "hobart", "stagg", "gale", "howard-john", "otway", "hollis", "lovat", "millin", "kieffer", "crerar", "guy-simonds", "keller", "currie", "maczek", "gellhorn", "kluge", "kurt-meyer", "wittmann", "hausser", "bayerlein", "schlieben", "gillard", "wilmot"] },
  changed: { events: ["overlord", "d-day"] }
},
{
  at: "2026-12-29T16:30-06:00", from: "2026-12-29T16:10-06:00",
  title: "The American divisions of the First World War",
  note: "A backstory on all 43 American divisions that reached France: where their men came from, who led them, where they fought and what it cost. With it came 13 battles and 38 biographies. The main sources are the army's own Order of Battle of 1931 and its statistical summary of 1919.",
  added: { stories: ["aef-divisions-account"], events: ["seicheprey", "rock-of-the-marne", "soissons-1918", "ourcq-fismette-1918", "black-divisions-ww1", "montfaucon-1918", "exermont-1918", "lost-battalion", "blanc-mont", "argonne-flank-1918", "kriemhilde-1918", "flanders-americans-1918", "meuse-crossing-1918"], people: ["sibert", "clarence-edwards", "oryan", "william-hay", "charles-morton", "edward-lewis", "traub", "william-r-smith", "farnsworth", "george-duncan", "robert-alexander", "mcrae", "joseph-kuhn", "charles-bailey", "sturgis", "burnham", "weigel", "leonard-wood", "william-johnston", "hersey", "hanson-ely", "wittenmyer", "preston-brown", "frank-parker", "beaumont-buck", "howze", "harry-hale", "mcalexander", "hayward", "mcmurtry", "whittlesey", "woodfill", "stowers", "james-europe", "donovan", "duffy", "lassiter", "flagler"] },
  changed: { stories: ["aef-units-account"], events: ["badonviller-raid", "cantigny", "second-marne", "belleau-wood", "meuse-argonne", "hundred-days", "heights-of-the-meuse", "first-army-formed", "selective-service"] }
},
{
  at: "2026-12-29T17:15-06:00", from: "2026-12-29T17:09-06:00",
  title: "Two maps of the American battles of 1918",
  note: "One map shows the twelve places where American divisions fought in 1918. The other is a close-up of the Meuse-Argonne offensive, with its front lines traced from the map that the American army printed in November 1918. The army's map itself is on the event page.",
  added: {},
  changed: { stories: ["aef-divisions-account"], events: ["meuse-argonne"] }
},
{
  at: "2026-12-29T18:35-06:00", from: "2026-12-29T18:18-06:00",
  title: "The marine brigade in the First World War",
  note: "A backstory on the 4th Marine Brigade, from the first troopship in June 1917 to the last night on the Meuse, with a check of its famous sayings. With it came 7 events and 38 biographies. The Battle of Belleau Wood was rewritten with a day by day table, and its losses were corrected: the old figure was for the whole 2nd Division. The main source is the Marine Corps's own history of 1920.",
  added: { stories: ["marine-brigade-account"], events: ["marine-brigade-formed", "marines-verdun-1918", "marines-6-june-1918", "marine-aviation-1918", "women-marines-1918", "camp-pontanezen", "marine-brigade-home"], people: ["doyen", "neville", "catlin", "feland", "harry-lee", "shearer", "turrill", "holcomb", "daly", "lloyd-williams", "janson", "stockham", "cukela", "kocak", "john-j-kelly", "john-pruitt", "robert-robinson", "ralph-talbot", "cunningham", "geiger", "smedley-butler", "cates", "shepherd", "floyd-gibbons", "weedon-osborne", "joel-boone", "orlando-petty", "hayden", "lyle", "hulbert", "edward-cole", "bearss", "barnett", "opha-johnson", "thomason", "george-hamilton", "earl-ellis", "tunney"] },
  changed: { events: ["belleau-wood"] }
},
{
  at: "2026-12-29T18:36-06:00", from: "2026-12-29T18:30-06:00",
  title: "Links from the men lost at sea to their ships",
  note: "Where a page says that someone died on a ship in the Weapons section, the ship's name now links to her page, with her picture and her losses.",
  added: {},
  changed: { events: ["midway", "u-559", "barents-sea"], stories: ["tide-turns-1942"], people: ["kitchener", "yamaguchi", "kaku", "yanagimoto", "okada-jisaku", "mullinnix", "wiltsie", "harwood", "kaizuka", "kishi", "jo-eiichiro", "abe-toshio", "hintze", "bergamini", "cattaneo", "toscano", "weddigen", "schwieger", "prien", "schepke", "lemp", "hartenstein", "mush-morton", "dealey", "gilmore", "cromwell", "wanklyn", "linton", "geoffrey-white", "kinashi", "gazzana", "longobardo", "gadzhiyev", "fisanovich", "morillot", "hood-horace", "arbuthnot-robert", "cradock", "jones-loftus", "cookson-edgar", "sanders-william", "blagrove", "kennedy-edward", "roope", "warburton-lee", "doyly-hughes", "fegen", "holland-lancelot", "kerr-ralph", "burnett-joseph", "phillips-tom", "leach-john", "waller-hector", "rankin-robert", "stubbs-john", "rageot-de-la-touche", "senes-victor", "andre-georges", "delage-joseph", "bouan-jean", "birot-roger", "fasson", "grazier"] }
},
{
  at: "2026-12-29T18:38-06:00",
  title: "The battleship Bismarck linked in five biographies",
  note: "Her name led to Otto von Bismarck by mistake. It now links to the ship's page.",
  added: {},
  changed: { people: ["lutjens", "lindemann", "kerr-ralph", "holland-lancelot", "leach-john"] }
},
{
  at: "2026-12-29T18:41-06:00",
  title: "A close-up map of Belleau Wood",
  note: "The three weeks of fighting in June 1918, day by day, with the woods, roads and front lines traced from the map of 1938 by the American Battle Monuments Commission. It is in the account of the marine brigade, on the page of the battle and on the Maps page.",
  added: {},
  changed: { stories: ["marine-brigade-account"], events: ["belleau-wood"] }
},
{
  at: "2026-12-29T18:49-06:00",
  title: "Four battalion commanders of Belleau Wood",
  note: "Biographies of Benjamin S. Berry, Berton W. Sibley, John A. Hughes and Frederic M. Wise, partly from Wise's own memoirs and from books that marines printed in 1919. They are linked in the account of the marine brigade and in the battle's day by day table.",
  added: { people: ["benjamin-berry", "sibley", "john-a-hughes", "frederic-wise"] },
  changed: { stories: ["marine-brigade-account"], events: ["belleau-wood"] }
},
{
  at: "2026-12-29T19:26-06:00", from: "2026-12-29T19:25-06:00",
  title: "The Marine Corps emblem in the biographies",
  note: "Biographies of US marines now show the eagle, globe and anchor in place of the site's own drawing.",
  added: {},
  changed: {}
},
{
  at: "2026-12-30T19:49-06:00", from: "2026-12-30T19:49-06:00",
  title: "The \"I Want You\" recruiting poster",
  note: "James Montgomery Flagg's Uncle Sam poster of 1917, with a paragraph on where it came from, in the account of America's entry into the First World War. It is also the picture for the draft of 1917.",
  added: {},
  changed: { stories: ["america-enters-ww1-account"], events: ["selective-service"] }
},
{
  at: "2026-12-30T19:53-06:00",
  title: "The Big Red One patch and a First World War army badge",
  note: "The 1st Division's shoulder patch is in the account of the American divisions. American soldiers of the First World War now show a bronze US collar disc, drawn for this site, as their service emblem. The \"I Want You\" poster is now in color.",
  added: {},
  changed: { stories: ["aef-divisions-account"] }
},
{
  at: "2026-12-30T20:03-06:00",
  title: "The aircraft star for the US Army Air Service",
  note: "Billy Mitchell, Mason Patrick and Charles T. Menoher now show the blue disc with a white star and red center as the emblem of the Air Service.",
  added: {},
  changed: { people: ["mitchell", "mason-patrick", "menoher"] }
},
{
  at: "2026-12-30T20:31-06:00",
  title: "The patch of the 29th Infantry Division",
  note: "Norman Cota, its deputy commander on Omaha Beach, now shows the division's blue and gray patch beside the army emblem.",
  added: {},
  changed: { people: ["cota"] }
},
{
  at: "2026-12-30T20:32-06:00", from: "2026-12-30T20:19-06:00",
  title: "Ernst Röhm and the Night of the Long Knives",
  note: "The life of the SA leader, from the trenches to the cell in Stadelheim prison, and the murders of 30 June to 2 July 1934, with an event page and ten biographies of victims and killers.",
  added: { stories: ["ernst-rohm-account"], events: ["night-of-the-long-knives"], people: ["heines", "karl-ernst", "gregor-strasser", "schleicher", "kahr", "klausener", "edgar-jung", "blomberg", "eicke", "lippert"] },
  changed: { events: ["beer-hall-putsch"], people: ["rohm"] }
},
{
  at: "2026-12-30T20:34-06:00",
  title: "Rudolf Hess, from Hitler's deputy to Spandau",
  note: "A full account of his rise, Mein Kampf, the flight to Scotland, his capture, Nuremberg and his years in prison, with 11 photos, three events and 12 biographies.",
  added: {
    events: ["hess-deputy", "hess-flight", "spandau"],
    stories: ["rudolf-hess-account"],
    people: ["karl-haushofer", "albrecht-haushofer", "hamilton", "kirkpatrick", "simon", "eden", "pintsch", "ilse-hess", "wolf-hess", "seidl", "kelley", "griffith-jones"]
  },
  changed: { people: ["hess"] }
},
{
  at: "2026-12-30T20:36-06:00", from: "2026-12-30T20:20-06:00",
  title: "The SA Brownshirts",
  note: "How a squad of beer hall bouncers became an army of millions, its street war, its camps, its emblem beside that of the SS, and the verdict at Nuremberg, with seven events and thirteen biographies.",
  added: { stories: ["sa-brownshirts"], events: ["sa-founded", "stennes-revolt", "sa-ban-1932", "altona-bloody-sunday", "sa-auxiliary-police", "jewish-boycott-1933", "kopenick-week"], people: ["klintzsch", "pfeffer", "stennes", "horst-wessel", "litten", "bruning", "groener", "stelling", "schmaus", "lutze", "ludin", "schepmann", "juttner"] },
  changed: { stories: ["birth-of-the-nazi-party"], events: ["hitler-party-leader", "beer-hall-putsch", "hitler-chancellor", "kristallnacht", "night-of-the-long-knives"] }
},
{
  at: "2026-12-30T20:37-06:00",
  title: "Four men of the 4th Armored Division",
  note: "Biographies of John S. Wood, Hugh Gaffey, Creighton Abrams and Charles P. Boggess, with the division's shoulder patch, and the relief of Bastogne in the Battle of the Bulge.",
  added: { people: ["john-s-wood", "gaffey", "abrams", "boggess"] },
  changed: { events: ["bulge"] }
},
{
  at: "2026-12-30T20:37-06:00", from: "2026-12-30T20:21-06:00",
  title: "The Night of the Long Knives, a detailed account",
  note: "The three days of murder in 1934 hour by hour, how they were made legal and what they changed, beside the account of Ernst Röhm's life. With an event page for Hitler becoming Führer and 13 more biographies.",
  added: { stories: ["night-of-the-long-knives"], events: ["hitler-fuhrer"], people: ["elisabeth-schleicher", "bredow", "bose", "schneidhuber", "sepp-dietrich", "reichenau", "gerlich", "willi-schmid", "gurtner", "carl-schmitt", "kempka", "gildisch", "dodd"] },
  changed: { events: ["night-of-the-long-knives"] }
},
{
  at: "2026-12-30T20:40-06:00", from: "2026-12-30T20:27-06:00",
  title: "The SS, from bodyguard to criminal organization",
  note: "How the SS grew from a few guards into the power behind the police, the camps and the Holocaust, how it was judged at Nuremberg, and what became of its leaders, with 8 events and 17 biographies.",
  added: { stories: ["ss-account"], events: ["ss-founded","himmler-leads-ss","himmler-police-chief","heydrich-lidice","posen-speech","oradour","malmedy-massacre","himmler-suicide"], people: ["schreck","berchtold","heiden","daluege","pohl","karl-wolff","gottlob-berger","stroop","globocnik","dirlewanger","peiper","jeckeln","mandl","gerstein","gabcik","kubis","rouffanche"] },
  changed: { events: ["night-of-the-long-knives","wannsee","bulge","ardenne-abbey","ghetto-uprising","berlin","prague","dachau"], people: ["eicke", "sepp-dietrich"] }
},
{
  at: "2026-12-30T20:46-06:00", from: "2026-12-30T20:28-06:00",
  title: "Southern France and Brest, August 1944",
  note: "The landing in Provence, the army from Africa, Toulon and Marseille, the Vercors, and the sieges of Saint-Malo and Brest, with two maps, six events and seventeen biographies. It follows on from the Battle for Normandy.",
  added: { stories: ["southern-france-brest-account"], events: ["vercors", "saint-malo-1944", "operation-dragoon", "toulon-marseille-1944", "montelimar", "battle-for-brest"], people: ["patch", "truscott", "devers", "maitland-wilson", "hewitt", "frederick", "audie-murphy", "de-lattre", "monsabert", "cammaerts", "granville", "wiese", "middleton", "walter-robertson", "simpson-william", "aulock", "ramcke"] },
  changed: { events: ["overlord", "operation-cobra", "falaise-pocket", "paris-liberated"] }
},
{
  at: "2026-12-30T20:47-06:00",
  title: "The US Navy emblem in the biographies",
  note: "55 people who served in the US Navy in the Second World War now show the Navy's official emblem. Naval airmen keep their wings beside it.",
  added: {},
  changed: {}
},
{
  at: "2026-12-30T20:53-06:00", from: "2026-12-30T20:43-06:00",
  title: "Sepp Dietrich, from bodyguard to panzer general",
  note: "His whole life: the petrol station in Munich, the executions of 1934, the murders by his men, Normandy, the Bulge, two trials and a funeral that shocked France. With the massacre at Wormhout, the last German offensive in Hungary and three biographies.",
  added: { stories: ["sepp-dietrich-account"], events: ["wormhout-massacre", "spring-awakening"], people: ["mohnke", "tsolakoglou", "christian-weber"] },
  changed: { events: ["dunkirk", "bulge"], people: ["sepp-dietrich"] }
},
{
  at: "2026-12-30T21:18-06:00",
  title: "American merchant mariners",
  note: "The Liberty ship Stephen Hopkins and her fight with a German raider, with biographies of Paul Buck, Edwin O'Hara and Hugh Mulzac. They show a patch of the US Merchant Marine.",
  added: { events: ["stephen-hopkins"], people: ["paul-buck", "edwin-ohara", "mulzac"] },
  changed: {}
},
{
  at: "2026-12-30T21:21-06:00", from: "2026-12-30T21:05-06:00",
  title: "The Merchant Marine in the Second World War",
  note: "What the merchant ships were for, the dangers, and the losses in ships, tonnage and lives, with the counts that disagree set side by side. With four events and 10 biographies.",
  added: { stories: ["merchant-marine-ww2"], events: ["liberty-ships", "drumbeat", "pq-17", "bari-raid"], people: ["land", "kaiser-henry", "king", "andrews", "pound", "hardegen", "chappell", "willett", "poon-lim", "stewart-alexander"] },
  changed: { events: ["battle-of-the-atlantic", "lend-lease", "stephen-hopkins"] }
},
{
  at: "2026-12-30T21:25-06:00", from: "2026-12-30T21:06-06:00",
  title: "The Battle of Britain and its airmen",
  note: "The summer of 1940 through the people who flew in it: the Few, the burned, the Poles and Czechs, the women in the control rooms, and what it cost them. With a map, three event pages and 31 biographies.",
  added: { stories: ["battle-of-britain-account"], events: ["eagle-day", "hardest-day", "battle-of-britain-day"], people: ["park", "watson-watt", "r-j-mitchell", "camm", "beaverbrook", "nicolson", "bader", "malan", "lacey", "lock", "brian-lane", "doe", "tuck", "townsend", "hemingway", "ray-holmes", "geoffrey-page", "hillary", "mcindoe", "frantisek", "urbanowicz", "paszkiewicz", "fiske", "pat-hughes", "deere", "john-hannah", "elspeth-henderson", "daphne-pearson", "kesselring", "sperrle", "molders"] },
  changed: { events: ["battle-of-britain"], people: ["dowding"], weapons: ["hurricane", "spitfire"] }
},
{
  at: "2026-12-30T21:29-06:00", from: "2026-12-30T21:17-06:00",
  title: "Kasserine Pass, the American debacle in Tunisia",
  note: "From the hills of Sidi Bou Zid to the stand at Thala, with the command quarrels on both sides, the telegrams in Iowa, a map, ten photographs, one new event and thirteen biographies.",
  added: { stories: ["kasserine-account"], events: ["sidi-bou-zid"], people: ["kenneth-anderson", "orlando-ward", "robinett", "ernest-harmon", "john-waters", "thomas-drake", "terry-allen", "leroy-irwin", "cameron-nicholson", "dunphie", "heinz-ziegler", "bulowius", "broich"] },
  changed: { events: ["kasserine"], people: ["fredendall", "kesselring"] }
},
{
  at: "2026-12-30T21:32-06:00",
  title: "John Basilone, a fuller biography",
  note: "His family and army years, the night on Guadalcanal partly from his own account, the war bond tour, his marriage, Iwo Jima and what is disputed about his death. With four photos.",
  added: {},
  changed: { events: ["guadalcanal", "iwo-jima"], people: ["basilone"] }
},
{
  at: "2026-12-30T21:36-06:00",
  title: "Two maps of Rudolf Hess's flight",
  note: "The route from Augsburg to Scotland, and a closer map of the last hour over Scotland, in the backstory of Rudolf Hess and on the Maps page.",
  added: {},
  changed: { stories: ["rudolf-hess-account"], events: ["hess-flight"] }
},
{
  at: "2026-12-30T21:43-06:00", from: "2026-12-30T21:35-06:00",
  title: "Ernst Röhm in Bolivia, Hans Kundt and Bernhard Stempfle",
  note: "Röhm's two years in Bolivia now have their own section in his account, with the argument over his part in the revolution of June 1930. There are new biographies of General Kundt and of Father Stempfle, and Willi Schmid's has the sworn statement of his widow.",
  added: { people: ["kundt", "stempfle"] },
  changed: { stories: ["ernst-rohm-account"], people: ["willi-schmid"] }
},
{
  at: "2026-12-30T21:43-06:00", from: "2026-12-30T21:34-06:00",
  title: "The four other SA leaders shot at Stadelheim",
  note: "Biographies, with portraits, of Wilhelm Schmid, Hans Hayn, Peter von Heydebreck and Hans Erwin von Spreti, who died there on the evening of 30 June 1934.",
  added: { people: ["wilhelm-schmid", "hayn", "heydebreck", "spreti"] },
  changed: { stories: ["night-of-the-long-knives"] }
},
{
  at: "2026-12-30T21:46-06:00", from: "2026-12-30T21:33-06:00",
  title: "Antwerp and the Scheldt, autumn 1944",
  note: "How the Allies won a great port and could not use it: the mistake of September 1944, the Canadian battle for the river, the flooding of Walcheren, the first convoy and the rockets on Antwerp, with a map, six events and eleven biographies.",
  added: { stories: ["antwerp-scheldt-account"], events: ["antwerp-liberated", "battle-of-the-scheldt", "walcheren-dykes", "walcheren-landings", "antwerp-v-weapons", "antwerp-port-opens"], people: ["horrocks", "pip-roberts", "colson", "foulkes", "spry", "denis-whitaker", "hakewill-smith", "clare-armstrong", "zangen", "model", "daser"] },
  changed: { events: ["paris-liberated", "bulge", "vercors"], people: ["terry-allen"] }
},
{
  at: "2027-01-01T10:34-06:00", from: "2027-01-01T10:32-06:00",
  title: "Star and bars for the Army Air Corps",
  note: "American army airmen of the Second World War now show the white star and bars of their aircraft in place of the wings drawing.",
  changed: { people: ["doolittle", "muri", "tinker", "george-welch", "kenneth-taylor", "rasmussen"] }
},
{
  at: "2027-01-01T10:45-06:00", from: "2027-01-01T10:42-06:00",
  title: "A plain home page for browsers without JavaScript",
  note: "Visitors with JavaScript turned off now see the introduction, the sections, and lists of every backstory, event and biography. Before, they saw only a notice."
},
{
  at: "2027-01-01T10:53-06:00", from: "2027-01-01T10:33-06:00",
  title: "Operation Market Garden and Arnhem, September 1944",
  note: "The airborne landings in the Netherlands and the bridges to Arnhem: the plan and the warnings, Hell's Highway, the crossing of the Waal, the stand at the bridge, Oosterbeek, the night escape and the Hunger Winter, with a map, six events, nineteen biographies and Arnhem today.",
  added: { stories: ["market-garden-account"], events: ["market-garden", "hells-highway", "nijmegen-bridge", "arnhem-bridge", "oosterbeek", "dutch-hunger-winter"], people: ["frederick-browning", "brereton", "gavin", "vandervoort", "julian-cook", "joe-mann", "jan-van-hoof", "roy-urquhart", "john-frost", "grayburn", "queripel", "david-lord", "baskeyfield", "robert-cain", "hackett", "sosabowski", "bittrich", "kate-ter-horst", "brian-urquhart"] },
  changed: { events: ["antwerp-liberated", "battle-of-the-scheldt", "bulge"] }
},
{
  at: "2027-01-01T11:00-06:00", from: "2027-01-01T10:59-06:00",
  title: "A new About page",
  note: "The World Wars, Explained: what the index covers, section by section, where the facts and photographs come from, and how the checking works."
},
{
  at: "2027-01-01T11:04-06:00", from: "2027-01-01T10:50-06:00",
  title: "Patton's tank battles in Lorraine: Dompaire and Arracourt",
  note: "How the 4th Armored Division and the French beat Hitler's new tank brigades in September 1944, from a documentary transcript Joe supplied, checked against the Army's official history. With a map, two events, eight biographies and the M18 Hellcat in Weapons.",
  added: { stories: ["patton-tank-battles-account"], events: ["dompaire", "arracourt"], people: ["bruce-clarke", "leach", "irzyk", "james-fields", "charles-carpenter", "manteuffel", "balck", "langlade"], weapons: ["m18-hellcat"] },
  changed: { events: ["bulge"], people: ["patton", "abrams", "john-s-wood"], weapons: ["m4-sherman", "panther", "panzer-iv"] }
},
{
  at: "2027-01-01T11:09-06:00", from: "2027-01-01T11:09-06:00",
  title: "Why the site was started",
  note: "Joseph O'Malley's own words, near the top of the About page."
},
{
  at: "2027-01-01T11:15-06:00", from: "2027-01-01T10:53-06:00",
  title: "The sinking of the Bismarck, May 1941",
  note: "The loss of HMS Hood, the chase across the Atlantic, the Swordfish attack, the last battle and the men left in the water, with a map, two events and sixteen biographies. The figures on the page of the ship were corrected.",
  added: { stories: ["sinking-of-the-bismarck"], events: ["denmark-strait", "bismarck-sunk"], people: ["tovey","somerville","dalrymple-hamilton","wake-walker","esmonde","moffat","pattisson","vian","martin-benjamin","plawski","suckling","leonard-smith","jane-fawcett","ted-briggs","wohlfarth","mullenheim-rechberg"] },
  changed: { events: ["battle-of-the-atlantic"] }
},
{
  at: "2027-01-01T11:18-06:00", from: "2027-01-01T11:18-06:00",
  title: "The Bismarck documentary named in the sources",
  note: "The program behind the account is now named and linked.",
  changed: { stories: ["sinking-of-the-bismarck"], events: ["bismarck-sunk"] }
},
{
  at: "2027-01-01T11:22-06:00", from: "2027-01-01T11:21-06:00",
  title: "Emblem names centered",
  note: "On each biography, the names of the flags and service emblems now sit centered under their pictures."
},
{
  at: "2027-01-01T11:23-06:00", from: "2027-01-01T11:23-06:00",
  title: "Why I started it, at greater length",
  note: "The section on the About page now tells of the book that began Joseph O'Malley's interest, his photographs of Normandy, and what he wanted the index to be."
},
{
  at: "2027-01-01T11:26-06:00", from: "2027-01-01T11:03-06:00",
  title: "The 82nd and 101st Airborne divisions, Sicily to 1945",
  note: "Both American airborne divisions from their first drop to the end of the war: the landings that went wrong, the losses by campaign, the heroism and what could have gone better. With a map, six events and fifteen biographies.",
  added: { stories: ["airborne-divisions-account"], events: ["sicily-airborne","la-fiere","carentan","bastogne-siege","cheneux","wobbelin"], people: ["william-c-lee","mcauliffe","gerald-higgins","don-pratt","robert-sink","howard-johnson","julian-ewell","richard-winters","robert-cole","deglopper","towle","leonard-funk","reuben-tucker","gorham","roy-lindquist"] },
  changed: { events: ["italy-surrenders", "airborne-normandy", "bulge", "hells-highway", "auschwitz-liberated"] }
},
{
  at: "2027-01-01T11:31-06:00", from: "2027-01-01T11:31-06:00",
  title: "The books behind the site",
  note: "The About page now names the books that Joseph O'Malley has read: Shirer, Gilbert, D'Este on Patton and Salisbury on Leningrad."
},
{
  at: "2027-01-01T11:32-06:00", from: "2027-01-01T11:24-06:00",
  title: "Descriptions for the pictures in the biographies",
  note: "Every portrait, silhouette, flag and service emblem in the biographies now has a text description (alt text) for people who use a screen reader.",
  changed: { people: ["albrecht-haushofer", "elisabeth-schleicher", "rhodes", "conger", "john-j-kelly", "frederick-the-great", "nathan-rothschild", "victor-rothschild", "freisler", "cunningham", "woodfill", "zaitsev", "millin", "chuikov", "lacey", "ley"] }
},
{
  at: "2027-01-01T11:36-06:00", from: "2027-01-01T11:33-06:00",
  title: "Third Army emblem in the biographies",
  note: "The men who served in Patton's Third Army in the Second World War now show its shoulder patch, the white A in a red ring.",
  changed: { people: ["patton", "john-s-wood", "gaffey", "abrams", "boggess", "bruce-clarke", "leach", "irzyk", "james-fields", "charles-carpenter", "middleton", "walter-robertson", "rudder", "cota", "leroy-irwin"] }
},
{
  at: "2027-01-01T11:42-06:00", from: "2027-01-01T11:34-06:00",
  title: "Four books that Joseph O'Malley has read, and what the press said",
  note: "Pages on The 900 Days by Harrison E. Salisbury, Stalingrad to Berlin by Earl F. Ziemke, Hitler and Stalin by Alan Bullock and Patton: A Genius for War by Carlo D'Este, with biographies of three of the authors. The About page lists the books.",
  added: { stories: ["salisbury-900-days", "ziemke-stalingrad-to-berlin", "bullock-hitler-and-stalin", "deste-patton"], people: ["harrison-salisbury", "earl-ziemke", "carlo-deste"] }
},
{
  at: "2027-01-01T11:45-06:00", from: "2027-01-01T11:44-06:00",
  title: "Army star in the biographies",
  note: "American soldiers of the Second World War now show the white star in a broken ring that was painted on army vehicles.",
  changed: { people: ["eisenhower", "macarthur", "golo-mann", "drum", "marshall", "patton", "robert-gill", "greenglass", "groves", "dewitt", "walter-short", "fredendall", "hurley", "eichelberger", "harding", "malin-craig", "bradley", "collins", "roosevelt-jr", "cota", "rudder", "lomell", "mcnair", "woodson", "ridgway", "maxwell-taylor", "kelley", "john-s-wood", "gaffey", "abrams", "boggess", "patch", "truscott", "devers", "frederick", "audie-murphy", "middleton", "walter-robertson", "simpson-william", "stewart-alexander", "orlando-ward", "robinett", "ernest-harmon", "john-waters", "thomas-drake", "terry-allen", "leroy-irwin", "clare-armstrong", "gavin", "vandervoort", "julian-cook", "joe-mann", "bruce-clarke", "leach", "irzyk", "james-fields", "charles-carpenter", "william-c-lee", "mcauliffe", "gerald-higgins", "don-pratt", "robert-sink", "howard-johnson", "julian-ewell", "richard-winters", "robert-cole", "deglopper", "towle", "leonard-funk", "reuben-tucker", "gorham", "roy-lindquist"] }
},
{
  at: "2027-01-01T11:52-06:00", from: "2027-01-01T11:36-06:00",
  title: "Lavrentiy Beria, Stalin's police chief",
  note: "His rise in Georgia, his predecessor Nikolai Yezhov and the Great Purge, Katyn, the deportations, the atomic bomb, and his arrest and execution in 1953. With six events and 17 biographies. The last period now runs to 1953.",
  added: { stories: ["beria-account"], events: ["great-purge", "beria-nkvd", "chechen-deportation", "soviet-atomic-test", "stalin-death", "beria-fall"], people: ["beria", "yezhov", "yagoda", "khrushchev", "malenkov", "molotov", "lakoba", "merkulov", "kobulov", "dekanozov", "goglidze", "meshyk", "vlodzimirsky", "konev", "moskalenko", "batitsky", "kurchatov"] },
  changed: { events: ["katyn"], people: ["rudenko"] }
},
{
  at: "2027-01-01T12:01-06:00",
  title: "Patches of the 82nd and 101st Airborne Divisions",
  note: "The All American and Screaming Eagles shoulder patches on the biographies of 21 men of the two divisions. Maxwell Taylor has both.",
  changed: { people: ["ridgway", "maxwell-taylor", "gavin", "vandervoort", "julian-cook", "joe-mann", "william-c-lee", "mcauliffe", "gerald-higgins", "don-pratt", "robert-sink", "howard-johnson", "julian-ewell", "richard-winters", "robert-cole", "deglopper", "towle", "leonard-funk", "reuben-tucker", "gorham", "roy-lindquist"] }
},
{
  at: "2027-01-01T12:09-06:00", from: "2027-01-01T11:55-06:00",
  title: "More photos of George Patton, and his orderly",
  note: "Eleven public domain photos of Patton from 1912 to his funeral in 1945, more on his life, and a biography of William George Meeks, the orderly shown in the film Patton.",
  added: { people: ["meeks"] },
  changed: { people: ["patton"] }
},
{
  at: "2027-01-01T12:10-06:00", from: "2027-01-01T12:08-06:00",
  title: "A clearer photo of Robert Ley",
  note: "A 1933 portrait from the German Federal Archives replaces the dark photo of his arrest. It now also appears in the Nuremberg account.",
  changed: { stories: ["making-of-nuremberg"], people: ["ley"] }
},
{
  at: "2027-01-01T12:12-06:00", from: "2027-01-01T12:03-06:00",
  title: "The Higgins boats",
  note: "How Andrew Higgins of New Orleans developed the landing craft of the Second World War, where they were used, why they worked and where they failed. With events on the ramp test of 1941 and the Battle of Tarawa, and five biographies.",
  added: { stories: ["higgins-boats"], events: ["higgins-ramp-test", "tarawa"], people: ["andrew-higgins", "victor-krulak", "holland-smith", "david-shoup", "douglas-munro"] },
  changed: { events: ["guadalcanal", "d-day"] }
},
{
  at: "2027-01-01T12:14-06:00",
  title: "The Red Army star",
  note: "The red star with hammer and sickle, the emblem of the Red Army, on the biographies of its 13 soldiers and commanders. It replaces the general army drawing.",
  changed: { people: ["zhukov", "voroshilov", "govorov", "meretskov", "vlasov", "trotsky", "chuikov", "vasilevsky", "rokossovsky", "zaitsev", "konev", "moskalenko", "batitsky"] }
},
{
  at: "2027-01-01T12:19-06:00", from: "2027-01-01T12:03-06:00",
  title: "The National WWII Museum in New Orleans",
  note: "How the National D-Day Museum was founded, became America's National World War II Museum and grew, and what it shows. With biographies of Stephen Ambrose, Nick Mueller, Daniel Inouye and Ted Stevens.",
  added: { stories: ["national-wwii-museum"], people: ["stephen-ambrose", "nick-mueller", "daniel-inouye", "ted-stevens"] }
},
{
  at: "2027-01-01T12:23-06:00", from: "2027-01-01T12:00-06:00",
  title: "Aachen and the Hürtgen Forest, autumn 1944",
  note: "The first German city to fall and the long battle in the forest behind it: the ring around Aachen, the fight from house to house, the murder of the mayor, Schmidt and the Kall gorge, the truces of the doctors, Hill 400 and the dams on the Roer, with a map, six events, nineteen biographies and the forest today.",
  added: { stories: ["aachen-hurtgen-account"], events: ["battle-of-aachen", "hurtgen-forest", "schmidt-kall-gorge", "hurtgen-village-hill-400", "roer-dams", "oppenhoff-murder"], people: ["hodges", "huebner", "hobbs", "gerow", "bobbie-brown", "derrill-daniel", "wilck", "schwerin", "oppenhoff", "max-fuchs", "louis-craig", "turney-leonard", "stuttgen", "barton", "lanham", "mabry", "lengfeld", "salinger", "slovik"] },
  changed: { events: ["market-garden", "antwerp-port-opens", "bulge"] }
},
{
  at: "2027-01-01T12:26-06:00", from: "2027-01-01T12:16-06:00",
  title: "Soviet airmen and the red star of the Soviet Air Force",
  note: "Biographies of the fighter aces Alexander Pokryshkin, Ivan Kozhedub and Lydia Litvyak and of Marina Raskova, who founded the women's air regiments. They carry the red star of the Soviet Air Force as their service emblem.",
  added: { people: ["pokryshkin", "kozhedub", "litvyak", "raskova"] },
  changed: { events: ["stalingrad", "kursk"] }
},
{
  at: "2027-01-01T12:33-06:00", from: "2027-01-01T12:24-06:00",
  title: "Remagen and the crossing of the Rhine, March 1945",
  note: "How the Allies crossed the last great river in the west: the bridge that did not fall, the officers shot for it, Patton's night crossing at Oppenheim, the failed raid on Hammelburg, Montgomery's crossing at Wesel and Rees, the airborne landing and Churchill on the far bank, with a map, six events, sixteen biographies and Remagen today.",
  added: { stories: ["rhine-crossing-account"], events: ["remagen-bridge", "rimbach-court-martial", "oppenheim-crossing", "operation-plunder", "operation-varsity", "hammelburg-raid"], people: ["karl-timmermann", "drabik", "hoge", "john-leonard", "millikin", "van-fleet", "scheller", "rudolf-hubner", "baum", "rennie", "topham", "miley", "eric-bols", "stryker", "george-peters", "schlemm"] },
  changed: { events: ["roer-dams", "berlin", "ve-day"] }
},
{
  at: "2027-01-01T15:47-06:00", from: "2027-01-01T15:46-06:00",
  title: "A prisoner's jacket in the Holocaust backstory",
  note: "Joseph O'Malley's 2008 photo of a concentration camp prisoner's striped jacket at the Mémorial de Caen, in the part on resistance and liberation.",
  changed: { stories: ["the-holocaust"] }
},
{
  at: "2027-01-01T15:50-06:00", from: "2027-01-01T15:49-06:00",
  title: "Nimitz signs the Japanese surrender",
  note: "A US Navy photo of Chester Nimitz signing for the United States aboard USS Missouri, sent by Joseph O'Malley, beside the photo of Douglas MacArthur.",
  changed: { events: ["japan-surrenders"] }
},
{
  at: "2027-01-01T15:58-06:00", from: "2027-01-01T15:56-06:00",
  title: "The Rising Sun flag for Japan's sailors and soldiers",
  note: "The navy's Rising Sun ensign, drawn after a picture Joseph O'Malley sent, now stands beside the national flag of 25 Japanese sailors and naval airmen of the Second World War. Two generals got the army's war flag, which others already had.",
  changed: { people: ["yamamoto", "ugaki", "nagumo", "yamaguchi", "kusaka", "genda", "fuchida", "tomonaga", "kaku", "yanagimoto", "okada-jisaku", "egusa", "murata", "fujita", "kondo", "kurita", "tanaka-raizo", "tanabe", "yoshikawa", "sakamaki", "kaizuka", "kishi", "jo-eiichiro", "abe-toshio", "kinashi", "hyakutake", "horii"] }
},
{
  at: "2027-01-01T16:00-06:00", from: "2027-01-01T15:57-06:00",
  title: "The Imperial Seal of Japan for Hirohito",
  note: "The chrysanthemum emblem sent by Joseph O'Malley now stands beside the flag in Emperor Hirohito's biography, with a note on his role as head of state and supreme commander.",
  changed: { people: ["hirohito"] }
},
{
  at: "2027-01-01T16:39-06:00", from: "2027-01-01T16:35-06:00",
  title: "The Army High Command flag for 11 German officers",
  note: "The red-bordered flag with the Iron Cross, drawn after a picture Joseph O'Malley sent, now stands in the biographies of officers who served in the Army High Command (OKH) between 1938 and 1942. Each one names the post and the dates.",
  changed: { people: ["fritsch", "beck", "brauchitsch", "halder", "manstein", "paulus", "stauffenberg", "model", "manteuffel", "schwerin", "balck"] }
},
{
 "at": "2027-01-01T16:43-06:00",
 "from": "2027-01-01T16:26-06:00",
 "title": "The extermination camps",
 "note": "A new account of Chelmno, Belzec, Sobibor, Treblinka, Majdanek and Auschwitz-Birkenau: who ran them, how they worked, the uprisings, the numbers and the trials. It comes with a map, ten events and 37 biographies. The liberation of Auschwitz now has sources for its total.",
 "added": {
  "stories": [
   "extermination-camps-account"
  ],
  "events": [
   "auschwitz-first-gassing",
   "chelmno-begins",
   "belzec-begins",
   "treblinka-uprising",
   "sobibor-uprising",
   "harvest-festival",
   "vrba-wetzler",
   "majdanek-liberated",
   "sonderkommando-revolt",
   "auschwitz-trial"
  ],
  "people": [
   "wirth",
   "stangl",
   "eberl",
   "kurt-franz",
   "herbert-lange",
   "bothmann",
   "hering",
   "reichleitner",
   "gustav-wagner",
   "hofle",
   "niemann",
   "mengele",
   "liebehenschel",
   "baer",
   "karl-koch",
   "braunsteiner",
   "demjanjuk",
   "greiser",
   "pechersky",
   "feldhendler",
   "wiernik",
   "willenberg",
   "reder",
   "srebrnik",
   "podchlebnik",
   "winer",
   "rajchman",
   "blatt",
   "robota",
   "gradowski",
   "vrba",
   "wetzler",
   "pilecki",
   "korczak",
   "chorazycki",
   "fritz-bauer",
   "jan-sehn"
  ]
 },
 "changed": {
  "stories": [
   "the-holocaust"
  ],
  "events": [
   "auschwitz-liberated",
   "treblinka-deportations",
   "hungary-deportations"
  ]
 }
},
{
 "at": "2027-01-01T16:50-06:00",
 "title": "The US War Correspondent patch",
 "note": "American war correspondents who worked with the US forces now show the green and gold patch: Edward R. Murrow, Martha Gellhorn and Floyd Gibbons.",
 "changed": { "people": ["murrow", "gellhorn", "floyd-gibbons"] }
},
{
 "at": "2027-01-01T17:10-06:00",
 "title": "The Royal Air Force roundel",
 "note": "The 29 people who served in the Royal Air Force now show its roundel, a red center in white and dark blue rings.",
 "changed": { "people": ["dowding", "harris", "tedder", "leigh-mallory", "stagg", "hamilton", "park", "nicolson", "bader", "malan", "lacey", "lock", "brian-lane", "doe", "tuck", "townsend", "hemingway", "ray-holmes", "geoffrey-page", "hillary", "frantisek", "urbanowicz", "paszkiewicz", "fiske", "pat-hughes", "deere", "john-hannah", "david-lord", "suckling"] }
}
]);
