/* SECOND WORLD WAR, September 1939 to September 1945. How to add an event: see README.md. */
WWH.events([
{
  id: "battle-of-the-atlantic", date: "1939-09-03", end: "1945-05-08",
  title: "The Battle of the Atlantic",
  era: "ww2", place: "Atlantic Ocean", topics: ["Battle", "Naval", "Intelligence", "Turning point"],
  who: "German submarines under Karl Dönitz, against the navies, airmen and merchant seamen of the Allies.",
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
  sources: ["iwm-atlantic", "iwm-turing", "wiki-atlantic", { title: "The Second World War: A Complete History, revised edition (1991), chapters 31 and 48, pages 431 and 689", publisher: "Martin Gilbert" }], check: "checked", uncertain: "The totals for ships and lives come from Wikipedia and differ from one history to another, because some count the whole war at sea. Martin Gilbert gives lower figures: 754 of 863 submarines lost, 27,491 of their men killed, and 2,800 Allied merchant ships sunk.",
  related: ["denmark-strait", "bismarck-sunk", "drumbeat", "pq-17", "liberty-ships", "u-559", "convoy-battles-1943", "convoys-1917", "ultra", "lend-lease", "d-day"]
},
{
  id: "rationing-britain", date: "1940-01-08", end: "1954-07-04",
  title: "Food rationing begins in Britain",
  era: "ww2", place: "Britain", topics: ["Economy", "Home front and society"],
  who: "Everyone in Britain, rich and poor.",
  summary: "Bacon, butter and sugar went on ration on 8 January 1940. Meat, tea, cheese, eggs and milk followed, and clothes in June 1941. Everyone had a ration book and had to register with a shop.",
  why: "Much of Britain's food came by sea, and ships were needed for war supplies. In the first war rationing had come late, after long queues and anger over prices.",
  result: "Rich and poor got the same basic ration, and many poorer families ate better than before. People dug up lawns to grow vegetables. Bread was never rationed during the war itself, only after it. Meat was the last food to come off ration, on 4 July 1954.",
  sources: ["wiki-rationing-uk"], check: "partly", related: ["blockade", "battle-of-the-atlantic", "war-bonds"]
},
{
  id: "ultra", date: "1940-01-14",
  title: "Bletchley Park breaks Enigma",
  era: "ww2", place: "Bletchley, England", topics: ["Intelligence", "Technology", "Turning point"],
  who: "British codebreakers at Bletchley Park, building on the work of Polish mathematicians, against the German forces.",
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
  sources: ["gchq-pyry", "febreaks", "iwm-turing", "nsa-purple", "wiki-colossus", { title: "The Second World War: A Complete History, revised edition (1991), chapter 3, page 39", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "It is often said that Ultra shortened the war by two years or more. No one can prove such a figure.",
  related: ["room-40", "battle-of-the-atlantic", "midway", "fortitude", "pearl-harbor"]
},
{
  id: "blitz", date: "1940-09-07", end: "1941-05-11",
  title: "The Blitz",
  era: "ww2", place: "Britain", topics: ["Civilian bombing", "Air war", "Home front and society"],
  who: "The German air force, against the people of London, Coventry, Liverpool, Plymouth, Belfast, Hull and other cities.",
  summary: "After failing to beat the Royal Air Force by day, the German air force bombed British cities by night. London was hit first, on 7 September 1940. Coventry, Liverpool, Plymouth, Belfast, Hull and others followed.",
  why: "Hitler hoped to wreck British industry and ports and to break the will to fight on without the risk of an invasion.",
  result: "More than 43,000 civilians were killed. The worst night was the last big raid on London, 10 to 11 May 1941, when 1,436 died. War production went on, and morale did not collapse. The bombers were then moved east for the attack on the Soviet Union.",
  sources: ["iwm-blitz", "iwm-allied-bombing", { title: "The Second World War: A Complete History, revised edition (1991), chapters 11 and 14, pages 142 and 181", publisher: "Martin Gilbert" }], check: "checked", related: ["battle-of-britain", "sea-lion", "air-raids-ww1", "bombing-of-germany", "barbarossa", "hess-flight"]
},
{
  id: "lend-lease", date: "1941-03-11",
  title: "The Lend-Lease Act",
  era: "ww2", place: "Washington, D.C.", topics: ["Economy", "Diplomacy", "Turning point"],
  who: "President Roosevelt and the United States, and more than 30 countries that received aid. Britain, China and the Soviet Union came first.",
  summary: "The United States agreed to supply weapons, food and raw materials to any country whose defence mattered to its own, without asking for payment at once. Britain came first, then China and the Soviet Union. In the end more than 30 countries had agreements, worth about $50 billion.",
  why: "Churchill had told Roosevelt in December 1940 that Britain could soon no longer pay. American law and memories of unpaid debts from the first war ruled out loans. Roosevelt compared it to lending a neighbour a garden hose when his house is on fire.",
  result: "The United States was now openly on Britain's side, nine months before Pearl Harbor. American trucks, boots, tinned meat and aircraft helped the Red Army to move and eat. Most of the debt was later written off or settled for a small part of its value.",
  gallery: [{ src: "lend-lease-food-1941.jpg", alt: "Three men eat at a table with a white cloth in the open, in front of a building gutted by bombs", caption: "A lunch of American eggs and bacon, served beside a bombed building in London in 1941.", credit: "Ministry of Information, Imperial War Museums D 4318", url: "https://commons.wikimedia.org/wiki/File:Aid_From_America-_Lend-lease_Food,_London,_England,_1941_D4318.jpg" }],
  sources: ["state-lend-lease", "na-lend-lease"], check: "checked", uncertain: "How far Lend-Lease decided the war on the Eastern Front is still argued over. Soviet histories played it down for decades.",
  related: ["atlantic-charter", "battle-of-the-atlantic", "liberty-ships", "pq-17", "barbarossa", "marshall-plan"]
},
{
  id: "war-bonds", date: "1941-05", end: "1946-01",
  title: "War bonds and rationing in the United States",
  era: "ww2", place: "United States", topics: ["Economy", "Home front and society"],
  who: "The US Treasury, some 5,600 local ration boards, and the American public.",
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
  who: "Richard Sorge, a German journalist who spied for the Soviet Union, his helper Hotsumi Ozaki, and the Japanese police.",
  summary: "Richard Sorge was a German journalist, a Nazi Party member and a friend of the German ambassador. He was also an officer of Soviet military intelligence. With Hotsumi Ozaki, an adviser close to the Japanese prime minister, he had sent Moscow secrets for eight years.",
  why: "Japanese police had been tracking the ring's radio for a long time. One arrest led to the next.",
  result: "Sorge had warned Stalin of the German attack in June 1941 and was not believed. In September he reported that Japan would strike south and not attack the Soviet Union, and by then he was. Both men were hanged on 7 November 1944. Moscow did not admit that he was its agent until the 1960s.",
  sources: ["nippon-sorge", { title: "The Second World War: A Complete History, revised edition (1991), chapter 18, pages 245 to 246", publisher: "Martin Gilbert" }], check: "checked", uncertain: "It is often said that his report let Stalin move Siberian divisions to save Moscow. Stalin had other sources too, and some of the troops were moved earlier.",
  related: ["barbarossa", "moscow-1941", "pearl-harbor"]
},
{
  id: "women-ww2", date: "1941-12", end: "1945-09-02",
  title: "Women are called to war work",
  era: "ww2", place: "Britain and the United States", topics: ["Home front and society", "Economy"],
  who: "Women in Britain and the United States. Labour minister Ernest Bevin organized the British effort.",
  summary: "In December 1941 Britain began to conscript women, at first single women aged 20 to 30. They could choose between industry and the women's services. In the United States the government used posters instead of the law. The number of women at work there rose from about 12 million in 1940 to 18.6 million in 1945.",
  why: "The armed forces had taken the men, and factories needed workers. Labour minister Ernest Bevin organized the effort in Britain.",
  result: "Women built aircraft and ships, ran anti-aircraft posts and worked at Bletchley Park. In 1944 married women outnumbered single women in the American workforce for the first time. They were usually paid less than men. When the war ended many were dismissed, one in four women factory workers in the United States by September 1945.",
  sources: ["iwm-women-ww2", "gov-women-ww2", "ebsco-women-us"], check: "checked", related: ["women-ww1", "war-bonds", "ultra", "propaganda-ww2"]
},
{
  id: "japanese-american-internment", date: "1942-02-19", end: "1946-03",
  title: "The internment of Japanese Americans",
  era: "ww2", place: "Western United States", topics: ["Home front and society"],
  who: "About 122,000 people of Japanese descent, President Roosevelt, who signed the order, and General John L. DeWitt, who used it. Fred Korematsu refused to go.",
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
  who: "American bomber crews led by James Doolittle, against Japan.",
  summary: "Sixteen army bombers led by James Doolittle took off from the carrier Hornet, about 650 miles from Japan. They bombed Tokyo and other cities. They were too big to land on the ship again and flew on towards China.",
  why: "Roosevelt wanted to strike back for Pearl Harbor and lift spirits at home.",
  result: "The damage was small and all the aircraft were lost, but most of the crews survived. Three captured airmen were executed. The Japanese army killed very many Chinese in the areas that had sheltered the crews. The raid also ended the doubts in Tokyo about attacking Midway.",
  sources: ["nhhc-doolittle", { title: "The Second World War: A Complete History, revised edition (1991), chapter 23, pages 317 to 318", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Chinese deaths in the reprisals are often put at as many as 250,000. The source used here gives no figure, and the real number is not known. Accounts give the distance differently. Martin Gilbert says that the bombers flew 823 miles.",
  related: ["pearl-harbor", "coral-sea", "midway"]
},
{
  id: "coral-sea", date: "1942-05-04", end: "1942-05-08",
  title: "The Battle of the Coral Sea",
  era: "ww2", place: "South Pacific", topics: ["Battle", "Naval", "Air war", "Intelligence"],
  who: "American and Australian ships under Frank Jack Fletcher, against a Japanese invasion force.",
  summary: "American and Australian ships under Frank Jack Fletcher met a Japanese force on its way to take Port Moresby in New Guinea. It was the first sea battle in which the ships never saw each other. Carrier aircraft did all the fighting.",
  why: "Port Moresby would have given Japan an air base within reach of Australia. American codebreakers had learned of the plan.",
  result: "The Americans lost the carrier Lexington, a destroyer and a tanker, and Japan the light carrier Shoho. Japan came out ahead in ships sunk, but it called off the landing. One of its big carriers was damaged and another had lost its aircrews, so both missed Midway a month later.",
  gallery: [{ src: "lexington-1942.jpg", alt: "Smoke pours from an aircraft carrier on the horizon, seen from another warship", caption: "The carrier Lexington explodes and burns on 8 May 1942.", credit: "US Navy, 80-G-7413", url: "https://commons.wikimedia.org/wiki/File:A_heavy_explosion_on_board_USS_Lexington_(CV-2)_blows_an_aircraft_over_her_side,_8_May_1942_(80-G-7413).jpg" }],
  sources: ["nhhc-coral-sea", "nhhc-coral-photos", { title: "The Second World War: A Complete History, revised edition (1991), chapter 24, page 322", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Martin Gilbert dates the first contact to 2 May, two days before the start used here.", related: ["new-guinea-1942", "doolittle-raid", "midway", "guadalcanal", "ultra"]
},
{
  id: "bombing-of-germany", date: "1942-02-14", end: "1945-04",
  title: "The bombing of Germany",
  era: "ww2", place: "Germany", topics: ["Civilian bombing", "Air war"],
  who: "RAF Bomber Command under Arthur Harris and the US Eighth Air Force, against Germany and its cities.",
  summary: "In 1942 the British government approved the bombing of whole cities, and Arthur Harris took over Bomber Command. On the night of 30 May 1942 he sent 1,047 aircraft to Cologne. The RAF flew by night, and from 1943 the US Eighth Air Force attacked factories by day.",
  why: "For years it was the only way for the Western Allies to hit Germany directly. Early raids on precise targets had missed badly. Harris believed that destroying cities would destroy the war industry and the will to go on.",
  result: "Bombing tied down guns, fighters and soldiers that Germany needed at the front, and in 1944 attacks on oil and railways crippled the army. It did not break morale. Several hundred thousand civilians died, foreign forced workers among them. More than 55,000 men of Bomber Command were killed.",
  gallery: [{ src: "cologne-1945.jpg", alt: "An aerial view of a ruined city with a cathedral still standing and a broken bridge in the river", caption: "Cologne on 24 April 1945. The cathedral was hit many times but stood.", credit: "US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:Koeln_1945.jpg" }],
  sources: ["iwm-bomber-command", "iwm-allied-bombing", "wiki-cologne-bombing", "wiki-strategic-bombing", { title: "The Second World War: A Complete History, revised edition (1991), chapter 24, page 328", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Estimates of German civilian deaths run from about 353,000 to 635,000. Whether area bombing was justified, or was itself a crime, has been debated since the war.",
  related: ["blitz", "hamburg-1943", "dresden", "overlord"]
},
{
  id: "propaganda-ww2", date: "1942-06-13", end: "1945-09-15",
  title: "The war of words: the US Office of War Information",
  era: "ww2", place: "United States", topics: ["Home front and society", "Intelligence"],
  who: "Elmer Davis and the US Office of War Information. The painter Norman Rockwell gave it its best-known pictures.",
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
  who: "General Leslie Groves, J. Robert Oppenheimer and their scientists, with British and Canadian help.",
  summary: "The US Army ran a secret programme to build an atomic bomb, with British and Canadian help. General Leslie Groves directed it, and J. Robert Oppenheimer led the laboratory at Los Alamos. The first bomb was tested in the New Mexico desert at 5:30 in the morning on 16 July 1945.",
  why: "Scientists who had fled Europe warned that Germany might build such a weapon first. In fact the German programme never came close.",
  result: "The blast equalled about 21,000 tons of TNT. Truman heard the news at Potsdam. Three weeks later a bomb of another type destroyed Hiroshima, and the design tested at Trinity was used on Nagasaki.",
  sources: ["osti-trinity", { title: "The Second World War: A Complete History, revised edition (1991), chapter 26, page 363", publisher: "Martin Gilbert" }], check: "checked", related: ["atomic-spies", "potsdam", "hiroshima", "nagasaki"]
},
{
  id: "mincemeat", date: "1943-04-30",
  title: "Operation Mincemeat: the dead man with false papers",
  era: "ww2", place: "Huelva, Spain", topics: ["Intelligence"],
  who: "British planners, and Glyndwr Michael, the dead man they dressed as Major Martin. The letters were meant for Hitler.",
  summary: "A British submarine put a body into the sea off Spain, dressed as a Royal Marines officer, Major Martin. Letters in his briefcase hinted that the Allies would land in Greece and Sardinia. A fisherman found him, and Spanish officials let German agents copy the letters.",
  why: "Sicily was the obvious target for 1943. The planners wanted Hitler to look somewhere else.",
  result: "It worked. Germany sent troops to Greece and strengthened Sardinia, and the Allies landed in Sicily on 9 to 10 July. The dead man was Glyndwr Michael, a homeless Welshman who had died after swallowing rat poison. His name became public only in the 1990s.",
  sources: ["wwii-mincemeat", "iwm-mincemeat", { title: "The Second World War: A Complete History, revised edition (1991), chapter 31, pages 423 to 424", publisher: "Martin Gilbert" }], check: "checked", related: ["italy-surrenders", "fortitude"]
},
{
  id: "hamburg-1943", date: "1943-07-24", end: "1943-08-03",
  title: "The firestorm at Hamburg",
  era: "ww2", place: "Hamburg, Germany", topics: ["Civilian bombing", "Air war"],
  who: "British and American bomber crews, and the people of Hamburg.",
  summary: "British and American bombers attacked Hamburg for ten days in Operation Gomorrah. On the night of 27 July the fires joined into one storm, with winds that pulled people off their feet. About 37,000 died.",
  why: "Hamburg was a great port that built submarines. The RAF used strips of foil for the first time, which blinded German radar.",
  result: "Around 900,000 people fled the city. The raid shook the German leaders more than any before it. Production in the city was partly running again within months.",
  sources: ["iwm-bomber-command", "wiki-hamburg-bombing", { title: "The Second World War: A Complete History, revised edition (1991), chapter 32, pages 446 to 448", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Estimates of the dead run from about 35,000 to more than 42,000. The highest is Martin Gilbert's, for the night of 27 to 28 July alone.",
  related: ["bombing-of-germany", "dresden", "battle-of-the-atlantic"]
},
{
  id: "fortitude", date: "1944-01", end: "1944-07",
  title: "Operation Fortitude: the army that did not exist",
  era: "ww2", place: "England", topics: ["Intelligence", "Turning point"],
  who: "Allied deception planners, the double agent Joan Pujol, known as Garbo, and George Patton as commander of an army that did not exist.",
  summary: "To hide the plan to land in Normandy, the Allies invented an army group in south-east England, aimed at Calais. George Patton was named as its commander. It had inflatable tanks, dummy landing craft and a great deal of false radio traffic.",
  why: "The Germans had more divisions in the west than the Allies could land in the first days. If they gathered quickly, the invasion could fail.",
  result: "Joan Pujol, a Spanish double agent known as Garbo, sent Germany reports from 27 helpers who did not exist. On 9 June, three days after D-Day, he told the Germans that Normandy was only a trick. German divisions waited near Calais for weeks for a second landing that never came. Both sides decorated him.",
  gallery: [{ src: "dummy-tank.jpg", alt: "An inflatable copy of a Sherman tank stands on grass in front of trees", caption: "An inflatable Sherman tank, one of the dummies used to mislead German observers.", credit: "War Office, Imperial War Museums H 42531", url: "https://commons.wikimedia.org/wiki/File:Dummy_Vehicles_and_Equipment_USED_For_Deception_during_the_Second_World_War_H42531.jpg" }],
  sources: ["iwm-fortitude", "wiki-double-cross", "wiki-pujol", { title: "The Second World War: A Complete History, revised edition (1991), chapter 38, pages 537 and 542", publisher: "Martin Gilbert" }], check: "checked", related: ["ultra", "overlord", "d-day", "mincemeat"]
},
{
  id: "dresden", date: "1945-02-13", end: "1945-02-15",
  title: "The bombing of Dresden",
  era: "ww2", place: "Dresden, Germany", topics: ["Civilian bombing", "Air war"],
  who: "British and American bomber crews, and the people and refugees in Dresden.",
  summary: "Almost 800 British bombers attacked Dresden in two waves on the night of 13 February, and American bombers followed on the next two days. The old city burned in a firestorm. It was full of refugees from the east.",
  why: "Dresden was a railway centre behind the Eastern Front, and the Allies had promised the Soviets to disrupt German movements. The aiming point was the crowded city centre.",
  result: "Up to 25,000 people were killed, by the count of a commission of historians in 2010. The war was nearly over, and the raid was questioned at once, even by Churchill. Goebbels claimed ten times as many dead, and that false figure still circulates on the far right.",
  sources: ["dresden-commission", "whe-dresden", "iwm-allied-bombing", { title: "The Second World War: A Complete History, revised edition (1991), chapter 45, pages 640 to 641", publisher: "Martin Gilbert" }], check: "checked", uncertain: "The commission of historians appointed by the city counted up to 25,000 dead. Some writers still give 30,000 or more. Martin Gilbert, writing before the commission, gave 39,773 identified dead and at least 20,000 more.",
  related: ["bombing-of-germany", "hamburg-1943", "yalta"]
},
{
  id: "atomic-spies", date: "1945-06", end: "1953-06-19",
  title: "The atomic spies",
  era: "ww2", place: "New Mexico, New York and Moscow", topics: ["Intelligence", "Technology"],
  who: "Klaus Fuchs, David Greenglass, Theodore Hall, the courier Harry Gold, and Julius Rosenberg, who passed secrets to the Soviet Union.",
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
  sources: ["osti-espionage", "fbi-atom-spy", "ahf-gold", "wiki-fuchs", { title: "The Second World War: A Complete History, revised edition (1991), chapters 34 and 49, pages 479 and 702", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Whether Ethel Rosenberg took an active part is still disputed. Greenglass later said that he had given false evidence against her in court. How much time the spies saved the Soviet Union is also uncertain, with estimates of one to two years.",
  related: ["manhattan-project", "nagasaki", "potsdam"]
},
{
  id: "invasion-of-poland", date: "1939-09-01", end: "1939-10-06",
  title: "Germany invades Poland",
  era: "ww2", place: "Poland", topics: ["Battle", "Turning point"],
  who: "Germany, with Walther von Brauchitsch, Fedor von Bock and Gerd von Rundstedt in command, and then the Soviet Union, against Poland. Britain and France declared war on Germany.",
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
  who: "Stalin's Red Army, against Poland, which was already fighting Germany.",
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
  who: "The Soviet Union, against Finland.",
  summary: "The Soviet Union attacked Finland, whose small army inflicted heavy losses before being forced to give up territory.",
  why: "Stalin wanted a buffer to protect Leningrad.",
  result: "The Red Army looked weak, which encouraged Hitler to attack it. Finland later fought alongside Germany.",
  sources: ["ushmm-pact", "ushmm-ww2", { title: "The Second World War: A Complete History, revised edition (1991), chapters 3 and 4, pages 31, 40 and 49", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "The dates match the linked pages and Martin Gilbert. He gives more than 27,000 Finnish soldiers killed, and 58,000 Soviet dead by Molotov's own count.", related: ["barbarossa"]
},
{
  id: "katyn", date: "1940",
  title: "The Katyn massacre",
  era: "ww2", place: "Soviet Union", topics: ["Genocide and war crimes"],
  who: "The Soviet secret police, the NKVD, headed by Lavrentiy Beria, killed thousands of Polish officers and other prisoners. Beria proposed it, and Stalin approved.",
  summary: "The Soviet secret police, the NKVD, murdered thousands of Polish officers and other prisoners and buried them in mass graves. German troops found the graves in the Katyn Forest in 1943.",
  why: "Stalin wanted to remove the people most likely to lead a free Poland.",
  result: "Moscow blamed Germany for decades. Soviet prosecutors even raised Katyn at Nuremberg, but the judgment did not mention it. The Soviet Union admitted responsibility in 1990.",
  sources: ["cia-katyn", "na-katyn", "msu-katyn", "msu-katyn-order", "imt-warcrimes", { title: "The Second World War: A Complete History, revised edition (1991), chapter 4, page 53", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "The order that Stalin approved on 5 March 1940 covered 21,857 people, killed at several sites. Some researchers think the total was higher. Martin Gilbert, writing before the order was published, counted 15,000 officers: 5,000 taken to Katyn and 10,000 whose bodies had not been found.",
  related: ["soviet-invasion-poland", "nuremberg-opens", "beria-nkvd"]
},
{
  id: "denmark-norway", date: "1940-04-09", end: "1940-06",
  title: "Germany invades Denmark and Norway",
  era: "ww2", place: "Scandinavia", topics: ["Battle", "Naval"],
  who: "Germany, against Denmark and Norway, with British and French help for Norway. King Haakon VII refused German demands.",
  summary: "Denmark fell within hours. Norway held out for two months with British and French help.",
  why: "Germany wanted naval bases and safe passage for Swedish iron ore.",
  result: "The failed Allied campaign brought down British prime minister Neville Chamberlain. Winston Churchill replaced him on 10 May.",
  more: ["King Haakon VII refused German demands and left for exile in Britain on 7 June. The historian Martin Gilbert writes that on 3 June, as he prepared to go, the British War Cabinet was told that he still \"believed that the Allies would win in the end\"."],
  sources: ["ushmm-dates", "ushmm-ww2", "gilbert-p85", { title: "Haakon VII", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Haakon_VII" }, { title: "The Second World War: A Complete History, revised edition (1991), chapters 4 and 7, pages 47, 54 and 88", publisher: "Martin Gilbert" }], check: "partly", uncertain: "The dates match the linked pages. Martin Gilbert confirms the German aims, which Hitler set out in a directive on 1 March 1940. The link between the Norwegian campaign and Chamberlain's fall still needs a source.", related: ["fall-of-france"]
},
{
  id: "fall-of-france", date: "1940-05-10", end: "1940-06-22",
  title: "The fall of France",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Turning point"],
  who: "Germany, against France, Britain, Belgium, the Netherlands and Luxembourg.",
  summary: "Germany overran the Netherlands, Belgium, Luxembourg and France in six weeks. German troops entered Paris on 14 June.",
  why: "German tanks came through the Ardennes and crossed the Meuse at Sedan, behind the strongest Allied armies.",
  result: "France signed an armistice in the same railway carriage used in 1918. Germany occupied the north, and a collaborating government was set up at Vichy. Italy joined the war.",
  more: ["On 3 June the German air force bombed Paris. The historian Martin Gilbert writes that 254 people were killed, 195 of them civilians. Many were schoolchildren whose shelter, a truck, took a direct hit."],
  sources: ["iwm-france", "ushmm-ww2", "gilbert-p85", { title: "The Second World War: A Complete History, revised edition (1991), chapters 5 and 7, pages 61, 64 and 101", publisher: "Martin Gilbert" }], check: "checked", related: ["armistice", "dunkirk", "battle-of-britain"]
},
{
  id: "dunkirk", date: "1940-05-26", end: "1940-06-04",
  title: "The Dunkirk evacuation",
  era: "ww2", place: "Western Europe", topics: ["Naval", "Battle"],
  who: "More than 338,000 British and French soldiers, surrounded by the German army.",
  summary: "More than 338,000 British and French soldiers were rescued from the port and beaches of Dunkirk. Planners had hoped to save about 30,000.",
  why: "The German advance to the Channel had cut the Allied armies in two.",
  result: "Britain kept the core of its army and stayed in the war, but lost most of its tanks and heavy guns. About 90,000 men were left behind.",
  sources: ["iwm-dunkirk", { title: "The Second World War: A Complete History, revised edition (1991), chapter 6, page 83", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Martin Gilbert gives the total as 338,226 men, and counts the last of them at midnight on 2 June. The source used here ends the evacuation on 4 June.", related: ["fall-of-france", "battle-of-britain", "wormhout-massacre"]
},
{
  id: "battle-of-britain", date: "1940-07-10", end: "1940-10-31",
  title: "The Battle of Britain",
  era: "ww2", place: "Britain", topics: ["Battle", "Air war", "Turning point"],
  who: "Nearly 3,000 airmen of the RAF, many of them Poles, Czechs and others from abroad, against the German air force.",
  summary: "The German air force tried to destroy the Royal Air Force and failed. Nearly 3,000 airmen flew for the RAF, including many Poles, Czechs and others from abroad.",
  why: "Germany needed control of the air before it could invade.",
  result: "Hitler postponed the invasion. In September the Germans switched to bombing London, which began the Blitz. 544 airmen of Fighter Command died in the battle, and 795 more before the war ended.",
  more: ["Britain had little to spare when France was falling. The historian Martin Gilbert records that 453 aircraft were built between 19 May and 1 June 1940 and 436 were lost. Only 39 of the new ones were Spitfires, while 75 Spitfires were lost. On 2 June Hugh Dowding, the head of Fighter Command, told the War Cabinet that if Germany attacked he \"could not guarantee air superiority for more than forty-eight hours\"."],
  sources: ["iwm-britain", "ushmm-dates", "gilbert-p85", "bob-monument", "bob-collier-12", "bob-abbey"], check: "checked", related: ["dunkirk", "sea-lion", "eagle-day", "hardest-day", "battle-of-britain-day", "blitz", "barbarossa"]
},
{
  id: "sea-lion", date: "1940-07-16", end: "1940-10-12",
  title: "Operation Sea Lion, the plan to invade Britain",
  era: "ww2", place: "The English Channel", topics: ["Naval", "Battle"],
  who: "Hitler, Erich Raeder of the German navy, and the German army, against Britain.",
  summary: "Hitler ordered his forces to prepare a landing in southern England. About 2,400 barges were gathered for the crossing, but the invasion was postponed on 17 September and called off until spring on 12 October. It never took place.",
  why: "France had fallen, and Britain refused to make peace. Hitler hoped that the threat of invasion, or the invasion itself, would force it out of the war.",
  result: "The German air force could not defeat the RAF, and the German navy was far too weak to face the Royal Navy. Hitler turned to planning the attack on the Soviet Union.",
  more: ["The German navy never liked the plan. Its commander, Erich Raeder, told Hitler on 11 July that invasion should be a last resort. The army wanted to land on a wide front, and the navy said that it could protect only a narrow one."],
  sources: ["hansard-sealion", "assmann-sealion", "directive-16", "rusi-naval", "wiki-sealion", { title: "The Second World War: A Complete History, revised edition (1991), chapters 8 and 10, pages 110 and 130", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "It is disputed how serious Hitler was, and whether the RAF or the Royal Navy did more to prevent the landing. The number of barges rests on Wikipedia.",
  related: ["fall-of-france", "dunkirk", "battle-of-britain", "barbarossa"]
},
{
  id: "tripartite-pact", date: "1940-09-27",
  title: "Germany, Italy and Japan sign the Tripartite Pact",
  era: "ww2", place: "Berlin", topics: ["Diplomacy", "Treaty"],
  who: "Germany, Italy and Japan, with a warning to the United States.",
  summary: "The three Axis powers promised to help each other if attacked by a country not yet in the war.",
  why: "It was a warning to the United States to stay out.",
  result: "It linked the wars in Europe and Asia, and hardened American attitudes to Japan.",
  sources: ["state-pearl", "ushmm-ww2", { title: "The Second World War: A Complete History, revised edition (1991), chapter 10, page 129", publisher: "Martin Gilbert" }], check: "checked", related: ["pearl-harbor", "germany-declares-war-us"]
},
{
  id: "warsaw-ghetto", date: "1940-11",
  title: "The Warsaw ghetto is sealed",
  era: "ww2", place: "Poland", topics: ["Holocaust", "Genocide and war crimes"],
  who: "German authorities, and more than 400,000 Jews.",
  summary: "German authorities walled more than 400,000 Jews into about 1.3 square miles of Warsaw, with an average of more than seven people to a room.",
  why: "Nazi leaders wanted Jews isolated and stripped of their property while deciding what to do with them.",
  result: "Hunger and disease killed 83,000 people there by mid-1942, before the mass deportations began.",
  sources: ["ushmm-warsaw", { title: "The Second World War: A Complete History, revised edition (1991), chapter 10, page 130", publisher: "Martin Gilbert" }], check: "checked", related: ["treblinka-deportations", "ghetto-uprising"]
},
{
  id: "balkans-1941", date: "1941-04-06",
  title: "Germany invades Yugoslavia and Greece",
  era: "ww2", place: "Balkans", topics: ["Battle"],
  who: "Germany, Italy, Hungary and Bulgaria, against Yugoslavia and Greece.",
  summary: "German, Italian, Hungarian and Bulgarian forces overran both countries within weeks.",
  why: "Hitler wanted to rescue Italy's failed attack on Greece and secure his southern flank before attacking the Soviet Union.",
  result: "Harsh occupation, famine in Greece and a bitter partisan war in Yugoslavia followed.",
  sources: ["ushmm-dates", "ushmm-ww2", { title: "The Second World War: A Complete History, revised edition (1991), chapters 11 and 13, pages 149, 166 and 169 to 170", publisher: "Martin Gilbert" }], check: "partly", uncertain: "The date and countries match the linked pages. Martin Gilbert confirms that Hitler was coming to Mussolini's help. The occupation still needs a closer check.", related: ["barbarossa"]
},
{
  era: "ww2",
  check: "checked",
  id: "denmark-strait",
  date: "1941-05-24",
  title: "HMS Hood is lost in the Denmark Strait",
  place: "Denmark Strait, between Greenland and Iceland",
  topics: ["Battle","Naval"],
  who: "The battleship Bismarck and the cruiser Prinz Eugen under Günther Lütjens, against HMS Hood and HMS Prince of Wales under Lancelot Holland. The cruisers of Frederic Wake-Walker had found the Germans.",
  summary: "At dawn two British and two German ships met west of Iceland. After about eight minutes a shell from the Bismarck blew up the magazines of the Hood, and she sank in some three minutes. Prince of Wales was hit seven times and turned away.",
  why: "The Germans were breaking out to attack convoys. The Denmark Strait was one of the few ways into the Atlantic, and the British were waiting there.",
  result: "Of 1,418 men in the Hood three were saved. But Prince of Wales had hit the Bismarck three times. The raider lost fuel, left a trail of oil and turned for France, and the whole of the British fleet went after her.",
  ships: {"de-bismarck":["a shell from the [Bismarck] blew up"],"gb-hood":["1,418 men in the [Hood] three"],"gb-prince-of-wales-1939":["13 men of [Prince of Wales] died"]},
  more: [
    {"map":"bismarck-1941"},
    {"h":"The eight minutes"},
    {"table":[["Time on 24 May","What happened"],["5:35","Prince of Wales sights the Germans at about 17 miles."],["5:52","Hood opens fire at about 26,500 yards."],["5:53 to 5:55","The Germans reply, and both aim at Hood."],["About 6:00","A salvo hits Hood as she turns. Her after magazines explode."],["6:04 to 6:13","Prince of Wales breaks off behind smoke."]]},
    {"h":"Why she blew up"},
    "The Hood was designed in the First World War, before the navy had learned all the lessons of Jutland. Her deck armor was thin. A second board of inquiry, which heard far more witnesses than the first, agreed that a 15-inch shell had set off the magazines near the stern. Her wreck was found in July 2001.",
    {"h":"The men"},
    "Ted Briggs, Bob Tilburn and William Dundas were picked up by the destroyer Electra after two or three hours. Lancelot Holland and Captain Ralph Kerr went down with the ship. 13 men of Prince of Wales died, and nine were wounded. No one on the German ships was killed."
  ],
  gallery: [{"src":"bismarck-hood-last-photo-1941.jpg","alt":"A large warship in the distance, seen past the raised guns of another ship.","caption":"The last photograph of HMS Hood, taken from HMS Prince of Wales on 24 May 1941 as they went into action.","credit":"Photographer unknown, Imperial War Museums HU 50190","url":"https://commons.wikimedia.org/wiki/File:HOOD023.jpg"},{"src":"bismarck-firing-1941.jpg","alt":"A battleship on a grey sea with two large clouds of gun smoke above her.","caption":"The Bismarck firing at HMS Prince of Wales in the Denmark Strait, 24 May 1941, seen from Prinz Eugen.","credit":"Lagemann, German Federal Archives","url":"https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_146-1984-055-13,_Schlachtschiff_Bismarck,_Seegefecht.jpg","license":"CC BY-SA 3.0 DE"}],
  sources: ["bis-strait","bis-rn-hood","bis-iwm","en-ship-hms-hood","bis-kb-rhein",{"title":"The Second World War: A Complete History, revised edition (1991), chapters 14 and 17, pages 185, 186 and 227","publisher":"Martin Gilbert"}],
  uncertain: "Most sources give 1,415 dead. Others have 1,419 aboard or 1,428 dead, and Martin Gilbert a crew of 1,500. What path the fatal shell took cannot be known. Accounts give two hours or three for the time the survivors spent in the water.",
  related: ["bismarck-sunk","battle-of-the-atlantic","jutland"]
},
{
  era: "ww2",
  check: "checked",
  id: "bismarck-sunk",
  date: "1941-05-24",
  end: "1941-05-27",
  title: "The hunt for the Bismarck and her sinking",
  place: "North Atlantic, west of Brest",
  topics: ["Battle","Naval","Air war","Intelligence"],
  who: "The Bismarck under Günther Lütjens and Captain Ernst Lindemann, against the Home Fleet of John Tovey, the Force H of James Somerville with the carrier Ark Royal, and the destroyers of Philip Vian.",
  summary: "For three days the British hunted the ship that had sunk HMS Hood. They lost her, found her again from the air, and crippled her with a torpedo from a Swordfish biplane. On 27 May HMS Rodney and HMS King George V shot her to pieces, and she sank at about 10:40 in the morning.",
  why: "A battleship loose on the convoy routes could have cut Britain's supplies. After the Hood it was also a matter of pride, and of showing neutral America that Britain could still win.",
  result: "About 2,100 Germans died and some 115 were saved. The raid had not sunk one merchant ship. Hitler sent no more battleships into the Atlantic, and the sea war was left to the submarines.",
  ships: {"gb-king-george-v-1939-ship":["Rodney and HMS [King George V] shot"],"de-bismarck":["men died with the [Bismarck] is"],"gb-sheffield":["killed three men of the [Sheffield]."]},
  more: [
    {"map":"bismarck-1941"},
    {"h":"Three days"},
    {"table":[["When","What happened"],["24 May, evening","Prinz Eugen slips away to the south. Swordfish from HMS Victorious hit the German ship once, with little effect."],["25 May, about 3:00","The shadowing cruisers lose her. Later that morning Lütjens sends a long radio message."],["26 May, 10:10","A Catalina with the American Leonard B. Smith at the controls finds her, about 700 miles from Brest."],["26 May, 15:50","Swordfish from Ark Royal attack HMS Sheffield by mistake."],["26 May, from 20:47","The second attack. One torpedo jams the rudders."],["Night","Destroyers, among them the Polish Piorun, keep her crew awake."],["27 May, 8:47","The battleships open fire."],["27 May, about 9:30","All her main guns are silent. Her crew prepare to scuttle her."],["27 May, 10:37 to 10:40","After torpedoes from HMS Dorsetshire she sinks."]]},
    {"h":"The rescue"},
    "Some 800 men were in the sea. Dorsetshire and Maori had taken about 110 aboard when a periscope was reported, and the ships left. U-74 and a German weather ship saved five more.",
    {"h":"The cost to the British"},
    "Shell splinters killed three men of the Sheffield. On 28 May German bombers sank the destroyer Mashona, and 46 of her crew died."
  ],
  gallery: [{"src":"bismarck-rodney-firing-1941.jpg","alt":"A warship low on the horizon under a cloud of gun smoke, with another smoke cloud far to the left.","caption":"HMS Rodney, right, fires at the Bismarck, whose smoke is on the left, 27 May 1941.","credit":"Royal Navy, Imperial War Museums MH 15931","url":"https://commons.wikimedia.org/wiki/File:Rodney_firing_on_Bismarck.png"},{"src":"bismarck-survivors-1941.jpg","alt":"Looking down a ship's side at dozens of men in the water, holding on to ropes.","caption":"Men of the Bismarck are pulled up the side of HMS Dorsetshire, 27 May 1941.","credit":"Royal Navy, Imperial War Museums ZZZ 3130C","url":"https://commons.wikimedia.org/wiki/File:HMS_Dorsetshire_Bismarck_survivors.jpg"}],
  sources: ["bis-tovey","bis-tovey-hunt","bis-tovey-end","bis-somerville","bis-last","bis-kb-last","bis-navweaps","bis-iwm","bis-smith","bis-uboat-log",{"title":"The Second World War: A Complete History, revised edition (1991), chapters 14 and 17, pages 185, 186 and 227","publisher":"Martin Gilbert"},{"title":"Sink The Bismarck: The Final 24 Hours Of WW2's Most Feared Warship (video documentary; transcript supplied by Joseph O'Malley)","publisher":"War Stories, on YouTube","url":"https://www.youtube.com/watch?v=jagNwtFDd94"}],
  uncertain: "How many men died with the Bismarck is not known exactly, because no full count of those aboard was kept. Survivors are given as 114, 115 or 116. One man died on HMS Dorsetshire the day after he was saved. Tovey's dispatch gives lower numbers for the two British ships. Her crew said that they scuttled her; British torpedoes struck in the same minutes. Studies of the wreck say that both helped, and that she was lost in any case. Which Swordfish hit the rudders is disputed too: John Moffat is most often named, and Kenneth Pattisson and the crew of Terry Goddard have their supporters.",
  related: ["denmark-strait","battle-of-the-atlantic","ultra","lend-lease"]
},
{
 "id": "higgins-ramp-test",
 "date": "1941-05-21",
 "title": "Andrew Higgins tests a landing boat with a ramp",
 "era": "ww2",
 "place": "New Orleans",
 "topics": [
  "Naval",
  "Technology"
 ],
 "who": "Boatbuilder Andrew Higgins, with Major Ernest Linsert and Brigadier General Emile Moses of the US Marine Corps.",
 "summary": "On Lake Pontchartrain Higgins ran a 36-foot boat onto the shore, dropped a ramp in its bow, put a light truck ashore and backed off again. He had built it at his own expense.",
 "why": "His earlier boat could run up on a beach, but men had to jump over its sides and it could not land a vehicle. In April Linsert had shown him a picture of a Japanese landing craft with a ramp in the bow.",
 "result": "A Marine and Navy board passed the boat in the first week of June. It led to the LCVP, the Higgins boat, which carried troops ashore from 1943 until the end of the war.",
 "more": [
  "A week after the first test the Navy also asked Higgins for a boat that could land a tank. He cut up a half-finished river boat meant for the Amazon and had the new craft in the water 61 hours later."
 ],
 "sources": [
  "hb-usmc",
  "hb-coral",
  "hb-museum-lcm",
  "hb-wiki"
 ],
 "check": "checked",
 "uncertain": "Several men are credited with the idea of the ramp. The Marine Corps history names Linsert, Holland Smith names Moses, and Victor Krulak had reported on the Japanese boats from Shanghai in 1937.",
 "related": [
  "guadalcanal",
  "operation-torch",
  "tarawa",
  "d-day"
 ]
},
{
  id: "barbarossa", date: "1941-06-22",
  title: "Germany invades the Soviet Union",
  era: "ww2", place: "Eastern Front", topics: ["Battle", "Turning point", "Genocide and war crimes"],
  who: "About 3.5 million German and 700,000 allied troops, against the Soviet Union.",
  summary: "Operation Barbarossa sent about 3.5 million German and 700,000 allied troops across the Soviet border. It was the largest invasion in history.",
  why: "Hitler wanted land and resources in the east, and saw the war as a fight to the death against communism and the Jews.",
  result: "By December the Red Army had about four million casualties, three million of them prisoners. Two million Soviet prisoners were dead by February 1942. Most German war deaths came on this front.",
  sources: ["wwii-barbarossa", "ushmm-eastern", { title: "The Second World War: A Complete History, revised edition (1991), chapter 14, page 197", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Counts of the German force differ. Martin Gilbert gives an estimated 3.2 million men.", related: ["nazi-soviet-pact", "hess-flight", "leningrad", "babyn-yar", "moscow-1941"]
},
{
  id: "atlantic-charter", date: "1941-08-14",
  title: "The Atlantic Charter",
  era: "ww2", place: "Atlantic", topics: ["Diplomacy"],
  who: "Franklin Roosevelt and Winston Churchill.",
  summary: "Franklin Roosevelt and Winston Churchill met off Newfoundland and set out shared aims for the postwar world, including self-government and freer trade.",
  why: "Churchill wanted to draw the United States closer. Roosevelt wanted to define what the war was for.",
  result: "It became a foundation for the United Nations.",
  sources: ["state-atlantic", { title: "The Second World War: A Complete History, revised edition (1991), chapter 17, page 222", publisher: "Martin Gilbert" }], check: "partly", uncertain: "The date matches the linked page. Martin Gilbert says that the text was made public on 12 August. He confirms the promise of self-government. The part on trade still needs checking.", related: ["fourteen-points", "yalta"]
},
{
  id: "leningrad", date: "1941-09-08", end: "1944-01-27",
  title: "The siege of Leningrad",
  era: "ww2", place: "Leningrad, now St. Petersburg", topics: ["Battle", "Genocide and war crimes"],
  who: "German forces, with the Finnish army to the north, against the Red Army and the people of Leningrad.",
  summary: "German forces, with the Finnish army to the north, cut off Leningrad for 872 days, often called the 900 days. Between about 600,000 and a million civilians died, most of them from hunger in the first winter.",
  why: "Leningrad was a major arms centre, the home of the Baltic Fleet and the birthplace of the Bolshevik revolution. In September 1941 Hitler chose to surround and starve it rather than storm it, and ordered that no surrender be accepted.",
  result: "The city never fell. A Soviet attack opened a narrow land corridor in January 1943, and another drove the Germans away on 27 January 1944.",
  more: [
    { h: "The hungry winter" },
    "The last railway link was cut at the end of August 1941 and the last road on 8 September. From 20 November to 25 December most civilians received 125 grams of bread a day, stretched with sawdust and other fillers. In the worst months as many as 100,000 people died.",
    { h: "The Road of Life" },
    "The only way in or out was across Lake Ladoga, by boat in summer and by truck over the ice in winter. The ice road carried food in and more than half a million people out between January and April 1942."
  ],
  sources: ["bidlack-leningrad", "ehne-leningrad", "we-leningrad", "history-leningrad", "imt-jodl-leningrad", "wiki-road-of-life", "wiki-leningrad", { title: "The Second World War: A Complete History, revised edition (1991), chapters 17, 23 and 29, pages 228, 232 to 233, 317 and 392", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Soviet prosecutors at Nuremberg reported 632,253 deaths from hunger. Many historians now put civilian deaths at 800,000 to a million. How far Finland took part in the siege is also argued over.",
  related: ["winter-war", "barbarossa", "moscow-1941", "stalingrad", "subsequent-trials"]
},
{
  id: "babyn-yar", date: "1941-09-29", end: "1941-09-30",
  title: "The massacre at Babyn Yar",
  era: "ww2", place: "Ukraine", topics: ["Holocaust", "Genocide and war crimes"],
  who: "Special SS and police units, the Einsatzgruppen, and their helpers, against the Jews of Kyiv.",
  summary: "German units and their helpers shot 33,771 Jews in two days at a ravine in Kyiv, by the killers' own count.",
  why: "Special SS and police units, the Einsatzgruppen, followed the army east to murder Jews, Roma and communist officials.",
  result: "About 100,000 people were killed at the site by 1943. As many as two million Jews were murdered in mass shootings and gas vans in lands taken from the Soviets.",
  sources: ["ushmm-shootings", { title: "The Second World War: A Complete History, revised edition (1991), chapter 18, page 239", publisher: "Martin Gilbert" }], check: "checked", related: ["barbarossa", "wannsee", "subsequent-trials"]
},
{
  id: "moscow-1941", date: "1941-12-05", end: "1942-01",
  title: "The Germans are stopped at Moscow",
  era: "ww2", place: "Eastern Front", topics: ["Battle", "Turning point"],
  who: "The Red Army under General Zhukov, against the German army.",
  summary: "With German troops close to Moscow, General Zhukov struck back with fresh armies and drove them away from the city.",
  why: "The Germans were exhausted, short of supplies and not equipped for winter.",
  result: "Hitler's hope of a quick victory was gone.",
  sources: ["wwii-barbarossa", "ushmm-dates", { title: "The Second World War: A Complete History, revised edition (1991), chapter 20, page 270", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Sources give 5 or 6 December for the start of the counter-attack.", related: ["barbarossa", "stalingrad"]
},
{
  id: "pearl-harbor", date: "1941-12-07",
  title: "Japan attacks Pearl Harbor",
  era: "ww2", place: "Pacific", topics: ["Battle", "Naval", "Air war", "Turning point"],
  who: "Japanese carrier aircraft, in a plan by Isoroku Yamamoto, against the U.S. Pacific Fleet.",
  summary: "Japanese carrier aircraft struck the U.S. Pacific Fleet in Hawaii. The attack killed 2,403 Americans, 1,177 of them on USS Arizona. The fleet's aircraft carriers were at sea and escaped.",
  why: "The United States, Britain and the Netherlands had cut off Japan's oil because of its war in China and move into Indochina. Japan decided to seize Southeast Asia, and wanted the American fleet out of the way.",
  result: "The United States declared war the next day. Japan attacked Malaya, the Philippines and Hong Kong at almost the same time.",
  gallery: [{ src: "uss-arizona-1941.jpg", alt: "The wrecked battleship USS Arizona leans over in thick black smoke", caption: "The USS Arizona burns after the Japanese attack on Pearl Harbor, 7 December 1941.", credit: "US National Archives, 195617", url: "https://commons.wikimedia.org/wiki/File:The_USS_Arizona_(BB-39)_burning_after_the_Japanese_attack_on_Pearl_Harbor_-_NARA_195617_-_Edit.jpg" }],
  more: [
    { h: "How the attack was planned" },
    "Franklin Roosevelt had kept the Pacific Fleet in Hawaii since May 1940, as a warning to Japan. Before that its home was on the coast of California. Isoroku Yamamoto, who commanded Japan's fleet, had studied and served in the United States and did not expect to win a long war against it. In January 1941 he asked for a study of a surprise attack that would cripple the fleet at the start. Minoru Genda worked out much of the detail.",
    "The naval staff thought the plan too risky and argued against it until October 1941. It gave way after Yamamoto's staff said that he would resign. The water in the harbor was shallow, so torpedoes were given wooden fins to stop them from diving into the mud.",
    "The British had crippled Italian battleships at anchor in Taranto in November 1940, using torpedo aircraft from a carrier. Many accounts say this gave Yamamoto the idea. Historians are less sure. He is reported to have talked of attacking Pearl Harbor months earlier, and Japan was already working on its own shallow-water torpedo.",
    "A naval officer, Takeo Yoshikawa, was sent to the consulate in Honolulu in March 1941 under a false name. He watched the harbor from a tea house above it, hired aircraft to look at it from above, and reported which ships were in. The six carriers left the Kuril Islands on 26 November.",
    { h: "Warnings that went nowhere" },
    "The danger had been seen. On 24 January 1941 the navy secretary wrote to the war secretary about an attack on Pearl Harbor. His list of dangers began with bombing from the air and then torpedoes from the air. On 27 November Washington sent its commanders a war warning.",
    "Admiral Husband Kimmel commanded the fleet and General Walter Short the Army in Hawaii. Short feared sabotage most. He ordered only the lowest of his three alerts, and Army aircraft were parked together in the open, where they were easy to guard and easy to hit.",
    "Two more warnings came that morning. The destroyer Ward, under William Outerbridge, sank a midget submarine outside the harbor more than an hour before the bombs fell. Senior officers doubted the report. Then two Army privates at the Opana radar station saw a very large group of aircraft 137 miles to the north. The lieutenant who took the call was on his second day of training. He thought they were American B-17 bombers expected from the mainland, and told them not to worry.",
    { gallery: [{ src: "pearl-harbor-ward-crew.jpg", alt: "Nine sailors in helmets pose around a long gun on a ship's deck", caption: "A gun crew of the destroyer Ward, which fired the first American shots of the day. Photographed in May 1942.", credit: "Office of War Information, Lot 9430-4", url: "https://commons.wikimedia.org/wiki/File:Gun_crew_of_USS_Ward_(DD_139)_who_fired_first_shots_against_Japanese,_WWII_(23811260576).jpg" }] },
    "The Ward's story was doubted for decades. In August 2002 researchers from the University of Hawaii found the submarine 1,200 feet down, with a shell hole at the foot of its conning tower, just where the crew had said they hit it.",
    { h: "The morning, minute by minute" },
    "Times are Hawaiian and differ by a few minutes between accounts.",
    { table: [["Time", "What happened"], ["3:57 AM", "The minesweeper Condor tells the Ward that it has seen a submarine near the harbor."], ["6:10 AM", "The first of 183 Japanese aircraft begin to take off, north of Oahu."], ["6:37 to 6:47 AM", "The Ward sights a midget submarine and sinks it."], ["7:02 AM", "The Opana radar picks up the first wave."], ["7:40 AM", "The aircraft reach the north shore of Oahu."], ["7:49 AM", "Mitsuo Fuchida orders the attack. A few minutes later he sends \"Tora, tora, tora\": surprise is complete."], ["7:51 AM", "Dive bombers strike Wheeler Field. Kaneohe Bay is attacked two minutes later."], ["7:55 AM", "Torpedoes hit the Utah. The alarm goes out by radio."], ["7:58 AM", "Torpedoes strike Battleship Row."], ["8:06 AM", "The Arizona blows up."], ["8:54 AM", "The second wave attacks. The destroyers Cassin and Downes burn in dry dock beside the Pennsylvania. Later the destroyer Shaw explodes."], ["9:10 AM", "The Nevada is run aground."]] },
    { gallery: [{ src: "pearl-harbor-shaw.jpg", alt: "A huge explosion throws burning fragments into the sky across the water, framed by palm leaves", caption: "The destroyer Shaw explodes. She was repaired and back in service in June 1942.", credit: "US Navy, 80-G-16871", url: "https://commons.wikimedia.org/wiki/File:USS_SHAW_exploding_Pearl_Harbor_Nara_80-G-16871_2.jpg" }] },
    { h: "Where the carriers were" },
    "Sinking the American aircraft carriers had been a main aim, but none of the three was there.",
    { table: [["Carrier", "On 7 December"], ["Enterprise", "About 215 miles west of Oahu, on her way back from delivering Marine fighters to Wake Island. Bad weather had delayed her."], ["Lexington", "At sea, taking Marine dive bombers to Midway. She had left on 5 December."], ["Saratoga", "Arriving at San Diego after an overhaul."]] },
    "Eighteen dive bombers from the Enterprise flew ahead and arrived in the middle of the attack. Seven were lost, some to the Japanese and some to American guns. That night six of her fighters came in to land, and nervous gunners on the ground opened fire on them. Three of the pilots died.",
    "The 78 dive bombers of the second wave, led by Takashige Egusa, had been sent for the carriers. With no carriers to attack, most of them went for whatever ships they could find. Egusa's own group attacked the Nevada as she tried to reach the sea.",
    { gallery: [{ src: "people/egusa.jpg", alt: "A young Japanese man in a dark naval uniform and peaked cap", caption: "Takashige Egusa in 1930, eleven years before he led the second wave's dive bombers.", credit: "Yamatonadesiko1942, on Wikimedia Commons, 1930 (cropped, made black and white)", url: "https://commons.wikimedia.org/wiki/File:Takashige_Egusa.jpg", license: "CC BY-SA 4.0" }] },
    { h: "The eight battleships and what became of them" },
    "Eight battleships of the Pacific Fleet were in the harbor. Seven lay at moorings beside Ford Island, and the Pennsylvania was in dry dock across the channel. All eight were hit. Six of them were repaired and went back to war. The Arizona and the Oklahoma never did.",
    { table: [["Ship", "That morning", "Afterwards"], ["Arizona", "Destroyed. A bomb set off her forward magazines, and she sank.", "Never raised. The wreck is a memorial and the grave of most of her crew."], ["Oklahoma", "Sunk. Hit by up to nine torpedoes, she rolled over within minutes. 32 men were cut out of the hull alive.", "Raised in 1943 but not rebuilt. She sank under tow to the breakers on 17 May 1947."], ["West Virginia", "Sunk at her mooring by six or seven torpedoes and two bombs.", "Refloated on 17 May 1942 and rebuilt. Returned to service in July 1944, and was in Tokyo Bay for the surrender."], ["California", "Sunk at her mooring by two torpedoes and a bomb, with more bombs close by.", "Refloated on 25 March 1942 and rebuilt. Left the yard on 31 January 1944."], ["Nevada", "Hit by a torpedo and at least six bombs. The only battleship to get under way, she was run aground so as not to block the channel.", "Refloated on 12 February 1942. Repaired and modernized by October 1942. She fired on the Normandy beaches in 1944."], ["Pennsylvania", "Damaged by a bomb while in dry dock.", "Sailed on 20 December 1941. Repairs in San Francisco ended on 12 January 1942."], ["Tennessee", "Damaged by two bombs, and by the fires around her.", "Repaired. Left the Puget Sound yard in late February 1942."], ["Maryland", "Damaged by two bombs.", "Repaired. Left the Puget Sound yard in late February 1942."]] },
    "A ninth ship is often counted with them. The Utah was an old battleship that had been turned into a target and training ship. Two torpedoes capsized her on the other side of Ford Island. An attempt to right her was given up, and she is still there.",
    { gallery: [{ src: "pearl-harbor-west-virginia.jpg", alt: "Three battleships in a row, the nearest wrapped in thick black smoke", caption: "The West Virginia, the Tennessee and the Arizona after the attack.", credit: "US National Archives, 196243", url: "https://commons.wikimedia.org/wiki/File:Aftermath_of_a_Japanese_sneak_attack_on_these_three_stricken_U.S._battleships,_from_left_to_right,_USS_West_Virginia..._-_NARA_-_196243.jpg" }, { src: "pearl-harbor-california.jpg", alt: "A man in a sun hat looks across a lawn and a flagpole at a battleship leaning over under black smoke", caption: "The California, listing after torpedo and bomb hits, seen from Ford Island.", credit: "US Navy, 80-G-32463", url: "https://commons.wikimedia.org/wiki/File:80-G-32463_(21465185085).jpg" }, { src: "pearl-harbor-oklahoma-salvage.jpg", alt: "A battleship's hull, seen from the air, leans in the water with cables running from it to the shore", caption: "The Oklahoma being pulled upright, 29 March 1943.", credit: "US Navy, 80-G-410534", url: "https://commons.wikimedia.org/wiki/File:Oklahoma-salvage.jpg" }] },
    { h: "Where the ships lay" },
    { gallery: [{ src: "pearl-harbor-map-1941.jpg", alt: "Hand-drawn map of Pearl Harbor. Nevada, Arizona, Tennessee, West Virginia, Maryland, Oklahoma and California lie along the southeast side of Ford Island, Utah on the northwest side, and Pennsylvania in dry dock at the Navy Yard", caption: "Approximate positions of the ships on 7 December 1941. The Navy released this map with the book Battle Report in 1944. Select it to see it larger.", credit: "US Navy, 80-G-47105", url: "https://commons.wikimedia.org/wiki/File:Map_of_Pearl_Harbor,_Hawaii,_with_approximate_position_of_ships_on_7_December_1941_(80-G-47105).jpg", label: "Map", zoom: true }], wide: true },
    { gallery: [{ src: "pearl-harbor-battleship-row.jpg", alt: "Ships moored in pairs beside an island, seen from straight above, with oil spreading on the water", caption: "Battleship Row from a Japanese aircraft early in the attack. From left: Nevada, Arizona with the repair ship Vestal, Tennessee with West Virginia, Maryland with Oklahoma.", credit: "Imperial Japanese Navy, 80-G-30551", url: "https://commons.wikimedia.org/wiki/File:Pearl_Harbor_Japanese_recon_photo_of_battleship_row_80G30551.jpg" }] },
    { h: "Killed and wounded on each ship" },
    "The dead are the sailors and Marines listed by name by the National Park Service. The wounded come from the first report of the battleship command, written in December 1941 while the figures were still being corrected. They show the scale and are not a final count.",
    { table: [["Ship", "Killed", "Wounded", "Other counts"], ["Arizona", "1,177", "44", "The highest loss of any American warship that day."], ["Oklahoma", "429", "32", "Some Navy accounts give 415, which leaves out the 14 Marines."], ["West Virginia", "106", "52", "No other count found."], ["California", "102", "61", "98 to 105 killed, depending on the source."], ["Nevada", "57", "109", "Often given as 60 killed. A Navy speech honored 74, including men who died later."], ["Pennsylvania", "24", "30", "Others give 15 killed, 14 missing and 38 wounded. Her own report counted 29 wounded."], ["Tennessee", "5", "21", "Her own report names six dead or missing."], ["Maryland", "4", "14", "One of the four was a pilot lost while flying from the ship."], ["All eight", "1,904", "363", "Added up from the lines above."], ["Utah", "58", "Not found", "Some lists give 64 killed."]] },
    "Across the whole island the usual total is 2,403 Americans killed: 2,008 sailors, 109 Marines, 218 soldiers and airmen, and 68 civilians. Another 1,178 were wounded.",
    { h: "The other ships that were hit" },
    "Smaller ships were hit too. The dead are those the Park Service names for each ship.",
    { table: [["Ship", "That morning", "Killed", "Afterwards"], ["Helena, cruiser", "Hit by one torpedo.", "33", "Repaired by mid-1942."], ["Raleigh, cruiser", "Hit by a torpedo and a bomb. Her crew kept her afloat.", "None listed", "Back in service by mid-1942."], ["Honolulu, cruiser", "Damaged by a bomb that just missed.", "None listed", "Repaired by February 1942."], ["Cassin, destroyer", "Bombed and burned in dry dock.", "None listed", "Her machinery was put in a new hull. Back in February 1944."], ["Downes, destroyer", "Bombed and burned beside the Cassin.", "12", "Her machinery was put in a new hull. Back in November 1943."], ["Shaw, destroyer", "Bombed. Her forward magazine blew up.", "24 or 25", "Given a new bow. Back in service in mid-1942."], ["Helm, destroyer", "Damaged by two bombs that just missed.", "None listed", "Repaired by February 1942."], ["Oglala, minelayer", "The torpedo that hit the Helena broke her open too. She rolled over at the dock.", "None listed", "Raised in 1942. Back in February 1944."], ["Curtiss, seaplane tender", "Hit by a bomb and by a crashing Japanese aircraft.", "21", "Repaired by January 1942."], ["Vestal, repair ship", "Hit by two bombs while tied up beside the Arizona. She was run aground.", "7", "Repaired at Pearl Harbor by February 1942."]] },
    { gallery: [{ src: "pearl-harbor-cassin-downes.jpg", alt: "Two wrecked destroyers lie against each other in a flooded dry dock, with a battleship behind them", caption: "The destroyers Downes and Cassin wrecked in dry dock, with the Pennsylvania behind them.", credit: "US National Archives, 306533", url: "https://commons.wikimedia.org/wiki/File:Photograph_of_the_wreckage_of_U.S._destroyers_Downes_and_Cassin_in_Pearl_Harbor_-_NARA_-_306533.jpg" }] },
    "On the Nevada, Joseph Taussig was the young officer on watch. He had ordered a second boiler lit that morning, which helped her to get under way so fast. He was badly wounded and refused to leave his post. The destroyer Aylwin went to sea with four ensigns as her only officers. Her captain chased her in a launch, but she was under orders not to stop, and he did not get aboard until the next day.",
    { h: "The commanders" },
    "It was a Sunday morning, and most of the captains were ashore. Junior officers and chief petty officers fought the ships until they got back.",
    { table: [["Ship", "Commander", "Where he was"], ["Arizona", "Captain Franklin Van Valkenburgh", "On board. Killed, and given the Medal of Honor."], ["Oklahoma", "Captain Howard Bode", "Ashore. Commander Jesse Kenworthy was the senior officer on board."], ["West Virginia", "Captain Mervyn Bennion", "On the bridge. Killed by a bomb fragment, and given the Medal of Honor."], ["California", "Captain Joel Bunkley", "Ashore. He returned during the attack."], ["Nevada", "Captain Francis Scanland", "Ashore. He got back to her as she was being beached."], ["Pennsylvania", "Captain Charles Cooke", "On board."], ["Tennessee", "Captain Charles Reordan", "Ashore. He was back at about 10 AM. Lieutenant Commander John Adams had taken command."], ["Maryland", "Captain Donald Godwin", "He signed the ship's report. It does not say where he was when the attack began."], ["Utah", "Commander James Steele", "Ashore on leave. Lieutenant Commander Solomon Isquith was the senior officer on board."]] },
    "Rear Admiral Isaac Kidd, who commanded a battleship division from the Arizona, was killed with her. He was the first American admiral to die in the war.",
    { h: "The civilians" },
    "The National Park Service lists 49 civilians killed on Oahu and 35 wounded. The youngest was three months old and the oldest 66.",
    { table: [["Place", "Killed"], ["Honolulu", "32"], ["Hickam Field, Honolulu firefighters", "3"], ["Hickam Field, federal employees", "3"], ["Ewa", "2"], ["Kaneohe Bay Naval Air Station", "2"], ["Wahiawa", "2"], ["John Rodgers Airport", "1"], ["Pearl City", "1"], ["Pearl Harbor", "1"], ["Red Hill", "1"], ["Waipahu", "1"], ["Total", "49"]] },
    "Most of them died in Honolulu, and most of those deaths were caused by American shells. Anti-aircraft rounds that had failed to burst in the air came down on the city and exploded. Others were killed by Japanese bombs and gunfire. The Park Service page in the sources gives every name.",
    { h: "The airfields" },
    "The Japanese struck the airfields at the same time as the ships, so that American fighters could not interfere.",
    { table: [["Airfield", "Losses"], ["Hickam Field", "121 killed, 274 wounded and 37 missing. One bomb killed 35 men at breakfast. Nearly half of the bombers were destroyed or badly damaged."], ["Wheeler Field", "38 enlisted men killed and 59 wounded. 83 aircraft destroyed."], ["Kaneohe Bay Naval Air Station", "18 sailors killed. 33 of its 36 flying boats destroyed."], ["Ewa, Marine Corps", "Four Marines killed. 33 aircraft destroyed."], ["Bellows Field", "Three fighters shot down as they tried to take off."]] },
    "In all, 188 American aircraft are usually said to have been destroyed and 159 damaged. The Navy's own museum gives a lower figure of 169 lost.",
    "Twelve B-17s arrived from California in the middle of the attack and had to land where they could. At Kaneohe, John Finn fired a machine gun from an open ramp for about two hours, although he was wounded many times. He was given the Medal of Honor. Cornelia Fort was in the air giving a flying lesson when a Japanese aircraft came straight at her. She pulled up, landed and ran for cover under fire. At Wheeler Field, Philip Rasmussen took off in his pajamas in an old P-36 and shot down a Japanese fighter. He landed with no brakes and a machine full of holes.",
    { gallery: [{ src: "pearl-harbor-wheeler-p40s.jpg", alt: "A heap of burned and broken fighter aircraft on an airfield", caption: "Destroyed P-40 fighters at Wheeler Field.", credit: "US Army, SC 134872", url: "https://commons.wikimedia.org/wiki/File:Wrecked_P-40s_at_Wheeler_Field_Dec_1941.jpg" }, { src: "pearl-harbor-kaneohe-pby.jpg", alt: "Sailors pull at a large flying boat that is on fire, while a dog looks on", caption: "Sailors try to save a burning flying boat at Kaneohe Bay.", credit: "US Navy, NH 97432", url: "https://commons.wikimedia.org/wiki/File:Sailors_trying_to_save_PBY_at_NAS_Kaneohe_Bay_1941.jpg" }] },
    { h: "Japanese aircraft shot down" },
    "Yes. Japan lost 29 of the roughly 350 aircraft it sent, and 55 airmen with them.",
    { table: [["", "Fighters", "Dive bombers", "Torpedo bombers", "Total"], ["First wave", "3", "1", "5", "9"], ["Second wave", "6", "14", "0", "20"], ["Both", "9", "15", "5", "29"]] },
    "Another 111 were hit and got back to their carriers. More than 20 of those were too badly damaged to keep and were pushed into the sea.",
    "It is not possible to say exactly who shot down what. The battleships claimed 15 to 17, and the Army's fighter pilots about ten. George Welch and Kenneth Taylor, two young lieutenants who took off while their airfields were under attack, were credited with four and two. Japan also lost all five of the midget submarines it sent. Nine of the ten men in them died, and the tenth was captured.",
    { gallery: [{ src: "pearl-harbor-zero-wreck.jpg", alt: "Torn pieces of an aircraft lie scattered over a yard with trees and houses behind", caption: "The wreck of a Japanese Zero fighter at Wahiawa, 7 December 1941.", credit: "Library of Congress, 3c04987", url: "https://commons.wikimedia.org/wiki/File:A6M2_crash_site_at_Wahiawa_7_Dec_1941.jpg" }, { src: "pearl-harbor-val-salvage.jpg", alt: "Men reach up to the damaged wing of a large single-engined aircraft standing on a dock", caption: "A dive bomber from the carrier Kaga, lifted out of the harbor after the attack.", credit: "US Navy, 80-G-32441", url: "https://commons.wikimedia.org/wiki/File:80-G-32441_(21277265840).jpg" }] },
    { h: "The midget submarines" },
    "Five submarines with two men each were sent to slip into the harbor. The Ward sank one before the air attack. The destroyer Monaghan rammed and sank another inside the harbor at about 8:43 AM. A third ran onto a reef on the other side of Oahu. One of her crew drowned. The other, Kazuo Sakamaki, was found on the beach and became the first Japanese prisoner of war taken by the United States. The last two were found on the seabed outside the harbor many years later.",
    { gallery: [{ src: "pearl-harbor-midget-submarine.jpg", alt: "A small submarine lies in the surf off a beach, with hills behind", caption: "Sakamaki's submarine aground off Oahu, December 1941.", credit: "US Navy, NH 91331", url: "https://commons.wikimedia.org/wiki/File:HA-19_Japanese_midget_submarine_grounded_on_an_Oahu_Beach,_December_1941.jpg" }] },
    { h: "What the Japanese left standing" },
    "Chuichi Nagumo turned for home after the second wave. American fire had grown stronger, he did not know where the American carriers were, and his fuel was limited. The fleet's oil tanks and repair yards had not been attacked. They turned out to matter more than the battleships, because the fleet could go on working from Pearl Harbor.",
    "Kimmel was relieved ten days later, as was Short. An official inquiry in 1942 blamed both. Later inquiries were kinder to Kimmel, and in 1999 the Senate voted 52 to 47 to clear the two men, but no president has restored their ranks.",
    { h: "Washington and the vote for war" },
    "Japan had meant to hand over a long message ending the talks shortly before the attack. Its embassy was late, and the message arrived more than an hour after the first bombs. It did not declare war in any case.",
    "Roosevelt spoke to Congress at 12:30 PM on 8 December. The Senate voted for war by 82 to 0 and the House by 388 to 1. The one vote against came from Jeannette Rankin, who had also voted against war in 1917. Roosevelt signed the declaration at 4:10 PM.",
    { h: "Watch: a documentary" },
    { video: { id: "rKqTnHGKpGc", title: "Minute By Minute: Uncensored Footage From The Attack On Pearl Harbor", note: "A documentary that can only be watched on YouTube itself, because its owner does not let other sites play it. From the War Stories channel. Its account was compared with other sources for this page.", link: true } }
  ],
  sources: ["iwm-pearl", "state-pearl", "nps-ph-navy", "nps-ph-marines", "nps-ph-civilians", "nps-battleship-row", "batfor-ph", "nhhc-ph-factsheet", "nhhc-h001", "danfs-oklahoma", "danfs-west-virginia", "danfs-california", "nhhc-nevada", "wiki-nevada", "danfs-pennsylvania", "pennsylvania-report", "wiki-pennsylvania", "danfs-tennessee", "tennessee-report", "danfs-maryland", "maryland-report", "utah-report", "wiki-utah", "aaf-7dec", "starbulletin-civilians", "wiki-pearl", "nps-ph-timeline", "nps-opana", "nhhc-ward", "ha-midget-2002", "knox-letter-1941", "nps-hickam", "nps-wheeler", "nps-oahu", "nps-ph-military", "wiki-short", "wiki-kimmel", "war-stories-pearl", "yamamoto-planning", "usni-taranto", "nww2m-fleet-bluff", "wiki-yoshikawa", "mt-yoshikawa", "navy-carriers-1941", "wiki-enterprise-air", "usmc-infamous-day", "cincpac-damage", "nhhc-salvage", "wiki-ph-ships", "danfs-aylwin", "wiki-taussig", "wiki-sakamaki", "usaf-rasmussen", "wiki-war-japan", "usni-second-wave", "ja-egusa", "loc-ph-interviews", "nps-ph-audio", "dpla-infamy-audio", "castle-ph-newsreel", "nara-ph-decklogs", { title: "The Second World War: A Complete History, revised edition (1991), chapter 21, page 272", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "The count of ships sunk or damaged differs between sources, from 18 to 21. Deaths on each ship also differ, partly because some counts leave out Marines or men who died later of wounds. No final count of the wounded was found for each ship, and none at all for the Utah. The Park Service names 49 civilians killed, a Honolulu list of 1996 had 48, and most books say 68. No source was found that explains the gap. The usual total of 2,403 dead counts 68 civilians and 2,335 service members. American aircraft destroyed are given as 188 or as 169, and counts for single airfields also vary. Of the 29 Japanese aircraft, it is not known how many fell to ships, to guns ashore and to fighters. Martin Gilbert gives 2,330 dead or dying and 366 aircraft.",
  related: ["marco-polo-bridge", "tripartite-pact", "singapore", "midway"]
},
{
  id: "germany-declares-war-us", date: "1941-12-11",
  title: "Germany declares war on the United States",
  era: "ww2", place: "Berlin", topics: ["Diplomacy", "Turning point"],
  who: "Hitler's Germany and Italy, against the United States.",
  summary: "Four days after Pearl Harbor, Germany and Italy declared war on the United States.",
  why: "Hitler thought war with America was coming anyway, and wanted his submarines free to attack its shipping. The Tripartite Pact did not oblige him to act.",
  result: "The two wars became one. Roosevelt and Churchill agreed to defeat Germany first.",
  sources: ["ushmm-dates", "ushmm-ww2", { title: "The Second World War: A Complete History, revised edition (1991), chapter 21, page 277", publisher: "Martin Gilbert" }], check: "checked", related: ["pearl-harbor", "tripartite-pact"]
},
{
  id: "wannsee", date: "1942-01-20",
  title: "The Wannsee Conference",
  era: "ww2", place: "Germany", topics: ["Holocaust", "Genocide and war crimes"],
  who: "Reinhard Heydrich of the SS and 14 other officials.",
  summary: "Reinhard Heydrich of the SS met 14 other officials at a villa on the edge of Berlin, Am Großen Wannsee 56-58, to coordinate the murder of Europe's Jews, which the Nazis called the \"Final Solution\".",
  why: "The decision had already been taken in 1941. The SS needed ministries to cooperate and to accept that it was in charge.",
  result: "Deportations from across Europe to killing centres in occupied Poland grew quickly. Six million Jews were murdered in the Holocaust.",
  sources: ["wannsee-minutes", "ushmm-wannsee", "ushmm-intro", { title: "The Second World War: A Complete History, revised edition (1991), chapter 22, page 292", publisher: "Martin Gilbert" }], check: "checked", related: ["babyn-yar", "treblinka-deportations", "nuremberg-opens", "heydrich-lidice", "posen-speech"]
},
{
  id: "singapore", date: "1942-02-15",
  title: "The fall of Singapore",
  era: "ww2", place: "Southeast Asia", topics: ["Battle", "Empire"],
  who: "The defenders of Britain's base, against a smaller Japanese force.",
  summary: "Britain's great base in Asia surrendered to a smaller Japanese force after a ten-week campaign down the Malay peninsula. About 85,000 troops were captured.",
  why: "The defenders lacked aircraft, tanks and preparation, and the Japanese moved faster than expected.",
  result: "It was one of Britain's worst defeats, and damaged the prestige of European empires in Asia for good.",
  sources: ["iwm-singapore", { title: "The Second World War: A Complete History, revised edition (1991), chapter 22, page 300", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Counts of the prisoners differ. Martin Gilbert gives 62,000: 32,000 Indian, 16,000 British and 14,000 Australian soldiers.", related: ["pearl-harbor", "bataan"]
},
{
  id: "bataan", date: "1942-04-09",
  title: "Surrender at Bataan and the Death March",
  era: "ww2", place: "Philippines", topics: ["Battle", "Genocide and war crimes"],
  who: "American and Filipino soldiers, and their Japanese captors under Masaharu Homma.",
  summary: "American and Filipino forces surrendered after three months. Japan forced the prisoners, about 66,000 Filipinos and 12,000 Americans, to march some 65 miles with little food or water. Those who fell behind were killed.",
  why: "The defenders were starving and cut off. Their captors were unprepared for so many prisoners and treated surrender as shameful.",
  result: "Thousands died on the march and in the camps. The Japanese commander, Masaharu Homma, was executed in April 1946.",
  sources: ["usaf-bataan", "wwii-bataan", "wiki-homma", { title: "The Second World War: A Complete History, revised edition (1991), chapter 23, page 316", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Prisoner numbers range from 60,000 to 80,000. Martin Gilbert gives 76,000. He puts the deaths on the march at more than 600 Americans and at least 5,000 Filipinos, and those in the first weeks in the camps at 16,000 Filipinos and at least 1,000 Americans.", related: ["pearl-harbor", "leyte"]
},
{
  id: "midway", date: "1942-06-03", end: "1942-06-07",
  ships: { "yorktown-cv5": ["lost the carrier [Yorktown], the destroyer"], kaga: ["[Kaga]: most of the", "Captain, [Kaga]"], soryu: ["The [Soryu] took 711", "Captain, [Soryu]"], akagi: ["the [Akagi] is sunk by"], hiryu: ["AM: the [Hiryu] sinks", "died on the [Hiryu]", "Captain, [Hiryu]"] },
  title: "The Battle of Midway",
  era: "ww2", place: "Pacific", topics: ["Battle", "Naval", "Air war", "Intelligence", "Turning point"],
  who: "The US Navy under Chester Nimitz, with Frank Jack Fletcher and Raymond Spruance at sea, against the Japanese fleet of Isoroku Yamamoto and Chuichi Nagumo.",
  summary: "Japan sent most of its fleet to take the American island of Midway and destroy the US Navy's last aircraft carriers. American codebreakers had learned of the plan, and three carriers were waiting. In four days of fighting Japan lost four carriers, a heavy cruiser and about 3,057 men. The Americans lost the carrier Yorktown, the destroyer Hammann and about 307 men.",
  why: "Admiral Isoroku Yamamoto wanted to draw out and sink the American carriers that had been at sea when Pearl Harbor was attacked. The Doolittle Raid on Tokyo in April 1942 won over those who had doubted his plan.",
  result: "Japan never made good the loss of its four carriers and their trained mechanics, and lost the initiative in the Pacific. Two months later the Americans landed on Guadalcanal.",
  gallery: [{ src: "midway-sbd-mikuma.jpg", alt: "Two American dive bombers with stars on their wings fly over the sea, with a burning ship far below", caption: "Dive bombers from the Hornet over the burning Japanese cruiser Mikuma, 6 June 1942.", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:SBD-3_Dauntless_bombers_of_VS-8_over_the_burning_Japanese_cruiser_Mikuma_on_6_June_1942.jpg" }],
  more: [
    { h: "Before the battle: April to 2 June 1942" },
    "Japan approved Yamamoto's plan in April. It was complicated. A small force would strike the Aleutian Islands off Alaska. Chuichi Nagumo's carriers would bomb Midway, and troopships would land an invasion force. Yamamoto's battleships would follow far behind, ready to finish off the American fleet when it came to the rescue.",
    "At Pearl Harbor, Joseph Rochefort's codebreakers saw the plan taking shape in Japanese messages. The target was called AF. To prove that AF was Midway, the garrison was told to report by radio, without code, that its water plant had broken down. The Japanese soon reported that AF was short of water. Edwin Layton, the fleet's intelligence officer, then worked out where and when the carriers would appear.",
    "Chester Nimitz trusted them. He visited Midway on 2 May and sent it guns, aircraft and Marines. He also sent out every carrier that was ready. The Yorktown came in damaged from the Coral Sea on 27 May, and dockyard workers patched her up in about three days. William Halsey was ill, so Raymond Spruance took the Enterprise and the Hornet. Frank Jack Fletcher, in the Yorktown, had overall command. By 2 June the three carriers were waiting northeast of Midway.",
    { table: [
      ["", "Japan", "United States"],
      ["Carriers in the battle", "Four: Akagi, Kaga, Soryu and Hiryu", "Three: Yorktown, Enterprise and Hornet"],
      ["Aircraft on the carriers", "248", "233"],
      ["Aircraft on Midway", "None", "127"],
      ["Knew of the other side's plan", "No", "Yes"]
    ] },
    { gallery: [{ src: "midway-yorktown-dock.jpg", alt: "A large aircraft carrier stands in a dry dock, seen from the bow, with cranes and workers around it", caption: "The Yorktown in dry dock at Pearl Harbor on 29 May 1942, during her hurried repair.", credit: "US Navy, 80-G-13065", url: "https://commons.wikimedia.org/wiki/File:USS_Yorktown_(CV-5)_in_a_dry_dock_at_the_Pearl_Harbor_Naval_Shipyard,_29_May_1942_(80-G-13065).jpg" }] },
    { map: "midway-1942" },
    { h: "Wednesday 3 June: the invasion force is sighted" },
    "Times here are those of Midway itself. Japanese records use Tokyo time, in which the main battle falls on 5 June.",
    { list: ["Early morning: Japanese carrier aircraft bomb Dutch Harbor in the Aleutians, far to the north.", "About 9 AM: a flying boat piloted by James Lyle sights two small minesweepers on their way to Midway. Soon afterwards Jack Reid, some 700 miles west of the island, reports a line of large ships. He calls them the main body. They are Raizo Tanaka's troopships and their escort.", "Afternoon: nine B-17 bombers led by Walter Sweeney attack the troopships from high up. They claim hits but score none.", "Night: four Catalina flying boats attack by moonlight. One torpedo hits the tanker Akebono Maru. It is the only American torpedo dropped from the air that does any damage in the whole battle."] },
    "Nimitz was sure that this was not the carrier force. He warned Fletcher that the carriers would still come from the northwest at dawn, as Layton had said.",
    { gallery: [{ src: "midway-pby-sighting.jpg", alt: "Model scene of a flying boat above clouds, with two small ships leaving wakes on the sea below", caption: "A US Navy model, built by Norman Bel Geddes, of the first sighting on 3 June. It is not a photo of the real event.", credit: "Norman Bel Geddes for the US Navy, 80-G-701843", url: "https://commons.wikimedia.org/wiki/File:PBY_sights_Japanese_minesweepers_en_route_to_Midway_on_3_June_1942.jpg" }, { src: "midway-catalina-pilots.jpg", alt: "Four young officers sit together under the nose and propellers of a flying boat", caption: "Pilots of the night torpedo attack, June 1942. From left: Douglas Davis, Allan Rothenberg, William Richards and Gaylord Propst.", credit: "US Navy, 80-G-64819", url: "https://commons.wikimedia.org/wiki/File:Battle_of_Midway_PBY_torpedo_attack_pilots_in_June_1942.jpg" }] },
    { h: "Thursday 4 June, dawn: the attack on Midway" },
    { list: ["4:30 AM: Nagumo sends 108 aircraft against Midway under Joichi Tomonaga. He keeps as many again on board, armed to attack ships.", "About 5:30 to 5:50 AM: Catalina crews report two carriers and then the approaching aircraft. Midway sends up everything that can fly.", "About 6:15 AM: Floyd Parks leads the Marine fighters into the attack. They are outnumbered and most fly old Buffalos. Fifteen are shot down and Parks is killed. Marion Carl is among those who get back.", "About 6:30 to 7 AM: bombs hit the hangars, the fuel tanks, the mess hall and the power plant. Harold Shannon's Marines fire back. The runways stay usable."] },
    "John Ford, the film director, was on the roof of the power plant with a camera. He went on filming until he was wounded. Tomonaga saw that the island could still fight, and radioed that a second attack was needed.",
    { gallery: [{ src: "midway-oil-tanks.jpg", alt: "Thick black smoke rises from burning oil tanks behind a sandy beach with low bushes", caption: "Oil tanks burn on Sand Island, Midway, after the attack on 4 June 1942. Young albatrosses stand in the foreground.", credit: "US Navy, 80-G-17056", url: "https://commons.wikimedia.org/wiki/File:G17056_Oil_tanks_burn_at_Midway_after_japanese_attack_4_june_1942.jpg" }, { src: "midway-flag.jpg", alt: "Men in helmets raise an American flag on a pole, with black smoke behind them", caption: "The flag is raised on Midway, about June 1942.", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:US_soldiers_hoisting_US_flag_on_Midway_1942.jpg" }] },
    { h: "4 June, 7 to 8:30 AM: Midway's own aircraft strike back" },
    "Midway's bombers reached the Japanese carriers in small groups, without fighters. None of them scored a hit. What they did was to keep Nagumo's ships turning and his fighters busy.",
    { list: ["Langdon Fieberling led six new Avengers. Only one came back, flown by Bert Earnest, with Harry Ferrier wounded and Jay Manning dead.", "Four Army B-26 bombers under James Collins attacked with torpedoes. James Muri flew along the Akagi's deck. Another, damaged, only just missed her bridge. Two of the four were lost.", "Lofton Henderson led sixteen Marine dive bombers against the Hiryu. He was shot down, and only half of them returned.", "Walter Sweeney's B-17s bombed from about 20,000 feet and missed.", "Benjamin Norris led eleven old Vindicators against the battleship Haruna. They missed as well."] },
    "The submarine Nautilus, under William Brockman, also pushed in among the fleet. The destroyer Arashi was left behind to hold her down with depth charges.",
    { gallery: [{ src: "midway-hiryu-bombs.jpg", alt: "An aircraft carrier seen from high above, leaving a curved white wake, with bomb bursts in the water at the side", caption: "The Hiryu turns away from bombs dropped by B-17s, 4 June 1942.", credit: "US Army Air Forces, 3725", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Hiryu_maneuvers_to_avoid_bombs_on_4_June_1942_(USAF-3725).jpg" }, { src: "midway-soryu-circling.jpg", alt: "A ship seen from high above has drawn an almost complete white circle on dark water", caption: "The Soryu turns in a full circle under attack from B-17s, 4 June 1942.", credit: "US Army Air Forces, Library of Congress", url: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_the_Japanese_aircraft_carrier_S%C5%8Dry%C5%AB_evading_an_air_attack_on_4_June_1942_(fsa.8e00397).jpg" }, { src: "midway-avenger.jpg", alt: "A battered torpedo bomber with the number 8-T-1 rests on sand with one wing low", caption: "Bert Earnest's Avenger on Midway. It was the only one of six to return.", credit: "US Navy, NH 102559", url: "https://commons.wikimedia.org/wiki/File:Damaged_Grumman_TBF-1_Avenger_of_VT-8_on_Midway_Atoll,_4_June_1942_(NH_102559).jpg" }] },
    { h: "4 June: Nagumo's dilemma" },
    "At about 7:15 AM Nagumo ordered his waiting aircraft to change from weapons for ships to bombs for the island. At about 7:40 a scout from the cruiser Tone, flown by Hiroshi Amari, reported ten American ships. Nagumo stopped the change. Only at about 8:20 did the scout add that there seemed to be a carrier.",
    "Tamon Yamaguchi urged him to attack at once with what he had. But Tomonaga's aircraft were overhead, short of fuel, and the fighters had to land and take off again all the time. Nagumo decided to take them in first and then launch one strong, well-prepared attack. The rearming went on in the hangars, with bombs and torpedoes lying about.",
    { h: "4 June, 9:20 to 10:20 AM: the torpedo squadrons" },
    "Spruance had begun launching at about 7 AM, and Fletcher at about 8:40. The squadrons lost touch with each other. The Hornet's air group, under Stanhope Ring, flew west and missed the enemy altogether. John Waldron had argued against that course, and left it with his torpedo squadron.",
    { table: [
      ["Squadron", "Leader", "Aircraft that attacked", "Lost", "What happened"],
      ["Torpedo Eight, Hornet", "John Waldron", "15", "15", "Attacked at about 9:20 without fighters. Of 30 men only George Gay lived."],
      ["Torpedo Six, Enterprise", "Eugene Lindsey", "14", "10", "Attacked the Kaga at about 9:40. Lindsey was killed. One of the aircraft lost came down on the way back, and its crew was found after 17 days."],
      ["Torpedo Three, Yorktown", "Lance Massey", "12", "12", "Attacked the Hiryu at about 10:10. Massey was killed. Two aircraft got away but came down in the sea."]
    ] },
    "Not one torpedo hit. John Thach's six fighters, with Massey, held off many times their number with the weaving movement later named after him. The attacks kept the Japanese carriers turning and drew their fighters down to the sea, just as the dive bombers came in high above.",
    { gallery: [{ src: "midway-torpedo-six.jpg", alt: "Torpedo bombers with folded wings stand packed together on a carrier's flight deck at sea", caption: "Torpedo Squadron Six on the Enterprise on the morning of 4 June 1942. Only four of these crews flew back to the ship.", credit: "US Navy, 80-G-41686", url: "https://commons.wikimedia.org/wiki/File:Douglas_TBD-1_Devastators_of_VT-6_are_spotted_for_launch_aboard_USS_Enterprise_(CV-6)_on_4_June_1942_(80-G-41686).jpg" }, { src: "midway-gay-hospital.jpg", alt: "A man in a wicker chair smiles up at a nurse. The newspaper on his lap has a headline about the Japanese being smashed at Midway", caption: "George Gay in hospital after his rescue, June 1942.", credit: "US Navy, 80-G-17678", url: "https://commons.wikimedia.org/wiki/File:Gay_in_hospital.jpg" }] },
    { h: "4 June, about 10:20 to 10:30 AM: three carriers in a few minutes" },
    "Wade McClusky had found no enemy where he expected one. At 9:55 he saw the Arashi hurrying back to the fleet after hunting the Nautilus, and followed her course. By chance he arrived at the same time as Max Leslie's squadron from the Yorktown.",
    { list: ["Kaga: most of the Enterprise's dive bombers, with McClusky and Earl Gallaher in the lead, hit her at least four times. One bomb killed Captain Jisaku Okada and several of his senior officers.", "Akagi: Richard Best saw that nobody was attacking the flagship, and went for her with two others. One bomb went through into the hangar. Fuel, bombs and torpedoes did the rest.", "Soryu: Leslie's pilots hit her three times. Her crew was ordered off some 20 minutes later. Captain Ryusaku Yanagimoto stayed."] },
    "Nagumo left the Akagi for the cruiser Nagara at about 10:45. The Americans paid a high price too. Many crews were shot down or ran out of fuel on the way back. Three men picked up by Japanese destroyers, Wesley Osmus, Frank O'Flaherty and Bruno Gaido, were questioned and then murdered.",
    { gallery: [{ src: "midway-akagi.jpg", alt: "Two ships seen through thin cloud from high above, each at the head of a curved white wake", caption: "The Akagi and the destroyer Nowaki turn during the B-17 attack, a few hours before the carrier was hit.", credit: "US Army Air Forces, 57576", url: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_the_Japanese_aircraft_carrier_Akagi_maneuvering_on_4_June_1942_(USAF-57576).jpg" }, { src: "midway-damaged-sbd.jpg", alt: "Sailors gather around a dive bomber on a flight deck. A man in a tight cloth helmet walks in front", caption: "A dive bomber of Richard Best's squadron on the Yorktown at about 11:40 AM. It had been damaged in the attack on the Kaga.", credit: "US Navy, NH 95557", url: "https://commons.wikimedia.org/wiki/File:Douglas_SBD-3_Dauntless_of_VB-6_after_landing_on_USS_Yorktown_(CV-5),_4_June_1942_(NH_95557).jpg" }] },
    { h: "4 June, noon to 3 PM: the Hiryu hits the Yorktown" },
    "The Hiryu, farther north, had not been touched. Yamaguchi struck back at once.",
    { list: ["Just before 11 AM: Michio Kobayashi takes off with 18 dive bombers and six fighters.", "About noon: American fighters shoot down most of them, but seven get through and three bombs hit the Yorktown. She stops. Kobayashi is killed. Fletcher moves to the cruiser Astoria.", "About 2 PM: her crew has put out the fires, and she is moving again.", "About 2:45 PM: Tomonaga arrives with ten torpedo bombers and six fighters. The Yorktown looks so sound that he takes her for another carrier. Thach shoots him down, but two torpedoes hit her. She loses all power and leans over.", "About 3 PM: Captain Elliott Buckmaster orders the crew off."] },
    { gallery: [{ src: "midway-yorktown-burning.jpg", alt: "An aircraft carrier lies still on the sea with smoke pouring from its middle", caption: "The Yorktown burns after the dive bombing attack at about noon.", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Yorktown_(CV-5)_burning_after_the_first_attack_by_Japanese_dive_bombers_during_the_Battle_of_Midway_on_4_June_1942.jpg" }, { src: "midway-yorktown-torpedo.jpg", alt: "A carrier in the distance is struck by a torpedo, under a sky full of black shell bursts", caption: "A torpedo hits the Yorktown in the afternoon, seen from the cruiser Pensacola.", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Yorktown_(CV-5)_is_hit_by_a_torpedo_on_4_June_1942.jpg" }, { src: "midway-yorktown-abandoned.jpg", alt: "A carrier leans to one side with destroyers close by", caption: "The crew leaves the Yorktown, with destroyers standing by.", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Yorktown_(CV-5)_being_abandonded,_4_June_1942.jpg" }] },
    { h: "4 June, 5 PM to midnight: the end of the Hiryu" },
    "One of the Yorktown's scouts found the Hiryu at about 2:30 PM. Gallaher led 24 dive bombers from the Enterprise, 14 of them from the Yorktown. They reached her at about 5 PM and hit her with four bombs. Richard Best and Dusty Kleiss were among them, both for the second time that day.",
    "The Soryu and the Kaga sank in the evening, finished off by Japanese torpedoes. The Soryu took 711 men with her and the Kaga 811. Fletcher passed command to Spruance, who turned east for the night because he did not want to meet battleships in the dark. That was wise, for Yamamoto had ordered Nobutake Kondo's big ships to look for a night battle. On Midway, Benjamin Norris led out the last Marine crews to search for a burning carrier, and did not come back.",
    { gallery: [{ src: "midway-hiryu-burning.jpg", alt: "An aircraft carrier seen from the air, burning from end to end, with the front of its deck torn open", caption: "The Hiryu shortly after sunrise on 5 June 1942, photographed from an aircraft of the small Japanese carrier Hosho.", credit: "Kiyoshi Oniwa, Imperial Japanese Navy, NH 73064", url: "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_Hiryu_burning_on_5_June_1942_(NH_73064).jpg" }] },
    { h: "Friday 5 June: Japan turns back" },
    { list: ["Shortly after midnight: Yamamoto calls off the operation.", "About 2 AM: Takeo Kurita's four cruisers, on their way to shell Midway, turn back. The American submarine Tambor is seen near them. In a sharp turn the Mogami runs into the Mikuma. Both fall behind, trailing oil.", "About 3 AM: the Hiryu's crew is ordered off. Yamaguchi and Captain Tomeo Kaku stay on board.", "5:20 AM: the Akagi is sunk by Japanese destroyers. In all 267 of her men died.", "About 8 AM: Marine bombers from Midway attack the two damaged cruisers. Richard Fleming is killed in a burning aircraft. He is given the Medal of Honor.", "About 9 AM: the Hiryu sinks. Torpedoes had been fired into her at 5:10, but men were still alive below. In all 392 died. A boat with 39 of her men drifts for two weeks before an American ship finds it."] },
    "Spruance chased the retreating fleet all day. In the evening his aircraft found only the destroyer Tanikaze, which dodged every bomb. They came back after dark, and he had the ships' lights switched on so that they could land, in spite of the danger from submarines.",
    { gallery: [{ src: "midway-hiryu-prisoners.jpg", alt: "Exhausted men sit close together on a ship's deck with their heads bowed", caption: "Men of the Hiryu on the American ship Ballard after two weeks in a lifeboat, June 1942.", credit: "US Navy, 80-G-79974", url: "https://commons.wikimedia.org/wiki/File:Survivors_of_Hiryu_USNA_80_G_79974_1.jpg" }] },
    { h: "Saturday 6 June: the Mikuma and the Hammann" },
    "Aircraft from the Hornet and the Enterprise attacked the two cruisers three times. The Mikuma was hit again and again until her own torpedoes blew up, and she sank that evening. About 700 of her men died, and Captain Shakao Sakiyama a few days later. The Mogami escaped, badly damaged, with some 90 dead.",
    "Meanwhile Buckmaster had gone back to the Yorktown with about 170 men to save her. The destroyer Hammann, under Arnold True, lay alongside to give her power. Yahachi Tanabe had been creeping towards them in the submarine I-168 since dawn. At about 1:30 PM he fired four torpedoes. Two hit the Yorktown. One broke the Hammann in half, and she sank in about four minutes. Some 80 of her crew died, many of them when explosions went off under the men in the water. Tanabe was hunted for hours and got away.",
    { gallery: [{ src: "midway-mikuma.jpg", alt: "A wrecked cruiser lies still in the sea with smoke drifting from its broken decks", caption: "The Mikuma on the afternoon of 6 June 1942, photographed from an Enterprise aircraft.", credit: "US Navy, 80-G-457861", url: "https://commons.wikimedia.org/wiki/File:Japanese_cruiser_Mikuma_burning_and_sinking_on_6_June_1942_(80-G-457861).jpg" }, { src: "midway-hammann-survivors.jpg", alt: "Sailors and medical staff crowd a quay beside a ship, with an ambulance in front", caption: "Survivors of the Hammann are brought ashore at Pearl Harbor from the destroyer Benham, 9 June 1942.", credit: "US Navy, 80-G-312064", url: "https://commons.wikimedia.org/wiki/File:Survivors_of_USS_Hammann_(DD-412)_are_brought_ashore_at_Pearl_Harbor_from_USS_Benham_(DD-397),_9_June_1942_(80-G-312064).jpg" }] },
    { h: "Sunday 7 June: the Yorktown sinks" },
    "The Yorktown rolled over and sank at dawn, at about 5 AM Midway time (7 AM by the clocks on the ships). That day Clarence Tinker, the general who commanded the army's aircraft in Hawaii, was reported lost while leading bombers after the Japanese. Spruance had already turned back to refuel, and the battle was over.",
    { gallery: [{ src: "midway-yorktown-sinking.jpg", alt: "The hull of a large ship lies on its side, low in the water, in grey light", caption: "The Yorktown goes down just after dawn on 7 June 1942.", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Yorktown_(CV-5)_sinking,_7_June_1942.jpg" }, { src: "midway-memorial-service.jpg", alt: "Rows of men stand behind a line of bodies covered with American flags on the deck of a boat", caption: "A memorial service at Midway for the men killed in the battle, June 1942.", credit: "US Navy, Library of Congress", url: "https://commons.wikimedia.org/wiki/File:Memorial_service_on_Midway_after_battle_1942.jpg" }] },
    { h: "The cost" },
    { table: [
      ["", "Japan", "United States"],
      ["Killed", "About 3,057", "About 307"],
      ["Carriers sunk", "Akagi, Kaga, Soryu and Hiryu", "Yorktown"],
      ["Other ships sunk", "Heavy cruiser Mikuma", "Destroyer Hammann"],
      ["Aircraft lost", "248", "About 150"]
    ] },
    "Most of Japan's trained carrier pilots survived. The ships and hundreds of skilled mechanics could not be replaced in time. The Japanese public was told of a victory, and the wounded were kept apart so that they could not talk.",
    "The wreck of the Yorktown was found by Robert Ballard in May 1998, about three miles down. The Kaga and the Akagi were found in October 2019, and all three were filmed in detail in September 2023.",
    { h: "The Americans who made their mark" },
    "Names link to a biography where the site has one. Many more served than can be listed here.",
    { table: [
      ["Name", "Post", "What they did"],
      ["Chester Nimitz", "Commander of the Pacific Fleet", "Trusted the codebreakers and set the trap."],
      ["Joseph Rochefort", "Head of Station Hypo", "Found out that Midway was the target."],
      ["Edwin Layton", "Fleet intelligence officer", "Foretold where the carriers would appear."],
      ["Frank Jack Fletcher", "Commander at sea, Yorktown", "Led the American carriers until the evening of 4 June."],
      ["Raymond Spruance", "Commander of the Enterprise and Hornet group", "Launched early, and held back at night."],
      ["Miles Browning", "Spruance's chief of staff", "Pressed for the early attack."],
      ["Elliott Buckmaster", "Captain, Yorktown", "Fought to save his ship."],
      ["Dixie Kiefer", "Second in command, Yorktown", "Helped to get her moving again after the bombs hit."],
      ["George Murray", "Captain, Enterprise", "His ship's aircraft hit three carriers."],
      ["Marc Mitscher", "Captain, Hornet", "Sent his aircraft on a course that missed the enemy."],
      ["Stanhope Ring", "Air group commander, Hornet", "Led that flight. On 6 June he led attacks on the cruisers."],
      ["Wade McClusky", "Air group commander, Enterprise", "Kept searching and found the carriers."],
      ["Richard Best", "Bombing Squadron Six", "Stopped the Akagi."],
      ["Earl Gallaher", "Scouting Squadron Six", "Hit the Kaga and led the attack on the Hiryu."],
      ["Dusty Kleiss", "Scouting Squadron Six", "Credited with hits on three ships."],
      ["Max Leslie", "Bombing Squadron Three", "Led the attack on the Soryu without a bomb of his own."],
      ["John Thach", "Fighting Squadron Three", "Used the Thach Weave in battle."],
      ["John Waldron", "Torpedo Squadron Eight", "Found the enemy and died attacking."],
      ["George Gay", "Torpedo Squadron Eight", "The only one of 30 to survive."],
      ["Eugene Lindsey", "Torpedo Squadron Six", "Flew while injured, and was killed."],
      ["Lance Massey", "Torpedo Squadron Three", "Killed attacking the Hiryu."],
      ["Wesley Osmus", "Torpedo Squadron Three", "Captured and murdered."],
      ["Frank O'Flaherty", "Scouting Squadron Six", "Captured and murdered."],
      ["Bruno Gaido", "Scouting Squadron Six, gunner", "Captured and murdered."],
      ["Cyril Simard", "Naval commander of Midway", "Ran the island's air operations."],
      ["Harold Shannon", "Marine commander on Midway", "Prepared and led the ground defense."],
      ["Floyd Parks", "Marine Fighting Squadron 221", "Killed leading the fighters."],
      ["Marion Carl", "Marine Fighting Squadron 221", "Survived, and became a famous ace."],
      ["Lofton Henderson", "Marine Scout Bombing Squadron 241", "Killed attacking the Hiryu."],
      ["Benjamin Norris", "Marine Scout Bombing Squadron 241", "Took over from Henderson, and was lost that night."],
      ["Richard Fleming", "Marine Scout Bombing Squadron 241", "Given the Medal of Honor after his death."],
      ["Langdon Fieberling", "Torpedo Squadron Eight, on Midway", "Killed leading the first Avengers in combat."],
      ["Bert Earnest", "Torpedo Squadron Eight, on Midway", "Brought back the only Avenger."],
      ["Harry Ferrier", "Torpedo Squadron Eight, radioman", "Survived at 17, wounded in the head."],
      ["Jack Reid", "Catalina pilot", "Sighted the invasion force."],
      ["James Muri", "B-26 pilot, US Army", "Flew along the Akagi's deck."],
      ["Walter Sweeney", "B-17 leader, US Army", "Led the high-level bombing attacks."],
      ["Clarence Tinker", "General, US Army air force in Hawaii", "Lost leading bombers after the battle."],
      ["William Brockman", "Submarine Nautilus", "Drew off the destroyer that led McClusky to the fleet."],
      ["Arnold True", "Destroyer Hammann", "Lost his ship while helping the Yorktown."],
      ["John Ford", "Navy film unit", "Filmed the attack on Midway."]
    ] },
    { h: "The Japanese who made their mark" },
    { table: [
      ["Name", "Post", "What they did"],
      ["Isoroku Yamamoto", "Commander of the Combined Fleet", "Planned the operation, and called it off."],
      ["Matome Ugaki", "Yamamoto's chief of staff", "Helped to direct the operation from the battleship Yamato."],
      ["Chuichi Nagumo", "Commander of the carrier force", "Lost all four of his carriers."],
      ["Ryunosuke Kusaka", "Nagumo's chief of staff", "Was hurt escaping from the Akagi."],
      ["Minoru Genda", "Air staff officer", "Helped to plan the attack on Midway."],
      ["Mitsuo Fuchida", "Air group commander, Akagi", "Ill and unable to fly. Broke both ankles."],
      ["Tamon Yamaguchi", "Commander of the Hiryu and Soryu group", "Crippled the Yorktown, and died on the Hiryu."],
      ["Tomeo Kaku", "Captain, Hiryu", "Went down with his ship."],
      ["Ryusaku Yanagimoto", "Captain, Soryu", "Went down with his ship."],
      ["Jisaku Okada", "Captain, Kaga", "Killed on the bridge."],
      ["Taijiro Aoki", "Captain, Akagi", "Meant to stay with his ship, but was taken off by his men."],
      ["Joichi Tomonaga", "Air leader, Hiryu", "Led the attack on Midway and the torpedo attack on the Yorktown. Killed."],
      ["Michio Kobayashi", "Dive bomber leader, Hiryu", "Led the first attack on the Yorktown. Killed."],
      ["Takashige Egusa", "Dive bomber leader, Soryu", "Wounded on the ship before he could take off."],
      ["Shigeharu Murata", "Torpedo bomber leader, Akagi", "Escaped the burning ship."],
      ["Iyozo Fujita", "Fighter pilot, Soryu", "Credited with ten aircraft, some of them shared."],
      ["Hiroshi Amari", "Scout from the cruiser Tone", "Sent the late report of an American carrier."],
      ["Nobutake Kondo", "Commander of the invasion force", "Turned his ships back on 5 June."],
      ["Takeo Kurita", "Commander of the cruisers", "Lost the Mikuma."],
      ["Shakao Sakiyama", "Captain, Mikuma", "Died of wounds after his ship was sunk."],
      ["Raizo Tanaka", "Escort of the troopships", "His ships were the first to be attacked."],
      ["Yahachi Tanabe", "Submarine I-168", "Sank the Yorktown and the Hammann."]
    ] }
  ],
  sources: ["nhhc-midway", "cincpac-midway", "nhhc-h006-1", "nhhc-h006-2", "nhhc-h006-3", "nhhc-h006-4", "nhhc-h068-2", "nhhc-h072-1", "nhhc-midway-casualties", "usmc-midway-3", "usmc-midway-4", "usni-sinking-carriers", "usni-mitscher-midway", "usni-tanabe", "wiki-midway", "wiki-midway-forces", "wiki-hiryu", "wiki-soryu", "wiki-kaga", "wiki-akagi", "wiki-mikuma", "wiki-hammann", "wiki-yorktown", "wiki-midway-film", "nautilus-midway-wrecks", "wwii-midway", { title: "The Second World War: A Complete History, revised edition (1991), chapter 24, page 330", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "American deaths are given as 307 in most Navy accounts and as 362 by the National WWII Museum. For a long time books said that Nagumo's aircraft were about to take off when the bombs fell. That came from Mitsuo Fuchida, and later research, above all Shattered Sword by Jonathan Parshall and Anthony Tully (2005), has shown that they were still in the hangars. Exact times, the number of hits and the names of the pilots who scored them also differ between accounts. Navy accounts disagree on whether William Richards or Gaylord Propst hit the tanker on the night of 3 June. Martin Gilbert gives higher Japanese losses than the later research used here: 3,500 men and 332 aircraft.",
  related: ["pearl-harbor", "doolittle-raid", "coral-sea", "ultra", "guadalcanal"]
},
{
  id: "treblinka-deportations", date: "1942-07-22", end: "1942-09-21",
  title: "Mass deportations from Warsaw to Treblinka",
  era: "ww2", place: "Poland", topics: ["Holocaust", "Genocide and war crimes"],
  who: "German forces, against the Jews of the Warsaw ghetto.",
  summary: "In two months German forces deported about 265,000 Jews from the Warsaw ghetto to the Treblinka killing centre, and killed about 35,000 inside the ghetto.",
  why: "It was part of the plan to murder all the Jews of occupied Poland.",
  result: "Treblinka was one of five killing centres, with Chelmno, Belzec, Sobibor and Auschwitz-Birkenau. About 2.7 million Jews were murdered in them.",
  sources: ["ushmm-warsaw", "ushmm-intro", { title: "The Second World War: A Complete History, revised edition (1991), chapter 25, pages 343 to 344", publisher: "Martin Gilbert" }], check: "checked", related: ["warsaw-ghetto", "wannsee", "belzec-begins", "ghetto-uprising", "treblinka-uprising"]
},
{
  id: "guadalcanal", date: "1942-08-07", end: "1943-02",
  title: "The Guadalcanal campaign",
  era: "ww2", place: "Pacific", topics: ["Battle", "Naval"],
  who: "U.S. Marines and other Allied forces, against Japan.",
  summary: "U.S. Marines landed to capture a Japanese airfield and held it through six months of fighting on land, at sea and in the air.",
  why: "The airfield threatened the sea route between America and Australia.",
  result: "Japan withdrew after losing about 31,000 men. The Allies lost about 7,100. It was the first major Allied land offensive against Japan.",
  more: ["The largest Japanese attack on the airfield began on the night of 24 October 1942. John Basilone, a machine gunner of the 7th Marines, earned the Medal of Honor in that fighting.", "On 27 September 1942 Coast Guard signalman Douglas Munro led a group of Higgins boats in to rescue nearly 500 Marines who were cut off at Point Cruz. He put his own boat between them and the Japanese guns and was killed as the last men got away."],
  sources: [{"title": "The Legend of Suicide Charley (Marine Corps History, Summer 2017)", "publisher": "Marine Corps University Press", "url": "https://www.usmcu.edu/Outreach/Marine-Corps-University-Press/MCH/Marine-Corps-History-Summer-2017/The-Legend-of-Suicide-Charley/"}, "hb-munro", "wwii-guadalcanal", { title: "The Second World War: A Complete History, revised edition (1991), chapters 26 and 29, pages 350 and 391", publisher: "Martin Gilbert" }], check: "checked", related: ["new-guinea-1942", "higgins-ramp-test", "tarawa", "naval-battle-guadalcanal", "stalingrad", "midway", "leyte"]
},
{
  id: "stephen-hopkins", date: "1942-09-27",
  title: "The Stephen Hopkins sinks a German raider",
  era: "ww2", place: "South Atlantic", topics: ["Battle", "Naval"],
  who: "Captain Paul Buck, the merchant crew and the navy gunners of the American Liberty ship Stephen Hopkins, against the German raider Stier under Horst Gerlach and her supply ship Tannenfels.",
  summary: "The cargo ship was sailing empty from Cape Town to Suriname when she met the two German ships at close range in rain and mist. Told to stop, she turned away and fought with one 4-inch gun and some machine guns. In about half an hour both she and the raider were wrecks, and both sank.",
  why: "Stier, a converted merchant ship with six 15 cm guns, hunted lone cargo ships far from the convoys. She was drifting beside her supply ship when the Stephen Hopkins came out of the mist. Buck chose to fight instead of giving up his ship.",
  result: "Only 15 of the Stephen Hopkins' crew lived. Stier could not be saved and her own men scuttled her. Nearly all of them were taken to France by the Tannenfels. No other American merchant ship sank a German surface warship in the war.",
  more: [
    { h: "The gun at the stern" },
    "The navy gunners were led by Lieutenant Kenneth Willett, who was badly wounded at the start and kept directing the fire. When gunners fell, merchant seamen took their places. The last to fire was a cadet of 18, Edwin O'Hara, who found the gun deserted and fired its five remaining shells alone. The raider had been hit 35 times.",
    { h: "Thirty-one days in a boat" },
    "One lifeboat got away with 19 men. The second engineer, George Cronk, sailed it about 2,200 miles west with little food or water. Four men died on the way. The other 15 landed on the coast of Brazil on 27 October 1942.",
    "Buck, O'Hara, Cronk and three others received the Merchant Marine Distinguished Service Medal, and Willett the Navy Cross. The ship herself was later given the government's Gallant Ship Award."
  ],
  ships: { "de-stier": ["German raider [Stier] under"] },
  sources: ["marad-hopkins", "usmm-hopkins", "ah-hopkins", "usni-hopkins", "danfs-willett", "wiki-hopkins", "wiki-stier"], check: "checked",
  uncertain: "The number aboard the Stephen Hopkins is given as anything from 55 to 60, and the dead as 42 to 45. Accounts give two or three German dead. The hour of the fight and the distance between the ships also differ. No free photo of the Stephen Hopkins was found, so another Liberty ship is shown.",
  related: ["liberty-ships", "drumbeat", "battle-of-the-atlantic"]
},
{
  id: "el-alamein", date: "1942-10-23", end: "1943-05-13",
  title: "El Alamein and victory in North Africa",
  era: "ww2", place: "North Africa", topics: ["Battle", "Turning point"],
  who: "Montgomery's Eighth Army and the American and British troops who landed in the west, against German and Italian forces.",
  summary: "Montgomery's Eighth Army broke through German and Italian lines at El Alamein in Egypt. In November American and British troops landed in Morocco and Algeria. Trapped between them, the Axis forces surrendered in Tunisia in May 1943.",
  why: "Both sides wanted control of the Mediterranean, the Suez Canal and the route to Middle Eastern oil.",
  result: "Africa was cleared of Axis troops and the way to Italy was open.",
  sources: ["iwm-africa", "wwii-italy", { title: "The Second World War: A Complete History, revised edition (1991), chapters 27 and 31, pages 371 to 372 and 426 to 427", publisher: "Martin Gilbert" }], check: "checked", related: ["operation-torch", "kasserine", "italy-surrenders"]
},
{
  id: "stalingrad", date: "1942-08", end: "1943-02-02",
  title: "The Battle of Stalingrad",
  era: "ww2", place: "Eastern Front", topics: ["Battle", "Turning point"],
  who: "The German 6th Army, against the Red Army.",
  summary: "German troops fought house by house for the city on the Volga. On 19 November the Red Army attacked the weak flanks and surrounded the German 6th Army, whose survivors surrendered by 2 February. Lydia Litvyak, a woman fighter pilot, won her first air combats over the city. Marina Raskova, who had formed the women's air regiments, died in a crash on her way to this front.",
  why: "Germany was driving toward the oil of the Caucasus, and the city named after Stalin became a test of will.",
  result: "Germany never recovered the advantage in the east.",
  sources: ["sa-litvyak-enc", "sa-pennington", "ushmm-eastern", "wwii-eastern", { title: "The Second World War: A Complete History, revised edition (1991), chapters 28 and 29, pages 381 and 398", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Casualty figures are not comparable between sources. The National WWII Museum gives 850,000 Axis and 750,000 Soviet casualties. Many Russian sources give over a million Soviet casualties. Martin Gilbert says that 284,000 German soldiers were caught in the pocket, 160,000 were killed there and about 90,000 were taken prisoner.",
  related: ["guadalcanal", "kharkov-1943", "moscow-1941", "kursk"]
},
{
  id: "casablanca", date: "1943-01",
  title: "The Casablanca Conference",
  era: "ww2", place: "North Africa", topics: ["Diplomacy"],
  who: "Roosevelt and Churchill.",
  summary: "Roosevelt and Churchill agreed to fight on until the Axis powers surrendered unconditionally.",
  why: "They wanted to reassure Stalin that they would not make a separate peace, and to avoid the ambiguity of 1918.",
  result: "It ruled out a negotiated end to the war. Germany would be occupied and its leaders could be put on trial.",
  sources: ["state-conferences", { title: "The Second World War: A Complete History, revised edition (1991), chapter 29, page 392", publisher: "Martin Gilbert" }], check: "checked", related: ["operation-torch", "armistice", "tehran", "ve-day"]
},
{
  id: "ghetto-uprising", date: "1943-04-19", end: "1943-05-16",
  title: "The Warsaw Ghetto Uprising",
  era: "ww2", place: "Poland", topics: ["Holocaust", "Resistance"],
  who: "About 700 poorly armed Jewish fighters, against German forces.",
  summary: "When German forces came to empty the ghetto, about 700 poorly armed Jewish fighters resisted for almost a month.",
  why: "By then the people left in the ghetto knew that deportation meant death.",
  result: "At least 7,000 Jews died in the fighting or in hiding, and about 42,000 were deported. It was the largest Jewish uprising of the war.",
  sources: ["ushmm-warsaw", { title: "The Second World War: A Complete History, revised edition (1991), chapter 31, pages 421 and 428", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Martin Gilbert counts 1,200 Jewish fighters and dates the start to 18 April.", related: ["treblinka-deportations", "warsaw-uprising", "posen-speech"]
},
{
  id: "kursk", date: "1943-07-05", end: "1943-08-23",
  title: "The Battle of Kursk",
  era: "ww2", place: "Eastern Front", topics: ["Battle"],
  who: "The German army, against the Red Army.",
  summary: "In one of the largest tank battles in history, Germany attacked a bulge in the Soviet line. The Red Army was waiting behind deep defences, then counter-attacked. Ivan Kozhedub, who became the highest-scoring Allied fighter pilot, won his first air victory here on 6 July.",
  why: "Hitler wanted to regain the initiative after Stalingrad. Soviet intelligence knew that the attack was coming.",
  result: "It was Germany's last big offensive in the east. Soviet forces reached Kyiv on 6 November.",
  sources: ["sa-kozhedub", "msu-kursk", "ushmm-dates", { title: "The Second World War: A Complete History, revised edition (1991), chapters 32 and 34, pages 441 to 442 and 473", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Tank numbers and losses vary a great deal between sources. Martin Gilbert gives six thousand tanks in all.", related: ["kharkov-1943", "stalingrad", "bagration"]
},
{
  id: "italy-surrenders", date: "1943-07-10", end: "1943-10-13",
  title: "Invasion of Sicily and Italy's surrender",
  era: "ww2", place: "Italy", topics: ["Battle", "Diplomacy"],
  who: "The Allies, Italy and Germany. Mussolini lost power along the way.",
  summary: "The Allies landed in Sicily on the night of 9 to 10 July. Mussolini was removed on 25 July, and Italy's surrender was announced on 8 September.",
  why: "Italy was the weakest Axis power, and its people were tired of war.",
  result: "Germany occupied most of Italy and rescued Mussolini to lead a puppet state. Italy declared war on Germany in October, and hard fighting went on until 1945.",
  sources: ["wwii-italy", { title: "The Second World War: A Complete History, revised edition (1991), chapters 32 and 33, pages 442, 446 and 467", publisher: "Martin Gilbert" }], check: "checked", related: ["sicily-airborne", "el-alamein", "fall-of-mussolini", "gran-sasso-raid", "d-day"]
},
{
  "era": "ww2",
  "check": "checked",
  "id": "sicily-airborne",
  "date": "1943-07-09",
  "end": "1943-07-14",
  "title": "The airborne drop on Sicily, and planes shot down by their own side",
  "place": "Italy",
  "topics": ["Battle","Air war"],
  "who": "The American 82nd Airborne Division under Matthew Ridgway, with James Gavin's 505th Regiment first and Reuben Tucker's 504th two nights later, against German and Italian troops near Gela.",
  "summary": "The 82nd Airborne Division made its first combat jumps to shield the American landing in Sicily. Wind and darkness scattered the first drop over some 50 miles. Two nights later Allied guns on ships and on shore fired on the planes of the second, and 23 of 144 were lost.",
  "why": "The troops landing at Gela needed a screen against a counterattack, above all by the Hermann Göring Division. The second drop was to bring quick reinforcements.",
  "result": "The scattered men still held up German and Italian columns, and the beaches held. The second drop cost the 504th Regiment 229 men and the transport crews 90. The Allies set up boards to find out why, and the use of large airborne forces was put in doubt for a time.",
  "more": [
    {"h":"The first night"},
    "Gavin's regiment flew from Tunisia on the evening of 9 July in strong wind. Most crews had never flown in combat. Some men came down near Avola and Pachino, far to the east. Arthur Gorham gathered about a hundred men of his battalion near the road junction that the whole regiment was to have taken, and blocked the way to the beach with them. He was killed on 12 July, attacking a tank with a bazooka.",
    {"h":"Biazza Ridge"},
    "On 11 July Gavin found part of the Hermann Göring Division on a ridge beside the road from Vittoria to Gela. He attacked with 200 to 300 men and held the ridge all day against tanks. 43 Americans were killed there and 100 wounded.",
    {"h":"The night of 11 July"},
    "Ridgway had asked for word to go to every gun crew. Some units said later that it never reached them. German aircraft had bombed the fleet that evening. The first planes passed safely. Then one gun opened fire and others followed. Six planes were shot down before the men in them could jump. Eight turned back with their loads.",
    {"table":[["The second drop, 11 July 1943","Number"],["Transport planes sent","144"],["Lost","23"],["Badly damaged","37"],["504th Regiment, dead","81"],["504th Regiment, wounded","132"],["504th Regiment, missing","16"],["Aircrew, dead","7"],["Aircrew, wounded","30"],["Aircrew, missing","53"]]}
  ],
  "sources": ["air-sicily9","air-med","air-82-italy"],
  "uncertain": "No single cause was ever established. Senior officers blamed the gunners, the route and the planning in turn. The Army history counts 229 casualties in the regiment. An Air Force study speaks of more than 400 in that flight. Sources differ on the day of Gorham's death, between 11 and 14 July. A man who was with him remembered the 12th.",
  "related": ["italy-surrenders","airborne-normandy"]
},
{
  id: "fall-of-mussolini", date: "1943-07-24", end: "1943-07-25",
  title: "The fall of Mussolini",
  era: "ww2", place: "Rome", topics: ["Turning point", "Revolution and politics"],
  who: "Mussolini, Dino Grandi and the Fascist Grand Council, King Victor Emmanuel III, and Marshal Pietro Badoglio.",
  summary: "The Grand Council of Fascism voted 19 to 8 for a motion against Mussolini. The next afternoon King Victor Emmanuel III dismissed him and had him arrested. Marshal Pietro Badoglio took over the government.",
  why: "North Africa was lost, the Allies were in Sicily, and American bombers had struck Rome on 19 July. Dino Grandi and other Fascist leaders wanted the king to take back command. The king and the army command had plans of their own to remove Mussolini.",
  result: "Almost twenty-one years of Fascist government ended in a day. Badoglio said that the war would continue while he sought terms with the Allies, and Germany moved troops into Italy.",
  sources: ["wwii-italy", "ushmm-italy", "history-duce-falls", "wiki-25-luglio", { title: "The Second World War: A Complete History, revised edition (1991), chapter 32, page 446", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "How much the king knew of Grandi's plan, and how many council members understood what they were voting for, is still debated.",
  related: ["march-on-rome", "italy-surrenders", "gran-sasso-raid", "verona-trial"]
},
{
  id: "gran-sasso-raid", date: "1943-09-12",
  title: "German paratroopers free Mussolini",
  era: "ww2", place: "Gran Sasso, Italy", topics: ["Air war", "Revolution and politics"],
  who: "German paratroopers and SS men, Otto Skorzeny among them, and Mussolini, whom they freed.",
  summary: "German gliders landed beside the mountain hotel where Mussolini was held and freed him within minutes. A small plane flew him out, and two days later he met Hitler.",
  why: "Italy's armistice with the Allies had been announced four days earlier. Hitler wanted his ally back, and a Fascist government in the part of Italy that Germany held.",
  result: "Mussolini became head of the Italian Social Republic, a German puppet state in the north and centre of Italy. Nazi propaganda made Otto Skorzeny famous for the raid.",
  sources: ["wwii-italy", "arsof-eiche", "wfn-oak", "wiki-gran-sasso", "wiki-rsi", { title: "The Second World War: A Complete History, revised edition (1991), chapter 33, page 461", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Who deserves the credit is disputed. A U.S. Army history gives the leading part to Skorzeny. Other accounts say that Major Harald Mors planned the raid and that paratroopers, not the SS, did most of the work.",
  related: ["fall-of-mussolini", "italy-surrenders", "verona-trial", "mussolini-killed"]
},
{
  id: "moscow-declaration", date: "1943-10", end: "1943-11-01",
  title: "The Moscow Declaration on atrocities",
  era: "ww2", place: "Moscow", topics: ["Diplomacy", "War crimes trials"],
  who: "Roosevelt, Churchill and Stalin.",
  summary: "Roosevelt, Churchill and Stalin warned that Germans guilty of atrocities would be sent back to the countries where they had committed them. The major criminals would be punished by joint decision of the Allies.",
  why: "News of mass murder in occupied Europe was mounting, and governments in exile demanded justice.",
  result: "It was the first step on the road to Nuremberg.",
  sources: ["moscow-text"], check: "open", related: ["london-charter"]
},
{
 "id": "tarawa",
 "date": "1943-11-20",
 "end": "1943-11-23",
 "title": "The Battle of Tarawa",
 "era": "ww2",
 "place": "Pacific",
 "topics": [
  "Battle",
  "Naval"
 ],
 "who": "The US 2nd Marine Division under Julian Smith, with David Shoup in command ashore and Holland Smith over the whole landing force, against the Japanese garrison of Keiji Shibazaki.",
 "summary": "Marines landed on the small island of Betio in Tarawa Atoll. The tide stayed low and the Higgins boats could not cross the reef. Most men of the later waves waded hundreds of yards to the beach under fire. They took the island in about 76 hours.",
 "why": "The Gilbert Islands were the first step of the American advance across the central Pacific. An airfield there would support the next landings, in the Marshall Islands.",
 "result": "The Navy counts 1,009 Marines killed and 2,101 wounded. Of the garrison 4,690 died, and only 17 soldiers and 129 laborers were captured. The losses shocked the American public. Later landings had longer bombardments and more tracked, armored landing vehicles.",
 "more": [
  {
   "h": "The reef"
  },
  "A loaded Higgins boat needed about four feet of water. Major F. Holland, a New Zealander who had spent 15 years in those waters, warned that there would not be three. Shoup told his men that they had an even chance of having to wade.",
  "The first three waves rode in 87 tracked landing vehicles, which could climb over the coral. Behind them the boats ran aground on the reef. One company that had to wade lost 35 percent of its men. Of about 5,000 Marines who landed on the first day, some 1,500 were dead, wounded or missing by night.",
  "Shoup, wounded as he came ashore, led the fight from the beach and received the Medal of Honor."
 ],
 "sources": [
  "hb-tarawa-navy",
  "hb-tarawa-reef",
  "hb-tarawa-usni",
  "hb-coral",
  "hb-tarawa-wiki"
 ],
 "check": "checked",
 "uncertain": "Counts of the American dead differ slightly. One breakdown gives 894 killed in action and 84 who died of wounds later. The size of the garrison is given as anything from 4,500 to about 5,000, with the Korean laborers counted in different ways.",
 "related": [
  "higgins-ramp-test",
  "guadalcanal",
  "iwo-jima",
  "d-day"
 ]
},
{
  id: "tehran", date: "1943-11",
  title: "The Tehran Conference",
  era: "ww2", place: "Middle East", topics: ["Diplomacy"],
  who: "Roosevelt, Churchill and Stalin.",
  summary: "Roosevelt, Churchill and Stalin met together for the first time and confirmed plans to invade France in 1944.",
  why: "Stalin had long demanded a second front to take pressure off the Red Army.",
  result: "Stalin promised to join the war against Japan later on.",
  sources: ["state-conferences", { title: "The Second World War: A Complete History, revised edition (1991), chapter 34, page 478", publisher: "Martin Gilbert" }], check: "checked", uncertain: "It ran from late November into 1 December. The exact dates still need a source.", related: ["casablanca", "d-day", "yalta"]
},
{
  id: "verona-trial", date: "1944-01-08", end: "1944-01-11",
  title: "The Verona trial",
  era: "ww2", place: "Verona, Italy", topics: ["Revolution and politics"],
  who: "Mussolini's new state, against 19 Fascist leaders, including Galeazzo Ciano and Marshal Emilio De Bono.",
  summary: "Mussolini's new state tried the 19 Fascist leaders who had voted against him. Five were shot on 11 January, including his son-in-law Galeazzo Ciano and Marshal Emilio De Bono.",
  why: "Mussolini's German backers and the hard-line Fascists around him wanted the men of July 1943 punished as traitors.",
  result: "Of the six men in custody only Tullio Cianetti, who had withdrawn his vote, was spared. The other 13 were tried in their absence. Ciano's diaries reached Switzerland and were later published.",
  sources: ["wiki-verona", "wiki-ciano", "wiki-rsi", { title: "The Second World War: A Complete History, revised edition (1991), chapter 35, page 488", publisher: "Martin Gilbert" }], check: "partly",
  uncertain: "The five executions on 11 January match Martin Gilbert. The other dates and sentences were compared with Wikipedia only. Its pages disagree on Cianetti's sentence: one says 30 years, another life.",
  related: ["fall-of-mussolini", "gran-sasso-raid", "mussolini-killed"]
},
{
  id: "hungary-deportations", date: "1944-05-15", end: "1944-07-09",
  title: "Deportation of the Jews of Hungary",
  era: "ww2", place: "Hungary", topics: ["Holocaust", "Genocide and war crimes"],
  who: "Hungarian and German authorities, with Adolf Eichmann as organizer, against the Jews of Hungary. Raoul Wallenberg helped to save thousands.",
  summary: "Hungarian and German authorities deported about 440,000 Jews in less than two months, most of them to Auschwitz.",
  why: "Germany had occupied Hungary in March, and sent Adolf Eichmann to organize the deportations.",
  result: "Most were murdered on arrival. Hungary's regent, Horthy, ordered a halt on 7 July under international pressure. Raoul Wallenberg reached Budapest days later and helped to save thousands.",
  sources: ["ushmm-dates", "ushmm-1944", { title: "The Second World War: A Complete History, revised edition (1991), chapters 36 and 39, pages 509 and 550", publisher: "Martin Gilbert" }], check: "checked", related: ["wannsee", "vrba-wetzler", "auschwitz-liberated"]
},
{
  id: "overlord", date: "1944-06-06", end: "1944-08",
  title: "Operation Overlord: the campaign to free Normandy",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Naval", "Air war", "Intelligence", "Turning point"],
  who: "The Allied armies under Dwight D. Eisenhower, with Bernard Montgomery leading on land, against the German army in France.",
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
  sources: ["wwii-overlord", "iwm-falaise", "nam-normandy", "cdm-normandy", "cdm-civilians", "iwm-dday", "iwm-ddaywhy", { title: "The Second World War: A Complete History, revised edition (1991), chapters 38, 39 and 40, pages 534, 548, 561 and 566", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Sources do not agree on when the battle ended. French government pages give 19 or 23 August, others use the liberation of Paris on 25 August or the end of the month. They also differ by a day or so on Cherbourg and Caen. German losses are estimates.",
  related: ["d-day", "airborne-normandy", "pointe-du-hoc", "mulberry-storm", "cherbourg-1944", "battle-of-caen", "saint-lo", "operation-cobra", "mortain", "falaise-pocket", "operation-dragoon", "battle-for-brest", "tehran", "bagration", "paris-liberated", "bulge"]
},
{
  id: "d-day", date: "1944-06-06",
  title: "D-Day: the Allies land in Normandy",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Naval", "Air war", "Turning point"],
  who: "More than 150,000 Allied troops, against the German army.",
  summary: "More than 150,000 Allied troops landed on five beaches and by parachute in the largest seaborne invasion ever.",
  why: "Defeating Germany meant liberating Western Europe. Elaborate deception made the Germans expect the main attack at Calais.",
  result: "Germany now had to fight major campaigns in France, Italy and the east at once. Paris was free by late August.",
  sources: ["iwm-dday", "ushmm-dates", { title: "The Second World War: A Complete History, revised edition (1991), chapter 38, page 534", publisher: "Martin Gilbert" }], check: "checked", related: ["overlord", "higgins-ramp-test", "airborne-normandy", "pointe-du-hoc", "ardenne-abbey", "tehran", "paris-liberated", "bagration"]
},
{
  id: "airborne-normandy", date: "1944-06-06",
  title: "Airborne landings in Normandy",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Air war"],
  who: "The British 6th Airborne Division under Richard Gale and the American 82nd and 101st Airborne Divisions under Matthew Ridgway and Maxwell Taylor, against German troops behind the coast.",
  summary: "In the first hours of D-Day about 23,400 men landed by parachute and glider at both ends of the invasion coast. They took bridges, causeways and a gun battery before the first boats reached the beaches.",
  why: "The beaches could be cut off from inland. The airborne troops were to hold the crossings of the Orne in the east and the causeways behind Utah Beach in the west, and to slow any counterattack.",
  result: "Most of the main targets were taken, though the drops were badly scattered. The Americans had 2,499 casualties that day. The British division held the ground east of the Orne until August.",
  more: [
    { h: "Pegasus Bridge" },
    "Three gliders came down just after midnight beside the canal bridge at Bénouville, the nearest within yards of it. John Howard's company took the bridge in about ten minutes and the Orne bridge next to it soon after. They held both until help came. Lord Lovat's commandos arrived from Sword Beach shortly after one in the afternoon with Bill Millin playing the pipes.",
    { h: "The Merville battery" },
    "Terence Otway's battalion was to have about 640 men for the attack on the Merville battery. By ten to three in the morning he had found about 150, and he went ahead with them. They took the four gun shelters at the cost of nearly half their number. The guns were smaller than expected, old Czech pieces of 100 mm.",
    { h: "Sainte-Mère-Église and La Fière" },
    "The American drop was spread over the countryside by cloud and gunfire. Of the three parachute regiments of the 82nd only the 505th came down near its zone. It took Sainte-Mère-Église shortly after four. Lieutenant Turner Turnbull and about 40 men held a roadblock north of the town for hours. At the little bridge of La Fière the fight for the causeway over the flooded Merderet went on for days. Fifteen of the division's sixteen battalion commanders were killed or wounded."
  ],
  sources: ["nor-wwii-air", "nor-wwii-dday", "nor-paradata-merville", "nor-merville", "nor-cdm-pegasus", "nor-abmc-utah", { title: "The Second World War: A Complete History, revised edition (1991), chapter 38, page 534", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Figures for the airborne force differ. The National WWII Museum gives 23,400 men, the Imperial War Museums and Martin Gilbert about 18,000 parachutists. The minutes at Pegasus Bridge come from later accounts.",
  related: ["la-fiere", "carentan", "sicily-airborne", "d-day", "overlord", "pointe-du-hoc"]
},
{
  "era": "ww2",
  "check": "checked",
  "id": "la-fiere",
  "date": "1944-06-06",
  "end": "1944-06-09",
  "title": "The bridge and causeway at La Fière",
  "place": "Western Europe",
  "topics": ["Battle"],
  "who": "The American 82nd Airborne Division under Matthew Ridgway and James Gavin, against the German 91st Division.",
  "summary": "Paratroopers took a small bridge over the flooded Merderet west of Sainte-Mère-Église on D-Day, lost the far bank and fought four days to win it back. On 9 June glider infantry crossed the narrow causeway on foot, in daylight, into machine gun fire.",
  "why": "The road from Utah Beach to the west of the peninsula ran over the bridge. Whoever held it could stop a German attack on the beach, or the American way out.",
  "result": "The Americans held a bridgehead on the west bank by the evening of 9 June and linked up with men who had been cut off there since D-Day. The push to cut off Cherbourg went over the Merderet.",
  "more": [
    {"h":"Held and lost"},
    "On 6 June paratroopers of several regiments took the manor at the bridge. A small group was on the western bank for a while. German infantry with old French tanks drove it off, came over the causeway and was stopped at the bridge.",
    {"h":"The isolated men"},
    "Groups of the 507th and 508th Regiments were cut off west of the river. Thomas Shanley's men held out on Hill 30 without supplies or doctors. They were not fully relieved until 10 June.",
    {"h":"Charles DeGlopper"},
    "In the night of 8 June a battalion of the 325th Glider Infantry crossed farther north and attacked toward the causeway. At dawn Charles DeGlopper's platoon was cut off. He stood up in the open with his automatic rifle and fired so that the others could get away. He was hit, went on firing, was hit again, and died there. He received the Medal of Honor.",
    {"h":"Across the causeway"},
    "Gavin ordered a direct attack. At 10:45 on 9 June, after fifteen minutes of shelling, the 3rd Battalion of the 325th ran out on to the 500 yards of open road. Only a few men under Captain John Sauls got over in the first rush. Others lay down along the banks, and a tank on a mine blocked the way. More companies followed and a company of the 507th broke the deadlock."
  ],
  "sources": [
    "air-utah2",
    "air-utah7",
    "air-82-normandy",
    "air-fiere",
    "air-moh82",
    {"title":"Charles N. DeGlopper","publisher":"Wikipedia","url":"https://en.wikipedia.org/wiki/Charles_N._DeGlopper"}
  ],
  "uncertain": "HistoryNet gives the American loss at La Fière as 60 killed and 529 wounded, captured or missing. The Army's history of the campaign gives no total.",
  "related": ["airborne-normandy","carentan","cherbourg-1944","d-day"]
},
{
  "era": "ww2",
  "check": "checked",
  "id": "carentan",
  "date": "1944-06-10",
  "end": "1944-06-13",
  "title": "Robert Cole's charge and the battle of Carentan",
  "place": "Western Europe",
  "topics": ["Battle"],
  "who": "The American 101st Airborne Division under Maxwell Taylor, against the German 6th Parachute Regiment and then the 17th SS Panzergrenadier Division.",
  "summary": "The 101st fought its way down a bare causeway to the town of Carentan. On 11 June Robert Cole led a charge with fixed bayonets to break the last German line in front of it. The town fell the next day.",
  "why": "Carentan lay between Utah and Omaha beaches. Until it was taken, the two American landings could not join.",
  "result": "The 506th Regiment and glider infantry met in the town on the morning of 12 June. An SS counterattack got within 500 yards on the 13th, until tanks of the American 2nd Armored Division drove it back. The two beachheads became one.",
  "more": [
    {"h":"The causeway"},
    "The road from the north ran over four bridges, with marsh and water on both sides. Engineers could not repair a gap in time, so Cole and three men laid a footbridge over it themselves. One company that started with about 80 men had 23 left by the night of 10 June, after shells, machine guns and an air attack.",
    {"h":"The bayonets"},
    "At 6:15 on 11 June Cole blew a whistle and ran at the hedgerows behind a smoke screen. In the noise few had understood the order. About 20 men followed at first, and about 50 more came on with Major John Stopka. They took the farm and the hedges behind it.",
    "Around noon Anthony McAuliffe asked the Germans for a truce to bring in the wounded. It was refused, and their heaviest fire of the day began. By eight in the evening the Germans had drawn back. The battalion was worn out, and another regiment had to take the town.",
    "Cole received the Medal of Honor. He did not live to wear it. A German rifleman killed him at Best in the Netherlands on 18 September 1944."
  ],
  "sources": [
    "air-utah5",
    "air-101-normandy",
    {"title":"Robert G. Cole","publisher":"Wikipedia","url":"https://en.wikipedia.org/wiki/Robert_G._Cole"}
  ],
  "uncertain": "Wikipedia says that 130 of Cole's 265 men were lost in the charge. The Army's history gives no total for it.",
  "related": ["airborne-normandy","la-fiere","d-day","hells-highway"]
},
{
  id: "pointe-du-hoc", date: "1944-06-06", end: "1944-06-08",
  title: "Rangers climb Pointe du Hoc",
  era: "ww2", place: "Western Europe", topics: ["Battle"],
  who: "About 225 men of the US 2nd Ranger Battalion under James Earl Rudder, against the German garrison of the battery.",
  summary: "American Rangers climbed a cliff about 100 feet high under fire to destroy a German gun battery between Utah and Omaha beaches. Then they held the point for two days against counterattacks.",
  why: "Planners believed that the battery's 155 mm guns could reach both American beaches and the ships offshore.",
  result: "The guns had been moved off the point. Leonard Lomell and Jack Kuhn found five of them in a lane inland and wrecked them. When relief broke through on 8 June, about 90 of the Rangers could still fight.",
  more: [
    { h: "The climb" },
    "The boats steered for the wrong point at first and landed about forty minutes late. The Germans were awake again after the bombardment. The Rangers fired ropes with grapnels over the edge, fitted ladders together and cut handholds. The first men were on top within minutes.",
    { h: "The missing guns" },
    "The gun positions held only beams of wood. Patrols went on to the coast road. About nine o'clock Lomell and Kuhn followed tracks down a lane between hedges and found the guns under camouflage nets, with ammunition ready and nobody beside them. They put them out of action with thermite grenades.",
    { h: "The place now" },
    "The cratered ground has been a memorial since the war and is in the care of the American Battle Monuments Commission. The sea is undercutting the cliff. The path along the edge closed in March 2023 and the platform on the bunker that November. Repairs began in February 2026 and should end in the middle of 2027."
  ],
  sources: ["nor-smallunit", "nor-abmc-hoc", "nor-abmc-hocnow", "nor-abmc-hocfix"], check: "checked",
  uncertain: "Accounts differ on how many guns the battery had and on whether the planners knew that they had been moved.",
  related: ["d-day", "airborne-normandy", "overlord"]
},
{
  id: "ardenne-abbey", date: "1944-06-07", end: "1944-06-17",
  title: "Canadian prisoners murdered in Normandy",
  era: "ww2", place: "Western Europe", topics: ["Genocide and war crimes"],
  who: "Soldiers of the 12th SS Panzer Division Hitler Youth, among them the regiment of Kurt Meyer. The victims were Canadian and some British prisoners of war.",
  summary: "In the days after D-Day men of an SS division shot captured Canadian soldiers at the Abbaye d'Ardenne, the Château d'Audrieu and other places near Caen. Up to 156 Canadian prisoners were killed in Normandy.",
  why: "The division was led by officers from the war in the east, where killing prisoners was common. Its soldiers were mostly teenagers brought up in the Hitler Youth. Kurt Meyer was heard to ask what should be done with prisoners who only ate the Germans' rations.",
  result: "Meyer was the only senior officer tried for the killings by Canada. He was sentenced to death in December 1945. The sentence was commuted to life, and he was released on 7 September 1954.",
  more: [
    { h: "The abbey" },
    "Meyer used the old abbey outside Caen as his command post. On the evening of 7 June and the next day 18 prisoners were led one by one into the garden and killed. Two more died there on 17 June. The family who lived at the abbey found the graves the following winter and spring.",
    { h: "Audrieu, Authie and Buron" },
    "At the Château d'Audrieu 45 Canadian prisoners were shot. Others were killed in the villages of Authie and Buron on 7 June, in the streets and in the houses. Martin Gilbert counts 34 there. On 17 June seven more were questioned and shot at Mouen.",
    { h: "Memory" },
    "A memorial in the abbey garden was dedicated on 6 June 1984. Canadian visitors leave flags and photographs there."
  ],
  sources: ["nor-tce-murders", "nor-vac-ardenne", { title: "The Second World War: A Complete History, revised edition (1991), chapter 38, pages 535 and 542", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "The total is given as up to 156. Not every killing could be tied to a named officer, and Meyer denied that he had given an order.",
  related: ["d-day", "battle-of-caen", "overlord", "oradour"]
},
{
  id: "villers-bocage", date: "1944-06-13",
  title: "Villers-Bocage",
  era: "ww2", place: "Western Europe", topics: ["Battle"],
  who: "A column of the British 7th Armoured Division, against Tiger tanks of a heavy SS battalion, one of them commanded by Michael Wittmann.",
  summary: "A British force slipped through a gap west of Caen and reached the small town of Villers-Bocage. German Tiger tanks caught it strung out along the road and destroyed its leading part.",
  why: "Montgomery hoped to get around Caen, since it could not be taken from the front. The Germans saw the same gap and were sending tanks to close it.",
  result: "The British pulled back, and the chance to take Caen from behind was gone. The fight for the city went on for five more weeks. Allied bombers wrecked Villers-Bocage on 30 June.",
  more: [
    "A British Ministry of Defence history says that 13 Tigers destroyed 53 vehicles in two hours and that four Tigers were lost. The Imperial War Museums credit Wittmann's tank with ten tanks and 18 carriers. German propaganda made him a star, and his part has been told larger than it was ever since."
  ],
  sources: ["nor-mod-caen", { title: "Michael Wittmann", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Michael_Wittmann" }], check: "checked",
  uncertain: "The number of vehicles that Wittmann himself destroyed differs from source to source.",
  related: ["battle-of-caen", "overlord", "d-day"]
},
{
  id: "mulberry-storm", date: "1944-06-19", end: "1944-06-22",
  title: "The great storm and the Mulberry harbors",
  era: "ww2", place: "Western Europe", topics: ["Naval", "Technology"],
  who: "Allied sailors, engineers and dock troops off Omaha Beach and Arromanches.",
  summary: "A storm of three days struck the invasion coast two weeks after D-Day. It wrecked the American artificial harbor off Omaha Beach and threw about 800 craft ashore.",
  why: "The Allies did not expect to capture a working port soon, so they had built two harbors of concrete and steel in Britain and towed them over the Channel in pieces.",
  result: "The American harbor was given up, and parts of it were used to repair the British one. Supplies came in over the open beaches at Omaha and Utah faster than anyone had planned. The British harbor at Arromanches worked for ten months.",
  more: [
    "French government figures for Arromanches are 146 concrete caissons, 2.5 million men, 500,000 vehicles and 4 million tons of supplies.",
    "Remains of both harbors are still there. The blocks off Arromanches can be seen from the shore. French archaeologists surveyed them in 2011."
  ],
  sources: ["nor-xchannel", "nor-navy", "nor-cdm-arromanches", "nor-mulberry-survey"], check: "checked",
  uncertain: "How much the harbors mattered is debated, since the open beaches alone brought in so much.",
  related: ["overlord", "d-day", "cherbourg-1944"]
},
{
  id: "cherbourg-1944", date: "1944-06-22", end: "1944-07-01",
  title: "The capture of Cherbourg",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Naval"],
  who: "The US VII Corps under J. Lawton Collins, with American and British warships, against the garrison of Karl-Wilhelm von Schlieben.",
  summary: "American troops cut off the Cotentin peninsula and took the port of Cherbourg in a week of fighting through forts and streets.",
  why: "The Allies needed a deep-water port to land heavy cargo straight from America. It had been a main reason for choosing Normandy.",
  result: "Schlieben was captured on 26 June, and the last forts gave up by 1 July. About 39,000 Germans were taken. The port had been destroyed so thoroughly that the first supplies came through only on 16 July.",
  more: [
    "Hitler had ordered the fortress held at all costs. On 25 June Schlieben asked Rommel for permission to surrender and told him of 2,000 wounded who could not be treated. Rommel answered that he was to fight to the last round. The same day Allied warships dueled with the coastal guns.",
    "Admiral Walter Hennecke had the harbor blown up, blocked and mined. Hitler gave him the Knight's Cross for it. He was captured together with Schlieben.",
    "The campaign on the peninsula cost VII Corps more than 22,000 casualties, about 2,800 of them killed."
  ],
  sources: ["nor-utah-cherbourg", "nor-wwii-cherbourg", { title: "The Second World War: A Complete History, revised edition (1991), chapters 38 and 39, pages 542 to 549", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "The last surrender is dated 29 June or 1 July, depending on which outposts are counted.",
  related: ["overlord", "d-day", "mulberry-storm", "saint-lo"]
},
{
  id: "battle-of-caen", date: "1944-06-06", end: "1944-07-20",
  title: "The battle for Caen",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Air war", "Civilian bombing"],
  who: "The British Second Army under Miles Dempsey, with Canadian divisions, against German armored divisions, many of them SS.",
  summary: "Caen was meant to fall on D-Day. It took more than six weeks, four large attacks and the bombing of the city.",
  why: "Roads and railways met there, and the open country to the south was good for tanks and airfields. For the same reason the Germans put most of their armor in front of it.",
  result: "The north of the city was taken on 9 July and the rest by 20 July. Much of Caen was destroyed and 1,741 civilians were killed there. The German tanks were held in the east while the Americans prepared to break out in the west.",
  more: [
    { table: [
      ["Attack", "Dates", "What came of it"],
      ["Epsom", "26 to 30 June", "About 60,000 men attacked west of Caen, with 4,020 casualties."],
      ["Charnwood", "8 to 9 July", "After 443 bombers dropped 2,276 tons on 7 July, British and Canadian troops took the north of the city for about 3,500 casualties."],
      ["Goodwood", "18 to 20 July", "Three armored divisions attacked east of the city after a huge air raid. More than 400 tanks were lost or damaged."],
    ] },
    "Goodwood took the ground across the Orne but did not break through. Eisenhower and his deputy Arthur Tedder were angry, because they had expected more. Montgomery said that tying down the German tanks had been the point. Historians still argue about it.",
    "Thousands of people sheltered in the abbey church, the hospital and old quarries outside the city while it was bombed."
  ],
  sources: ["nor-mod-caen", "nor-mod-normandy", "nor-cdm-caen", "cdm-civilians", { title: "The Second World War: A Complete History, revised edition (1991), chapter 39, pages 553 and 557", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Martin Gilbert writes that as many as 3,000 French people died in the bombing of 18 July. The French study used here gives 1,741 dead for Caen in the whole battle. Tank losses in Goodwood are given as anything from about 250 to more than 400, because many were repaired.",
  related: ["overlord", "villers-bocage", "ardenne-abbey", "operation-cobra"]
},
{
  id: "saint-lo", date: "1944-07-03", end: "1944-07-18",
  title: "The hedgerows and Saint-Lô",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Civilian bombing"],
  who: "The US First Army under Omar Bradley, against the German Seventh Army.",
  summary: "American infantry fought south from field to field through the Norman hedgerows and took the ruined town of Saint-Lô.",
  why: "Bradley needed firm ground and a road junction from which his tanks could break out. Saint-Lô was the center of the roads.",
  result: "The town fell on 18 July. In July the First Army lost about 40,000 men, nine in ten of them infantry. A week later Operation Cobra began from the road west of the town.",
  more: [
    "The hedgerows are banks of earth and roots with bushes on top, around fields that are often no bigger than a football pitch. A machine gun in one corner could stop a company. In time the Americans learned to send tanks, engineers and infantry through together. Soldiers welded steel teeth to the front of tanks so that they could cut through a bank instead of climbing it.",
    "Bombs had struck Saint-Lô on the night of D-Day. About 400 of its people died in the battle, and 95 percent of the town was destroyed."
  ],
  sources: ["nor-breakout9", "nor-cdm-hedgerows", "cdm-civilians"], check: "checked",
  related: ["overlord", "operation-cobra", "cherbourg-1944"]
},
{
  id: "operation-cobra", date: "1944-07-25", end: "1944-07-31",
  title: "Operation Cobra: the breakout from Normandy",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Air war", "Turning point"],
  who: "The US First Army under Omar Bradley, led by the VII Corps of J. Lawton Collins, against the German Seventh Army of Paul Hausser and the Panzer Lehr Division of Fritz Bayerlein.",
  summary: "American bombers blasted a hole in the German front west of Saint-Lô, and tanks drove through it. In a week the slow battle of the hedgerows became a chase.",
  why: "After seven weeks the Americans were still among the hedgerows. Bradley wanted to put all his strength into one narrow stretch of front.",
  result: "Avranches was taken on 30 and 31 July, which opened the way to Brittany and to the south. George Patton's Third Army went into action on 1 August. Hitler answered with the attack at Mortain.",
  more: [
    { h: "Bombs on their own men" },
    "On 24 July the attack was called off because of the weather, but some aircraft bombed anyway and killed 25 Americans and wounded 131. The next day about 1,500 heavy bombers dropped more than 3,300 tons. Some of the bombs fell short again: 111 Americans were killed and 490 wounded. Lieutenant General Lesley McNair, who had come to watch, was one of the dead.",
    { h: "The hole in the front" },
    "About 1,000 Germans were killed in the target area, and Bayerlein's division almost ceased to exist. The first day's advance was short, and it looked as if the attack had failed. Collins guessed that nothing solid was left in front of him and sent in his tanks on 26 July without waiting. He was right."
  ],
  sources: ["nor-breakout12", "nor-army-cobra", "iwm-falaise", { title: "The Second World War: A Complete History, revised edition (1991), chapter 40, page 561", publisher: "Martin Gilbert" }], check: "checked",
  related: ["saint-lo", "mortain", "battle-of-caen", "overlord", "falaise-pocket", "saint-malo-1944", "battle-for-brest"]
},
{
  id: "mortain", date: "1944-08-07", end: "1944-08-13",
  title: "The German counterattack at Mortain",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Air war", "Intelligence"],
  who: "German armored divisions under Günther von Kluge, against the US 30th Infantry Division and Allied fighter-bombers.",
  summary: "Hitler ordered his tanks to drive to the sea at Avranches and cut off the American breakout. They took Mortain, were stopped the same day, and lost a week that they did not have.",
  why: "All supplies for Patton's army passed through a corridor about 20 miles wide behind Avranches. Hitler saw a chance to close it.",
  result: "The attack failed. It drew the best German divisions deeper into the trap that closed at Falaise two weeks later.",
  more: [
    "The attack began soon after midnight on 7 August without a bombardment. The Germans had between 120 and 190 tanks. They passed on both sides of the hill east of Mortain, where the 2nd Battalion of the 120th Infantry was dug in. It was surrounded and held out until 12 August. Aircraft and even guns dropped or fired supplies to it. From the top its observers could see the roads and direct the artillery.",
    "When the mist lifted around noon, British Typhoons and American fighter-bombers attacked the columns. The British flew 294 sorties that day. The 30th Division lost more than 600 men on 7 August alone.",
    "Decoded German messages had told the Allied commanders that something was coming, but only a short time before."
  ],
  sources: ["nor-breakout24", "nor-mod-normandy", { title: "The Second World War: A Complete History, revised edition (1991), chapter 40, pages 565 to 567", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "The hill is called Hill 314 or Hill 317, after two figures for its height. Later studies found that aircraft destroyed far fewer tanks than the pilots reported. How much warning the codebreakers gave is described differently in different books.",
  related: ["operation-cobra", "falaise-pocket", "ultra", "overlord"]
},
{
  id: "falaise-pocket", date: "1944-08-12", end: "1944-08-21",
  title: "The Falaise pocket",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Air war", "Turning point"],
  who: "The First Canadian Army under Harry Crerar, with the Polish 1st Armoured Division of Stanisław Maczek, and British and American armies, against the German Seventh Army and Fifth Panzer Army.",
  summary: "Two Allied arms closed around the German army in Normandy, between Falaise in the north and Argentan in the south. The ring was shut on 19 August and held until 21 August.",
  why: "Hitler had sent his tanks west to Mortain while the Americans were already behind them to the south. Pulling back in time would have meant giving up France, and he would not allow it until 16 August.",
  result: "About 60,000 Germans were killed or captured and almost all their heavy equipment was lost. Perhaps 50,000 got away. Paris was free on 25 August.",
  more: [
    { h: "Closing the ring" },
    "The Canadians attacked down the road from Caen in Operation Totalize on 8 August and Operation Tractable on 14 August, both planned by Guy Simonds. They entered Falaise on 16 August. On 19 August Polish and American troops met at Chambois.",
    { h: "Saint-Lambert and Hill 262" },
    "At Saint-Lambert-sur-Dives Major David Currie, with about 175 men and a few tanks, held on for three days in the middle of the German retreat. He was given the Victoria Cross. On the ridge to the northeast, which their maps showed as Hill 262, the Poles were attacked from inside and outside the pocket. More than 300 of them were killed. Canadian tanks reached them on 21 August.",
    { h: "The end of a field marshal" },
    "Kluge was cut off from his headquarters for much of 15 August by air attack. Hitler suspected that he had tried to make contact with the Allies and replaced him the next day. Kluge took poison on 19 August on the way to Germany."
  ],
  sources: ["iwm-falaise", "nor-cdm-falaise", "nor-lr-montormel", "nor-mod-normandy", { title: "The Second World War: A Complete History, revised edition (1991), chapters 40 and 41, pages 566 to 574", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Martin Gilbert gives 10,000 Germans killed and more than 50,000 captured. French figures are 10,000 killed and 40,000 to 50,000 captured. Between 40,000 and 50,000 are thought to have escaped. Gilbert has the Canadians entering Falaise on 17 August. Whether the Allies could have shut the gap sooner is one of the long arguments of the war.",
  related: ["mortain", "operation-cobra", "overlord", "paris-liberated", "battle-of-caen", "operation-dragoon"]
},
{
  id: "vercors", date: "1944-07-21", end: "1944-07-27",
  title: "The Vercors plateau is crushed",
  era: "ww2", place: "Western Europe", topics: ["Resistance", "Genocide and war crimes"],
  who: "About 4,000 French resistance fighters and the people of the Vercors villages, against some 10,000 German troops.",
  summary: "On a plateau in the French Alps the resistance had declared a free republic. German mountain troops and soldiers landed by glider destroyed it and murdered villagers and wounded men.",
  why: "The fighters had gathered after D-Day in the belief that Allied troops would join them by air. The Germans wanted the uprising behind their lines ended.",
  result: "More than 600 fighters and 201 civilians were killed, and 573 houses were destroyed. The survivors hid in the forests.",
  more: [
    { h: "A republic on a plateau" },
    "The Vercors is a natural fortress with cliffs around it. In early July 1944 its leaders announced that the laws of the French Republic were in force again there. On 14 July 72 American bombers dropped weapons by parachute, but no heavy guns and no troops came.",
    { h: "The attack" },
    "German troops moved up from 19 July. On the 21st gliders landed at Vassieux, behind the defenders. The soldiers killed people of the village in and around their homes. From 23 July the fighters scattered into the forests.",
    { h: "The cave of La Luire" },
    "The wounded had been carried to a cave in the south of the plateau. The Germans found it on 27 July. They killed the men who were too badly hurt to flee. In all, 41 people from the plateau were deported."
  ],
  sources: ["drg-cdm-vercors", "drg-wiki-vercors", { title: "The Second World War: A Complete History, revised edition (1991), chapter 39, page 557", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "The French Ministry of the Armed Forces gives more than 600 fighters and 201 civilians dead, Martin Gilbert 500 and 200. Why no Allied help came was argued over for years after the war.",
  related: ["operation-dragoon", "d-day"]
},
{
  id: "saint-malo-1944", date: "1944-08-04", end: "1944-08-17",
  title: "The battle of Saint-Malo",
  era: "ww2", place: "Western Europe", topics: ["Battle"],
  who: "The US 83rd Infantry Division and other troops of the VIII Corps under Troy Middleton, against a German garrison under Andreas von Aulock.",
  summary: "American troops took the walled port of Saint-Malo in Brittany after two weeks of fighting. Fire and shelling destroyed most of the old town.",
  why: "The Allies wanted the harbors of Brittany to supply their armies. The German commander had orders to hold the town to the end.",
  result: "The citadel surrendered on 17 August. More than 10,000 Germans were captured. The Germans had wrecked the harbor, and 683 of the 865 buildings inside the walls were gone.",
  more: [
    { h: "The town burns" },
    "The Germans blew up the harbor on 7 August. Fires broke out inside the walls and spread for about a week with little water to fight them. Most of the people were let out in a short truce.",
    { h: "Fort National" },
    "The Germans held 382 men of the town in the old fort on the beach. Shells hit it, and 18 of them died.",
    { h: "The last stone" },
    "Aulock had promised to fight to the last stone. He held the citadel through days of bombing and direct fire, and came out on 17 August as another air attack was on its way. The island of Cézembre, a few miles offshore, was bombed and shelled until its garrison of about 320 gave up on 2 September.",
    "The old town was rebuilt by 1960 so that it looks much as it did."
  ],
  sources: ["drg-breakout21", "drg-wiki-malo", { title: "The Second World War: A Complete History, revised edition (1991), chapter 40, page 570", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Who started the fires is disputed. American shells, some of them incendiary, and German demolition both played a part.",
  related: ["operation-cobra", "battle-for-brest", "falaise-pocket"]
},
{
  id: "operation-dragoon", date: "1944-08-15",
  title: "Operation Dragoon: the landing in southern France",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Naval", "Air war"],
  who: "The US Seventh Army under Alexander Patch, with Lucian Truscott's corps in front and the French Army B of Jean de Lattre de Tassigny behind it, carried by the ships of Kent Hewitt. Against them stood the German 19th Army under Friedrich Wiese.",
  summary: "Allied troops landed on the coast of Provence between Cavalaire and Saint-Raphaël. Two days later Hitler ordered his armies out of southern France.",
  why: "The Allies needed Marseille and Toulon to supply their armies, and a second front that would pull the Germans north. Churchill wanted the troops used in Italy and argued against it to the end.",
  result: "About 100,000 men landed on the first day, with around 1,000 killed or missing. Within four weeks the Allied fronts from Normandy and Provence had joined.",
  more: [
    { h: "Night: commandos and parachutes" },
    "French commandos and the American and Canadian First Special Service Force landed on the flanks during the night. Before dawn more than 5,000 parachutists of Robert Frederick's airborne force jumped around Le Muy. By evening nearly 10,000 men had come by air.",
    { h: "Morning: the beaches" },
    { table: [["Division", "Sector", "Where"], ["3rd Infantry Division", "Alpha", "Cavalaire and Pampelonne"], ["45th Infantry Division", "Delta", "Sainte-Maxime"], ["36th Infantry Division", "Camel", "Saint-Raphaël and Agay"]] },
    "The first boats touched down at eight o'clock. Most of the coast was thinly held. At Fréjus strong fire and mines kept the boats out, and the troops were put ashore further east. Audie Murphy of the 3rd Division won the Distinguished Service Cross near Ramatuelle.",
    { h: "The order to retreat" },
    "On 17 August Hitler ordered his troops to leave southern France, apart from the garrisons of the ports. The Allies read the message, and Patch sent his men inland without waiting."
  ],
  sources: ["drg-navy", "drg-cdm-landings", "drg-cdm-anvil", "drg-abmc", "drg-wiki", { title: "The Second World War: A Complete History, revised edition (1991), chapter 40, pages 568, 570 and 571", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Counts for the first day differ. Martin Gilbert gives 94,000 men and 11,000 vehicles, the French Ministry of the Armed Forces about 100,000 men. Figures for the losses that day also differ, and some count only the Americans.",
  related: ["toulon-marseille-1944", "montelimar", "vercors", "overlord", "ultra"]
},
{
  id: "toulon-marseille-1944", date: "1944-08-20", end: "1944-08-28",
  title: "French troops free Toulon and Marseille",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Resistance"],
  who: "The French Army B under Jean de Lattre de Tassigny, with the Algerian division of Joseph de Monsabert, and the resistance in both cities, against the German garrisons.",
  summary: "The French army freed the two great ports of southern France in nine days, well ahead of the plan. Many of its soldiers came from Algeria, Morocco and West Africa.",
  why: "The Allied armies needed a large harbor. Hitler had ordered both garrisons to hold out to the last man and to destroy the docks.",
  result: "Both garrisons gave up by 28 August. In October 1944 the ports of southern France handled 524,894 tons, more than a third of all Allied cargo in Europe.",
  more: [
    { h: "Two ports at once" },
    "The plan was to take first one city and then the other. De Lattre's troops came ashore faster than expected, and he went for both with only part of his army ashore.",
    { table: [["", "Toulon", "Marseille"], ["French attack", "20 August", "23 August, after a rising on the 21st"], ["Surrender", "28 August", "28 August"], ["French losses", "About 2,700 killed and wounded", "1,825"], ["German prisoners", "About 17,000", "About 11,000"]] },
    { h: "Mont Faron" },
    "Forts on the hills ring the harbor of Toulon. Commandos climbed the steep sides of Mont Faron and took the forts on top. The naval garrison made its last stand at Saint-Mandrier, across the bay.",
    { h: "The people of Marseille" },
    "The resistance rose in Marseille on 21 August with few weapons. Monsabert sent his men in to help, although he had been told to wait outside. They fought up to the church of Notre-Dame de la Garde above the city.",
    { h: "Clearing the harbors" },
    "The Germans had sunk ships in the entrances and blown up the quays. Engineers cleared them during September."
  ],
  sources: ["drg-riviera8", "drg-cdm-landings", "drg-faron", "drg-wiki", { title: "The Second World War: A Complete History, revised edition (1991), chapter 41, page 582", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "The prisoner figures are those of the American official history. Martin Gilbert gives 47,000 for both cities. Sources put the end at Toulon on 26, 27 or 28 August, because the forts gave up one by one.",
  related: ["operation-dragoon", "montelimar", "paris-liberated"]
},
{
  id: "montelimar", date: "1944-08-21", end: "1944-08-29",
  title: "The battle of Montélimar",
  era: "ww2", place: "Western Europe", topics: ["Battle"],
  who: "The US VI Corps under Lucian Truscott, mainly the 36th Infantry Division and an armored task force, with French resistance fighters, against the German 19th Army under Friedrich Wiese.",
  summary: "American troops got in front of the Germans retreating up the Rhône valley and shelled the road for a week. Most of the German army still broke through.",
  why: "Truscott hoped to cut off the whole German army of southern France in the narrow valley north of Montélimar.",
  result: "The 19th Army escaped with heavy losses in men, horses and vehicles. About 5,800 Germans were captured in the battle. The Americans had 1,575 casualties.",
  more: [
    { h: "Around the flank" },
    "An armored column under Brigadier General Frederic Butler drove north through the hills by the road to Grenoble, then turned west. On 21 August it could see the Rhône valley road full of German traffic.",
    { h: "Not enough to close the road" },
    "Fuel and ammunition had to come from beaches more than 100 miles away. The 36th Division arrived in pieces. The Germans attacked the heights again and again to keep the road open, with the 11th Panzer Division in the lead. The Americans could shell the valley, but they could not hold it.",
    { h: "What was left" },
    "About 4,000 burnt vehicles stood along the road, by one count. The official American history calls the battle a partial failure, because the main body got away."
  ],
  sources: ["drg-riviera9", "drg-wiki", "drg-cdm-landings"], check: "checked",
  uncertain: "The end is given as 28, 29 or 31 August. The count of vehicles comes from Wikipedia.",
  related: ["operation-dragoon", "toulon-marseille-1944", "falaise-pocket"]
},
{
  id: "battle-for-brest", date: "1944-08-07", end: "1944-09-19",
  title: "The battle for Brest",
  era: "ww2", place: "Western Europe", topics: ["Battle"],
  who: "The US VIII Corps under Troy Middleton, with the 2nd, 8th and 29th Infantry Divisions and French resistance fighters, against a garrison of 30,000 to 40,000 Germans under Bernhard Ramcke.",
  summary: "It took American troops six weeks to capture the port of Brest. By then the city was in ruins and the harbor was useless.",
  why: "The plan for the invasion counted on Brest, one of the largest harbors in France, to land men and supplies straight from the United States.",
  result: "The city surrendered on 18 September and Ramcke was captured the next day. The Americans had 9,831 casualties and took about 38,000 prisoners. The port was never used.",
  more: [
    { h: "Forts and shells" },
    "Tanks reached the city on 7 August, but it was too strong to rush. The main attack began on 25 August. It stalled for lack of ammunition until the second week of September. In early September the new Ninth Army of William Simpson took over the campaign.",
    { h: "Fort Montbarey" },
    "The old fort on the western side had earth walls and a deep moat. British tanks with flame throwers and American engineers broke it open. About 80 Germans came out on 16 September.",
    { h: "The Sadi Carnot shelter" },
    "In the night of 8 to 9 September an explosion and fire in a tunnel shared by civilians and German soldiers killed 375 people of Brest and several hundred Germans.",
    { h: "A medal" },
    "Sergeant John McVeigh of the 2nd Infantry Division fought off an attack with a trench knife on 29 August and was killed. He was given the Medal of Honor after his death."
  ],
  sources: ["drg-breakout30", "drg-ww2m-brest", "drg-ww2m-simpson", "drg-wiki-brest", "drg-carnot", { title: "The Second World War: A Complete History, revised edition (1991), chapter 42, page 594", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "The size of the garrison is given as 30,000 in the American official history and about 40,000 elsewhere. The start of the main attack is dated 25 or 26 August. The cause of the fire in the shelter was never proved.",
  related: ["saint-malo-1944", "operation-cobra", "cherbourg-1944", "overlord"]
},
{
  id: "antwerp-liberated", date: "1944-09-04",
  title: "Antwerp is freed with its port undamaged",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Resistance"],
  who: "The British 11th Armoured Division under Pip Roberts, in the corps of Brian Horrocks, and the Belgian resistance, led in the harbor by Eugène Colson.",
  summary: "British tanks reached Antwerp so fast, and the resistance was so well prepared, that the Germans could not destroy one of the largest ports in Europe. But the river to the sea stayed in German hands.",
  why: "The Allied armies were living on supplies trucked from Normandy. They needed a big harbor near the front.",
  result: "The docks were saved. The Allies did not go on to clear the river Scheldt, and more than 86,000 men of the German 15th Army escaped. The port could not be used for 85 days.",
  more: [
    { h: "A way round the bridges" },
    "The Germans had mined the bridges at Boom, south of the city. Robert Vekemans, a Belgian engineer, stopped the first tanks and showed them a small unguarded bridge at Willebroek. They took the Germans at Boom from behind.",
    { h: "The docks" },
    "Colson's dock workers seized locks, pumps and cranes. When the British stopped at the Albert Canal, his men held the edge of the port with light weapons until Canadian troops came.",
    { h: "The road not taken" },
    "Horrocks wrote later that his eyes were fixed on the Rhine. A short push to the north would have closed the way out for the German army on the coast."
  ],
  sources: ["ant-colson", "ant-boom", "ant-blunder", "ant-uk-antwerp", "ant-siegfried9", { title: "The Second World War: A Complete History, revised edition (1991), chapter 41, page 585", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "How much the resistance alone saved, and how much was due to the speed of the tanks, is told differently in Belgian and British accounts.",
  related: ["battle-of-the-scheldt", "antwerp-port-opens", "market-garden", "paris-liberated", "ultra"]
},
{
  id: "market-garden", date: "1944-09-17", end: "1944-09-26",
  title: "Operation Market Garden",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Turning point"],
  who: "The First Allied Airborne Army under Lewis Brereton, with American, British and Polish troops, and the British XXX Corps under Brian Horrocks. The plan was Bernard Montgomery's. Walter Model led the Germans.",
  summary: "Three airborne divisions landed in the Netherlands to seize the bridges on the road to Arnhem. Tanks were to follow and cross the Rhine. They got to within about ten miles of the last bridge.",
  why: "Montgomery wanted to go round the German border defenses, reach the Ruhr and end the war in 1944.",
  result: "The Allies won a strip of land 65 miles deep and the crossings of the Maas and the Waal. They did not get over the Rhine. The airborne forces and their crews lost 11,850 killed, wounded and missing.",
  more: [
    { map: "market-garden-1944" },
    { h: "The first day" },
    "On 17 September 1,545 transport planes and 478 gliders took off from 24 airfields in England with more than 1,100 fighters to guard them. About 20,000 men came down in daylight. 68 aircraft of all kinds were lost, far fewer than feared.",
    { h: "One road" },
    "XXX Corps had one road of 64 miles to Arnhem, much of it on a dyke between wet fields. A single broken vehicle could hold up thousands. The Germans cut the road on 22 and 24 September.",
    { h: "The Germans recover" },
    "Model had his headquarters in Oosterbeek and saw the landings himself. The 9th and 10th SS Panzer Divisions of Wilhelm Bittrich were close by. Kurt Student soon had a copy of the Allied orders, found in a crashed glider.",
    { table: [["Force", "Killed, wounded and missing, to 25 September"], ["British 1st Airborne Division and attached troops", "7,212"], ["101st Airborne Division", "2,110"], ["82nd Airborne Division", "1,432"], ["Transport crews", "596"], ["Polish parachute brigade", "378"], ["American glider pilots", "122"]] }
  ],
  sources: ["mkg-mac6", "mkg-mac7", "mkg-mac8", "mkg-iwm", "mkg-raf", { title: "The Second World War: A Complete History, revised edition (1991), chapter 42, page 593", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Why the operation failed is still argued. The distance of the landing places from the bridge, the single road, the weather, the radios and the speed of the Germans all played a part. No American record confirms the story of the captured orders. It rests on Student's own account.",
  related: ["battle-of-aachen", "hells-highway", "nijmegen-bridge", "arnhem-bridge", "oosterbeek", "antwerp-liberated", "battle-of-the-scheldt", "dutch-hunger-winter", "airborne-normandy"]
},
{
  id: "hells-highway", date: "1944-09-17", end: "1944-09-26",
  title: "Eindhoven is freed, and the fight for Hell's Highway",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Civilian bombing"],
  who: "The American 101st Airborne Division under Maxwell Taylor and the tanks of Brian Horrocks, against the First Parachute Army of Kurt Student.",
  summary: "American paratroopers opened the southern part of the road to Arnhem and freed Eindhoven. Then they fought for nine days to keep the road open.",
  why: "Everything the army at Nijmegen and Arnhem needed had to come along this one road.",
  result: "The road was cut twice and opened again each time, the last time on 26 September. The division had 2,110 casualties in those nine days.",
  more: [
    { h: "The bridge at Zon" },
    "The Germans blew up the canal bridge at Zon just as the Americans reached it. Engineers put up a Bailey bridge, and the first tanks crossed at 6:45 in the morning of 19 September.",
    { h: "Eindhoven" },
    "The city was free on 18 September. On the evening of the 19th German planes bombed it. Trucks with fuel and shells blew up in the streets. 227 people were killed, 41 of them in one shelter.",
    { h: "Joe Mann" },
    "Near Best, Joe Mann lay down on a grenade to save the men beside him. He could not throw it away, because both his arms were bandaged. He received the Medal of Honor after his death.",
    { gallery: [{ src: "joe-mann-memorial-best.jpg", alt: "A gray stone monument shaped like a flower, with an inscription in Dutch.", caption: "The memorial to Joe Mann at Best, in 2008.", credit: "Wammes Waggel", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Joe-Mann-memorial.jpg" }] }
  ],
  sources: ["mkg-mac7", "mkg-mac8", "mkg-eindhoven", "mkg-mann"], check: "checked",
  uncertain: "The American official history says that more than 1,000 people were killed or wounded in the bombing of Eindhoven. The number of 227 dead comes from the Liberation Route.",
  related: ["bastogne-siege", "market-garden", "nijmegen-bridge", "airborne-normandy", "bulge"]
},
{
  id: "nijmegen-bridge", date: "1944-09-20",
  title: "The crossing of the Waal and the bridge at Nijmegen",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Resistance"],
  who: "The American 82nd Airborne Division under James Gavin, with the battalions of Julian Cook and Benjamin Vandervoort, and the British Guards Armoured Division.",
  summary: "American paratroopers crossed a wide river in canvas boats in full daylight, and a bridge that had held up the whole operation for three days was taken from both ends.",
  why: "The bridge at Nijmegen was the last one before Arnhem. Attacks through the town had failed.",
  result: "The bridge was taken whole at about seven in the evening. It was too late for the men at Arnhem. Nijmegen stayed at the front until February 1945.",
  more: [
    { h: "The hills first" },
    "Frederick Browning and Gavin had agreed that the high ground at Groesbeek must be held before the bridge. They feared an attack out of Germany. The first tries for the bridge on 17 and 18 September were too weak.",
    { h: "Twenty-six boats" },
    "At about three in the afternoon Cook's battalion of the 504th Regiment pushed 26 canvas boats into the river. About half of them got to the far bank. The battalion lost 28 dead, one missing and 78 wounded.",
    { h: "The southern end" },
    "Vandervoort's men and British guardsmen stormed Hunner Park by the bridge. Around 7:10 in the evening the first tanks drove over. The charges on the bridge did not go off. Many in Nijmegen give the credit to Jan van Hoof, a scout of 22 in the resistance."
  ],
  sources: ["mkg-mac8", "mkg-wiki-nijmegen", "mkg-oversteek", "mkg-cook", "mkg-hoof"], check: "checked",
  uncertain: "The memorial in Nijmegen counts 48 Americans who died in the crossing and the fighting after it. Whether Jan van Hoof really cut the wires has never been proved. Who got to the bridge first, Americans or British, is also disputed.",
  related: ["market-garden", "hells-highway", "arnhem-bridge", "airborne-normandy"]
},
{
  id: "arnhem-bridge", date: "1944-09-17", end: "1944-09-21",
  title: "The stand at Arnhem bridge",
  era: "ww2", place: "Western Europe", topics: ["Battle"],
  who: "About 740 British soldiers under John Frost, most of them from his 2nd Parachute Battalion, against SS troops of Wilhelm Bittrich's corps.",
  summary: "A few hundred British paratroopers held the northern end of the last bridge for more than three days against tanks and guns. They had been asked to hold for two.",
  why: "The bridge over the Lower Rhine was the goal of the whole operation. A whole division was to take it. One battalion got through.",
  result: "The last shots fell in the early morning of 21 September. Most of the men were dead, wounded or prisoners. The Allies did not cross the Rhine in strength until March 1945.",
  more: [
    { h: "Monday morning" },
    "On 18 September an SS reconnaissance unit under Viktor Gräbner tried to drive over the bridge from the south with 22 armored vehicles. In two hours 12 of them were destroyed. Gräbner and some 70 of his men were killed.",
    { h: "House by house" },
    "The Germans brought up tanks and guns and set the houses on fire. Jack Grayburn led his platoon until he was killed on 20 September. He received the Victoria Cross. Frost was wounded that day, and Freddie Gough took over. In the evening both sides stopped so that the wounded could be carried out of a burning house.",
    { h: "The name of the bridge" },
    "American bombers destroyed the bridge on 7 October 1944 to hinder the Germans. It was built again by 1948. In 1977 the city named it after John Frost."
  ],
  sources: ["mkg-wiki-arnhem", "mkg-mac7", "mkg-iwm", "mkg-vc", "mkg-bridge"], check: "checked",
  uncertain: "Counts of the men at the bridge run from about 500 to 800, depending on who is included and on which day.",
  related: ["market-garden", "oosterbeek", "nijmegen-bridge"]
},
{
  id: "oosterbeek", date: "1944-09-19", end: "1944-09-26",
  title: "Oosterbeek and the escape over the Rhine",
  era: "ww2", place: "Western Europe", topics: ["Battle"],
  who: "What was left of the British 1st Airborne Division under Roy Urquhart, the Polish brigade of Stanisław Sosabowski, and the people of Oosterbeek, among them Kate ter Horst.",
  summary: "About 3,600 men, cut off from the bridge, held a small pocket around a hotel for a week. Then those who could still walk were brought back over the river in one night.",
  why: "The division had failed to reach the bridge. It hoped to keep a foothold on the northern bank until the tanks arrived.",
  result: "2,398 men came back. Most of the others were prisoners, and more than 1,000 were dead. Five men received the Victoria Cross for Arnhem, four of them after their deaths.",
  more: [
    { table: [["The Victoria Cross at Arnhem", "For"], ["Lionel Queripel", "Staying behind alone on 19 September so that his men could get away"], ["David Lord", "Flying a burning Dakota a second time over the drop zone, 19 September"], ["John Baskeyfield", "Firing an anti-tank gun alone after his crew had fallen, 20 September"], ["Jack Grayburn", "Three days of fighting at the bridge, until 20 September"], ["Robert Cain", "Fighting off tanks day after day. He alone lived to receive the cross"]] },
    { h: "The wounded" },
    "Kate ter Horst took more than 250 wounded men into her house. On 24 September Wilhelm Bittrich agreed to a truce of some hours, and the wounded were taken out of the pocket.",
    { h: "The Polish brigade" },
    "Fog had kept the Poles in England. About 1,000 of them jumped at Driel, across the river, on 21 September. Without boats only some 200 could join the British.",
    { h: "The night of 25 September" },
    "In rain and darkness, with rags around their boots, the men went down to the river. Canadian and British engineers took them across until daylight. About 300 were left behind."
  ],
  sources: ["mkg-wiki-arnhem", "mkg-mac8", "mkg-vc", "mkg-museum", "mkg-cwgc", "mkg-horst", "mkg-hackett", "mkg-sosabowski", "mkg-berlin", { title: "The Second World War: A Complete History, revised edition (1991), chapter 42, pages 594 and 597", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "The number of men who came back is given between about 2,160 and 2,400, depending on which units are counted.",
  related: ["market-garden", "arnhem-bridge", "dutch-hunger-winter"]
},
{
  id: "dutch-hunger-winter", date: "1944-09-17", end: "1945-05-08",
  title: "The railway strike and the Hunger Winter",
  era: "ww2", place: "Western Europe", topics: ["Home front and society", "Resistance"],
  who: "The people of the occupied Netherlands, 30,000 railway workers, and the German occupation under Arthur Seyss-Inquart.",
  summary: "Dutch railway workers went on strike to help the landings at Arnhem. The Germans stopped the food trains. In the winter that followed about 20,000 people died of hunger.",
  why: "The Dutch government in London called for the strike on the day of the landings. After Market Garden failed, the north and west of the country stayed under German rule.",
  result: "In the cities of the west rations fell as low as 400 calories a day. Help came from the air in the last days of the war.",
  more: [
    { h: "The strike" },
    "The call came on the radio on 17 September 1944. About 30,000 men and women of the railways stopped work and many went into hiding. The strike lasted until the end of the war. The Germans were soon running their own trains.",
    { h: "Arnhem emptied" },
    "On 23 September the Germans ordered everyone out of Arnhem. Some 100,000 people from the city and the villages around it had to leave. Their houses were plundered. Many could not go home until the summer of 1945.",
    { h: "Hunger" },
    "The Germans stopped food transports at the end of September and lifted the ban in November, but by then the canals were soon to freeze and fuel was gone. People walked for days to farms to trade what they had for food. They ate sugar beets and tulip bulbs.",
    { h: "Food from the sky" },
    "From 29 April to 8 May 1945 British, American and other Allied bombers dropped about 7,800 tons of food. The Germans had agreed not to shoot."
  ],
  sources: ["mkg-rail", "mkg-famine", "mkg-evac"], check: "checked",
  uncertain: "Estimates of the deaths run from about 18,000 to 22,000, and one study counts 35,000 more deaths than in normal times. The strike was not the only cause of the hunger. Winter, lack of fuel and the fighting all added to it.",
  related: ["market-garden", "oosterbeek", "battle-of-the-scheldt"]
},
{
  id: "battle-of-the-scheldt", date: "1944-10-02", end: "1944-11-08",
  title: "The battle of the Scheldt",
  era: "ww2", place: "Western Europe", topics: ["Battle"],
  who: "The First Canadian Army under Guy Simonds, with Canadian, British, Polish and American divisions, against the German 15th Army under Gustav-Adolf von Zangen.",
  summary: "In five weeks of rain and mud the First Canadian Army cleared both banks of the river that leads from the sea to Antwerp.",
  why: "Antwerp had been in Allied hands since 4 September, but no ship could reach it past the German guns and mines.",
  result: "The river was open by 8 November. The army had 12,873 killed, wounded and missing, 6,367 of them Canadians, and took 41,043 prisoners.",
  more: [
    { table: [["Operation", "Where", "When"], ["Switchback", "The Breskens pocket, on the southern bank", "6 October to 3 November"], ["Vitality", "South Beveland, on the northern bank", "24 to 31 October"], ["Infatuate", "The island of Walcheren", "31 October to 8 November"]] },
    { h: "Black Friday" },
    "On 13 October the Black Watch of Canada attacked over open fields near Woensdrecht. It had 145 casualties, and 56 of the men died. Denis Whitaker's battalion took the village three days later.",
    { h: "The Leopold Canal" },
    "The 3rd Canadian Division of Daniel Spry crossed the canal behind flamethrowers on 6 October and landed a second force from the water on the 9th. The German division in the pocket fought for four weeks. It lost 12,707 men as prisoners.",
    { h: "The order that came late" },
    "Bernard Montgomery put the river first only on 16 October, after repeated pressure from Dwight D. Eisenhower and Bertram Ramsay."
  ],
  sources: ["ant-victory16", "ant-cdnenc", "ant-cwgc", "ant-siegfried9", "ant-breskens", "ant-wiki-scheldt"], check: "checked",
  uncertain: "Some pages give 20,873 Allied casualties. The figure in the Canadian official history is 12,873. The number of German dead is not known.",
  related: ["market-garden", "antwerp-liberated", "walcheren-dykes", "walcheren-landings", "antwerp-port-opens", "bulge"]
},
{
  id: "walcheren-dykes", date: "1944-10-03",
  title: "Bombers break the sea wall of Walcheren",
  era: "ww2", place: "Western Europe", topics: ["Air war", "Civilian bombing"],
  who: "About 240 bombers of the Royal Air Force, on a plan of Guy Simonds. The people of the island paid for it.",
  summary: "The Royal Air Force bombed the dyke at Westkapelle and let the sea into the Dutch island of Walcheren, to trap the German guns that closed the way to Antwerp.",
  why: "The island is lower than the sea inside its ring of dunes and dykes. Under water, the Germans could not move troops, and Allied amphibious vehicles could.",
  result: "The sea came in through a gap that grew with each tide. After three more attacks four fifths of the island was flooded. More than 150 people died at Westkapelle.",
  more: [
    { h: "The mill" },
    "Leaflets had told people to leave, but there was no way off the island. Many families of Westkapelle hid in a windmill. It was hit, and 47 people died in it.",
    { h: "A year of tides" },
    "The breaches could not be closed until the autumn of 1945. Salt spoiled the fields for years. The island was dry early in 1946."
  ],
  sources: ["ant-inundation", "ant-uk-walcheren", "ant-wiki-scheldt", { title: "The Second World War: A Complete History, revised edition (1991), chapter 42, page 598", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Martin Gilbert gives 247 aircraft and 125 dead. A Dutch count gives 152 dead at Westkapelle. Totals of about 180 take in those who drowned later.",
  related: ["battle-of-the-scheldt", "walcheren-landings", "bombing-of-germany"]
},
{
  id: "walcheren-landings", date: "1944-11-01", end: "1944-11-08",
  title: "The landings on Walcheren",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Naval"],
  who: "British, French, Dutch, Belgian and Norwegian commandos and the 52nd Lowland Division under Edmund Hakewill-Smith, against a German garrison under Wilhelm Daser.",
  summary: "Commandos landed at Flushing and at Westkapelle while Canadian and Scottish troops attacked across the mudflats. A week later the last German position on the Scheldt had fallen.",
  why: "Heavy guns on the island closed the mouth of the river. As long as they could fire, no ship and no minesweeper could get through.",
  result: "Middelburg surrendered on 6 November and the island was free on the 8th. Minesweeping could begin.",
  more: [
    { h: "Flushing" },
    "No. 4 Commando, which had the French troops of Philippe Kieffer in its ranks, landed before dawn. Scottish infantry followed. They cleared the town in three days.",
    { h: "Westkapelle" },
    "The marines came in through the gap in the dyke. A squadron of 27 support craft drew the fire of the batteries. It had more than 370 casualties, 172 of them killed. Seven craft were left undamaged.",
    { h: "The causeway" },
    "Three Canadian battalions fought for the causeway from South Beveland between 31 October and 2 November and had 135 casualties. Scottish troops then crossed the mud further south.",
    { h: "Middelburg" },
    "Daser had about 2,000 men in a town crowded with refugees. He surrendered to a small British force that had come through the floods."
  ],
  sources: ["ant-victory16", "ant-uk-walcheren", "ant-rough", "ant-inundation", { title: "The Second World War: A Complete History, revised edition (1991), chapter 43, pages 610 and 611", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Martin Gilbert says that Canadians completed the capture of the island. The Canadian official history gives that part to British troops. Middelburg's surrender is dated 5 or 6 November.",
  related: ["walcheren-dykes", "battle-of-the-scheldt", "antwerp-port-opens", "d-day"]
},
{
  id: "antwerp-v-weapons", date: "1944-10-13", end: "1945-03-30",
  title: "Rockets and flying bombs on Antwerp",
  era: "ww2", place: "Western Europe", topics: ["Air war", "Civilian bombing"],
  who: "German rocket and flying bomb units, against the people and the port of Antwerp. Clare Armstrong commanded the guns that defended it.",
  summary: "For five and a half months Germany fired V-1s and V-2s at Antwerp to stop the port. On 16 December 1944 one rocket killed 567 people in a cinema.",
  why: "Hitler knew that the Allied armies would live on what came through Antwerp. His air force was too weak to bomb it.",
  result: "Thousands of people were killed, most of them civilians. The port kept working.",
  more: [
    { h: "The first day" },
    "The first V-2 aimed at the city fell on the morning of 13 October 1944 and killed 32 people.",
    { h: "Antwerp X" },
    "About 22,000 American, British and Polish gunners stood in rings around the city. Radar and a new fuse that went off near its target made them better week by week. They shot down 2,183 flying bombs. Against the V-2 there was no defense.",
    { h: "The Rex cinema" },
    "The rocket hit at about twenty past three on a Saturday afternoon. About 1,100 people were inside. Of the 567 dead, 296 were Allied servicemen. After that the city closed its theaters and allowed no large gatherings."
  ],
  sources: ["ant-antwerpx", "ant-rex", "ant-lowcountries", "ant-v2rocket", { title: "The Second World War: A Complete History, revised edition (1991), chapters 42 and 43, pages 601, 612, 620 and 621", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Martin Gilbert counts 3,752 civilians and 731 servicemen killed. A Belgian archive gives 4,229 civilian dead. How many rockets and bombs were fired at the city is also given in different ways.",
  related: ["antwerp-port-opens", "bulge", "antwerp-liberated"]
},
{
  id: "antwerp-port-opens", date: "1944-11-28",
  title: "The first convoy reaches Antwerp",
  era: "ww2", place: "Western Europe", topics: ["Naval", "Economy"],
  who: "British minesweepers and Allied merchant ships, led by the Canadian-built Fort Cataraqui.",
  summary: "After three weeks of minesweeping the first convoy of ocean ships came up the Scheldt and unloaded at Antwerp, 85 days after the city was freed.",
  why: "With both banks of the river in Allied hands, only the mines were left in the way.",
  result: "Antwerp became the main harbor of the Allied armies. At times it handled more than 20,000 tons a day.",
  more: [
    "The sweepers cleared 267 mines from the river. Three small coasters went up on 26 November to test the way. The convoy followed two days later.",
    "The supplies came just in time. Less than three weeks later the Germans attacked in the Ardennes, with Antwerp as their goal."
  ],
  sources: ["ant-victory16", "ant-uk-walcheren", "ant-siegfried9", "ant-cdnenc", { title: "The Second World War: A Complete History, revised edition (1991), chapter 43, page 614", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Martin Gilbert gives 26 November, the day the first coasters arrived. Tonnage a day is given as 22,000 or 25,000 at its height.",
  related: ["battle-of-aachen", "battle-of-the-scheldt", "antwerp-v-weapons", "antwerp-liberated", "bulge"]
},
{
  id: "battle-of-aachen", date: "1944-10-02", end: "1944-10-21",
  title: "The battle of Aachen",
  era: "ww2", place: "Germany", topics: ["Battle", "Turning point"],
  who: "The American 1st Division under Clarence Huebner and the 30th under Leland Hobbs, against German troops led at the end by Gerhard Wilck.",
  summary: "After nearly three weeks of fighting Aachen surrendered. It was the first German city taken by the Allies.",
  why: "Aachen lay on the way to Cologne and the Rhine. For both sides it also stood for more than that, as the old city of Charlemagne and the first on German soil to be attacked.",
  result: "The city fell on 21 October 1944, more than four fifths of it in ruins. The two American divisions took more than 11,000 prisoners in and around it. Since the first American tanks came near, more than five weeks had gone by.",
  more: [
    { h: "The letter" },
    "On 12 September Gerhard von Schwerin, who then commanded in the city, expected the Americans at any hour. He left a letter asking them to treat the people well. They did not come, and he lost his command.",
    { h: "Crucifix Hill" },
    "On 8 October Captain Bobbie Brown of the 18th Infantry blew up three pillboxes on this hill with charges he carried himself. He was wounded three times and received the Medal of Honor. On 16 October the two divisions met and the city was cut off.",
    { h: "Two battalions" },
    "From 13 October two battalions of the 26th Infantry, one of them led by Derrill Daniel, fought through the city street by street. They lost 75 killed and 414 wounded, and nine missing.",
    { h: "The surrender" },
    "Wilck gave up in his bunker shortly after noon on 21 October, against Hitler's orders."
  ],
  sources: ["hrt-mac12", "hrt-mac13", "hrt-westpoint", "hrt-wiki-aachen", "hrt-wilck", { title: "The Second World War: A Complete History, revised edition (1991), chapter 42, page 602, and chapter 43, page 604", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Martin Gilbert gives 20 October as the day of the surrender. The American official history gives 21 October, five minutes past noon. Wikipedia gives more than 7,000 American casualties for the whole battle.",
  related: ["oppenhoff-murder", "hurtgen-forest", "market-garden", "bulge"]
},
{
  id: "hurtgen-forest", date: "1944-09-19", end: "1945-02-10",
  title: "The battle of the Hürtgen Forest",
  era: "ww2", place: "Germany", topics: ["Battle"],
  who: "The US First Army under Courtney Hodges, with the corps of Lawton Collins and Leonard Gerow, against the German 7th Army and Walter Model's army group.",
  summary: "American divisions were sent one after another into a dense German forest full of mines and bunkers. It became one of the longest and costliest battles the US Army fought in Europe.",
  why: "The generals feared that the Germans might strike from the forest into the side of the American advance on Cologne. The dams behind it, which mattered more, were not at first a goal.",
  result: "About 33,000 Americans were killed, wounded, captured, or fell sick from cold and exhaustion. The forest was mostly taken by December, but the dams were not. The battle ended when the Germans attacked in the Ardennes, and was finished in February 1945.",
  more: [
    { map: "aachen-hurtgen-1944" },
    { table: [["When", "Who", "What happened"], ["19 September", "9th Division", "First attacks into the forest"], ["6 to 16 October", "9th Division", "3,000 yards won for about 4,500 men"], ["2 to 9 November", "28th Division", "Schmidt taken and lost, 6,184 casualties"], ["16 November to December", "4th, 1st and 8th Divisions", "Attack along the whole front"], ["Early December", "2nd Ranger Battalion", "Hill 400 stormed"], ["13 to 16 December", "2nd and 78th Divisions", "Attack toward the dams, stopped by the battle of the Bulge"], ["5 to 10 February 1945", "78th and 9th Divisions", "Schmidt and the dams taken"]] },
    { h: "Trees as weapons" },
    "Shells burst in the treetops and threw steel and wood down on the men. Tanks could not leave the few tracks. Planes could not see the ground. It rained almost without end, and then it snowed.",
    { h: "People in the forest" },
    "Ernest Hemingway wrote about it from Charles Lanham's regiment. J. D. Salinger served in the same division. George Mabry received the Medal of Honor for 20 November. On 12 November the German lieutenant Friedrich Lengfeld died trying to save a wounded American."
  ],
  sources: ["hrt-mac14", "hrt-mac20", "hrt-mac26", "hrt-ushmm", "hrt-wiki-hurtgen", "hrt-prefer", { title: "The Second World War: A Complete History, revised edition (1991), chapter 43, page 613", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Estimates of American losses run from 33,000 to 55,000. The German losses, perhaps 28,000, are not well known. Histories also differ on when the battle begins and ends.",
  related: ["battle-of-aachen", "schmidt-kall-gorge", "hurtgen-village-hill-400", "roer-dams", "bulge"]
},
{
  id: "schmidt-kall-gorge", date: "1944-11-02", end: "1944-11-09",
  title: "Schmidt and the Kall gorge",
  era: "ww2", place: "Germany", topics: ["Battle"],
  who: "The American 28th Infantry Division under Norman Cota, in Leonard Gerow's corps, against German infantry and the tanks of the 116th Panzer Division.",
  summary: "An American division took the village of Schmidt, lost it the next day and was almost destroyed trying to hold the gorge behind it.",
  why: "Schmidt lay on a ridge above the dams and the roads behind the forest. Courtney Hodges ordered the attack for 2 November whatever the weather, although no other troops were attacking at the time.",
  result: "The division lost 6,184 men and was sent to a quiet front to rest. That front was in the Ardennes, where the German attack struck it five weeks later.",
  more: [
    { h: "One cart track" },
    "Everything for Schmidt had to go down and up a narrow track through the gorge. Tanks slid off it or broke down and blocked it. On 4 November German tanks retook the village. In the village of Vossenack a battalion that had been shelled for days broke and ran on 6 November. Engineers picked up rifles and took the village back.",
    { h: "Turney Leonard" },
    "At Kommerscheidt Lieutenant Turney Leonard directed his tank destroyers on foot, under fire, from 4 to 6 November. They destroyed six German tanks. He was badly wounded and did not come back. He received the Medal of Honor.",
    { h: "The truce" },
    "Günter Stüttgen, a German army doctor, arranged several short truces at the bridge over the Kall, so that the wounded of both sides could be treated. More than 2,200 Americans had crossed the gorge. Little more than 300 came back together in the withdrawal of 8 November, though others made their way in small groups."
  ],
  sources: ["hrt-mac15", "hrt-kall", "hrt-prefer", "hrt-wiki-hurtgen"], check: "checked",
  uncertain: "The dates of the truces differ. The official history describes one on 11 November, other accounts several between 7 and 12 November.",
  related: ["hurtgen-forest", "roer-dams", "hurtgen-village-hill-400", "bulge"]
},
{
  id: "hurtgen-village-hill-400", date: "1944-11-16", end: "1944-12-08",
  title: "The villages of the forest and Hill 400",
  era: "ww2", place: "Germany", topics: ["Battle"],
  who: "The American 4th Division under Raymond Barton, the 8th Division, tanks of the 5th Armored Division and the 2nd Ranger Battalion.",
  summary: "In three weeks the Americans fought through the middle of the forest, took Hürtgen and Kleinhau, and stormed the hill that looks out over the river Roer.",
  why: "The First Army wanted to break out of the forest and reach the river, as part of a great attack toward Cologne.",
  result: "The troops came to the edge of the trees, but the army did not cross the Roer. The 4th Division alone lost about 6,000 men to battle, cold and exhaustion.",
  more: [
    { h: "Three miles" },
    "The 4th Division attacked on 16 November and stopped in the first days of December, a little over three miles farther on. Some companies had fewer than 50 men left.",
    { h: "Hürtgen" },
    "The 121st Infantry of the 8th Division attacked the village of Hürtgen from 21 November and had it on the evening of the 28th. The next day tanks took Kleinhau. The nine days cost about 1,250 men.",
    { h: "Hill 400" },
    "The Rangers ran up the steep hill at Bergstein in the early morning. James Earl Rudder, who had led them at Pointe du Hoc, had just been given a regiment in another division, and George Williams was in command. They held the top against five counterattacks. 19 were killed, 107 wounded and four missing."
  ],
  sources: ["hrt-mac19", "hrt-mac20", "hrt-rangers", "hrt-prefer"], check: "checked",
  uncertain: "Accounts give 7 or 8 December for the attack on Hill 400.",
  related: ["hurtgen-forest", "schmidt-kall-gorge", "pointe-du-hoc", "roer-dams"]
},
{
  id: "roer-dams", date: "1944-12-04", end: "1945-02-10",
  title: "The dams on the Roer",
  era: "ww2", place: "Germany", topics: ["Battle", "Turning point"],
  who: "The US First Army, with the 78th Division and Louis Craig's 9th Division, British bombers, and German engineers.",
  summary: "The Allies found out late that the Germans could flood the river Roer whenever they liked. They took the dams only in February 1945, hours after the valves had been destroyed.",
  why: "An army that crossed the Roer could be cut off by a flood. So no one dared to cross while the Germans held the dams.",
  result: "The flood kept the American Ninth Army waiting for two weeks. It crossed the Roer on 23 February 1945.",
  more: [
    { h: "Bombs" },
    "British bombers attacked the dams on 4, 8 and 11 December 1944. They hit the top of one dam, but no wall broke.",
    { h: "The first attack" },
    "On 13 December infantry set out for the dams. Gerow's corps lost about 2,500 men from 8 to 15 December, almost half of them to cold, wet and exhaustion. Then the German attack in the Ardennes put an end to it.",
    { h: "The tunnel" },
    "On 7 February 1945 the 78th Division was in Schmidt. Late on the 9th its men reached the dam at Schwammenauel. Engineers went through its tunnel in the dark, looking for charges. They found none. The Germans had blown the valves and wrecked the power station, and the water ran out in a steady stream."
  ],
  sources: ["hrt-mac26", "hrt-last4", "hrt-ushmm"], check: "checked",
  related: ["remagen-bridge", "hurtgen-forest", "schmidt-kall-gorge", "bulge"]
},
{
  id: "oppenhoff-murder", date: "1945-03-25",
  title: "The mayor of Aachen is murdered",
  era: "ww2", place: "Germany", topics: ["Resistance", "Genocide and war crimes"],
  who: "Franz Oppenhoff, the first German mayor in office under the Americans, and a team sent by the SS on the orders of Heinrich Himmler.",
  summary: "A small group jumped from a captured American bomber, made its way to Aachen and shot the mayor on his doorstep.",
  why: "The Nazi leaders wanted to frighten any German who worked with the Allies.",
  result: "The Americans at first suspected an official whom Oppenhoff had dismissed. They learned the truth about six months later. In 1949 two of the group were sentenced to between one and four years. In the end they did not have to serve them.",
  more: [
    { h: "A secret mayor" },
    "Oppenhoff, a Catholic lawyer who had defended the bishop and Jewish firms, was sworn in on 31 October 1944. His name was not given to the press.",
    { h: "Operation Carnival" },
    "On 20 March 1945 the team landed by parachute near the border and killed a Dutch border guard, Jozef Saive. On the evening of the 25th they found Oppenhoff at home and said they were German pilots. Their leader, Herbert Wenzel, hesitated. Josef Leitgeb fired. Leitgeb was killed by a mine on the way back."
  ],
  sources: ["hrt-oppenhoff", "hrt-wiki-aachen"], check: "checked",
  uncertain: "The details of the murder come from the trial of 1949, in which the men who gave evidence were also on trial.",
  related: ["battle-of-aachen"]
},
{
  id: "remagen-bridge", date: "1945-03-07", end: "1945-03-24",
  title: "The bridge at Remagen",
  era: "ww2", place: "Germany", topics: ["Battle", "Turning point"],
  who: "The American 9th Armored Division under John Leonard, with William Hoge, Karl Timmermann and Alexander Drabik. On the German side Hans Scheller, Willi Bratge and Karl Friesenhahn.",
  summary: "American soldiers found a railway bridge over the Rhine still standing and ran across it while the Germans were trying to blow it up.",
  why: "The Germans kept the bridge open to the last minute for their own retreating troops. When they set off the charges, the explosive was too little and too weak.",
  result: "The Allies were across the Rhine two weeks earlier than they had planned. Almost 8,000 men crossed in the first day. The fighting for the bridgehead cost the Americans more than 7,000 men by 24 March, and the Germans more than 11,700 prisoners.",
  more: [
    { h: "The afternoon of 7 March" },
    "The bridge was sighted shortly before one o'clock. Hoge ordered it taken. The main charge did not go off when the key was turned. A sergeant lit it by hand. The bridge rose and settled again. Drabik was first across, and Timmermann was the first officer.",
    { h: "Ten days of attacks" },
    "From 7 to 17 March the Americans counted 367 German planes sent against the bridge. Eleven V-2 rockets were fired from the Netherlands. One fell some 300 yards away and killed three soldiers. Swimmers sent by Otto Skorzeny were caught in searchlights.",
    { h: "The fall" },
    "The bridge collapsed at three in the afternoon of 17 March. 28 American engineers died. By 21 March several other military bridges stood nearby.",
    { h: "Changes at the top" },
    "Hitler replaced Gerd von Rundstedt with Albert Kesselring. Courtney Hodges replaced John Millikin with James Van Fleet."
  ],
  sources: ["rhn-last11", "rhn-wiki-remagen", "rhn-wiki-bridge", { title: "The Second World War: A Complete History, revised edition (1991), chapter 46, pages 646 to 650", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Gilbert gives 25 dead in the collapse, the American official history 28, and Wikipedia's article on the battle 33.",
  related: ["rimbach-court-martial", "oppenheim-crossing", "operation-plunder", "roer-dams"]
},
{
  id: "rimbach-court-martial", date: "1945-03-11", end: "1945-03-14",
  title: "The court martial after Remagen",
  era: "ww2", place: "Germany", topics: ["Genocide and war crimes"],
  who: "Rudolf Hübner and his traveling court, against Hans Scheller, August Kraft, Herbert Strobel, Karl Heinz Peters and Willi Bratge.",
  summary: "Hitler had five officers condemned to death for the loss of the bridge at Remagen. Four of them were shot.",
  why: "Hitler wanted culprits, and he wanted every officer in the west to be afraid of giving up ground.",
  result: "Scheller, Kraft, Strobel and Peters were shot near the villages of Rimbach and Oberirsen. Bratge was an American prisoner and survived the war. At the end of April Hübner was given command in Munich, where some 200 people were hanged or shot in the last days of the war.",
  more: [
    { h: "The trial" },
    "The court had three members. None of the accused had a lawyer. They had a few minutes to speak. Karl Friesenhahn, who had set off the charges and was also in American hands, was acquitted.",
    { h: "After the war" },
    "A West German court in Koblenz sentenced Hübner to ten years in prison for these deaths. Scheller's family had lost his pension. It was given back to them. Stones at Rimbach and Oberirsen recall the men."
  ],
  sources: ["rhn-rimbach", "rhn-scheller", "rhn-hubner", "rhn-last11"], check: "checked",
  uncertain: "The dates of the shootings are given as 13 or 14 March. The stone on Scheller's grave says 13 March. One reader's comment on a local history page says that Hübner served only four years.",
  related: ["remagen-bridge"]
},
{
  id: "oppenheim-crossing", date: "1945-03-22", end: "1945-03-28",
  title: "Patton crosses the Rhine at Oppenheim",
  era: "ww2", place: "Germany", topics: ["Battle"],
  who: "George Patton's Third Army, first of all the 5th Infantry Division under LeRoy Irwin.",
  summary: "Patton's infantry crossed the Rhine in boats at night, without a bombardment, a day ahead of Montgomery.",
  why: "Patton wanted to cross before the beaten German armies could settle behind the river. He also wanted to be there first.",
  result: "The assault cost about 20 men. Within days the Third Army was across the Rhine at several places and had reached Frankfurt.",
  more: [
    { h: "Ten in the evening" },
    "On 22 March the 11th Infantry Regiment crossed at Nierstein and Oppenheim. Lieutenant Irven Jacobs was in the first boat. Seven Germans surrendered and rowed themselves over to the American side. By the next afternoon the whole division was across.",
    { h: "Two telephone calls" },
    "Patton first asked Omar Bradley to keep it quiet. In the evening he asked him to announce it. Bradley told the press that the Third Army had crossed without bombing, smoke, artillery or parachutes. Everyone knew whom he meant.",
    { h: "The other crossings" },
    "On 25 and 26 March more of Patton's men crossed in the narrow valley below the castles, at Boppard, St. Goar and Oberwesel. At St. Goar they met heavy fire. On 26 March the Seventh Army crossed at Worms, and on the 28th Patton's troops crossed at Mainz."
  ],
  sources: ["rhn-last13", "rhn-last12", { title: "The Second World War: A Complete History, revised edition (1991), chapter 46, page 651", publisher: "Martin Gilbert" }], check: "checked",
  related: ["remagen-bridge", "hammelburg-raid", "operation-plunder"]
},
{
  id: "operation-plunder", date: "1945-03-23", end: "1945-03-27",
  title: "Operation Plunder, the crossing at Wesel and Rees",
  era: "ww2", place: "Germany", topics: ["Battle"],
  who: "Bernard Montgomery's army group, with Miles Dempsey's British Second Army and William Simpson's American Ninth Army, and Canadian troops.",
  summary: "In the largest of the Rhine crossings, British, American and Canadian troops went over the river between Rees and the Ruhr.",
  why: "This was the main attack that the Allies had planned all along. It opened the way around the northern side of the Ruhr and into the north German plain.",
  result: "The bridgehead was won in a few days at a cost of about 6,800 men, and 16,000 Germans were captured. On 1 April the Ruhr was surrounded.",
  more: [
    { h: "Guns and smoke" },
    "Smoke had covered the western bank since 16 March. On the evening of 23 March the artillery began. The Ninth Army alone had more than 2,000 guns and fired 65,000 shells in the first hour.",
    { h: "Rees and Wesel" },
    "The Scots of the 51st Division crossed near Rees at nine in the evening. German paratroopers fought hard there. Tom Rennie, who led the division, was killed by a mortar on 24 March, and a Canadian brigade came to help. At Wesel the bombers of the Royal Air Force dropped more than 1,000 tons in 15 minutes. Then the commandos went in.",
    { h: "The Americans" },
    "The 30th and the 79th Division crossed south of the Lippe before dawn and lost 31 men on the water. Leland Hobbs led the 30th, as he had done at Aachen.",
    { h: "Churchill" },
    "Winston Churchill watched, and on 25 March crossed to the eastern bank himself."
  ],
  sources: ["rhn-last14", "rhn-wiki-plunder", { title: "The Second World War: A Complete History, revised edition (1991), chapter 46, pages 651 and 652", publisher: "Martin Gilbert" }], check: "checked",
  related: ["operation-varsity", "remagen-bridge", "oppenheim-crossing", "market-garden"]
},
{
  id: "operation-varsity", date: "1945-03-24",
  title: "Operation Varsity, the airborne landing at Wesel",
  era: "ww2", place: "Germany", topics: ["Battle", "Air war"],
  who: "The British 6th Airborne Division under Eric Bols and the American 17th under William Miley, in Matthew Ridgway's corps.",
  summary: "Nearly 17,000 men landed by parachute and glider behind the Rhine in a single morning. No airborne operation of the war put more men down in one place in one day.",
  why: "They were to take the woods, villages and small bridges behind Wesel, and the guns that could fire on the crossing.",
  result: "All goals were reached on the first day and about 3,500 Germans were captured. Some 2,500 Allied soldiers were killed, wounded or missing. The need for it has been disputed ever since.",
  more: [
    { h: "In daylight" },
    "The planes came in at ten in the morning, after the infantry had crossed. Smoke from the river hid the landing zones, and the German guns were ready. 44 transport planes and more than 50 gliders were destroyed.",
    { h: "Three medals" },
    "George Peters and Stuart Stryker of the 17th Airborne received the Medal of Honor after their deaths that day. Frederick Topham of the Canadian parachute battalion received the Victoria Cross.",
    { h: "Was it needed?" },
    "The American official history says that the infantry could have taken the same ground with fewer losses."
  ],
  sources: ["rhn-last14", "rhn-wiki-varsity"], check: "checked",
  uncertain: "The number of men and the losses differ. The American official history speaks of 21,680 paratroopers and glider soldiers. Wikipedia gives about 16,900. About 600 of the 840 Americans missing on the first day later came back.",
  related: ["operation-plunder", "market-garden"]
},
{
  id: "hammelburg-raid", date: "1945-03-26", end: "1945-03-27",
  title: "The Hammelburg raid",
  era: "ww2", place: "Germany", topics: ["Battle"],
  who: "Captain Abraham Baum with about 300 men of the 4th Armored Division, on the orders of George Patton.",
  summary: "A small American column drove 50 miles behind the German lines to free a prison camp. It reached the camp and was then destroyed.",
  why: "Patton said he feared that the prisoners would be murdered. His son-in-law, John Waters, was in the camp, and a letter to his wife shows that he thought of him.",
  result: "All 57 vehicles were lost. Some 32 men were killed and most of the others were captured. Waters was badly wounded. American tanks freed the camp in early April.",
  more: [
    { h: "Too small a force" },
    "Creighton Abrams had asked to go with his whole combat command. He was told to send one company of tanks and one of infantry. Baum had 15 maps for 57 vehicles and did not know exactly where the camp was.",
    { h: "In the camp" },
    "On the afternoon of 27 March the tanks broke through the fence. Waters had gone out with a German officer to stop the shooting and was shot by a guard. There were some 1,400 American officers in the camp, and room for only a few on the tanks. In the night the Germans closed in on the column."
  ],
  sources: ["rhn-last13", "rhn-wiki-baum", "rhn-baum"], check: "checked",
  uncertain: "Patton said that he had not known that Waters was there. His letter to his wife, written just after the column had left, speaks against it. The figures for the force run from 293 to 314 men.",
  related: ["oppenheim-crossing"]
},
{
  id: "bagration", date: "1944-06-22", end: "1944-08",
  title: "Operation Bagration",
  era: "ww2", place: "Eastern Front", topics: ["Battle", "Turning point"],
  who: "The Red Army, against the German Army Group Centre.",
  summary: "A huge Soviet offensive destroyed the German Army Group Centre in Belarus and reached the edge of Warsaw by late July.",
  why: "It was timed to follow D-Day, and opened three years to the day after Germany's invasion.",
  result: "It was one of the worst defeats in German military history, although it is less well known in the West than D-Day.",
  sources: ["ushmm-1944", "ushmm-eastern", { title: "The Second World War: A Complete History, revised edition (1991), chapter 38, page 544", publisher: "Martin Gilbert" }], check: "checked", related: ["d-day", "warsaw-uprising", "kursk"]
},
{
  id: "july-20-plot", date: "1944-07-20",
  title: "The plot to kill Hitler",
  era: "ww2", place: "Germany", topics: ["Resistance"],
  who: "Colonel Claus von Stauffenberg and a group of officers and civilians, against Hitler.",
  summary: "Colonel Claus von Stauffenberg planted a bomb at Hitler's headquarters. Hitler survived, and the attempted coup in Berlin collapsed that night.",
  why: "A group of officers and civilians believed that Hitler was leading Germany to ruin. Some were also moved by the regime's crimes.",
  result: "More than 7,000 people were arrested and 4,980 were executed.",
  sources: ["ushmm-july20", { title: "The Second World War: A Complete History, revised edition (1991), chapter 39, pages 557 to 558", publisher: "Martin Gilbert" }], check: "checked", related: ["d-day", "canaris-execution"]
},
{
  id: "warsaw-uprising", date: "1944-08-01", end: "1944-10-02",
  title: "The Warsaw Uprising",
  era: "ww2", place: "Poland", topics: ["Resistance", "Battle", "Genocide and war crimes"],
  who: "The Polish Home Army and the people of Warsaw, against German forces.",
  summary: "The Polish Home Army rose against the Germans and fought for 63 days. German forces killed civilians on a massive scale.",
  why: "Poles wanted to free their capital before the Red Army arrived and imposed its own government.",
  result: "The Soviets stopped outside the city and gave little help. About 166,000 people died, and the Germans then demolished much of Warsaw.",
  sources: ["ushmm-uprising44", "ushmm-ww2", { title: "The Second World War: A Complete History, revised edition (1991), chapters 40 and 42, pages 561 to 562 and 597", publisher: "Martin Gilbert" }], check: "checked", uncertain: "The death toll is from the U.S. Holocaust Memorial Museum. Martin Gilbert estimates 200,000 civilians and 15,000 resistance fighters killed. The end date still needs a source.", related: ["ghetto-uprising", "bagration"]
},
{
  id: "paris-liberated", date: "1944-08-25",
  title: "The liberation of Paris",
  era: "ww2", place: "Western Europe", topics: ["Battle", "Resistance"],
  who: "French and American troops and the people of Paris, against the German occupiers. Charles de Gaulle took charge.",
  summary: "French and American troops entered Paris after its people had risen against the occupiers.",
  why: "The Allies had broken out of Normandy in late July, and the German front in France was collapsing.",
  result: "Charles de Gaulle took charge of a new French government.",
  sources: ["ushmm-dates", { title: "The Second World War: A Complete History, revised edition (1991), chapter 41, pages 578 and 580", publisher: "Martin Gilbert" }], check: "checked", related: ["overlord", "d-day", "antwerp-liberated", "operation-dragoon", "bulge"]
},
{"id": "dompaire", "date": "1944-09-12", "end": "1944-09-14", "title": "The tank battle of Dompaire", "era": "ww2", "place": "Lorraine, France", "topics": ["Battle"], "who": "Paul de Langlade's battle group of the French 2nd Armored Division and American fighter-bombers, against the German 112th Panzer Brigade.", "summary": "A new German tank brigade drove into the villages around Dompaire and stopped for the night. French tanks and tank destroyers closed in, and American aircraft struck four times. By the evening of 13 September about 60 German tanks were lost.", "why": "The brigade was sent to stop the American and French advance from the south of Patton's army. It had no scouts to tell it where the French were, but villagers told the French where the tanks were.", "result": "The brigade had started with 96 tanks. By 18 September it had seven left. That took one brigade out of Hitler's counterattack on Patton before it began.", "sources": ["cole-lor4", "cole-lor5", "wiki-dompaire", "whn-arr-blumberg"], "check": "checked", "uncertain": "The Army's history counts 34 Panthers and 26 Panzer IVs lost on 13 September, and a German report agreed. French losses, given as 44 killed and seven tanks, come from Wikipedia only. A German veteran remembered tanks burning in napalm. The Army's history speaks of bombs and rockets.", "related": ["arracourt", "paris-liberated"]},
{"id": "arracourt", "date": "1944-09-18", "end": "1944-09-29", "title": "The Battle of Arracourt", "era": "ww2", "place": "Lorraine, France", "topics": ["Battle"], "who": "The US 4th Armored Division under John S. Wood, above all Bruce C. Clarke's Combat Command A with Creighton Abrams's tank battalion, against the Fifth Panzer Army under Hasso von Manteuffel.", "summary": "German tank brigades attacked Patton's spearhead east of Nancy in thick fog. The Americans let them come close, moved around their sides and broke up one attack after another for eleven days.", "why": "Hitler wanted to cut off the front of Patton's Third Army and win back the line of the Moselle.", "result": "Of 262 German tanks and assault guns, 86 were destroyed and 114 damaged or broken down. Combat Command A lost 25 tanks and 7 tank destroyers. Patton's army still had to halt, because its fuel went to other fronts.", "more": [{"table": [["Date", "Where", "What happened"], ["18 September", "Lunéville", "The 111th Panzer Brigade attacks and is held."], ["19 September", "Lezey, Bezange and Réchicourt", "The 113th Panzer Brigade attacks in fog. The Americans claim 43 tanks."], ["20 September", "Ley and Moncourt", "A costly tank duel. Abrams takes Moncourt after dark."], ["22 September", "Juvelize", "The 111th Panzer Brigade is reduced to seven tanks."], ["24 September", "Château-Salins", "Fighter-bombers break up an attack on Combat Command B."], ["25 to 29 September", "Hills 265 and 318", "The last German attacks fail."]]}], "sources": ["cole-lor5", "gabel-lor", "wiki-arracourt", "whn-arr-barron", "whn-arr-blumberg", "barnes-arr"], "check": "checked", "uncertain": "The German losses are Steven Zaloga's count, quoted from Wikipedia. The Army's own history says that German losses cannot be stated exactly. The division claimed about 285 tanks and other armored vehicles destroyed or damaged, counted from its crossing of the Moselle.", "related": ["dompaire", "paris-liberated", "market-garden", "bulge"]},
{
  id: "leyte", date: "1944-10-20", end: "1944-10-26",
  title: "MacArthur returns and the Battle of Leyte Gulf",
  era: "ww2", place: "Philippines", topics: ["Battle", "Naval"],
  who: "American forces under MacArthur, against the Japanese navy and army.",
  summary: "American forces landed on Leyte in the Philippines. Days later the Japanese navy attacked and was decisively beaten.",
  why: "Taking the Philippines would cut Japan off from its oil in Southeast Asia.",
  result: "Japan's navy was finished as a fighting force. Its first organized kamikaze attacks came in this battle.",
  sources: ["wwii-philippines", { title: "The Second World War: A Complete History, revised edition (1991), chapter 43, pages 604 and 606", publisher: "Martin Gilbert" }], check: "partly", uncertain: "The landing date matches the linked page. Martin Gilbert confirms the first kamikaze attacks, on 25 October, which he calls the last day of the battle. The end date used here is a day later.", related: ["bataan", "iwo-jima"]
},
{
  id: "bulge", date: "1944-12-16", end: "1945-01-25",
  title: "The Battle of the Bulge",
  era: "ww2", place: "Western Europe", topics: ["Battle"],
  who: "The German army, against the Allies, more than 600,000 Americans among them.",
  summary: "Germany made a surprise attack through the Ardennes. More than 600,000 Americans fought in the battle, and 19,246 died by the Army's count.",
  why: "Hitler gambled that taking Antwerp would split the Allies.",
  result: "The attack failed and used up Germany's last reserves. SS troops murdered more than 80 American prisoners at Malmedy.",
  more: [
    { h: "The relief of Bastogne" },
    "By 20 December the Germans had surrounded the Belgian town of Bastogne, held by the 101st Airborne Division and other troops. Patton turned part of his Third Army north. The 4th Armored Division under Hugh Gaffey attacked from Arlon on 22 December. Its former commander, John S. Wood, who had led it across France, had been replaced less than three weeks before.",
    "On 26 December Creighton Abrams sent his last 20 medium tanks at the village of Assenois. Shortly before five in the afternoon Charles P. Boggess, in the leading tank, met engineers of the 101st outside the town. The 4th Armored lost about 1,000 men killed and wounded on the way.",
    { gallery: [{"src": "events/cobra-king-1944.jpg", "alt": "Five soldiers sit and stand on a Sherman tank in the snow. Chalked on its side is First in Bastogne", "caption": "The crew of Cobra King near Bastogne, December 1944: Charles P. Boggess, Milton Dickerman, James G. Murphy, Hubert S. Smith and Harold Hafner.", "credit": "US Army", "url": "https://commons.wikimedia.org/wiki/File:1944_Cobra_King_first_in_Bastogne.jpg"}] }
  ],
  sources: ["wwii-bulge", "army-cobra-king", "dvids-bastogne", "whn-abrams", { title: "The Second World War: A Complete History, revised edition (1991), chapter 43, pages 618 and 620", publisher: "Martin Gilbert" }], check: "checked", related: ["hurtgen-forest", "bastogne-siege", "cheneux", "arracourt", "paris-liberated", "market-garden", "antwerp-port-opens", "battle-of-the-scheldt", "berlin", "malmedy-massacre", "spring-awakening"]
},
{
  "era": "ww2",
  "check": "checked",
  "id": "bastogne-siege",
  "date": "1944-12-18",
  "end": "1944-12-27",
  "title": "The siege of Bastogne",
  "place": "Western Europe",
  "topics": ["Battle"],
  "who": "The American 101st Airborne Division under Anthony McAuliffe, with Combat Command B of the 10th Armored Division, the 705th Tank Destroyer Battalion and heavy artillery, against the XLVII Panzer Corps.",
  "summary": "American troops held the Belgian town of Bastogne, where seven roads met, against several German divisions. They were surrounded for about five days. Asked to surrender, McAuliffe answered with one word: \"Nuts!\"",
  "why": "The Germans needed the roads through the town for their drive to the Meuse. The Allies needed time to close the gap in their front.",
  "result": "The 4th Armored Division broke through from the south on the afternoon of 26 December. The town never fell. The whole 101st Airborne Division received the Distinguished Unit Citation.",
  "more": [
    {"h":"The race to the town"},
    "The 101st was resting in France when the Germans attacked. It had 805 officers and 11,035 men, and many lacked winter clothing. Maxwell Taylor was in the United States and Gerald Higgins in England, so the command fell to McAuliffe, who led the artillery. The men drove through the night in open trucks. Julian Ewell's 501st Regiment marched out to meet the Germans on the morning of 19 December.",
    {"h":"Surrounded"},
    "On the night of 19 December the Germans overran the division's medical station and took most of its doctors. Then they closed the ring. Cloud kept the planes away. By 24 December some batteries were down to ten shells a gun.",
    {"h":"Nuts"},
    "On 22 December four Germans came in under a white flag with a demand for surrender. McAuliffe muttered \"nuts\", and his staff thought that this said it best. Joseph Harper of the glider infantry carried the typed answer to the German officers, who did not understand it. He told them that it meant the same as \"go to hell\".",
    {"h":"From the air"},
    "The sky cleared on 23 December. Pathfinders jumped in with radar sets to guide the planes.",
    {"table":[["Day","Supply planes that reached the town"],["23 December","241"],["24 December","160"],["26 December","289, and 11 gliders with doctors and fuel"]]},
    "On Christmas morning German tanks and infantry broke into the lines west of the town. They were destroyed there. The next afternoon Charles P. Boggess reached the ring from the south."
  ],
  "sources": [
    "air-ard19",
    "air-mitchell",
    "army-cobra-king",
    {"title":"Anthony McAuliffe","publisher":"Wikipedia","url":"https://en.wikipedia.org/wiki/Anthony_McAuliffe"}
  ],
  "uncertain": "The losses depend on the days and units counted. The Army's history gives 1,641 for the 101st and 503 for the tank command. An Army study of 1986 gives the 101st 2,048 for 18 to 27 December. The division was not alone, though it is often remembered so.",
  "related": ["bulge","cheneux","malmedy-massacre","hells-highway"]
},
{
  "era": "ww2",
  "check": "checked",
  "id": "cheneux",
  "date": "1944-12-18",
  "end": "1945-01-29",
  "title": "The 82nd Airborne in the Ardennes: Cheneux, the Salm and Holzheim",
  "place": "Western Europe",
  "topics": ["Battle"],
  "who": "The American 82nd Airborne Division under James Gavin, against Joachim Peiper's SS column and other SS Panzer divisions.",
  "summary": "While the 101st held Bastogne, the 82nd held the northern side of the German breakthrough. At Cheneux one battalion crossed open fields against 20 mm guns and took the village from Peiper's men.",
  "why": "Peiper was racing for the bridges over the Meuse. The division had to stop him from getting out to the west and keep a way open for the American troops around St. Vith.",
  "result": "Peiper lost his last bridge over the Amblève and was cut off at La Gleize. The troops from St. Vith came out through the 82nd's lines. In January the division attacked back through deep snow.",
  "more": [
    {"h":"Cheneux, 20 and 21 December"},
    "The 1st Battalion of the 504th, under Willard Harrison, had almost no artillery behind it. It crossed fields strung with barbed wire in front of the guns. 225 men were killed or wounded. Company B had 18 men left and no officer, Company C 38 men and three officers.",
    {"h":"The crossroads"},
    "At Baraque de Fraiture a glider company of 116 men was sent to help hold a crossroads. When the SS took it on 23 December, 44 of them came back.",
    {"h":"Christmas Eve"},
    "Bernard Montgomery ordered a shorter line. The division drew back in the night of 24 December. The men disliked it, for they had never given up ground. Thomas Shanley commanded the troops who stayed to cover them, and got them out.",
    {"h":"Leonard Funk at Holzheim"},
    "On 29 January 1945 Leonard Funk, a former clerk, walked round a house corner and found that about 80 prisoners had been freed and were armed again. A German officer pushed a gun into his body. Funk slowly took his submachine gun from his shoulder, as if to hand it over, and opened fire. His men picked up weapons, and the Germans were killed or captured again. He received the Medal of Honor."
  ],
  "sources": [
    "air-ard15",
    "air-ard23",
    "air-82-italy",
    "air-moh82",
    {"title":"Leonard A. Funk Jr.","publisher":"Wikipedia","url":"https://en.wikipedia.org/wiki/Leonard_A._Funk_Jr."}
  ],
  "uncertain": "The division's own tables do not give its losses in the Ardennes apart from those in the Rhineland. Together they come to 670 dead and 2,073 wounded.",
  "related": ["bulge","bastogne-siege","malmedy-massacre"]
},
{
  id: "auschwitz-liberated", date: "1945-01-27",
  title: "The liberation of Auschwitz",
  era: "ww2", place: "Poland", topics: ["Holocaust"],
  who: "Soviet troops, about 7,000 prisoners still in the camp, and nearly 60,000 others whom the SS had marched away.",
  summary: "Soviet troops reached Auschwitz and found about 7,000 prisoners alive. Nine days before, the SS had begun marching nearly 60,000 others west.",
  why: "The Red Army's winter offensive was sweeping through Poland, and the SS was trying to hide the evidence.",
  result: "About 1.1 million people had been murdered there, most of them Jews. The date is now International Holocaust Remembrance Day.",
  sources: ["ushmm-dates", "camp-auschwitz", "camp-auschwitz-number", { title: "The Second World War: A Complete History, revised edition (1991), chapter 44, pages 631 and 634", publisher: "Martin Gilbert" }], check: "checked", uncertain: "The total of about 1.1 million is Franciszek Piper's estimate for the Auschwitz museum. The Soviet commission of 1945 gave four million, which was far too high.", related: ["wobbelin", "hungary-deportations", "sonderkommando-revolt", "auschwitz-trial", "nuremberg-opens"]
},
{
  id: "yalta", date: "1945-02-04", end: "1945-02-11",
  title: "The Yalta Conference",
  era: "ww2", place: "Soviet Union", topics: ["Diplomacy"],
  who: "Roosevelt, Churchill and Stalin.",
  summary: "Roosevelt, Churchill and Stalin planned the occupation of Germany, the United Nations and the future of Poland. Stalin agreed to fight Japan in return for territory.",
  why: "Victory in Europe was near, and the Red Army already held most of Eastern Europe.",
  result: "Stalin's promise of free elections in the east was not kept. Yalta became a symbol of Europe's division.",
  sources: ["state-yalta", { title: "The Second World War: A Complete History, revised edition (1991), chapter 45, page 638", publisher: "Martin Gilbert" }], check: "checked", related: ["tehran", "potsdam"]
},
{
  id: "iwo-jima", date: "1945-02-19", end: "1945-03-26",
  title: "The Battle of Iwo Jima",
  era: "ww2", place: "Pacific", topics: ["Battle"],
  who: "U.S. Marines, against 20,000 Japanese defenders.",
  summary: "U.S. Marines fought for more than five weeks to take a small volcanic island from 20,000 dug-in defenders. The battle killed 6,821 Americans and wounded 19,217.",
  why: "The island lay on the bombers' route to Japan.",
  result: "Only a few hundred Japanese were captured in the battle. The losses shaped fears about invading Japan itself.",
  more: ["About 500 Americans were killed on the first day. One was John Basilone, who had received the Medal of Honor for Guadalcanal and had asked to go back to the fighting."],
  sources: [{"title": "Iwo Jima: Amphibious Epic, chapter 3", "publisher": "US Marine Corps, 1954, at HyperWar", "url": "https://ibiblio.org/hyperwar/USMC/USMC-M-IwoJima/USMC-M-IwoJima-3.html"}, "wwii-iwo", { title: "The Second World War: A Complete History, revised edition (1991), chapter 45, pages 642 to 643", publisher: "Martin Gilbert" }], check: "checked", uncertain: "The exact end date still needs a source. The linked page says only that the fighting lasted more than five weeks, and Martin Gilbert puts the victory at the end of March. He counts 1,083 Japanese prisoners.", related: ["leyte", "okinawa"]
},
{
  id: "okinawa", date: "1945-04-01", end: "1945-06-22",
  title: "The Battle of Okinawa",
  era: "ww2", place: "Pacific", topics: ["Battle", "Naval"],
  who: "American forces, against the Japanese army, with the island's civilians caught between them.",
  summary: "The last big battle of the war cost about 12,000 American and 90,000 Japanese military lives. As many as 150,000 Okinawan civilians may have died.",
  why: "Okinawa was to be the base for invading Japan.",
  result: "The scale of death weighed on American leaders as they decided whether to use the atomic bomb.",
  sources: ["wwii-iwo", { title: "The Second World War: A Complete History, revised edition (1991), chapters 46 and 49, pages 655 to 657 and 700", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Civilian deaths are uncertain, and 150,000 is the high end. Martin Gilbert gives that figure in one place and 80,000 in another. He puts Japanese military deaths higher than the source used here, at 107,500 to more than 127,000. The Japanese commanders killed themselves before dawn on 22 June.", related: ["iwo-jima", "hiroshima"]
},
{
  id: "berlin", date: "1945-04-16", end: "1945-05-02",
  title: "The fall of Berlin and Hitler's death",
  era: "ww2", place: "Germany", topics: ["Battle", "Turning point"],
  who: "The Red Army, against the last German defenders. Hitler killed himself in his bunker.",
  summary: "The Red Army surrounded Berlin and fought its way in. Hitler killed himself in his bunker on 30 April, and the city surrendered on 2 May.",
  why: "Stalin wanted to reach Berlin before the Western Allies. American and Soviet troops had met at Torgau on 25 April.",
  result: "Goebbels and Himmler also killed themselves, so the most senior Nazi left to stand trial was Hermann Göring.",
  sources: ["ushmm-eastern", "ushmm-dates", "ushmm-imt", { title: "The Second World War: A Complete History, revised edition (1991), chapters 47, 48 and 49, pages 673, 681 to 683 and 695", publisher: "Martin Gilbert" }], check: "checked", related: ["remagen-bridge", "bulge", "mussolini-killed", "ve-day", "nuremberg-opens", "himmler-suicide"]
},
{
  id: "mussolini-killed", date: "1945-04-27", end: "1945-04-29",
  title: "The capture and death of Mussolini",
  era: "ww2", place: "Lake Como and Milan", topics: ["Turning point", "Resistance"],
  who: "Italian partisans, Mussolini and Clara Petacci.",
  summary: "Italian partisans caught Mussolini near Dongo on 27 April as he fled in a German convoy. They shot him and Clara Petacci the next day. On 29 April the bodies were hung up in a square in Milan.",
  why: "The Allies had broken through in northern Italy, and the partisans had called a general rising on 25 April. Resistance leaders chose to kill Mussolini rather than let the Allies take him.",
  result: "The Italian Social Republic collapsed. German forces in Italy signed a surrender on 29 April, and it took effect on 2 May.",
  sources: ["history-duce-final", "ushmm-italy", "ilpost-mussolini", "wiki-mussolini-death", { title: "The Second World War: A Complete History, revised edition (1991), chapter 47, page 676", publisher: "Martin Gilbert" }], check: "checked",
  uncertain: "Walter Audisio said that he fired the shots, and most accounts accept this. Other names have been put forward since. There was no trial, and why Petacci was killed is not settled.",
  related: ["gran-sasso-raid", "verona-trial", "berlin", "ve-day"]
},
{
  id: "ve-day", date: "1945-05-07", end: "1945-05-08",
  title: "Germany surrenders: VE Day",
  era: "ww2", place: "Europe", topics: ["Turning point", "Diplomacy"],
  who: "Germany, led by Admiral Dönitz after Hitler, and the Allies.",
  summary: "Germany signed an unconditional surrender at Reims on 7 May, to take effect late on 8 May. A second document was signed in Berlin at Stalin's insistence.",
  why: "Germany had been overrun, and its new leader, Admiral Dönitz, had nothing left to bargain with.",
  result: "The war in Europe was over, and the Allies took control of Germany. Russia marks Victory Day on 9 May because it was already past midnight in Moscow.",
  sources: ["ushmm-dates", "surrender-text", { title: "The Second World War: A Complete History, revised edition (1991), chapter 48, pages 689 to 690", publisher: "Martin Gilbert" }], check: "checked", related: ["remagen-bridge", "berlin", "potsdam", "london-charter"]
},
{
  id: "potsdam", date: "1945-07-17", end: "1945-08-02",
  title: "The Potsdam Conference",
  era: "ww2", place: "Germany", topics: ["Diplomacy"],
  who: "Truman, Stalin and Churchill, who was replaced partway by Clement Attlee.",
  summary: "Truman, Stalin and Churchill, who was replaced partway by Clement Attlee, settled how to run defeated Germany. They agreed to disarm it and to put war criminals on trial.",
  why: "The Allies had to turn wartime promises into plans, and trust between them was fading.",
  result: "The Potsdam Declaration warned Japan of \"prompt and utter destruction\". Truman had just learned that the atomic bomb worked.",
  sources: ["state-potsdam", "state-conferences", { title: "The Second World War: A Complete History, revised edition (1991), chapter 50, pages 704, 708 and 711", publisher: "Martin Gilbert" }], check: "checked", related: ["yalta", "hiroshima", "london-charter"]
},
{
  id: "hiroshima", date: "1945-08-06",
  title: "The atomic bombing of Hiroshima",
  era: "ww2", place: "Japan", topics: ["Air war", "Civilian bombing", "Technology", "Turning point"],
  who: "The United States, and the people of Hiroshima.",
  summary: "At 8:15 a.m. a single American bomb destroyed the centre of Hiroshima. Between 90,000 and 166,000 people died within four months.",
  why: "American leaders wanted to force a surrender without an invasion. Historians still debate how far the wish to impress the Soviet Union played a part, and whether Japan would have surrendered anyway.",
  result: "It was the first use of a nuclear weapon in war.",
  sources: ["ahf-bombings", "wwii-vj", { title: "The Second World War: A Complete History, revised edition (1991), chapter 50, pages 712 and 714", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Death tolls are estimates, because records and whole neighbourhoods were destroyed.", related: ["okinawa", "potsdam", "nagasaki"]
},
{
  id: "nagasaki", date: "1945-08-09",
  title: "Nagasaki is bombed and the Soviets attack Manchuria",
  era: "ww2", place: "Japan", topics: ["Air war", "Civilian bombing", "Battle"],
  who: "The United States and the Soviet Union, against Japan. Emperor Hirohito chose surrender.",
  summary: "A second atomic bomb killed about 40,000 people at once and about 70,000 by early 1946. On the same day Soviet armies invaded Japanese-held Manchuria.",
  why: "Japan had not yet answered the call to surrender. The Soviet Union was honouring its promise to join the war, and claiming its rewards.",
  result: "Japan's leaders were still split. Emperor Hirohito stepped in and chose surrender.",
  sources: ["wwii-nagasaki", "wwii-vj", "ahf-bombings", { title: "The Second World War: A Complete History, revised edition (1991), chapter 51, pages 715 to 716", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Estimates of deaths by the end of 1945 run up to 80,000.", related: ["hiroshima", "japan-surrenders", "yalta"]
},
{
  id: "japan-surrenders", date: "1945-08-15", end: "1945-09-02",
  title: "Japan surrenders and the war ends",
  gallery: [
    {"src": "events/japan-surrenders.jpg", "alt": "General Douglas MacArthur signs Japan's surrender aboard USS Missouri, September 1945.", "caption": "General Douglas MacArthur signs Japan's surrender aboard USS Missouri, September 1945.", "credit": "US National Archives 204835927", "url": "https://catalog.archives.gov/id/204835927"},
    {"src": "events/nimitz-signs-surrender-1945.jpg", "alt": "An admiral in khaki sits at a cloth-covered table on a ship's deck and signs a document. Three officers stand behind him beside a microphone, and rows of officers look on.", "caption": "Fleet Admiral Chester Nimitz signs the Instrument of Surrender for the United States aboard USS Missouri in Tokyo Bay, 2 September 1945. Standing behind him, from left: Douglas MacArthur, William Halsey and Forrest Sherman.", "credit": "US Navy, 80-G-701293, US National Archives 175540038", "url": "https://catalog.archives.gov/id/175540038"}
  ],
  era: "ww2", place: "Japan", topics: ["Turning point", "Diplomacy"],
  who: "Emperor Hirohito's Japan and the Allies.",
  summary: "Hirohito announced the surrender by radio on 15 August. The formal papers were signed aboard USS Missouri in Tokyo Bay on 2 September.",
  why: "The atomic bombs, the Soviet attack and the naval blockade had left no way to continue.",
  result: "The deadliest war in history was over. About 15 million soldiers had died in battle, and about 45 million civilians had died.",
  sources: ["wwii-vj", "na-surrender", "wwii-deaths", { title: "The Second World War: A Complete History, revised edition (1991), chapters 51 and 53, pages 717, 722 and 746", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Worldwide totals vary widely. The figures here come from the National WWII Museum, which warns that deaths in China may be badly undercounted. Martin Gilbert's total is lower, at more than 46 million.", related: ["nagasaki", "tokyo-trial"]
},
{
  id: "canaris-protest", date: "1939-09-12",
  title: "Canaris protests on Hitler's train",
  era: "ww2", place: "Poland", topics: ["Genocide and war crimes", "Resistance", "Intelligence"],
  who: "Wilhelm Canaris, Wilhelm Keitel, and Erwin Lahousen, who wrote the talk down.",
  summary: "In Hitler's command train, Wilhelm Canaris warned Wilhelm Keitel about the planned shooting of Polish nobles, clergy and educated people. He said the world would one day hold the Wehrmacht responsible.",
  why: "As head of military intelligence, Canaris knew of the plans to destroy Poland's leading classes.",
  result: "Keitel answered that Hitler had already decided, and the killings went on. Erwin Lahousen wrote the talk down. In November 1945 he described it to the court at Nuremberg.",
  sources: ["avalon-lahousen", "wiki-canaris", { title: "The Second World War: A Complete History, revised edition (1991), chapter 1, page 8", publisher: "Martin Gilbert" }], check: "checked", uncertain: "The account comes from Lahousen's testimony and notes. German Wikipedia dates the protest to 14 September. Martin Gilbert gives 12 September, as here.", related: ["invasion-of-poland", "canaris-abwehr", "canaris-execution", "nuremberg-opens"]
},
{
  id: "canaris-execution", date: "1945-04-09",
  title: "Canaris, Oster and Bonhoeffer are hanged at Flossenbürg",
  era: "ww2", place: "Germany", topics: ["Resistance", "Genocide and war crimes"],
  who: "Wilhelm Canaris, Hans Oster, Dietrich Bonhoeffer, Karl Sack and Ludwig Gehre, killed by the SS on Hitler's order.",
  summary: "The SS hanged Wilhelm Canaris, Hans Oster, Dietrich Bonhoeffer, Karl Sack and Ludwig Gehre in the prison yard of Flossenbürg concentration camp, after a trial the day before without witnesses or defense lawyers.",
  why: "Canaris's diary had been found at Zossen in early April. When Hitler was shown it, he ordered the conspirators killed.",
  result: "American troops reached the camp two weeks later. The SS judge, Otto Thorbeck, was cleared by West Germany's highest criminal court in 1956, a ruling that the court's president called shameful in 2002.",
  sources: ["gdw-canaris", "lemo-canaris", "cryptocellar-huppenkothen", "wiki-thorbeck", "wiki-dohnanyi", "de-wiki-canaris", { title: "The Second World War: A Complete History, revised edition (1991), chapter 46, page 660", publisher: "Martin Gilbert" }], check: "checked", uncertain: "The only accounts of the trial come from its judge and its prosecutor. How the diary reached Hitler rests on Wikipedia.", related: ["july-20-plot", "canaris-abwehr", "canaris-protest", "berlin"]
},
{
id: "u-559", date: "1942-10-30", title: "The code books of U-559", era: "ww2", place: "Off Egypt, Mediterranean Sea", topics: ["Naval", "Intelligence", "Turning point"],
  ships: { "de-type7c": ["forced [U-559] to"] },
who: "Lieutenant Tony Fasson, Able Seaman Colin Grazier and canteen assistant Tommy Brown of the British destroyer HMS Petard, and the crew of the German submarine U-559.",
summary: "British warships forced U-559 to the surface off the coast of Egypt after a long hunt. Three men from HMS Petard boarded her as she filled with water. Fasson and Grazier passed up code books, and Brown carried them to the boat. The submarine went down suddenly, and Fasson and Grazier drowned.",
why: "Germany had changed the cipher of its Atlantic submarines in February 1942. The Allies called the new one Shark, and for months could not read it. The convoys were sailing half blind.",
result: "The books reached Bletchley Park on 24 November. By mid-December the codebreakers were reading Shark again and could steer convoys away from danger. Fasson and Grazier were given the George Cross, and Brown the George Medal.",
sources: ["nms-u559", "sale-shark", "wiki-petard", { title: "The Second World War: A Complete History, revised edition (1991), chapter 27, page 374", publisher: "Martin Gilbert" }], check: "checked",
uncertain: "Accounts differ on whether the men swam to the submarine or jumped on board from the destroyer. Martin Gilbert says that the men also brought out the submarine's Enigma machine.",
related: ["battle-of-the-atlantic", "ultra", "convoy-battles-1943"]
},
{
id: "operation-torch", date: "1942-11-08", end: "1942-11-16", title: "Operation Torch: landings in French North Africa", era: "ww2", place: "North Africa", topics: ["Battle", "Naval", "Turning point"],
who: "About 107,000 American and British troops under Dwight D. Eisenhower, against the forces of Vichy France in Morocco and Algeria.",
summary: "Allied troops came ashore near Casablanca, Oran and Algiers. Some French units fought back for about three days. Then the senior Vichy commander, Admiral François Darlan, ordered them to stop.",
why: "Roosevelt and Churchill wanted American troops in action against Germany in 1942, and they were not yet strong enough to land in France. Troops in the west of North Africa could also trap Rommel's army between two fronts.",
result: "The US Army counted 526 of its soldiers killed. Germany occupied the rest of France and rushed troops to Tunisia, where the fighting went on until 13 May 1943. Eisenhower's deal with Darlan saved lives but was widely condemned. Darlan was shot dead on 24 December.",
sources: ["ushmm-torch", "cmh-algeria", "iwm-africa", "wiki-torch", { title: "The Second World War: A Complete History, revised edition (1991), chapters 27 and 28, pages 375 to 376 and 389", publisher: "Martin Gilbert" }], check: "checked",
uncertain: "Troop numbers differ between histories, depending on whether only the first landings are counted.",
related: ["el-alamein", "toulon-scuttling", "casablanca", "kasserine"]
},
{
id: "naval-battle-guadalcanal", date: "1942-11-12", end: "1942-11-15", title: "The Naval Battle of Guadalcanal", era: "ww2", place: "Pacific", topics: ["Battle", "Naval", "Turning point"],
who: "American warships under Daniel Callaghan, Norman Scott and Willis Lee, with aircraft from Guadalcanal and the carrier Enterprise, against a Japanese force of battleships, escorts and troop transports.",
summary: "Japan sent battleships to shell the American airfield, and eleven transports with troops to retake the island. Two fights at night, at very close range, and air attacks by day broke up both.",
why: "The airfield on Guadalcanal gave the Americans control of the sea by day. Japan could not land enough men and supplies until it was put out of action.",
result: "Japan lost the battleships Hiei and Kirishima and all eleven transports. The Americans lost two cruisers and seven destroyers. Callaghan and Scott were both killed. Japan never again tried to land a large force, and gave up the island in February 1943.",
sources: ["nhhc-naval-guadalcanal", "nhhc-friday-13th", "wiki-naval-guadalcanal", { title: "The Second World War: A Complete History, revised edition (1991), chapter 27, page 377", publisher: "Martin Gilbert" }], check: "checked",
uncertain: "The Navy gives a total of 1,429 dead for the first night and the day after it, but its own list by ship adds up to 1,439.",
related: ["guadalcanal", "midway"]
},
{
id: "toulon-scuttling", date: "1942-11-27", title: "The French fleet sinks itself at Toulon", era: "ww2", place: "Toulon, France", topics: ["Naval"],
who: "The crews of the French fleet of Vichy France, against German troops sent to seize the ships.",
summary: "Before dawn German troops broke into the naval base at Toulon. The French crews opened the valves and set off charges, and 77 vessels were destroyed, among them three battleships, seven cruisers and 15 destroyers.",
why: "Hitler had occupied the south of France after the Allied landings in North Africa, and wanted the ships. The French navy had promised in 1940 that Germany would never have them.",
result: "Germany did not get the fleet, but neither did the Allies. A few submarines escaped. Vichy France had lost its last strong card.",
sources: ["wiki-toulon", { title: "The Second World War: A Complete History, revised edition (1991), chapter 28, page 383", publisher: "Martin Gilbert" }], check: "partly",
uncertain: "The numbers of ships come from Wikipedia only, and counts differ on which small craft to include. Martin Gilbert names 57 ships sunk: four battleships and battle-cruisers, six cruisers, 30 destroyers, 16 submarines and an aircraft transport.",
related: ["operation-torch", "fall-of-france"]
},
{
id: "barents-sea", date: "1942-12-31", title: "The Battle of the Barents Sea", era: "ww2", place: "Barents Sea, north of Norway", topics: ["Battle", "Naval"],
  ships: { "gb-a-b": ["destroyer [Achates]"], "gb-halcyon": ["minesweeper [Bramble]"] },
who: "British destroyers under Captain Robert Sherbrooke, later joined by two cruisers, against the German heavy ships Admiral Hipper and Lützow and six destroyers.",
summary: "Convoy JW 51B was carrying supplies to Russia with 14 merchant ships when the German force attacked in the Arctic half-light. Sherbrooke's destroyers kept turning toward the bigger ships as if to fire torpedoes, and held them off until the cruisers came up.",
why: "Germany wanted to cut the Arctic route to the Soviet Union. Its captains had also been told to take no great risks with the big ships, and that made them cautious.",
result: "No merchant ship was sunk. The British lost the destroyer Achates, the minesweeper Bramble and about 250 men. The Germans lost the destroyer Friedrich Eckoldt. Hitler was so angry that he ordered the big ships scrapped. Erich Raeder resigned, and Karl Dönitz took over the navy on 30 January 1943.",
sources: ["usni-barents", "wiki-barents", { title: "The Second World War: A Complete History, revised edition (1991), chapter 28, page 389", publisher: "Martin Gilbert" }], check: "checked",
related: ["battle-of-the-atlantic", "convoy-battles-1943"]
},
{"id": "sidi-bou-zid", "date": "1943-02-14", "end": "1943-02-17", "title": "The Battle of Sidi Bou Zid", "era": "ww2", "place": "North Africa", "topics": ["Battle"], "who": "The US 1st Armored Division under Orlando Ward and the 168th Infantry under Thomas D. Drake, against two German panzer divisions directed by Heinz Ziegler for Hans-Jürgen von Arnim.", "summary": "At dawn on 14 February two panzer divisions came through the mountain passes of central Tunisia. They cut off about 2,000 American soldiers on three hills and destroyed 44 tanks in a day. An American tank battalion that counterattacked the next afternoon was almost wiped out. The Germans went on to take the town of Sbeitla on the 17th.", "why": "The Germans wanted to push the Allies away from the road between their two armies in Tunisia. The Americans were spread over hills too far apart to help each other, and Allied intelligence expected the main blow farther north.", "result": "About 1,400 of the men on the hills were captured. The Allies gave up the plain and fell back to the mountains behind it, and Rommel turned his attack to the Kasserine Pass.", "sources": ["kas-howe20", "kas-howe21", "kas-howe22", "kas-cmh", "kas-wiki-sidi", {"title": "The Second World War: A Complete History, revised edition (1991), chapter 30, page 402", "publisher": "Martin Gilbert"}], "check": "checked", "uncertain": "The figures of 2,546 men and 103 tanks appear in one Army history as American losses and in another as a claim by the 21st Panzer Division.", "related": ["kasserine", "operation-torch", "el-alamein"]},
{"id": "kasserine", "date": "1943-02-14", "end": "1943-02-22", "title": "The Battle of Kasserine Pass", "era": "ww2", "place": "North Africa", "topics": ["Battle"], "who": "The American II Corps under Lloyd Fredendall with British and French units, against German and Italian troops under Erwin Rommel and Hans-Jürgen von Arnim.", "summary": "In the first large fight between American and German troops in the war, the Germans drove the Americans back up to 50 miles through the mountains of western Tunisia. They broke through the Kasserine Pass on 20 February. American and British troops then held them on the roads to Tébessa and Thala, and on 22 February Rommel ordered a withdrawal.", "why": "Rommel wanted to break the Allied line in the west before Montgomery reached him from the east. The American troops were new to battle and badly spread out.", "result": "It was a painful defeat but not a lasting one. The Allies had the pass back by 25 February. George Patton replaced Fredendall on 6 March, and the US Army changed its training and the way it used tanks, guns and aircraft together. Three months later the Axis surrendered in Tunisia.", "sources": ["kas-howe23", "kas-howe24", "wwii-kasserine", "iwm-africa", "kas-wiki", "wiki-tunisia", {"title": "The Second World War: A Complete History, revised edition (1991), chapter 30, page 402", "publisher": "Martin Gilbert"}], "check": "checked", "uncertain": "Loss figures vary with the days and the units that are counted. American losses are given as anything from about 2,000 to more than 6,000 men.", "related": ["sidi-bou-zid", "operation-torch", "el-alamein", "italy-surrenders"]},
{
id: "kharkov-1943", date: "1943-02-19", end: "1943-03-18", title: "The German counterattack at Kharkov", era: "ww2", place: "Eastern Front", topics: ["Battle"],
who: "German Army Group South under Erich von Manstein, with an SS tank corps, against the Red Army.",
summary: "After Stalingrad the Red Army pushed west and took Kharkov, in Ukraine, in mid-February. It had run ahead of its supplies. Manstein struck its flank, retook the city after days of street fighting, and took Belgorod on 18 March.",
why: "Stalin hoped to break the whole German front in the south before the spring mud. Manstein saw that the Soviet armies were worn out and too far forward.",
result: "It was the last big German victory in the east. The front settled around a bulge at Kursk, which Germany attacked in July and failed to take. Soviet troops retook Kharkov for good in August 1943.",
sources: ["how-kharkov", "wiki-kharkov-third", { title: "The Second World War: A Complete History, revised edition (1991), chapter 30, pages 410 and 412", publisher: "Martin Gilbert" }], check: "partly",
uncertain: "The Soviet losses, put at more than 80,000, come from Wikipedia only. Martin Gilbert gives more than 23,000 Soviet dead by 10 March.",
related: ["stalingrad", "kursk"]
},
{
id: "convoy-battles-1943", date: "1943-03-16", end: "1943-05-24", title: "The convoy battles of spring 1943", era: "ww2", place: "Atlantic Ocean", topics: ["Battle", "Naval", "Air war", "Turning point"],
who: "German wolf packs under Karl Dönitz, against convoys and their escorts directed by Admiral Max Horton from Liverpool.",
summary: "In March wolf packs sank 22 ships from convoys SC 122 and HX 229 for the loss of one submarine. Early in May about 40 submarines attacked convoy ONS 5. They sank 13 ships but lost six of their own. By the end of May Germany had lost more than 40 submarines in a single month.",
why: "Allied armies in Britain and Africa lived on what the convoys carried. In the spring the escorts at last had enough ships, small aircraft carriers, long-range bombers and radar that submarines could not detect.",
result: "On 24 May Dönitz called his submarines out of the North Atlantic. They came back later in the year, but never again threatened to cut the route.",
sources: ["nhhc-atlantic-1943", "rn-black-may", "fisher-numbers", "ub-losses-1943", "wiki-hx229", "wiki-ons5", "wiki-black-may", { title: "The Second World War: A Complete History, revised edition (1991), chapter 31, pages 425 and 431", publisher: "Martin Gilbert" }], check: "checked",
uncertain: "Counts of submarines lost in May 1943 run from 34 to 44, depending on which waters and causes are included. The figures for ONS 5 rest mainly on Wikipedia. Martin Gilbert gives 11 ships lost from that convoy.",
related: ["battle-of-the-atlantic", "u-559", "ultra"]
},
{
id: "new-guinea-1942", date: "1942-07-21", end: "1943-01-22", title: "New Guinea: from the Kokoda Track to Buna", era: "ww2", place: "Papua, New Guinea", topics: ["Battle", "Turning point"],
who: "Australian and American troops under Douglas MacArthur and Thomas Blamey, with Papuan soldiers and carriers, against Japanese troops first led by Tomitarō Horii.",
summary: "Japanese troops landed on the north coast of Papua and marched over the mountains toward Port Moresby. Australian troops fought them along the Kokoda Track and beat a second landing at Milne Bay. The Japanese were then driven back to the coast and beaten at Gona, Buna and Sanananda.",
why: "The Battle of the Coral Sea had stopped Japan from taking Port Moresby by sea, so it tried by land. From there its aircraft could have reached northern Australia.",
result: "The Allies held Papua and lost 3,095 dead, most of them Australians. The Japanese lost about 12,000 men. Together with Guadalcanal it ended Japan's advance in the South Pacific.",
more: [
  { h: "Over the mountains" },
  "The first Japanese troops came ashore near Gona and Buna on 21 July 1942. Only a few hundred Australian and Papuan soldiers stood in their way. The path over the Owen Stanley mountains was steep, wet and too narrow for vehicles. Everything had to be carried or dropped from aircraft. Papuan men, many of them made to serve, brought up supplies and carried the wounded back.",
  "By the middle of September the Japanese were on the ridge at Ioribaiwa, about 25 to 30 miles from Port Moresby. They were short of food. On 18 September Horii was ordered to go back, because Japan needed its strength for Guadalcanal. He drowned in November while trying to get away by river and sea.",
  { h: "Milne Bay" },
  "On the night of 25 to 26 August Japanese marines landed at Milne Bay, on the eastern tip of the island, to take the airfields there. They expected little resistance and met thousands of Australians and some American engineers. After about ten days the survivors were taken off by sea.",
  { h: "Buna, Gona and Sanananda" },
  "On 16 November Australian and American troops attacked the beach positions. Allied intelligence had put the defenders at 1,500 to 2,000. There were about 6,500, in log bunkers that could hardly be seen, with swamp on all sides. The American 32nd Division was new to battle and had few heavy guns.",
  "MacArthur sent Robert Eichelberger to take over, with the order to take Buna or not come back alive. Eichelberger dismissed the division's commander, Edwin Harding. The Australians took Gona on 9 December. Buna fell at the start of January, and the last resistance at Sanananda ended on 22 January 1943.",
  { gallery: [{ src: "buna-wounded-1942.jpg", alt: "A Papuan man leads a soldier with bandaged eyes along a path through tall grass.", caption: "A Papuan orderly leads a wounded Australian soldier near Buna, 25 December 1942.", credit: "George Silk", url: "https://commons.wikimedia.org/wiki/File:Wounded_Australian_soldier_led_by_a_Papuan_orderly_at_Buna.jpg" }] },
  { h: "What it cost" },
  { table: [
    ["Losses", "Dead", "Wounded"],
    ["Australians", "2,165", "3,533"],
    ["Americans", "930, with the missing", "1,918"],
    ["Japanese", "About 12,000 lost, of 16,000 to 17,000 sent", "Not known"]
  ] },
  "Disease took far more men out of the line than the enemy did. In the 32nd Division alone 7,125 men fell ill, about two out of three. The US Army's historian of the campaign called it one of the costliest victories of the Pacific war for the number of troops engaged."
],
sources: ["milner-papua", "cmh-papua", "nma-kokoda", "wiki-kokoda", "wiki-buna-gona", { title: "The Second World War: A Complete History, revised edition (1991), chapters 25, 26 and 29, pages 345, 361 and 391", publisher: "Martin Gilbert" }], check: "checked",
uncertain: "Figures differ. The National Museum of Australia puts Japanese deaths at over 13,000. Many Australians feared an invasion in 1942. According to Wikipedia, the Japanese high command had considered one in February and judged it beyond its means. The American dead in the table include 66 missing.",
related: ["coral-sea", "guadalcanal", "naval-battle-guadalcanal"]
},
{
 "id": "hess-flight",
 "date": "1941-05-10",
 "title": "Rudolf Hess flies to Scotland",
 "era": "ww2",
 "place": "Eaglesham, Scotland",
 "topics": [
  "Diplomacy",
  "Air war"
 ],
 "who": "Rudolf Hess, Hitler's deputy, the Duke of Hamilton, whom he wanted to see, and Ivone Kirkpatrick, who identified him.",
 "summary": "Hess took off alone from Augsburg in a Messerschmitt Bf 110 and parachuted into a field near Eaglesham late that night. A ploughman, David McLean, found him. He gave a false name, Alfred Horn, and told the Duke of Hamilton the next day who he was.",
 "why": "Hess said he had come without Hitler's knowledge to end the war between Germany and Britain. The invasion of the Soviet Union was six weeks away. Whether he wanted peace, a free hand for that attack, or his old place beside Hitler is still argued over.",
 "result": "Britain refused to negotiate and held him as a prisoner until 1945. Hitler declared him deluded, stripped him of his offices and gave his work to Martin Bormann. Stalin suspected a secret deal.",
 "sources": [
  "hansard-hess-1943",
  "imt-hess-case",
  "avalon-ribbentrop-duce",
  "iwm-hess",
  "smithsonian-hess-flight",
  "wiki-hess",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 14, page 181",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "Nearly all evidence points to Hess acting without Hitler's order. His adjutant Karlheinz Pintsch wrote the opposite in 1948, as a prisoner of the Soviets. The exact times of the flight rest on Wikipedia, which cites Roy Nesbit and Georges van Acker.",
 "related": [
  "hess-deputy",
  "blitz",
  "barbarossa",
  "nuremberg-verdicts",
  "spandau"
 ]
},
{
 "id": "heydrich-lidice",
 "date": "1942-05-27",
 "end": "1942-06-24",
 "title": "The attack on Heydrich and the destruction of Lidice",
 "era": "ww2",
 "place": "Czechoslovakia",
 "topics": [
  "Resistance",
  "Genocide and war crimes"
 ],
 "who": "Jozef Gabčík and Jan Kubiš, soldiers of the Czechoslovak forces in Britain, against Reinhard Heydrich. The victims of the reprisals were the people of Lidice, Ležáky and many others.",
 "summary": "Gabčík and Kubiš stopped Heydrich's open car at a bend in a Prague street. Gabčík's gun jammed, and Kubiš threw a grenade that wounded Heydrich. He died of infection on 4 June. On the night of 9 to 10 June SS men and police surrounded the village of Lidice and shot 173 men and boys. On 24 June the adults of the hamlet of Ležáky were shot.",
 "why": "Heydrich ruled the Czech lands by terror and was one of the chief organizers of the Holocaust. The Czechoslovak government in exile and Britain's Special Operations Executive planned the attack. Hitler ordered revenge, although Lidice had nothing to do with it.",
 "result": "Of the women of Lidice 203 were sent to camps, where 53 died. About 80 children were murdered, probably by gas at Chelmno. Gabčík, Kubiš and other parachutists were found in a Prague church on 18 June and died there. The name of Lidice became a symbol around the world, and the village was rebuilt after the war.",
 "sources": [
  "ushmm-lidice",
  "wiki-anthropoid",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 24, pages 327 and 331 to 334",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The museum counts 173 men and boys shot in the village and more than 20 other villagers shot in Prague. Martin Gilbert gives 199 men, and says that all the women and children were killed, which later research does not bear out.",
 "related": [
  "wannsee",
  "himmler-police-chief",
  "prague",
  "oradour"
 ]
},
{
 "id": "posen-speech",
 "date": "1943-10-04",
 "title": "Himmler speaks openly about the murder of the Jews",
 "era": "ww2",
 "place": "Poland",
 "topics": [
  "Holocaust",
  "Genocide and war crimes"
 ],
 "who": "Heinrich Himmler and 92 senior SS officers at Posen, now Poznań.",
 "summary": "In a speech of several hours Himmler said that by the \"evacuation\" of the Jews he meant their extermination. He praised his men for having seen heaps of corpses and stayed \"decent\". He also said that he did not care in the slightest what happened to a Russian or a Czech. Two days later he spoke in the same way to the regional leaders of the party.",
 "why": "Germany was losing in the east. One likely purpose was to make every listener share the knowledge, and so the guilt. Officers who had missed the speech were sent a copy and had to confirm that they had received it.",
 "result": "Himmler said that this page of history would never be written. His notes, a recording and a typed copy of 115 pages were all captured. The typed copy became a document at Nuremberg, and the speech is among the clearest proofs that the leaders of the SS knew what they were doing.",
 "sources": [
  "posen-1919ps",
  "posen-text",
  "wwii-posen",
  "wiki-posen",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 33, pages 465 to 466",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The number of listeners and the use of the copies rest on Wikipedia. Sources disagree on whether the speech was given in the town hall or a hotel.",
 "related": [
  "wannsee",
  "treblinka-deportations",
  "ghetto-uprising",
  "nuremberg-opens"
 ]
},
{
 "id": "oradour",
 "date": "1944-06-10",
 "title": "The massacre at Oradour-sur-Glane",
 "era": "ww2",
 "place": "Western Europe",
 "topics": [
  "Genocide and war crimes"
 ],
 "who": "A company of the SS division Das Reich under Adolf Diekmann, and the people of a French village. Marguerite Rouffanche was the only one to escape from the church.",
 "summary": "SS soldiers surrounded the village, near Limoges, and drove everyone together. They shot 197 men in barns and set the barns on fire. They locked 240 women and 205 children in the church and killed them with grenades, bullets and fire. In all 642 people died.",
 "why": "The division was marching north after D-Day with orders to crush the French Resistance. The day before, it had hanged 99 men at Tulle. Why Oradour was chosen is still disputed. No weapons store or resistance base has been shown to have been there.",
 "result": "Diekmann was killed in Normandy about three weeks later. In 1953 a French court convicted 20 former soldiers, many of them from Alsace, and an amnesty and pardons freed them all within five years. The ruins were kept as a memorial, and a new village was built beside them.",
 "sources": [
  "ushmm-oradour",
  "wwii-oradour",
  "wiki-oradour",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 38, page 537",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "Since a further victim was identified in 2020, the number is also given as 643. The Wikipedia account of the sentences of 1953 differs from the museum's, which is used here.",
 "related": [
  "d-day",
  "overlord",
  "ardenne-abbey",
  "heydrich-lidice",
  "malmedy-massacre"
 ]
},
{
 "id": "malmedy-massacre",
 "date": "1944-12-17",
 "title": "The murder of American prisoners near Malmedy",
 "era": "ww2",
 "place": "Western Europe",
 "topics": [
  "Genocide and war crimes"
 ],
 "who": "SS troops led by Joachim Peiper, and captured men of Battery B, 285th Field Artillery Observation Battalion.",
 "summary": "On the second day of the Battle of the Bulge Peiper's column met a small American convoy at the Baugnez crossroads, south of Malmedy in Belgium. The Americans surrendered and were lined up in a field. The SS men opened fire and killed 84 of them. Just over 40 lived by running or by lying still among the dead.",
 "why": "Peiper's force had to move fast and had been fighting without mercy in the Soviet Union. Prosecutors argued that its officers had told the men to take no prisoners.",
 "result": "The news spread quickly and hardened the American troops, and some of them shot German prisoners in return. In 1946 a US military court at Dachau convicted all the SS men on trial over the killings. Peiper and more than 40 others were sentenced to death, but nobody was executed, and all were free by the end of 1956.",
 "more": [
  {
   "h": "The trial and the quarrel over it"
  },
  "The court tried 74 men, including Peiper and his army commander, Sepp Dietrich. They said that confessions had been forced out of them with beatings and mock trials. Their American lawyer, Willis Everett, took the case as far as the Supreme Court. A Senate inquiry in 1949 rejected most of the claims but found faults in the way the case had been prepared.",
  {
   "gallery": [
    {
     "src": "malmedy-trial-1946.jpg",
     "alt": "Rows of men with numbers hung round their necks sit in a courtroom",
     "caption": "The Malmedy trial at Dachau, July 1946. Joachim Peiper is third from the left in the first row.",
     "credit": "US Army Signal Corps",
     "url": "https://commons.wikimedia.org/wiki/File:Malmedyprocessen.jpg"
    }
   ]
  }
 ],
 "sources": [
  "ushmm-malmedy",
  "wwii-malmedy",
  "wiki-peiper",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 43, pages 620 to 621",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The number of death sentences is given as 43 or 46. Martin Gilbert writes of 72 bodies.",
 "related": [
  "bulge",
  "oradour",
  "ardenne-abbey",
  "subsequent-trials"
 ]
},
{
 "id": "himmler-suicide",
 "date": "1945-05-23",
 "title": "Himmler is caught and kills himself",
 "era": "ww2",
 "place": "Lüneburg, Germany",
 "topics": [
  "Genocide and war crimes"
 ],
 "who": "Heinrich Himmler, travelling as Sergeant Heinrich Hitzinger, and the British soldiers who held him.",
 "summary": "Himmler was stopped near Bremervörde with false papers and taken to a British camp. On the evening of 23 May he asked for the commandant and gave his real name. While an army doctor was searching his mouth he bit on a capsule of cyanide, and he died within minutes.",
 "why": "Hitler had dismissed him in April for offering to surrender to the West, and the new head of state, Karl Dönitz, wanted nothing to do with him. As head of the SS he could expect to hang.",
 "result": "He was buried in an unmarked grave near Lüneburg. With Himmler and Heydrich dead, Ernst Kaltenbrunner stood for the SS at the Nuremberg trial.",
 "sources": [
  "mim-himmler",
  "ushmm-himmler",
  "ushmm-ss-decline",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 49, page 695",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The US Holocaust Memorial Museum says that Soviet soldiers stopped him on 20 May and handed him to the British. A British military museum describes a British patrol on 22 May.",
 "related": [
  "berlin",
  "ve-day",
  "nuremberg-opens",
  "nuremberg-verdicts"
 ]
},
{
 "id": "wormhout-massacre",
 "date": "1940-05-28",
 "title": "The murder of prisoners at Wormhout",
 "era": "ww2",
 "place": "Western Europe",
 "topics": [
  "Genocide and war crimes"
 ],
 "who": "Men of the second battalion of the Leibstandarte, Hitler's SS guard regiment under Sepp Dietrich, and captured soldiers of the Royal Warwickshire Regiment, the Cheshire Regiment and the Royal Artillery, with at least one Frenchman.",
 "summary": "British troops held Wormhout, in the north of France, to cover the retreat to Dunkirk. When they ran out of ammunition the SS drove about 100 prisoners into a barn at La Plaine au Bois, near Esquelbecq. They threw in grenades and shot those who were still alive. About 80 were killed.",
 "why": "The defenders had held up the regiment for most of the day, put a battalion commander out of action and pinned Dietrich himself in a ditch. The SS men took revenge. It has never been proved who gave the order.",
 "result": "A few wounded men lived, some helped by local people and later by German army medics. British investigators took up the case after the war, but witnesses were dead or kept silent. A German prosecutor reopened it in 1988 and found too little evidence. Wilhelm Mohnke, who had taken over the battalion, denied everything and died in 2001. Nobody was ever tried.",
 "more": [
  {
   "h": "Lynn-Allen and Evans"
  },
  "Two sergeants, Stanley Moore and Augustus Jennings, threw themselves on grenades to shield the others. Captain James Lynn-Allen pulled Private Bert Evans, who was wounded, out of the barn and got him to a pond about 200 yards away. An SS man found them there and shot them both. Lynn-Allen was killed. Evans survived and died in 2013, the last man who had been in the barn.",
  {
   "h": "The place today"
  },
  "A Franco-British association bought the field in 2000. A copy of the barn stands there now, and the site is open to visitors."
 ],
 "sources": [
  "historynet-wormhout",
  "historyhit-wormhout",
  "cdm-wormhout",
  "wiki-wormhout",
  "ndb-dietrich",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 6, page 78",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The number of dead is given as 80, 81 or \"more than 80\", and the number of survivors varies from 6 to 13 or more. The village is also spelled Wormhoudt.",
 "related": [
  "dunkirk",
  "fall-of-france",
  "malmedy-massacre",
  "ardenne-abbey"
 ]
},
{
 "id": "spring-awakening",
 "date": "1945-03-06",
 "end": "1945-03-15",
 "title": "Germany's last offensive, at Lake Balaton",
 "era": "ww2",
 "place": "Eastern Front",
 "topics": [
  "Battle"
 ],
 "who": "The Sixth SS Panzer Army under Sepp Dietrich and other German armies, about 260,000 men, against the Soviet 3rd Ukrainian Front under Fyodor Tolbukhin with about 465,000, and its Bulgarian and Yugoslav allies.",
 "summary": "Hitler sent his best remaining tanks to western Hungary instead of to the Oder, where they might have covered Berlin. The operation was called Spring Awakening. The ground had thawed, and tanks and guns stuck in deep mud. After ten days the attack stopped well short of its goal.",
 "why": "Hitler wanted to protect the oil fields at Nagykanizsa, the last large ones that Germany had, and to keep the Red Army away from Vienna. Heinz Guderian, the army's chief of staff, and Dietrich both wanted the tanks used in front of Berlin.",
 "result": "The Red Army struck back on 16 March and by 19 March had retaken everything it had lost. Vienna fell on 13 April. Hitler punished his SS divisions by ordering them to take the honor bands off their sleeves.",
 "sources": [
  "whn-balaton",
  "wiki-spring-awakening",
  "whn-vienna",
  "beevor-berlin-12"
 ],
 "check": "partly",
 "uncertain": "The strengths come from Wikipedia. The order about the sleeve bands is told in several versions. Most of the bands had been removed earlier for secrecy, and Dietrich is said not to have passed the order on.",
 "related": [
  "bulge",
  "berlin",
  "malmedy-massacre"
 ]
},
{
 "id": "liberty-ships",
 "date": "1941-09-27",
 "title": "The first Liberty ship is launched",
 "era": "ww2",
 "place": "Baltimore, Maryland",
 "topics": [
  "Economy",
  "Technology",
  "Naval"
 ],
 "who": "The US Maritime Commission under Emory Land, builders such as Henry J. Kaiser, and the men and women of 18 American shipyards.",
 "summary": "The Patrick Henry slid into the water at Baltimore on 27 September 1941, the first of a new kind of plain, slow cargo ship made to one design. Fourteen emergency ships were launched around the country that day. By 1945 American yards had finished 2,710 Liberty ships.",
 "why": "German submarines were sinking ships faster than Britain could replace them, and the United States had promised aid through Lend-Lease. A simple design, welded from large sections built elsewhere, could be put together by workers who had never seen a shipyard.",
 "result": "The Patrick Henry took 244 days to build. By 1943 the usual time was 39 days. A Kaiser yard launched the Robert E. Peary in November 1942 less than five days after laying the keel. New ships came to outnumber the ones lost. About 75 percent of the wartime fleet run by the War Shipping Administration were ships of this type.",
 "more": [
  {
   "h": "What a Liberty ship was"
  },
  {
   "list": [
    "Cargo: made for 10,000 long tons, and often loaded with more.",
    "Speed: about 11 knots, slower than a submarine on the surface.",
    "Price: about 2 million dollars each.",
    "Weak point: cracks. About 1,500 serious ones were recorded in wartime ships, and three Liberty ships broke in two."
   ]
  },
  "Two still sail as museum ships, the John W. Brown in Baltimore and the Jeremiah O'Brien in San Francisco."
 ],
 "sources": [
  "wiki-liberty-ship",
  "wwii-merchant-marine",
  "land-report-1946",
  "wiki-kaiser-henry",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 18, page 239",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "Martin Gilbert counts 2,742 Liberty ships and the usual figure is 2,710. The figures for building times, price and cracks come from Wikipedia.",
 "related": [
  "lend-lease",
  "battle-of-the-atlantic",
  "drumbeat",
  "women-ww2"
 ]
},
{
 "id": "drumbeat",
 "date": "1942-01-12",
 "end": "1942-08-27",
 "title": "U-boats off the American coast: Operation Drumbeat",
 "era": "ww2",
 "place": "East coast of the United States, Gulf of Mexico and Caribbean",
 "topics": [
  "Battle",
  "Naval"
 ],
 "who": "German submarine crews sent by Karl Dönitz, among them Reinhard Hardegen's U-123, against merchant ships and the thin American defenses under Ernest King and Adolphus Andrews.",
 "summary": "Germany sent submarines across the Atlantic as soon as it was at war with the United States. On 12 January U-123 sank the British freighter Cyclops off Nova Scotia. Tankers and freighters sailed alone along a coast that was still lit up at night, and the submarines picked them off against the lights. By late August submarines had sunk 609 ships of about 3.1 million tons in American waters.",
 "why": "There was no convoy system on the coast, few escorts and no real blackout. Many American warships were in the Pacific. British advice on convoys and lights was followed slowly.",
 "result": "A partial convoy system began on 1 April and full coastal convoys in the middle of May. Sinkings on the coast fell at once, and the submarines moved to the Gulf and the Caribbean until convoys reached there too. Germany lost 22 submarines. Thousands of people died, most of them merchant seamen.",
 "more": [
  {
   "h": "The Dixie Arrow"
  },
  "On 26 March 1942 U-71 hit the tanker Dixie Arrow with three torpedoes off Cape Hatteras. Oscar Chappell, an able seaman, was at the wheel. Seven men were trapped on the bow by burning oil. He turned the ship into the wind, which drove the flames off them and onto himself. The seven got away. He and ten others died."
 ],
 "sources": [
  "wiki-second-happy",
  "roskill-4",
  "nara-muskogee",
  "uboat-chappell",
  "wiki-dixie-arrow",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 22, page 290",
   "publisher": "Martin Gilbert"
  },
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 24, page 330",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The totals of 609 ships and 22 submarines come from Wikipedia. Counts differ with the area and the months included. Martin Gilbert gives 46 ships off the American coast in January and 377 by the end of May. How far Admiral King was to blame is still argued over. His defenders point to the lack of escorts.",
 "related": [
  "germany-declares-war-us",
  "battle-of-the-atlantic",
  "liberty-ships",
  "stephen-hopkins"
 ]
},
{
 "id": "pq-17",
 "date": "1942-06-27",
 "end": "1942-07-10",
 "title": "The destruction of convoy PQ 17",
 "era": "ww2",
 "place": "Barents Sea, Arctic Ocean",
 "topics": [
  "Battle",
  "Naval",
  "Air war"
 ],
 "who": "About 35 merchant ships, 22 of them American, with British and American escorts, against German aircraft and submarines. Admiral Dudley Pound gave the order to scatter from London.",
 "summary": "PQ 17 left Iceland on 27 June 1942 with tanks, aircraft and trucks for the Soviet Union. On the evening of 4 July the Admiralty in London ordered the escorts to withdraw and the merchant ships to scatter. Alone and almost unarmed, they were hunted for days. About two thirds of the convoy was sunk, and 11 ships got through.",
 "why": "Pound feared that the battleship Tirpitz was about to attack. She was still in her Norwegian anchorage. German warships did put to sea the next day, but turned back within hours. Aircraft and submarines had already found the scattered ships.",
 "result": "The convoy lost 430 tanks, 210 aircraft, 3,350 vehicles and more than 99,000 tons of other cargo, and 153 men died. The next convoy did not sail until September. Stalin was furious, and trust between the Allies suffered. Churchill called it \"one of the most melancholy naval episodes in the whole of the war\".",
 "more": [
  {
   "h": "What was loaded and what was lost"
  },
  {
   "table": [
    [
     "Cargo",
     "Loaded",
     "Lost"
    ],
    [
     "Tanks",
     "594",
     "430"
    ],
    [
     "Aircraft",
     "297",
     "210"
    ],
    [
     "Vehicles",
     "4,246",
     "3,350"
    ],
    [
     "General cargo, in tons",
     "156,492",
     "99,316"
    ]
   ]
  }
 ],
 "sources": [
  "iwm-pq17",
  "wwii-pq17",
  "nhhc-pq17",
  "wiki-pq17",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 25, pages 339 to 340",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The convoy is counted as 33, 34, 35 or 36 merchant ships, because two turned back and some lists include support ships. The number sunk is given as 22, 23 or 24. Gilbert argues that if the convoy had not scattered, Tirpitz might have come out and sunk all of it.",
 "related": [
  "battle-of-the-atlantic",
  "lend-lease",
  "barents-sea",
  "convoy-battles-1943"
 ]
},
{
 "id": "bari-raid",
 "date": "1943-12-02",
 "title": "The air raid on Bari and the hidden mustard gas",
 "era": "ww2",
 "place": "Bari, Italy",
 "topics": [
  "Air war",
  "Naval"
 ],
 "who": "About 105 German Ju 88 bombers, and the crews of some 30 Allied ships in a crowded port. Lieutenant Colonel Stewart Alexander, an army doctor, worked out what had poisoned the survivors.",
 "summary": "On the evening of 2 December 1943 German bombers surprised the port of Bari, which supplied the Allied armies in Italy. At least 17 ships were sunk. One was the American Liberty ship John Harvey. She carried a secret load of about 2,000 mustard gas bombs, and she blew up with nearly everyone who knew about it.",
 "why": "The port was brightly lit and badly defended, because the Allies thought that the German air force in Italy was beaten. The gas was there in case Germany used gas first.",
 "result": "More than 1,000 people were killed. Hundreds of men had swum through oil mixed with mustard, and the hospitals did not know it. Of 628 gas patients, 69 to 83 died. Many were merchant seamen. Alexander found the cause within days, but Allied leaders kept it secret. What he saw in the victims' blood helped to lead to the first chemotherapy.",
 "sources": [
  "nhhc-bari",
  "smithsonian-bari",
  "wiki-bari",
  "wiki-stewart-alexander"
 ],
 "check": "checked",
 "uncertain": "The number of ships sunk is given as 17 by the US Navy and as up to 29 on Wikipedia. The length of the raid is given as under 20 minutes or over an hour. The number of civilian dead, often put at about 1,000, was never established.",
 "related": [
  "italy-surrenders",
  "liberty-ships"
 ]
},
{
 "id": "eagle-day",
 "date": "1940-08-13",
 "title": "Eagle Day: the main attack on the RAF begins",
 "era": "ww2",
 "place": "Southern England",
 "topics": [
  "Battle",
  "Air war"
 ],
 "who": "The air fleets of Albert Kesselring and Hugo Sperrle under Hermann Göring, against RAF Fighter Command under Hugh Dowding.",
 "summary": "The German air force opened its great attack on the RAF with 1,485 sorties in one day. It lost 45 aircraft. Fighter Command lost 13 fighters. The airfields that were hardest hit, Eastchurch and Detling, were not fighter stations at all.",
 "why": "Hitler had ordered the air war stepped up from 5 August to clear the way for an invasion. Bad weather put it off until the 13th.",
 "result": "The attack failed to weaken Fighter Command. Two days later, on 15 August, the Germans flew about 1,790 sorties and lost 75 aircraft, and after that they gave up large daylight raids on the northeast.",
 "more": [
  "The day began badly for the attackers. Göring postponed the morning raids because of cloud, but the order did not reach every unit. A bomber group led by Johannes Fink flew on to Eastchurch without its fighter escort, although an escort leader tried to turn it back by flying across its nose.",
  "German intelligence was poor. It did not know which airfields mattered, and it did not understand how radar and the control rooms worked together."
 ],
 "sources": [
  "bob-collier-12",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapters 8 and 9, pages 116 and 117",
   "publisher": "Martin Gilbert"
  },
  "bob-wiki-adlertag"
 ],
 "check": "checked",
 "uncertain": "The confusion of the morning and the details of Eastchurch and Detling rest on Wikipedia.",
 "related": [
  "battle-of-britain",
  "hardest-day",
  "sea-lion"
 ]
},
{
 "id": "hardest-day",
 "date": "1940-08-18",
 "title": "The hardest day of the Battle of Britain",
 "era": "ww2",
 "place": "Southern England",
 "topics": [
  "Battle",
  "Air war"
 ],
 "who": "German bombers, dive bombers and fighters, against the pilots, gunners and ground staff of the RAF.",
 "summary": "Three large attacks struck Kenley, Biggin Hill and the airfields and radar of the south coast. Counting aircraft destroyed on the ground, the two sides together lost more than on any other day of the battle. The Germans lost about 70 and the RAF up to 68, among them 27 to 34 fighters lost in the air.",
 "why": "Göring wanted to break Fighter Command by destroying its bases.",
 "result": "Kenley was out of action for about two hours, and the radar at Poling for the rest of the month. The Stuka dive bombers lost so heavily that they were taken out of the battle. Two days later Churchill paid tribute to \"the few\".",
 "more": [
  "Avis Hearn of the WAAF was alone at the plots at Poling as the bombs fell. She stayed at her telephone and kept reporting. She received the Military Medal.",
  "At Ford, a naval air station, 28 people were killed and 75 wounded."
 ],
 "sources": [
  "bob-collier-12",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 9, pages 118 and 119",
   "publisher": "Martin Gilbert"
  },
  "bob-wiki-18aug"
 ],
 "check": "partly",
 "uncertain": "Losses differ by source, mostly because some count aircraft destroyed on the ground and trainers, and some do not. The story of Avis Hearn and the figures for Ford rest on Wikipedia.",
 "related": [
  "battle-of-britain",
  "eagle-day",
  "battle-of-britain-day"
 ]
},
{
 "id": "battle-of-britain-day",
 "date": "1940-09-15",
 "title": "Battle of Britain Day",
 "era": "ww2",
 "place": "London and southeast England",
 "topics": [
  "Battle",
  "Air war",
  "Turning point"
 ],
 "who": "The fighter squadrons of Keith Park and Trafford Leigh-Mallory, against the bombers and fighters of Albert Kesselring.",
 "summary": "The German air force attacked London twice in daylight, expecting little resistance. RAF squadrons met both raids in strength. The Germans lost 56 to 58 aircraft, and the RAF 23 to 29.",
 "why": "German commanders thought that Fighter Command was almost beaten and that one more blow would finish it.",
 "result": "On 17 September Hitler postponed the invasion of Britain until further notice. The Germans turned more and more to bombing by night. The day is remembered every year in Britain.",
 "more": [
  "Winston Churchill watched from the operations room at Uxbridge. When he asked what reserves there were, he was told that there were none. That was true of 11 Group, but the groups beside it still had some.",
  "Ray Holmes, out of ammunition, flew his Hurricane into a Dornier bomber, which crashed at Victoria Station. The German pilot, Robert Zehbe, came down by parachute near the Oval, was attacked by a crowd and died of his injuries.",
  "The Air Ministry announced 185 German aircraft destroyed, about three times the true number."
 ],
 "sources": [
  "bob-wiki-15sep",
  "bob-rafm-holmes",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 9, page 125",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "Loss figures for the day vary. Gilbert gives 56 German and 23 British aircraft, and Wikipedia 58 and 29.",
 "related": [
  "battle-of-britain",
  "hardest-day",
  "blitz",
  "sea-lion"
 ]
},
{
  "era": "ww2",
  "check": "checked",
  "id": "wobbelin",
  "date": "1945-04-28",
  "end": "1945-05-07",
  "title": "American paratroopers reach the camps at Wöbbelin and Kaufering",
  "place": "Germany",
  "topics": ["Holocaust","Genocide and war crimes"],
  "who": "Prisoners from many countries, most of them in Kaufering Jews. The 82nd Airborne Division under James Gavin and the 8th Infantry Division at Wöbbelin, the 101st under Maxwell Taylor at Kaufering.",
  "summary": "In the last days of the war the two American airborne divisions came upon camps full of the dead and the starving. At Wöbbelin, near Ludwigslust, about 1,000 prisoners lay dead on 2 May 1945.",
  "why": "The SS had moved prisoners away from the advancing armies into camps with little food or water, and had let them die there.",
  "result": "The Americans made the people of Ludwigslust walk through the camp and bury the dead. At the burial of 200 victims on 7 May the townspeople and captured German officers had to be present.",
  "more": [
    {"h":"Kaufering, 28 April"},
    "The 101st reached a camp near Landsberg in Bavaria, one of the Kaufering camps of Dachau. Soldiers of the 12th Armored Division had been there a day before. The SS had set fire to the barracks. About 500 people were dead.",
    {"h":"Wöbbelin, 2 May"},
    "The camp had existed for only about three months. On the same day the German 21st Army under Kurt von Tippelskirch surrendered to Gavin's division at Ludwigslust."
  ],
  "sources": ["air-wobbelin","air-ushmm82","air-ushmm101","air-germany"],
  "uncertain": "The numbers of dead are estimates by the soldiers and the Holocaust Memorial Museum.",
  "related": ["auschwitz-liberated","berlin"]
},
{
  id: "chechen-deportation", date: "1944-02-23", end: "1944-03",
  title: "The Soviet Union deports the Chechens and Ingush",
  era: "ww2", place: "North Caucasus and Central Asia", topics: ["Genocide and war crimes"],
  who: "Lavrentiy Beria and the NKVD, on Stalin's authority, against the whole Chechen and Ingush peoples.",
  summary: "Beria went to Grozny himself to direct the operation. In a few weeks his troops put nearly half a million men, women and children on trains to Kazakhstan and Kyrgyzstan. He reported that 19,000 police operatives and up to 100,000 NKVD soldiers had taken part.",
  why: "Moscow accused whole peoples of helping the Germans. Beria's report spoke of armed gangs that the Germans had left behind. Collective punishment took in Red Army families, children and the old.",
  result: "Many died on the way or in the first years of exile, from hunger, cold and typhus. The survivors were not allowed home until 1957. Many scholars call the deportation ethnic cleansing or genocide.",
  sources: ["msu-beria-march-1944", "msu-beria-july-1944", "wiki-chechen-deportation"], check: "checked",
  uncertain: "Beria's report of July 1944 gives 496,460 Chechens and Ingush. Estimates of the dead run from about 123,000 to 200,000, and Chechen sources give up to 400,000. The figures of the dead rest on Wikipedia, which cites several historians.",
  related: ["stalingrad", "beria-nkvd", "beria-fall"]
},
{
 "id": "auschwitz-first-gassing",
 "date": "1941-09-03",
 "title": "The first mass gassing at Auschwitz",
 "era": "ww2",
 "place": "Poland",
 "topics": [
  "Holocaust",
  "Genocide and war crimes"
 ],
 "who": "The Auschwitz SS, against about 600 Soviet prisoners of war and about 250 sick prisoners.",
 "summary": "In the cellars of Block 11 the SS used the pesticide Zyklon B to murder about 850 prisoners. It was the first mass gassing at the camp.",
 "why": "The SS was looking for a faster way to kill. The camp already kept Zyklon B, a cyanide product, to rid clothes and barracks of lice.",
 "result": "The same method was used on a far larger scale at Birkenau, in two converted farmhouses from 1942 and in four large crematoria from 1943.",
 "more": [
  "Mass gassing of Jews at Birkenau began in the first half of 1942. Regular selections of arriving Jews began on 4 July 1942. Those judged fit for labour became prisoners, and the rest were sent to the gas chambers, usually the same day.",
  "Crematoria II, III, IV and V came into use between March and June 1943. They joined gas chambers and furnaces in the same buildings."
 ],
 "sources": [
  "camp-auschwitz-dates",
  "camp-auschwitz-gas",
  "camp-auschwitz"
 ],
 "check": "checked",
 "uncertain": "The day is reported differently, and some accounts place a smaller trial in late August. This page follows the date used by the US Holocaust Memorial Museum.",
 "related": [
  "chelmno-begins",
  "hungary-deportations",
  "sonderkommando-revolt"
 ]
},
{
 "id": "chelmno-begins",
 "date": "1941-12-08",
 "title": "Murder by gas begins at Chelmno",
 "era": "ww2",
 "place": "Poland",
 "topics": [
  "Holocaust",
  "Genocide and war crimes"
 ],
 "who": "A special SS and police unit under Herbert Lange, against Jews from the towns of the Warthegau.",
 "summary": "At the village of Chelmno the SS began to murder Jews in sealed vans filled with exhaust gas. It was the first stationary site where gas was used for the mass murder of Jews.",
 "why": "Arthur Greiser, the Nazi governor of the Warthegau, wanted the region emptied of Jews who could not work for Germany. Lange's men had already used gas vans against hospital patients.",
 "result": "At least 152,000 Jews and about 4,300 Roma were murdered there by 1945. Only a handful of prisoners escaped.",
 "more": [
  "The first transport brought about 700 people from Koło on 7 December 1941. The killing began the next day, six weeks before the Wannsee Conference.",
  "Most of the later victims came from the Łódź ghetto. The camp closed in the spring of 1943 and opened again for a few weeks in June and July 1944."
 ],
 "sources": [
  "camp-chelmno",
  "camp-overview",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 21, pages 274 to 275",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The US Holocaust Memorial Museum gives a range of 152,000 to 200,000 victims. Early Polish estimates reached 340,000.",
 "related": [
  "wannsee",
  "belzec-begins",
  "auschwitz-first-gassing"
 ]
},
{
 "id": "belzec-begins",
 "date": "1942-03-17",
 "end": "1942-12-31",
 "title": "Belzec and the start of Operation Reinhard",
 "era": "ww2",
 "place": "Poland",
 "topics": [
  "Holocaust",
  "Genocide and war crimes"
 ],
 "who": "Odilo Globocnik's staff in Lublin, with Christian Wirth as the first commandant, against the Jews of southern and eastern Poland.",
 "summary": "Belzec was the first camp of Operation Reinhard, the plan to murder the Jews of German-occupied central Poland. In less than ten months about 435,000 Jews were murdered there.",
 "why": "Himmler had given Globocnik the task of killing the Jews of the General Government, the part of Poland that Germany ruled but had not annexed.",
 "result": "Sobibor and Treblinka followed in the spring and summer of 1942. Operation Reinhard took about 1.7 million lives, about 1.5 million of them in the three camps.",
 "more": [
  "The first trains came from Lublin and Lwów. Almost everyone was killed within hours of arriving, with exhaust gas from an engine.",
  "The killing stopped in December 1942. Prisoners were then made to dig up and burn the bodies. In 1943 the SS razed the camp and put a farm on the site."
 ],
 "sources": [
  "camp-belzec",
  "camp-reinhard",
  "camp-hofle",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 23, page 307",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The Höfle telegram gives 434,508 up to the end of 1942. Older estimates ran to 600,000. The last day of killing is known only as December 1942.",
 "related": [
  "wannsee",
  "treblinka-deportations",
  "heydrich-lidice",
  "sobibor-uprising"
 ]
},
{
 "id": "treblinka-uprising",
 "date": "1943-08-02",
 "title": "The uprising at Treblinka",
 "era": "ww2",
 "place": "Poland",
 "topics": [
  "Holocaust",
  "Genocide and war crimes",
  "Resistance"
 ],
 "who": "Several hundred Jewish prisoners, against the SS and the Trawniki-trained guards.",
 "summary": "Prisoners took weapons from the camp armory, set buildings on fire and rushed the fences. More than 300 got out. Most were hunted down and killed.",
 "why": "The trains were becoming fewer, and the prisoners knew that the SS would kill them when the work was done. They had been planning for months.",
 "result": "Fewer than 100 of those who escaped are thought to have lived to see the end of the war. The SS dismantled the camp that autumn and shot the last prisoners.",
 "more": [
  "The leaders included Marceli Galewski, the camp elder, and Zelomir Bloch, a Czech officer. Dr Julian Chorążycki, an early leader, had died in April when an SS man found money meant for buying arms.",
  "The revolt began before the planned hour, because an SS man became suspicious. The gas chambers were built of brick and did not burn.",
  "Jankiel Wiernik, Samuel Willenberg and Chil Rajchman escaped that day and wrote accounts of the camp."
 ],
 "sources": [
  "camp-treblinka",
  "camp-treblinka-museum",
  "camp-treblinka-nwm",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 32, page 450",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The figures differ. The number of prisoners is given as 700 (Gilbert), about 840 (Treblinka Museum) or about 1,000 (National WWII Museum). Estimates of the survivors run from 50 to 100.",
 "related": [
  "treblinka-deportations",
  "ghetto-uprising",
  "sobibor-uprising"
 ]
},
{
 "id": "sobibor-uprising",
 "date": "1943-10-14",
 "title": "The uprising at Sobibor",
 "era": "ww2",
 "place": "Poland",
 "topics": [
  "Holocaust",
  "Genocide and war crimes",
  "Resistance"
 ],
 "who": "About 600 Jewish prisoners, led by Leon Feldhendler and the Soviet officer Alexander Pechersky, against the SS and their guards.",
 "summary": "The prisoners quietly killed SS men one by one in the workshops, then broke for the fence and the mined ground beyond it. About 300 got out of the camp.",
 "why": "The prisoners had learned what happened at Belzec, where the last workers were murdered when the camp closed. Jewish soldiers of the Red Army arrived in September and brought military training.",
 "result": "Eleven SS men were killed, among them Johann Niemann, the deputy commandant. About 50 of those who escaped survived the war. The Germans closed the camp and planted trees over it.",
 "more": [
  "The plan began at about 4 o'clock in the afternoon. SS men were called to the workshops at set times, to try on a coat or a pair of boots, and were killed there.",
  "The shooting started before all the prisoners could gather. At least 100 of those who escaped were caught and killed in the manhunt.",
  "Prisoners who had stayed in the camp were shot. Within weeks Himmler ordered the murder of the remaining Jewish workers of the Lublin district."
 ],
 "sources": [
  "camp-sobibor-uprising",
  "camp-sobibor",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 33, page 467",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The US Holocaust Memorial Museum counts 11 SS men killed. Other accounts say 12, and Martin Gilbert says nine SS men and two Ukrainian guards.",
 "related": [
  "treblinka-uprising",
  "harvest-festival",
  "ghetto-uprising"
 ]
},
{
 "id": "harvest-festival",
 "date": "1943-11-03",
 "end": "1943-11-04",
 "title": "Operation Harvest Festival",
 "era": "ww2",
 "place": "Poland",
 "topics": [
  "Holocaust",
  "Genocide and war crimes"
 ],
 "who": "SS and police units, against the Jews still alive in the Majdanek, Trawniki and Poniatowa camps.",
 "summary": "In two days SS and police units shot about 42,000 Jews in the Lublin district. About 18,000 of them were shot at Majdanek on 3 November.",
 "why": "Himmler ordered it after the uprisings in the Warsaw ghetto, Treblinka and Sobibor. He feared that more armed resistance would follow.",
 "result": "It was the largest German massacre of Jews by shooting in a single operation, and it all but ended Jewish life in the Lublin district.",
 "more": [
  "The prisoners had been told to dig long trenches, as if for air defence. At Majdanek music was played over loudspeakers to cover the shooting.",
  "The code name was Erntefest, the German word for harvest festival."
 ],
 "sources": [
  "camp-majdanek-dates",
  "camp-reinhard",
  "wiki-camp-harvest",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 34, page 473",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "The totals are estimates. The US Holocaust Memorial Museum gives about 42,000 and Martin Gilbert 45,000. The comparison with other massacres, and the music, rest on Wikipedia.",
 "related": [
  "sobibor-uprising",
  "majdanek-liberated",
  "babyn-yar"
 ]
},
{
 "id": "vrba-wetzler",
 "date": "1944-04-07",
 "title": "Vrba and Wetzler escape from Auschwitz",
 "era": "ww2",
 "place": "Poland",
 "topics": [
  "Holocaust",
  "Resistance"
 ],
 "who": "Rudolf Vrba and Alfred Wetzler, two Jewish prisoners from Slovakia.",
 "summary": "Two prisoners hid for three days under a pile of timber near the edge of Birkenau, then walked to Slovakia. Their report told the world in detail what Auschwitz was.",
 "why": "They wanted to warn the Jews of Hungary, who were the next to be deported.",
 "result": "Parts of the report were published in Switzerland in June 1944. The outcry helped push Hungary's regent, Miklós Horthy, to stop the deportations in July. By then about 440,000 Jews had been sent from Hungary.",
 "more": [
  "By the end of April the two men had been questioned separately by members of the Jewish Council in Žilina, who wrote down what they said.",
  "The US War Refugee Board published the report in full in November 1944, with accounts by other prisoners who had escaped."
 ],
 "sources": [
  "camp-auschwitz-reports",
  "camp-wiki-vrba",
  "ushmm-1944"
 ],
 "check": "partly",
 "uncertain": "The report's count of the dead, about 1.75 million from April 1942 to April 1944, was far too high. Franciszek Piper's figure for the same months is 450,000. The details of the hiding place rest on Wikipedia.",
 "related": [
  "hungary-deportations",
  "auschwitz-first-gassing",
  "auschwitz-liberated"
 ]
},
{
 "id": "majdanek-liberated",
 "date": "1944-07-23",
 "title": "Soviet troops reach Majdanek",
 "era": "ww2",
 "place": "Poland",
 "topics": [
  "Holocaust",
  "Genocide and war crimes"
 ],
 "who": "The Red Army, and fewer than 500 prisoners left behind in the camp.",
 "summary": "Soviet troops entered Lublin and found the Majdanek camp almost intact. It was the first large Nazi camp to be freed.",
 "why": "The summer offensive had moved so fast that the SS had no time to destroy the evidence.",
 "result": "Reporters were shown gas chambers, furnaces and thousands of shoes. The first trial of camp staff opened in Lublin in November 1944, while the war was still going on.",
 "more": [
  "The SS had sent most of the prisoners west in the spring and summer. It burned the crematorium building, but the gas chambers were left standing.",
  "Five men were hanged on 3 December 1944, after the trial. A sixth defendant had killed himself."
 ],
 "sources": [
  "camp-majdanek-dates",
  "camp-majdanek-victims",
  "camp-wiki-majdanek-trials",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 39, page 559",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "Soviet and Polish figures of up to 1.5 million dead, repeated in older books, were far too high. The camp museum now counts about 78,000. The dates given for the liberation run from 22 to 24 July.",
 "related": [
  "harvest-festival",
  "auschwitz-liberated"
 ]
},
{
 "id": "sonderkommando-revolt",
 "date": "1944-10-07",
 "title": "The Sonderkommando revolt at Auschwitz",
 "era": "ww2",
 "place": "Poland",
 "topics": [
  "Holocaust",
  "Genocide and war crimes",
  "Resistance"
 ],
 "who": "Jewish prisoners forced to work at the crematoria, helped by women who smuggled gunpowder, against the SS.",
 "summary": "Prisoners at Crematorium IV attacked the SS with hammers, axes and stones and set the building on fire. Those at Crematorium II rose soon after and broke out.",
 "why": "The SS was killing the prisoner units in groups, and the men at Crematorium IV learned that they were next.",
 "result": "About 250 prisoners died in the fighting and about 200 more were shot afterwards. Three SS men were killed. Crematorium IV was never used again.",
 "more": [
  "The gunpowder came from the Union works, an arms factory beside the camp. Women prisoners hid tiny amounts in their clothes, and Roza Robota passed them on.",
  "Robota, Ala Gertner, Regina Safirsztajn and Ester Wajcblum were hanged in January 1945, about three weeks before the camp was freed.",
  "Zalman Gradowski, who had buried his notes in the camp, was killed in the revolt. The notes were found after the war."
 ],
 "sources": [
  "camp-auschwitz-revolt",
  "camp-auschwitz-mutiny",
  "camp-auschwitz-dates",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 43, pages 599 to 600",
   "publisher": "Martin Gilbert"
  }
 ],
 "check": "checked",
 "uncertain": "Sources give 5 or 6 January 1945 for the hanging of the four women.",
 "related": [
  "treblinka-uprising",
  "sobibor-uprising",
  "auschwitz-liberated"
 ]
}
]);
