/* Loads first. Data files call WWH.sources, WWH.events, WWH.stories, WWH.people and WWH.log. */
const WWH = {
  src: {}, ev: [], st: [], pe: [], lg: [],
  sources(o) { Object.assign(this.src, o); },
  events(a) { this.ev.push(...a); },
  stories(a) { this.st.push(...a); },
  people(a) { this.pe.push(...a); },
  log(a) { this.lg.push(...a); },
  eras: [
    { id: "road", name: "The road to war", years: "1870 to 1914", text: "Rival alliances, a naval race and trouble in the Balkans." },
    { id: "ww1", name: "The First World War", years: "1914 to 1918", text: "From Sarajevo to the Armistice, and the empires it destroyed." },
    { id: "peace", name: "The broken peace", years: "1919 to 1939", text: "Versailles, the Depression, dictators and appeasement." },
    { id: "ww2", name: "The Second World War", years: "1939 to 1945", text: "Poland to Hiroshima, and the Holocaust." },
    { id: "trials", name: "The reckoning", years: "1945 to 1949", text: "Nuremberg, Tokyo and a new kind of law." }
  ],
  topics: ["Turning point", "Battle", "Diplomacy", "Treaty", "Naval", "Air war", "Civilian bombing", "Empire", "Revolution and politics", "Economy", "Technology", "Intelligence", "Resistance", "Home front and society", "Holocaust", "Genocide and war crimes", "War crimes trials"],
  /* Period flags for the biographies. Each file is in assets/flags/. The drawings are simplified. */
  flags: {
    "german-empire": { name: "German Empire", file: "german-empire" },
    "weimar": { name: "Germany, Weimar Republic", file: "black-red-gold" },
    "nazi": { name: "Nazi Germany", file: "nazi-germany" },
    "wehrmacht": { name: "Wehrmacht, war flag", file: "wehrmacht" },
    "west-germany": { name: "West Germany", file: "black-red-gold" },
    "habsburg": { name: "Austria-Hungary, imperial colours", file: "habsburg" },
    "serb": { name: "Serb tricolour", file: "serb" },
    "russia": { name: "Russian Empire", file: "russia" },
    "soviet-russia": { name: "Soviet Russia, from 1918", file: "soviet-russia" },
    "ussr": { name: "Soviet Union", file: "ussr" },
    "uk": { name: "United Kingdom", file: "uk" },
    "us": { name: "United States, 48 stars", file: "us-48" },
    "france": { name: "France", file: "france" },
    "free-france": { name: "Free France", file: "free-france" },
    "italy": { name: "Kingdom of Italy", file: "italy-kingdom" },
    "japan": { name: "Japan", file: "japan" },
    "japan-army": { name: "Imperial Japanese Army, war flag", file: "japan-army" },
    "poland": { name: "Poland", file: "poland" },
    "hungary": { name: "Kingdom of Hungary, plain version", file: "hungary" },
    "norway": { name: "Norway", file: "norway" },
    "finland": { name: "Finland", file: "finland" },
    "netherlands": { name: "Netherlands", file: "netherlands" },
    "sweden": { name: "Sweden", file: "sweden" },
    "spain-republic": { name: "Spanish Republic", file: "spain-republic" },
    "spain-nationalist": { name: "Nationalist Spain, plain version", file: "spain-nationalist" },
    "switzerland": { name: "Switzerland", file: "switzerland" },
    "russian-federation": { name: "Russian Federation", file: "russia" },
    "australia": { name: "Australia", file: "australia" }
  },
  checks: { checked: "Checked against sources", partly: "Partly checked", open: "Not yet checked" }
};
