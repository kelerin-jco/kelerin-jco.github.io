/* THE RECKONING, August 1945 to 1949. How to add an event: see README.md. */
WWH.events([
{
  id: "london-charter", date: "1945-08-08",
  title: "The London Charter creates the tribunal",
  era: "trials", place: "London", topics: ["War crimes trials", "Treaty", "Turning point"],
  summary: "The United States, Britain, France and the Soviet Union agreed to set up an International Military Tribunal. Its charter defined three kinds of crime: crimes against peace, war crimes and crimes against humanity.",
  why: "Some Allied leaders had favoured shooting the top Nazis. Others, led by American justice Robert Jackson, argued for a fair trial and a public record.",
  result: "Under Article 8, following orders was no longer a full defence, though it could reduce a sentence.",
  sources: ["imt-charter", "ushmm-trials"], check: "checked", related: ["moscow-declaration", "kellogg-briand", "indictment"]
},
{
  id: "indictment", date: "1945-10-18",
  title: "Twenty-four Nazi leaders are indicted",
  era: "trials", place: "Berlin", topics: ["War crimes trials"],
  summary: "The charges named 24 men. Robert Ley killed himself before the trial and the industrialist Gustav Krupp was too ill to be tried, so 22 were judged. Martin Bormann was tried in his absence.",
  why: "Prosecutors chose men who stood for each part of the regime: party, government, military, economy and propaganda.",
  result: "There were four counts: conspiracy, crimes against peace, war crimes and crimes against humanity.",
  sources: ["ushmm-imt", "imt-indictment"], check: "checked", uncertain: "Bormann was later shown to have died in Berlin in May 1945.", related: ["london-charter", "nuremberg-opens"]
},
{
  id: "nuremberg-opens", date: "1945-11-20", end: "1946-09-01",
  title: "The Nuremberg trial",
  era: "trials", place: "Nuremberg", topics: ["War crimes trials", "Holocaust", "Turning point"],
  summary: "Judges from four countries heard the case over 216 trial days in four languages. The prosecution relied mostly on the Nazis' own records: about 100,000 captured documents were screened and some 4,000 were used.",
  why: "Nuremberg had a large, only lightly damaged courthouse with a prison beside it. It was also the city of the Nazi rallies and race laws.",
  result: "Film from the camps and testimony from killers and survivors put the crimes, including the murder of six million Jews, on the public record.",
  sources: ["jackson-report", "ushmm-imt", "nmb-choice", "ushmm-evidence", "imt-judgment"], check: "checked", uncertain: "Sources put the end of the hearings at 31 August or 1 September 1946.", related: ["indictment", "nuremberg-laws", "nuremberg-verdicts", "wannsee"]
},
{
  id: "tokyo-trial", date: "1946-05-03", end: "1948-11",
  title: "The Tokyo war crimes trial",
  era: "trials", place: "Japan", topics: ["War crimes trials"],
  summary: "The International Military Tribunal for the Far East tried 28 Japanese leaders. Seven were sentenced to death, 16 to life in prison and two to shorter terms. Two died during the trial and one was found unfit.",
  why: "The Allies wanted Japan's leaders held to the same standard as Germany's.",
  result: "Former prime minister Hideki Tojo was hanged in December 1948. Emperor Hirohito was never charged, a choice that is still debated.",
  sources: ["army-tokyo", "usc-nanjing"], check: "partly", uncertain: "The sentences match the linked page. The opening day, Tojo's execution date and the decision about Hirohito still need a source.", related: ["japan-surrenders", "nanjing", "nuremberg-verdicts"]
},
{
  id: "nuremberg-verdicts", date: "1946-10-01",
  title: "The Nuremberg verdicts",
  era: "trials", place: "Nuremberg", topics: ["War crimes trials", "Turning point"],
  summary: "The tribunal convicted 19 of the 22 defendants. It sentenced 12 to death, three to life in prison and four to terms of 10 to 20 years. Schacht, von Papen and Fritzsche were acquitted.",
  why: "The judges weighed each man separately. The acquittals, to which the Soviet judge objected, showed that the result was not fixed in advance.",
  result: "The judgment held that starting an aggressive war is a crime, and that individuals, not only states, answer for it.",
  sources: ["imt-sentences", "ushmm-imt", "jackson-report"], check: "checked", related: ["nuremberg-opens", "nuremberg-executions", "subsequent-trials"]
},
{
  id: "nuremberg-executions", date: "1946-10-16",
  title: "The executions at Nuremberg",
  era: "trials", place: "Nuremberg", topics: ["War crimes trials"],
  summary: "Ten men were hanged in the early hours. Hermann Göring had killed himself with poison the night before. The ashes were scattered in the Isar River.",
  why: "The Allied Control Council had rejected appeals for mercy.",
  result: "The seven men with prison terms were later held at Spandau in Berlin. The last, Rudolf Hess, died there in 1987.",
  sources: ["ushmm-imt", "nmb-verdicts", "wiki-spandau"], check: "partly", uncertain: "How Göring got the poison has never been settled. The rejection of the appeals still needs a source. Museums disagree on whether the bodies were cremated at Dachau or in Munich.", related: ["nuremberg-verdicts"]
},
{
  id: "subsequent-trials", date: "1946-12", end: "1949-04",
  title: "Twelve more trials at Nuremberg",
  era: "trials", place: "Nuremberg", topics: ["War crimes trials", "Holocaust"],
  summary: "American military judges tried 177 doctors, judges, generals, industrialists, officials and leaders of the Einsatzgruppen. They convicted 142.",
  why: "The first trial had covered only the top leaders. These trials showed how many professions had taken part.",
  result: "The Doctors' Trial led to the Nuremberg Code on medical experiments. The trials as a whole became a foundation for modern international criminal law.",
  sources: ["ushmm-trials", "ushmm-code", "wwii-nuremberg"], check: "checked", related: ["nuremberg-verdicts", "babyn-yar"]
}
]);
