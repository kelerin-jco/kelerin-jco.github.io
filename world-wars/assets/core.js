/* Loads first. Data files call WWH.sources, WWH.events, WWH.stories, WWH.people, WWH.maps and WWH.log. */
const WWH = {
  src: {}, ev: [], st: [], pe: [], lg: [], mp: [], shapes: {},
  sources(o) { Object.assign(this.src, o); },
  events(a) { this.ev.push(...a); },
  eventPhotos(m) { for (const e of this.ev) if (m[e.id] && !e.gallery) e.gallery = [m[e.id]]; },
  stories(a) { this.st.push(...a); },
  people(a) { this.pe.push(...a); },
  log(a) { this.lg.push(...a); },
  maps(a) { this.mp.push(...a); },
  /* Mercator projection for one map, 1000 units wide. The result has the size as w and h. */
  project(m) {
    const [w, s, e, n] = m.box, y = d => Math.log(Math.tan(Math.PI / 4 + d * Math.PI / 360)) * 180 / Math.PI, k = 1000 / (e - w);
    return Object.assign((lon, lat) => [(lon - w) * k, (y(n) - y(lat)) * k], { w: 1000, h: (y(n) - y(s)) * k });
  },
  eras: [
    { id: "road", name: "The road to war", years: "1870 to 1914", text: "Rival alliances, a naval race and trouble in the Balkans." },
    { id: "ww1", name: "The First World War", years: "1914 to 1918", text: "From Sarajevo to the Armistice, and the empires it destroyed." },
    { id: "peace", name: "The broken peace", years: "1919 to 1939", text: "Versailles, the Depression, dictators and appeasement." },
    { id: "ww2", name: "The Second World War", years: "1939 to 1945", text: "Poland to Hiroshima, and the Holocaust." },
    { id: "trials", name: "The reckoning", years: "1945 to 1949", text: "Nuremberg, Tokyo and a new kind of law." }
  ],
  /* Kinds of people, for the filter on the biographies page. Each person in data/people.js has one or more in "roles". */
  roles: {
    leader: "Heads of state and government",
    politics: "Ministers, officials and politicians",
    military: "Military commanders and soldiers",
    ss: "SS, police and secret police",
    law: "Judges, lawyers and investigators",
    accused: "Indicted at the main Nuremberg trial",
    royal: "Royal families and their households",
    resistance: "Resistance, rescuers and witnesses",
    writers: "Writers, journalists and historians",
    other: "Science, arts, business and faith"
  },
  topics: ["Turning point", "Flashpoint", "Battle", "Diplomacy", "Treaty", "Naval", "Air war", "Civilian bombing", "Empire", "Revolution and politics", "Economy", "Technology", "Intelligence", "Resistance", "Home front and society", "Holocaust", "Genocide and war crimes", "War crimes trials"],
  /* Period flags for the biographies. Each file is in assets/flags/. The drawings are simplified.
     "country" is the name in the country filter, when it differs from "name". */
  flags: {
    "prussia": { name: "Kingdom of Prussia, black and white colours", file: "prussia", country: "Germany" },
    "german-empire": { name: "German Empire", file: "german-empire", country: "Germany" },
    "weimar": { name: "Germany, Weimar Republic", file: "black-red-gold", country: "Germany" },
    "nazi": { name: "Nazi Germany", file: "nazi-germany", country: "Germany" },
    "ss": { name: "SS flag", file: "ss", country: "Germany" },
    "wehrmacht": { name: "Wehrmacht, war flag", file: "wehrmacht", country: "Germany" },
    "west-germany": { name: "West Germany", file: "black-red-gold", country: "Germany" },
    "habsburg": { name: "Austria-Hungary, imperial colours", file: "habsburg", country: "Austria-Hungary" },
    "serb": { name: "Serb tricolour", file: "serb", country: "Bosnian Serbs" },
    "russia": { name: "Russian Empire", file: "russia", country: "Russia and the Soviet Union" },
    "soviet-russia": { name: "Soviet Russia, from 1918", file: "soviet-russia", country: "Russia and the Soviet Union" },
    "ussr": { name: "Soviet Union", file: "ussr", country: "Russia and the Soviet Union" },
    "uk": { name: "United Kingdom", file: "uk" },
    "us": { name: "United States, 48 stars", file: "us-48", country: "United States" },
    "france": { name: "France", file: "france" },
    "free-france": { name: "Free France", file: "free-france", country: "France" },
    "italy": { name: "Kingdom of Italy", file: "italy-kingdom", country: "Italy" },
    "rsi": { name: "Italian Social Republic, plain version", file: "italy-plain", country: "Italy" },
    "italian-republic": { name: "Italian Republic", file: "italy-plain", country: "Italy" },
    "japan": { name: "Japan", file: "japan" },
    "japan-army": { name: "Imperial Japanese Army, war flag", file: "japan-army", country: "Japan" },
    "poland": { name: "Poland", file: "poland" },
    "hungary": { name: "Kingdom of Hungary, plain version", file: "hungary", country: "Hungary" },
    "norway": { name: "Norway", file: "norway" },
    "denmark": { name: "Denmark", file: "denmark" },
    "finland": { name: "Finland", file: "finland" },
    "netherlands": { name: "Netherlands", file: "netherlands" },
    "sweden": { name: "Sweden", file: "sweden" },
    "spain-republic": { name: "Spanish Republic", file: "spain-republic", country: "Spain" },
    "spain-nationalist": { name: "Nationalist Spain, plain version", file: "spain-nationalist", country: "Spain" },
    "switzerland": { name: "Switzerland", file: "switzerland" },
    "russian-federation": { name: "Russian Federation", file: "russia", country: "Russia and the Soviet Union" },
    "australia": { name: "Australia", file: "australia" },
    "ottoman": { name: "Ottoman Empire", file: "turkey", country: "Ottoman Empire and Turkey" },
    "turkey": { name: "Turkey", file: "turkey", country: "Ottoman Empire and Turkey" },
    "irish-republic": { name: "Irish Republic, tricolour", file: "ireland", country: "Ireland" },
    "arab-revolt": { name: "Arab Revolt, 1916", file: "arab-revolt", country: "Arab lands" }
  },
  checks: { checked: "Checked against sources", partly: "Partly checked", open: "Not yet checked" }
};
