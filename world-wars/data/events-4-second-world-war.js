/* SECOND WORLD WAR, September 1939 to September 1945. How to add an event: see README.md. */
WWH.events([
{
  id: "battle-of-the-atlantic", date: "1939-09-03", end: "1945-05-08",
  title: "The Battle of the Atlantic",
  era: "ww2", place: "Atlantic Ocean", topics: ["Battle", "Naval", "Intelligence", "Turning point"],
  summary: "German submarines tried to cut the sea routes that kept Britain fed and armed. It was the longest campaign of the war. The first convoy had already sailed on 2 September 1939, and the last sinkings came in the final hours before Germany's surrender.",
  why: "Britain imported most of its fuel and raw materials and much of its food. Karl Dönitz believed that enough submarines, attacking in groups at night, could force it out of the war.",
  result: "The Allies won. Without that there could have been no aid to Russia by the northern route, no bombing from British airfields and no landing in Normandy.",
  more: [
    { h: "How the balance shifted" },
    { table: [
      ["When", "What changed"],
      ["June 1940", "The fall of France gave the submarines bases on the open Atlantic."],
      ["Spring 1941", "Wolf packs grew. Britain captured Enigma material and began to read naval messages, so that convoys could be steered away from danger."],
      ["Early 1942", "Submarines sank nearly 500 ships sailing without escort off the American east coast, until convoys were brought in."],
      ["1942", "Germany changed its submarine cipher, and for much of the year the Allies could not read it."],
      ["May 1943", "Long-range aircraft, small carriers, radar and new escort groups came together. Germany lost about 40 submarines in one month, and Dönitz pulled them out of the North Atlantic."]
    ] },
    { h: "What it cost" },
    "About 3,500 merchant ships were lost in the Atlantic and 36,000 merchant seamen died. Many were from India, China and other parts of the empire. Germany lost 783 submarines and about 30,000 of their crews, the worst loss rate of any German force."
  ],
  sources: ["iwm-atlantic", "iwm-turing", "wiki-atlantic"], check: "checked", uncertain: "The totals for ships and lives come from Wikipedia and differ from one history to another, because some count the whole war at sea.",
  related: ["convoys-1917", "ultra", "lend-lease", "d-day"]
},
{
  id: "rationing-britain", date: "1940-01-08", end: "1954-07-04",
  title: "Food rationing begins in Britain",
  era: "ww2", place: "Britain", topics: ["Economy", "Home front and society"],
  summary: "Bacon, butter and sugar went on ration on 8 January 1940. Meat, tea, cheese, eggs and milk followed, and clothes in June 1941. Everyone had a ration book and had to register with a shop.",
  why: "Much of Britain's food came by sea, and ships were needed for war supplies. In the first war rationing had come late, after long queues and anger over prices.",
  result: "Rich and poor got the same basic ration, and many poorer families ate better than before. People dug up lawns to grow vegetables. Bread was never rationed during the war itself, only after it. Meat was the last food to come off ration, on 4 July 1954.",
  sources: ["wiki-rationing-uk"], check: "partly", related: ["blockade", "battle-of-the-atlantic", "war-bonds"]
},
{
  id: "ultra", date: "1940-01-14",
  title: "Bletchley Park breaks Enigma",
  era: "ww2", place: "Bletchley, England", topics: ["Intelligence", "Technology", "Turning point"],
  summary: "British codebreakers read their first wartime Enigma messages in January 1940. They built on the work of Polish mathematicians, who had solved the machine in the 1930s and shared everything at a meeting near Warsaw in July 1939. The secret that came out of it was called Ultra.",
  why: "The German forces sent their orders by radio in a cipher that they believed no one could break. The settings changed every day, so the answer had to be found again every day.",
  result: "From mid-1940 the Allies could read much of the German air force's traffic, and later the army's and navy's too. It helped to guide convoys, to beat Rommel's supply ships and to show that the D-Day deception was believed. The public learned of it only in the 1970s.",
  more: [
    { h: "Who did what" },
    { list: [
      "Marian Rejewski and his colleagues in Poland worked out the wiring of Enigma and built the first machine to attack it, the bomba.",
      "Alan Turing and Gordon Welchman designed the British bombe, a machine that searched for each day's settings. Turing also led the attack on the naval Enigma.",
      "Thousands of women ran the machines, kept the card indexes and translated the messages.",
      "Tommy Flowers, a Post Office engineer, built Colossus, which was working by early 1944. It attacked a different German cipher, Lorenz, used by the high command. It was one of the first electronic computers."
    ] },
    { h: "The American side" },
    "In 1940 a US Army team led by William Friedman and Frank Rowlett solved Japan's diplomatic cipher, which they called Purple. The messages gave no warning of where the blow would fall in December 1941, because Tokyo did not tell its diplomats. The US Navy's work on a Japanese naval code did make the victory at Midway possible."
  ],
  sources: ["gchq-pyry", "febreaks", "iwm-turing", "nsa-purple", "wiki-colossus"], check: "checked",
  uncertain: "It is often said that Ultra shortened the war by two years or more. No one can prove such a figure.",
  related: ["room-40", "battle-of-the-atlantic", "midway", "fortitude", "pearl-harbor"]
},
{
  id: "blitz", date: "1940-09-07", end: "1941-05-11",
  title: "The Blitz",
  era: "ww2", place: "Britain", topics: ["Civilian bombing", "Air war", "Home front and society"],
  summary: "After failing to beat the Royal Air Force by day, the German air force bombed British cities by night. London was hit first, on 7 September 1940. Coventry, Liverpool, Plymouth, Belfast, Hull and others followed.",
  why: "Hitler hoped to wreck British industry and ports and to break the will to fight on without the risk of an invasion.",
  result: "More than 43,000 civilians were killed. The worst night was the last big raid on London, 10 to 11 May 1941, when 1,436 died. War production went on, and morale did not collapse. The bombers were then moved east for the attack on the Soviet Union.",
  sources: ["iwm-blitz", "iwm-allied-bombing"], check: "checked", related: ["battle-of-britain", "sea-lion", "air-raids-ww1", "bombing-of-germany", "barbarossa"]
},
{
  id: "lend-lease", date: "1941-03-11",
  title: "The Lend-Lease Act",
  era: "ww2", place: "Washington, D.C.", topics: ["Economy", "Diplomacy", "Turning point"],
  summary: "The United States agreed to supply weapons, food and raw materials to any country whose defence mattered to its own, without asking for payment at once. Britain came first, then China and the Soviet Union. In the end more than 30 countries had agreements, worth about $50 billion.",
  why: "Churchill had told Roosevelt in December 1940 that Britain could soon no longer pay. American law and memories of unpaid debts from the first war ruled out loans. Roosevelt compared it to lending a neighbour a garden hose when his house is on fire.",
  result: "The United States was now openly on Britain's side, nine months before Pearl Harbor. American trucks, boots, tinned meat and aircraft helped the Red Army to move and eat. Most of the debt was later written off or settled for a small part of its value.",
  gallery: [{ src: "lend-lease-food-1941.jpg", alt: "Three men eat at a table with a white cloth in the open, in front of a building gutted by bombs", caption: "A lunch of American eggs and bacon, served beside a bombed building in London in 1941.", credit: "Ministry of Information, Imperial War Museums D 4318", url: "https://commons.wikimedia.org/wiki/File:Aid_From_America-_Lend-lease_Food,_London,_England,_1941_D4318.jpg" }],
  sources: ["state-lend-lease", "na-lend-lease"], check: "checked", uncertain: "How far Lend-Lease decided the war on the Eastern Front is still argued over. Soviet histories played it down for decades.",
  related: ["atlantic-charter", "battle-of-the-atlantic", "barbarossa", "marshall-plan"]
},
{
  id: "war-bonds", date: "1941-05", end: "1946-01",
  title: "War bonds and rationing in the United States",
  era: "ww2", place: "United States", topics: ["Economy", "Home front and society"],
  summary: "The Treasury began to sell Series E savings bonds in spring 1941 and called them war bonds after Pearl Harbor. A $25 bond cost $18.75 and was paid in full after ten years. Children filled albums with ten-cent stamps. Eight big drives and steady sales brought in about $185 billion.",
  why: "The government needed the money. Just as important, people were earning well and there was little to buy, and savings kept prices from running away.",
  result: "Rationing did the rest. Tires came first, in January 1942, then sugar, petrol, coffee, meat and shoes, run by some 5,600 local boards. Drivers kept to 35 miles an hour to save rubber, and people planted 20 million victory gardens. Most rationing ended in 1945, and that of sugar a year or two later.",
  gallery: [{ src: "ration-book-1943.jpg", alt: "A small boy in a hat hands over a paper across a counter beside a tin can marked with a V", caption: "A schoolboy uses War Ration Book Two, February 1943.", credit: "Office of War Information, US National Archives 535567", url: "https://commons.wikimedia.org/wiki/File:%22An_eager_school_boy_gets_his_first_experience_in_using_War_Ration_Book_Two._With_many_parents_engaged_in_war_work,_chil_-_NARA_-_535567.jpg" }],
  sources: ["ebsco-war-bonds", "wwii-home-front", "wiki-rationing-us"], check: "checked", uncertain: "Totals for the bonds depend on what is counted. The National WWII Museum gives $136 billion for seven drives, and other accounts about $185 billion in all. Large investors bought most of it. Accounts also differ on when sugar rationing ended, in 1946 or 1947.",
  related: ["liberty-bonds", "rationing-britain", "women-ww2", "propaganda-ww2"]
},
{
  id: "sorge-arrest", date: "1941-10-18",
  title: "Richard Sorge, the Soviet spy in Tokyo, is arrested",
  era: "ww2", place: "Tokyo", topics: ["Intelligence"],
  summary: "Richard Sorge was a German journalist, a Nazi Party member and a friend of the German ambassador. He was also an officer of Soviet military intelligence. With Hotsumi Ozaki, an adviser close to the Japanese prime minister, he had sent Moscow secrets for eight years.",
  why: "Japanese police had been tracking the ring's radio for a long time. One arrest led to the next.",
  result: "Sorge had warned Stalin of the German attack in June 1941 and was not believed. In September he reported that Japan would strike south and not attack the Soviet Union, and by then he was. Both men were hanged on 7 November 1944. Moscow did not admit that he was its agent until the 1960s.",
  sources: ["nippon-sorge"], check: "checked", uncertain: "It is often said that his report let Stalin move Siberian divisions to save Moscow. Stalin had other sources too, and some of the troops were moved earlier.",
  related: ["barbarossa", "moscow-1941", "pearl-harbor"]
},
{
  id: "women-ww2", date: "1941-12", end: "1945-09-02",
  title: "Women are called to war work",
  era: "ww2", place: "Britain and the United States", topics: ["Home front and society", "Economy"],
  summary: "In December 1941 Britain began to conscript women, at first single women aged 20 to 30. They could choose between industry and the women's services. In the United States the government used posters instead of the law. The number of women at work there rose from about 12 million in 1940 to 18.6 million in 1945.",
  why: "The armed forces had taken the men, and factories needed workers. Labour minister Ernest Bevin organized the effort in Britain.",
  result: "Women built aircraft and ships, ran anti-aircraft posts and worked at Bletchley Park. In 1944 married women outnumbered single women in the American workforce for the first time. They were usually paid less than men. When the war ended many were dismissed, one in four women factory workers in the United States by September 1945.",
  sources: ["iwm-women-ww2", "gov-women-ww2", "ebsco-women-us"], check: "checked", related: ["women-ww1", "war-bonds", "ultra", "propaganda-ww2"]
},
{
  id: "japanese-american-internment", date: "1942-02-19", end: "1946-03",
  title: "The internment of Japanese Americans",
  era: "ww2", place: "Western United States", topics: ["Home front and society"],
  summary: "Ten weeks after Pearl Harbor, Roosevelt signed Executive Order 9066. General John L. DeWitt used it to force about 122,000 people of Japanese descent from their homes on the West Coast into ten guarded camps inland. Nearly 70,000 of them were American citizens. None was charged with a crime.",
  why: "Fear of an attack was real, but no evidence of spying by them was ever produced. Old hostility to Asian immigrants and rivals' interest in their farms also played a part. In Hawaii, where they were far more numerous, most were left alone.",
  result: "Families lost homes, land and businesses. More than 30,000 Japanese Americans still served in the US forces. Fred Korematsu refused to go, and the Supreme Court ruled against him in 1944 by six to three. In 1988 Congress apologized and paid $20,000 to each survivor. In 2018 the court itself called the Korematsu ruling gravely wrong.",
  gallery: [{ src: "manzanar-1942.jpg", alt: "An American flag flies over two long rows of wooden barracks in a desert, with mountains behind", caption: "The camp at Manzanar, California, on 3 July 1942.", credit: "Dorothea Lange, US National Archives 538128", url: "https://commons.wikimedia.org/wiki/File:Manzanar_Relocation_Center,_Manzanar,_California._Street_scene_of_barrack_homes..._-_NARA_-_538128_-_restored.png" }],
  sources: ["na-eo9066", "wiki-korematsu"], check: "checked", uncertain: "Counts of the people held run from about 110,000 to 125,000, depending on whether later arrivals and births in the camps are included. Many survivors and historians prefer the word incarceration, because internment is a legal term for enemy aliens.",
  related: ["pearl-harbor", "women-ww2"]
},
{
  id: "doolittle-raid", date: "1942-04-18",
  title: "The Doolittle Raid on Tokyo",
  era: "ww2", place: "Japan", topics: ["Air war", "Naval"],
  summary: "Sixteen army bombers led by James Doolittle took off from the carrier Hornet, about 650 miles from Japan. They bombed Tokyo and other cities. They were too big to land on the ship again and flew on towards China.",
  why: "Roosevelt wanted to strike back for Pearl Harbor and lift spirits at home.",
  result: "The damage was small and all the aircraft were lost, but most of the crews survived. Three captured airmen were executed. The Japanese army killed very many Chinese in the areas that had sheltered the crews. The raid also ended the doubts in Tokyo about attacking Midway.",
  sources: ["nhhc-doolittle"], check: "checked", uncertain: "Chinese deaths in the reprisals are often put at as many as 250,000. The source used here gives no figure, and the real number is not known.",
  related: ["pearl-harbor", "coral-sea", "midway"]
},
{
  id: "coral-sea", date: "1942-05-04", end: "1942-05-08",
  title: "The Battle of the Coral Sea",
  era: "ww2", place: "South Pacific", topics: ["Battle", "Naval", "Air war", "Intelligence"],
  summary: "American and Australian ships under Frank Jack Fletcher met a Japanese force on its way to take Port Moresby in New Guinea. It was the first sea battle in which the ships never saw each other. Carrier aircraft did all the fighting.",
  why: "Port Moresby would have given Japan an air base within reach of Australia. American codebreakers had learned of the plan.",
  result: "The Americans lost the carrier Lexington, a destroyer and a tanker, and Japan the light carrier Shoho. Japan came out ahead in ships sunk, but it called off the landing. One of its big carriers was damaged and another had lost its aircrews, so both missed Midway a month later.",
  gallery: [{ src: "lexington-1942.jpg", alt: "Smoke pours from an aircraft carrier on the horizon, seen from another warship", caption: "The carrier Lexington explodes and burns on 8 May 1942.", credit: "US Navy, 80-G-7413", url: "https://commons.wikimedia.org/wiki/File:A_heavy_explosion_on_board_USS_Lexington_(CV-2)_blows_an_aircraft_over_her_side,_8_May_1942_(80-G-7413).jpg" }],
  sources: ["nhhc-coral-sea", "nhhc-coral-photos"], check: "checked", related: ["doolittle-raid", "midway", "guadalcanal", "ultra"]
},
{
  id: "bombing-of-germany", date: "1942-02-14", end: "1945-04",
  title: "The bombing of Germany",
  era: "ww2", place: "Germany", topics: ["Civilian bombing", "Air war"],
  summary: "In 1942 the British government approved the bombing of whole cities, and Arthur Harris took over Bomber Command. On the night of 30 May 1942 he sent 1,047 aircraft to Cologne. The RAF flew by night, and from 1943 the US Eighth Air Force attacked factories by day.",
  why: "For years it was the only way for the Western Allies to hit Germany directly. Early raids on precise targets had missed badly. Harris believed that destroying cities would destroy the war industry and the will to go on.",
  result: "Bombing tied down guns, fighters and soldiers that Germany needed at the front, and in 1944 attacks on oil and railways crippled the army. It did not break morale. Several hundred thousand civilians died, foreign forced workers among them. More than 55,000 men of Bomber Command were killed.",
  gallery: [{ src: "cologne-1945.jpg", alt: "An aerial view of a ruined city with a cathedral still standing and a broken bridge in the river", caption: "Cologne on 24 April 1945. The cathedral was hit many times but stood.", credit: "US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:Koeln_1945.jpg" }],
  sources: ["iwm-bomber-command", "iwm-allied-bombing", "wiki-cologne-bombing", "wiki-strategic-bombing"], check: "checked",
  uncertain: "Estimates of German civilian deaths run from about 353,000 to 635,000. Whether area bombing was justified, or was itself a crime, has been debated since the war.",
  related: ["blitz", "hamburg-1943", "dresden", "overlord"]
},
{
  id: "propaganda-ww2", date: "1942-06-13", end: "1945-09-15",
  title: "The war of words: the US Office of War Information",
  era: "ww2", place: "United States", topics: ["Home front and society", "Intelligence"],
  summary: "Roosevelt created one office for war news and propaganda, under the radio newsman Elmer Davis. It made posters, films and broadcasts, read Hollywood scripts and ran the Voice of America abroad. Norman Rockwell's four paintings of Roosevelt's Four Freedoms toured the country in 1943 to sell war bonds.",
  why: "Every country at war needed its people to work, save and keep quiet about secrets. American officials wanted to do it without copying Joseph Goebbels, whose ministry in Berlin controlled all news and culture.",
  result: "The posters are still famous. The office mostly avoided plain lies, but it played down bad news, and wartime images of the Japanese were often openly racist. Congress distrusted it and cut its money in 1943. It closed two weeks after Japan's surrender.",
  sources: ["na-persuasion", "wiki-owi"], check: "checked", uncertain: "Exaggerated atrocity stories from the first war had an effect in the second. Many people doubted early reports of the murder of the Jews because they had been misled before.",
  related: ["invasion-of-belgium", "women-ww2", "war-bonds"]
},
{
  id: "manhattan-project", date: "1942-08-13", end: "1945-07-16",
  title: "The Manhattan Project and the Trinity test",
  era: "ww2", place: "United States", topics: ["Technology", "Turning point"],
  summary: "The US Army ran a secret programme to build an atomic bomb, with British and Canadian help. General Leslie Groves directed it, and J. Robert Oppenheimer led the laboratory at Los Alamos. The first bomb was tested in the New Mexico desert at 5:30 in the morning on 16 July 1945.",
  why: "Scientists who had fled Europe warned that Germany might build such a weapon first. In fact the German programme never came close.",
  result: "The blast equalled about 21,000 tons of TNT. Truman heard the news at Potsdam. Three weeks later a bomb of another type destroyed Hiroshima, and the design tested at Trinity was used on Nagasaki.",
  sources: ["osti-trinity"], check: "checked", related: ["atomic-spies", "potsdam", "hiroshima", "nagasaki"]
},
{
  id: "mincemeat", date: "1943-04-30",
  title: "Operation Mincemeat: the dead man with false papers",
  era: "ww2", place: "Huelva, Spain", topics: ["Intelligence"],
  summary: "A British submarine put a body into the sea off Spain, dressed as a Royal Marines officer, Major Martin. Letters in his briefcase hinted that the Allies would land in Greece and Sardinia. A fisherman found him, and Spanish officials let German agents copy the letters.",
  why: "Sicily was the obvious target for 1943. The planners wanted Hitler to look somewhere else.",
  result: "It worked. Germany sent troops to Greece and strengthened Sardinia, and the Allies landed in Sicily on 9 to 10 July. The dead man was Glyndwr Michael, a homeless Welshman who had died after swallowing rat poison. His name became public only in the 1990s.",
  sources: ["wwii-mincemeat", "iwm-mincemeat"], check: "checked", related: ["italy-surrenders", "fortitude"]
},
{
  id: "hamburg-1943", date: "1943-07-24", end: "1943-08-03",
  title: "The firestorm at Hamburg",
  era: "ww2", place: "Hamburg, Germany", topics: ["Civilian bombing", "Air war"],
  summary: "British and American bombers attacked Hamburg for ten days in Operation Gomorrah. On the night of 27 July the fires joined into one storm, with winds that pulled people off their feet. About 37,000 died.",
  why: "Hamburg was a great port that built submarines. The RAF used strips of foil for the first time, which blinded German radar.",
  result: "Around 900,000 people fled the city. The raid shook the German leaders more than any before it. Production in the city was partly running again within months.",
  sources: ["iwm-bomber-command", "wiki-hamburg-bombing"], check: "checked", uncertain: "Estimates of the dead run from about 35,000 to 40,000.",
  related: ["bombing-of-germany", "dresden", "battle-of-the-atlantic"]
},
{
  id: "fortitude", date: "1944-01", end: "1944-07",
  title: "Operation Fortitude: the army that did not exist",
  era: "ww2", place: "England", topics: ["Intelligence", "Turning point"],
  summary: "To hide the plan to land in Normandy, the Allies invented an army group in south-east England, aimed at Calais. George Patton was named as its commander. It had inflatable tanks, dummy landing craft and a great deal of false radio traffic.",
  why: "The Germans had more divisions in the west than the Allies could land in the first days. If they gathered quickly, the invasion could fail.",
  result: "Joan Pujol, a Spanish double agent known as Garbo, sent Germany reports from 27 helpers who did not exist. On 9 June, three days after D-Day, he told the Germans that Normandy was only a trick. German divisions waited near Calais for weeks for a second landing that never came. Both sides decorated him.",
  gallery: [{ src: "dummy-tank.jpg", alt: "An inflatable copy of a Sherman tank stands on grass in front of trees", caption: "An inflatable Sherman tank, one of the dummies used to mislead German observers.", credit: "War Office, Imperial War Museums H 42531", url: "https://commons.wikimedia.org/wiki/File:Dummy_Vehicles_and_Equipment_USED_For_Deception_during_the_Second_World_War_H42531.jpg" }],
  sources: ["iwm-fortitude", "wiki-double-cross", "wiki-pujol"], check: "checked", related: ["ultra", "overlord", "d-day", "mincemeat"]
},
{
  id: "dresden", date: "1945-02-13", end: "1945-02-15",
  title: "The bombing of Dresden",
  era: "ww2", place: "Dresden, Germany", topics: ["Civilian bombing", "Air war"],
  summary: "Almost 800 British bombers attacked Dresden in two waves on the night of 13 February, and American bombers followed on the next two days. The old city burned in a firestorm. It was full of refugees from the east.",
  why: "Dresden was a railway centre behind the Eastern Front, and the Allies had promised the Soviets to disrupt German movements. The aiming point was the crowded city centre.",
  result: "Up to 25,000 people were killed, by the count of a commission of historians in 2010. The war was nearly over, and the raid was questioned at once, even by Churchill. Goebbels claimed ten times as many dead, and that false figure still circulates on the far right.",
  sources: ["dresden-commission", "whe-dresden", "iwm-allied-bombing"], check: "checked", uncertain: "The commission of historians appointed by the city counted up to 25,000 dead. Some writers still give 30,000 or more.",
  related: ["bombing-of-germany", "hamburg-1943", "yalta"]
},
{
  id: "atomic-spies", date: "1945-06", end: "1953-06-19",
  title: "The atomic spies",
  era: "ww2", place: "New Mexico, New York and Moscow", topics: ["Intelligence", "Technology"],
  summary: "While the bomb was being built, several people at Los Alamos passed its secrets to the Soviet Union. In June 1945 the courier Harry Gold collected papers from the physicist Klaus Fuchs in Santa Fe and from the machinist David Greenglass in Albuquerque. Theodore Hall, a physicist aged 19, had made contact on his own.",
  why: "Most of them were communists or sympathizers. Some thought it dangerous for one country alone to have such a weapon.",
  result: "The first Soviet bomb, tested in August 1949, was close to the American design used at Nagasaki. Fuchs confessed in January 1950, and the trail led to Gold, Greenglass and Greenglass's brother-in-law, Julius Rosenberg.",
  more: [
    { h: "What became of them" },
    { table: [
      ["Name", "What they did", "Outcome"],
      ["Klaus Fuchs", "Gave detailed information on the plutonium bomb", "Sentenced to 14 years in Britain in 1950, freed in 1959, moved to East Germany"],
      ["Harry Gold", "Carried the papers to Soviet officers", "Arrested in May 1950, sentenced to 30 years, released in 1965"],
      ["David Greenglass", "Drew rough sketches of a bomb part", "Sentenced to 15 years, released in 1960"],
      ["Theodore Hall", "Gave information on implosion from late 1944", "Questioned by the FBI but never charged"],
      ["Julius Rosenberg", "Ran a spy ring and passed on Greenglass's material", "Executed on 19 June 1953"],
      ["Ethel Rosenberg", "Knew of the ring and sometimes helped", "Executed on 19 June 1953"]
    ] }
  ],
  sources: ["osti-espionage", "fbi-atom-spy", "ahf-gold", "wiki-fuchs"], check: "checked",
  uncertain: "Whether Ethel Rosenberg took an active part is still disputed. Greenglass later said that he had given false evidence against her in court. How much time the spies saved the Soviet Union is also uncertain, with estimates of one to two years.",
  related: ["manhattan-project", "nagasaki", "potsdam"]
},
{
  id: "invasion-of-poland", date: "1939-09-01", end: "1939-10-06",
  title: "Germany invades Poland",
  era: "ww2", place: "Poland", topics: ["Battle", "Turning point"],
  summary: "Nearly 1.5 million German soldiers attacked Poland from the north, west and south. General Walther von Brauchitsch commanded the army, with Fedor von Bock leading in the north and Gerd von Rundstedt in the south. Britain and France declared war on Germany on 3 September. The Soviet Union invaded from the east on 17 September, Warsaw surrendered on 28 September, and the last large Polish force gave up on 6 October.",
  why: "Hitler wanted land in the east for German settlement. He did not expect Britain and France to fight for Poland.",
  result: "The Second World War in Europe had begun. Poles and Jews faced murder and terror from the first weeks of occupation.",
  more: ["The historian Martin Gilbert puts the cost of the campaign at more than 60,000 Polish soldiers killed and up to 25,000 civilians dead from three weeks of bombardment, mainly in Warsaw. He gives German losses as 14,000 men."],
  sources: ["ushmm-poland", "imt-poland", "ushmm-dates", "ushmm-ww2", "gilbert-preview"], check: "checked", uncertain: "Sources date Warsaw's surrender to 27 or 28 September. Gilbert gives 2 p.m. on 27 September. Figures for the dead also differ between sources.", related: ["nazi-soviet-pact", "soviet-invasion-poland", "warsaw-ghetto"]
},
{
  id: "soviet-invasion-poland", date: "1939-09-17",
  title: "The Soviet Union invades Poland from the east",
  era: "ww2", place: "Poland", topics: ["Battle", "Diplomacy"],
  summary: "While Polish forces were fighting the Germans, the Red Army crossed the eastern border. Germany and the Soviet Union then divided the country.",
  why: "Stalin was collecting the territory promised in the secret protocol of the Nazi-Soviet Pact.",
  result: "Poland disappeared from the map. Hundreds of thousands of its people were deported east.",
  more: ["The historian Martin Gilbert writes that 217,000 Polish soldiers were in Soviet hands by 1 October."],
  sources: ["ushmm-pact", "ushmm-ww2", "ipn-soviet", "avalon-protocol2", "wiki-sovrep", "gilbert-preview"], check: "checked",
  uncertain: "Soviet police files point to roughly 350,000 people deported. Older estimates run from 800,000 to 1.5 million.",
  related: ["nazi-soviet-pact", "katyn"]
},
{
  id: "winter-war", date: "1939-11-30", end: "1940-03-13",
  title: "The Winter War in Finland",
  era: "ww2", place: "Finland", topics: ["Battle"],
  summary: "The Soviet Union attacked Finland, whose small army inflicted heavy losses before being forced to give up territory.",
  why: "Stalin wanted a buffer to protect Leningrad.",
  result: "The Red Army looked weak, which encouraged Hitler to attack it. Finland later fought alongside Germany.",
  sources: ["ushmm-pact", "ushmm-ww2"], check: "partly",
  uncertain: "The start date matches the linked page. The end date still needs a source.", related: ["barbarossa"]
},
{
  id: "katyn", date: "1940",
  title: "The Katyn massacre",
  era: "ww2", place: "Soviet Union", topics: ["Genocide and war crimes"],
  summary: "The Soviet secret police, the NKVD, murdered thousands of Polish officers and other prisoners and buried them in mass graves. German troops found the graves in the Katyn Forest in 1943.",
  why: "Stalin wanted to remove the people most likely to lead a free Poland.",
  result: "Moscow blamed Germany for decades. Soviet prosecutors even raised Katyn at Nuremberg, but the judgment did not mention it. The Soviet Union admitted responsibility in 1990.",
  sources: ["cia-katyn", "na-katyn", "msu-katyn", "imt-warcrimes"], check: "checked",
  uncertain: "The order that Stalin approved on 5 March 1940 covered 21,857 people, killed at several sites. Some researchers think the total was higher.",
  related: ["soviet-invasion-poland", "nuremberg-opens"]
},
{
  id: "denmark-norway", date: "1940-04-09", end: "1940-06",
  title: "Germany invades Denmark and Norway",
  era: "ww2", place: "Scandinavia", topics: ["Battle", "Naval"],
  summary: "Denmark fell within hours. Norway held out for two months with British and French help.",
  why: "Germany wanted naval bases and safe passage for Swedish iron ore.",
  result: "The failed Allied campaign brought down British prime minister Neville Chamberlain. Winston Churchill replaced him on 10 May.",
  more: ["King Haakon VII refused German demands and left for exile in Britain on 7 June. The historian Martin Gilbert writes that on 3 June, as he prepared to go, the British War Cabinet was told that he still \"believed that the Allies would win in the end\"."],
  sources: ["ushmm-dates", "ushmm-ww2", "gilbert-p85", { title: "Haakon VII", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Haakon_VII" }], check: "partly", uncertain: "The dates match the linked pages. The background still needs a source.", related: ["fall-of-france"]
},
{
  id: "fall-of-france", date: "1940-05-10", end: "1940-06-22",
  title: "The fall of France",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Turning point"],
  summary: "Germany overran the Netherlands, Belgium, Luxembourg and France in six weeks. German troops entered Paris on 14 June.",
  why: "German tanks came through the Ardennes and crossed the Meuse at Sedan, behind the strongest Allied armies.",
  result: "France signed an armistice in the same railway carriage used in 1918. Germany occupied the north, and a collaborating government was set up at Vichy. Italy joined the war.",
  more: ["On 3 June the German air force bombed Paris. The historian Martin Gilbert writes that 254 people were killed, 195 of them civilians. Many were schoolchildren whose shelter, a truck, took a direct hit."],
  sources: ["iwm-france", "ushmm-ww2", "gilbert-p85"], check: "checked", related: ["armistice", "dunkirk", "battle-of-britain"]
},
{
  id: "dunkirk", date: "1940-05-26", end: "1940-06-04",
  title: "The Dunkirk evacuation",
  era: "ww2", place: "Western Europe", topics: ["Naval", "Battle"],
  summary: "More than 338,000 British and French soldiers were rescued from the port and beaches of Dunkirk. Planners had hoped to save about 30,000.",
  why: "The German advance to the Channel had cut the Allied armies in two.",
  result: "Britain kept the core of its army and stayed in the war, but lost most of its tanks and heavy guns. About 90,000 men were left behind.",
  sources: ["iwm-dunkirk"], check: "checked", related: ["fall-of-france", "battle-of-britain"]
},
{
  id: "battle-of-britain", date: "1940-07-10", end: "1940-10-31",
  title: "The Battle of Britain",
  era: "ww2", place: "Britain", topics: ["Battle", "Air war", "Turning point"],
  summary: "The German air force tried to destroy the Royal Air Force and failed. Nearly 3,000 airmen flew for the RAF, including many Poles, Czechs and others from abroad.",
  why: "Germany needed control of the air before it could invade.",
  result: "Hitler postponed the invasion. In September the Germans switched to bombing London, which began the Blitz.",
  more: ["Britain had little to spare when France was falling. The historian Martin Gilbert records that 453 aircraft were built between 19 May and 1 June 1940 and 436 were lost. Only 39 of the new ones were Spitfires, while 75 Spitfires were lost. On 2 June Hugh Dowding, the head of Fighter Command, told the War Cabinet that if Germany attacked he \"could not guarantee air superiority for more than forty-eight hours\"."],
  sources: ["iwm-britain", "ushmm-dates", "gilbert-p85"], check: "checked", related: ["dunkirk", "sea-lion", "barbarossa"]
},
{
  id: "sea-lion", date: "1940-07-16", end: "1940-10-12",
  title: "Operation Sea Lion, the plan to invade Britain",
  era: "ww2", place: "The English Channel", topics: ["Naval", "Battle"],
  summary: "Hitler ordered his forces to prepare a landing in southern England. About 2,400 barges were gathered for the crossing, but the invasion was postponed on 17 September and called off until spring on 12 October. It never took place.",
  why: "France had fallen, and Britain refused to make peace. Hitler hoped that the threat of invasion, or the invasion itself, would force it out of the war.",
  result: "The German air force could not defeat the RAF, and the German navy was far too weak to face the Royal Navy. Hitler turned to planning the attack on the Soviet Union.",
  more: ["The German navy never liked the plan. Its commander, Erich Raeder, told Hitler on 11 July that invasion should be a last resort. The army wanted to land on a wide front, and the navy said that it could protect only a narrow one."],
  sources: ["hansard-sealion", "assmann-sealion", "directive-16", "rusi-naval", "wiki-sealion"], check: "checked",
  uncertain: "It is disputed how serious Hitler was, and whether the RAF or the Royal Navy did more to prevent the landing. The number of barges rests on Wikipedia.",
  related: ["fall-of-france", "dunkirk", "battle-of-britain", "barbarossa"]
},
{
  id: "tripartite-pact", date: "1940-09-27",
  title: "Germany, Italy and Japan sign the Tripartite Pact",
  era: "ww2", place: "Berlin", topics: ["Diplomacy", "Treaty"],
  summary: "The three Axis powers promised to help each other if attacked by a country not yet in the war.",
  why: "It was a warning to the United States to stay out.",
  result: "It linked the wars in Europe and Asia, and hardened American attitudes to Japan.",
  sources: ["state-pearl", "ushmm-ww2"], check: "checked", related: ["pearl-harbor", "germany-declares-war-us"]
},
{
  id: "warsaw-ghetto", date: "1940-11",
  title: "The Warsaw ghetto is sealed",
  era: "ww2", place: "Poland", topics: ["Holocaust", "Genocide and war crimes"],
  summary: "German authorities walled more than 400,000 Jews into about 1.3 square miles of Warsaw, with an average of more than seven people to a room.",
  why: "Nazi leaders wanted Jews isolated and stripped of their property while deciding what to do with them.",
  result: "Hunger and disease killed 83,000 people there by mid-1942, before the mass deportations began.",
  sources: ["ushmm-warsaw"], check: "checked", related: ["treblinka-deportations", "ghetto-uprising"]
},
{
  id: "balkans-1941", date: "1941-04-06",
  title: "Germany invades Yugoslavia and Greece",
  era: "ww2", place: "Balkans", topics: ["Battle"],
  summary: "German, Italian, Hungarian and Bulgarian forces overran both countries within weeks.",
  why: "Hitler wanted to rescue Italy's failed attack on Greece and secure his southern flank before attacking the Soviet Union.",
  result: "Harsh occupation, famine in Greece and a bitter partisan war in Yugoslavia followed.",
  sources: ["ushmm-dates", "ushmm-ww2"], check: "partly", uncertain: "The date and countries match the linked pages. The background still needs a source.", related: ["barbarossa"]
},
{
  id: "barbarossa", date: "1941-06-22",
  title: "Germany invades the Soviet Union",
  era: "ww2", place: "Eastern Front", topics: ["Battle", "Turning point", "Genocide and war crimes"],
  summary: "Operation Barbarossa sent about 3.5 million German and 700,000 allied troops across the Soviet border. It was the largest invasion in history.",
  why: "Hitler wanted land and resources in the east, and saw the war as a fight to the death against communism and the Jews.",
  result: "By December the Red Army had about four million casualties, three million of them prisoners. Two million Soviet prisoners were dead by February 1942. Most German war deaths came on this front.",
  sources: ["wwii-barbarossa", "ushmm-eastern"], check: "checked", related: ["nazi-soviet-pact", "leningrad", "babyn-yar", "moscow-1941"]
},
{
  id: "atlantic-charter", date: "1941-08-14",
  title: "The Atlantic Charter",
  era: "ww2", place: "Atlantic", topics: ["Diplomacy"],
  summary: "Franklin Roosevelt and Winston Churchill met off Newfoundland and set out shared aims for the postwar world, including self-government and freer trade.",
  why: "Churchill wanted to draw the United States closer. Roosevelt wanted to define what the war was for.",
  result: "It became a foundation for the United Nations.",
  sources: ["state-atlantic"], check: "partly", uncertain: "The date is confirmed. The details still need checking against the linked page.", related: ["fourteen-points", "yalta"]
},
{
  id: "leningrad", date: "1941-09-08", end: "1944-01-27",
  title: "The siege of Leningrad",
  era: "ww2", place: "Leningrad, now St. Petersburg", topics: ["Battle", "Genocide and war crimes"],
  summary: "German forces, with the Finnish army to the north, cut off Leningrad for 872 days, often called the 900 days. Between about 600,000 and a million civilians died, most of them from hunger in the first winter.",
  why: "Leningrad was a major arms centre, the home of the Baltic Fleet and the birthplace of the Bolshevik revolution. In September 1941 Hitler chose to surround and starve it rather than storm it, and ordered that no surrender be accepted.",
  result: "The city never fell. A Soviet attack opened a narrow land corridor in January 1943, and another drove the Germans away on 27 January 1944.",
  more: [
    { h: "The hungry winter" },
    "The last railway link was cut at the end of August 1941 and the last road on 8 September. From 20 November to 25 December most civilians received 125 grams of bread a day, stretched with sawdust and other fillers. In the worst months as many as 100,000 people died.",
    { h: "The Road of Life" },
    "The only way in or out was across Lake Ladoga, by boat in summer and by truck over the ice in winter. The ice road carried food in and more than half a million people out between January and April 1942."
  ],
  sources: ["bidlack-leningrad", "ehne-leningrad", "we-leningrad", "history-leningrad", "imt-jodl-leningrad", "wiki-road-of-life", "wiki-leningrad"], check: "checked",
  uncertain: "Soviet prosecutors at Nuremberg reported 632,253 deaths from hunger. Many historians now put civilian deaths at 800,000 to a million. How far Finland took part in the siege is also argued over.",
  related: ["winter-war", "barbarossa", "moscow-1941", "stalingrad", "subsequent-trials"]
},
{
  id: "babyn-yar", date: "1941-09-29", end: "1941-09-30",
  title: "The massacre at Babyn Yar",
  era: "ww2", place: "Ukraine", topics: ["Holocaust", "Genocide and war crimes"],
  summary: "German units and their helpers shot 33,771 Jews in two days at a ravine in Kyiv, by the killers' own count.",
  why: "Special SS and police units, the Einsatzgruppen, followed the army east to murder Jews, Roma and communist officials.",
  result: "About 100,000 people were killed at the site by 1943. As many as two million Jews were murdered in mass shootings and gas vans in lands taken from the Soviets.",
  sources: ["ushmm-shootings"], check: "checked", related: ["barbarossa", "wannsee", "subsequent-trials"]
},
{
  id: "moscow-1941", date: "1941-12-05", end: "1942-01",
  title: "The Germans are stopped at Moscow",
  era: "ww2", place: "Eastern Front", topics: ["Battle", "Turning point"],
  summary: "With German troops close to Moscow, General Zhukov struck back with fresh armies and drove them away from the city.",
  why: "The Germans were exhausted, short of supplies and not equipped for winter.",
  result: "Hitler's hope of a quick victory was gone.",
  sources: ["wwii-barbarossa", "ushmm-dates"], check: "checked", uncertain: "Sources give 5 or 6 December for the start of the counter-attack.", related: ["barbarossa", "stalingrad"]
},
{
  id: "pearl-harbor", date: "1941-12-07",
  title: "Japan attacks Pearl Harbor",
  era: "ww2", place: "Pacific", topics: ["Battle", "Naval", "Air war", "Turning point"],
  summary: "Japanese carrier aircraft struck the U.S. Pacific Fleet in Hawaii. The attack killed 2,403 Americans, 1,177 of them on USS Arizona. The fleet's aircraft carriers were at sea and escaped.",
  why: "The United States, Britain and the Netherlands had cut off Japan's oil because of its war in China and move into Indochina. Japan decided to seize Southeast Asia, and wanted the American fleet out of the way.",
  result: "The United States declared war the next day. Japan attacked Malaya, the Philippines and Hong Kong at almost the same time.",
  sources: ["iwm-pearl", "state-pearl"], check: "checked", uncertain: "The count of ships sunk or damaged differs between sources, from 18 to 21.", related: ["marco-polo-bridge", "tripartite-pact", "singapore", "midway"]
},
{
  id: "germany-declares-war-us", date: "1941-12-11",
  title: "Germany declares war on the United States",
  era: "ww2", place: "Berlin", topics: ["Diplomacy", "Turning point"],
  summary: "Four days after Pearl Harbor, Germany and Italy declared war on the United States.",
  why: "Hitler thought war with America was coming anyway, and wanted his submarines free to attack its shipping. The Tripartite Pact did not oblige him to act.",
  result: "The two wars became one. Roosevelt and Churchill agreed to defeat Germany first.",
  sources: ["ushmm-dates", "ushmm-ww2"], check: "checked", related: ["pearl-harbor", "tripartite-pact"]
},
{
  id: "wannsee", date: "1942-01-20",
  title: "The Wannsee Conference",
  era: "ww2", place: "Germany", topics: ["Holocaust", "Genocide and war crimes"],
  summary: "Reinhard Heydrich of the SS met 14 other officials at a villa on the edge of Berlin, Am Großen Wannsee 56-58, to coordinate the murder of Europe's Jews, which the Nazis called the \"Final Solution\".",
  why: "The decision had already been taken in 1941. The SS needed ministries to cooperate and to accept that it was in charge.",
  result: "Deportations from across Europe to killing centres in occupied Poland grew quickly. Six million Jews were murdered in the Holocaust.",
  sources: ["wannsee-minutes", "ushmm-wannsee", "ushmm-intro"], check: "checked", related: ["babyn-yar", "treblinka-deportations", "nuremberg-opens"]
},
{
  id: "singapore", date: "1942-02-15",
  title: "The fall of Singapore",
  era: "ww2", place: "Southeast Asia", topics: ["Battle", "Empire"],
  summary: "Britain's great base in Asia surrendered to a smaller Japanese force after a ten-week campaign down the Malay peninsula. About 85,000 troops were captured.",
  why: "The defenders lacked aircraft, tanks and preparation, and the Japanese moved faster than expected.",
  result: "It was one of Britain's worst defeats, and damaged the prestige of European empires in Asia for good.",
  sources: ["iwm-singapore"], check: "checked", related: ["pearl-harbor", "bataan"]
},
{
  id: "bataan", date: "1942-04-09",
  title: "Surrender at Bataan and the Death March",
  era: "ww2", place: "Philippines", topics: ["Battle", "Genocide and war crimes"],
  summary: "American and Filipino forces surrendered after three months. Japan forced the prisoners, about 66,000 Filipinos and 12,000 Americans, to march some 65 miles with little food or water. Those who fell behind were killed.",
  why: "The defenders were starving and cut off. Their captors were unprepared for so many prisoners and treated surrender as shameful.",
  result: "Thousands died on the march and in the camps. The Japanese commander, Masaharu Homma, was executed in April 1946.",
  sources: ["usaf-bataan", "wwii-bataan", "wiki-homma"], check: "partly", uncertain: "Prisoner numbers range from 60,000 to 80,000. The death toll still needs a firm source.", related: ["pearl-harbor", "leyte"]
},
{
  id: "midway", date: "1942-06-04", end: "1942-06-07",
  title: "The Battle of Midway",
  era: "ww2", place: "Pacific", topics: ["Battle", "Naval", "Air war", "Intelligence", "Turning point"],
  summary: "American aircraft sank four Japanese carriers for the loss of one, USS Yorktown. About 3,057 Japanese and 362 Americans died.",
  why: "Japan wanted to draw out and destroy the remaining American carriers. U.S. codebreakers had learned of the plan.",
  result: "Japan lost the initiative in the Pacific and never regained it.",
  sources: ["wwii-midway"], check: "checked", related: ["pearl-harbor", "guadalcanal"]
},
{
  id: "treblinka-deportations", date: "1942-07-22", end: "1942-09-21",
  title: "Mass deportations from Warsaw to Treblinka",
  era: "ww2", place: "Poland", topics: ["Holocaust", "Genocide and war crimes"],
  summary: "In two months German forces deported about 265,000 Jews from the Warsaw ghetto to the Treblinka killing centre, and killed about 35,000 inside the ghetto.",
  why: "It was part of the plan to murder all the Jews of occupied Poland.",
  result: "Treblinka was one of five killing centres, with Chelmno, Belzec, Sobibor and Auschwitz-Birkenau. About 2.7 million Jews were murdered in them.",
  sources: ["ushmm-warsaw", "ushmm-intro"], check: "checked", related: ["warsaw-ghetto", "wannsee", "ghetto-uprising"]
},
{
  id: "guadalcanal", date: "1942-08-07", end: "1943-02",
  title: "The Guadalcanal campaign",
  era: "ww2", place: "Pacific", topics: ["Battle", "Naval"],
  summary: "U.S. Marines landed to capture a Japanese airfield and held it through six months of fighting on land, at sea and in the air.",
  why: "The airfield threatened the sea route between America and Australia.",
  result: "Japan withdrew after losing about 31,000 men. The Allies lost about 7,100. It was the first major Allied land offensive against Japan.",
  sources: ["wwii-guadalcanal"], check: "checked", related: ["midway", "leyte"]
},
{
  id: "el-alamein", date: "1942-10-23", end: "1943-05-13",
  title: "El Alamein and victory in North Africa",
  era: "ww2", place: "North Africa", topics: ["Battle", "Turning point"],
  summary: "Montgomery's Eighth Army broke through German and Italian lines at El Alamein in Egypt. In November American and British troops landed in Morocco and Algeria. Trapped between them, the Axis forces surrendered in Tunisia in May 1943.",
  why: "Both sides wanted control of the Mediterranean, the Suez Canal and the route to Middle Eastern oil.",
  result: "Africa was cleared of Axis troops and the way to Italy was open.",
  sources: ["iwm-africa", "wwii-italy"], check: "checked", related: ["italy-surrenders"]
},
{
  id: "stalingrad", date: "1942-08", end: "1943-02-02",
  title: "The Battle of Stalingrad",
  era: "ww2", place: "Eastern Front", topics: ["Battle", "Turning point"],
  summary: "German troops fought house by house for the city on the Volga. On 19 November the Red Army attacked the weak flanks and surrounded the German 6th Army, whose survivors surrendered by 2 February.",
  why: "Germany was driving toward the oil of the Caucasus, and the city named after Stalin became a test of will.",
  result: "Germany never recovered the advantage in the east.",
  sources: ["ushmm-eastern", "wwii-eastern"], check: "checked",
  uncertain: "Casualty figures are not comparable between sources. The National WWII Museum gives 850,000 Axis and 750,000 Soviet casualties. Many Russian sources give over a million Soviet casualties.",
  related: ["moscow-1941", "kursk"]
},
{
  id: "casablanca", date: "1943-01",
  title: "The Casablanca Conference",
  era: "ww2", place: "North Africa", topics: ["Diplomacy"],
  summary: "Roosevelt and Churchill agreed to fight on until the Axis powers surrendered unconditionally.",
  why: "They wanted to reassure Stalin that they would not make a separate peace, and to avoid the ambiguity of 1918.",
  result: "It ruled out a negotiated end to the war. Germany would be occupied and its leaders could be put on trial.",
  sources: ["state-conferences"], check: "checked", related: ["armistice", "tehran", "ve-day"]
},
{
  id: "ghetto-uprising", date: "1943-04-19", end: "1943-05-16",
  title: "The Warsaw Ghetto Uprising",
  era: "ww2", place: "Poland", topics: ["Holocaust", "Resistance"],
  summary: "When German forces came to empty the ghetto, about 700 poorly armed Jewish fighters resisted for almost a month.",
  why: "By then the people left in the ghetto knew that deportation meant death.",
  result: "At least 7,000 Jews died in the fighting or in hiding, and about 42,000 were deported. It was the largest Jewish uprising of the war.",
  sources: ["ushmm-warsaw"], check: "checked", related: ["treblinka-deportations", "warsaw-uprising"]
},
{
  id: "kursk", date: "1943-07-05", end: "1943-08-23",
  title: "The Battle of Kursk",
  era: "ww2", place: "Eastern Front", topics: ["Battle"],
  summary: "In one of the largest tank battles in history, Germany attacked a bulge in the Soviet line. The Red Army was waiting behind deep defences, then counter-attacked.",
  why: "Hitler wanted to regain the initiative after Stalingrad. Soviet intelligence knew that the attack was coming.",
  result: "It was Germany's last big offensive in the east. Soviet forces reached Kyiv on 6 November.",
  sources: ["msu-kursk", "ushmm-dates"], check: "checked", uncertain: "Tank numbers and losses vary a great deal between sources.", related: ["stalingrad", "bagration"]
},
{
  id: "italy-surrenders", date: "1943-07-10", end: "1943-10-13",
  title: "Invasion of Sicily and Italy's surrender",
  era: "ww2", place: "Italy", topics: ["Battle", "Diplomacy"],
  summary: "The Allies landed in Sicily on the night of 9 to 10 July. Mussolini was removed on 25 July, and Italy's surrender was announced on 8 September.",
  why: "Italy was the weakest Axis power, and its people were tired of war.",
  result: "Germany occupied most of Italy and rescued Mussolini to lead a puppet state. Italy declared war on Germany in October, and hard fighting went on until 1945.",
  sources: ["wwii-italy"], check: "checked", related: ["el-alamein", "fall-of-mussolini", "gran-sasso-raid", "d-day"]
},
{
  id: "fall-of-mussolini", date: "1943-07-24", end: "1943-07-25",
  title: "The fall of Mussolini",
  era: "ww2", place: "Rome", topics: ["Turning point", "Revolution and politics"],
  summary: "The Grand Council of Fascism voted 19 to 8 for a motion against Mussolini. The next afternoon King Victor Emmanuel III dismissed him and had him arrested. Marshal Pietro Badoglio took over the government.",
  why: "North Africa was lost, the Allies were in Sicily, and American bombers had struck Rome on 19 July. Dino Grandi and other Fascist leaders wanted the king to take back command. The king and the army command had plans of their own to remove Mussolini.",
  result: "Almost twenty-one years of Fascist government ended in a day. Badoglio said that the war would continue while he sought terms with the Allies, and Germany moved troops into Italy.",
  sources: ["wwii-italy", "ushmm-italy", "history-duce-falls", "wiki-25-luglio"], check: "checked",
  uncertain: "How much the king knew of Grandi's plan, and how many council members understood what they were voting for, is still debated.",
  related: ["march-on-rome", "italy-surrenders", "gran-sasso-raid", "verona-trial"]
},
{
  id: "gran-sasso-raid", date: "1943-09-12",
  title: "German paratroopers free Mussolini",
  era: "ww2", place: "Gran Sasso, Italy", topics: ["Air war", "Revolution and politics"],
  summary: "German gliders landed beside the mountain hotel where Mussolini was held and freed him within minutes. A small plane flew him out, and two days later he met Hitler.",
  why: "Italy's armistice with the Allies had been announced four days earlier. Hitler wanted his ally back, and a Fascist government in the part of Italy that Germany held.",
  result: "Mussolini became head of the Italian Social Republic, a German puppet state in the north and centre of Italy. Nazi propaganda made Otto Skorzeny famous for the raid.",
  sources: ["wwii-italy", "arsof-eiche", "wfn-oak", "wiki-gran-sasso", "wiki-rsi"], check: "checked",
  uncertain: "Who deserves the credit is disputed. A U.S. Army history gives the leading part to Skorzeny. Other accounts say that Major Harald Mors planned the raid and that paratroopers, not the SS, did most of the work.",
  related: ["fall-of-mussolini", "italy-surrenders", "verona-trial", "mussolini-killed"]
},
{
  id: "moscow-declaration", date: "1943-10", end: "1943-11-01",
  title: "The Moscow Declaration on atrocities",
  era: "ww2", place: "Moscow", topics: ["Diplomacy", "War crimes trials"],
  summary: "Roosevelt, Churchill and Stalin warned that Germans guilty of atrocities would be sent back to the countries where they had committed them. The major criminals would be punished by joint decision of the Allies.",
  why: "News of mass murder in occupied Europe was mounting, and governments in exile demanded justice.",
  result: "It was the first step on the road to Nuremberg.",
  sources: ["moscow-text"], check: "open", related: ["london-charter"]
},
{
  id: "tehran", date: "1943-11",
  title: "The Tehran Conference",
  era: "ww2", place: "Middle East", topics: ["Diplomacy"],
  summary: "Roosevelt, Churchill and Stalin met together for the first time and confirmed plans to invade France in 1944.",
  why: "Stalin had long demanded a second front to take pressure off the Red Army.",
  result: "Stalin promised to join the war against Japan later on.",
  sources: ["state-conferences"], check: "checked", uncertain: "It ran from late November into 1 December. The exact dates still need a source.", related: ["casablanca", "d-day", "yalta"]
},
{
  id: "verona-trial", date: "1944-01-08", end: "1944-01-11",
  title: "The Verona trial",
  era: "ww2", place: "Verona, Italy", topics: ["Revolution and politics"],
  summary: "Mussolini's new state tried the 19 Fascist leaders who had voted against him. Five were shot on 11 January, including his son-in-law Galeazzo Ciano and Marshal Emilio De Bono.",
  why: "Mussolini's German backers and the hard-line Fascists around him wanted the men of July 1943 punished as traitors.",
  result: "Of the six men in custody only Tullio Cianetti, who had withdrawn his vote, was spared. The other 13 were tried in their absence. Ciano's diaries reached Switzerland and were later published.",
  sources: ["wiki-verona", "wiki-ciano", "wiki-rsi"], check: "partly",
  uncertain: "The dates and sentences were compared with Wikipedia only. Its pages disagree on Cianetti's sentence: one says 30 years, another life.",
  related: ["fall-of-mussolini", "gran-sasso-raid", "mussolini-killed"]
},
{
  id: "hungary-deportations", date: "1944-05-15", end: "1944-07-09",
  title: "Deportation of the Jews of Hungary",
  era: "ww2", place: "Hungary", topics: ["Holocaust", "Genocide and war crimes"],
  summary: "Hungarian and German authorities deported about 440,000 Jews in less than two months, most of them to Auschwitz.",
  why: "Germany had occupied Hungary in March, and sent Adolf Eichmann to organize the deportations.",
  result: "Most were murdered on arrival. Hungary's regent, Horthy, ordered a halt on 7 July under international pressure. Raoul Wallenberg reached Budapest days later and helped to save thousands.",
  sources: ["ushmm-dates", "ushmm-1944"], check: "checked", related: ["wannsee", "auschwitz-liberated"]
},
{
  id: "overlord", date: "1944-06-06", end: "1944-08",
  title: "Operation Overlord: the campaign to free Normandy",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Naval", "Air war", "Intelligence", "Turning point"],
  summary: "Overlord was the Allied plan to invade German-occupied France and win a foothold big enough to free Western Europe. It opened with the D-Day landings on 6 June 1944 and became a hard battle for Normandy that lasted into late August.",
  why: "Stalin had pressed for a second front since 1941, and the Allies could not defeat Germany without returning to France. Calais was closer to England but was the most heavily defended stretch of coast. Normandy had good beaches, weaker defences and the port of Cherbourg nearby.",
  result: "The German army in the west was shattered. France was soon free, and Germany lost its U-boat bases and the launch sites for its V-weapons there. The advance slowed that autumn, and the war in Europe went on until May 1945.",
  more: [
    { h: "Planning and deception" },
    "British general Frederick Morgan was put in charge of planning in April 1943 and delivered an outline that July. Dwight D. Eisenhower became supreme commander at the end of the year, with Bernard Montgomery leading the land forces. They enlarged the first assault, which meant waiting a month for more landing craft.",
    "Deception was part of the plan from the start. As late as July 1944 the Germans still believed that the main invasion would land somewhere else.",
    { h: "Supplying an army over beaches" },
    "The Allies towed two artificial harbours, called Mulberries, across the Channel. A storm on 19 June wrecked the American one at Omaha Beach. The British one at Arromanches worked for ten months and brought in about 2.5 million men and 4 million tons of supplies.",
    { h: "Slow progress, then a breakout" },
    "After three weeks the Allies had advanced only about 20 miles. Cherbourg fell in the last days of June. Caen, a target for the first day, was not fully taken until mid-July. In late July the Americans broke out in Operation Cobra. A German counter-attack at Mortain on 7 August failed and left the German army half surrounded near Falaise, where about 60,000 men were killed or captured. Paris was freed on 25 August.",
    { h: "The cost" },
    "Just over 200,000 Allied soldiers were killed, wounded or captured in Normandy, about 37,000 of them killed. German losses are put at between 300,000 and 450,000. About 20,000 civilians in Normandy died, most of them in bombardments."
  ],
  sources: ["wwii-overlord", "iwm-falaise", "nam-normandy", "cdm-normandy", "cdm-civilians", "iwm-dday", "iwm-ddaywhy"], check: "checked",
  uncertain: "Sources do not agree on when the battle ended. French government pages give 19 or 23 August, others use the liberation of Paris on 25 August or the end of the month. They also differ by a day or so on Cherbourg and Caen. German losses are estimates.",
  related: ["d-day", "tehran", "bagration", "paris-liberated", "bulge"]
},
{
  id: "d-day", date: "1944-06-06",
  title: "D-Day: the Allies land in Normandy",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Naval", "Air war", "Turning point"],
  summary: "More than 150,000 Allied troops landed on five beaches and by parachute in the largest seaborne invasion ever.",
  why: "Defeating Germany meant liberating Western Europe. Elaborate deception made the Germans expect the main attack at Calais.",
  result: "Germany now had to fight major campaigns in France, Italy and the east at once. Paris was free by late August.",
  sources: ["iwm-dday", "ushmm-dates"], check: "checked", related: ["overlord", "tehran", "paris-liberated", "bagration"]
},
{
  id: "bagration", date: "1944-06-22", end: "1944-08",
  title: "Operation Bagration",
  era: "ww2", place: "Eastern Front", topics: ["Battle", "Turning point"],
  summary: "A huge Soviet offensive destroyed the German Army Group Centre in Belarus and reached the edge of Warsaw by late July.",
  why: "It was timed to follow D-Day, and opened three years to the day after Germany's invasion.",
  result: "It was one of the worst defeats in German military history, although it is less well known in the West than D-Day.",
  sources: ["ushmm-1944", "ushmm-eastern"], check: "checked", related: ["d-day", "warsaw-uprising", "kursk"]
},
{
  id: "july-20-plot", date: "1944-07-20",
  title: "The plot to kill Hitler",
  era: "ww2", place: "Germany", topics: ["Resistance"],
  summary: "Colonel Claus von Stauffenberg planted a bomb at Hitler's headquarters. Hitler survived, and the attempted coup in Berlin collapsed that night.",
  why: "A group of officers and civilians believed that Hitler was leading Germany to ruin. Some were also moved by the regime's crimes.",
  result: "More than 7,000 people were arrested and 4,980 were executed.",
  sources: ["ushmm-july20"], check: "checked", related: ["d-day"]
},
{
  id: "warsaw-uprising", date: "1944-08-01", end: "1944-10-02",
  title: "The Warsaw Uprising",
  era: "ww2", place: "Poland", topics: ["Resistance", "Battle", "Genocide and war crimes"],
  summary: "The Polish Home Army rose against the Germans and fought for 63 days. German forces killed civilians on a massive scale.",
  why: "Poles wanted to free their capital before the Red Army arrived and imposed its own government.",
  result: "The Soviets stopped outside the city and gave little help. About 166,000 people died, and the Germans then demolished much of Warsaw.",
  sources: ["ushmm-uprising44", "ushmm-ww2"], check: "checked", uncertain: "The death toll is from the U.S. Holocaust Memorial Museum. Other estimates run to 200,000. The end date still needs a source.", related: ["ghetto-uprising", "bagration"]
},
{
  id: "paris-liberated", date: "1944-08-25",
  title: "The liberation of Paris",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Resistance"],
  summary: "French and American troops entered Paris after its people had risen against the occupiers.",
  why: "The Allies had broken out of Normandy in late July, and the German front in France was collapsing.",
  result: "Charles de Gaulle took charge of a new French government.",
  sources: ["ushmm-dates"], check: "checked", related: ["overlord", "d-day", "bulge"]
},
{
  id: "leyte", date: "1944-10-20", end: "1944-10-26",
  title: "MacArthur returns and the Battle of Leyte Gulf",
  era: "ww2", place: "Philippines", topics: ["Battle", "Naval"],
  summary: "American forces landed on Leyte in the Philippines. Days later the Japanese navy attacked and was decisively beaten.",
  why: "Taking the Philippines would cut Japan off from its oil in Southeast Asia.",
  result: "Japan's navy was finished as a fighting force. Its first organized kamikaze attacks came in this battle.",
  sources: ["wwii-philippines"], check: "partly", uncertain: "The landing date matches the linked page. The battle's end date and the kamikaze detail still need a source.", related: ["bataan", "iwo-jima"]
},
{
  id: "bulge", date: "1944-12-16", end: "1945-01-25",
  title: "The Battle of the Bulge",
  era: "ww2", place: "Western Europe", topics: ["Battle"],
  summary: "Germany made a surprise attack through the Ardennes. More than 600,000 Americans fought in the battle, and 19,246 died by the Army's count.",
  why: "Hitler gambled that taking Antwerp would split the Allies.",
  result: "The attack failed and used up Germany's last reserves. SS troops murdered more than 80 American prisoners at Malmedy.",
  sources: ["wwii-bulge"], check: "checked", related: ["paris-liberated", "berlin"]
},
{
  id: "auschwitz-liberated", date: "1945-01-27",
  title: "The liberation of Auschwitz",
  era: "ww2", place: "Poland", topics: ["Holocaust"],
  summary: "Soviet troops reached Auschwitz and found about 7,000 prisoners alive. Nine days before, the SS had begun marching nearly 60,000 others west.",
  why: "The Red Army's winter offensive was sweeping through Poland, and the SS was trying to hide the evidence.",
  result: "About 1.1 million people had been murdered there, most of them Jews. The date is now International Holocaust Remembrance Day.",
  sources: ["ushmm-dates"], check: "partly", uncertain: "The dates and the march match the linked page. The number of survivors found and the total killed need a source.", related: ["hungary-deportations", "nuremberg-opens"]
},
{
  id: "yalta", date: "1945-02-04", end: "1945-02-11",
  title: "The Yalta Conference",
  era: "ww2", place: "Soviet Union", topics: ["Diplomacy"],
  summary: "Roosevelt, Churchill and Stalin planned the occupation of Germany, the United Nations and the future of Poland. Stalin agreed to fight Japan in return for territory.",
  why: "Victory in Europe was near, and the Red Army already held most of Eastern Europe.",
  result: "Stalin's promise of free elections in the east was not kept. Yalta became a symbol of Europe's division.",
  sources: ["state-yalta"], check: "checked", related: ["tehran", "potsdam"]
},
{
  id: "iwo-jima", date: "1945-02-19", end: "1945-03-26",
  title: "The Battle of Iwo Jima",
  era: "ww2", place: "Pacific", topics: ["Battle"],
  summary: "U.S. Marines fought for more than five weeks to take a small volcanic island from 20,000 dug-in defenders. The battle killed 6,821 Americans and wounded 19,217.",
  why: "The island lay on the bombers' route to Japan.",
  result: "Only a few hundred Japanese were captured in the battle. The losses shaped fears about invading Japan itself.",
  sources: ["wwii-iwo"], check: "checked", uncertain: "The end date still needs a source. The linked page says only that the fighting lasted more than five weeks.", related: ["leyte", "okinawa"]
},
{
  id: "okinawa", date: "1945-04-01", end: "1945-06-22",
  title: "The Battle of Okinawa",
  era: "ww2", place: "Pacific", topics: ["Battle", "Naval"],
  summary: "The last big battle of the war cost about 12,000 American and 90,000 Japanese military lives. As many as 150,000 Okinawan civilians may have died.",
  why: "Okinawa was to be the base for invading Japan.",
  result: "The scale of death weighed on American leaders as they decided whether to use the atomic bomb.",
  sources: ["wwii-iwo"], check: "checked", uncertain: "Civilian deaths are uncertain, and 150,000 is the high end. The end date still needs a source.", related: ["iwo-jima", "hiroshima"]
},
{
  id: "berlin", date: "1945-04-16", end: "1945-05-02",
  title: "The fall of Berlin and Hitler's death",
  era: "ww2", place: "Germany", topics: ["Battle", "Turning point"],
  summary: "The Red Army surrounded Berlin and fought its way in. Hitler killed himself in his bunker on 30 April, and the city surrendered on 2 May.",
  why: "Stalin wanted to reach Berlin before the Western Allies. American and Soviet troops had met at Torgau on 25 April.",
  result: "Goebbels and Himmler also killed themselves, so the most senior Nazi left to stand trial was Hermann Göring.",
  sources: ["ushmm-eastern", "ushmm-dates", "ushmm-imt"], check: "checked", related: ["bulge", "mussolini-killed", "ve-day", "nuremberg-opens"]
},
{
  id: "mussolini-killed", date: "1945-04-27", end: "1945-04-29",
  title: "The capture and death of Mussolini",
  era: "ww2", place: "Lake Como and Milan", topics: ["Turning point", "Resistance"],
  summary: "Italian partisans caught Mussolini near Dongo on 27 April as he fled in a German convoy. They shot him and Clara Petacci the next day. On 29 April the bodies were hung up in a square in Milan.",
  why: "The Allies had broken through in northern Italy, and the partisans had called a general rising on 25 April. Resistance leaders chose to kill Mussolini rather than let the Allies take him.",
  result: "The Italian Social Republic collapsed. German forces in Italy signed a surrender on 29 April, and it took effect on 2 May.",
  sources: ["history-duce-final", "ushmm-italy", "ilpost-mussolini", "wiki-mussolini-death"], check: "checked",
  uncertain: "Walter Audisio said that he fired the shots, and most accounts accept this. Other names have been put forward since. There was no trial, and why Petacci was killed is not settled.",
  related: ["gran-sasso-raid", "verona-trial", "berlin", "ve-day"]
},
{
  id: "ve-day", date: "1945-05-07", end: "1945-05-08",
  title: "Germany surrenders: VE Day",
  era: "ww2", place: "Europe", topics: ["Turning point", "Diplomacy"],
  summary: "Germany signed an unconditional surrender at Reims on 7 May, to take effect late on 8 May. A second document was signed in Berlin at Stalin's insistence.",
  why: "Germany had been overrun, and its new leader, Admiral Dönitz, had nothing left to bargain with.",
  result: "The war in Europe was over, and the Allies took control of Germany. Russia marks Victory Day on 9 May because it was already past midnight in Moscow.",
  sources: ["ushmm-dates", "surrender-text"], check: "checked", related: ["berlin", "potsdam", "london-charter"]
},
{
  id: "potsdam", date: "1945-07-17", end: "1945-08-02",
  title: "The Potsdam Conference",
  era: "ww2", place: "Germany", topics: ["Diplomacy"],
  summary: "Truman, Stalin and Churchill, who was replaced partway by Clement Attlee, settled how to run defeated Germany. They agreed to disarm it and to put war criminals on trial.",
  why: "The Allies had to turn wartime promises into plans, and trust between them was fading.",
  result: "The Potsdam Declaration warned Japan of \"prompt and utter destruction\". Truman had just learned that the atomic bomb worked.",
  sources: ["state-potsdam", "state-conferences"], check: "checked", related: ["yalta", "hiroshima", "london-charter"]
},
{
  id: "hiroshima", date: "1945-08-06",
  title: "The atomic bombing of Hiroshima",
  era: "ww2", place: "Japan", topics: ["Air war", "Civilian bombing", "Technology", "Turning point"],
  summary: "At 8:15 a.m. a single American bomb destroyed the centre of Hiroshima. Between 90,000 and 166,000 people died within four months.",
  why: "American leaders wanted to force a surrender without an invasion. Historians still debate how far the wish to impress the Soviet Union played a part, and whether Japan would have surrendered anyway.",
  result: "It was the first use of a nuclear weapon in war.",
  sources: ["ahf-bombings", "wwii-vj"], check: "checked", uncertain: "Death tolls are estimates, because records and whole neighbourhoods were destroyed.", related: ["okinawa", "potsdam", "nagasaki"]
},
{
  id: "nagasaki", date: "1945-08-09",
  title: "Nagasaki is bombed and the Soviets attack Manchuria",
  era: "ww2", place: "Japan", topics: ["Air war", "Civilian bombing", "Battle"],
  summary: "A second atomic bomb killed about 40,000 people at once and about 70,000 by early 1946. On the same day Soviet armies invaded Japanese-held Manchuria.",
  why: "Japan had not yet answered the call to surrender. The Soviet Union was honouring its promise to join the war, and claiming its rewards.",
  result: "Japan's leaders were still split. Emperor Hirohito stepped in and chose surrender.",
  sources: ["wwii-nagasaki", "wwii-vj", "ahf-bombings"], check: "checked", uncertain: "Estimates of deaths by the end of 1945 run up to 80,000.", related: ["hiroshima", "japan-surrenders", "yalta"]
},
{
  id: "japan-surrenders", date: "1945-08-15", end: "1945-09-02",
  title: "Japan surrenders and the war ends",
  era: "ww2", place: "Japan", topics: ["Turning point", "Diplomacy"],
  summary: "Hirohito announced the surrender by radio on 15 August. The formal papers were signed aboard USS Missouri in Tokyo Bay on 2 September.",
  why: "The atomic bombs, the Soviet attack and the naval blockade had left no way to continue.",
  result: "The deadliest war in history was over. About 15 million soldiers had died in battle, and about 45 million civilians had died.",
  sources: ["wwii-vj", "na-surrender", "wwii-deaths"], check: "checked", uncertain: "Worldwide totals vary widely. The figures here come from the National WWII Museum, which warns that deaths in China may be badly undercounted.", related: ["nagasaki", "tokyo-trial"]
}
]);
