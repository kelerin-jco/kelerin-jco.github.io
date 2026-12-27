/* THE BROKEN PEACE, 1919 to August 1939. How to add an event: see README.md. */
WWH.events([
{
  id: "scapa-flow", date: "1919-06-21",
  title: "The German fleet sinks itself at Scapa Flow",
  era: "peace", place: "Orkney, Scotland", topics: ["Naval"],
  summary: "Seventy-four German warships had been held at Scapa Flow since the Armistice. On 21 June, while the British squadron was out on exercise, Rear Admiral Ludwig von Reuter gave a signal and the crews opened the valves. Fifty-two ships went down in about five hours.",
  why: "Reuter thought that the peace talks were about to fail and that Britain would seize the ships.",
  result: "British guards shot nine Germans dead. The Allies made Germany hand over more ships and docks. Quietly, some British admirals were glad, because the fleet could no longer be shared out among rivals.",
  gallery: [{ src: "scapa-flow-1919.jpg", alt: "A battleship goes down by the stern in calm water with hills behind", caption: "The battleship Bayern sinking at Scapa Flow on 21 June 1919.", credit: "C. W. Burrows, Royal Navy", url: "https://commons.wikimedia.org/wiki/File:SMS_Bayern_sinking.jpg" }],
  sources: ["iwm-scapa", "wiki-scapa"], check: "checked", related: ["armistice", "versailles", "jutland", "washington-conference"]
},
{
  id: "washington-conference", date: "1921-11-12", end: "1922-02-06",
  title: "The Washington Naval Conference",
  era: "peace", place: "Washington, D.C.", topics: ["Diplomacy", "Treaty", "Naval"],
  summary: "US secretary of state Charles Evans Hughes invited eight nations to talk about warships and the Pacific, and opened by offering to scrap American battleships. The Five-Power Treaty fixed battleship tonnage at 500,000 each for the United States and Britain, 300,000 for Japan and 175,000 each for France and Italy.",
  why: "A new naval race had begun between the winners of the war, and none of them could afford it. Washington also wanted to end Britain's alliance with Japan.",
  result: "It was the first great arms limit that worked, for a while. Japan gave Shandong back to China, and nine powers promised to respect China's territory. Japanese navy men resented the lower limit. Smaller ships were not covered, so rivalry moved to cruisers. Japan left the system in 1936.",
  gallery: [{ src: "washington-conference-1922.jpg", alt: "A large group of men and women in coats and hats stand on the steps of a building", caption: "The American delegation to the conference on the limitation of armaments.", credit: "National Photo Company, Library of Congress", url: "https://commons.wikimedia.org/wiki/File:Am._Delegation_to_Arms_Conf._LCCN2016846026.jpg" }],
  sources: ["state-naval-conference", "wiki-washington-conference"], check: "checked", related: ["anglo-japanese-alliance", "tsingtao", "kellogg-briand", "mukden"]
},
{
  id: "rapallo", date: "1922-04-16",
  title: "Germany and Soviet Russia sign the Treaty of Rapallo",
  era: "peace", place: "Rapallo, near Genoa, Italy", topics: ["Diplomacy", "Treaty"],
  summary: "During an international economic conference at Genoa, the two outcasts of Europe made a separate deal. Walther Rathenau signed for Germany and Georgy Chicherin for Soviet Russia. They restored relations and dropped all claims on each other from the war.",
  why: "Neither had been treated as an equal since the war. Germany also feared that Russia would join the Allies in asking for reparations.",
  result: "Britain and France were shocked. The treaty itself had no secret military part, but the two armies were already working together, and Germany later tested tanks, aircraft and gas in Russia, out of sight of the Allies. Rathenau was murdered by far-right gunmen ten weeks later.",
  sources: ["lemo-rapallo", "avalon-rapallo"], check: "checked", related: ["brest-litovsk", "reparations", "locarno", "nazi-soviet-pact"]
},
{
  id: "lausanne", date: "1923-07-24",
  title: "The Treaty of Lausanne creates modern Turkey's borders",
  era: "peace", place: "Lausanne, Switzerland", topics: ["Treaty", "Diplomacy", "Empire"],
  summary: "The Treaty of Sèvres of 1920 would have carved up what was left of the Ottoman Empire. Mustafa Kemal's movement rejected it, defeated a Greek invasion and forced the Allies to negotiate again. The new treaty accepted Turkey within borders close to those of today.",
  why: "The Allies were tired of war and not ready to fight for Sèvres. Kemal held Anatolia with an army.",
  result: "It was the only peace treaty after the war that a defeated side was able to renegotiate. It also confirmed a compulsory exchange that uprooted well over a million Greek Orthodox Christians and Muslims. Hitler was among those who drew the lesson that force could undo a treaty.",
  sources: ["wiki-lausanne"], check: "partly", related: ["ottoman-entry", "sykes-picot", "versailles"]
},
{
  id: "locarno", date: "1925-10-05", end: "1925-12-01",
  title: "The Locarno Treaties",
  era: "peace", place: "Locarno, Switzerland, and London", topics: ["Diplomacy", "Treaty", "Turning point"],
  summary: "Gustav Stresemann, Aristide Briand and Austen Chamberlain agreed that Germany's borders with France and Belgium were final. Britain and Italy promised to act against whoever broke them. The treaties were agreed on 16 October and signed in London on 1 December.",
  why: "Stresemann wanted Germany back among the great powers and French troops off its soil. France wanted a British guarantee.",
  result: "Germany joined the League of Nations in 1926, and people spoke of the spirit of Locarno. Chamberlain, Briand and Stresemann all received the Nobel Peace Prize. But Germany gave no such promise about its eastern borders, with Poland and Czechoslovakia. In 1936 Hitler sent troops into the Rhineland and broke the treaty, and no one stopped him.",
  sources: ["uk-locarno"], check: "checked", related: ["dawes-plan", "league-of-nations", "kellogg-briand", "rhineland"]
},
{
  id: "dap-founded", date: "1919-01-05",
  title: "The German Workers' Party is founded in Munich",
  era: "peace", place: "Munich, Germany", topics: ["Revolution and politics"],
  summary: "Anton Drexler, a railway locksmith, and Karl Harrer, a journalist, started a tiny nationalist party with somewhere between 20 and 40 members. A year later it became the Nazi Party.",
  why: "They wanted to win workers away from the socialist parties and over to nationalism and antisemitism. Harrer acted for the Thule Society, a secret far-right group.",
  result: "It was one of many small far-right groups in Munich and hardly anyone noticed it. That changed after Hitler joined in September 1919.",
  sources: ["lemo-dap", "hlb-nsdap", "lemo-drexler", "wiki-dap"], check: "checked",
  uncertain: "Some accounts also count Dietrich Eckart and Gottfried Feder as founders. The German Historical Museum names only Drexler and Harrer.",
  related: ["armistice", "hitler-joins-dap", "nazi-party-named"]
},
{
  id: "versailles", date: "1919-06-28",
  title: "Treaty of Versailles",
  era: "peace", place: "Paris", topics: ["Treaty", "Turning point"],
  summary: "Germany signed the peace treaty in the Hall of Mirrors, five years to the day after Sarajevo. It lost 13 percent of its territory and its colonies, had its army sharply limited, and had to accept responsibility for the war's damage in Article 231.",
  why: "France wanted security, Britain wanted a balance, and Wilson wanted a new world order. The treaty was a compromise between them. Germany was not allowed to negotiate.",
  result: "Germans of nearly every party resented it, and the Nazis built on that resentment. Historians still argue over whether it was too harsh or too weak.",
  sources: ["iwm-treaties", "versailles-8", "ushmm-weimar"], check: "checked",
  related: ["armistice", "reparations", "league-of-nations"]
},
{
  id: "weimar-constitution", date: "1919-08-11",
  title: "The Weimar Republic gets its constitution",
  era: "peace", place: "Germany", topics: ["Revolution and politics"],
  summary: "Germany became a parliamentary democracy with a new constitution written in the town of Weimar.",
  why: "The Kaiser had fallen in November 1918, and moderate parties wanted a stable democracy rather than a Soviet-style revolution.",
  result: "The republic was attacked from left and right from the start. Article 48 let the president rule by emergency decree, a power that later helped to end democracy.",
  sources: ["ushmm-weimar", "ushmm-rise"], check: "checked", related: ["hitler-chancellor", "ruhr-hyperinflation"]
},
{
  id: "hitler-joins-dap", date: "1919-09-12",
  title: "Hitler attends his first German Workers' Party meeting",
  era: "peace", place: "Sterneckerbräu, Munich", topics: ["Revolution and politics"],
  summary: "Hitler, still in the army and working for its propaganda section, went to a meeting of the German Workers' Party in a Munich beer hall. He argued with another guest, impressed Anton Drexler, and joined within days.",
  why: "Captain Karl Mayr's army section watched political groups in the city, and Hitler was one of his informants. He was also looking for a political home, because the army was about to let him go.",
  result: "He soon became the party's main speaker. He left the army on 31 March 1920 and worked for the party full time.",
  sources: ["lemo-dap", "lemo-hitler", "deuerlein-1959", "wiki-dap"], check: "checked",
  uncertain: "His membership number was 555, but the count began at about 500 to make the party look bigger. He later claimed to have been member number 7. He was the seventh member of its committee.",
  related: ["dap-founded", "versailles", "nazi-party-named"]
},
{
  id: "nazi-party-named", date: "1920-02-24",
  title: "The Nazi Party gets its name and its programme",
  era: "peace", place: "Hofbräuhaus, Munich", topics: ["Turning point", "Revolution and politics"],
  summary: "About 2,000 people came to the German Workers' Party's first mass meeting. Hitler read out a 25-point programme, and the party became the National Socialist German Workers' Party, or NSDAP.",
  why: "Hitler wanted a mass movement, not a discussion club. The new name was meant to appeal to both nationalists and workers.",
  result: "The programme demanded the end of the Treaty of Versailles, more land for Germans, and a country in which no Jew could be a citizen. The party had about 3,000 members by 1921 and about 55,000 by November 1923.",
  sources: ["hlb-nsdap", "lemo-dap", "ushmm-platform", "wissen-program"], check: "checked",
  uncertain: "Most accounts say that the party was renamed at this meeting. The U.S. Holocaust Memorial Museum says that it happened shortly afterwards.",
  related: ["dap-founded", "hitler-joins-dap", "versailles", "hitler-party-leader", "nuremberg-laws"]
},
{
  id: "league-of-nations", date: "1920-01-10",
  title: "The League of Nations begins",
  era: "peace", place: "Geneva", topics: ["Diplomacy"],
  summary: "The League was created to settle disputes between countries peacefully. The United States never joined, although its president had championed the idea.",
  why: "After the slaughter of 1914 to 1918, many wanted a permanent system of collective security.",
  result: "It had no army and needed its members to act together. Its failures over Manchuria and Ethiopia showed that they would not.",
  sources: ["state-league"], check: "open", related: ["fourteen-points", "mukden", "ethiopia"]
},
{
  id: "reparations", date: "1921",
  title: "Germany's reparations bill is set",
  era: "peace", place: "Europe", topics: ["Economy", "Diplomacy"],
  summary: "In the spring the Reparation Commission fixed Germany's final bill at 132 billion gold marks, about 31.5 billion dollars at the time.",
  why: "Belgium and northern France had been devastated, and the Allies owed large war debts to the United States.",
  result: "Germany soon fell behind on payments. The sum was later cut, then in effect cancelled in 1932.",
  sources: ["state-dawes", "versailles-8"], check: "checked", related: ["versailles", "ruhr-hyperinflation", "dawes-plan"]
},
{
  id: "hitler-party-leader", date: "1921-07-29",
  title: "Hitler takes control of the Nazi Party",
  era: "peace", place: "Munich, Germany", topics: ["Revolution and politics"],
  summary: "A special party meeting made Hitler chairman with dictatorial powers. Anton Drexler, the founder, became honorary chairman and lost his influence.",
  why: "Drexler and others had discussed joining forces with another group. Hitler resigned on 11 July and said that he would come back only as chairman with full power. The party could not afford to lose its best speaker.",
  result: "The Nazi Party became a party with one leader whose word was final. Later that year its strong-arm squad took the name Sturmabteilung, the SA.",
  sources: ["hlb-nsdap", "lemo-nsdap", "lemo-drexler", "wiki-nsdap"], check: "checked",
  related: ["nazi-party-named", "beer-hall-putsch", "hitler-chancellor"]
},
{
  id: "us-german-peace", date: "1921-08-25",
  title: "The United States makes its own peace with Germany",
  era: "peace", place: "Berlin", topics: ["Treaty", "Diplomacy"],
  summary: "American and German diplomats signed a separate peace treaty in Berlin. Congress had declared the war over on 2 July 1921.",
  why: "The US Senate had refused to ratify the Treaty of Versailles, above all because it would have brought the country into the League of Nations.",
  result: "The treaty took effect on 11 November 1921, three years after the Armistice. The United States stayed outside the League, which had been its own president's idea.",
  sources: ["wiki-us-german-peace", "nps-wwi"], check: "partly",
  uncertain: "The dates were compared with Wikipedia only.",
  related: ["us-enters-ww1", "versailles", "league-of-nations"]
},
{
  id: "march-on-rome", date: "1922-10-28", end: "1922-10-31",
  title: "Mussolini takes power in Italy",
  era: "peace", place: "Italy", topics: ["Revolution and politics"],
  summary: "Thousands of Fascist Blackshirts converged on Rome. King Victor Emmanuel III declined to use the army against them and asked Benito Mussolini to form a government.",
  why: "Italy was troubled by strikes, unemployment, fear of communism and anger at its small gains from the war.",
  result: "Mussolini built the first Fascist dictatorship in Europe, which Hitler admired and tried to copy a year later.",
  sources: ["ushmm-march"], check: "open", related: ["italy-enters-ww1", "beer-hall-putsch", "ethiopia", "fall-of-mussolini"]
},
{
  id: "ruhr-hyperinflation", date: "1923-01", end: "1923-11",
  title: "Occupation of the Ruhr and hyperinflation",
  era: "peace", place: "Germany", topics: ["Economy"],
  summary: "French and Belgian troops occupied the industrial Ruhr after Germany defaulted on reparations. German workers resisted passively, and the currency collapsed. By November one dollar was worth 4.2 trillion marks.",
  why: "The government had printed money since the war, and now printed more to pay the striking workers.",
  result: "Savings were wiped out, and many middle-class Germans lost faith in the republic.",
  sources: ["state-dawes", "ushmm-weimar"], check: "checked", related: ["reparations", "beer-hall-putsch", "dawes-plan"]
},
{
  id: "beer-hall-putsch", date: "1923-11-08", end: "1923-11-09",
  title: "Hitler's Beer Hall Putsch fails",
  era: "peace", place: "Germany", topics: ["Revolution and politics"],
  summary: "Hitler tried to seize power in Munich, starting from a beer hall. Police stopped his march. Sixteen Nazis and four police officers died.",
  why: "Hitler hoped to use the crisis of 1923 and copy Mussolini's success.",
  result: "He was given five years for treason but was free by December 1924. In prison he worked on Mein Kampf and decided to win power through elections instead.",
  sources: ["ushmm-putsch"], check: "checked", related: ["march-on-rome", "hitler-chancellor"]
},
{
  id: "dawes-plan", date: "1924-04",
  title: "The Dawes Plan",
  era: "peace", place: "Europe", topics: ["Economy", "Diplomacy"],
  summary: "A committee led by American banker Charles Dawes proposed lower, staggered reparations, a new currency and a 200 million dollar loan.",
  why: "The Ruhr occupation had shown that force would not get Germany to pay.",
  result: "Germany recovered, and France and Belgium agreed to leave the Ruhr. But the recovery depended on American loans, which dried up after 1929.",
  sources: ["state-dawes"], check: "checked", related: ["ruhr-hyperinflation", "great-depression"]
},
{
  id: "kellogg-briand", date: "1928-08-27",
  title: "The Kellogg-Briand Pact outlaws war",
  era: "peace", place: "Paris", topics: ["Treaty", "Diplomacy"],
  summary: "Germany, Japan, Italy, France, Britain and the United States were among the countries that promised not to use war as a tool of national policy.",
  why: "France wanted an American commitment to its security. The United States preferred a broad promise that bound no one to act.",
  result: "It did not prevent war, but the Nuremberg prosecutors used it as evidence that wars of aggression were already illegal.",
  sources: ["state-kellogg"], check: "open", related: ["mukden", "london-charter"]
},
{
  id: "great-depression", date: "1929-10",
  title: "The Wall Street Crash and the Great Depression",
  era: "peace", place: "Worldwide", topics: ["Economy"],
  summary: "Share prices in New York collapsed in October 1929, and a worldwide slump followed. American loans that had supported Germany were called in.",
  why: "Speculation, weak banks and heavy international debt left the world economy fragile.",
  result: "German unemployment soared and coalition government broke down. The Nazis rose from a fringe party to 18 percent of the vote in 1930 and 37 percent in July 1932.",
  sources: ["ushmm-rise"], check: "partly",
  uncertain: "The election results match the linked page. The economic background still needs its own source.",
  related: ["dawes-plan", "hitler-chancellor", "mukden"]
},
{
  id: "mukden", date: "1931-09-18",
  title: "The Mukden Incident and Japan's seizure of Manchuria",
  era: "peace", place: "China", topics: ["Turning point", "Empire"],
  summary: "An explosion damaged a Japanese-owned railway near Mukden. Japan's army blamed Chinese nationalists and used it as an excuse to overrun Manchuria, where it set up the puppet state of Manchukuo.",
  why: "Army officers wanted Manchuria's land and resources, and acted without waiting for their government.",
  result: "The League of Nations criticized Japan, and Japan walked out in 1933. Aggression had succeeded.",
  sources: ["state-mukden"], check: "checked",
  uncertain: "The linked page says only that some suspected Japanese officers of planting the bomb. Most historians now accept that they did.",
  related: ["portsmouth-treaty", "league-of-nations", "marco-polo-bridge"]
},
{
  id: "bonus-army", date: "1932-07-28",
  title: "The army drives out the Bonus Marchers",
  era: "peace", place: "United States", topics: ["Home front and society", "Economy"],
  summary: "Troops under Douglas MacArthur, the army's chief of staff, cleared veterans of the First World War and their families out of their camps in Washington. About 43,000 people had come there that summer, 17,000 of them veterans. George Patton led the cavalry, and Dwight D. Eisenhower was MacArthur's aide.",
  why: "Many veterans had lost their jobs in the Depression. They wanted early payment of a bonus that Congress had promised them for 1945.",
  result: "In the army's operation 55 veterans were injured and 135 arrested. Police had shot two veterans dead earlier the same day. Public anger helped to bring Franklin Roosevelt to power that November.",
  sources: ["wiki-bonus-army"], check: "partly",
  uncertain: "The facts here were compared with Wikipedia only. It says that MacArthur ignored an order to stop at the bridge to the main camp.",
  related: ["great-depression", "us-enters-ww1"]
},
{
  id: "hitler-chancellor", date: "1933-01-30",
  title: "Hitler becomes chancellor of Germany",
  era: "peace", place: "Germany", topics: ["Revolution and politics", "Turning point"],
  summary: "President Hindenburg appointed Adolf Hitler to lead a coalition government. The Nazis were the largest party but had never won a majority in a free election.",
  why: "Former chancellor Franz von Papen and other conservatives persuaded Hindenburg that they could use Hitler's popularity and control him.",
  result: "They could not. Within six months Germany was a one-party dictatorship.",
  sources: ["ushmm-rise", "ushmm-1933"], check: "checked", related: ["great-depression", "reichstag-fire", "enabling-act"]
},
{
  id: "reichstag-fire", date: "1933-02-27", end: "1933-02-28",
  title: "The Reichstag fire",
  era: "peace", place: "Germany", topics: ["Revolution and politics"],
  summary: "Germany's parliament building burned down. The Nazis blamed a Communist plot, and the next day a decree suspended civil rights and allowed imprisonment without trial.",
  why: "A young Dutch communist, Marinus van der Lubbe, was arrested at the scene. The Nazis used the fire to crush their opponents just before an election.",
  result: "The \"temporary\" decree stayed in force until 1945 and was a legal basis for the police state.",
  sources: ["ushmm-1933"], check: "checked",
  uncertain: "Whether van der Lubbe acted alone is still debated.", related: ["hitler-chancellor", "enabling-act", "dachau"]
},
{
  id: "dachau", date: "1933-03-22",
  title: "The SS opens Dachau",
  era: "peace", place: "Germany", topics: ["Holocaust", "Genocide and war crimes"],
  summary: "The SS opened its first concentration camp near Munich. Its first prisoners were mainly political opponents. It ran until American troops liberated it on 29 April 1945.",
  why: "The Reichstag Fire Decree let the regime lock up opponents without charge.",
  result: "Dachau became the model for the SS camp system.",
  sources: ["ushmm-1933", "ushmm-dates"], check: "checked",
  uncertain: "The museum's own pages give two dates, 20 March and 22 March 1933. The first is probably the public announcement and the second the opening.",
  related: ["reichstag-fire", "auschwitz-liberated"]
},
{
  id: "enabling-act", date: "1933-03-23",
  title: "The Enabling Act",
  era: "peace", place: "Germany", topics: ["Revolution and politics"],
  summary: "Parliament gave Hitler's government the power to make laws without it. Only the Social Democrats voted against, as Communist members had been arrested or driven out.",
  why: "Hitler wanted dictatorship to look legal. He mixed threats with promises to win over other parties.",
  result: "By 14 July the Nazi Party was the only legal party in Germany.",
  sources: ["ushmm-1933"], check: "checked", related: ["reichstag-fire", "hitler-chancellor"]
},
{
  id: "rearmament", date: "1935-03-16",
  title: "Germany brings back conscription",
  era: "peace", place: "Germany", topics: ["Diplomacy", "Technology"],
  summary: "Hitler announced military conscription in open breach of the Treaty of Versailles.",
  why: "He needed a large army for expansion, and had been rearming in secret since taking power.",
  result: "Britain, France and Italy protested but took no action.",
  sources: ["ushmm-dates"], check: "checked", related: ["versailles", "rhineland"]
},
{
  id: "nuremberg-laws", date: "1935-09-15",
  title: "The Nuremberg Race Laws",
  era: "peace", place: "Germany", topics: ["Holocaust", "Genocide and war crimes"],
  summary: "Two laws announced at the Nazi rally in Nuremberg took citizenship rights from German Jews and banned marriage and sexual relations between Jews and other Germans.",
  why: "Racial antisemitism was at the core of Nazi belief, and the regime wanted it written into law.",
  result: "The laws defined Jews by ancestry and became the basis for further persecution. They were later applied to Roma and Black people too.",
  sources: ["ushmm-racelaws"], check: "checked", related: ["kristallnacht", "wannsee", "nuremberg-opens"]
},
{
  id: "ethiopia", date: "1935-10-03", end: "1936-05",
  title: "Italy invades Ethiopia",
  era: "peace", place: "East Africa", topics: ["Empire", "Battle", "Genocide and war crimes"],
  summary: "Mussolini's forces invaded Ethiopia with aircraft and modern weapons, and completed the conquest in May 1936.",
  why: "Mussolini wanted an empire, and revenge for Italy's defeat at Adowa in 1896.",
  result: "Fifty of 54 League members backed sanctions, but oil, coal and iron were left out. The failure discredited the League and pushed Italy toward Germany.",
  sources: ["ebsco-ethiopia"], check: "checked",
  uncertain: "The linked article gives 275,000 Ethiopian deaths. Estimates differ. Italy's use of poison gas is well documented but needs a source here.",
  related: ["league-of-nations", "rhineland", "march-on-rome"]
},
{
  id: "rhineland", date: "1936-03-07",
  title: "Germany sends troops into the Rhineland",
  era: "peace", place: "Germany", topics: ["Diplomacy"],
  summary: "German soldiers entered the zone along the French border that Versailles had required to be kept free of troops. They met no resistance.",
  why: "Hitler judged that France and Britain, distracted by Ethiopia, would not act.",
  result: "He was right, and his confidence grew. France lost a buffer that had protected it.",
  sources: ["ushmm-dates"], check: "checked", related: ["rearmament", "anschluss", "ethiopia"]
},
{
  id: "spanish-civil-war", date: "1936-07-17", end: "1939-04-01",
  title: "The Spanish Civil War",
  era: "peace", place: "Spain", topics: ["Battle", "Revolution and politics"],
  summary: "Generals led by Francisco Franco rebelled against Spain's elected Republic. Germany and Italy sent them troops and aircraft. The Soviet Union and volunteers from more than 50 countries helped the Republic.",
  why: "Spain was deeply divided over land, the Church, regional rights and politics.",
  result: "Franco won and ruled as dictator. About 500,000 people died. Germany and Italy drew closer and tested their weapons.",
  sources: ["ushmm-spain"], check: "checked",
  uncertain: "The linked page says only that the war ended in spring 1939. The exact end date needs a source.", related: ["guernica"]
},
{
  id: "guernica", date: "1937-04-26",
  title: "The bombing of Guernica",
  era: "peace", place: "Spain", topics: ["Civilian bombing", "Genocide and war crimes"],
  summary: "German and Italian aircraft destroyed the Basque town of Guernica over about three hours.",
  why: "The bombers were supporting Franco's northern campaign, and tried out attacks on a town.",
  result: "The attack shocked the world, inspired Picasso's painting, and gave a warning of what bombing would do to cities.",
  sources: ["ushmm-spain"], check: "checked",
  uncertain: "The museum says 200 or more civilians died. Basque authorities at the time claimed more than 1,600.", related: ["spanish-civil-war"]
},
{
  id: "marco-polo-bridge", date: "1937-07-07",
  title: "Full-scale war between Japan and China",
  era: "peace", place: "China", topics: ["Battle", "Turning point"],
  summary: "A clash at the Marco Polo Bridge near Beijing grew into a full Japanese invasion of China. Some historians treat this as the real start of the Second World War.",
  why: "Japan had been pushing south from Manchuria. Chinese nationalists and communists had agreed to resist it together.",
  result: "The war tied down huge Japanese forces for eight years and set Japan against the United States and Britain.",
  sources: ["usc-nanjing", "state-pearl"], check: "checked", related: ["mukden", "nanjing", "pearl-harbor"]
},
{
  id: "nanjing", date: "1937-12-13", end: "1938-02",
  title: "The Nanjing Massacre",
  era: "peace", place: "China", topics: ["Genocide and war crimes"],
  summary: "After capturing China's capital, Japanese troops murdered civilians and unarmed soldiers and raped tens of thousands of women over about two months.",
  why: "Commanders failed or refused to control their troops, who had been hardened by a costly campaign and taught to despise the Chinese.",
  result: "It was examined at the Tokyo war crimes trial, and still affects relations between China and Japan.",
  sources: ["usc-nanjing"], check: "checked",
  uncertain: "The linked source says as many as 300,000 people were killed, which is China's official figure. Other historians' estimates run from the tens of thousands to over 200,000.",
  related: ["marco-polo-bridge", "tokyo-trial"]
},
{
  id: "anschluss", date: "1938-03-11", end: "1938-03-13",
  title: "Germany annexes Austria (Anschluss)",
  era: "peace", place: "Austria", topics: ["Diplomacy"],
  summary: "German troops marched into Austria without a fight, and Hitler declared it part of Germany. Large crowds cheered, while attacks on Jews began at once.",
  why: "Hitler, who was born in Austria, wanted all German-speakers in one Reich. Italy no longer stood in his way.",
  result: "No country intervened. Czechoslovakia was now surrounded on three sides.",
  sources: ["ushmm-dates", "ushmm-foreign"], check: "checked", related: ["rhineland", "munich"]
},
{
  id: "munich", date: "1938-09-29", end: "1938-09-30",
  title: "The Munich Agreement",
  era: "peace", place: "Czechoslovakia", topics: ["Diplomacy", "Turning point", "Treaty"],
  summary: "Britain, France and Italy agreed to let Germany take the Sudetenland, the border region of Czechoslovakia. The Czechs were not at the table.",
  why: "Britain and France dreaded another great war, were not ready for one, and hoped this was Hitler's last demand.",
  result: "Czechoslovakia lost its defences. The policy of appeasement became a byword for failure once Hitler broke his word.",
  sources: ["munich-text", "ushmm-dates", "ushmm-foreign"], check: "checked",
  uncertain: "The agreement is dated 29 September but was signed in the early hours of 30 September, so sources give both dates.",
  related: ["anschluss", "prague"]
},
{
  id: "kristallnacht", date: "1938-11-09", end: "1938-11-10",
  title: "Kristallnacht",
  era: "peace", place: "Germany", topics: ["Holocaust", "Genocide and war crimes"],
  summary: "Nazis attacked Jews across Germany and Austria. They burned or destroyed more than 1,400 synagogues, wrecked thousands of shops and homes, and sent about 26,000 Jewish men to concentration camps. Hundreds died.",
  why: "The regime used the shooting of a German diplomat in Paris as a pretext for violence it had organized itself.",
  result: "Jews were fined one billion Reichsmarks for the damage. Many now tried desperately to leave, but few countries would take them.",
  sources: ["ushmm-kristallnacht"], check: "checked",
  uncertain: "Older books give lower figures, such as 91 deaths, which was the Nazis' own count.",
  related: ["nuremberg-laws", "wannsee"]
},
{
  id: "prague", date: "1939-03",
  title: "Germany occupies the rest of Czechoslovakia",
  era: "peace", place: "Czechoslovakia", topics: ["Diplomacy", "Turning point"],
  summary: "German troops took Prague. The Czech lands came under German rule and Slovakia became a dependent state.",
  why: "Hitler wanted Czech industry and arms, and a better position against Poland.",
  result: "For the first time he had taken a land that was not German-speaking. Britain and France gave up appeasement and promised to defend Poland.",
  sources: ["ushmm-ww2", "ushmm-foreign"], check: "partly",
  uncertain: "The month matches the linked pages. The usual date for the entry into Prague is 15 March, and still needs a source here.",
  related: ["munich", "invasion-of-poland"]
},
{
  id: "nazi-soviet-pact", date: "1939-08-23",
  title: "The Nazi-Soviet Pact",
  era: "peace", place: "Moscow", topics: ["Diplomacy", "Treaty", "Turning point"],
  summary: "Germany and the Soviet Union, sworn enemies, agreed not to attack each other. A secret protocol divided Poland and Eastern Europe between them.",
  why: "Hitler wanted to avoid a war on two fronts. Stalin distrusted Britain and France and wanted time and territory.",
  result: "Poland was doomed. Germany invaded nine days later.",
  sources: ["ushmm-pact"], check: "checked",
  uncertain: "Some sources give 24 August, because it was signed after midnight.", related: ["invasion-of-poland", "soviet-invasion-poland", "barbarossa"]
},
{
  id: "canaris-abwehr", date: "1935-01-01",
  title: "Canaris takes over German military intelligence",
  era: "peace", place: "Germany", topics: ["Intelligence"],
  summary: "Captain Wilhelm Canaris became head of the Abwehr, the intelligence service of the German armed forces. He replaced Conrad Patzig.",
  why: "Patzig had clashed with the SS and the Nazi Party, and the war minister let him go. Canaris had experience of intelligence work, languages and contacts abroad.",
  result: "The Abwehr grew from about 150 people to nearly 1,000 by 1937. Under Canaris it served Hitler's plans, and it also sheltered some of his most determined opponents.",
  sources: ["lemo-canaris", "krausnick-1955", "wiki-canaris", "wiki-abwehr"], check: "partly", uncertain: "Some sources give 2 January 1935. The staff figures rest on Wikipedia, which cites Richard Bassett's biography.", related: ["rearmament", "spanish-civil-war", "canaris-protest", "canaris-execution"]
}
]);
