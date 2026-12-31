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
}
]);
