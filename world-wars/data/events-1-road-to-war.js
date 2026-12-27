/* ROAD TO WAR, 1870 to July 1914. How to add an event: see README.md. */
WWH.events([
{
  id: "triple-alliance", date: "1882-05-20",
  title: "Italy joins Germany and Austria-Hungary in the Triple Alliance",
  era: "road", place: "Vienna", topics: ["Diplomacy", "Treaty"],
  summary: "Italy signed a defensive treaty with Germany and Austria-Hungary. Each promised help if another great power attacked.",
  why: "Italy wanted allies against France. Bismarck wanted France kept alone, and Austria-Hungary wanted Italy quiet on its southern border.",
  result: "The treaty was renewed several times, the last time in 1912. In August 1914 Italy called Austria-Hungary the aggressor and stayed out. It left the alliance in May 1915 and joined the other side.",
  sources: ["iwm-alliances", "wiki-triple-alliance"], check: "checked", related: ["dual-alliance", "franco-russian-alliance", "italy-enters-ww1"]
},
{
  id: "fashoda", date: "1898-07-10", end: "1898-11-03",
  title: "The Fashoda Incident",
  era: "road", place: "Fashoda, on the White Nile, now in South Sudan", topics: ["Flashpoint", "Diplomacy", "Empire"],
  summary: "A small French expedition under Jean-Baptiste Marchand raised its flag at Fashoda on the upper Nile. In September Herbert Kitchener arrived with about 1,500 British, Egyptian and Sudanese soldiers and told him to leave. For six weeks Britain and France were close to war.",
  why: "Britain wanted the whole Nile valley, to protect Egypt. France wanted a belt of territory across Africa from west to east. The two plans crossed at Fashoda.",
  result: "France was outnumbered on the Nile and at sea, and had Germany to think about. On 3 November it ordered Marchand to withdraw. The humiliation taught Paris that it could not quarrel with Britain and Germany at once, and helped lead to the agreement of 1904.",
  sources: ["wiki-fashoda"], check: "partly", related: ["triple-entente", "first-moroccan-crisis"]
},
{
  id: "young-turks", date: "1908-07-03", end: "1908-07-24",
  title: "The Young Turk Revolution",
  era: "road", place: "Ottoman Macedonia and Constantinople", topics: ["Flashpoint", "Revolution and politics"],
  summary: "Army officers in Macedonia rebelled against the sultan. Within three weeks he gave way and restored the constitution he had suspended thirty years before. Enver Pasha, then a young officer, was one of the leaders.",
  why: "The officers feared that the great powers would divide the empire. They thought that only a parliament and a stronger state could save it.",
  result: "Neighbours acted before the empire could recover. That October Austria-Hungary annexed Bosnia and Bulgaria declared itself independent. Enver's group later took power and led the empire into the war in 1914.",
  sources: ["wiki-young-turks"], check: "partly", related: ["bosnian-crisis", "balkan-wars", "ottoman-entry"]
},
{
  id: "italo-turkish-war", date: "1911-09-29", end: "1912-10-18",
  title: "Italy takes Libya: the Italo-Turkish War",
  era: "road", place: "Libya and the Aegean Sea", topics: ["Flashpoint", "Battle", "Empire", "Air war"],
  summary: "Italy attacked the Ottoman provinces that are now Libya, and also occupied Rhodes and other Aegean islands. On 1 November 1911 an Italian pilot, Giulio Gavotti, dropped the first bombs from an aeroplane in war.",
  why: "Italy had come late to the race for colonies. With Europe busy over Morocco in 1911, its government saw a chance.",
  result: "The Ottomans gave up Libya, although resistance there lasted for years. The Balkan states saw how weak the empire was. They attacked it in October 1912, before this war had even ended.",
  sources: ["wiki-italo-turkish"], check: "partly", uncertain: "Figures for the dead vary widely, above all for Libyan civilians, so none is given here.",
  related: ["agadir-crisis", "balkan-wars"]
},
{
  id: "liman-crisis", date: "1913-12", end: "1914-01-15",
  title: "The Liman von Sanders crisis",
  era: "road", place: "Constantinople and St. Petersburg", topics: ["Flashpoint", "Diplomacy"],
  summary: "A German general, Otto Liman von Sanders, was given command of the Ottoman army corps that guarded Constantinople. Russia protested. On 13 January 1914 its ministers met in secret and weighed the risk of war.",
  why: "Much of Russia's trade passed through the Straits at Constantinople. Foreign minister Sergei Sazonov would not accept a German officer in charge there.",
  result: "On 15 January the general was promoted to a rank too high for a corps command, and became inspector general instead. Both sides saved face. It was the last great-power crisis before Sarajevo, and it left Russia and Germany deeply suspicious of each other.",
  sources: ["mf-liman", "online-sazonov", "wiki-liman"], check: "checked", related: ["balkan-wars", "ottoman-entry", "russian-mobilization"]
},
{
  id: "franco-prussian-war", date: "1870-07-19", end: "1871-05-10",
  title: "Franco-Prussian War and German unification",
  era: "road", place: "France and the German states", topics: ["Diplomacy", "Battle"],
  summary: "Prussia and its German allies defeated France. In January 1871, with the war still on, a unified German Empire was proclaimed at Versailles.",
  why: "Prussia's chancellor, Otto von Bismarck, wanted to bind the southern German states to Prussia. France feared a stronger Germany on its border.",
  result: "France lost Alsace and much of Lorraine and wanted them back. A powerful new state now sat in the middle of Europe and upset the old balance of power.",
  sources: ["cdm-1870", "constitution-1871", "versailles-1871", "ht-prussia-1701", "dhm-preussenschlag", "dhm-laender", "frus-prussia-1947", "wiki-franco-prussian", "wiki-prussia", "wiki-brandenburg-prussia", "wiki-unification", "wiki-austro-prussian", "wiki-north-german", "wiki-proclamation-1871", "wiki-abolition-prussia", "nz-origins", "iwm-alliances"], check: "checked",
  gallery: [{ src: "proclamation-versailles-1871.jpg", label: "Painting", alt: "Wilhelm I stands on a dais in front of tall arched windows while a crowd of officers raise swords and helmets. Bismarck stands below in a white uniform", caption: "Wilhelm I of Prussia is proclaimed German Emperor in the Hall of Mirrors at Versailles, 18 January 1871. Bismarck is in white. This third version of the painting dates from 1885 and shows the men at the age they had reached by then.", credit: "Anton von Werner, 1885, Bismarck Museum, Friedrichsruh", url: "https://commons.wikimedia.org/wiki/File:A_v_Werner_-_Kaiserproklamation_am_18_Januar_1871_(3._Fassung_1885).jpg" }],
  more: [
    { h: "Prussia and Germany: the short answer" },
    "Prussia was a kingdom, and Germany was not yet a country. Before 1871 \"Germany\" meant a region of separate states that shared a language. Prussia was the strongest of those in the north. Between 1864 and 1871 it fought three wars, against Denmark, Austria and France, and came out of them as the leader of a single German state.",
    "So Prussia did not turn into Germany, and it did not disappear in 1871. It became the largest state inside the new German Empire, and its king became the German Emperor.",
    { h: "What was Prussia?" },
    "The name comes from the Prussians, a Baltic people on the south-eastern shore of the Baltic Sea. The Teutonic Knights conquered them in the 13th century, and German settlers followed. In 1618 this land passed to the Hohenzollern family, who already ruled Brandenburg, the country around Berlin.",
    "In 1701 the Hohenzollern ruler crowned himself king in Königsberg. He took the crown there because Prussia, unlike Brandenburg, lay outside the Holy Roman Empire. Over time the name Prussia spread to all the family's lands. Under Frederick the Great, who took Silesia from Austria, it became one of the great powers of Europe.",
    { h: "Where was it?" },
    "The capital was Berlin. After 1866 Prussia ran across northern Germany from the Rhineland, on the borders of France and Belgium, to Königsberg and the Russian frontier. Much of the eastern part now lies in Poland. Königsberg is now Kaliningrad, in Russia.",
    "Four states south of the River Main stayed outside the Prussian-led confederation until 1870: Bavaria, Württemberg, Baden and the southern part of Hesse. Bringing them in was the last step to a united Germany.",
    { map: "prussia-germany" },
    { h: "When and where Prussia united Germany" },
    { table: [
      ["Date", "Where", "What happened"],
      ["27 August 1618", "Brandenburg and Prussia", "The rulers of Brandenburg inherited the Duchy of Prussia, then under the Polish crown."],
      ["18 January 1701", "Königsberg", "The Kingdom of Prussia began with a coronation."],
      ["1815", "Vienna", "After Napoleon's defeat Prussia gained the Rhineland and Westphalia. It joined 38 other states in the German Confederation, a loose league led by Austria."],
      ["1834", "Northern and central Germany", "The Zollverein, a customs union, tied German trade to Prussia and left Austria out."],
      ["Spring 1849", "Frankfurt and Berlin", "An elected German parliament offered Frederick William IV the crown of a united Germany. He refused a crown that came from the people."],
      ["23 September 1862", "Berlin", "Wilhelm I made Bismarck head of the Prussian government."],
      ["1864", "Schleswig and Holstein", "Prussia and Austria together defeated Denmark and took the two duchies."],
      ["3 July 1866", "Königgrätz, Bohemia", "Prussia beat Austria in the decisive battle of a war that lasted about six weeks. Austria was shut out of German affairs. Prussia annexed Hanover, Hesse-Kassel, Nassau, Frankfurt, and Schleswig and Holstein."],
      ["1 July 1867", "Berlin", "The constitution of the North German Confederation took effect. It joined 22 states north of the Main under the Prussian king, with Bismarck as chancellor. The southern states had secret defence treaties with Prussia."],
      ["13 July 1870", "Bad Ems", "Wilhelm I turned down a French demand that no Hohenzollern would ever take the Spanish throne. Bismarck published a shortened account that made the refusal sound like an insult."],
      ["19 July 1870", "Paris and Berlin", "France declared war on Prussia. The southern states took Prussia's side."],
      ["1 to 2 September 1870", "Sedan, France", "The Germans won, and Napoleon III was taken prisoner with about 104,000 men."],
      ["19 September 1870 to 28 January 1871", "Paris", "The Germans besieged the city until it gave in."],
      ["1 January 1871", "Germany", "Under treaties signed in November 1870, the southern states joined, and the Confederation became the German Empire."],
      ["18 January 1871", "Versailles", "Wilhelm I was proclaimed German Emperor in the palace of the French kings, 170 years to the day after the first Prussian coronation."],
      ["10 May 1871", "Frankfurt", "The peace treaty gave Germany Alsace and part of Lorraine. France also had to pay five billion francs."]
    ] },
    { h: "What Prussia was inside the new Germany" },
    "The empire was a federation. Bavaria, Saxony, Württemberg and the others kept their own rulers and governments, but Prussia outweighed them all. It held about two-thirds of the land and three-fifths of the people.",
    { list: [
      "The crown: the constitution gave the presidency of the federation to the King of Prussia, with the title German Emperor.",
      "The government: the emperor appointed the chancellor. Bismarck held that post and also led the Prussian government for most of his time in office.",
      "The votes: Prussia had 17 of the 58 votes in the Federal Council. No other state had more than six.",
      "The army: all land forces formed one army under the emperor, in uniforms modelled on the Prussian ones."
    ] },
    "This matters for 1914. The army and the crown that took Germany into the First World War were built around Prussia's.",
    { h: "What became of Prussia" },
    "The monarchy fell on 9 November 1918, and Prussia became a republic within Germany. On 20 July 1932 Hindenburg removed its elected government by emergency decree and put Papen in charge. When Hitler took power in 1933, Göring gained control of its police. A law of 30 January 1934 ended the self-government of all the German states.",
    "The Allies abolished Prussia by law on 25 February 1947. They called it a bearer of militarism and reaction in Germany. Its old lands are now divided between Germany, Poland and Russia."
  ],
  uncertain: "Historians still argue over how far Bismarck planned the war with France and how far he used a crisis as it came. Accounts also give different birthdays for the empire: its first constitution took effect on 1 January 1871, the emperor was proclaimed on 18 January, and the final constitution is dated 16 April and took effect on 4 May. The dates before 1870 were mostly compared with Wikipedia only.",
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
  id: "anglo-japanese-alliance", date: "1902-01-30",
  title: "Britain and Japan sign an alliance",
  era: "road", place: "London", topics: ["Diplomacy", "Treaty", "Empire"],
  summary: "Britain and Japan agreed in London to protect each other's interests in China and Korea. If either went to war with one power, the other would stay neutral. If a second power joined in, it would fight.",
  why: "Both wanted to check Russia, which had kept its troops in Manchuria after the Boxer Rebellion.",
  result: "Japan could fight Russia in 1904 without fear that France, Russia's ally, would join in. The alliance was also the basis on which Japan entered the First World War against Germany in 1914.",
  sources: ["wiki-anglo-japanese", "online-russo-japanese"], check: "checked",
  related: ["port-arthur-1904", "franco-russian-alliance", "triple-entente"]
},
{
  id: "port-arthur-1904", date: "1904-02-08", end: "1905-01-02",
  title: "Japan attacks Port Arthur: the Russo-Japanese War begins",
  era: "road", place: "Manchuria", topics: ["Battle", "Naval", "Empire"],
  summary: "On the night of 8 to 9 February 1904 Japanese destroyers torpedoed three Russian warships at Port Arthur, before Japan had declared war. A siege followed that summer. The fortress surrendered on 2 January 1905.",
  why: "Russia and Japan both wanted control of Manchuria and Korea. Talks had dragged on since August 1903, and Japan broke them off on 6 February.",
  result: "The siege cost Japan about 58,000 killed, wounded and missing, and Russia about 31,000 besides the men captured. Russia's Pacific squadron was destroyed.",
  sources: ["online-russo-japanese", "wiki-port-arthur-attack", "wiki-port-arthur-siege"], check: "checked",
  uncertain: "Estimates of the casualties vary. Japan's formal declaration of war is dated 10 February, though some accounts give the 8th.",
  related: ["anglo-japanese-alliance", "mukden-1905", "tsushima", "pearl-harbor"]
},
{
  id: "triple-entente", date: "1904", end: "1907",
  title: "Britain settles with France and Russia",
  era: "road", place: "Europe", topics: ["Diplomacy"],
  summary: "Britain settled its colonial quarrels with France in 1904 and with Russia in 1907. The three-way understanding became known as the Triple Entente.",
  why: "Britain was worried by German naval growth and wanted fewer rivals elsewhere.",
  result: "The Entente was looser than an alliance, but German leaders felt encircled by it.",
  sources: ["iwm-alliances"], check: "checked", related: ["anglo-japanese-alliance", "portsmouth-treaty", "naval-race", "first-moroccan-crisis"]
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
  related: ["port-arthur-1904", "portsmouth-treaty", "february-revolution", "franco-russian-alliance"]
},
{
  id: "mukden-1905", date: "1905-02-20", end: "1905-03-10",
  title: "Battle of Mukden, 1905",
  era: "road", place: "Manchuria", topics: ["Battle"],
  summary: "About half a million men fought for almost three weeks around Mukden, now Shenyang. The Japanese under Ōyama Iwao turned the Russian flank, and Aleksey Kuropatkin retreated north.",
  why: "Port Arthur had fallen, and Japan brought up the army freed by the siege to try to destroy the Russians before more troops arrived by rail.",
  result: "Russia lost about 89,000 men and Japan about 70,000. Japan won the ground but not a final victory, and was running out of men and money. It was the last great land battle of the war.",
  sources: ["wiki-mukden-1905", "steinberg-rjw", "encyclopedia-rjw"], check: "partly",
  uncertain: "Sources start the battle on 19, 20 or 21 February. The casualty figures come from Wikipedia. The Encyclopedia of Modern Europe gives about 70,000 for Russia and 76,000 for Japan.",
  related: ["port-arthur-1904", "tsushima", "mukden"]
},
{
  id: "first-moroccan-crisis", date: "1905-03", end: "1906-04",
  title: "First Moroccan Crisis",
  era: "road", place: "North Africa", topics: ["Flashpoint", "Diplomacy", "Empire"],
  summary: "Kaiser Wilhelm II landed at Tangier and spoke up for Moroccan independence, challenging France's plans there. The Algeciras Conference followed in 1906.",
  why: "Germany hoped to test, and split, the new friendship between Britain and France.",
  result: "It had the opposite effect. Britain and Russia backed France, and Germany had to give way.",
  sources: ["we-morocco"], check: "checked", related: ["triple-entente", "agadir-crisis"]
},
{
  id: "tsushima", date: "1905-05-27", end: "1905-05-28",
  title: "Battle of Tsushima",
  era: "road", place: "Tsushima Strait", topics: ["Battle", "Naval", "Turning point"],
  summary: "Russia's Baltic Fleet sailed about 18,000 nautical miles to fight Japan. Admiral Tōgō met it in the strait between Korea and Japan and destroyed it in two days.",
  why: "The fleet had been sent to relieve Port Arthur. After the fortress fell it tried to reach Vladivostok instead.",
  result: "Russia lost all 11 of its battleships there, sunk or captured, with about 5,000 dead and 6,000 prisoners. Japan lost three torpedo boats and 117 men. Russia agreed to talk peace.",
  sources: ["wiki-tsushima", "online-russo-japanese"], check: "checked",
  uncertain: "Counts of the Russian battleships differ, because some sources leave out the small coastal ones. One page gives 116 Japanese dead.",
  related: ["port-arthur-1904", "portsmouth-treaty", "naval-race"]
},
{
  id: "portsmouth-treaty", date: "1905-09-05",
  title: "Treaty of Portsmouth ends the Russo-Japanese War",
  era: "road", place: "United States", topics: ["Treaty", "Diplomacy", "Empire"],
  summary: "With President Theodore Roosevelt as go-between, Russia and Japan made peace at Portsmouth, New Hampshire. Japan won a free hand in Korea, the lease of Port Arthur, the railway in southern Manchuria and the southern half of Sakhalin.",
  why: "Japan had won the battles but was short of money. Russia had lost its fleet and faced revolution at home.",
  result: "Russia paid no indemnity, and crowds rioted in Tokyo in anger. Japan made Korea a protectorate that November and annexed it in 1910. Theodore Roosevelt won the Nobel Peace Prize.",
  sources: ["state-portsmouth", "text-portsmouth", "wiki-hibiya", "wiki-korea-1905"], check: "checked",
  related: ["tsushima", "bloody-sunday", "triple-entente", "mukden"]
},
{
  id: "bosnian-crisis", date: "1908-10",
  title: "Austria-Hungary annexes Bosnia",
  era: "road", place: "Balkans", topics: ["Flashpoint", "Diplomacy", "Empire"],
  summary: "Austria-Hungary formally annexed Bosnia, which it had occupied since 1878. Serbia mobilized with Russian support, then backed down when Germany threatened war.",
  why: "Vienna wanted to block Serbia's hopes of uniting the South Slavs, many of whom lived in Bosnia.",
  result: "Serbia and Russia were humiliated, and Russia was less willing to back down next time. Serbian nationalist groups grew more determined.",
  sources: ["nz-origins"], check: "partly",
  uncertain: "The linked page confirms the year and the outcome. The month and the 1878 occupation date still need a source.",
  related: ["portsmouth-treaty", "balkan-wars", "sarajevo"]
},
{
  id: "agadir-crisis", date: "1911-07-01", end: "1911-11-04",
  title: "Agadir Crisis (Second Moroccan Crisis)",
  era: "road", place: "North Africa", topics: ["Flashpoint", "Diplomacy", "Empire", "Naval"],
  summary: "Germany sent the gunboat Panther to Morocco after French troops marched on Fez. Months of tension ended in a treaty.",
  why: "Germany wanted compensation for France's growing control of Morocco.",
  result: "France won the right to make Morocco a protectorate, and Germany received part of the French Congo. Britain's backing for France tightened the Entente.",
  sources: ["we-morocco"], check: "checked", related: ["first-moroccan-crisis"]
},
{
  id: "balkan-wars", date: "1912-10-08", end: "1913-08-10",
  title: "The Balkan Wars",
  era: "road", place: "Balkans", topics: ["Flashpoint", "Battle", "Empire"],
  summary: "Serbia, Bulgaria, Greece and Montenegro drove the Ottoman Empire out of most of its European land. The winners then fought each other over the spoils.",
  why: "Ottoman power was fading, and each Balkan state wanted territory where its own people lived.",
  result: "Serbia came out much larger and more confident, which alarmed Austria-Hungary. Bulgaria came out resentful and later joined the Central Powers.",
  sources: ["online-balkan"], check: "open",
  uncertain: "The linked article could not be opened while this entry was written, so the dates and summary still need checking against it.",
  related: ["bosnian-crisis", "sarajevo"]
}
]);
