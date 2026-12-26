/* ROAD TO WAR, 1870 to July 1914. How to add an event: see README.md. */
WWH.events([
{
  id: "franco-prussian-war", date: "1870-07-19", end: "1871-05-10",
  title: "Franco-Prussian War and German unification",
  era: "road", place: "Western Europe", topics: ["Diplomacy", "Battle"],
  summary: "Prussia and its German allies defeated France. In January 1871, with the war still on, a unified German Empire was proclaimed at Versailles.",
  why: "Prussia's chancellor, Otto von Bismarck, wanted to bind the southern German states to Prussia. France feared a stronger Germany on its border.",
  result: "France lost Alsace and much of Lorraine and wanted them back. A powerful new state now sat in the middle of Europe and upset the old balance of power.",
  sources: ["nz-origins", "iwm-alliances"], check: "partly",
  uncertain: "The day-level dates come from general knowledge. The linked pages confirm the years 1870 to 1871.",
  related: ["dual-alliance", "franco-russian-alliance", "versailles"]
},
{
  id: "dual-alliance", date: "1879-10-07",
  title: "Germany and Austria-Hungary sign the Dual Alliance",
  era: "road", place: "Central Europe", topics: ["Diplomacy"],
  summary: "The two empires signed a secret treaty in Vienna. If Russia attacked either one, the other had to help with its full strength. If another power attacked, the partner would at least stay neutral.",
  why: "Both feared Russia, and Austria-Hungary was competing with it for influence in the Balkans.",
  result: "It became the core of the Central Powers. Italy joined a separate Triple Alliance in 1882, but stayed neutral when war came in 1914.",
  sources: ["dual-alliance"], check: "checked", related: ["franco-russian-alliance", "blank-cheque"]
},
{
  id: "franco-russian-alliance", date: "1894",
  title: "France and Russia form an alliance",
  era: "road", place: "Europe", topics: ["Diplomacy"],
  summary: "Republican France and tsarist Russia, an unlikely pair, agreed to support each other against Germany.",
  why: "Both feared Germany. France had been diplomatically isolated since its defeat in 1871.",
  result: "Germany now faced possible war on two fronts. Its answer was the Schlieffen Plan: beat France quickly through Belgium, then turn on Russia.",
  sources: ["iwm-alliances", "nz-origins"], check: "checked",
  uncertain: "Sources date this differently. NZHistory gives 1891, when the two countries first reached an understanding. The Imperial War Museums gives 1894.",
  related: ["triple-entente", "declarations-of-war"]
},
{
  id: "naval-race", date: "1898", end: "1912",
  title: "The Anglo-German naval race",
  era: "road", place: "North Sea", topics: ["Diplomacy", "Naval", "Technology"],
  summary: "Germany began building a battle fleet in 1898. Britain replied with HMS Dreadnought in 1906, a ship so advanced that it made older battleships obsolete and restarted the race.",
  why: "Kaiser Wilhelm II wanted a navy to match Germany's ambitions. Britain, an island with an empire, saw any rival fleet as a threat to its survival.",
  result: "Britain kept its lead, with 29 dreadnoughts to Germany's 17 by 1914, but came to see Germany as its chief danger.",
  sources: ["iwm-naval"], check: "checked",
  uncertain: "The race had no formal end. Germany began moving money to its army from about 1910, and 1912 is used here as an approximate close.",
  related: ["triple-entente", "jutland"]
},
{
  id: "triple-entente", date: "1904", end: "1907",
  title: "Britain settles with France and Russia",
  era: "road", place: "Europe", topics: ["Diplomacy"],
  summary: "Britain settled its colonial quarrels with France in 1904 and with Russia in 1907. The three-way understanding became known as the Triple Entente.",
  why: "Britain was worried by German naval growth and wanted fewer rivals elsewhere.",
  result: "The Entente was looser than an alliance, but German leaders felt encircled by it.",
  sources: ["iwm-alliances"], check: "checked", related: ["naval-race", "first-moroccan-crisis"]
},
{
  id: "bloody-sunday", date: "1905-01-22", end: "1905-10",
  title: "Bloody Sunday and Russia's 1905 revolution",
  era: "road", place: "Russia", topics: ["Revolution and politics"],
  summary: "Troops in St. Petersburg fired on a peaceful march of workers led by the priest Georgy Gapon, who were bringing a petition to Tsar Nicholas II. The official count was about 96 dead. Other estimates are much higher.",
  why: "Workers wanted an eight-hour day, fair wages and a vote. Russia was also losing a war with Japan.",
  result: "About 414,000 workers went on strike that month. In October the tsar promised civil rights and a parliament, the Duma, but kept the power to block and dissolve it.",
  sources: ["wiki-bloody-sunday", "wiki-nicholas"], check: "partly",
  uncertain: "The number of marchers and the number of dead are both disputed. Police spoke of 3,000 marchers and the organizers of 50,000. So far these figures were compared with Wikipedia only. The old Russian date is 9 January.",
  related: ["february-revolution", "franco-russian-alliance"]
},
{
  id: "first-moroccan-crisis", date: "1905-03", end: "1906-04",
  title: "First Moroccan Crisis",
  era: "road", place: "North Africa", topics: ["Diplomacy", "Empire"],
  summary: "Kaiser Wilhelm II landed at Tangier and spoke up for Moroccan independence, challenging France's plans there. The Algeciras Conference followed in 1906.",
  why: "Germany hoped to test, and split, the new friendship between Britain and France.",
  result: "It had the opposite effect. Britain and Russia backed France, and Germany had to give way.",
  sources: ["we-morocco"], check: "checked", related: ["triple-entente", "agadir-crisis"]
},
{
  id: "bosnian-crisis", date: "1908-10",
  title: "Austria-Hungary annexes Bosnia",
  era: "road", place: "Balkans", topics: ["Diplomacy", "Empire"],
  summary: "Austria-Hungary formally annexed Bosnia, which it had occupied since 1878. Serbia mobilized with Russian support, then backed down when Germany threatened war.",
  why: "Vienna wanted to block Serbia's hopes of uniting the South Slavs, many of whom lived in Bosnia.",
  result: "Serbia and Russia were humiliated, and Russia was less willing to back down next time. Serbian nationalist groups grew more determined.",
  sources: ["nz-origins"], check: "partly",
  uncertain: "The linked page confirms the year and the outcome. The month and the 1878 occupation date still need a source.",
  related: ["balkan-wars", "sarajevo"]
},
{
  id: "agadir-crisis", date: "1911-07-01", end: "1911-11-04",
  title: "Agadir Crisis (Second Moroccan Crisis)",
  era: "road", place: "North Africa", topics: ["Diplomacy", "Empire", "Naval"],
  summary: "Germany sent the gunboat Panther to Morocco after French troops marched on Fez. Months of tension ended in a treaty.",
  why: "Germany wanted compensation for France's growing control of Morocco.",
  result: "France won the right to make Morocco a protectorate, and Germany received part of the French Congo. Britain's backing for France tightened the Entente.",
  sources: ["we-morocco"], check: "checked", related: ["first-moroccan-crisis"]
},
{
  id: "balkan-wars", date: "1912-10-08", end: "1913-08-10",
  title: "The Balkan Wars",
  era: "road", place: "Balkans", topics: ["Battle", "Empire"],
  summary: "Serbia, Bulgaria, Greece and Montenegro drove the Ottoman Empire out of most of its European land. The winners then fought each other over the spoils.",
  why: "Ottoman power was fading, and each Balkan state wanted territory where its own people lived.",
  result: "Serbia came out much larger and more confident, which alarmed Austria-Hungary. Bulgaria came out resentful and later joined the Central Powers.",
  sources: ["online-balkan"], check: "open",
  uncertain: "The linked article could not be opened while this entry was written, so the dates and summary still need checking against it.",
  related: ["bosnian-crisis", "sarajevo"]
}
]);
