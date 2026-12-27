/* SECOND WORLD WAR, September 1939 to September 1945. How to add an event: see README.md. */
WWH.events([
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
