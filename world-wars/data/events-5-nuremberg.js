/* THE RECKONING, August 1945 to 1949. How to add an event: see README.md. */
WWH.events([
{
  id: "marshall-plan", date: "1947-06-05", end: "1951-12-31",
  title: "The Marshall Plan",
  era: "trials", place: "Washington, D.C., and Western Europe", topics: ["Economy", "Diplomacy", "Turning point"],
  who: "George C. Marshall, President Truman, and the countries of Western Europe. Stalin refused the aid.",
  summary: "Secretary of State George C. Marshall proposed at Harvard on 5 June 1947 that the United States should pay to rebuild Europe. Truman signed the act on 3 April 1948. About $13 billion in food, fuel, machines and credit went to Western Europe over four years.",
  why: "Two years after the war Europe was hungry and short of coal and dollars, and the winter of 1946 to 1947 had been terrible. Washington feared that misery would help the communist parties, and remembered what debts and reparations had done after 1919.",
  result: "The aid was offered to all of Europe. Stalin refused it and made his neighbours refuse. In the west, trade and industry recovered fast. Western Germany was included, only a few years after its defeat. Marshall received the Nobel Peace Prize in 1953.",
  sources: ["state-marshall-plan", "na-marshall-plan", { title: "The Second World War: A Complete History, revised edition (1991), chapter 52, pages 732 to 733", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Economists disagree about how much of the recovery was due to the money. It was a small part of Europe's income, but it paid for goods that could not be bought any other way.",
  related: ["reparations", "dawes-plan", "lend-lease", "potsdam"]
},
{
  id: "london-charter", date: "1945-08-08",
  title: "The London Charter creates the tribunal",
  era: "trials", place: "London", topics: ["War crimes trials", "Treaty", "Turning point"],
  who: "The United States, Britain, France and the Soviet Union. American justice Robert Jackson argued for a trial.",
  summary: "The United States, Britain, France and the Soviet Union agreed to set up an International Military Tribunal. Its charter defined three kinds of crime: crimes against peace, war crimes and crimes against humanity.",
  why: "Some Allied leaders had favoured shooting the top Nazis. Others, led by American justice Robert Jackson, argued for a fair trial and a public record.",
  result: "The court opened at Nuremberg that November. Under Article 8, following orders was no longer a full defence, though it could reduce a sentence.",
  sources: ["imt-charter", "ushmm-trials", { title: "The Second World War: A Complete History, revised edition (1991), chapter 51, page 715", publisher: "Martin Gilbert" }], check: "checked", related: ["moscow-declaration", "kellogg-briand", "indictment"]
},
{
  id: "indictment", date: "1945-10-18",
  title: "Twenty-four Nazi leaders are indicted",
  era: "trials", place: "Berlin", topics: ["War crimes trials"],
  who: "The prosecutors of the four powers, and 24 Nazi leaders. Robert Ley, Gustav Krupp and Martin Bormann never sat in the dock.",
  summary: "The charges named 24 men. Robert Ley killed himself before the trial and the industrialist Gustav Krupp was too ill to be tried, so 22 were judged. Martin Bormann was tried in his absence. There were four counts: conspiracy, crimes against peace, war crimes and crimes against humanity.",
  why: "Prosecutors chose men who stood for each part of the regime: party, government, military, economy and propaganda.",
  result: "The trial opened at Nuremberg on 20 November 1945. On 1 October 1946 the tribunal convicted 19 of the 22 men.",
  sources: ["ushmm-imt", "imt-indictment", { title: "The Second World War: A Complete History, revised edition (1991), chapter 52, page 724", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Bormann was later shown to have died in Berlin in May 1945. Martin Gilbert says that 22 men were indicted, on 20 October.", related: ["london-charter", "nuremberg-opens"]
},
{
  id: "nuremberg-opens", date: "1945-11-20", end: "1946-09-01",
  title: "The Nuremberg trial",
  era: "trials", place: "Nuremberg", topics: ["War crimes trials", "Holocaust", "Turning point"],
  who: "Judges from four countries, the prosecutors, and 22 accused Nazi leaders, one of them absent.",
  summary: "Judges from four countries heard the case over 216 trial days in four languages. The prosecution relied mostly on the Nazis' own records: about 100,000 captured documents were screened and some 4,000 were used.",
  why: "In the Moscow Declaration of 1943 the Allies had promised to punish the major war criminals. Nuremberg had a large, only lightly damaged courthouse with a prison beside it. It was also the city of the Nazi rallies and race laws.",
  result: "Film from the camps and testimony from killers and survivors put the crimes, including the murder of six million Jews, on the public record.",
  sources: ["jackson-report", "ushmm-imt", "nmb-choice", "ushmm-evidence", "imt-judgment", { title: "The Second World War: A Complete History, revised edition (1991), chapter 52, page 726", publisher: "Martin Gilbert" }], check: "checked", uncertain: "Sources put the end of the hearings at 31 August or 1 September 1946.", related: ["indictment", "nuremberg-laws", "nuremberg-verdicts", "wannsee"]
},
{
  id: "tokyo-trial", date: "1946-05-03", end: "1948-11",
  title: "The Tokyo war crimes trial",
  era: "trials", place: "Japan", topics: ["War crimes trials"],
  who: "The Allies' tribunal and 28 Japanese leaders, former prime minister Hideki Tojo among them.",
  summary: "The International Military Tribunal for the Far East tried 28 Japanese leaders. Seven were sentenced to death, 16 to life in prison and two to shorter terms. Two died during the trial and one was found unfit.",
  why: "The Allies wanted Japan's leaders held to the same standard as Germany's.",
  result: "Former prime minister Hideki Tojo was hanged in December 1948. Emperor Hirohito was never charged, a choice that is still debated.",
  sources: ["army-tokyo", "usc-nanjing", "wiki-tojo", { title: "The Second World War: A Complete History, revised edition (1991), chapter 52, page 733", publisher: "Martin Gilbert" }], check: "partly", uncertain: "The death and life sentences match the linked page and Martin Gilbert, who dates the hangings to 23 November 1948, a month earlier than here. The opening day and the decision about Hirohito still need a source.", related: ["japan-surrenders", "nanjing", "nuremberg-verdicts"]
},
{
  id: "nuremberg-verdicts", date: "1946-10-01",
  title: "The Nuremberg verdicts",
  era: "trials", place: "Nuremberg", topics: ["War crimes trials", "Turning point"],
  who: "The judges of the tribunal and 22 defendants. Schacht, von Papen and Fritzsche were acquitted.",
  summary: "The tribunal convicted 19 of the 22 defendants. It sentenced 12 to death, three to life in prison and four to terms of 10 to 20 years. Schacht, von Papen and Fritzsche were acquitted.",
  why: "The judges weighed each man separately. The acquittals, to which the Soviet judge objected, showed that the result was not fixed in advance.",
  result: "The judgment held that starting an aggressive war is a crime, and that individuals, not only states, answer for it.",
  sources: ["imt-sentences", "ushmm-imt", "jackson-report", { title: "The Second World War: A Complete History, revised edition (1991), chapter 52, page 731", publisher: "Martin Gilbert" }], check: "checked", related: ["nuremberg-opens", "nuremberg-executions", "subsequent-trials"]
},
{
  id: "nuremberg-executions", date: "1946-10-16",
  title: "The executions at Nuremberg",
  era: "trials", place: "Nuremberg", topics: ["War crimes trials"],
  who: "Ten condemned Nazi leaders. Hermann Göring killed himself the night before.",
  summary: "Ten men were hanged in the early hours. Hermann Göring had killed himself with poison the night before. The ashes were scattered in the Isar River.",
  why: "The Allied Control Council had rejected appeals for mercy.",
  result: "The seven men with prison terms were later held at Spandau in Berlin. The last, Rudolf Hess, died there in 1987.",
  sources: ["ushmm-imt", "nmb-verdicts", "wiki-spandau", { title: "The Second World War: A Complete History, revised edition (1991), chapter 52, page 731", publisher: "Martin Gilbert" }], check: "partly", uncertain: "How Göring got the poison has never been settled. The rejection of the appeals still needs a source. Museums disagree on whether the bodies were cremated at Dachau or in Munich. Martin Gilbert says Dachau.", related: ["nuremberg-verdicts", "spandau"]
},
{
  id: "subsequent-trials", date: "1946-12", end: "1949-04",
  title: "Twelve more trials at Nuremberg",
  era: "trials", place: "Nuremberg", topics: ["War crimes trials", "Holocaust"],
  who: "American military judges, and 177 doctors, judges, generals, industrialists, officials and leaders of the Einsatzgruppen.",
  summary: "American military judges tried 177 doctors, judges, generals, industrialists, officials and leaders of the Einsatzgruppen. They convicted 142.",
  why: "The first trial had covered only the top leaders. These trials showed how many professions had taken part.",
  result: "The Doctors' Trial led to the Nuremberg Code on medical experiments. The trials as a whole became a foundation for modern international criminal law.",
  sources: ["ushmm-trials", "ushmm-code", "wwii-nuremberg", { title: "The Second World War: A Complete History, revised edition (1991), chapter 52, page 731", publisher: "Martin Gilbert" }], check: "checked", related: ["nuremberg-verdicts", "babyn-yar"]
},
{
 "id": "spandau",
 "date": "1947-07-18",
 "end": "1987-08-17",
 "title": "Spandau Prison and its last prisoner",
 "era": "trials",
 "place": "West Berlin",
 "topics": [
  "War crimes trials"
 ],
 "who": "Seven men convicted at Nuremberg: Rudolf Hess, Erich Raeder, Walther Funk, Albert Speer, Baldur von Schirach, Konstantin von Neurath and Karl Dönitz. Britain, France, the Soviet Union and the United States took turns to guard them.",
 "summary": "The seven were moved from Nuremberg to Spandau on 18 July 1947. Three left early because of ill health and three served their full terms. From 1966 Hess was the only prisoner. He hanged himself on 17 August 1987, aged 93.",
 "why": "The tribunal had given them prison terms instead of death. The three Western powers were willing to free Hess in old age, but the Soviet Union refused.",
 "result": "The prison was torn down so that it could not become a Nazi shrine. Hess's grave at Wunsiedel became one instead, until it was removed in 2011.",
 "sources": [
  "wiki-spandau",
  "time-hess-1987",
  "hansard-hess-1987",
  "rmp-hess",
  "irishtimes-hess-grave"
 ],
 "check": "partly",
 "uncertain": "Hess's son and his lawyer said that he was murdered. The four powers and British military police found suicide. The dates of the other prisoners' release rest on Wikipedia.",
 "related": [
  "nuremberg-verdicts",
  "nuremberg-executions",
  "hess-flight"
 ]
},
{
  id: "soviet-atomic-test", date: "1949-08-29",
  title: "The first Soviet atomic bomb",
  era: "trials", place: "Semipalatinsk, Kazakhstan", topics: ["Technology", "Intelligence"],
  who: "Lavrentiy Beria, who ran the project for Stalin, Igor Kurchatov, its scientific director, and thousands of scientists, soldiers and prisoners.",
  summary: "Early on 29 August 1949 the Soviet Union set off its first atomic bomb on the steppe of Kazakhstan. Its force was about 20,000 tons of TNT, close to that of the first American test. Beria watched, and then reported to Stalin.",
  why: "After Hiroshima Stalin wanted a bomb of his own as fast as possible, and put Beria in charge. The design followed the American plutonium bomb, which Klaus Fuchs and others had betrayed.",
  result: "An American aircraft picked up the fallout on 3 September, and President Truman told the world on 23 September. The United States no longer had the bomb to itself.",
  sources: ["ahf-beria", "pbs-soviet-test", "wiki-rds1"], check: "checked",
  uncertain: "The sources give the force as about 20 or 22 kilotons, and the time as 6 or 7 a.m.",
  related: ["hiroshima", "atomic-spies", "beria-fall"]
},
{
  id: "stalin-death", date: "1953-03-05",
  title: "The death of Stalin",
  era: "trials", place: "Kuntsevo, near Moscow", topics: ["Revolution and politics", "Turning point"],
  who: "Joseph Stalin, and the men around him: Lavrentiy Beria, Georgy Malenkov, Nikita Khrushchev and Vyacheslav Molotov.",
  summary: "Stalin dined with his inner circle on the night of 28 February. Late on 1 March his staff found him helpless on the floor of his country house. Doctors came only the next morning. He died at 9:50 p.m. on 5 March.",
  why: "He had suffered a stroke. His staff said that they had been afraid to disturb him, and his colleagues waited for hours before they sent for doctors.",
  result: "Malenkov became premier, with Beria as first deputy and master of the police. Within four months the others had turned on Beria.",
  sources: ["smithsonian-stalin-death", "wiki-stalin-death", "time-khrushchev-1970"], check: "checked",
  uncertain: "Some writers suspect that Beria poisoned Stalin or delayed the doctors on purpose. Jonathan Brent and Vladimir Naumov found that the final report had left out bleeding in the stomach, but they thought that murder would probably remain speculation.",
  related: ["beria-fall", "great-purge"]
},
{
  id: "beria-fall", date: "1953-06-26", end: "1953-12-23",
  title: "Beria is arrested, tried and shot",
  era: "trials", place: "Moscow", topics: ["Revolution and politics"],
  who: "Lavrentiy Beria, against Nikita Khrushchev, Georgy Malenkov and the other Soviet leaders, with generals led by Georgy Zhukov and Kirill Moskalenko.",
  summary: "Khrushchev accused Beria at a meeting of the Presidium in the Kremlin on 26 June 1953. Malenkov pressed a hidden button, and armed officers came in and arrested him. A secret court under Marshal Ivan Konev tried him from 18 to 23 December, without a defense lawyer or appeal. He was shot the same day.",
  why: "He controlled the police and was moving fast on his own account. The others feared that he would take power and destroy them.",
  result: "Six of his closest aides were shot with him. The party took the police back under its control, and Khrushchev rose to lead the country. In 2000 Russia's Supreme Court refused to clear Beria's name.",
  sources: ["time-khrushchev-1970", "wilson-beria-letter", "msu-beria-plenum", "time-beria-trial", "time-beria-death", "historytoday-beria", "voa-beria-2000"], check: "checked",
  uncertain: "Those who took part told the arrest differently, each to his own credit. Beria's son believed that his father was killed on 26 June and that a double stood trial. The charge that he was a British spy is not supported by any source found for this page.",
  related: ["stalin-death", "beria-nkvd", "katyn", "soviet-atomic-test"]
},
{
 "id": "auschwitz-trial",
 "date": "1947-11-24",
 "end": "1947-12-22",
 "title": "The Auschwitz trial in Kraków",
 "era": "trials",
 "place": "Poland",
 "topics": [
  "Holocaust",
  "War crimes trials"
 ],
 "who": "Poland's Supreme National Tribunal, and forty members of the Auschwitz SS staff.",
 "summary": "Forty members of the camp staff were tried in Kraków, among them the former commandant Arthur Liebehenschel and Maria Mandl, head of the women's camp.",
 "why": "The Allies had agreed to send war criminals back to the countries where they had committed their crimes.",
 "result": "Twenty-three were sentenced to death. Two of those sentences were commuted, and the others were hanged on 24 January 1948. One man, the doctor Hans Münch, was acquitted.",
 "more": [
  "Rudolf Höss had been tried separately in Warsaw and hanged at Auschwitz on 16 April 1947.",
  "Jan Sehn, an investigating judge in Kraków, had gathered the evidence at the camp from 1945.",
  "A second large trial opened in Frankfurt in December 1963, through the work of the prosecutor Fritz Bauer. Most of the camp's staff were never tried."
 ],
 "sources": [
  "camp-wiki-krakow",
  "camp-wiki-frankfurt",
  "wiki-mandl"
 ],
 "check": "partly",
 "uncertain": "The sentences rest on Wikipedia, which cites the trial records and the camp museum.",
 "related": [
  "auschwitz-liberated",
  "nuremberg-opens",
  "majdanek-liberated"
 ]
}
]);
