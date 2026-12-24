/* BACKSTORIES: longer pieces that connect several events.
   "body" is a list. Plain text is a paragraph. { h: "..." } is a heading.
   { events: ["id", "id"] } shows links to events. { table: [[...],[...]] } shows a table, first row = headings. */
WWH.stories([
{
  id: "why-1914", title: "Why did the First World War start?", era: "road",
  intro: "An assassination lit the fuse. The explosives had been piling up for forty years.",
  body: [
    "On 28 June 1914 a Bosnian Serb teenager shot the heir to the Austro-Hungarian throne. By 4 August five of Europe's great powers were at war. To explain it you need two stories: the long build-up, and the five weeks in which leaders failed to stop.",
    { h: "The long build-up" },
    "German unification in 1871 created a new giant in the centre of Europe and left France wanting Alsace and Lorraine back. Bismarck kept France isolated with a web of treaties. After his fall in 1890 the web came apart, and by 1907 Europe had two camps: Germany and Austria-Hungary on one side, France, Russia and Britain on the other.",
    "The alliances did not make war automatic. Italy was allied to Germany and still stayed out in 1914. But they meant that a quarrel between two countries could pull in the rest.",
    "Arms and planning made things worse. Britain and Germany raced to build dreadnoughts. On land, armies grew and staff officers wrote mobilization plans that ran to railway timetables. Germany's plan needed a fast attack on France through Belgium, even if the quarrel was with Russia.",
    { events: ["franco-prussian-war", "dual-alliance", "franco-russian-alliance", "naval-race", "triple-entente"] },
    { h: "The Balkans" },
    "As the Ottoman Empire shrank, Serbia grew. Austria-Hungary, an empire of many nationalities, feared that its own South Slavs would want to join Serbia. Russia backed Serbia, partly from Slavic and Orthodox sympathy and partly for influence. Crises in 1908 and 1912 to 1913 were contained, but each left someone humiliated and less willing to give way again.",
    { events: ["bosnian-crisis", "balkan-wars"] },
    { h: "Five weeks in the summer of 1914" },
    "Austria-Hungary chose to use the murders to crush Serbia. Germany gave it unconditional support. Russia chose to mobilize for Serbia. Germany, tied to its timetable, attacked France through Belgium. Britain went to war over Belgium and over the danger of a Europe run by Germany. At each step someone could have stopped, and each decided that backing down was the greater risk.",
    { events: ["sarajevo", "blank-cheque", "ultimatum", "war-on-serbia", "declarations-of-war"] },
    { h: "Who was to blame?" },
    "Historians still disagree. The Treaty of Versailles held Germany and its allies responsible. In the 1960s the German historian Fritz Fischer argued that Germany's leaders had deliberately sought a war of expansion. Christopher Clark's The Sleepwalkers (2012) spread the responsibility across several capitals. Most accounts today give Berlin and Vienna the largest share, without letting the others off."
  ],
  sources: ["nz-origins", "iwm-alliances", "iwm-naval", "ou-july"],
  note: "The paragraph on historians' views is a summary from general knowledge and should get its own citations."
},
{
  id: "versailles-to-hitler", title: "Did Versailles cause the Second World War?", era: "peace",
  intro: "The treaty left a grievance. It took the Depression, and a series of choices, to turn that into a dictatorship.",
  body: [
    "It is tempting to draw a straight line from the Hall of Mirrors in 1919 to Poland in 1939. The Imperial War Museums takes a more careful view: the treaties had limited long-term success, but did not make a second war inevitable.",
    { h: "What Germans resented" },
    "Germany lost 13 percent of its territory, along with 16 percent of its coal and 48 percent of its iron ore. Article 231 made it accept responsibility for the war's damage, and in 1921 the bill was set at 132 billion gold marks. Germans had not been allowed to negotiate. Many also believed the false story that their army had never really been beaten.",
    { events: ["armistice", "versailles", "reparations", "ruhr-hyperinflation"] },
    { h: "A recovery that nearly worked" },
    "In the later 1920s the picture looked quite different. American loans under the Dawes Plan steadied the economy, and the Nazis were a fringe party. Then the world economy collapsed. In September 1930 the Nazis took 18 percent of the vote, and in July 1932 they took 37 percent.",
    { events: ["dawes-plan", "great-depression"] },
    { h: "Handed power, not elected to it" },
    "The Nazis lost ground in the November 1932 election, falling to 33 percent. They came to power in January 1933 because a small circle around President Hindenburg thought that they could use Hitler. Within weeks the Reichstag fire gave him emergency powers, and the Enabling Act made them permanent.",
    { events: ["hitler-chancellor", "reichstag-fire", "enabling-act"] },
    { h: "Unchecked" },
    "From 1931 on, one aggressor after another found that nobody would stop them: Japan in Manchuria, Italy in Ethiopia, Germany in the Rhineland, Austria and Czechoslovakia. Britain and France had good reasons to fear another war. Each concession still made the next move easier.",
    { events: ["mukden", "ethiopia", "rhineland", "anschluss", "munich", "prague", "nazi-soviet-pact"] }
  ],
  sources: ["iwm-treaties", "ushmm-weimar", "state-dawes", "ushmm-rise", "versailles-8"]
},
{
  id: "road-to-pearl-harbor", title: "Japan's road to Pearl Harbor", era: "ww2",
  intro: "The war in the Pacific began in China, ten years before the bombs fell on Hawaii.",
  body: [
    "In September 1931 Japanese officers used an explosion on a railway near Mukden as the excuse to seize Manchuria. The League of Nations objected, Japan left the League, and the army learned that it could act first and explain later.",
    { events: ["mukden", "marco-polo-bridge", "nanjing"] },
    { h: "A war Japan could not finish" },
    "Full-scale war with China began in July 1937. Japan took the coast and the main cities, but China would not surrender. The war consumed oil, steel and rubber, and Japan had little of any of them. Much of its oil came from the United States.",
    { h: "Turning south" },
    "Germany's victories in 1940 left French, Dutch and British colonies in Asia exposed. Japan moved into French Indochina and signed the Tripartite Pact with Germany and Italy in September 1940. The United States answered with tighter restrictions. In 1941 it froze Japanese assets and, with Britain and the Netherlands, cut off the oil.",
    { events: ["fall-of-france", "tripartite-pact"] },
    { h: "The gamble" },
    "Japan's leaders could leave China and get the oil back, or seize the oilfields of Southeast Asia. They chose to seize them, and tried to cripple the American fleet first. They expected a short war and a negotiated peace, and got neither.",
    { events: ["pearl-harbor", "singapore", "bataan", "midway"] }
  ],
  sources: ["state-mukden", "state-pearl", "iwm-pearl", "usc-nanjing"]
},
{
  id: "the-holocaust", title: "How persecution became genocide", era: "ww2",
  intro: "The murder of six million Jews was reached by stages, and thousands of people had to take part in each one.",
  body: [
    "The Holocaust was the state-sponsored murder of six million European Jews by Nazi Germany and its allies and collaborators. The Nazis also murdered millions of others, including Roma, people with disabilities, Polish civilians and Soviet prisoners of war.",
    { h: "Exclusion, 1933 to 1938" },
    "In April 1933 a boycott was followed by laws that drove Jews from public service and the professions. The Nuremberg Laws of 1935 took away citizenship rights. In November 1938 came open violence, with synagogues burned across the country and 26,000 men sent to camps.",
    { events: ["dachau", "nuremberg-laws", "kristallnacht"] },
    { h: "Ghettos, 1939 to 1941" },
    "The conquest of Poland put millions of Jews under German control. They were forced into sealed ghettos, where hunger and disease killed tens of thousands before the deportations began.",
    { events: ["invasion-of-poland", "warsaw-ghetto"] },
    { h: "Mass shooting, from June 1941" },
    "With the invasion of the Soviet Union, mobile units began shooting whole communities. As many as two million Jews were killed by shooting or in gas vans in lands taken from the Soviets.",
    { events: ["barbarossa", "babyn-yar"] },
    { h: "Killing centres, 1941 to 1945" },
    "Five sites in occupied Poland were built or adapted for murder by gas: Chelmno, Belzec, Sobibor, Treblinka and Auschwitz-Birkenau. About 2.7 million Jews were murdered in them. The Wannsee Conference did not decide on the genocide. It organized one that had already begun.",
    { events: ["wannsee", "treblinka-deportations", "hungary-deportations"] },
    { h: "Resistance and liberation" },
    "Jews resisted in many ghettos and camps, against impossible odds. As the Allies closed in, the SS drove prisoners west on death marches. What the soldiers found in the camps became central evidence at Nuremberg.",
    { events: ["ghetto-uprising", "auschwitz-liberated", "nuremberg-opens"] }
  ],
  sources: ["ushmm-intro", "ushmm-dates", "ushmm-1933", "ushmm-shootings", "ushmm-wannsee", "ushmm-warsaw"]
},
{
  id: "making-of-nuremberg", title: "The making of Nuremberg, and its verdicts", era: "trials",
  intro: "Never before had the leaders of a defeated state been tried by an international court for starting a war and murdering civilians.",
  body: [
    "In 1943 the Allies promised in Moscow to punish those responsible for atrocities. They had not agreed how. By the summer of 1945 the choice was between summary execution and a trial.",
    { events: ["moscow-declaration", "potsdam", "london-charter"] },
    { h: "A new kind of court" },
    "The London Charter set up a tribunal with one judge and one alternate from each of the four powers. It listed crimes against peace, war crimes and crimes against humanity, and added conspiracy. Head-of-state status was no protection, and neither were superior orders.",
    { h: "Built on paper" },
    "Chief American prosecutor Robert Jackson chose to rely on the Nazis' own files. His final report counted about 100,000 captured documents screened, 4,000 used, and over 100,000 feet of film brought to Nuremberg. The prosecution called 33 witnesses. The defence called 61, and 19 of the defendants gave evidence themselves.",
    { events: ["indictment", "nuremberg-opens", "nuremberg-verdicts", "nuremberg-executions"] },
    { h: "What happened to each defendant" },
    { table: [
      ["Defendant", "Role", "Sentence"],
      ["Hermann Göring", "Head of the air force, Hitler's former deputy", "Death (killed himself first)"],
      ["Rudolf Hess", "Deputy party leader until 1941", "Life in prison"],
      ["Joachim von Ribbentrop", "Foreign minister", "Death"],
      ["Wilhelm Keitel", "Chief of the armed forces high command", "Death"],
      ["Ernst Kaltenbrunner", "Head of the Reich Security Main Office", "Death"],
      ["Alfred Rosenberg", "Party ideologist, minister for the occupied east", "Death"],
      ["Hans Frank", "Governor of occupied Poland", "Death"],
      ["Wilhelm Frick", "Interior minister", "Death"],
      ["Julius Streicher", "Publisher of Der Stürmer", "Death"],
      ["Walther Funk", "Economics minister, Reichsbank president", "Life in prison"],
      ["Hjalmar Schacht", "Former economics minister and Reichsbank president", "Acquitted"],
      ["Karl Dönitz", "Navy chief, Hitler's successor", "10 years"],
      ["Erich Raeder", "Navy chief until 1943", "Life in prison"],
      ["Baldur von Schirach", "Hitler Youth leader, governor of Vienna", "20 years"],
      ["Fritz Sauckel", "Head of forced labour", "Death"],
      ["Alfred Jodl", "Chief of operations, armed forces", "Death"],
      ["Franz von Papen", "Former chancellor and vice-chancellor", "Acquitted"],
      ["Arthur Seyss-Inquart", "Governor of the occupied Netherlands", "Death"],
      ["Albert Speer", "Armaments minister", "20 years"],
      ["Konstantin von Neurath", "Former foreign minister, Protector of Bohemia and Moravia", "15 years"],
      ["Hans Fritzsche", "Radio propagandist", "Acquitted"],
      ["Martin Bormann", "Head of the party chancellery, tried in his absence", "Death (already dead)"]
    ] },
    { h: "Was it fair?" },
    "Critics called it victors' justice. The Soviet Union, which had joined in dividing Poland, sat in judgment, and Allied bombing was not examined. Crimes against peace had not been clearly defined as crimes beforehand. Defenders answer that the accused had lawyers and saw the evidence, and that three walked free. The principles have outlasted the argument. They stand behind later tribunals for Yugoslavia and Rwanda and the International Criminal Court.",
    { events: ["tokyo-trial", "subsequent-trials"] }
  ],
  sources: ["imt-charter", "jackson-report", "imt-sentences", "ushmm-imt", "ushmm-trials"],
  note: "Sentences match the text of the judgment. The one-line role descriptions and the section on fairness are summaries from general knowledge and should get their own citations."
}
]);
