/* BACKSTORIES: longer pieces that connect several events.
   "topic" is the short name on its photo card on the home page. Leave it out to keep the backstory off the home page.
   "five" holds the short answers at the top: who, when, what, why and after (shown as Aftermath). Leave out a part that is not researched yet.
   "body" is a list. Plain text is a paragraph. { h: "..." } is a heading.
   { events: ["id", "id"] } shows links to events. { table: [[...],[...]] } shows a table, first row = headings. { list: ["...", "..."] } shows bullet points.
   { gallery: [{ src, alt, caption, credit, url }] } shows several photos, with the same fields as "photo".
   For a painting or drawing add label: "Picture". If the linked page names the source but not the rights, add rights: "Public domain in ...".
   Small portraits of the people named in a paragraph appear beside it by themselves. "faces" adds names that count in this backstory only: { "Nicholas": "nicholas-ii" }.
   Use it when a paragraph has only a first name or a surname that is not in the person's "names". An empty id ("") keeps a portrait away from those words.
   "photo" is required: a black and white, public domain photo from the time, in assets/photos/ (at most 960 pixels a side).
   { src: "file.jpg", alt: "what it shows", caption: "Who, where and when.", credit: "photographer, archive", url: "page that states the rights" } */
WWH.stories([
{
  id: "why-1914", title: "Why did the First World War start?", era: "road", topic: "What caused the First World War",
  intro: "An assassination lit the fuse. The explosives had been piling up for forty years.",
  five: {
    who: "The leaders of Austria-Hungary, Serbia, Germany, Russia, France and Britain. The assassin was a Bosnian Serb teenager.",
    when: "The build-up ran from 1871. The crisis itself lasted from 28 June to 4 August 1914.",
    what: "An assassination in Sarajevo grew within five weeks into a war between five great powers.",
    why: "Rival alliances, an arms race, rigid war plans and quarrels in the Balkans made a local crisis hard to contain. At each step leaders decided that backing down was the greater risk.",
    after: "Europe was at war. Who was most to blame is still argued over, though most accounts give Berlin and Vienna the largest share." },
  photo: { src: "sarajevo-1914.jpg", alt: "Archduke Franz Ferdinand and Sophie sit in an open car outside the city hall in Sarajevo as officials salute from the steps",
    caption: "Franz Ferdinand and Sophie leave the city hall in Sarajevo on 28 June 1914, shortly before they were shot.",
    credit: "unknown photographer, Imperial War Museums Q 91848", url: "https://commons.wikimedia.org/wiki/File:Archduke_Franz_Ferdinand_in_Sarajevo,_June_1914_Q91848.jpg" },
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
  id: "rothschilds-and-war", title: "The Rothschilds and the wars of the 1800s and 1900s", era: "road",
  intro: "The Rothschild banks lent to governments and handled war payments in the 1800s. Family members served on both sides in 1914, and the Nazis later persecuted them. This page separates the record from the myths.",
  five: {
    who: "The Rothschild family of bankers, with linked houses in Frankfurt, London, Paris, Vienna and Naples.",
    when: "From 1811, when they moved gold for Wellington, to 1945.",
    what: "They moved money for governments, sold war loans and arranged payments after a peace. They served on both sides in 1914, and the Nazis robbed and imprisoned them.",
    why: "Governments needed money moved quickly across borders, and the family's network could do it. The sources used here show no evidence that they started or directed any war.",
    after: "After 1874 the family's capital largely stopped growing, as other banks caught up and governments learned to borrow from their own people. False stories about the family lived on, and the Nazis used them to stir hatred of Jews." },
  photo: { src: "lord-rothschild.jpg", alt: "Head and shoulders portrait of a bearded, balding man in a dark suit with a large flower in his buttonhole",
    caption: "Nathaniel, the first Lord Rothschild, known as Natty. He led the London bank from 1879 until his death in 1915.",
    credit: "Bain News Service, Library of Congress", url: "https://commons.wikimedia.org/wiki/File:Lord_Rothschild_LCCN2014696592.jpg" },
  body: [
    "The Rothschilds were involved in the wars of these two centuries mainly as bankers. They moved money for governments, sold war loans to investors, and arranged the payments that followed a peace. They also served as soldiers, on both sides in 1914, and from 1938 they were victims.",
    "The sources used here show no evidence that they started or directed any war. The claim that they did is an old antisemitic story, and the Nazis made a film of it. This page keeps the two apart: first what the records show, then where the myths came from.",
    { h: "Who they were" },
    "Mayer Amschel Rothschild was a dealer and banker in Frankfurt. His sons set up linked houses in Frankfurt, London, Paris, Vienna and Naples. Family letters and couriers let them move money and news across borders faster than most rivals, and that was their real advantage.",
    "They were very rich. The combined capital of the houses was about £7.8 million in 1844 and £34 million in 1874. After that it largely stopped growing, as other banks caught up and governments learned to borrow directly from their own people.",
    { h: "Their war dealings at a glance" },
    { table: [
      ["War", "What the family did", "Sum"],
      ["Napoleonic Wars, 1811 to 1815", "Bought gold and coin for Wellington's army and moved British subsidies to the allies", "About £9.8 million in subsidies in 1815 alone"],
      ["Crimean War, 1853 to 1856", "The London house took the whole of a British war loan", "£16 million, April 1855"],
      ["Austro-Prussian War, 1866", "James de Rothschild tried to head it off with a rescue plan for Austria's finances, and failed", "None raised"],
      ["Franco-Prussian War, 1870 to 1871", "The Paris house led the raising of France's payment to Germany", "5 billion francs, paid by September 1873"],
      ["Russo-Japanese War, 1904 to 1905", "Stayed out of Japan's wartime loans and joined those after the peace", "£25 million in 1905 and £23 million in 1907, shared with other banks"],
      ["First World War", "Advised the British treasury in London, and promoted war bonds in Vienna", "No figure found"],
      ["Second World War", "Robbed by the Nazis and by Vichy. Several served, and some were imprisoned", "See below"]
    ] },
    { h: "Gold for Wellington, 1811 to 1815" },
    "Britain's army in Spain and Portugal needed coins that local people would accept. Nathan Mayer Rothschild, who ran the London house, worked with the government's commissary-in-chief, John Charles Herries, to supply them. His brother James bought coin and bullion in Paris, inside Napoleon's own capital.",
    "In 1814 the government gave Nathan the main commission. A network of agents bought up gold across Europe and sent it on to the army. He also handled the subsidies that Britain paid to its allies. Herries called him \"most capable, skilful, upright and liberal\". Nathan is said to have called it the best business he ever did.",
    "This was the family's real gain from the war. The French historian Pierre Branda puts their commission on the subsidies at about 2 percent, or some 17 million francs.",
    { h: "Peace could pay better than war" },
    "After 1815 the business was lending to governments. Nathan's £5 million loan to Prussia in 1818 set the pattern. The value of such bonds depended on calm, because a war scare drove prices down. The historian Niall Ferguson argues that by the middle of the century the family had more to lose from war than to gain.",
    "That does not make them peacemakers. The family liked to say that it was \"the principle of our house not to lend money for war\". Yet Robert Skidelsky points out that their best years, from 1852 to 1874, were also the years of the Crimean War and of the wars that united Italy and Germany.",
    { h: "The Crimean War loan, 1855" },
    "In April 1855 Britain needed £16 million for the war against Russia. The Spectator reported that Rothschild's offer was the only one handed in at the Treasury. The chancellor and the prime minister accepted it. The bank had already lined up investors in the City who would take shares of the loan.",
    { h: "Bismarck's wars, 1866 to 1873" },
    "In 1866 James de Rothschild worked on a plan to sell off parts of Austria's empire and lend it money, so that war with Prussia could be avoided. Austria would not accept the political terms. Prussia won the war in weeks. It is one of the clearest tests of the family's power, and they lost.",
    "France's defeat in 1871 left it owing Germany 5 billion francs, with German troops on its soil until it paid. Alphonse de Rothschild, James's son, led the bankers who helped to raise the money. Skidelsky calls it \"the biggest financial operation of the century\". France finished paying in September 1873, two years early, and the troops went home.",
    { events: ["franco-prussian-war"] },
    { h: "The American Civil War" },
    "Letters in the family's archive show where its agent in New York stood. August Belmont supported the Union. In 1861 he told the London house that Southern stocks were worthless, and that a long war would make Confederate bonds impossible to sell.",
    { h: "Diamonds, guns and South Africa" },
    "Here the family's money did help to build an empire. The London house financed De Beers, the diamond company of Cecil Rhodes, in 1888. In the same year it issued £1.9 million in shares to create the arms maker Maxim Nordenfelt, whose machine gun was used in colonial wars. The first Lord Rothschild kept a large holding in it.",
    "In 1892 the bank also lent £2.5 million to the Transvaal, the Boer republic that Britain went to war with in 1899.",
    { h: "The Russo-Japanese War" },
    "Japan's agent, Takahashi Korekiyo, asked the Rothschilds for help in 1904. They kept out of all four wartime loans. One reason was fear of what might happen to Jews under Russian rule. The New York banker Jacob Schiff cared about the same people and drew the opposite conclusion: he backed Japan.",
    "The family joined in once the war was over. In November 1905 the Paris house underwrote £12 million of a £25 million loan and the London house about £3.25 million. Both took part in another loan in 1907.",
    { events: ["port-arthur-1904", "portsmouth-treaty"] },
    { h: "1914: trying to stop the war, then divided by it" },
    "Natty Rothschild worked against war in July 1914. His brother Alfred had long tried to bring British ministers and German diplomats together, and wrote to the kaiser in an attempt to broker a deal. None of it had any effect. When Germany invaded Belgium, Natty accepted the war and put his energy behind it.",
    "David Lloyd George, then chancellor, called him in during the first days to help keep the currency steady. He later recalled that Natty advised heavier taxes on the rich. In Vienna, Louis von Rothschild worked in the group of banks that financed Austria-Hungary's war, and wrote in a newspaper to urge people to buy war bonds.",
    "The family was now on both sides of the front.",
    { list: [
      "Britain: Evelyn de Rothschild was wounded in the cavalry charge at El Mughar in Palestine on 13 November 1917 and died four days later. His brother Anthony was wounded at Gallipoli.",
      "France: Robert de Rothschild served as an interpreter with the British army and at the front in 1918. Henri, a doctor, designed ambulances and ran a hospital at Soissons.",
      "Austria-Hungary: Alphonse and Eugène von Rothschild fought against Russia as officers of the 6th Dragoons. An army newspaper still questioned the family's loyalty."
    ] },
    { events: ["declarations-of-war", "gallipoli"] },
    { h: "The Balfour Declaration, 1917" },
    "On 2 November 1917 the foreign secretary, Arthur Balfour, wrote to Walter Rothschild, Natty's son, that the government favoured \"a national home for the Jewish people\" in Palestine. Walter had left the bank years before and was known as a zoologist. He was chosen as a leading figure among British Jews. At Balfour's request, he had sent in a draft that July after working with Chaim Weizmann.",
    "Zionist leaders helped shape the text, but the decision was the War Cabinet's, taken for Britain's own reasons. The cabinet rewrote the text several times. One motive was a belief among officials that Jews held great power in the world, which was itself a form of the myth.",
    { events: ["balfour-declaration"] },
    { h: "Prisoners and targets, 1938 to 1945" },
    "The Gestapo arrested Louis von Rothschild after Germany took Austria in March 1938, and held him for more than a year. He was let go in May 1939, after long bargaining over the family's property. Eichmann's office for driving out Vienna's Jews was set up in a Rothschild palace.",
    "In France the family's art was among the first that the Nazis went after. Seizures began in the autumn of 1940. The looting unit run under Alfred Rosenberg listed 21,903 objects from 203 collections by July 1944, the Rothschilds' among them. At least 875 of the looted works went to Göring.",
    "The Vichy government stripped five Barons de Rothschild of their French citizenship in September 1940 and ordered their property to be sold. Two brothers, Alain and Élie, were captured with their cavalry regiment in 1940 and spent the war in German camps, Élie for a time at Colditz. Élisabeth de Rothschild died in the Ravensbrück concentration camp on 23 March 1945.",
    "In Britain, Victor Rothschild joined MI5 and led its work against sabotage. He took apart German bombs with his own hands, including a pair of time bombs hidden in boxes of onions, and received the George Medal in 1944.",
    { events: ["anschluss", "fall-of-france"] },
    { h: "How the myths began" },
    "The most famous story says that Nathan learned the result of Waterloo first, spread a rumour of defeat, and bought up the market when it crashed. It appeared in Paris in 1846 in a pamphlet signed \"Satan\", by Georges Dairnvaell. Nathan had been dead for ten years. The pamphlet put him on the battlefield, which he never visited. The false rumour was added by later writers.",
    "The historian Brian Cathcart checked the newspapers and prices of June 1815. The government security most tied to the war rose that Wednesday and ended close to where it began. It never crashed, so there was no panic to profit from. A courier's letter does say that Nathan had \"done well by the early information\", so he may have made a modest gain.",
    "By 1902 the myth had reached respectable books. The writer J. A. Hobson, an opponent of the Boer War, described international finance as controlled by one \"peculiar race\". He asked whether any European state could fight a great war if the house of Rothschild set its face against it. James de Rothschild had tried to prevent one in 1866, and failed.",
    "In July 1940 the Nazis released a film, Die Rothschilds, built on the Waterloo story. It was made to stir hatred of Jews and of Britain while the war was on. The idea that Jewish bankers wanted war was also a theme of Hitler's own speeches, and it was used to justify murder.",
    { table: [
      ["Claim", "What the evidence shows"],
      ["They made their fortune by tricking the market after Waterloo", "Prices never crashed. The profits came from years of moving gold and subsidies"],
      ["They paid for both sides in every war", "No. Branches in rival countries did serve their own governments in 1914. They stayed out of Japan's war loans in 1904 and 1905, and many other banks were in the business"],
      ["They paid for the Confederacy in the American Civil War", "No. The study that published August Belmont's letters says that they \"certainly repudiate\" the claim that he or the family actively supported it"],
      ["They could start or stop wars", "James failed to prevent war in 1866, and Natty and Alfred failed in 1914"],
      ["They were behind the world wars", "No evidence. The First World War split the family, and the Nazis robbed and jailed its members. One died in a camp"]
    ] },
    { h: "So how much influence did they have?" },
    "A good deal in the 1800s, within limits. They could make a loan easier or harder to raise, they had access to ministers, and they passed messages between governments. That gave them a hearing, but not control. Skidelsky sums it up: \"the banks could not stop a war, but war could stop the banks.\""
  ],
  sources: ["roth-commission", "cathcart-waterloo", "branda-waterloo", "skidelsky-rothschild", "roth-timeline", "spectator-1855", "hansard-loan-1855", "roth-alphonse", "roth-belmont-1861", "roth-takahashi", "hobson-1902", "roth-ww1-business", "roth-ww1-english", "roth-ww1-french", "roth-ww1-vienna", "roth-alfred", "vweb-natty", "roth-balfour", "roth-louis", "time-louis-1939", "jta-louis-1939", "scholz-report", "err-project", "jta-vichy-1940", "roth-elie", "roth-victor", "time-myths", "wiki-rothschild-family", "wiki-nathan-rothschild", "wiki-james-rothschild", "wiki-natty", "wiki-french-indemnity", "wiki-maxim-nordenfelt", "wiki-rhodes", "wiki-balfour-declaration", "wiki-die-rothschilds", "wiki-elisabeth-rothschild", "wiki-palais-albert"],
  uncertain: "Historians disagree about Waterloo. Cathcart thinks Nathan did have early news from Ghent and probably made a modest profit. Branda finds no proof that he had the news early, and traces the legend to a pamphlet of 1858, not 1846. Accounts of Louis's release also conflict: the family's archive says 21 million dollars was paid, Time in 1939 guessed at about 5 million, and the family said at the time that no ransom was paid. The archive dates his release to July 1939, but newspapers reported it in May. Wikipedia dates Élisabeth's arrest to 1941, which leaves four years before her death and needs checking.",
  note: "Much of this rests on the Rothschild Archive, which the family supports, so it was compared with outside historians where possible. Ferguson's two-volume history is cited through reviews and Wikipedia, not read directly. The Maxim gun's use in colonial wars and the place of Jewish bankers in Hitler's speeches are summarized from general knowledge. How far the bank's leaders favoured or opposed the Boer War was not settled by the sources found."
},
{
  id: "russo-japanese-war-account", title: "The Russo-Japanese War, 1904 to 1905", era: "road", topic: "The Russo-Japanese War",
  intro: "Ten years before Sarajevo, two empires fought over Manchuria and Korea with trenches, machine guns and huge siege guns. The loser went on to revolution, and the winner to a wider empire.",
  five: {
    who: "Japan under leaders such as Katsura Tarō, Nogi Maresuke and Tōgō Heihachirō, against the Russia of Tsar Nicholas II. Theodore Roosevelt brought them together for peace.",
    when: "February 1904 to 5 September 1905.",
    what: "Japan attacked Port Arthur, took it after a long siege, won at Mukden and destroyed Russia's Baltic Fleet at Tsushima.",
    why: "Both empires wanted Manchuria and Korea. Talks failed, and Russia did not believe that Japan would dare to attack.",
    after: "Russia faced revolution and turned back to Europe. Japan became a great power, annexed Korea in 1910 and set out on the road into Manchuria." },
  photo: { src: "port-arthur-howitzer-1904.jpg", alt: "A very large Japanese siege howitzer in an earth emplacement, with soldiers beside it and tents on the hills behind",
    caption: "A Japanese 28 cm howitzer at the siege of Port Arthur, 1904.",
    credit: "P. F. Collier & Son", url: "https://commons.wikimedia.org/wiki/File:Japanese_28_cm_Howitzer_during_the_Siege_of_Port_Arthur.jpg" },
  body: [
    "In February 1904 Japan attacked the Russian fleet at Port Arthur, on the coast of China. Nineteen months later Russia had lost two fleets and every major land battle, and had made peace. Few people in Europe had expected it.",
    "The war belongs in the history of the World Wars for three reasons. It weakened Russia and helped to change the alliances before 1914. It showed what modern weapons do to infantry, and most armies missed the point. And it set Japan on the road into Manchuria that led in the end to Pearl Harbor.",
    { h: "How it started: two empires, one prize" },
    "In 1895 Japan defeated China and took the Liaodong Peninsula, with the harbour of Port Arthur at its tip. Six days after the peace was signed, Russia, Germany and France told Japan to hand it back. Japan could not fight all three. It gave way in return for more money, and the public felt cheated.",
    "Three years later Russia took the same place for itself. In 1898 it leased Port Arthur from China for 25 years, and began to link it to the Trans-Siberian Railway. It gave Russia a naval base in the south, beyond the reach of the winter ice that closed Vladivostok.",
    "In 1900 Russia sent well over 100,000 soldiers into Manchuria during the Boxer Rebellion. Afterwards many of them stayed. Russian businessmen also held timber rights along the Yalu River, on the border of Korea. Japan saw Korea as vital to its own safety, and wanted it for its empire.",
    { h: "The road to war, 1902 to 1904" },
    "Japan's leaders were divided. Itō Hirobumi hoped for a bargain that would leave Manchuria to Russia and Korea to Japan. Prime Minister Katsura Tarō and Foreign Minister Komura Jutarō thought that a deal would only put off the fight. In January 1902 they signed an alliance with Britain, which meant that France could not help Russia without the risk of a war with Britain.",
    { list: [
      "April 1903: Russia missed its promised date for leaving Manchuria.",
      "August 1903: Japan opened talks. It offered to respect Russia's railway interests in Manchuria if Russia accepted Japan's position in Korea. That month Tsar Nicholas II made Admiral Yevgeni Alekseyev his viceroy in the Far East, and Sergei Witte, who had warned against the Korean adventure, lost the finance ministry.",
      "October 1903: Russia replied that Manchuria was none of Japan's business, and asked for limits on Japan in Korea.",
      "January 1904: Japan made its last offer. No clear answer came.",
      "6 February 1904: Japan broke off relations."
    ] },
    "Neither side was innocent. Both were trying to control land that belonged to other people, and neither Korea nor China had a say. Russia added carelessness. Its leaders did not believe that Japan would dare to attack, and answered slowly. One of the tsar's advisers is said to have wanted a \"small, victorious war\" to calm the unrest at home.",
    { events: ["anglo-japanese-alliance", "port-arthur-1904"] },
    { h: "The surprise attack" },
    "Shortly after midnight on 9 February 1904, Japanese destroyers slipped up to the Russian ships anchored off Port Arthur and fired 16 torpedoes. Three hit, and two of Russia's best battleships and a cruiser were put out of action. Japan's formal declaration of war came on 10 February.",
    "Japanese troops landed in Korea and marched north. On 1 May the First Army under Kuroki Tamemoto forced the crossing of the Yalu River. It was a small battle by later standards, but it ended the idea that Japan would be easy to beat.",
    "At sea Russia lost its best admiral. On 13 April Stepan Makarov's flagship, the Petropavlovsk, struck a Japanese mine and sank with him and more than 600 of his crew. That summer the squadron was led by Wilgelm Vitgeft, who tried to break out to Vladivostok on 10 August. A shell killed him on his bridge, and most of the squadron turned back.",
    { h: "The siege of Port Arthur" },
    "Port Arthur was ringed with forts, trenches, barbed wire and machine guns. General Nogi Maresuke sent his men straight at them from August 1904, and they fell in thousands. Japan then brought up 28 cm howitzers taken from its own coastal forts.",
    "The key was 203 Metre Hill, which looked down on the harbour. It fell on 5 December after a last assault that cost Japan more than 8,000 dead and wounded. Observers on top could now direct the big guns, and the trapped Russian ships were sunk one by one. Nogi had lost both of his sons in the war.",
    "Ten days later a shell killed General Roman Kondratenko, the heart of the defence. On 2 January 1905 the commander, Anatoly Stessel, surrendered without consulting the officers who wanted to fight on. A Russian court later sentenced him to death, but the tsar pardoned him.",
    { h: "Mukden and Tsushima" },
    "On the plains of Manchuria the main armies met at Liaoyang and on the Sha River in 1904, and at Mukden in February and March 1905. Each time General Aleksey Kuropatkin retreated, waiting for more troops to come along the single railway from Europe. About half a million men fought at Mukden, one of the largest battles the world had yet seen.",
    "Russia had one last hope. Admiral Zinovy Rozhestvensky brought the Baltic Fleet round the world, a voyage of about seven months. It began badly. In the North Sea on the night of 21 to 22 October 1904 his ships fired on British fishing boats at the Dogger Bank, taking them for Japanese torpedo boats, and nearly caused a war with Britain.",
    "On 27 May 1905 Admiral Tōgō Heihachirō caught the fleet in the strait of Tsushima. By the next day it had ceased to exist. Rozhestvensky was wounded and captured, and Admiral Nikolai Nebogatov surrendered the ships that were left around him.",
    { events: ["mukden-1905", "tsushima"] },
    { h: "What it cost" },
    { table: [
      ["Battle", "Date", "Japanese losses", "Russian losses"],
      ["Yalu River", "April to May 1904", "About 1,000 killed and wounded", "2,200 to 2,700, with prisoners"],
      ["Liaoyang", "August to September 1904", "About 23,000", "15,500 to 19,000"],
      ["Port Arthur", "August 1904 to January 1905", "About 58,000, and 34,000 sick", "About 31,000, and the rest of the garrison captured"],
      ["Mukden", "February to March 1905", "About 70,000", "About 89,000, with prisoners"],
      ["Tsushima", "27 to 28 May 1905", "117 dead, 583 wounded", "About 5,000 dead, 6,000 captured"]
    ] },
    "Between 130,000 and 170,000 soldiers and sailors died in all, many of them from disease. The fighting on land took place in China, which was neutral, and Chinese villagers lost homes, crops and lives in a war between two foreign armies.",
    { h: "The outcome: the peace of Portsmouth" },
    "Japan had won, but it was close to the end of its strength. It had paid for much of the war with foreign loans, including 200 million dollars raised through the New York banker Jacob Schiff. Russia could still send more men, but it had no fleet left to send, and since January 1905 it had faced strikes and mutinies at home.",
    "President Theodore Roosevelt offered to bring the two together. Sergei Witte and Komura Jutarō met at the navy yard in Portsmouth, New Hampshire, in August 1905. The talks nearly failed over money, because Nicholas II would not pay an indemnity. Japan gave up its claim, and the treaty was signed on 5 September.",
    { list: [
      "Korea: Russia recognized Japan's \"paramount\" political, military and economic interests there.",
      "Port Arthur: Russia handed its lease to Japan, subject to China's consent.",
      "Railway: Japan received the line from Port Arthur to Changchun, and the coal mines that went with it.",
      "Sakhalin: Japan received the southern half of the island.",
      "Manchuria: both armies were to leave, apart from the leased area and railway guards.",
      "Money: Russia paid no indemnity."
    ] },
    "The Japanese public had been told only of victories and expected to be paid. When the terms came out, crowds in Tokyo burned police boxes and attacked government buildings. Seventeen people died and the city was put under martial law. Theodore Roosevelt won the Nobel Peace Prize for 1906.",
    { events: ["portsmouth-treaty"] },
    { h: "Consequences for Russia" },
    "Defeat did not cause the revolution of 1905 by itself, but it stripped the government of respect while much of the army was far away. In October Nicholas II had to promise civil rights and a parliament. He survived because the army came home and mostly obeyed him. Twelve years later, in the middle of another losing war, it did not.",
    "Blocked in Asia, Russia turned back to Europe and the Balkans. It settled its old quarrels with Britain in 1907, and so completed the Triple Entente. In the Bosnian crisis of 1908 to 1909 it was still too weak to stand up to Austria-Hungary and Germany, and had to back down. That humiliation made its leaders less willing to give way in July 1914.",
    { events: ["bloody-sunday", "triple-entente", "bosnian-crisis"] },
    { h: "Consequences for Japan, Korea and China" },
    "Japan was now a great power. For Korea the result was the loss of its independence. In November 1905, with Japanese troops around the palace, Itō Hirobumi forced a treaty on its ministers that made the country a protectorate. Japan annexed Korea in 1910 and ruled it until 1945.",
    "In Manchuria, Japan kept troops to guard its lease and railway. That garrison became the Kwantung Army, whose officers seized the whole region in 1931 after blowing up a stretch of the same railway line. The United States, friendly to Japan in 1904, began to see it as a rival. From 1907 each navy made plans for a war against the other.",
    "The war also echoed far beyond the region. An Asian country had beaten a European great power, and people who lived under colonial rule in India, Vietnam, Egypt and elsewhere took heart from it. Many were soon disappointed, because Japan had become a colonial power itself.",
    { events: ["mukden", "pearl-harbor"] },
    { h: "The warning that armies misread" },
    "Officers from Europe and America watched the war and wrote long reports. They saw trenches, barbed wire, machine guns and heavy artillery stop attack after attack. But Japan had attacked and won, so many concluded that brave infantry could still break through if it accepted the losses. They also expected the next war to be short. The Western Front proved them wrong.",
    { events: ["verdun", "somme"] },
    { h: "Was it \"World War Zero\"?" },
    "Some historians, among them John Steinberg, call it that. They point to its scale, its weapons, its foreign loans and its worldwide effects. Others, such as Rotem Kowner, answer that no other country was drawn into the fighting and that it never became a total war. Gerhard Krebs warns against treating later events as if they had been bound to follow.",
    "What is certain is that the account stayed open. At Yalta in February 1945 the Soviet Union was promised southern Sakhalin and the lease of Port Arthur as the price of joining the war against Japan. The agreement spoke of restoring \"the former rights of Russia violated by the treacherous attack of Japan in 1904\".",
    { events: ["yalta", "japan-surrenders"] }
  ],
  sources: ["online-russo-japanese", "steinberg-rjw", "krebs-zero", "encyclopedia-rjw", "state-portsmouth", "text-portsmouth", "avalon-yalta", "rferl-rjw", "wiki-russo-japanese", "wiki-triple-intervention", "wiki-anglo-japanese", "wiki-port-arthur-attack", "wiki-port-arthur-siege", "wiki-yalu", "wiki-liaoyang", "wiki-mukden-1905", "wiki-tsushima", "wiki-dogger", "wiki-portsmouth", "wiki-hibiya", "wiki-korea-1905"],
  uncertain: "Casualty figures differ widely from source to source. Those in the table are mostly from Wikipedia, which cites printed histories that have not been checked here. Port Arthur's surrender is dated 2 January 1905 here, as in most accounts, though one gives 5 January for the signing. The \"small, victorious war\" remark is reported second hand and may never have been said.",
  note: "The points that Russia's humiliation over Bosnia made it firmer in 1914, that armies drew the lesson of the offensive from Japan's success, and that the railway garrison grew into the Kwantung Army are widely held but are summarized here from general knowledge. They should get their own citations."
},
{
  id: "america-enters-ww1-account", title: "America enters the First World War: a detailed account", era: "ww1", topic: "America enters the war",
  intro: "The United States stayed out for 32 months, then sent two million men to France in the next 19. This is why it went, where it fought, and what became of the commanders.",
  five: {
    who: "President Woodrow Wilson, John J. Pershing and more than 4.7 million Americans who served, against Germany.",
    when: "War was declared on 6 April 1917. The fighting ended on 11 November 1918.",
    what: "The United States gave up its neutrality, built an army from almost nothing and sent about two million men to France.",
    why: "German submarines were sinking ships without warning, and Germany had offered Mexico an alliance. Trade and loans already tied the country to the Allies.",
    after: "Fresh American troops helped to stop Germany's last offensives. 116,516 Americans died. The Senate rejected the Treaty of Versailles, and many of the younger officers led armies in the next war." },
  photo: { src: "wilson-congress-1917.jpg", alt: "President Wilson stands at the rostrum of a crowded House of Representatives, with a large American flag hanging behind him",
    caption: "Woodrow Wilson asks Congress to declare war on Germany, 2 April 1917.",
    credit: "unknown photographer, Library of Congress; a color print, shown here in black and white", url: "https://commons.wikimedia.org/wiki/File:President_Woodrow_Wilson_asking_Congress_to_declare_war_on_Germany,_2_April_1917_original.jpg" },
  faces: { "Zimmermann himself": "zimmermann-arthur", "Baker": "newton-baker", "Sims": "sims", "Banker": "grace-banker", "Truman Library Institute": "" },
  body: [
    "When Europe went to war in August 1914, President Woodrow Wilson declared the United States neutral, and most Americans agreed with him. On 6 April 1917 it joined the Allies against Germany. By the Armistice more than 4.7 million Americans had served, about two million of them in France, and 116,516 had died.",
    "The country came in for one immediate reason, German submarines, and for several that had been building for years. It fought its great battles in a small part of northern France, in less than six months of 1918. Many of the younger officers there commanded armies in the next war.",
    { h: "Why: neutral, but not evenly" },
    "Americans came from every country in the war. Many German Americans and Irish Americans had no wish to fight on Britain's side. Pacifists, socialists and many farmers of the Middle West wanted no part of it at all. Others, led by Theodore Roosevelt, wanted to help Britain and France from the start.",
    "Trade pulled one way. Britain's blockade cut the United States off from Germany, and by 1916 American trade with Germany was less than one percent of what it had been in 1914. Trade with Britain and France tripled. Shipments of munitions to the Allies grew from about 6 million dollars in 1914 to nearly 500 million in 1917. In October 1915 American banks lent Britain and France 500 million dollars.",
    "That made neutrality profitable, and it made the United States a supplier of one side. Germany's answer was the submarine.",
    { h: "Why: the submarine" },
    "On 7 May 1915 a U-boat sank the British liner Lusitania without warning. About 1,200 people died, 128 of them Americans. Wilson sent Germany stiff notes. His secretary of state, William Jennings Bryan, thought they risked war and resigned. Robert Lansing, who favoured the Allies, took his place.",
    "The pattern repeated itself for two years. In August 1915 the Arabic was sunk, and more Americans died. In March 1916 the ferry Sussex was torpedoed. Wilson threatened to break off relations, and on 4 May 1916 Germany promised to spare passenger ships. That November he was narrowly elected again with the slogan \"He kept us out of war\".",
    "In January 1917 Germany's military leaders, Hindenburg and Ludendorff, won the argument in Berlin. If every ship around Britain could be sunk on sight, they said, Britain would have to give in within five months, long before an American army could cross the ocean. Chancellor Bethmann Hollweg objected and was overruled. On 31 January Ambassador Johann von Bernstorff handed Lansing the note: the attacks would begin the next day.",
    { events: ["lusitania", "sussex-pledge"] },
    { h: "Why: the telegram to Mexico" },
    "Germany expected that this might bring the Americans in, and looked for a way to keep them busy at home. In mid-January the foreign minister, Arthur Zimmermann, sent a coded offer to Mexico. If war came, Mexico should join Germany, and Germany would help it win back Texas, New Mexico and Arizona.",
    "British codebreakers read the message and passed it to Washington on 24 February. The newspapers printed it on 1 March. Some Americans took it for a British forgery until Zimmermann himself admitted that it was real. Mexico turned the offer down.",
    { gallery: [{ src: "zimmermann-telegram-1917.jpg", alt: "A Western Union telegram form covered with rows of number groups", caption: "The Zimmermann Telegram in code, as it was sent on from Washington to Mexico in January 1917.", credit: "US National Archives", url: "https://commons.wikimedia.org/wiki/File:Zimmermann_Telegram.jpeg" }] },
    { h: "The last two months of peace" },
    { list: [
      "3 February 1917: Wilson broke off relations with Germany, but did not ask for war. Bernstorff was sent home.",
      "26 February: he asked Congress for power to arm merchant ships. The House agreed by 403 to 13. Robert La Follette and a small group of senators talked until the session ran out on 4 March. Wilson then armed the ships on his own authority.",
      "16 to 21 March: U-boats sank four American ships in six days. Fifteen men died on the Vigilancia and 21 on the Healdton. Thirteen of them were Americans.",
      "Mid-March: the tsar fell. The Allies could now be described as a league of democracies against emperors, and Wilson would use the point.",
      "20 March: Wilson's cabinet advised war."
    ] },
    { h: "Six votes and fifty: the declaration" },
    "At 8:32 in the evening of 2 April 1917 Wilson began to speak to both houses of Congress. He called the submarine campaign \"a warfare against mankind\". He said that the quarrel was with Germany's rulers, not its people, and gave the war a purpose beyond revenge: \"The world must be made safe for democracy.\" He also warned: \"It is a fearful thing to lead this great peaceful people into war.\"",
    "The Senate voted on 4 April, 82 to 6. La Follette was one of the six. The House debated through the night and voted before dawn on Good Friday, 6 April, 373 to 50. Jeannette Rankin, who had been in Congress for four days, was among the fifty. Wilson signed soon after one in the afternoon.",
    "The United States joined as an \"associated power\" and not as a formal ally, so that Wilson could keep his own peace terms. It declared war on Austria-Hungary on 7 December 1917. It never went to war with the Ottoman Empire.",
    { events: ["zimmermann", "us-enters-ww1"] },
    { h: "Who: the people in charge" },
    { table: [
      ["Person", "Post in the war"],
      ["Woodrow Wilson", "President and commander in chief"],
      ["Edward M. House", "Wilson's closest adviser and envoy to Europe, with no official post"],
      ["Robert Lansing", "Secretary of state"],
      ["Newton D. Baker", "Secretary of war, in charge of the army"],
      ["Josephus Daniels", "Secretary of the navy. His assistant secretary was Franklin D. Roosevelt"],
      ["John J. Pershing", "Commander of the American Expeditionary Forces in France"],
      ["Tasker H. Bliss", "Army chief of staff to May 1918, then American member of the Supreme War Council"],
      ["Peyton C. March", "Army chief of staff in Washington from 1918"],
      ["William S. Benson", "Chief of naval operations"],
      ["William Sims", "Commander of US naval forces in Europe"]
    ] },
    { h: "Building an army from almost nothing" },
    "In April 1917 the regular army had about 127,000 men, with some 67,000 National Guardsmen already called up. It had few modern guns and hardly any aircraft or tanks. The draft began in May. In all, 2.7 million men were called up that way, and Americans went to war largely with French artillery, French planes and French tanks.",
    "The army also called for volunteers. The artist J. M. Flagg's pointing Uncle Sam had first appeared on the cover of Leslie's Weekly on 6 July 1916, over the question \"What Are You Doing for Preparedness?\" With new words it became a recruiting poster, and more than four million copies were printed in 1917 and 1918.",
    { gallery: [{ src: "i-want-you-1917.jpg", color: true, zoom: true, label: "Poster", alt: "Recruiting poster: Uncle Sam, in a top hat with a star, frowns and points at the viewer above the words I want you for U.S. Army, nearest recruiting station", caption: "Uncle Sam wants recruits: the army's poster of 1917.", credit: "James Montgomery Flagg, copyright 1917 by Leslie-Judge Co., New York", url: "https://www.loc.gov/pictures/item/96507165/" }] },
    "Pershing, who had just spent a year chasing a rebel leader through northern Mexico without catching him, was given the command in May 1917. The Allies, desperate for men, wanted to feed American battalions into their own armies. He refused, with Baker's support. He would lend units in a crisis, but he was building one American army under its own flag. The argument lasted for a year.",
    { events: ["selective-service", "aef-arrives", "ghq-chaumont", "services-of-supply"] },
    { h: "Where: the sea came first" },
    "The first Americans in the fight were sailors. In the spring of 1917 U-boats were sinking hundreds of ships, and Britain's grain stores were down to about three weeks. The first American destroyers reached Queenstown in Ireland on 4 May 1917. Sims pressed the British to gather merchant ships in guarded convoys. A trial convoy sailed on 10 May and arrived without loss. The system spread, sinkings fell, and it carried the army safely across.",
    { h: "Where: the battles in France" },
    "The first troops landed at Saint-Nazaire on 26 June 1917. They trained in Lorraine, a quiet part of the front, and Pershing set up his headquarters in Chaumont. In the early hours of 3 November 1917 a German raid near the village of Bathelémont killed three American soldiers, the first to die in battle in American units.",
    "The Rainbow Division, made up of National Guardsmen from 26 states, went into the line in Lorraine in February 1918. On 5 March it threw back a raid at Badonviller, with the help of a battery of trench mortars from Maryland.",
    { events: ["badonviller-raid"] },
    "In March 1918 Germany struck, hoping to win before the Americans were ready. By late May it was back on the Marne. Pershing put his trained divisions at Foch's disposal, and they went into the line where they were needed.",
    { table: [
      ["Battle", "Date in 1918", "What happened", "American losses"],
      ["Cantigny", "28 to 31 May", "The 1st Division took and held a village", "More than 1,000"],
      ["Château-Thierry and Belleau Wood", "1 to 26 June", "The 2nd and 3rd Divisions helped to stop the drive on Paris", "9,777, with 1,811 killed, at Belleau Wood"],
      ["Second Battle of the Marne", "15 July to 6 August", "The 3rd Division held the river. Eight large American divisions joined the counterattack", "Not given here: sources differ"],
      ["Saint-Mihiel", "12 to 16 September", "First battle of the US First Army", "About 7,000, French losses included"],
      ["Meuse-Argonne", "26 September to 11 November", "The largest American battle of the war", "26,277 killed, about 95,000 wounded"]
    ] },
    { gallery: [
      { src: "american-infantry-verdun-1918.jpg", alt: "A long file of Black American soldiers in steel helmets, with rifles and packs, marches along a country road", caption: "American infantry on the march near Verdun, France, 5 November 1918.", credit: "US Army Signal Corps, Library of Congress", url: "https://commons.wikimedia.org/wiki/File:USA_infantry_Verdun_WWI.jpg" },
      { src: "gun-crew-1918.jpg", alt: "American soldiers in helmets fire a small cannon in a shattered wood, with smoke around them", caption: "A gun crew of the US 23rd Infantry fires a 37 mm gun at German positions, France, 1918.", credit: "US Army Signal Corps, National Archives", url: "https://commons.wikimedia.org/wiki/File:US23rdInfantry37mmGunInActionFrance1918-ARC531005.gif" },
      { src: "patton-tank-1918.jpg", alt: "A young officer stands in front of a small French-built tank", caption: "George Patton with a French Renault tank, France, summer of 1918.", credit: "US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:George_S._Patton_-_France_-_1918.jpg" }
    ] },
    "Saint-Mihiel was what Pershing had wanted: an American army winning under its own command. Then it had to turn round. George C. Marshall was one of the main planners who moved about 600,000 men and 3,000 guns some 50 miles, mostly by night, to be ready for the next attack two weeks later.",
    "The Meuse-Argonne began on 26 September. Many divisions had never been in battle. Roads jammed, the attack stalled, and Pershing had to stop and start again on 4 October. Four days later Corporal Alvin York and a handful of men brought in 132 prisoners. In mid-October Pershing split his force in two. Hunter Liggett took the First Army, rested it, and broke through at the start of November. Robert Lee Bullard led the new Second Army.",
    "Cantigny is also remembered in Wheaton, Illinois. Robert R. McCormick, who led an artillery battalion in the battle, named his estate there after the village. It is now Cantigny Park, home of the First Division Museum.",
    { events: ["cantigny", "belleau-wood", "first-army-formed", "saint-mihiel", "meuse-argonne", "st-quentin-canal"] },
    { h: "Captain Truman's war" },
    "One artillery officer in the Argonne later became president. Harry S. Truman was a farmer of 33, too old for the draft and with bad eyes, when he went back into the National Guard in 1917. He landed at Brest on 13 April 1918. On 11 July he took over Battery D of the 129th Field Artillery, about 200 men from the Kansas City area known for being rowdy.",
    "The Truman Library Institute tells how the battery first came under fire late that summer. Two of its guns stuck in the mud, and many of the men ran. Truman stayed with the few who did not, and the men called it afterwards \"The Battle of Who Run\". In the Argonne he ordered his guns to fire on German batteries outside his own sector, and was reprimanded for it. Battery D fired its last shots minutes before the Armistice. It did not lose a man in combat under his command.",
    "\"My whole political career is based on my war service and war associates,\" Truman said later. In January 1949, 79 of the 138 members still living marched in the parade when he was sworn in.",
    { h: "The women at the switchboards" },
    "Orders travelled by telephone, and the army could not connect its calls fast enough. In November 1917 Pershing asked for women who had run switchboards at home and could speak French. More than 7,000 applied. The first 33 sailed in March 1918 under Grace Banker, and by the Armistice 223 were at work in France. Soldiers called them the \"Hello Girls\".",
    { gallery: [
      { src: "hello-girls-1918.jpg", alt: "About thirty women in long dark uniforms, broad-brimmed hats and white armbands stand in rows with four army officers in front of a statue of a winged horse", caption: "American telephone operators on their arrival in France, March 1918. The army's caption says they could all speak both English and French.", credit: "US Army Signal Corps, US National Archives (111-SC-8445)", url: "https://catalog.archives.gov/id/530718" },
      { src: "hello-girls-switchboard-1918.jpg", alt: "A row of women in uniform with headsets sit on high stools at a long telephone switchboard, seen from behind", caption: "Operators at the switchboard of Pershing's headquarters in Chaumont, 5 November 1918, six days before the Armistice.", credit: "Sergeant Abbott, US Army Signal Corps, US National Archives (111-SC-33446)", url: "https://catalog.archives.gov/id/55226041" }
    ] },
    "They raised the army's traffic from 13,000 calls a day to 150,000. Banker and five others went forward with the First Army for Saint-Mihiel and the Meuse-Argonne, within reach of German guns. Inez Crittenden, chief of the second group, died of influenza in Paris on the day the war ended.",
    "The women had taken the army oath, worn its uniform and been subject to its courts. When they came home the army told them they had been civilians. Merle Egan Anderson and others fought that for some sixty years. Congress changed the law in 1977, and the last survivors received their discharge papers in 1979.",
    { events: ["hello-girls"] },
    { h: "Black soldiers in a segregated army" },
    "More than 350,000 African Americans served with the American forces on the Western Front, in separate units and mostly under white officers. Most were given labour and supply work. Four Black infantry regiments were handed to the French army, which used them as fighting troops.",
    "One of them, the 369th Infantry from New York, known as the Harlem Hellfighters, spent 191 days at the front, more than any other American regiment. In May 1918 Henry Johnson fought off a German raid almost alone and was wounded 21 times. France gave him its Croix de Guerre within weeks. His own country gave him the Medal of Honor in 2015, 86 years after he died poor.",
    { gallery: [{ src: "harlem-hellfighters-1919.jpg", alt: "Nine Black American soldiers in uniform pose in two rows on a ship, wearing French medals", caption: "Soldiers of the 369th Infantry with the French Croix de Guerre, on their way home in 1919.", credit: "unknown photographer, US National Archives", url: "https://commons.wikimedia.org/wiki/File:369th_15th_New_York.jpg" }] },
    { h: "At home" },
    "The war changed the country quickly. The government borrowed 21.4 billion dollars from the public through Liberty and Victory Loans. The Espionage Act of June 1917 and the Sedition Act of May 1918 made it a crime to speak against the war, with up to 20 years in prison. German Americans were watched and harassed. La Follette faced calls to throw him out of the Senate, which it finally dropped in January 1919.",
    { h: "What it cost, and what it decided" },
    { table: [
      ["Service", "Served", "Died in battle", "Died of other causes", "Wounded"],
      ["Army", "4,057,101", "50,510", "55,868", "193,663"],
      ["Navy", "599,051", "431", "6,856", "819"],
      ["Marines", "78,839", "2,461", "390", "9,520"],
      ["Total", "4,734,991", "53,402", "63,114", "204,002"]
    ] },
    "Disease and accidents killed more Americans than the enemy did. The worst killer was the influenza of autumn 1918. Even the last morning was costly. Pershing thought the Armistice came too soon and let attacks go on until 11 a.m. on 11 November, and there were about 3,500 American casualties that day.",
    "The Americans did not win the war alone. France, Britain and their empires had carried it for years and suffered far greater losses. But the flood of fresh men, 10,000 a day by the summer of 1918, helped to stop Germany's last offensives and told its generals that time was against them.",
    { gallery: [{ src: "second-division-home-1919.jpg", alt: "Soldiers seen from behind on the deck of a ship look across the water at the Statue of Liberty", caption: "Home again: men of the 2nd Division see the Statue of Liberty as they reach New York, 8 August 1919. The division had fought at Belleau Wood, Saint-Mihiel and in the Meuse-Argonne.", credit: "Western Newspaper Union, US National Archives", url: "https://commons.wikimedia.org/wiki/File:Demobilization_-_Arrivals_Home_-_Second_Division_arriving_at_New_York_City,_New_York._That_wonderful_sight_to_so_many_American_soldiers,_the_Statue_of_Liberty,_as_it_greeted_the_2nd_Division_as_it_arrive_at_New_Y(...)_-_NARA_-_26433629.jpg" }] },
    "Wilson went to Paris in person to shape the peace. At home the Senate rejected the Treaty of Versailles and the League of Nations. The United States signed its own treaty with Germany in 1921.",
    { events: ["influenza", "armistice", "third-army-rhine", "fourteen-points", "versailles", "us-german-peace"] },
    { h: "Where the commanders ended up" },
    "Most of the senior generals were close to retirement and left the army within a few years. Congress cut the army hard, and nearly all lost their wartime ranks. In June 1930 a new law gave the retired ones their highest wartime rank back.",
    { table: [
      ["Commander", "In the war", "Afterwards", "Died"],
      ["John J. Pershing", "Commander in chief in France", "General of the Armies in 1919, army chief of staff from 1921 to 1924. He headed the commission that built the American cemeteries in Europe from 1923 until his death. His memoirs won the Pulitzer Prize in 1932. In 1940 he spoke up for aid to Britain", "15 July 1948"],
      ["Tasker H. Bliss", "Chief of staff, then Supreme War Council", "Delegate at the Paris peace conference and a signer of the Treaty of Versailles, then governor of the Soldiers' Home in Washington until 1927", "9 November 1930"],
      ["Peyton C. March", "Chief of staff in Washington", "Retired in 1921 after bitter quarrels with Pershing. Answered him in a book, The Nation at War, in 1932", "13 April 1955"],
      ["Hunter Liggett", "I Corps, then First Army", "Led the Third Army on the Rhine, commanded on the Pacific coast, retired in San Francisco in 1921 and wrote his memoirs", "30 December 1935"],
      ["Robert Lee Bullard", "1st Division, III Corps, then Second Army", "Retired in 1925, wrote books and led the National Security League until 1947", "11 September 1947"],
      ["Joseph T. Dickman", "3rd Division, IV and I Corps", "First commander of the Third Army in occupied Germany. Retired in 1921", "23 October 1927"],
      ["James Harbord", "Pershing's chief of staff, the Marine brigade, then supply", "Led a mission to Armenia in 1919. Left the army in 1922 to be president, later chairman, of the radio company RCA", "20 August 1947"],
      ["Charles P. Summerall", "1st Division, then V Corps", "Army chief of staff from 1926 to 1930, then president of The Citadel, a military college, until 1953", "14 May 1955"],
      ["John A. Lejeune", "2nd Division", "Commandant of the Marine Corps from 1920 to 1929, then head of the Virginia Military Institute until 1937", "20 November 1942"],
      ["Billy Mitchell", "American air combat units", "Sank old battleships from the air to prove a point, accused his superiors in public, was court-martialled in 1925 and resigned in 1926", "19 February 1936"],
      ["William Sims", "US naval forces in Europe", "Attacked the Navy Department's conduct of the war in public, headed the Naval War College, won the Pulitzer Prize in 1921 and retired in 1922", "28 September 1936"],
      ["William S. Benson", "Chief of naval operations", "Retired in 1919 and helped to run the United States Shipping Board", "20 May 1932"],
      ["Fox Conner", "Pershing's chief of operations", "Became Dwight D. Eisenhower's teacher in Panama from 1922, then deputy chief of staff. Retired in 1938", "13 October 1951"],
      ["Hugh Drum", "Chief of staff, First Army", "Passed over for army chief of staff in 1939, guarded the Atlantic coast from 1941 to 1943, then ran the company that owned the Empire State Building", "3 October 1951"]
    ] },
    { h: "The next war's generals" },
    "The younger men stayed in a small, poor army for twenty years, and some then rose very fast.",
    { list: [
      "George C. Marshall was Pershing's aide from 1919 to 1924. He became army chief of staff on 1 September 1939, the day Germany invaded Poland, and led the army through the whole Second World War. Under President Truman he was secretary of state, when he proposed the Marshall Plan, and secretary of defense. He won the Nobel Peace Prize in 1953.",
      "Douglas MacArthur, a brigade commander in 1918, was superintendent of West Point and army chief of staff from 1930 to 1935. He commanded in the Pacific and ruled occupied Japan. Truman dismissed him on 11 April 1951, during the Korean War.",
      "George Patton set up the American tank school in France and was wounded on the first day of the Meuse-Argonne. He led armies in Sicily, France and Germany, and died after a car accident in Heidelberg on 21 December 1945.",
      "Dwight D. Eisenhower spent the war training tank crews at Camp Colt in Gettysburg. His orders for France came just as the war ended. He commanded the Allied armies in Europe in 1944 and became president in 1953."
    ] },
    "Three of them met again in Washington. In July 1932 thousands of jobless veterans of the war camped there to ask for early payment of a promised bonus. MacArthur drove them out with troops. Patton led the cavalry, and Eisenhower was MacArthur's aide.",
    { events: ["bonus-army", "invasion-of-poland", "pearl-harbor", "d-day"] },
    { h: "Was it a mistake?" },
    "Historians still weigh Wilson's motives: the submarines, the ties of trade and loans, and his wish for a seat at the peace table. Many Americans of the 1930s blamed bankers and arms makers. A Senate committee held hearings from 1934 to 1936 and found little hard evidence of a plot, but its work helped to bring in laws meant to keep the country neutral the next time. In one poll, twenty years after 1917, 70 percent said that going in had been a mistake.",
    "Those laws and that mood shaped how slowly the United States moved in 1939 and 1940. Pershing was one of those who argued that it could not stay out again."
  ],
  sources: ["loc-i-want-you", "state-us-entry", "na-america", "na-zimmermann", "na-war-message", "online-usa", "cfr-la-follette", "abmc-navy", "abmc-first-ships", "abmc-cantigny", "abmc-origin", "nps-wwi", "loc-meuse-argonne", "na-meuse-argonne", "army-meuse-argonne", "army-big-move", "army-pershing", "crs-casualties", "tli-captain-truman", "tli-exhibition", "tli-timeline", "tli-macarthur", "tli-marshall", "nps-truman", "na-ww2-leaders", "senate-nye", "wiki-us-entry", "wiki-us-declaration", "wiki-aef", "wiki-us-ww1", "wiki-selective-service", "wiki-cantigny", "wiki-belleau", "wiki-second-marne", "wiki-saint-mihiel", "wiki-meuse-argonne", "wiki-369th", "wiki-gresham", "wiki-espionage-act", "wiki-us-german-peace", "wiki-bonus-army"],
  uncertain: "Casualty figures for single battles differ from source to source, and several here rest on Wikipedia. The careers of the commanders after the war were also compared mainly with Wikipedia. The Truman Library Institute's pages disagree with each other on when Truman went back into uniform: its timeline has August 1916, but its article places it after the declaration of war, which fits the other accounts. The article also says that Pershing himself prevented a court-martial of Truman. That story could not be confirmed elsewhere, so it is left out above.",
  note: "The remarks on German and Irish American opinion, on the forgery rumours, on the term \"associated power\" and on the American share in the victory are widely accepted, but are summarized here from general knowledge. They should get their own citations."
},
{
  id: "maryland-117th-trench-mortar", title: "Maryland's 117th Trench Mortar Battery", era: "ww1", topic: "Maryland's 117th Trench Mortar Battery",
  intro: "Fewer than two hundred coast artillerymen from Maryland went to France with the Rainbow Division and fought from the front trenches with short, heavy mortars. Their first captain later helped to run the American prosecution at Nuremberg.",
  five: {
    who: "Fewer than two hundred National Guardsmen from Maryland, first led by Captain Robert J. Gill, in the 42nd or Rainbow Division.",
    when: "August 1917 to April 1919. They were in the line from February 1918 until the Armistice.",
    what: "Coast artillerymen became a trench mortar battery and fought at Badonviller, in Champagne and on to the edge of Sedan.",
    why: "The army was building a division from the National Guard of 26 states, so that no single state would go first. The mortar battery was Maryland's share.",
    after: "Six men named in the Maryland Historical Magazine did not come home. Gill later served as executive officer to the chief American prosecutor at Nuremberg." },
  photo: { src: "maryland-117th-mortar-1918.jpg", alt: "In a sandbagged pit, a soldier in a steel helmet lowers a large finned bomb onto the short barrel of a trench mortar while another soldier stands behind him",
    caption: "Men of Maryland's 117th Trench Mortar Battery load a French 58 mm trench mortar at Badonviller, France, March 1918.",
    credit: "US Army Signal Corps", url: "https://www.slideshare.net/guimera/first-world-war-centenary-ww-i-in-photos-1", rights: "Public domain in the United States, as a work of the US Army" },
  body: [
    "The two soldiers in the photo are loading a trench mortar, a short gun that throws a heavy bomb in a high arc into the enemy's trench. Published captions name their unit as Maryland's 117th Trench Mortar Battery and say that this gun and its crew kept firing all through a German raid at Badonviller, in Lorraine, in March 1918.",
    "It was a small unit. A roster printed in Baltimore on 25 August 1917 lists 185 men. But it was in the line from February 1918 until the Armistice, and Maryland's National Guard counts it as the first of its units to see combat in the war.",
    { h: "From coast guns to trench mortars" },
    "The men were part-time soldiers of the National Guard, trained to defend the coast. In August 1917 the 3rd and 4th Companies of the Maryland Coast Artillery were turned into a trench mortar battery under Captain Robert J. Gill, a Baltimore lawyer.",
    "The army was putting together a new division from National Guard units of 26 states and the District of Columbia, so that no single state would go first. It was numbered the 42nd, and was soon known as the Rainbow Division. Its chief of staff was Douglas MacArthur. Maryland's share was the mortar battery, which served with the division's artillery, the 67th Field Artillery Brigade.",
    "The division gathered at Camp Mills on Long Island. At two in the morning of 18 October 1917 the Marylanders were in the first column to leave, with no lights and no sound, for the docks at Hoboken. They landed in France on 31 October. While the rest of the artillery trained in Brittany, the mortar men went to Langres.",
    { events: ["us-enters-ww1", "aef-arrives"] },
    { h: "The weapon in the photo" },
    "The mortar is French, like most of the American army's heavy weapons in that war. Its barrel is only 58 mm wide, but the bomb is much wider. Just the stem of the bomb goes down the barrel, and the body with its fins sits outside. That is what the man in front is guiding into place.",
    "The French bombs weighed from about 18 to 35 kg. The lighter ones could reach roughly 1,400 metres, the heaviest about half of that. So the crews had to work close to the front line, in pits like this one, where the enemy could reach them easily.",
    { h: "The raid at Badonviller, March 1918" },
    "The battery entered the trenches on 27 February 1918 in the Lunéville sector of Lorraine, which was thought of as quiet. Early on 5 March, after a heavy bombardment, German raiders attacked Le Chamois, a group of ruined farm buildings just north of Badonviller. Iowa's 168th Infantry held it.",
    "Raymond S. Tompkins, who wrote the division's story in 1919, says that within a minute of the first alarm the Iowans were firing down the valley, \"the Marylanders cut loose with trench-mortars\", and machine gunners from Georgia joined in. The Germans did not reach even the first trench. The division lost 19 men killed and 22 wounded.",
    "During the fight a bomb landed on the edge of one mortar pit and rolled towards the crew. Corporal Harry W. Fanning picked it up and unscrewed the fuse. He received the Distinguished Service Cross for it, in 1929.",
    { gallery: [{ src: "chamois-farm-1918.jpg", alt: "A smashed trench with splintered timbers runs across churned ground towards bare trees and a wooded hill", caption: "No Man's Land at Chamois Farm, Badonviller, on 7 March 1918, just after the raid.", credit: "US Army Signal Corps, National Archives", url: "https://catalog.archives.gov/id/55176216", rights: "Unrestricted use, as a work of the US Army" }] },
    { events: ["badonviller-raid"] },
    { h: "The first death" },
    "On 9 March French and American troops made a raid of their own, after four hours of shelling in which the trench mortars took part. Private James Edgar Potts, who had grown up at Church Hill on Maryland's Eastern Shore, was killed at his gun. He was 24, and the first man the battery lost.",
    "France gave him its Croix de Guerre. The army newspaper The Stars and Stripes named four more of the mortar men who received it that month: Sergeant Charles W. Stout and Corporals Joseph N. Walker and Thomas W. Sporror, all of Baltimore, and Corporal Russell A. Yarnell of Swarthmore, Pennsylvania, who had stayed at his post although badly wounded.",
    "On 19 March Private George B. Greer was hit by a shell splinter while carrying a message along a road under fire. With the help of a French soldier he went on, delivered it, and then lost consciousness. He too received the Distinguished Service Cross in 1929.",
    { h: "Baccarat: a boxing match and a bomb" },
    "The division spent the spring in the nearby Baccarat sector. Tompkins tells of a day in late May when more than three hundred French and American soldiers stood round a boxing ring in the village square of Pexonne. Corporal \"Kid\" Gorden of the Maryland battery was winning against a Frenchman when a German plane dived at the crowd. Its bomb wrecked the village grocery, less than a hundred yards away. There were no more street boxing matches in that sector.",
    { h: "Champagne: mortars against tanks" },
    "The battery's best known day is 15 July 1918, when Germany launched its last great offensive of the war. The Rainbow Division stood with the French Fourth Army east of Reims, in front of Châlons.",
    "The Marylanders were placed further forward than any other American unit in the division, out in front of the intermediate line, to slow the attack down. Tompkins writes that they fired 750 bombs that morning, on ground that the Germans were already crossing. They scored direct hits on four tanks and put them out of action. Seven more got past and were stopped by the small guns of the Alabama infantry.",
    "The line held. Gill received the Croix de Guerre with palm. That summer he was promoted to major and joined the division's staff.",
    { events: ["spring-offensive"] },
    { h: "To the edge of Sedan" },
    "The division went on to the Marne counter-attack, Saint-Mihiel and the Meuse-Argonne. Its artillery stayed in the line at the end of October, after its own infantry had been relieved, to help open the last American attack. Corporal DuPont Lamotte Wolf, one of the men who had sailed with the battery in 1917, was killed by a shell on 31 October, eleven days before the end.",
    "At the Armistice the battery was at the front near Sedan. The Maryland Historical Magazine named six men who did not come home: Potts, Wolf, Corporal J. Blankford, Private Harry P. Cushen, Private Franklin A. Landram and Electrician George Clark.",
    { events: ["saint-mihiel", "meuse-argonne", "armistice"] },
    { h: "Occupation, and home" },
    "The Rainbow Division marched into Germany with the army of occupation. The battery was billeted at Kreuzberg, in the valley of the Ahr, where a Signal Corps photographer took pictures of its officers, of a lieutenant reading out the order to go home, and of the battery crossing the town's bridge on its way. It was back in the United States in April 1919.",
    { gallery: [
      { src: "maryland-117th-officers-1919.jpg", alt: "Five officers in long coats stand in a row in front of a stone wall, with a dog sitting in front of the man in the middle", caption: "Officers of the battery at Kreuzberg in early 1919. From the left, as the card spells them: Lieutenants O. B. Morrow, H. H. Hundley, C. L. Michael, F. F. Reade and H. C. Gersumky.", credit: "Sgt. E. G. Hamlin, US Army Signal Corps, National Archives", rights: "Unrestricted use, as a work of the US Army", url: "https://catalog.archives.gov/id/86698730" },
      { src: "maryland-117th-going-home-1919.jpg", alt: "A long line of soldiers in overcoats listens on a field while an officer reads from a sheet of paper", caption: "Lieutenant Michael reads out the order that the battery is going home.", credit: "Sgt. E. G. Hamlin, US Army Signal Corps, National Archives", rights: "Unrestricted use, as a work of the US Army", url: "https://catalog.archives.gov/id/86698734" },
      { src: "maryland-117th-kreuzberg-1919.jpg", alt: "A stone bridge over a river below a hill with a castle, with a column of small figures on the road behind the wall", caption: "The battery crosses the bridge at Kreuzberg on its way to the port.", credit: "Sgt. E. G. Hamlin, US Army Signal Corps, National Archives", rights: "Unrestricted use, as a work of the US Army", url: "https://catalog.archives.gov/id/86698732" }
    ] },
    { h: "The men who led it" },
    { table: [
      ["Commander", "What is known"],
      ["Captain Robert J. Gill", "Took the battery to France and led it until the summer of 1918. Ended the war as a lieutenant colonel"],
      ["Captain Richard Carson", "Named as a later commander in the Maryland Manual"],
      ["Lieutenant J. Woodall Greene", "In command as a first lieutenant in Tompkins's list of the division's later officers"],
      ["Captain Lee V. McCabe", "Named as a later commander in the Maryland Manual"]
    ] },
    { h: "From a mortar pit to Nuremberg" },
    "Gill went back to the law in Baltimore and returned to the army in 1942. By the end of the Second World War he was in charge of the American army's prisoners of war in Europe. In 1945 Justice Robert H. Jackson, the chief American prosecutor, made him his executive officer for the trial of the Nazi leaders at Nuremberg, and he became a brigadier general.",
    { events: ["nuremberg-opens"] },
    { h: "What is left today" },
    "Henry D. Stansbury wrote the battery's history, which was printed in Baltimore in 1942. Two heavy trench mortars that stood for years as a memorial in the city's Medal of Honor Park were taken away by the Maryland National Guard in July 2018 to be restored and preserved."
  ],
  sources: ["md-manual-1921", "tompkins-rainbow", "mhm-1920", "md-roster-1917", "md-guard-history", "military-times-117th", "stars-stripes-1918", "valor-fanning", "valor-greer", "army-rainbow-champagne", "acj-wolf", "mcdaniel-gill", "mcdaniel-gill-blog", "nara-46279", "nara-46281", "dvids-117th", "iwm-stansbury", "wiki-42nd", "wiki-58mm", "wiki-newton"],
  uncertain: "The photo was matched to a colorized copy published by Military Times, whose caption names the battery. The original has not been found in the National Archives catalog yet, but other Signal Corps pictures taken at Badonviller on 7 March 1918 carry captions in the same words. They date the raid to 4 March, but Tompkins and Fanning's award both give 5 March, which is used here. The number of bombs and tanks on 15 July comes from Tompkins alone, who wrote as an admirer of the division. The cards of the pictures from Kreuzberg are dated 1-3-19, which the archives read as 3 January 1919. The order to go home, and the arrival of the prints on 28 March, fit 1 March better. The Maryland National Guard says that the battery used the two memorial mortars, of the 6-inch Newton-Stokes type, in France. Another account doubts that American units fired that type in battle.",
  note: "Stansbury's 1942 book is the fullest account of the battery and could not be opened for this page. It is the best place to look for the full list of men and the losses."
},
{
  id: "russian-revolution-account", title: "The Russian Revolution: a detailed account", era: "ww1", topic: "The Russian Revolution",
  intro: "In eight months of 1917 Russia went from an emperor to a republic to a communist state. The war made it possible.",
  five: {
    who: "Tsar Nicholas II, Alexander Kerensky's Provisional Government, and the Bolsheviks of Vladimir Lenin and Leon Trotsky.",
    when: "March to November 1917. The civil war that followed ended in 1922.",
    what: "One revolution brought down the tsar. A second, eight months later, brought the Bolsheviks to power.",
    why: "War losses, hunger and distrust of the tsar destroyed his rule. The Provisional Government then stayed in the war and told the peasants to wait for land.",
    after: "Russia left the war and fell into a civil war with between 7 and 12 million casualties. Fear of communism later helped Mussolini and Hitler to win support." },
  faces: { "Nicholas": "nicholas-ii", "Alexei": "alexei" },
  body: [
    "Russia had two revolutions in 1917. The first, in March, brought down the tsar. The second, in November, brought the Bolsheviks to power. A civil war followed that killed far more people than either revolution.",
    "Russia still used the old Julian calendar, which ran 13 days behind the rest of Europe. That is why the March revolution is called the February Revolution, and the November one the October Revolution. The dates here are in the modern calendar.",
    { h: "An empire under strain" },
    "Tsar Nicholas II came to the throne in 1894 and believed that God had given him the duty to rule alone. His reign started badly. At a public feast for his coronation in May 1896, on Khodynka Field in Moscow, a crush in the crowd killed about 1,389 people.",
    "In 1904 Russia went to war with Japan and lost. In January 1905, in the middle of that war, the priest Georgy Gapon led thousands of workers through St. Petersburg to ask the tsar for an eight-hour day, fair wages and a vote. Soldiers fired on them. The day is remembered as Bloody Sunday, and it broke the old belief that the tsar was the people's protector.",
    "Strikes spread across the empire. In October 1905 Nicholas promised civil rights and an elected parliament, the Duma. He kept the power to block its laws and to dissolve it, and he used that power in 1906 and 1907.",
    { events: ["bloody-sunday"] },
    { h: "War, hunger and Rasputin" },
    "The First World War cost Russia more than it could bear. By early 1917 its armies had suffered about nine million casualties, counting the dead, wounded, captured and missing. In the cities prices rose, and bread and fuel ran short because the railways could not cope.",
    "In September 1915 Nicholas took command of the army himself. From then on people blamed him for every defeat. He was also away from the capital, now renamed Petrograd, and he left much of the government to his wife, Empress Alexandra. She was German by birth, and many Russians wrongly believed that she was a traitor.",
    "The empress trusted Grigori Rasputin, a Siberian holy man who seemed able to help her son Alexei. The boy had haemophilia, an illness that stops blood from clotting. The family kept the illness secret, so the public could not understand why Rasputin was at court. His influence over who became a minister was a scandal. On 30 December 1916 Prince Felix Yusupov and other nobles murdered him, hoping to save the monarchy. It was too late for that.",
    { events: ["tannenberg", "brusilov", "rasputin-murder"] },
    { h: "The February Revolution" },
    { table: [
      ["Date in 1917", "What happened in Petrograd"],
      ["8 March", "On International Women's Day, women protesting about bread went from factory to factory calling the workers out."],
      ["9 March", "Nearly 200,000 people filled the streets."],
      ["10 March", "Almost all industry stopped. Nicholas, at army headquarters, ordered the crowds dispersed with rifle fire."],
      ["11 March", "Troops fired on the crowds. One company of a guards regiment mutinied."],
      ["12 March", "The mutiny spread through the garrison. The Duma set up a committee to take charge, and workers and soldiers formed the Petrograd Soviet, or council."],
      ["15 March", "Nicholas gave up the throne for himself and his son, and named his brother Michael."],
      ["16 March", "Grand Duke Michael would not take the throne unless an elected assembly offered it. More than 300 years of Romanov rule were over."]
    ] },
    "Nicholas had tried to return to the capital, but railway workers blocked his train. At Pskov he learned that his own generals wanted him to go, and he signed. More than 1,300 people were killed in Petrograd in those days.",
    { events: ["february-revolution"] },
    { h: "Two governments at once" },
    "Prince Georgy Lvov led a new Provisional Government, which was meant to rule until an assembly could be elected. The Petrograd Soviet had no official power, but soldiers and workers obeyed it. Its Order No. 1 told soldiers to follow military orders only if they did not conflict with its own.",
    "The government brought in new freedoms. It also made two choices that ruined it. It stayed in the war, and it told peasants to wait for land.",
    "In April Vladimir Lenin came home from exile in Switzerland. Germany let him cross its territory by train because it hoped that he would weaken Russia. He demanded that all power go to the soviets, and his Bolsheviks promised peace, land and bread.",
    { h: "A summer of crises" },
    "In July armed soldiers and workers marched in Petrograd to demand power for the soviets. Troops fired on them, and possibly several hundred people died. The photograph at the top of this page shows that moment. The government called Lenin a German agent, and he fled to Finland. Alexander Kerensky became prime minister.",
    "In September the army's commander, Lavr Kornilov, sent troops towards the capital. Kerensky called it a coup and asked the Soviet for help. Railway workers stopped the trains, Bolsheviks were let out of prison, and workers were given rifles. Kornilov was arrested without a battle. The Bolsheviks now looked like the defenders of the revolution, and they kept the guns.",
    { events: ["july-days", "kornilov-affair"] },
    { h: "The October Revolution" },
    "Leon Trotsky, who now chaired the Petrograd Soviet, organized the rising through its Military Revolutionary Committee. On 6 and 7 November its men took the bridges, the telegraph and the main public buildings, and met little resistance. Kerensky left the city by car to look for loyal troops.",
    "The government's last ministers sat in the Winter Palace. The cruiser Aurora fired a blank shot in the evening, and at about 2 a.m. on 8 November the Bolsheviks arrested the ministers. Soviet films later showed a great storming of the palace. In fact there was very little fighting there. In Moscow it took a week of street battles.",
    "The same day Lenin's new government issued two decrees. One called for peace, and the other handed the landlords' land to the peasants.",
    { events: ["october-revolution"] },
    { h: "The end of democracy" },
    "The Bolsheviks allowed the promised election to go ahead, and lost it. The Socialist Revolutionaries, who had the peasants' support, won 370 seats to the Bolsheviks' 175. The Constituent Assembly met on 18 January 1918. The Bolsheviks shut it down the next day, and soldiers fired on people who marched to support it.",
    "In March 1918 Russia left the war. The Treaty of Brest-Litovsk gave up Ukraine, Poland, Finland and the Baltic lands.",
    { events: ["constituent-assembly", "brest-litovsk"] },
    { h: "Civil war and terror" },
    "Enemies of the Bolsheviks, or Reds, formed armies known as the Whites. They ranged from monarchists to moderate socialists, and never agreed on a plan. In May 1918 the Czechoslovak Legion, soldiers who had been trying to leave Russia by rail, rose against the Bolsheviks and took much of the Trans-Siberian Railway. Their advance on Yekaterinburg sealed the fate of the tsar's family.",
    "Trotsky built the Red Army into a force that won the war. In Siberia Admiral Alexander Kolchak claimed to be ruler of all Russia, until he was captured and shot in February 1920. Britain, France, the United States and Japan sent troops, but not enough to change the result.",
    "Both sides murdered prisoners and civilians. After Lenin was shot and wounded in August 1918, the secret police, the Cheka, began the campaign known as the Red Terror. By the time the fighting ended in 1922, between 7 and 12 million people had become casualties, and most of them were civilians. Hunger and disease killed many.",
    { events: ["russian-civil-war", "romanov-murder"] },
    { h: "Why it matters to both world wars" },
    { list: [
      "Germany could move troops west for its last offensives in the spring of 1918.",
      "Fear of communism helped Mussolini and Hitler to win support.",
      "Soviet Russia was left out of the peace talks at Versailles. It and Germany, both outsiders, found reasons to deal with each other.",
      "In 1939 Joseph Stalin, who rose in the party that Lenin built, made the pact with Hitler that divided eastern Europe."
    ] },
    { events: ["spring-offensive", "versailles", "march-on-rome", "nazi-soviet-pact"] },
    "What happened to the tsar and his family has its own account: The last tsar and his family."
  ],
  uncertain: "Numbers for 1917 and the civil war are estimates. Counts of the dead in the February Revolution run from about 1,300 to 1,443. For Bloody Sunday the official figure was about 96 dead, and other estimates are much higher. Nobody made a reliable count of the July Days. Historians still argue about whether Kornilov planned a coup or had misunderstood Kerensky. Most details here were checked against Wikipedia and the Imperial War Museums. The last section, on the links to the Second World War, is a summary from general knowledge.",
  sources: ["iwm-february", "wwi-russia", "brest", "wiki-february", "wiki-october", "wiki-july-days", "wiki-kornilov-affair", "wiki-constituent", "wiki-civil-war", "wiki-bloody-sunday", "wiki-nicholas", "wiki-rasputin"],
  photo: { src: "russian-revolution.jpg", alt: "People running and lying flat on a wide city street as shots are fired",
    caption: "Nevsky Prospect, Petrograd, 17 July 1917, just after troops opened fire on demonstrators.",
    credit: "Viktor Bulla", url: "https://commons.wikimedia.org/wiki/File:19170704_Riot_on_Nevsky_prosp_Petrograd.jpg" }

},
{
  id: "last-tsar-account", title: "The last tsar and his family: captivity, murder and burial", era: "ww1", topic: "The murder of the Romanovs",
  intro: "Nicholas II, his wife and their five children were prisoners for 16 months. It took nearly 90 years to find them all, and two of them are still not buried.",
  five: {
    who: "Nicholas II, Empress Alexandra, their five children and four people who stayed with them. Yakov Yurovsky led the killers.",
    when: "Arrested in March 1917 and shot in the early hours of 17 July 1918.",
    what: "The family was held at Tsarskoye Selo, in Tobolsk and in Yekaterinburg, and was then murdered in a cellar.",
    why: "White and Czechoslovak troops were closing in, and the Ural Bolsheviks feared that the tsar would be freed. Whether Moscow gave the order is still argued over.",
    after: "The Bolsheviks hid the bodies and lied about the deaths. The graves were found in 1979 and 2007. Two of the children are still not buried with the others." },
  faces: { "Nicholas": "nicholas-ii", "Alexandra": "alexandra", "Alexei": "alexei", "Maria": "maria", "Maria Feodorovna": "maria-feodorovna", "Anastasia": "anastasia" },
  body: [
    "In the early hours of 17 July 1918, in a cellar in the Ural city of Yekaterinburg, Tsar Nicholas II, his wife, their five children and four people who had stayed with them were shot. The Bolsheviks admitted one death out of eleven and hid the bodies. This page follows the family from the throne to the grave, and the long search that came after.",
    { h: "The family" },
    { table: [
      ["Who", "Age in July 1918", "About them"],
      ["Tsar Nicholas II", "50", "Emperor from 1894 to 1917. Devoted to his family, and badly suited to ruling."],
      ["Empress Alexandra", "46", "Born a princess of Hesse in Germany, and a granddaughter of Queen Victoria."],
      ["Grand Duchess Olga", "22", "The eldest child."],
      ["Grand Duchess Tatiana", "21", "She and Olga were known as the \"Big Pair\"."],
      ["Grand Duchess Maria", "19", "She went ahead to Yekaterinburg with her parents."],
      ["Grand Duchess Anastasia", "17", "She and Maria, the \"Little Pair\", visited wounded soldiers in a hospital during the war."],
      ["Tsarevich Alexei", "13", "The heir. He had haemophilia, and any injury could kill him."]
    ] },
    { h: "Under arrest at home" },
    "Nicholas gave up the throne on 15 March 1917. On 21 March General Lavr Kornilov told Alexandra at the Alexander Palace, in Tsarskoye Selo near the capital, that she was under arrest. Nicholas joined her the next day. The children were ill with measles.",
    "For five months the family lived there under guard. They could walk in part of the park at set times. They dug a vegetable garden, and the former tsar sawed wood and shovelled snow while soldiers watched.",
    { events: ["february-revolution"] },
    { h: "The offer from Britain" },
    "Nicholas and King George V of Britain were first cousins and looked very alike. On 22 March 1917 the British government offered the family a home for the length of the war. Then the king had second thoughts. On 6 April his private secretary wrote to the foreign secretary that the former emperor's presence \"would be strongly resented by the public\" and would compromise the king and queen. The offer was dropped.",
    "The British ambassador later wrote that the offer had never been withdrawn. His daughter said that he had been made to hide the truth. Nobody can say if the family would have got out in time.",
    { h: "Siberia" },
    "After the riots of July 1917 Alexander Kerensky decided to move the family far from the capital. They left on the morning of 14 August by train, went on by river steamer, and reached the Siberian town of Tobolsk on 19 August. On 26 August they moved into the former governor's house.",
    "Life there was dull but bearable at first. Their tutor, Pierre Gilliard, went on giving lessons. Nicholas sawed logs, and there was tea at five. After the Bolsheviks took power, things grew harsher. From 1 March 1918 the family lived on soldiers' rations, and ten servants had to go. Gilliard noted that butter and coffee disappeared from the table.",
    { events: ["romanovs-to-siberia", "october-revolution"] },
    { h: "The House of Special Purpose" },
    "In April 1918 a commissar named Vasily Yakovlev came from Moscow to take Nicholas away. Alexei was too ill to move, so Alexandra had to choose between her husband and her son. She went with Nicholas, and Maria went with them. They crossed the thawing country in carts to the railway at Tyumen.",
    "Yakovlev may have meant to take them to Moscow, where some leaders wanted to put Nicholas on trial. The Bolsheviks of the Urals stopped the train near Omsk. After telegrams to Moscow it was sent to Yekaterinburg, one of the most hostile cities in Russia. They arrived on 30 April. The other four children followed on 23 May.",
    "They were kept in a house taken from an engineer, Nikolai Ipatiev. The Bolsheviks called it the House of Special Purpose. The windows were painted white so that nobody could see in or out, and a tall double fence was built around it. About 300 men guarded it in shifts. Guards drank, sang and stole from the family's belongings.",
    "In late June secret letters in French reached the family. They seemed to come from an officer who was planning a rescue. The secret police had written them, and the family's careful replies were later used as proof of a plot.",
    "On 4 July Yakov Yurovsky of the secret police took over the house and replaced the inside guards. A priest who came to hold a service on 14 July was among the last outsiders to see them alive. The next day four women came to wash the floors, and were told not to speak to the family.",
    { events: ["romanovs-yekaterinburg"] },
    { h: "Who gave the order?" },
    "In July 1918 White and Czechoslovak troops were closing in on Yekaterinburg. The Ural Bolsheviks feared that the tsar would be freed. One of their leaders, Filipp Goloshchyokin, went to Moscow early that month to discuss what to do. On 14 July the Ural leaders decided that they could not wait for a trial, and they reported this to Moscow.",
    "Whether Moscow ordered the murders is still argued over.",
    { list: [
      "For: Leon Trotsky wrote in his diary that Yakov Sverdlov, the Soviet head of state, told him \"We decided it here\", and that Lenin did not want to leave the Whites \"a live banner\" to rally around.",
      "For: Yurovsky said that approval from Moscow had arrived on the evening of 16 July.",
      "Against: no written order from Lenin or Sverdlov has been found, and Russian investigators said so again in 2011. A telegram asking for approval was sent, but no reply to it is known.",
      "Either way, Lenin and Sverdlov approved of the killing afterwards, and they knew that the public was being lied to."
    ] },
    { h: "The night of 16 to 17 July" },
    "This account rests mainly on what the killers wrote and said later, and on evidence from the scene. It is hard to read.",
    "Yurovsky sent the kitchen boy away that evening. After midnight he woke the doctor, Eugene Botkin, and told him that there was unrest in the city and that everyone must move downstairs for their safety. The family took some time to dress. At about 2 a.m. they walked down to a small, empty cellar room. Alexandra asked for chairs. She sat on one, and Alexei, who could not walk, on another.",
    "Then the armed men came in. Yurovsky read out that the Ural Executive Committee had decided to shoot them. Nicholas turned and said, \"What? What?\" Yurovsky repeated it, and the shooting began. Nicholas died at once.",
    "Most of the others did not. The daughters had sewn diamonds and other jewels into their clothes, and bullets glanced off them. The room filled with smoke. The men went back in with bayonets and pistols, and it was perhaps 20 minutes before everyone was dead.",
    { gallery: [
      { src: "ipatiev-cellar-1919.jpg", alt: "An empty cellar room with striped wallpaper, a double door, and a wall torn open down to the laths, with plaster on the floor", caption: "The cellar room in the Ipatiev House, photographed in 1918 or 1919. Investigators tore open the wall to look for bullets.", credit: "unknown photographer, State Archive of the Russian Federation", url: "https://commons.wikimedia.org/wiki/File:Ipatyev_house_basement.jpg" },
      { src: "romanov-execution-painting.jpg", alt: "Painting of armed men firing at the tsar, who sinks down holding his son, while the others press against the wall", caption: "An artist's idea of the shooting, not a photograph. No photograph of that night is known. It was made in France a few years later, before the killers' own accounts were known.", label: "Picture", credit: "S. Sarmat, for Histoire des Soviets by Henri de Weindel, about 1922 to 1924", rights: "Public domain in the United States", url: "https://www.meisterdrucke.us/fine-art-prints/S.-Sarmat/362760/Execution-of-Tsar-Nicholas-II-and-his-Family-at-Yekaterinburg,-17th-July-1918,-from-Histoire-des-Soviets-by-H.-de-Weindel,-1923-24.html" }
    ] },
    { table: [
      ["Killed with the family", "Age", "Who they were"],
      ["Eugene Botkin", "53", "The family's doctor. In a last unfinished letter he wrote that he was already \"dead\" to his own children, because he had chosen to stay with his patients."],
      ["Anna Demidova", "40", "The empress's maid. She survived the first shots and was killed with bayonets."],
      ["Alexei Trupp", "62", "The footman, a Latvian Catholic."],
      ["Ivan Kharitonov", "48", "The cook."]
    ] },
    "The family's dogs were killed too, except for Alexei's spaniel, Joy. A British officer is said to have taken it to England, where it lived near Windsor.",
    { events: ["romanov-murder"] },
    { h: "Hiding the bodies" },
    "A truck took the bodies about nine miles into the forest near the village of Koptyaki. At a place called the Four Brothers the men stripped them, burned the clothes and found the jewels, about 18 pounds of them. They dropped the bodies down a mine shaft and threw in grenades. The shaft was less than ten feet deep, and it did not collapse.",
    "By morning people in the city were already talking about the place, so Yurovsky went back the next night to move the bodies to deeper mines. The truck stuck fast in the mud on the forest road. Early on 19 July the men dug a pit there, poured acid on the bodies, and covered them with earth and railway sleepers.",
    "They burned two of the bodies apart from the others and buried what was left nearby. Yurovsky hoped that if anyone found a grave with nine bodies, they would not connect it with a group of eleven. For decades it worked.",
    { h: "The lie" },
    "On 16 July, hours before the murders, Lenin answered a Danish newspaper that had asked about rumours: \"Rumor not true. Ex-tsar safe.\" On 19 July the government paper Izvestiya announced that Nicholas had been shot because Czechoslovak troops were near. It said that his wife and son had been sent to a safe place.",
    "Soviet officials kept up the story for years. The truth came out abroad, when the White investigator's report was published in 1924. In 1926 a Soviet textbook largely accepted it, but the report itself was later banned.",
    { h: "The rest of the Romanovs" },
    { table: [
      ["Date", "Who", "What happened"],
      ["Night of 12 to 13 June 1918", "Grand Duke Michael, the tsar's brother", "Taken from his hotel in Perm with his secretary and shot in the woods. Their bodies have never been found."],
      ["18 July 1918", "Grand Duchess Elizabeth, the empress's sister, and five other Romanovs", "Taken to a mine near Alapayevsk. One was shot, and the others were thrown in alive, with grenades after them. A nun and a secretary died with them."],
      ["January 1919", "Four grand dukes", "Shot in the Peter and Paul Fortress in Petrograd."]
    ] },
    "In all, 18 members of the family were killed. Others escaped. In April 1919 King George V sent the warship HMS Marlborough to the Crimea for his aunt, the tsar's mother, Maria Feodorovna. She never accepted that her sons were dead. \"Nobody saw Nicky killed,\" she wrote.",
    { events: ["alapayevsk"] },
    { h: "The first investigation" },
    "White troops took Yekaterinburg on 25 July 1918, eight days too late. They found an empty house, with bullet marks in the cellar. In February 1919 Admiral Alexander Kolchak gave the case to a careful investigator, Nikolai Sokolov.",
    "At the Four Brothers mine Sokolov found jewels, scraps of clothing, bone fragments and the body of Anastasia's little dog. He decided that all eleven bodies had been burned there. He had missed the grave on the road. When the Red Army came back in July 1919 he fled with his files and a box of relics. His book was published in Paris in 1924, the year he died. The box is kept in a Russian church in Brussels.",
    { h: "Anastasia and the impostors" },
    "With no bodies and an official lie, rumours of survivors spread. Many people claimed to be one of the children. The most famous was a woman pulled from a Berlin canal in 1920, who later called herself Anna Anderson. She said that she was Anastasia, and her case went through the German courts from 1938 to 1970 without a clear answer.",
    "She died in 1984. In the 1990s tests on a tissue sample kept by a hospital showed that she was not related to the Romanovs. They matched the family of Franziska Schanzkowska, a Polish factory worker who had vanished in Berlin in 1920.",
    { h: "Finding the graves" },
    { table: [
      ["Year", "What happened"],
      ["1977", "The Soviet leadership had the Ipatiev House torn down, saying that it had no real historical importance. The local party chief who carried out the order was Boris Yeltsin."],
      ["1979", "Alexander Avdonin, a geologist, and Geli Ryabov, a film writer, secretly dug on the forest road and found skulls. They put them back the next year and kept quiet."],
      ["1989", "Ryabov made the discovery public."],
      ["1991", "The grave was officially opened. It held nine skeletons. Alexei and one of his sisters were missing."],
      ["1993", "DNA matched the bones to living relatives. One of them was Prince Philip, whose grandmother was Alexandra's sister."],
      ["2007", "On 29 July volunteers found the last two about 230 feet away, as 44 pieces of bone and teeth."],
      ["2009", "An international study confirmed them as Alexei and a sister. It concluded that nobody in the family had survived."],
      ["2015 to 2020", "At the request of the Orthodox Church, Russia reopened the case and took new samples from Nicholas, Alexandra and the tomb of his father. After 37 expert reports it confirmed the result again."]
    ] },
    { h: "The burial" },
    "On 17 July 1998, exactly 80 years after the murders, Nicholas, Alexandra, three daughters and the four who died with them were buried in the Peter and Paul Cathedral in St. Petersburg, where the tsars lie.",
    "Boris Yeltsin, now president of Russia, decided to come at the last moment. \"We are all guilty,\" he said. He called the killing one of the most shameful pages in Russian history. The head of the Orthodox Church stayed away, because the Church doubted that the bones were real.",
    { h: "Saints" },
    "The Orthodox Church outside Russia declared the family saints in 1981. The Church in Moscow followed in August 2000. It called them \"passion bearers\", people who met death with Christian patience, and made clear that it was not praising Nicholas as a ruler. Dr. Botkin was made a saint in 2016.",
    "The Church on the Blood, finished in 2003, stands where the house was. In 2008 Russia's Supreme Court ruled that the family had been victims of political repression. At the centenary in 2018 about 100,000 people walked in procession through the night.",
    { h: "Two still waiting" },
    "Alexei and the sister found with him, usually said to be Maria, have never been buried with the others. Since December 2015 their remains have been kept in the Novospassky Monastery in Moscow. The state says that the bones are genuine, and in 2022 a commission of the Church agreed. The council of bishops that was to decide has been postponed again and again. As of September 2026 there was still no decision."
  ],
  uncertain: "The killers left several accounts, and they disagree about times, about who fired, and about how many shooters there were. Yurovsky himself gave different versions. DNA cannot show which daughter was in the second grave, because no separate sample from Maria or Anastasia exists. Russian experts say Maria, while some American experts thought that it was Anastasia. Some websites say that Alexei and his sister have already been buried with their parents, but recent reports say that they have not. A claim that the murders were a Jewish ritual was spread by antisemites after 1918 and raised again in 2017. Historians reject it, and there is no evidence for it. Many details of the captivity and the murders were checked only against Wikipedia, which draws on several histories.",
  sources: ["wiki-romanov-murder", "yurovsky-note", "prlib-execution", "na-uk-asylum", "rbth-george", "gilliard-xix", "telberg", "wiki-nicholas", "wiki-yakovlev", "wiki-ipatiev", "sokolov-alapayevsk", "ur-romanovs", "tsarn-sokolov", "smith-czar", "history-coverup", "wiki-anderson", "coble-2009", "smith-dna", "mt-2020", "rferl-burial", "it-burial", "it-yeltsin", "wiki-canonization", "ortho-2022", "meduza-romanovs", "tsarn-2026"],
  photo: { src: "romanov-family.jpg", alt: "Formal portrait of the tsar, the empress, four daughters in white dresses and a young son in a sailor suit",
    caption: "The family in 1913. From left: Olga, Maria, Nicholas II, Alexandra, Anastasia, Alexei and Tatiana.",
    credit: "Boasson and Eggler", url: "https://commons.wikimedia.org/wiki/File:Russian_Imperial_Family_1913.jpg" }

},
{
  id: "birth-of-the-nazi-party", title: "The birth of the Nazi Party", era: "peace", topic: "The birth of the Nazi Party",
  intro: "It began in January 1919 with a locksmith, a journalist and a few dozen members. Less than five years later it had 55,000 members and tried to overthrow the government.",
  five: {
    who: "Anton Drexler and Karl Harrer, who founded the party, and Hitler, who took it over.",
    when: "5 January 1919 to November 1923.",
    what: "A group of 20 to 40 people in Munich became the Nazi Party, with one leader and about 55,000 members.",
    why: "Germany had just lost a war, and Munich had been through revolution and bloodshed. The far right blamed Jews for it all, falsely, and found a ready audience.",
    after: "Hitler tried to seize power in November 1923 and failed. He founded the party again in 1925, and it stayed on the fringe until the Depression." },
  photo: { src: "hofbrauhaus-hall.jpg", alt: "A large beer hall with a painted barrel vault and long rows of wooden tables and chairs, empty of people",
    caption: "The festival hall of the Hofbräuhaus in Munich, on a postcard from about 1900. The party announced its programme here on 24 February 1920.",
    credit: "Postcard by K. Sanguinetti, Munich, Zeno.org", url: "https://commons.wikimedia.org/wiki/File:M%C3%BCnchen,_Bayern_-_Hofbr%C3%A4uhaus,_Festsaal_(Zeno_Ansichtskarten).jpg" },
  body: [
    "Hitler did not found the Nazi Party. He joined a tiny group that already existed, became its best-known speaker, and then took it over. It could grow because Germany had just lost a war, and because Munich in 1919 was one of the angriest cities in the country.",
    { h: "Munich after the war" },
    "In November 1918 revolution swept away the German monarchies. In Munich the socialist Kurt Eisner proclaimed a republic in Bavaria. On 21 February 1919 a nationalist shot him dead in the street.",
    "In April radicals declared a soviet republic in Munich, on the Russian model. It lasted less than a month. Volunteer units called Freikorps, many of them raised by Franz Ritter von Epp, took the city between 1 and 3 May. More than 600 people died in the fighting. Before the end, ten hostages held by the revolutionaries were shot. The Freikorps killed 335 civilians in reprisals.",
    "Eisner and several other leaders of the left came from Jewish families. The far right blamed Jews for the revolution, for the defeat and for the peace treaty. All of this was false, but it found a ready audience in Munich.",
    { events: ["armistice", "october-revolution", "versailles"] },
    { h: "A locksmith and a journalist" },
    "Anton Drexler worked in Munich's railway workshops. He had been judged unfit for the army, and in March 1918 he set up a committee of workers who supported the war. That autumn Karl Harrer, a newspaper journalist, helped him start a small discussion group, the Political Workers' Circle.",
    "Harrer belonged to the Thule Society, a secret club founded by Rudolf von Sebottendorf. It mixed myths about an ancient Germanic race with hatred of Jews and of the republic, and a swastika was part of its emblem. The society wanted to reach the workers, and Harrer was its go-between.",
    "On 5 January 1919 Drexler and Harrer founded the German Workers' Party in Munich. In German it was the Deutsche Arbeiterpartei, or DAP. It had between 20 and 40 members, many of them Drexler's workmates from the railway. Harrer held the title of national chairman.",
    { events: ["dap-founded"] },
    { h: "The army sends an informant" },
    "Hitler came back to Munich in late November 1918 and stayed in the army, which paid him. Captain Karl Mayr ran a section there that taught soldiers to oppose the revolution and kept watch on political groups. He sent Hitler on a course at the university in June 1919, and used him as an informant and a speaker. Officers noticed that he could hold an audience.",
    "On 12 September 1919 Hitler went to a meeting of the German Workers' Party in the Sterneckerbräu beer hall. When a professor argued that Bavaria should break away from Germany, Hitler attacked him so fiercely that Drexler took notice. Drexler gave him a pamphlet and asked him to come back. Hitler joined a few days later.",
    "On 16 September, at Mayr's request, he answered a soldier's question about the Jews. It is his first known political statement on the subject. He wrote that antisemitism must lead to \"the systematic legal combating and removal of the rights of the Jew\", and that its final aim must be \"the uncompromising removal of the Jews altogether\".",
    { events: ["hitler-joins-dap"] },
    { h: "24 February 1920" },
    "Harrer wanted to keep the party small and half secret. Hitler wanted crowds. Hitler won, and Harrer left the party early in 1920.",
    "On 24 February 1920 the party held its first mass meeting, in the festival hall of the Hofbräuhaus. About 2,000 people came, some of them opponents. The first speaker was a doctor known for his antisemitic views. Then Hitler read out a programme of 25 points that he and Drexler had worked on over the winter.",
    "The party also took a new name: Nationalsozialistische Deutsche Arbeiterpartei, the National Socialist German Workers' Party, or NSDAP. Opponents called its members \"Nazis\", a short form that was also an old joke name for a clumsy peasant.",
    { events: ["nazi-party-named"] },
    { h: "What the 25 points said" },
    { table: [
      ["Point", "Demand"],
      ["1 to 3", "One Greater Germany for all Germans, an end to the Treaty of Versailles, and land and colonies to settle."],
      ["4 to 8", "Only people \"of German blood\" could be citizens. \"No Jew may be a member of the nation.\" Non-citizens could be expelled, and immigration would stop."],
      ["11 to 14", "An end to income from interest, seizure of war profits, state ownership of trusts, and a share of big companies' profits."],
      ["15 to 21", "Better pensions, help for small shops, land reform, and changes to law, schools and health."],
      ["22 to 23", "A national army, and a press with no Jewish editors or writers."],
      ["24 to 25", "Freedom of religion only where it did not offend \"the Germanic race\", and a strong central government."]
    ] },
    "Gottfried Feder, an engineer with odd ideas about money, supplied the attack on interest. The party called the programme unchangeable. Once in power it ignored most of the economic promises. It kept the ones about Jews, land and Versailles. The Nuremberg Laws of 1935 turned point 4 into law.",
    { events: ["versailles", "nuremberg-laws"] },
    { h: "Was it socialist?" },
    "The name and some of the points borrowed from the left on purpose, to win over workers. But the party hated Marxism, the Social Democrats and the trade unions, and it put race above class. Most of its early members were not factory workers. They came mainly from the lower middle class of the towns: clerks, shopkeepers, craftsmen and minor officials.",
    { h: "Flag, newspaper and fists" },
    { list: [
      "The flag. In 1920 the party adopted the swastika. Other nationalist groups were already using it. Hitler claimed the design of the flag, a black swastika in a white disc on red. He used the colours of the old empire.",
      "The newspaper. In December 1920 the party bought the Völkischer Beobachter, a debt-ridden weekly that had belonged to the Thule Society. The price is given as 60,000 marks. Dietrich Eckart, a writer who had become Hitler's mentor, raised money for it with help from Epp and army funds.",
      "The strong-arm squad. Emil Maurice led a group that threw hecklers out of meetings. It was disguised for a time as a gymnastics and sports section. In the autumn of 1921 it became the Sturmabteilung, or storm detachment. Captain Ernst Röhm of the army helped it with men, contacts and weapons."
    ] },
    { h: "Hitler takes over" },
    "In the summer of 1921 other party leaders discussed a union with a group from Augsburg, against Hitler's will. He resigned on 11 July. He would return, he said, only as chairman with dictatorial powers. Drexler gave way.",
    "A special meeting on 29 July 1921 confirmed it, by 533 votes to 1 according to one account. Drexler was made honorary chairman and lost his influence. From then on the party was Hitler's.",
    { events: ["hitler-party-leader", "sa-founded", "march-on-rome"] },
    { h: "From a back room to a putsch" },
    { table: [
      ["When", "Members"],
      ["January 1919", "20 to 40"],
      ["Turn of 1919 to 1920", "195"],
      ["Summer 1920", "About 1,700"],
      ["1921", "About 3,000"],
      ["November 1923", "About 55,000"]
    ] },
    "The great leap came in 1923, when French and Belgian troops occupied the Ruhr and the currency collapsed. On 8 and 9 November Hitler tried to seize power in Munich and failed. The party was banned and he was sent to prison.",
    "He was released in December 1924, and in February 1925 he founded the party again. It stayed on the fringe, with 2.6 percent of the vote in 1928, until the Depression gave it a mass following.",
    { events: ["ruhr-hyperinflation", "beer-hall-putsch", "great-depression", "hitler-chancellor"] },
    { h: "What became of the founders" },
    { table: [
      ["Person", "Later life"],
      ["Anton Drexler", "Took no part in the putsch or in refounding the party. He was honoured in the 1930s but had no power. He died in 1942."],
      ["Karl Harrer", "Left in 1920 and died in 1926, aged 35."],
      ["Dietrich Eckart", "Died in December 1923, weeks after the putsch."],
      ["Gottfried Feder", "Held a government post in 1933 and was dismissed in 1934. He died in 1941."],
      ["Ernst Röhm", "Built the SA into an army of millions. Hitler had him murdered in 1934."],
      ["Karl Mayr", "Turned against the Nazis and joined the Social Democrats. He died in Buchenwald concentration camp in 1945."]
    ] }
  ],
  sources: ["hlb-nsdap", "lemo-dap", "lemo-nsdap", "lemo-drexler", "lemo-hitler", "lemo-raete", "lemo-thule", "lemo-vb", "deuerlein-1959", "gemlich-letter", "ushmm-platform", "ushmm-swastika", "ushmm-rise", "wissen-program", "wiki-dap", "wiki-nsdap", "wiki-program", "wiki-sa", "wiki-thule", "wiki-vb"],
  uncertain: "Some accounts name Eckart and Feder as founders beside Drexler and Harrer. There is no evidence that Hitler ever went to a Thule Society meeting. He received membership number 555, but numbering began at about 500 to make the party look bigger, and his later claim to have been member number 7 was not true. He was the seventh member of its committee. Most sources date the new name to the meeting of 24 February 1920, and the U.S. Holocaust Memorial Museum puts it shortly afterwards. Sources also give different dates in 1921 for when the SA took its name.",
  note: "The quarrel with the professor, the vote of 533 to 1, the price of the newspaper and the origin of the word \"Nazi\" rest on Wikipedia only. The section on whether the party was socialist is partly a summary from general knowledge."
},
{
 "id": "ernst-rohm-account",
 "title": "Ernst Röhm and the Night of the Long Knives",
 "era": "peace",
 "topic": "Ernst Röhm",
 "intro": "He gave Hitler guns, contacts and an army of brown shirts. In the summer of 1934 Hitler had him shot in a prison cell, and then made a law that called it self-defence.",
 "five": {
  "who": "Ernst Röhm, chief of staff of the SA, and the men who brought him down: Hitler, Göring, Himmler, Heydrich and the leaders of the army.",
  "when": "28 November 1887 to 1 July 1934. The killings ran from 30 June to 2 July 1934.",
  "what": "A wounded army captain helped to make Hitler, built the SA into a force of about three million men, and was murdered with about ninety others.",
  "why": "Röhm wanted the SA to become the new German army. The generals would not have it, the SS wanted his place, and Hitler needed the generals more than he needed Röhm.",
  "after": "The killings were declared legal after the fact. The SA lost its power, the SS became independent, and the army swore an oath to Hitler in person."
 },
 "photo": {
  "src": "rohm-hess-1932.jpg",
  "alt": "Two men in long uniform coats and caps stand on the steps of a palace, with a servant in tails beside them",
  "caption": "Ernst Röhm, left, and Rudolf Hess on the steps of the president's palace in Berlin, about December 1932.",
  "credit": "Robert Sennecke agency, National Digital Archives of Poland",
  "url": "https://commons.wikimedia.org/wiki/File:3_1_0_17_12262_33680_Adolf_Hitler%E2%80%99s_deputy_Rudolf_Hess_and_SA_Chief_of_Staff_Ernst_R%C3%B6hm_on_the_stairs_of_the_Presidential_Palace_1932-12_(Robert_Sennecke)_Narodowe_Archiwum_Cyfrowe_PDM.jpg"
 },
 "body": [
  {
   "h": "A captain from Munich"
  },
  "Ernst Röhm was born in Munich on 28 November 1887, the youngest of three children of a railway official. He joined the 10th Bavarian Infantry Regiment as a cadet in 1906 and became a lieutenant in 1908.",
  "He went to war in August 1914 as a battalion adjutant. In September a wound tore up his face and left the scars that show in every later photograph. In June 1916 he was hit in the chest at Thiaumont, near Verdun. He won the Iron Cross, First Class, became a captain in 1917 and ended the war as a staff officer.",
  {
   "h": "The man with the guns"
  },
  "In the spring of 1919 he joined the volunteers of Franz Ritter von Epp, who helped to crush the soviet republic in Munich. The new army kept him on its staff there. The Treaty of Versailles limited German arms, so Röhm collected weapons from units that were going home, hid them, and supplied the private armies of the Bavarian right.",
  "That year he met Hitler and joined the German Workers' Party. He was a patron worth having. He opened doors to officers and politicians, and he helped with men, contacts and weapons for the party's strong-arm squad, which became the SA in 1921.",
  {
   "events": [
    "hitler-joins-dap",
    "nazi-party-named",
    "hitler-party-leader"
   ]
  },
  "In September 1923 he left the army. On 8 November, when Hitler tried to seize power from a beer hall, Röhm and his own force, the Reichskriegsflagge, occupied the army's headquarters in Munich and held it for about sixteen hours. The putsch collapsed the next day. A court found him guilty of high treason and gave him fifteen months, but let him go on probation on 1 April 1924.",
  {
   "gallery": [
    {
     "src": "rohm-putsch-trial-1924.jpg",
     "alt": "Four officers in uniform, two with swords, stand in a row in front of a building with guards behind them",
     "caption": "Defendants in the Hitler trial, Munich 1924. From left: Robert Wagner, Heinz Pernet, Wilhelm Brückner and Ernst Röhm.",
     "credit": "US National Archives, 242-HF-1012",
     "url": "https://commons.wikimedia.org/wiki/File:242-HF-1012_001_Hitler_Prozess_trial_Munich_1924_R_Wagner._H_Pernet,_W_Br%C3%BCckner._E_Roehm._US_National_Archives_NARA_(US_seized_WW2_enemy_property)_Unrestricted_No_known_copyright_Cropped.jpg",
     "license": "CC BY-SA 4.0"
    }
   ]
  },
  {
   "events": [
    "beer-hall-putsch"
   ]
  },
  {
   "h": "The quarrel with Hitler"
  },
  "While Hitler was in prison, Röhm sat briefly in the Reichstag and gathered the banned SA and similar groups in a new league, the Frontbann, of about 30,000 men. He wanted it to stand beside the party as a military force of its own. Hitler, back at the head of the party, wanted no force that he did not control. On 1 May 1925 Röhm resigned from everything.",
  "The next years were poor ones. He wrote his memoirs, and in 1928 he gave them a title that was meant as a boast: The Story of a High Traitor.",
  {"h": "Two years in Bolivia"},
  "In December 1928 Bolivian and Paraguayan troops clashed at a frontier fort in the Chaco, and Bolivia looked for officers in a hurry. Its army had long been trained by Germans. The best known was General Hans Kundt, who had first come in 1908 and was now on his way back. Röhm had about two days to pack. He reached La Paz with Kundt on 5 January 1929 as a lieutenant colonel on 1,000 bolivianos a month.",
  "The war that he had come for was already off, and he complained about it. He was set to learning Spanish and teaching at the military college, then worked in the general staff and inspected troops. A nineteen-year-old painter from Munich had come with him. He found the city lonely, and wrote to Heimsoth, a doctor in Berlin, about the kind of love that he missed there. Those letters would follow him home.",
  "He and Kundt did not get on. Röhm wanted more say than Kundt would give him, and was posted away from the capital. By 1930 he was chief of staff of the division at Oruro, on the high plain.",
  "On 25 June 1930 that division rose against President Hernando Siles. Cadets followed in La Paz, there was shooting in the streets, and within days a junta of officers held the country. Kundt had stood by the president. His house was sacked, and he hid in the German legation. Whether Röhm had a hand in it is disputed. Robert Brockmann, a Bolivian writer, argues that the division could not have moved without its chief of staff. Eleanor Hancock, Röhm's biographer, finds no credible evidence that he drove the coup, and says that the claim rests on a misreading of his politics in Germany.",
  "In September a telegram came from Hitler. Röhm left in the middle of October and was in Munich on 6 November.",
  {
   "h": "Chief of staff of the SA"
  },
  "In the autumn of 1930 the SA in Berlin mutinied against the party, and Hitler called him back. Röhm took over as chief of staff of the SA on 5 January 1931. Hitler kept the title of supreme leader for himself.",
  "The Depression sent him recruits by the hundred thousand: men without work, and old soldiers who had never settled. By the end of 1933, with other right-wing leagues absorbed, about three million men wore the brown shirt. The treaty army had 100,000.",
  "They were not a parade force. They broke up meetings, fought in the streets and beat and killed opponents. In 1933, when the Nazis had the police as well, the SA was let loose on Communists, Social Democrats, trade unionists and Jews, and ran prisons and camps of its own. The judges at Nuremberg later wrote of a reign of terror. Röhm commanded the men who carried it out.",
  {
   "gallery": [
    {
     "src": "rohm-tempelhof-1933.jpg",
     "alt": "Men in SA uniform on horseback ride past long ranks of standing men on an open field",
     "caption": "Röhm, on the horse in front, inspects the Berlin SA with Edmund Heines at Tempelhof, 6 August 1933.",
     "credit": "Robert Sennecke agency, National Digital Archives of Poland",
     "url": "https://commons.wikimedia.org/wiki/File:3_1_0_17_12795_40111_SA_leaders_Ernst_R%C3%B6hm_(on_horse_in_front)_and_Edmund_Heines_inspects_Sturmabteilung_units_Tempelhof_Berlin_August_1933_Nazi_Germany_Robert_Sennecke_Narodowe_Archiwum_Cyfrowe_szukajwarchiwach.gov._Public_domain.jpg"
    }
   ]
  },
  {
   "events": [
    "hitler-chancellor",
    "reichstag-fire",
    "enabling-act"
   ]
  },
  {
   "h": "The letters"
  },
  "Röhm was homosexual, and he hid it less than most men dared to. Paragraph 175 of the criminal code made sex between men a crime. He thought that the law was wrong and said so in his letters to the doctor, Karl-Günther Heimsoth.",
  "From April 1931 a Social Democratic newspaper in Munich, the Münchener Post, ran stories about homosexuality in the SA leadership. Some of its first material was forged. The letters to Heimsoth were real. In March 1932, before the presidential election, Helmuth Klotz, who had once been a Nazi himself, printed them in a pamphlet, and some 300,000 copies went out. Röhm was put on trial five times in 1931 and 1932 and was never convicted.",
  "Hitler had known for years. On 6 April 1932 he declared in public that Röhm would stay. Others in the party thought differently: that spring a plot to murder Röhm, set up under the party judge Walter Buch, failed because the hired killer warned him. On 12 May Edmund Heines, Röhm's deputy, led Nazi deputies who beat Klotz up in the Reichstag building.",
  {
   "gallery": [
    {
     "src": "heines-strasser-trial-1932.jpg",
     "alt": "Men in raincoats walk along a street between policemen in tall helmets",
     "caption": "Edmund Heines, Gregor Strasser, Wilhelm Stegmann and Fritz Weitzel on the way to the criminal court in Berlin, May 1932. Heines, Stegmann and Weitzel got three months for the attack on Klotz.",
     "credit": "Photographer unknown, National Digital Archives of Poland",
     "url": "https://commons.wikimedia.org/wiki/File:3_1_0_17_12960_1_1_45927_Trial_against_Nazis_Edmund_Heines,_Gregor_Strasser,_Wilhelm_Stegmann,_Fritz_Weitzel_Berlin_May_1932_On_their_way_to_the_Criminal_court_Narodowe_Archiwum_Cyfrowe_szukajwarchiwach.gov.pl_Public_domain.jpg"
    }
   ]
  },
  {
   "h": "A second revolution"
  },
  "In December 1933 Röhm became a minister of the Reich, without a department. It was not what he wanted. His men had been promised a new Germany, and many still had no jobs. He talked of a second revolution. Above all he wanted the SA to become a people's army, with the old officers reduced to training it.",
  "The officers were appalled. Early in 1934 he put his demand on paper to Werner von Blomberg, the minister of defence. On 28 February Hitler made the two men sign an agreement that only the army would bear arms for the nation. Röhm signed. When the others had left, he is said to have called Hitler a ridiculous corporal.",
  "Hitler had reasons to choose the generals. He meant to rearm Germany, and for that he needed professionals. President Hindenburg was dying, and Hitler could take his place only if the army agreed.",
  {
   "gallery": [
    {
     "src": "rohm-mother-1934.jpg",
     "alt": "A heavy man in uniform and an elderly woman in black sit in carved chairs, and two dogs reach up to him",
     "caption": "Röhm with his mother, Emilie, and two dogs, about January 1934. She outlived him by a year.",
     "credit": "Wide World Photos, National Digital Archives of Poland",
     "url": "https://commons.wikimedia.org/wiki/File:3_1_0_17_11354_21666_Ernst_R%C3%B6hm_(German_NSDAP_politician_SA_Sturmabteilung_leader_1887-1934)_with_mother_Emilie_Baltheiser_R%C3%B6hm_(1857-1935)_and_two_dogs_1934-01_(Wide_World_Photos_Berlin_)_Narodowe_Archiwum_Cyfrowe_PDM.jpg"
    }
   ]
  },
  {
   "h": "The trap"
  },
  "Röhm had made powerful enemies. Hermann Göring saw a rival. Heinrich Himmler and Reinhard Heydrich ran the SS, which was still a part of the SA on paper. In April 1934 they gained control of the secret police in Prussia. They collected evidence against Röhm, and where there was none they made it. The story was that he planned to overthrow Hitler with French money.",
  "On 17 June Franz von Papen, the vice-chancellor, gave a speech at Marburg against Nazi terror and against talk of a second revolution. Edgar Jung had written it. On 21 June, at Hindenburg's estate, Blomberg told Hitler that the president would declare martial law unless order was restored.",
  "The army put itself on alert and supplied the SS with help. The league of German officers expelled Röhm. He seems to have noticed nothing. He had sent the whole SA on leave for July and was taking a cure at Bad Wiessee, a lake resort south of Munich. On 28 June Hitler told him to gather the SA leaders there for a meeting on the 30th.",
  {
   "h": "30 June 1934"
  },
  "Hitler did not wait for the meeting. He flew to Munich and landed at dawn. At the interior ministry he tore the badges off the shoulders of August Schneidhuber, the SA man who ran the Munich police. Then three cars set off for the lake. His driver, Erich Kempka, described the morning twenty years later.",
  "It was between six and seven. The Hotel Hanselbauer was still asleep. Hitler went in with a few men, among them Joseph Goebbels and Viktor Lutze, and detectives followed. By Kempka's account Hitler went into Röhm's room with a whip in his hand and told him that he was under arrest. Röhm, half awake, answered: \"Heil, my Führer.\"",
  "Edmund Heines was found in bed with a young SA man, which the propaganda later made the most of. The prisoners were locked in the laundry room and then driven to Munich in a hired bus. A truck of armed SA men arrived in the middle of it. Hitler ordered them home, and they went. Röhm sat in the hall and drank coffee.",
  "At ten o'clock Goebbels telephoned Göring in Berlin and gave the code word, Kolibri, which means hummingbird. The killing began there and in Silesia too.",
  {
   "h": "Who was killed"
  },
  "In Munich the prisoners were taken to Stadelheim prison. Hitler went through the list. That evening an SS squad under Sepp Dietrich shot six SA leaders in the yard: Heines, Schneidhuber, Hans Hayn, Peter von Heydebreck, Wilhelm Schmid and Hans Erwin von Spreti. Karl Ernst, who led the SA in Berlin, was arrested on the coast as he was leaving on his honeymoon, flown back and shot.",
  {
   "gallery": [
    {
     "src": "karl-ernst-wedding-1934.jpg",
     "alt": "A bride, a young man in uniform and an older, heavy man in uniform stand side by side behind flowers",
     "caption": "Karl Ernst at his wedding in May 1934, with Röhm, right, as a guest. Both were shot a few weeks later.",
     "credit": "Photographer unknown, Berlin Document Center",
     "url": "https://commons.wikimedia.org/wiki/File:RoehmErnstwedding.jpg"
    }
   ]
  },
  "Many of the dead had nothing to do with the SA. It was a chance to settle old scores.",
  {
   "table": [
    [
     "Victim",
     "Who that was",
     "What happened"
    ],
    [
     "Kurt von Schleicher",
     "Hitler's predecessor as chancellor",
     "Shot at home near Potsdam, with his wife Elisabeth"
    ],
    [
     "Ferdinand von Bredow",
     "General, close to Schleicher",
     "Shot in Berlin"
    ],
    [
     "Gregor Strasser",
     "Once second only to Hitler in the party",
     "Shot in a cell of the secret police in Berlin"
    ],
    [
     "Herbert von Bose",
     "Papen's press chief",
     "Shot in Papen's own offices"
    ],
    [
     "Edgar Jung",
     "Writer of the Marburg speech",
     "Shot, and left in a ditch near Oranienburg"
    ],
    [
     "Erich Klausener",
     "Leader of Catholic Action in Berlin",
     "Shot in his office in the transport ministry"
    ],
    [
     "Gustav von Kahr",
     "The man who had stopped Hitler in 1923, aged 71",
     "Shot at Dachau"
    ],
    [
     "Fritz Gerlich",
     "Catholic journalist and opponent of the Nazis",
     "Killed at Dachau"
    ],
    [
     "Willi Schmid",
     "Music critic",
     "Killed at Dachau because he was mistaken for someone else"
    ]
   ]
  },
  {
   "events": [
    "night-of-the-long-knives",
    "dachau"
   ]
  },
  {
   "h": "Ten minutes in a cell"
  },
  "Röhm was not among the first six. Hitler hesitated for a day. On 1 July he gave in, but wanted Röhm to do it himself. Theodor Eicke, the commandant of Dachau, and his adjutant Michael Lippert went to the cell with a pistol and a single bullet, and gave him ten minutes.",
  "No shot came. According to William L. Shirer, Röhm had said that if he was to be killed, Adolf should do it himself. The two SS men went back in and shot him. He was 46. He is buried in the Westfriedhof in Munich.",
  {
   "gallery": [
    {
     "src": "rohm-death-record-1934.jpg",
     "alt": "A printed form filled in with old German handwriting and signed by an official",
     "caption": "The entry for Röhm in the Munich register of deaths, 4 July 1934. It gives his age, the prison's address and the hour, six in the afternoon. The printed form says only that he died. A pencil note in the corner adds: shot.",
     "credit": "Munich registry office",
     "url": "https://commons.wikimedia.org/wiki/File:SUR%C3%B6hm.jpg",
     "label": "Document"
    }
   ]
  },
  {
   "h": "Murder made legal"
  },
  "On 3 July the cabinet passed a law of a single sentence. It declared that the measures of 30 June, 1 July and 2 July were lawful, as defence of the state in an emergency. Hitler, Wilhelm Frick and the minister of justice, Franz Gürtner, signed it. Göring ordered the police to burn the files.",
  "On 13 July Hitler told the Reichstag that 77 people had died and that in that hour he had been the supreme judge of the German people. He offered no proof of a plot. The American ambassador, William E. Dodd, reported to Washington that the evidence did not support his claims.",
  "In 1945 Frick, by then a prisoner at Nuremberg, swore that about a hundred people had been killed without any trial, and that some of them had nothing to do with a putsch. In the dock Göring said that he took full responsibility for what was done.",
  {
   "h": "What came of it"
  },
  {
   "list": [
    "The SA, now under Viktor Lutze, never mattered in politics again. The Nuremberg judges decided not to call it a criminal organization, partly for that reason.",
    "The SS was made independent of the SA on 20 July 1934. It took over the concentration camps, and Eicke became their inspector.",
    "The army had helped, and had kept silent when two of its generals were murdered. When Hindenburg died on 2 August, Hitler took over his office, and Blomberg had every soldier swear loyalty to Hitler by name.",
    "The regime had used Röhm's private life as an excuse. In 1935 it made Paragraph 175 much harsher. Convictions rose from 948 in 1934 to about 8,500 in 1938, and thousands of men were sent to concentration camps.",
    "In 1957 a court in Munich gave Sepp Dietrich and Michael Lippert eighteen months each for their part in the killings. Eicke had died in the war."
   ]
  },
  "Röhm was cut out of the record as well. The party film of 1933, which showed him beside Hitler, was withdrawn. There was no putsch in June 1934 for anyone to put down. The historian Peter Longerich calls the story a brazen and badly made lie.",
  {
   "events": [
    "rearmament"
   ]
  }
 ],
 "sources": [
  "ndb-rohm",
  "bieber-bolivia",
  "brockmann-rohm",
  "hancock-2012",
  "frus-bolivia-1930",
  "lemo-rohm",
  "wiki-rohm",
  "wiki-rohm-scandal",
  "ushmm-rohm",
  "ghi-kempka",
  "longerich-purge",
  "hancock-2011",
  "wiki-long-knives",
  "wiki-long-knives-victims",
  "avalon-law-1934",
  "frick-affidavit",
  "imt-goring-1946",
  "frus-dodd-1934",
  "imt-organizations",
  "ushmm-175",
  "wiki-lippert"
 ],
 "uncertain": "The number of dead is not settled. The regime admitted 77, researchers have found about 90 names, and older estimates run to 150 or 200. The size of the SA in 1934 is given as three million by the Holocaust museum in Washington and 4.5 million by the German Historical Museum. The hour of Röhm's death differs too: histories say shortly before three in the afternoon, the register of deaths says six. Kempka told his story twenty years later and heard about the scene in Röhm's room from a detective. Röhm's last words come from Shirer, who was not there, and the wording varies. Much about the letters and the plot of 1932 rests on Wikipedia, which cites specialist studies. So does the remark about the ridiculous corporal. Accounts of Röhm's posts in Bolivia differ in detail, and Hancock's study of those years was read only in its abstract."
},
{
  id: "sa-brownshirts", title: "The Brownshirts: the SA and the violence that carried Hitler to power", era: "peace", topic: "The SA Brownshirts",
  intro: "The Nazis said that they won power by law. Millions of men in brown shirts made sure that their opponents were beaten, silenced or dead.",
  five: {
    who: "The Sturmabteilung, or SA, the private army of the Nazi Party. Its men were called Brownshirts or storm troopers. Ernst Röhm was its best-known leader. Its victims were Communists, Social Democrats, trade unionists and Jews.",
    when: "Named in the autumn of 1921, at its height from 1930 to 1934, and dissolved with the defeat of 1945.",
    what: "A squad of beer hall bouncers grew into a force of about four million. It fought for control of the streets, terrorized the Nazis' opponents and ran some of the first concentration camps.",
    why: "Hitler wanted to protect his own meetings, break up those of others and look unstoppable. Unemployment, anger over the lost war and hatred of the left and of Jews filled the ranks.",
    after: "Hitler had its leaders murdered in the summer of 1934, and the SS took its place. The SA lived on, attacked Jews in November 1938 and served in the war. The Nuremberg tribunal did not declare it a criminal organization." },
  photo: { src: "sa-nuremberg-1929.jpg", alt: "Men in brown shirts and caps march behind a swastika flag past a statue of a rider, as bystanders raise their arms",
    caption: "The SA marches past the main station in Nuremberg at the party rally of August 1929. The unit is led by Horst Wessel.",
    credit: "Heinrich Hoffmann agency, Polish National Digital Archives", url: "https://commons.wikimedia.org/wiki/File:SA-Sturmf%C3%BChrer_Horst_Wessel_(1907%E2%80%931930)_Sturm_5_Propaganda_Reichsparteitag_N%C3%BCrnberg_1929_Blutzeuge_Prinzregent-Luitpold-Denkmal_Hauptbahnhof_Sturmabteilung_brownshirts_marching_Nazi_rally_Nuremberg_salute_Narodowe_Archiwum_Cyfrowe.jpg" },
  body: [
    "The SA was the Nazi Party's own army. Hitler put its purpose plainly in an order quoted at Nuremberg: \"We have to teach the Marxists that the master of the streets in the future is National Socialism.\" Its men guarded Nazi meetings, broke up other people's, marched in great columns and beat or killed those who stood in the way.",
    { h: "From bouncers to storm troopers" },
    "Early Nazi meetings in Munich were rowdy. A group of party men around Emil Maurice threw hecklers out. In August 1921 Hitler had it turned into a permanent force, at first under the harmless name of a gymnastics and sports section. Many of its officers came from the Ehrhardt Brigade, a volunteer unit that had tried to overthrow the republic in 1920. One of them, Hans Ulrich Klintzsch, became its leader.",
    "On 4 November 1921 opponents tried to shout Hitler down in the Hofbräuhaus, and a small band of his men beat them out of the hall. The SA later called this its \"birth hour\". It took the name Sturmabteilung, or storm detachment, after the assault troops of the First World War. Hermann Göring took command early in 1923.",
    "That November several hundred armed SA men joined Hitler's attempt to seize power in Munich. It failed, and the party and the SA were banned.",
    { events: ["hitler-party-leader", "sa-founded", "beer-hall-putsch"] },
    { h: "Why brown shirts?" },
    "The color was an accident. A Freikorps leader had bought a stock of surplus shirts, made in the war for German troops in East Africa and never delivered. The SA began to wear them in 1924, and two years later they were compulsory. Before that the men had worn old army clothes with a swastika armband. They had to pay for their uniforms themselves.",
    { h: "Did the SA have an emblem like the SS?" },
    "Yes. The SA badge was a circle holding two joined letters: an S drawn like a lightning bolt and an angular A. The SS used two lightning-shaped S's side by side. The two badges stand on the same page of a handbook that the US War Department printed in 1943 to help its soldiers tell German uniforms apart.",
    { gallery: [{ src: "sa-ss-emblems-1943.jpg", color: true, zoom: true, label: "Picture", alt: "Three printed badges in a row: a circle with a lightning-shaped S joined to an A for the SA, an eagle on a swastika wreath for the Nazi motor corps, and two lightning-shaped S letters in a circle for the SS", caption: "The badges of the SA, the Nazi motor corps (NSKK) and the SS, from page 54 of the Handbook on German Army Identification, 1943.", credit: "US War Department", url: "https://commons.wikimedia.org/wiki/File:Handbook_on_German_Army_Identification_1943_54_Nazi_organizations_Sturmabteilung_emblem_(SA-Abzeichen)_NSKK_Motor_Corps_SS-Abz._Photo_of_SA_formations_(brownshirts_with_flags)_(WWII_US_War_Dep_No_copyright_USHMM)_handbookongerman02unit.jpg" }] },
    "The likeness was no chance, if Wikipedia is right that the same graphic artist, Walter Heck, drew both. But the SA was known less by its badge than by its brown shirt, its swastika armband and its standards. Hitler is said to have designed those himself, and the first four were handed over in January 1923. Collar patches in different colors showed which region a man came from.",
    { h: "A second start" },
    "The party was allowed again in 1925, and the SA was refounded as part of it. In 1926 Hitler gave the command to Franz Pfeffer von Salomon, who built it up region by region. It had about 3,600 men in 1925 and nearly 60,000 in 1930.",
    { table: [
      ["When", "Men in the SA", "Source"],
      ["March 1923", "About 3,000", "U.S. Holocaust Memorial Museum"],
      ["1925", "About 3,600", "German Historical Museum"],
      ["1930", "About 60,000", "Both museums"],
      ["November 1931", "221,000", "U.S. Holocaust Memorial Museum"],
      ["August 1932", "445,000", "U.S. Holocaust Memorial Museum"],
      ["End of 1933", "4.5 million", "Nuremberg judgment"],
      ["1939", "1.5 million", "Nuremberg judgment"]
    ] },
    { h: "Who joined, and why" },
    "Most members were too young to have fought in the war, though many of their leaders had. At first the SA drew students and the middle class. When the Depression came, more and more unemployed workers joined. The SA offered company, a uniform and sometimes a job.",
    "It also had a business of its own. A cigarette company paid the SA for the right to sell its \"Sturm\" brand, and storm troopers attacked shops that stocked rival cigarettes.",
    "People joked that the SA was full of \"beefsteaks\", brown outside and red inside. The first head of the Gestapo claimed that 70 percent of its new men in Berlin in 1933 had been Communists. A recent history of the SA by Daniel Siemens puts former Communists at only 1 or 2 percent of the whole.",
    { events: ["great-depression"] },
    { h: "Street war" },
    "The SA marched through working-class districts to provoke a fight, and raided the taverns where its enemies met. The Communists and the Social Democrats had fighting leagues of their own, and killed too. In 1931 alone more than 8,000 members of the rival private armies were killed or injured. More than half were SA men.",
    "The party made martyrs of its dead. Horst Wessel, a 22-year-old SA leader in Berlin, was shot in his room by a Communist in January 1930, after a quarrel over his rent. Joseph Goebbels turned him into a saint. A marching song that Wessel had written became the party's anthem, and from 1933 it was sung alongside the national anthem.",
    "In November 1930 about 20 Nazis attacked a workers' dance at the Eden Dance Palace in Berlin and shot three men. A young lawyer, Hans Litten, called Hitler as a witness. On 8 May 1931 he questioned him for three hours about the violence of the SA. Hitler never forgave him. Litten was arrested on the night of the Reichstag fire, was tortured in one camp after another, and killed himself in Dachau in 1938.",
    { h: "Revolt in the ranks" },
    "Many storm troopers had no patience with elections. They wanted a revolution, better pay and seats in parliament for their leaders. In August 1930 the Berlin SA under Walter Stennes refused to guard a speech by Goebbels, and then stormed the party's office. Pfeffer resigned.",
    "Hitler rushed to Berlin, promised money and made himself supreme leader of the SA. Every man had to swear loyalty to him. He called Ernst Röhm back from Bolivia to run it as chief of staff from January 1931. Stennes rebelled again that spring and was thrown out.",
    { events: ["stennes-revolt"] },
    { h: "1932: banned, and let loose again" },
    "In April 1932 the police found signs that the Nazis had planned to seize power. On 13 April the government of Heinrich Brüning banned the SA and the SS. The minister behind the ban, Wilhelm Groener, was pushed out of office a month later, and Brüning soon after him.",
    "The new chancellor, Franz von Papen, wanted Hitler's support and lifted the ban in June. The election campaign that followed was one of the most violent of the republic, with about 300 dead. On 17 July a march of 7,000 SA men through Altona, near Hamburg, ended with 18 people dead, most of them bystanders shot by the police.",
    "On the night of 9 August storm troopers broke into the home of a Communist worker in the village of Potempa in Silesia, and beat him to death in front of his mother. Five were sentenced to death. Hitler sent them a telegram promising \"unlimited loyalty\". They were reprieved, and he freed them after he took power.",
    { events: ["sa-ban-1932", "altona-bloody-sunday", "hitler-chancellor"] },
    { h: "1933: the thugs become the police" },
    "Hitler became chancellor on 30 January 1933. Within weeks Göring, now in charge of the police in Prussia, told officers not to hinder the SA, and then gave its men armbands and made them auxiliary policemen. After the Reichstag fire they could seize anyone. They dragged Communists and Social Democrats to cellars, barracks and taverns and tortured them there.",
    "Some of these places became camps. The SA ran one at Oranienburg, north of Berlin. At Hohnstein in Saxony its guards beat prisoners so badly that a German court sent some of them to prison in 1935. By one estimate 40,000 to 50,000 opponents were in \"protective custody\" in March and April 1933. The SA camps were later closed or handed to the SS.",
    { gallery: [
      { src: "sa-oranienburg-1933.jpg", alt: "A long line of prisoners in civilian clothes stands in a cobbled yard, watched by uniformed guards", caption: "Prisoners lined up under SA guard at the Oranienburg camp, 6 April 1933.", credit: "unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Prisoners_guarded_by_SA_men_line_up_in_the_yard_of_Oranienburg.jpg" },
      { src: "sa-trade-union-1933.jpg", alt: "A row of SA men in uniform stands guard before the closed iron gates of a building", caption: "SA men guard the closed headquarters of a trade union in Berlin, 2 May 1933, the day the Nazis crushed the unions.", credit: "unknown photographer", url: "https://commons.wikimedia.org/wiki/File:Nazi_SA_guard_shut-down_trade_union_headquarters,_Berlin.jpg" }] },
    "On 1 April storm troopers stood in front of Jewish shops and offices across Germany to frighten customers away. On 2 May they helped to occupy the trade union offices. In June they terrorized the Berlin suburb of Köpenick for a week and murdered at least 23 people.",
    { events: ["sa-auxiliary-police", "reichstag-fire", "jewish-boycott-1933", "kopenick-week"] },
    { h: "Too big for Hitler" },
    "By the end of 1933 the SA had swallowed other nationalist leagues and counted millions of men, against an army limited to 100,000. Röhm wanted it to become the core of a new army. He spoke of a second revolution. The generals were alarmed, and so were Göring and Heinrich Himmler, whose SS still came under the SA.",
    "Hitler needed the generals. On 30 June 1934 he had Röhm and other SA leaders arrested, and the SS shot them. Old enemies were killed in the same days. The names of about 90 victims are known. The purge is called the Night of the Long Knives.",
    { events: ["night-of-the-long-knives"] },
    { h: "After the purge" },
    "Viktor Lutze, who had informed on Röhm, became chief of staff. The Nuremberg judges wrote that the purge left the SA \"a group of unimportant Nazi hangers-on\". Its men gave military training and collected money for party charities.",
    "They could still do great harm. On the night of 9 November 1938 SA men, many out of uniform, led attacks on Jews across Germany. One SA commander near Darmstadt reported how he had received an order that \"all the Jewish synagogues\" in his area were to be blown up or set on fire at once. He attached a list of what his men had destroyed, and prosecutors used it at Nuremberg.",
    { gallery: [{ src: "sa-synagogue-report-1938.jpg", zoom: true, label: "Document", alt: "Two typed pages in German with a long numbered list of places", caption: "The report of SA Brigade 50, dated 11 November 1938, listing the synagogues that its men had destroyed around Darmstadt.", credit: "Nuremberg document 1721-PS", url: "https://commons.wikimedia.org/wiki/File:Report_of_Brigadef%C3%BChrers_Lucke_of_the_destruction_of_synagogues_during_Kristalnacht.jpg" }] },
    { events: ["kristallnacht"] },
    { h: "The SA in the war" },
    "Older books say that the SA hardly mattered after 1934. Siemens argues that it stayed useful to the regime. More than half its men were called up when war began. SA units took part in the seizure of Danzig and the invasion of Poland, and recruited ethnic Germans there who drove out Jews and Poles. Others guarded prisoners and forced workers.",
    "In 1940 and 1941 five SA generals were sent as ambassadors to Germany's allies in southeastern Europe. One of them, Hanns Ludin in Slovakia, pressed for the deportation of the country's Jews. He was hanged in 1947.",
    "Lutze died after a car crash in May 1943, and Wilhelm Schepmann became the last chief of staff. In the final weeks SA men murdered Jewish prisoners on the marches out of the camps in Austria.",
    { events: ["invasion-of-poland"] },
    { h: "The verdict at Nuremberg" },
    "The SA was accused at Nuremberg as an organization. Max Jüttner, its most senior officer in Allied hands, told the court in August 1946 that it had committed no crimes. The judges found that SA units had taken part in crimes against Jews and prisoners.",
    "But they did not declare it criminal. Its violence before 1934, they said, had not been shown to be part of a plan for a war of aggression. After that, \"it cannot be said that its members generally participated in or even knew of the criminal acts\". The ruling covered the group, not each man. Some were tried later in German courts.",
    { events: ["nuremberg-verdicts"] },
    { h: "Who led the SA" },
    { table: [
      ["Leader", "Years", "What became of him"],
      ["Emil Maurice", "1920 to 1921", "Joined the SS. He died in 1972."],
      ["Hans Ulrich Klintzsch", "1921 to 1923", "Left the party's service, later an air force officer. He died in 1959."],
      ["Hermann Göring", "1923", "Sentenced to death at Nuremberg. He killed himself in 1946."],
      ["Franz Pfeffer von Salomon", "1926 to 1930", "Expelled from the party in 1941. He died in 1968."],
      ["Adolf Hitler", "Supreme leader, 1930 to 1945", "Killed himself in 1945."],
      ["Ernst Röhm", "Chief of staff, 1931 to 1934", "Murdered on Hitler's orders in 1934."],
      ["Viktor Lutze", "Chief of staff, 1934 to 1943", "Died after a car crash in 1943."],
      ["Wilhelm Schepmann", "Chief of staff, 1943 to 1945", "Hid under a false name until 1949. He died in 1970."]
    ] }
  ],
  sources: ["ushmm-sa", "lemo-sa", "lrb-siemens", "imt-organizations", "imt-sa", "imt-2168", "ushmm-violence-1933", "ushmm-eden", "gdw-litten", "wrd-april-1932", "ghdi-groener", "lemo-altona", "kopenick-museum", "ushmm-boycott", "handbook-1943", "wiki-sa", "wiki-sa-insignia", "wiki-heck", "wiki-stennes-revolt", "wiki-wessel", "wiki-potempa", "wiki-kopenick", "wiki-juttner", "wiki-lutze", "wiki-schepmann"],
  uncertain: "Sources differ on the size of the SA. For the start of 1933 the German Historical Museum gives over 400,000 men and Wikipedia about 2 million. For its peak the Holocaust Memorial Museum gives 4 million in one article and about 3 million in mid-1934 in another. They also differ on its dead: the German Historical Museum counts 94 up to the end of 1932, Siemens 143 in 1930 to 1932. Nobody knows how many were killed in Köpenick; figures run from 21 to 91. The U.S. Holocaust Memorial Museum says that three men were wounded at the Eden Dance Palace, and Wikipedia that three were killed.",
  note: "Resting on Wikipedia only: the origin of the brown shirts, the designer of the badge, the Potempa murder, the details of the Stennes revolt and the killing of Horst Wessel. The book by Daniel Siemens is quoted through Richard J. Evans's review of it, not read directly. The account of the first years and the standards comes partly from the SA's own writings, which boast."
},
{
  id: "versailles-to-hitler", title: "Did Versailles cause the Second World War?", era: "peace", topic: "From Versailles to Hitler",
  intro: "The treaty left a grievance. It took the Depression, and a series of choices, to turn that into a dictatorship.",
  five: {
    who: "The Allies who wrote the treaty, the Germans who resented it, and the circle around President Hindenburg who gave Hitler power.",
    when: "From the treaty of 1919 to the eve of war in 1939.",
    what: "A peace treaty left a grievance, and the Nazis later built on it.",
    why: "Germany lost land and money and was not allowed to negotiate. But it took the Depression, and a series of choices, to turn resentment into a dictatorship.",
    after: "Aggressors found that nobody would stop them, in Manchuria, Ethiopia, the Rhineland, Austria and Czechoslovakia. The Imperial War Museums' view is that the treaties did not make a second war inevitable." },
  photo: { src: "council-of-four-1919.jpg", alt: "Four men in dark suits stand talking on the steps of a building",
    caption: "David Lloyd George, Vittorio Orlando, Georges Clemenceau and Woodrow Wilson at the Paris peace conference, 27 May 1919.",
    credit: "Edward N. Jackson, US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:Big_four.jpg" },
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
  id: "road-to-pearl-harbor", title: "Japan's road to Pearl Harbor", era: "ww2", topic: "Japan and Pearl Harbor",
  intro: "The war in the Pacific began in China, ten years before the bombs fell on Hawaii.",
  five: {
    who: "Japan's army and government, China, and the United States, Britain and the Netherlands.",
    when: "September 1931 to December 1941.",
    what: "Japan seized Manchuria, fought a full-scale war in China, turned south and attacked the American fleet.",
    why: "The war in China used up oil, steel and rubber that Japan did not have. When its oil was cut off, it chose to seize the oilfields of Southeast Asia rather than leave China.",
    after: "Japan expected a short war and a negotiated peace, and got neither." },
  photo: { src: "uss-arizona-1941.jpg", alt: "The wrecked battleship USS Arizona leans over in thick black smoke",
    caption: "The USS Arizona burns after the Japanese attack on Pearl Harbor, 7 December 1941.",
    credit: "US National Archives, 195617", url: "https://commons.wikimedia.org/wiki/File:The_USS_Arizona_(BB-39)_burning_after_the_Japanese_attack_on_Pearl_Harbor_-_NARA_195617_-_Edit.jpg" },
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
  id: "invasion-of-poland-account", title: "The invasion of Poland: a detailed account", era: "ww2", topic: "The invasion of Poland",
  intro: "Two dictators destroyed Poland in five weeks. Its allies declared war for it but did not save it, and the terror that followed was planned as part of the conquest.",
  five: {
    who: "Hitler's Germany and Stalin's Soviet Union, against Poland. Britain and France declared war on Germany but did not save its victim.",
    when: "1 September to 6 October 1939.",
    what: "Germany attacked from three sides, and the Soviet Union came in from the east on 17 September. Warsaw surrendered on 28 September.",
    why: "Hitler wanted living space and food supplies in the east. Danzig was only the pretext. A secret pact had already divided Poland between the two dictators.",
    after: "The conquerors split the country and began a planned terror against its people. A run of bloodless German gains had become a European war." },
  photo: { src: "warsaw-1939.jpg", alt: "German soldiers march in ranks through a street in Warsaw",
    caption: "German troops parade through Warsaw after the city surrendered, 1939.",
    credit: "US National Archives, 559369", url: "https://commons.wikimedia.org/wiki/File:German_troops_parade_through_Warsaw,_Poland,_09-1939_-_NARA_-_559369.jpg" },
  body: [
    "Before dawn on 1 September 1939 German aircraft bombed the sleeping town of Wieluń, and a German battleship opened fire on a small Polish garrison at Danzig. Two days later Britain and France were at war with Germany. On 17 September the Soviet Union attacked Poland from the other side.",
    "By 6 October organized fighting was over. Poland never signed a surrender as a state. Its government went abroad, and its soldiers fought on beside the Allies.",
    { h: "Why Poland?" },
    "The Treaty of Versailles gave the new Polish state land that had been German, including a strip to the sea that cut East Prussia off from the rest of Germany. Germans called it the Polish Corridor. Danzig, now Gdańsk, was a largely German city. It became a Free City under the League of Nations, with special ties to Poland. From 1933 the local Nazi Party ran its senate.",
    "Hitler at first kept the peace. He signed a non-aggression pact with Poland in January 1934, partly to stop Poland and France from joining against him. In spring 1939 he demanded the return of Danzig and a German-controlled railway and motor road across the Corridor. In exchange he offered to accept Poland's western border and sign a 25-year pact. Poland refused.",
    "Danzig was the pretext rather than the aim. The judges at Nuremberg found that Hitler had told his generals so on 23 May 1939. The real reason was to enlarge Germany's living space and secure its food supplies.",
    { h: "From guarantee to pact" },
    { table: [
      ["Date in 1939", "What happened"],
      ["15 March", "Germany occupied the Czech lands and broke the Munich promises."],
      ["31 March", "Prime Minister Neville Chamberlain promised Poland \"all support in their power\" from the British government if its independence was threatened."],
      ["3 April", "Germany's forces were told to be ready to attack Poland at any time from 1 September. The plan was called Fall Weiss, or Case White."],
      ["28 April", "Hitler cancelled the 1934 pact with Poland."],
      ["26 July", "Near Warsaw, Polish codebreakers showed the British and French how they had been reading Germany's Enigma messages."],
      ["23 August", "Germany and the Soviet Union signed a non-aggression pact. A secret protocol split Poland along the rivers Narew, Vistula and San."],
      ["25 August", "Britain and Poland signed a formal alliance. Hitler put off the attack, then set for 26 August, while he tried once more to keep Britain out."]
    ] },
    { events: ["versailles", "munich", "prague", "nazi-soviet-pact"] },
    { h: "A staged attack" },
    "On 22 August Hitler told his commanders that he would give \"a propagandist cause for starting the war\", whether it was plausible or not. The victor, he said, would not be asked afterwards whether he had told the truth.",
    "On the evening of 31 August SS men posing as Poles seized the German radio station at Gleiwitz and broadcast a short speech in Polish. Alfred Naujocks, who led them, swore to this in 1945. He said the order came from Reinhard Heydrich, and that the Gestapo supplied an unconscious man in civilian clothes to be left at the scene. The next day Hitler presented the invasion as a reply to Polish attacks.",
    { h: "The two armies" },
    { table: [
      ["", "Germany", "Poland"],
      ["Soldiers", "Nearly 1.5 million in 60 divisions", "About 900,000 mobilized in time, out of 1.35 million planned"],
      ["Tanks", "More than 2,000", "About 210, and 670 small tankettes"],
      ["Aircraft", "Nearly 900 bombers and over 400 fighters", "Between 300 and 800, depending on what is counted"],
      ["Position", "Could attack from the north, west and south, with help from Slovakia", "Had to guard long borders on three sides"]
    ] },
    "Poland called up its army late, which left many units short of men or still on the move when the attack came.",
    { h: "The three generals in command" },
    "Hitler was supreme commander and decided on war. Three generals ran the campaign on the ground. All three were career officers from Prussian military families who had served as staff officers in the First World War. They stayed in the Reichswehr, the small army Germany was allowed after 1919, and rose further when it became the Wehrmacht in 1935.",
    { table: [
      ["General", "Post in September 1939", "Forces", "Main results in Poland"],
      ["Walther von Brauchitsch", "Commander-in-chief of the army", "Both army groups", "Oversaw the plan and the campaign, which destroyed Poland's army in 36 days"],
      ["Fedor von Bock", "Army Group North", "About 630,000 men: Third and Fourth Armies", "Cut the Corridor in three days, took Brest, closed in on Warsaw from the east, took Modlin"],
      ["Gerd von Rundstedt", "Army Group South", "About 886,000 men: Eighth, Tenth and Fourteenth Armies", "Made the main attack, took Kraków, won at Radom and on the Bzura, took Warsaw"]
    ] },
    { h: "Walther von Brauchitsch" },
    "Background: he was born in Berlin in 1881, the son of a cavalry general, and served as a page to the empress before he was commissioned in 1900. In the First World War he was a staff officer on the Western Front, including at Verdun, and won the Iron Cross First Class. He ended the war as a major.",
    "In the Wehrmacht: an artillery specialist, he took command in East Prussia in 1933 and clashed there with the local Nazi leader and the SS. In February 1938 Hitler forced out the army's chief, Werner von Fritsch, over a false accusation, and gave Brauchitsch the post. Brauchitsch had taken large sums of money from Hitler, partly to pay for a divorce, and was in his debt. He retired or moved dozens of senior officers whom the regime did not trust.",
    "In Poland: his headquarters directed both army groups. It was a clear military success. His record on the killings was weak. By 24 September he had ordered soldiers to stop joining in SS shootings, which shows that he knew of them, but the shootings went on. When General Johannes Blaskowitz sent him written protests that winter, the murders continued and Blaskowitz lost his command.",
    "Afterwards: he became a field marshal in July 1940. Hitler dismissed him on 19 December 1941, when the attack on Moscow had failed. The British planned to try him for war crimes, but he died in custody in Hamburg on 18 October 1948.",
    { h: "Fedor von Bock" },
    "Background: he was born in 1880 in Küstrin, now Kostrzyn in Poland. His father was a general, and his mother was the sister of Erich von Falkenhayn, who later led the German army at Verdun. In the First World War he served on both fronts and won the Pour le Mérite, Prussia's highest award for bravery and command, in 1918.",
    "In the Wehrmacht: in the early 1920s he helped to run the Black Reichswehr, a secret force that got round the limits set at Versailles. He was given an army group command in 1935 and led the troops who marched into Austria in March 1938.",
    "In Poland: his Fourth Army drove across the Corridor and met the Third Army, coming from East Prussia, on 3 September. About 15,000 prisoners were taken. His tanks then swept far to the east and reached Brest on 14 September. They handed the city to the Red Army on 22 September. His troops besieged Warsaw's eastern suburbs, and Modlin gave up on 29 September with 24,000 men. On 10 September he ordered that villages behind the front be burned if shots came from them and the house could not be identified.",
    "Afterwards: he led an army group into the Low Countries and France, became a field marshal in 1940 and commanded the drive on Moscow in 1941. Hitler removed him that December, brought him back, and removed him for good in July 1942. He died on 4 May 1945, a day after Allied aircraft attacked his car. His wife was killed in the same attack.",
    { h: "Gerd von Rundstedt" },
    "Background: he was born in Aschersleben in 1875 to an old Prussian officer family and was commissioned in 1893. In the First World War he was chief of staff to several formations, mostly in the east, and ended it as a major with the Iron Cross First Class.",
    "In the Wehrmacht: he was already one of the army's most senior generals when the Wehrmacht was formed. He retired in November 1938, aged 62. Hitler called him back in 1939 to lead the larger of the two army groups. His chief of staff was Erich von Manstein.",
    "In Poland: Kraków fell on 6 September. On 11 September a Polish force was destroyed around Radom, and 60,000 men were captured. His Tenth Army's first attack on Warsaw was driven back on 9 September, just as the Poles struck on the Bzura. Rundstedt and Manstein turned their forces round and won the biggest battle of the campaign. Warsaw surrendered to his troops, with 140,000 men.",
    "Soldiers under him shot prisoners and civilians. He told one of his army commanders that these acts were not authorized, and he barred one SS task force from his area, but the ban was lifted after he left. He briefly headed the military occupation, and gave it up on 20 October.",
    "Afterwards: he became a field marshal in 1940, led an army group into the Soviet Union in 1941, and was the commander in the west when the Allies landed in Normandy. Hitler removed him from command three times. The Americans captured him on 1 May 1945. He was charged with war crimes, including the shooting of prisoners in Poland, but was judged too ill to be tried. He was freed in 1949 and died in Hanover on 24 February 1953.",
    { h: "The first days" },
    "The raid on Wieluń and the first shells at Westerplatte came within minutes or an hour of each other, and which was first is still argued over. In Wieluń between 700 and 2,000 civilians are thought to have died.",
    "At Westerplatte, a Polish depot at the mouth of Danzig harbour, about 200 men under Major Henryk Sucharski faced the battleship Schleswig-Holstein, assault troops and dive-bombers. They had been expected to hold for 6 to 12 hours. They held for almost seven days, and about 15 of them died.",
    "Elsewhere German tanks and aircraft broke through quickly. By 8 September the first German troops were at the edge of Warsaw.",
    { h: "The battle on the Bzura" },
    "On 9 September General Tadeusz Kutrzeba turned the Poznań Army around and struck the exposed side of the German advance, west of Warsaw. It was the largest battle of the campaign and the main Polish counterattack. It slowed the drive on the capital by several days.",
    "The Germans brought back tanks and sent in 820 aircraft. By 19 September the Polish force was surrounded and beaten, and about 170,000 men were taken prisoner. Some units fought their way through to Warsaw.",
    { h: "The Red Army arrives" },
    "In the early hours of 17 September the Polish ambassador in Moscow was told that the Polish state had ceased to exist and that Soviet troops were coming to protect Ukrainians and Belarusians. The Red Army crossed the border that day with at least 450,000 men. Most of the Polish army was fighting in the west, and the border guards numbered 20,000 at most.",
    "Marshal Edward Rydz-Śmigły ordered his troops to pull back towards Romania and to fight the Soviets only in self-defence. Some fought anyway, notably at Grodno, where about 300 defenders were shot after the city fell. The Polish government crossed into Romania that night.",
    { events: ["soviet-invasion-poland"] },
    { h: "The siege of Warsaw" },
    "Warsaw held out for nearly three weeks. Its mayor, Stefan Starzyński, spoke on the radio every day and organized civilians to dig, build barricades and fight fires. On 25 September, remembered as Black Monday, the Germans attacked with about 1,200 aircraft. The waterworks had been destroyed, so the fires could not be put out.",
    "The city surrendered on 28 September. About 18,000 civilians had been killed and a tenth of the buildings destroyed. Some 140,000 soldiers went into captivity. The Gestapo later arrested Starzyński and shot him that December.",
    "The fortress of Modlin gave up on 29 September and the Hel peninsula on 2 October. The last sizeable force, under General Franciszek Kleeberg, surrendered at Kock on 6 October.",
    { h: "Why did Britain and France not help?" },
    "They declared war on 3 September but had no plan to rescue Poland directly. France had promised a major attack in the west. On 7 September French troops crossed into the Saar region, moved forward up to 8 kilometres and stopped. On 12 September the Allied leaders halted the offensive, and Poland was not told.",
    "Germany had left its western border thinly held. After the war General Alfred Jodl said that 23 German divisions there had faced about 110 French and British ones. Whether a bold attack could have ended the war in 1939 is one of its great unanswered questions.",
    { h: "Poland divided" },
    "On 28 September Germany and the Soviet Union signed a new treaty that fixed the border roughly along the River Bug. A secret protocol gave Germany the Lublin region and part of Warsaw province. In return Lithuania went to the Soviet sphere.",
    { list: [
      "Western Poland and Danzig were annexed to Germany in October 1939.",
      "Central Poland, with Warsaw, Kraków, Radom and Lublin, became the General Government, a German colony in all but name. Hans Frank ruled it. He was hanged at Nuremberg in 1946.",
      "Eastern Poland was absorbed into the Soviet Union, until Germany seized it as well in 1941."
    ] },
    { h: "Terror from the first day" },
    "Killing civilians was part of the campaign. SS task forces called Einsatzgruppen followed the army with orders to destroy Poland's leaders: teachers, priests, nobles and other educated people. Regular soldiers and police also shot civilians and prisoners.",
    "One widely used count gives 714 mass executions and about 16,000 dead between 1 September and 25 October. The German Historical Museum puts the number of Poland's leading class murdered by the end of 1939 at about 60,000.",
    "Bydgoszcz became a symbol for both sides. On 3 and 4 September, with the Germans approaching, shooting broke out in the city and Polish soldiers and civilians killed ethnic Germans. Most estimates lie between 100 and 400 dead. Whether German saboteurs fired first is still disputed. Nazi propaganda inflated the number, and German forces shot hundreds of Poles in the city in the days after they took it.",
    "Jews were singled out from the start. At Przemyśl in mid-September German units murdered at least 500. Ghettos and then killing centres followed.",
    "In the Soviet zone about 150,000 Polish citizens were arrested before June 1941, and hundreds of thousands more were deported to Siberia and Central Asia. On 5 March 1940 Stalin approved the shooting of 21,857 Polish officers, policemen and other prisoners. This was the Katyn massacre.",
    { events: ["katyn", "warsaw-ghetto", "treblinka-deportations", "nuremberg-verdicts"] },
    { h: "The cost" },
    { table: [
      ["Side", "Killed", "Wounded", "Captured"],
      ["Poland, armed forces", "About 65,000 in many accounts. A later Polish count gives 95,000 to 97,000, including men who died as Soviet prisoners", "About 130,000", "About 650,000, by both invaders"],
      ["Poland, civilians", "Estimates run from 100,000 to 200,000", "Not known", "Not applicable"],
      ["Germany", "About 16,000 to 17,000", "About 30,000", "Few held for long"],
      ["Soviet Union", "737 by its own 1939 count, 1,475 in later Russian research", "About 1,900 to 2,400", "Not known"]
    ] },
    "These were only the first losses. By 1945 the Germans had murdered at least three million Polish Jews and an estimated 1.8 to 1.9 million other Polish civilians.",
    { h: "Three stories to be careful with" },
    { list: [
      "Polish cavalry did not charge tanks with lances. On 1 September at Krojanty, lancers charged German infantry and scattered them. Armoured cars then opened fire on the riders. Reporters who were shown the scene later, after tanks had arrived, drew the wrong conclusion, and Nazi propaganda spread it.",
      "The Polish air force was probably not wiped out on the ground on the first day. Some reference works still say that most of it was destroyed in the first days, but others say that no combat aircraft were lost on the ground in those days.",
      "Poland did not collapse in a few days. It fought for five weeks against two great powers, and Germany's losses were real."
    ] },
    { h: "Why it matters" },
    "The invasion turned a run of bloodless German gains into a European war. It showed how fast tanks and aircraft working together could move. It joined Germany and the Soviet Union in a partnership that lasted until Germany broke it in June 1941.",
    "Poland's government re-formed in Paris at the end of September under General Władysław Sikorski, and moved to London in 1940. At Nuremberg the judges called the attack \"most plainly an aggressive war\".",
    { events: ["invasion-of-poland", "fall-of-france", "barbarossa", "warsaw-uprising", "nuremberg-opens"] }
  ],
  uncertain: "Residents of Wieluń put the first bombs at 4:40 am, a few minutes before Westerplatte. German air force records say 5:40, and a difference in summer time may explain the gap. Casualty figures differ widely between sources, above all for civilians. Soviet strength on 17 September is given as anything from 450,000 to about a million. Soviet police files point to roughly 350,000 people deported from eastern Poland, while older estimates run from 800,000 to 1.5 million. The Nuremberg judges relied on notes of Hitler's August speech made by listeners, so its exact words are not certain. A postwar U.S. Army study gives lower German losses than most later accounts: 8,082 killed. It also counts about 40,000 prisoners in the pocket at Kutno, where other accounts give 170,000 for the whole Bzura battle.",
  sources: ["ushmm-poland", "ushmm-danzig", "imt-poland", "jvl-poland", "naujocks", "avalon-guarantee", "avalon-memo", "avalon-ukpol", "avalon-protocol", "avalon-protocol2", "ukgov-enigma", "enrs-wielun", "ph-westerplatte", "dhm-bzura", "dhm-occupation", "ipn-soviet", "ipn-1939", "cia-katyn", "ushmm-poles", "hn-cavalry", "hnn-cavalry", "army-plan", "army-ops", "bjmh-tresckow", "jvl-blaskowitz", "wiki-brauchitsch", "wiki-bock", "wiki-rundstedt", "wiki-poland", "wiki-sovinv", "wiki-bzura", "wiki-siege", "wiki-starzynski", "wiki-kock", "wiki-saar", "wiki-crimes", "wiki-bydgoszcz", "wiki-plcas", "wiki-sovrep", "wiki-exile"]
},
{
  id: "operation-sea-lion-account", title: "Operation Sea Lion: the invasion that never came", era: "ww2", topic: "Operation Sea Lion",
  intro: "In the summer of 1940 Germany gathered barges, tugs and troops on the Channel coast to invade England. Its navy never believed in the plan, and it was never tried.",
  five: {
    who: "Hitler, his army under Walther von Brauchitsch, his navy under Erich Raeder and his air force under Hermann Göring, against Britain.",
    when: "Ordered on 16 July 1940, postponed on 17 September and called off until the spring on 12 October.",
    what: "Germany gathered about 2,400 barges to land an army on the south coast of England. The invasion was never tried.",
    why: "France was beaten and Britain would not make peace. Hitler hoped that a landing, or the threat of one, would force it to.",
    after: "Germany had won control of neither the air nor the sea. Hitler turned to the Soviet Union, and the remaining preparations stopped in September 1941." },
  body: [
    "Operation Sea Lion, or Unternehmen Seelöwe, was the German plan to land an army on the south coast of England in September 1940. Thousands of vessels were collected and the troops practised for it. Hitler put it off again and again, and then turned to the Soviet Union.",
    { h: "Why Germany considered it" },
    "By the end of June 1940 France had been beaten and the British army had left most of its heavy equipment at Dunkirk. Hitler expected Britain to make peace. It did not.",
    "The navy had thought about it first. Its commander, Erich Raeder, had ordered a study in the autumn of 1939, and he raised the subject with Hitler in May 1940. On 11 July he told Hitler that invasion should be a last resort.",
    "On 16 July Hitler signed Directive No. 16. It began: \"Since England, in spite of her hopeless military situation, shows no signs of being ready to come to an understanding, I have decided to prepare, and if necessary to carry out, a landing operation against her.\" The words \"if necessary\" matter. He still hoped that the threat would be enough.",
    { events: ["fall-of-france", "dunkirk", "sea-lion"] },
    { h: "Four conditions" },
    "The directive said what had to happen before the troops could sail:",
    { list: [
      "The Royal Air Force had to be beaten down until it could not seriously oppose the crossing.",
      "British mines had to be swept from the crossing routes, and German minefields laid to seal off both sides.",
      "Heavy guns had to command the coast and the narrow part of the Channel.",
      "The Royal Navy had to be kept busy in the North Sea and the Mediterranean, and weakened by air and torpedo attacks."
    ] },
    "The first and the last mattered most, and neither was ever met.",
    { h: "The army and the navy disagree" },
    "The army, under Walther von Brauchitsch, wanted to land along a wide front, from the coast near Ramsgate to Lyme Bay in the west. That would stretch the defenders and let the Germans encircle London. The navy answered that it could protect only a narrow crossing near the Strait of Dover.",
    "Franz Halder, the army's chief of staff, said that a landing on the navy's narrow front would be like putting the troops \"right through the sausage grinder\". The final plan was a compromise that pleased nobody. Nine divisions would land between Folkestone and the Brighton area, with airborne troops coming down near Hythe.",
    "Hermann Göring, the head of the air force, took little interest. He thought that bombing could defeat Britain without a landing.",
    { h: "An invasion fleet of river barges" },
    "Germany had no real landing craft. It took barges from the rivers and canals of Germany, the Netherlands, Belgium and France, and cut openings into the bows of many of them so that troops and vehicles could get out. Most had no engine and would have been towed across by tugs.",
    { table: [
      ["What", "Number"],
      ["Barges collected", "About 2,400, of which about 800 had engines"],
      ["Transport ships the navy asked for", "155"],
      ["Tugs the navy asked for", "471"],
      ["Motor boats the navy asked for", "1,160"],
      ["Tanks converted to drive under water or float", "254"]
    ] },
    "The navy that had to protect them was small. It had lost ten destroyers in Norway that spring. It had about ten left.",
    { h: "Britain gets ready" },
    "Britain expected the attack. General Alan Brooke took command of the Home Forces on 19 July 1940. On 13 September he wrote that only about half of his 22 divisions were fit for mobile fighting.",
    { list: [
      "Nearly 1.5 million men had joined the Local Defence Volunteers, later called the Home Guard, by the end of June.",
      "About 18,000 pillboxes had been finished by the end of September.",
      "Signposts and station names were taken down to confuse an invader.",
      "Church bells were silenced from 13 June. They were to be rung only as a warning.",
      "At the start of September the navy had 67 destroyers and six cruisers ready to answer an invasion alarm, with hundreds of small patrol vessels."
    ] },
    "On the evening of 7 September, the day the mass bombing of London began, the code word \"Cromwell\" went out. It meant that invasion was thought to be imminent. In some places Home Guard units were called out and church bells were rung. No invasion came.",
    { h: "Put off, and put off again" },
    { table: [
      ["Date in 1940", "What happened"],
      ["2 July", "Hitler ordered planning to begin."],
      ["16 July", "Directive No. 16 called for everything to be ready by the middle of August."],
      ["End of July", "The navy said that it could not be ready before 15 September."],
      ["13 August", "The main German air offensive against Britain began."],
      ["3 September", "The landing was set for 21 September."],
      ["14 September", "Hitler told his commanders that control of the air had still not been won, and delayed his decision."],
      ["17 September", "He postponed the invasion with no new date."],
      ["19 September", "The fleet was ordered to disperse, to protect it from British bombing."],
      ["12 October", "The operation was called off until the spring. Preparations went on only to keep up the pressure on Britain."]
    ] },
    "British bombers had been attacking the crowded Channel ports night after night. By one estimate they destroyed about 12 percent of the barges.",
    "In December 1940 Hitler ordered preparations for the invasion of the Soviet Union. Sea Lion was put off again in 1941, and that September he ordered the remaining preparations to stop.",
    { events: ["battle-of-britain", "barbarossa"] },
    { h: "What occupation would have meant" },
    "German plans for a conquered Britain were harsh. An army order signed by Brauchitsch said that able-bodied men between 17 and 45 were to be interned and sent to the Continent.",
    "The SS drew up a wanted list, now known as the Black Book, with 2,820 names to be arrested. Franz Six, an SS officer and former professor, was chosen to run the security police in London. He was later sent to the Soviet Union instead, and was convicted at Nuremberg in 1948 for his part in the mobile killing units.",
    { events: ["subsequent-trials"] },
    { h: "Who stopped it?" },
    "The usual answer is the pilots of the RAF. The historian Christina Goulter agrees that the air was decisive. In her view the \"prime prerequisite for an invasion, namely, air superiority, had not been achieved\", and she gives credit to Bomber and Coastal Commands as well as to Fighter Command.",
    "The naval historian Andrew Gordon argues that this leaves out the Royal Navy, \"the largest operational fleet in the world\". Kurt Assmann, a German vice admiral who wrote about the plan in 1950, also thought that the lack of sea power was the deeper reason. He said that everyone in command was relieved when the failure in the air gave them grounds to cancel.",
    "The two answers fit together. Germany needed control of the air because it did not have control of the sea.",
    { h: "Could it have worked?" },
    "In 1974 the invasion was played out as a war game at the Royal Military Academy Sandhurst. The umpires included Adolf Galland, who had led German fighters in the Battle of Britain. In the game about 90,000 Germans got ashore on 22 September 1940 and took Folkestone and Newhaven. Then the Royal Navy caught the second wave at sea. The Germans on land ran short of supplies and surrendered after six days. All six umpires called the invasion a failure.",
    "A war game is not proof, but most historians also think that Sea Lion had little chance. Robert Forczyk, in a book of 2016, is more generous: he thinks that the first wave could have held a foothold, but would then have been stranded."
  ],
  uncertain: "How serious Hitler was is disputed. Gerd von Rundstedt, who would have commanded the landing armies, was convinced that it was a bluff, and Adolf Galland also said that the plans were not serious. Accounts of the shipping losses differ: one says that 80 barges were sunk on a single September day, while another counts 67 craft sunk and 173 damaged in all by 21 September. The number of names in the Black Book is given as 2,820 or as about 2,300. The British government's 1946 summary dates the cancellation until spring to 12 October 1940, and Assmann dates the cut in preparations to 15 October. The final landing plan, the barge and tank totals, the defence figures and the war game rest mainly on Wikipedia.",
  sources: ["hansard-sealion", "assmann-sealion", "directive-16", "rusi-naval", "rusi-air", "ncap-sealion", "whn-sealion", "wiki-sealion", "wiki-sealion-game", "wiki-antiinvasion", "wiki-six"],
  photo: { src: "sea-lion-barges.jpg", alt: "Black and white aerial photograph of rows of barges packed into the harbour at Boulogne", caption: "German invasion barges waiting in Boulogne harbour, photographed from the air by the RAF in 1940.", credit: "RAF official photographer, Imperial War Museums MH 6657", url: "https://commons.wikimedia.org/wiki/File:BoulogneBarges1940.jpg" }
},
{
  id: "sinking-of-the-bismarck",
  title: "The sinking of the Bismarck",
  era: "ww2",
  topic: "Sinking of the Bismarck, 1941",
  intro: "In May 1941 Germany's newest battleship broke out into the Atlantic to hunt convoys. She never met one. She destroyed the most famous ship of the Royal Navy in minutes, was chased for three days by almost everything Britain had at sea, and was crippled by a torpedo from a biplane. More than 3,400 sailors died in those four days.",
  five: {"who":"Admiral Günther Lütjens and Captain Ernst Lindemann with the battleship Bismarck and the heavy cruiser Prinz Eugen. Against them the British Home Fleet under Admiral John Tovey and Force H from Gibraltar under Vice Admiral James Somerville.","when":"The German ships sailed from Gotenhafen on 18 and 19 May 1941. HMS Hood was lost on 24 May. The Bismarck sank on the morning of 27 May.","what":"A raid on Atlantic shipping turned into a chase from Greenland almost to France. British cruisers, codebreakers, a flying boat, torpedo planes, destroyers and battleships each did a part of it.","why":"Germany wanted to cut the sea routes that fed and armed Britain. Britain could not let a ship like this loose among its convoys, and after the loss of the Hood it would not.","after":"The raid sank no merchant ship. Hitler allowed no more battleship raids into the Atlantic, and the sea war was left to the submarines. Of more than 2,200 men aboard the Bismarck, about 115 lived. Of 1,418 on the Hood, three did."},
  photo: {"src":"bismarck-burning-1941.jpg","alt":"A rough sea with a ship on the horizon, smoking, among tall splashes.","caption":"The Bismarck on fire among shell splashes on the morning of 27 May 1941.","credit":"Lieutenant J. H. Smith, Royal Navy, Imperial War Museums A 4386","url":"https://commons.wikimedia.org/wiki/File:Battleship_Bismarck_burning_and_sinking_1941.jpg"},
  faces: {"Bismarck":"","Dennis Briggs":"","King George V":"","George V":""},
  ships: {"gb-king-george-v-1939-ship":["sea himself in HMS [King George V]"],"de-bismarck":["the new battleship [Bismarck] came","the crew of the [Bismarck] numbered"],"gb-hood":["the battlecruiser [Hood], the","aboard the [Hood] when she"],"gb-sheffield":["men of the [Sheffield] were killed"],"gb-prince-of-wales-1939":["of the new [Prince of Wales] were killed"]},
  body: [
    "In the spring of 1941 Britain stood almost alone, and it lived by its convoys. German submarines were sinking them from below. The German navy wanted to show that its big ships could do the same from above. This is the story of the one voyage of its greatest ship.",
    {"map":"bismarck-1941"},
    {"h":"The ship and the plan"},
    "The year had begun well for the raiders. From January to March Günther Lütjens had led the battleships Scharnhorst and Gneisenau across the Atlantic. They sank or captured 22 ships and came safely into Brest. Erich Raeder, the head of the navy, wanted to go on at once with something bigger.",
    "So the new battleship Bismarck came into the plan. She was 251 meters long, displaced over 50,000 tons with full tanks, and carried eight 15-inch guns. She could do 30 knots. With her went the heavy cruiser Prinz Eugen. The operation was called Rheinübung, Rhine Exercise.",
    "The orders were clear. The target was merchant ships. The Bismarck was to draw off the warships that guarded a convoy, and Prinz Eugen was to sink what was left. She was not to look for a fight with equals. Scharnhorst and Gneisenau should have joined from Brest, but one had engine trouble and the other had been torpedoed. Lütjens would rather have waited. Raeder pressed him to go.",
    {"h":"Seen from the first day"},
    "The secret did not last two days. On 20 May the Swedish cruiser Gotland met the ships in the Kattegat and reported them to Stockholm. By that evening the British naval attaché there, Henry Denham, had passed the news to London.",
    "The next day Spitfires searched the coast of Norway. In the early afternoon Michael Suckling, who was 20 and was called Babe by his comrades, saw two big warships in a fjord near Bergen and photographed them from about 25,000 feet. He flew the prints south himself, ran short of fuel near his home in Nottinghamshire, and went on by car through the night.",
    {"gallery":[{"src":"bismarck-norway-1941.jpg","alt":"View from high above of a dark fjord between bare rocks, with several ships at anchor.","caption":"The fjord near Bergen on 21 May 1941, photographed by Michael Suckling from his Spitfire. The Bismarck lies among smaller ships.","credit":"Michael Suckling, Royal Air Force, Imperial War Museums CS 159","url":"https://commons.wikimedia.org/wiki/File:Bismarck_reconnaissance.jpg"},{"src":"bismarck-suffolk-bridge-1941.jpg","alt":"An officer in a duffel coat and cap stands at the windows of a ship's bridge, eating a sandwich.","caption":"The captain of HMS Suffolk eats a sandwich on the bridge during the shadowing. He did not leave it.","credit":"Lieutenant R. G. G. Coote, Royal Navy, Imperial War Museums A 4330","url":"https://commons.wikimedia.org/wiki/File:HMS_Suffolk_Captain.jpg"}]},
    "John Tovey now had to guess which way they would come. He sent the battlecruiser Hood, the largest ship in the navy for twenty years, and the brand new battleship Prince of Wales toward Iceland. On the evening of 22 May he heard that the fjord was empty, and put to sea himself in HMS King George V.",
    "On the evening of 23 May the cruiser Suffolk met the Germans in the Denmark Strait, between Greenland and Iceland. Her sister Norfolk came up, was fired on and slipped into the fog. All night the two ships of Frederic Wake-Walker hung on with their radar and called out the enemy's course.",
    {"h":"Eight minutes: the loss of HMS Hood"},
    "Lancelot Holland brought Hood and Prince of Wales in at dawn on 24 May. Hood opened fire at 5:52 in the morning at about 15 miles. Holland wanted to get close quickly, because his old ship had thin deck armor and was weakest against shells that fell from far away. That meant that only his forward guns could fire.",
    "At about six o'clock he began to turn so that all his guns could bear. Then a salvo from the Bismarck came down. A sheet of flame went up near the mainmast, the ship broke apart, and in some three minutes she was gone.",
    "Ted Briggs, an 18-year-old signalman, was on the bridge beside Holland. He did not hear the explosion. He was dragged under with the ship, and then came up again. There were 1,418 men aboard the Hood when she went into action. A destroyer found three: Briggs, Bob Tilburn and William Dundas. They had been on their rafts for two or three hours, talking to keep each other awake.",
    {"gallery":[{"src":"bismarck-hood-last-photo-1941.jpg","alt":"A large warship in the distance, seen past the raised guns of another ship.","caption":"The last photograph of HMS Hood, taken from HMS Prince of Wales on 24 May 1941 as they went into action.","credit":"Photographer unknown, Imperial War Museums HU 50190","url":"https://commons.wikimedia.org/wiki/File:HOOD023.jpg"},{"src":"bismarck-hood-painting.jpg","alt":"Painting of a ship broken in two under a huge column of smoke, with another warship steaming past.","caption":"The end of HMS Hood, with HMS Prince of Wales in front. A painting by the German artist J. C. Schmitz-Westerholt.","credit":"J. C. Schmitz-Westerholt, US Army and US Naval Historical Center","url":"https://commons.wikimedia.org/wiki/File:Sinking_of_HMS_Hood.jpg","label":"Painting"},{"src":"bismarck-tilburn-1941.jpg","alt":"A sailor in a long coat walks along a street hand in hand with a small boy.","caption":"Bob Tilburn, one of the three survivors of HMS Hood, at home in Leeds with his little brother in June 1941.","credit":"Press agency photographer, Imperial War Museums HU 50191","url":"https://commons.wikimedia.org/wiki/File:HMS_Hood_HU50191.jpg"}]},
    "Now both German ships fired at Prince of Wales. Her builders were still aboard, mending her gun turrets. A shell passed through her bridge and killed nearly everyone there except Captain John Leach and a few others. Thirteen men of the new Prince of Wales were killed. Leach turned away under smoke.",
    "But she had hit the Bismarck three times. One shell cut off about 1,000 tons of fuel in the bow, and the ship left a broad trail of oil. Ernst Lindemann wanted to go after the damaged Prince of Wales and finish her. Lütjens said no. He gave up the raid for his big ship and turned for France.",
    {"events":["denmark-strait"]},
    {"h":"Lost and found"},
    "Winston Churchill and the navy wanted one thing only now. Ships were called from convoys, from harbors and from Gibraltar. That evening Lütjens turned on his pursuers for a few minutes, and Prinz Eugen got away to the south unseen. She reached Brest on 1 June without having sunk anything.",
    "Late that night nine Swordfish took off from the new carrier Victorious into wind and rain. Many of the crews had hardly any practice. Eugene Esmonde led them in, and one torpedo struck the thick armor amidships. It did little harm, but a German sailor was killed, the first of so many.",
    {"gallery":[{"src":"bismarck-victorious-swordfish-1941.jpg","alt":"Biplanes crowded together with folded wings on the wet after deck of an aircraft carrier.","caption":"Swordfish on the deck of HMS Victorious before the attack of 24 May 1941.","credit":"Royal Navy, Imperial War Museums A 4090","url":"https://commons.wikimedia.org/wiki/File:Swordfish_on_HMS_Victorious_before_strike_on_Bismarck.jpg"}]},
    "Then the Bismarck vanished. Around three in the morning of 25 May she swung round behind the cruisers and crossed their track. She was free, and did not know it. The ship still picked up British radar, and Lütjens believed that he was being followed. That morning he sent a long radio message home. British listening stations took bearings on it.",
    "The bearings were worked out wrongly on the flagship, and for some hours much of the fleet steamed the wrong way, to the northeast. The Bismarck passed about 100 miles behind Tovey. At Bletchley Park, meanwhile, a German air force signal was read. Jane Fawcett, aged 20, was one of the young women who typed out such messages, and she saw in it the word Brest. It agreed with what the navy had come to believe: the ship was running for France.",
    "On 26 May, at ten past ten in the morning, a Catalina flying boat from Northern Ireland came out of the clouds and saw her. The commander was Dennis Briggs of the Royal Air Force. At the controls sat Leonard B. Smith, an ensign of the US Navy. America was neutral, so this was kept quiet. The plane was hit, but it got away and reported.",
    "She was about 700 miles from Brest. By the next day German aircraft could cover her. Tovey was behind her and nearly out of fuel. Only one force lay between her and France: James Somerville's, coming up from Gibraltar with the carrier Ark Royal.",
    {"h":"The Swordfish"},
    "The Swordfish was a biplane of wood, metal tube and cloth, with open cockpits. Its crews called it the Stringbag. It was so slow that it could take off from a deck heaving in a gale, when nothing faster could. Fifteen of them took off from Ark Royal at ten to three that afternoon.",
    "They nearly sank a British ship. Nobody had told them that the cruiser Sheffield had gone ahead to shadow the enemy. Eleven torpedoes went into the water around her. Her captain, Charles Larcom, held his fire and dodged them. Some of the torpedoes blew up by themselves as they hit the waves. The mistake had a use after all: the magnetic firing pins were no good, and the next ones were set to go off on contact.",
    "At a quarter past seven in the evening fifteen planes went again. It was the last chance before dark. In the thick cloud the formation broke up, and they came down in twos and threes from all sides, a few feet above the waves, into the fire of every gun on the ship. One came home with 175 holes in it. None was shot down.",
    {"gallery":[{"src":"bismarck-swordfish-torpedo-1941.jpg","alt":"Sailors push a torpedo on a trolley under the nose of a biplane on a ship's deck.","caption":"A torpedo is loaded under a Swordfish on HMS Ark Royal, 1941.","credit":"Royal Navy, Imperial War Museums A 3815","url":"https://commons.wikimedia.org/wiki/File:Fairey_Swordfish_being_loaded_with_a_torpedo_on_the_deck_of_HMS_Ark_Royal_(91)_in_1941._(48831444676).jpg"},{"src":"bismarck-swordfish-returns-1941.jpg","alt":"A single biplane flies low over the sea toward the camera.","caption":"A Swordfish comes back to HMS Ark Royal after an attack on the Bismarck, May 1941.","credit":"Lieutenant S. J. Beadell, Royal Navy, Imperial War Museums A 4100","url":"https://commons.wikimedia.org/wiki/File:HMS_Ark_Royal_Swordfish.jpg"}]},
    "Two torpedoes hit. One did little. The other struck the stern, and the rudders jammed at 12 degrees to port. The ship turned in a circle, and when she came out of it she was heading northwest, into the wind and toward Tovey. Her engines were sound, but she could not steer. Divers could not work in the flooded rooms, with the sea rushing in and out.",
    "On the way the Bismarck found Sheffield in her sights and fired six salvos. Three men of the Sheffield were killed by splinters. At first Tovey did not believe the cruiser's report that the enemy had turned toward him.",
    {"h":"Whose torpedo?"},
    "Nobody can say for certain who fired the shot that decided it. John Moffat is most often named, and the Royal Navy has honored him for it. The family of another pilot, Kenneth Pattisson, believes it was his. Terry Goddard, the observer in a third plane, saw a great explosion behind him and was sure to the end that it was his crew's. In the cloud and the dark, with planes coming from every side, each saw only a part.",
    {"h":"The last night"},
    "Lütjens knew what it meant. Shortly before midnight he sent word that the ship could not be maneuvered and that they would fight to the last shell.",
    "Philip Vian's destroyers closed in around her. The Polish destroyer Piorun came first. Her captain, Eugeniusz Pławski, took on the battleship alone with his small guns for the better part of an hour, and is said to have signaled that he was a Pole. All night the others ran in through the waves to fire torpedoes and star shells. They probably did not hit. But no one on the Bismarck slept.",
    "One German submarine was there. U-556 had trained beside the Bismarck in the Baltic. Her captain, Herbert Wohlfarth, had drawn up a comic certificate in which the little boat promised to protect the big ship. On the evening of 26 May the carrier Ark Royal and a battleship ran straight past him. He had already used his last torpedo on a convoy. He could only report and watch the gun flashes.",
    "Toward morning Lütjens wanted to save the ship's war diary. The catapult for the seaplane was broken, and the plane that was to carry it went over the side. He asked for a submarine to fetch it. U-556 had too little fuel left, and no other came in time.",
    {"gallery":[{"src":"bismarck-piorun-1941.jpg","alt":"Rows of sailors stand on the crowded deck of a destroyer.","caption":"The crew of the Polish destroyer Piorun at Plymouth after the fight with the Bismarck.","credit":"Polish government in exile, Ministry of Information","url":"https://commons.wikimedia.org/wiki/File:ORP_Piorun2.jpg"}]},
    {"h":"The last battle, 27 May 1941"},
    "Tovey waited for daylight. A gale was blowing from the northwest, and he wanted the enemy to be clear against the bright eastern sky. At 8:43 he saw her, about 14 miles off. Rodney fired first at 8:47, and King George V a minute later.",
    "The Bismarck answered at once and straddled Rodney with an early salvo. But she could not hold a course, and her men had not slept. Frederick Dalrymple-Hamilton steered his old battleship so well that no shell hit her. At 9:02 one of Rodney's 16-inch salvos tore into the bridge. It may have killed Lütjens and Lindemann. Soon the fire control was gone and the forward turrets were silent.",
    {"table":[["Time on 27 May","What happened"],["8:43","Tovey's flagship sights the German battleship at 25,000 yards."],["8:47","Rodney opens fire. Tovey's flagship follows a minute later, and the enemy replies at about 8:49."],["9:02","A salvo from Rodney wrecks the bridge and the fire control."],["About 9:30","The last of her main guns falls silent. The order is given to scuttle the ship."],["10:15","Range 3,300 yards. Tovey finds her a wreck without a gun firing and breaks off for lack of fuel."],["10:20 to 10:36","HMS Dorsetshire hits her with torpedoes from both sides."],["10:37 to 10:40","She turns over and sinks by the stern."],["11:40","A suspected submarine ends the rescue."]]},
    "For the last half hour it was not a battle. Rodney came so close that her guns fired almost level. The four big British ships shot off 2,876 shells, and some 300 or 400 may have hit. Fires burned from end to end. British sailors who watched it spoke of it with horror all their lives. Her flag was still flying, and no one aboard could have struck it. Without that, the shooting went on.",
    {"gallery":[{"src":"bismarck-rodney-firing-1941.jpg","alt":"A warship low on the horizon under a cloud of gun smoke, with another smoke cloud far to the left.","caption":"HMS Rodney, right, fires at the Bismarck, whose smoke is on the left, 27 May 1941.","credit":"Royal Navy, Imperial War Museums MH 15931","url":"https://commons.wikimedia.org/wiki/File:Rodney_firing_on_Bismarck.png"}]},
    "Below decks the first officer, Hans Oels, passed the order to open the valves and set the charges. He was killed soon after, with about a hundred men, when a shell burst among a crowd trying to get out. Some 800 reached the sea.",
    {"h":"In the water"},
    "The captain of the Dorsetshire, Benjamin Martin, had come up from the ranks. His own father had drowned with a British battleship. He stopped his cruiser among the swimmers, and his men let down ropes. The sea was covered with oil, and waves as high as houses lifted the ship. Men with frozen hands could not hold on.",
    "Then a lookout reported something that might be a periscope. A cruiser lying still was an easy target, and the Admiralty had warned of submarines. Martin ordered full speed. Hundreds were left behind, many of them already at the ropes. Burkard von Müllenheim-Rechberg, the highest officer to be saved, by his own account pleaded with Martin to go back. No submarine attacked that day.",
    {"gallery":[{"src":"bismarck-survivors-1941.jpg","alt":"Looking down a ship's side at dozens of men in the water, holding on to ropes.","caption":"Men of the Bismarck are pulled up the side of HMS Dorsetshire, 27 May 1941.","credit":"Royal Navy, Imperial War Museums ZZZ 3130C","url":"https://commons.wikimedia.org/wiki/File:HMS_Dorsetshire_Bismarck_survivors.jpg"}]},
    "A German submarine, U-74, pulled three more men out of the sea that evening. A weather ship found two on a raft the next day. That was all.",
    {"table":[["Picked up by","German records","Wikipedia","Tovey's dispatch"],["HMS Dorsetshire","86","85","79"],["HMS Maori","25","25","24"],["U-74","3","3","not given"],["Weather ship Sachsenwald","2","2","not given"],["In all","116","115","103 on the two British ships"]]},
    "One of them, Gerhard Lüttich, died on the Dorsetshire the next day and was buried at sea with honors. Before the raid the crew of the Bismarck numbered 2,065. With the admiral's staff, prize crews and reporters, there were more than 2,200 aboard. About 2,100 died.",
    {"events":["bismarck-sunk"]},
    {"h":"Who sank her?"},
    "The British said that they had. The survivors said that they had done it themselves, so that the enemy should not have her. The wreck has settled part of it. Robert Ballard found it on 8 June 1989, upright on the sea floor at about 4,790 meters, west of Brest.",
    "The divers and engineers who have studied it mostly agree. British shells had destroyed her as a fighting ship, and she was filling with water and would have gone down in time. The charges and the last torpedoes made it quicker. They differ on how much quicker: some say minutes, some say a day.",
    {"h":"What came of it"},
    "The cost went on for a day. On 28 May German bombers caught the destroyer Mashona on her way home and sank her. One officer and 45 men died.",
    "British codebreakers then helped to round up the ships that had been sent out to supply the raid. Seven of nine were caught in a little over two weeks. Hitler forbade any more such voyages. The Bismarck's sister, Tirpitz, spent the war hiding in Norway. From then on it was the submarines that Britain had to beat.",
    "On the evening of 27 May Franklin Roosevelt spoke on the radio. He declared an unlimited national emergency and said that the supplies for Britain must and would get through. He did not mention the Bismarck. The speech had been planned before. But Americans heard it on the day the news came in, and it was welcome in London.",
    "Tovey wrote that the Bismarck had put up a gallant fight against impossible odds. Years later men who had shot at each other that morning met as friends. Ted Briggs was often among them. He went out to the wreck of the Hood in 2001 and left a plaque there with the names of his shipmates. He was the last of the three, and died in 2008.",
    {"gallery":[{"src":"bismarck-aircrew-1941.jpg","alt":"Five men in white tropical uniform stand in a row in front of a biplane.","caption":"Airmen decorated for the attacks on the Bismarck. From left: P. D. Gick, Eugene Esmonde, V. K. Norfolk, L. D. Sayer and A. L. Johnson.","credit":"Lieutenant S. J. Beadell, Royal Navy, Imperial War Museums A 5826","url":"https://commons.wikimedia.org/wiki/File:Bismarck_aircrew_rewarded.jpg"}]},
    {"events":["battle-of-the-atlantic","ultra","lend-lease"]}
  ],
  sources: ["bis-tovey","bis-tovey-hunt","bis-tovey-night","bis-tovey-end","bis-somerville","bis-strait","bis-last","bis-rhein","en-bismarck","bis-kb-rhein","bis-kb-last","bis-kb-crew","bis-kb-wreck","bis-navweaps","bis-iwm","bis-rn-hood","bis-rn","bis-smith","bis-uboat-log","bis-ncap","bis-suckling","bis-statz","bis-kuhnt","bis-goddard","bis-surrender","bis-fdr","bis-berlin",{"title":"The Second World War: A Complete History, revised edition (1991), chapters 14 and 17, pages 185, 186 and 227","publisher":"Martin Gilbert"},{"title":"Sink The Bismarck: The Final 24 Hours Of WW2's Most Feared Warship (video documentary; transcript supplied by Joseph O'Malley)","publisher":"War Stories, on YouTube","url":"https://www.youtube.com/watch?v=jagNwtFDd94"}],
  uncertain: "The figures differ. Hood: most sources give 1,415 dead and three saved, and so 1,418 aboard, but others have 1,419 aboard, 1,428 dead, or, in Martin Gilbert, a crew of 1,500. Bismarck: the number aboard was never recorded exactly, and Gilbert gives 2,300 dead. She sank at 10:37 by Tovey's dispatch, 10:39 by the Dorsetshire's signal and 10:40 in most books. Wikipedia counts two torpedo hits by the Dorsetshire, and the marine engineers count three. Tovey thought that his destroyers had scored in the night, and later study found no such hits. Some German and British sources put the first sailing on 18 May and others on the 19th, because the two ships left separately. The documentary that prompted this page says that the two earlier raiders sank 48 ships of 270,000 tons. Other sources give 22 ships of about 115,600 tons. It calls Prinz Eugen a light cruiser, but she was a heavy one. Its length of 241 meters is that of the waterline. It says that no British warship was as fast, but British cruisers, and the battlecruiser Renown, could match her or do better. It puts the closest range at about 2,000 yards, where the Royal Navy says 2,750 and Tovey 3,300. Some British sailors believed that they saw signals of surrender. No record confirms it. Whether anyone really wanted to put John Leach and Frederic Wake-Walker on trial for breaking off on 24 May is doubted, because it rests on letters that Tovey wrote after the war."
},
{
  id: "siege-of-leningrad-account", title: "The siege of Leningrad: a detailed account", era: "ww2", topic: "The siege of Leningrad",
  intro: "For 872 days a city of more than two million people was cut off, shelled and starved on purpose. It did not surrender.",
  five: {
    who: "The German army, with Finland's to the north, against the Red Army and about 2.5 million civilians in the city.",
    when: "8 September 1941 to 27 January 1944, 872 days.",
    what: "The city was cut off, shelled and starved. Its only supply line ran across Lake Ladoga.",
    why: "Leningrad had arms factories, the Baltic Fleet and a great name in the history of the revolution. Hitler chose to let hunger do the work, and German leaders did not want to feed its people.",
    after: "The city did not surrender. About 800,000 to a million civilians died, most of them from hunger. Starving civilians as a method of war was banned in 1977." },
  photo: { src: "leningrad-1941.jpg", alt: "Anti-aircraft guns fire at night, with the dome of a cathedral behind them",
    caption: "Anti-aircraft guns fire near St. Isaac's Cathedral in Leningrad, 24 November 1941.",
    credit: "Boris Kudoyarov", url: "https://commons.wikimedia.org/wiki/File:Anti_aircraft_Leningrad_1941.JPG" },
  body: [
    "Leningrad is the city now called St. Petersburg. It was the capital of the tsars, and it was renamed after Lenin in 1924. In 1991 it took back its old name. From 8 September 1941 to 27 January 1944 it was under siege. People often call this the 900 days. The exact count is 872.",
    "It was one of the deadliest sieges in history. Most of the civilians who died were not killed by bombs or shells. They starved.",
    { h: "Why Leningrad?" },
    "Leningrad was one of the three main goals of the German invasion that began on 22 June 1941. It made about a tenth of the Soviet Union's industrial goods, and its factories built tanks and guns. The Baltic Fleet was based nearby at Kronstadt. It was also the birthplace of the Bolshevik revolution, which Hitler wanted to wipe out.",
    "Army Group North, about 500,000 men under Field Marshal Wilhelm Ritter von Leeb, drove through the Baltic states towards it. Civilians were sent out to dig trenches and anti-tank ditches. Marshal Kliment Voroshilov commanded the defence, and Andrei Zhdanov ran the city's Communist Party.",
    { events: ["barbarossa", "winter-war"] },
    { h: "The ring closes" },
    { table: [
      ["Date", "What happened"],
      ["End of August 1941", "The Germans took the rail junction at Mga and cut the last railway to the rest of the country."],
      ["4 September", "German guns began to shell the city."],
      ["8 September", "The Germans took Shlisselburg on Lake Ladoga and closed the last road. Bombers set fire to food and oil stores the same day."],
      ["September", "Georgy Zhukov replaced Voroshilov. The front held at the edge of the city, and Hitler moved most of his tanks away to attack Moscow."],
      ["8 November", "The Germans took Tikhvin, the railway town that fed the lake route."],
      ["December", "The Red Army won Tikhvin back, and the supply line survived."]
    ] },
    "About 2.5 million civilians were inside. More than 600,000 had left before the ring closed, but the authorities had been slow to send people away and had not stored enough food.",
    { h: "A decision to starve the city" },
    "Hitler had decided not to fight for Leningrad street by street. He meant to surround it, shell and bomb it, and let hunger do the rest. German leaders did not want to feed its people.",
    "On 7 October 1941 General Alfred Jodl signed an order that Hitler would not accept the surrender of Leningrad or Moscow, even if it was offered. At Nuremberg he said that the army feared the cities would be mined, as Kyiv had been. No surrender was ever offered.",
    "German commanders also feared that starving people would try to come out through their lines. Artillery was ordered to fire on them far from the front, so that the infantry would be spared from shooting civilians. A postwar court found that Leeb knew of this order and approved it.",
    { h: "Finland's part" },
    "Finland had lost land north of Leningrad to the Soviet Union in the Winter War. In 1941 it joined the German attack to win that land back. Its army stopped near the old border, north of the city, and at the River Svir to the east of Lake Ladoga. Its commander, Marshal Carl Gustaf Mannerheim, refused German requests to push on.",
    "That refusal helped the city to survive. But the Finnish army also closed the northern side of the ring. Many Finnish historians have said that Finland did not really take part in the siege. Others, including two Finnish military historians, say that its troops were an essential part of it.",
    { h: "125 grams of bread" },
    "Bread was rationed according to a person's work, and the ration was cut again and again. Other food on the ration cards often could not be had.",
    { table: [
      ["Daily bread ration", "Manual workers", "Children", "Other dependants"],
      ["2 September 1941", "600 grams", "300 grams", "300 grams"],
      ["12 September 1941", "500 grams", "300 grams", "250 grams"],
      ["20 November to 25 December 1941", "250 grams", "125 grams", "125 grams"]
    ] },
    "The smallest ration weighed about as much as three or four thin slices of bread, and part of it was sawdust and other fillers. People ate wallpaper paste and their pets. They burned furniture and books to keep warm. Most homes had no electricity, heating or running water, and in January the temperature fell to about 40 degrees below zero.",
    { gallery: [{ src: "leningrad-water-1942.jpg", alt: "People in heavy winter coats kneel and bend over a channel in the icy street, dipping pots and buckets into the water", caption: "People draw water from a channel in the icy street. A frame from the Soviet documentary \"Leningrad in Combat\", filmed in the siege and released in 1942.", credit: "Leningrad Newsreel Studio, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B3%D1%80%D0%B0%D0%B4_%D0%B2_%D0%B1%D0%BE%D1%80%D1%8C%D0%B1%D0%B5_(1942)_%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D1%84%D0%B8%D0%BB%D1%8C%D0%BC.webm" }] },
    "In the worst months of that winter as many as 100,000 people died. Families pulled their dead to the cemeteries on sledges, and many bodies lay in the streets until spring.",
    "Hunger also led to crime. People were robbed and murdered for ration cards. Police records released decades later show that about 2,000 people were arrested for cannibalism. The secret police went on hunting for political enemies too. In the first 15 months of the war 5,360 people in the city were executed.",
    { h: "Tanya Savicheva's diary" },
    "Tanya Savicheva was 11 when the siege began. In a small notebook she wrote down the date on which each member of her family died: her sister Zhenya, her grandmother, her brother Leka, two uncles, and on 13 May 1942 her mother. The last pages say: \"The Savichevs are dead. Everyone is dead. Only Tanya is left.\"",
    "She was taken out of the city that August but never recovered, and she died of tuberculosis on 1 July 1944. She did not know that a sister and a brother were still alive. Her sister Nina found the notebook after the war.",
    { h: "The Road of Life" },
    "Lake Ladoga, to the east, was the one gap in the ring. Barges crossed it under air attack in the autumn of 1941. When the lake froze, an army of drivers made a road over the ice. The first supplies went by horse and sledge, and the first column of 60 trucks crossed on 22 November. Trucks fell through the ice or were bombed, and about 1,000 were lost.",
    { list: [
      "Between 22 January and 15 April 1942 about 554,000 civilians were driven out over the ice.",
      "In that first winter the road carried about 356,000 tons of supplies, most of it food.",
      "From June 1942 a fuel pipeline ran along the bed of the lake. Electric cables followed.",
      "The road opened again the next winter, until a railway could take over."
    ] },
    "Those who stayed cleared the streets of rubble and bodies in the spring of 1942 and planted vegetables in the parks. By the end of that year deaths and evacuation had cut the population to about 637,000.",
    { h: "Science and music" },
    "At the city's plant institute, scientists guarded one of the world's largest collections of seeds. About nine of them starved to death rather than eat it. Its founder, Nikolai Vavilov, had been arrested in 1940 and died in a Soviet prison in January 1943.",
    "The composer Dmitri Shostakovich served in a fire brigade and wrote most of his Seventh Symphony in the city before he was evacuated. On 9 August 1942 it was played in Leningrad itself. Only about 15 members of the radio orchestra could still play, so the conductor, Karl Eliasberg, filled the seats with army musicians. Three players died during the rehearsals.",
    "Soviet guns shelled the German batteries first to keep them quiet. Loudspeakers carried the concert through the city and towards the German lines.",
    { h: "Breaking the ring" },
    { table: [
      ["Date", "Soviet attack", "Result"],
      ["January to June 1942", "General Kirill Meretskov's forces attacked along the River Volkhov.", "The attack failed. The 2nd Shock Army was surrounded and destroyed. Its commander, Andrey Vlasov, was captured and later worked for the Germans."],
      ["August to October 1942", "A second attack, near Sinyavino.", "It failed, but it spoiled a German plan under Erich von Manstein to take the city."],
      ["12 to 18 January 1943", "Operation Iskra, or \"Spark\". Leonid Govorov attacked from the city and Meretskov from outside.", "The two forces met and opened a narrow corridor south of the lake. The first train arrived on 7 February."],
      ["14 to 27 January 1944", "A great offensive with about 1.25 million men.", "The Germans were driven back from the city, and the siege was over."]
    ] },
    "On the evening of 27 January 1944 guns fired a salute over Leningrad.",
    { h: "The cost" },
    { table: [
      ["Who", "Number", "Where the figure comes from"],
      ["Civilians who died of hunger", "632,253", "Soviet report read at Nuremberg in 1946"],
      ["Civilians, all causes", "About 800,000 to 1 million", "Later historians"],
      ["Civilians killed by bombs and shells", "16,747, with 33,782 wounded", "The same Soviet report"],
      ["Soviet soldiers dead or captured", "About 620,000", "One historian's estimate, for the fronts around the city"],
      ["Civilians evacuated", "Between 1 and 1.7 million", "Estimates differ on the dates they cover"]
    ] },
    { h: "Was it a crime?" },
    "Soviet prosecutors described the siege at the main Nuremberg trial in February 1946. The director of the Hermitage museum, Joseph Orbeli, gave evidence about the shelling of its buildings.",
    "Leeb and his successor, Georg von Küchler, were tried in the later High Command case. The American judges ruled that starving a besieged place was legal under the laws of war as they stood. \"We might wish the law were otherwise,\" they wrote, \"but we must administer it as we find it.\" Both men were convicted of other crimes. Leeb was freed for time served, and Küchler was sentenced to 20 years.",
    "Starving civilians as a method of war was banned in 1977, in new protocols to the Geneva Conventions. In October 2022 a St. Petersburg court called the siege a genocide. Some historians agree with that word, and others do not use it.",
    { events: ["nuremberg-opens", "subsequent-trials"] },
    { h: "How it was remembered" },
    "The city's fame did not protect its leaders. In the Leningrad Affair of 1949 to 1951 many of them were dismissed and some were shot. The museum of the siege was closed, and it did not reopen until 1989. For decades official accounts spoke of heroism and said little about the worst of the hunger.",
    "Piskaryovskoye cemetery, where about 420,000 civilians and 50,000 soldiers lie in mass graves, opened as a memorial in 1960. Words by the poet Olga Berggolts are cut into its wall: \"No one is forgotten, nothing is forgotten.\" The city still marks 27 January every year.",
    { events: ["leningrad", "moscow-1941", "stalingrad", "kursk"] }
  ],
  uncertain: "The number of dead will never be known exactly. Records broke down in the first winter, and refugees in the city were often not counted. Estimates of civilian deaths run from about 600,000 to more than a million, and a Russian court used the figure 1,093,842 in 2022. Sources differ by a few days on when Mga fell and on when Zhukov took command. Historians also disagree about how much the burned food stores mattered, since they may have held only a small part of what the city needed. Some accounts say that Tanya's diary was shown at the Nuremberg trials, but this is probably not true. The figures for the ice road, the concert and the cemetery rest mainly on Wikipedia.",
  sources: ["bidlack-leningrad", "ehne-leningrad", "we-leningrad", "history-leningrad", "imt-leningrad", "imt-orbeli", "imt-jodl-leningrad", "hct-leningrad", "wiki-starvation", "yle-leningrad", "npr-leningrad", "kean-seeds", "novaya-leningrad", "wiki-leningrad", "wiki-leningrad-effect", "wiki-road-of-life", "wiki-leningrad-premiere", "wiki-savicheva", "wiki-piskaryovskoye"]
},
{
  id: "tide-turns-1942", title: "The tide turns for the Allies: the winter of 1942 to 1943", era: "ww2", topic: "The tide turns, winter 1942",
  ships: { "de-type7c": ["Petard forced [U-559] to"] },
  intro: "In the summer of 1942 Germany, Italy and Japan were still advancing. By the spring of 1943 they had been stopped in Egypt, in Russia and in the Pacific, and soon after in the Atlantic.",
  five: {
    who: "The armies, navies and air forces of the Soviet Union, the British Empire and Commonwealth, the United States and their allies, against Germany, Italy, Japan and the countries that fought beside Germany in Russia.",
    when: "The core of it ran from 23 October 1942, the first night of El Alamein, to 9 February 1943, when Guadalcanal was declared secure. The Atlantic followed in May 1943.",
    what: "The Axis lost at El Alamein, on and around Guadalcanal, and at Stalingrad. Allied troops landed in French North Africa. After a last winter of heavy losses, the convoys beat the submarines.",
    why: "The Axis had spread too few men, ships and trucks over too much of the world. The Allies now had more of nearly everything, had learned from their defeats, and could often read enemy messages.",
    after: "The Axis had lost the initiative for good, though not the power to hit back. Germany won battles at Kasserine and Kharkov, and more than two years of war still lay ahead." },
  photo: { src: "el-alamein-infantry-1942.jpg", alt: "Silhouetted British soldiers run forward through dust and smoke with fixed bayonets.", caption: "British infantry at El Alamein, dated 24 October 1942. Sergeant Len Chetwyn of the army film unit was known for staging scenes behind the lines, and this may be one of them.", credit: "Sgt Len Chetwyn, Imperial War Museums, E 18474", url: "https://commons.wikimedia.org/wiki/File:El_Alamein_1942_-_British_infantry.jpg" },
  body: [
    "Look at a map from the summer of 1942 and the war seems to be going one way. German troops were driving for the Volga River and the oil of the Caucasus. Erwin Rommel stood at El Alamein, the last strong position before the Nile. Japan held an empire that ran from Burma to the Solomon Islands. German submarines were sinking ships faster than the Allies could replace them.",
    "Within about seven months all of that had changed. No single battle did it. What made this winter different is that the Axis was beaten in so many places at nearly the same time, and could not make good what it lost.",
    "Martin Gilbert used the same image in his history The Second World War. He called his chapter on these weeks \"The turn of the tide for the Allies, winter 1942\".",
    { map: "tide-turns" },
    { h: "Seven months at a glance" },
    { table: [
      ["Date", "What happened"],
      ["23 October to 4 November 1942", "The British Eighth Army breaks Rommel's front at El Alamein in Egypt."],
      ["30 October", "Sailors from HMS Petard take code books from a sinking submarine, U-559."],
      ["8 November", "American and British troops land in Morocco and Algeria."],
      ["12 to 15 November", "The US Navy turns back Japan's last big attempt to retake Guadalcanal."],
      ["19 to 23 November", "The Red Army surrounds the German 6th Army at Stalingrad."],
      ["27 November", "The French fleet sinks itself at Toulon to keep out of German hands."],
      ["31 December", "British destroyers hold off much larger German ships in the Barents Sea."],
      ["14 to 24 January 1943", "Roosevelt and Churchill meet at Casablanca and call for unconditional surrender."],
      ["18 January", "The Red Army opens a narrow land route into Leningrad."],
      ["22 January", "Australian and American troops finish a costly campaign at Buna and Gona in New Guinea."],
      ["31 January to 2 February", "The last German troops at Stalingrad surrender."],
      ["9 February", "Guadalcanal is declared secure."],
      ["14 February to 18 March", "Germany hits back, at Kasserine in Tunisia and at Kharkov in Ukraine."],
      ["24 May", "Karl Dönitz calls his submarines out of the North Atlantic."]
    ] },
    { h: "El Alamein: the desert" },
    "El Alamein was a railway stop in Egypt. The front there was only about 40 miles wide, between the sea and the Qattara Depression, a sunken waste that tanks could not cross. That left no open flank to go around. In August 1942 Churchill put Harold Alexander in command in the Middle East and Bernard Montgomery in command of the Eighth Army.",
    "Montgomery waited until he had what he needed. He had more than 190,000 men and over 1,000 tanks, against about 116,000 German and Italian soldiers and 540 tanks. Some of his tanks were new American Shermans. His men came from Britain, Australia, New Zealand, South Africa, India, Greece, Poland and France.",
    "The guns opened fire at 9:40 PM on 23 October. Infantry walked into minefields up to 9,000 feet deep to clear lanes for the tanks. Rommel was on sick leave in Germany. His stand-in, General Stumme, died of a heart attack the next morning, and Rommel hurried back. After more than a week of grinding attacks a final push, Operation Supercharge, broke through. Hitler ordered Rommel to stand fast. He obeyed for a day and then pulled out what he could, leaving much of the Italian infantry behind without trucks.",
    "The Eighth Army lost 13,560 men killed, wounded or missing. The Australian War Memorial puts Axis losses at about 60,000, some 35,000 of them prisoners. Other counts are lower.",
    "On 10 November Churchill told a London audience: \"Now this is not the end. It is not even the beginning of the end. But it is, perhaps, the end of the beginning.\"",
    { events: ["el-alamein"] },
    { h: "Torch: the Americans arrive" },
    "Four days after Rommel's front broke, about 107,000 American and British troops came ashore at the other end of North Africa. Dwight D. Eisenhower commanded. The landings were at Casablanca, Oran and Algiers, in colonies ruled by the Vichy government of France, which worked with Germany.",
    "Some French units fought back. The US Army counted 526 of its own soldiers killed. The fighting stopped after about three days, when Admiral François Darlan, the senior Vichy commander, ordered a cease-fire. In return Eisenhower left him in charge. The deal saved lives and caused outrage, because Darlan had worked with the Germans. A young Frenchman shot him dead on Christmas Eve.",
    "Hitler answered by occupying the rest of France and rushing troops to Tunisia. On 27 November German troops broke into the naval base at Toulon, and French crews sank their own fleet, 77 vessels in all, before it could be taken.",
    { gallery: [{ src: "torch-landing-1942.jpg", alt: "Soldiers push a gun across a beach.", caption: "Troops bring a gun ashore in Algeria during Operation Torch, November 1942.", credit: "Lt L. Pelman, Royal Navy, Imperial War Museums, A 12708", url: "https://commons.wikimedia.org/wiki/File:The_Royal_Navy_during_the_Second_World_War-_Operation_Torch,_North_Africa,_November_1942_A12708.jpg" }] },
    { events: ["operation-torch", "toulon-scuttling"] },
    { h: "Guadalcanal: the Pacific" },
    "US Marines under Alexander Vandegrift had landed on Guadalcanal, in the Solomon Islands, on 7 August. They finished a half-built Japanese airfield and named it Henderson Field. For the next six months the fighting was about that strip. Whoever held it ruled the sea around the island by day. By night Japan's destroyers brought in men and food.",
    "Harukichi Hyakutake's 17th Army attacked the airfield in force in late October and was thrown back. Sergeant John Basilone earned the Medal of Honor in that fighting for holding his part of the line with two sections of machine guns.",
    "In mid-November Japan tried again, with battleships to shell the airfield and eleven transports full of troops. In the dark early hours of Friday 13 November an American force under Rear Admiral Daniel Callaghan ran into the Japanese at close range. He was killed, and so was Rear Admiral Norman Scott. Two nights later Rear Admiral Willis Lee in the battleship Washington wrecked the battleship Kirishima. All eleven transports were lost.",
    "The Americans lost two cruisers and seven destroyers in those days, and 1,439 men in the first night and the day after it alone. Of those, 683 were in the cruiser Juneau, among them the five Sullivan brothers. But Japan could no longer keep an army on the island. In early February 1943 its destroyers took off 10,652 starving men.",
    "The National WWII Museum gives Japan's losses as 31,000 men, 38 ships and 683 aircraft, and Allied losses as about 7,100 men, 29 ships and 615 aircraft. Disease and hunger killed many of the Japanese soldiers. A Japanese officer said of the November battle: \"This was the fork in the road.\"",
    { gallery: [{ src: "guadalcanal-transports-1942.jpg", alt: "Two ships burn on a beach, seen from the air.", caption: "The Japanese transports Hirokawa Maru and Kinugawa Maru burning on the shore of Guadalcanal, 15 November 1942.", credit: "US Navy, 80-G-67248", url: "https://commons.wikimedia.org/wiki/File:Japanese_transports_Hirokawa_Maru_and_Kinugawa_Maru_beached_and_burning_on_Guadalcanal,_on_15_November_1942_(80-G-67248).jpg" }] },
    "The same winter Australian and American troops fought for the north coast of New Guinea. The Japanese had tried to reach Port Moresby over the Kokoda Track, and were driven back to the coast around Buna and beaten there. It cost 3,095 Allied dead, more than were killed on land at Guadalcanal, and about 12,000 Japanese.",
    { events: ["guadalcanal", "naval-battle-guadalcanal", "new-guinea-1942"] },
    { h: "Stalingrad: the Volga" },
    "The largest battle by far was at Stalingrad. Friedrich Paulus and the German 6th Army had been fighting for the city since August. Vasily Chuikov's 62nd Army held on to a few strips of ruins along the river. While the Germans looked at the city, Georgy Zhukov and Aleksandr Vasilevsky gathered fresh armies on both sides of it.",
    "On 19 and 20 November 1942 those armies struck the long, thin flanks, which were held mainly by Romanian troops. The two arms met on 23 November. About 250,000 men or more were trapped. Hitler forbade a breakout, and Hermann Göring promised to supply them by air. It never came close to working. A relief force under Erich von Manstein stopped about 35 miles short.",
    "Paulus surrendered on 31 January 1943 and the last pocket on 2 February. About 91,000 men went into captivity. Only some 5,000 to 6,000 of them ever came home. The full story is in this site's separate account of the battle.",
    { gallery: [{ src: "paulus-surrender-1943.jpg", alt: "A tired German officer stands in a doorway facing another man.", caption: "Friedrich Paulus at the headquarters of the Soviet 64th Army after his capture, 31 January 1943.", credit: "Photographer unknown, Imperial War Museums, MH 5646", url: "https://commons.wikimedia.org/wiki/File:The_Battle_of_Stalingrad_MH5646.jpg" }] },
    { events: ["stalingrad"] },
    { h: "The Atlantic: the last to turn" },
    "At sea the winter looked like defeat. Since February 1942 the Allies had been locked out of Shark, the cipher of the Atlantic submarines. On 30 October 1942 the destroyer HMS Petard forced U-559 to the surface off Egypt. Lieutenant Tony Fasson and Able Seaman Colin Grazier went down into the sinking submarine and passed up its code books. A canteen assistant of 16, Tommy Brown, carried them to the boat. Fasson and Grazier drowned. With those books Bletchley Park was reading Shark again by mid-December.",
    "In March 1943 a new German weather code shut the door again for a while, and wolf packs sank 22 ships from convoys SC 122 and HX 229 for the loss of one submarine. The convoys did not turn back. Admiral Max Horton, who ran the defense of the Atlantic routes from Liverpool, now got what he had been asking for: more escorts, support groups free to hunt, small aircraft carriers, and long-range Liberator bombers with new radar.",
    "Early in May about 40 submarines gathered against one slow convoy, ONS 5, first led by Commander Peter Gretton. They sank 13 ships and lost six of their own. In the whole of May Germany lost more than 40. On 24 May Karl Dönitz pulled his submarines out of the North Atlantic. \"We had lost the Battle of the Atlantic,\" he wrote later.",
    { gallery: [{ src: "atlantic-depth-charges.jpg", alt: "Depth charges explode behind a warship while sailors watch.", caption: "Depth charges from the British destroyer HMS Vanoc explode over a suspected submarine during an Atlantic convoy. The archive gives no exact date.", credit: "Lt H. W. Tomlin, Royal Navy, Imperial War Museums, A 4570", url: "https://commons.wikimedia.org/wiki/File:The_Royal_Navy_during_the_Second_World_War_A4570.jpg" }] },
    { events: ["u-559", "barents-sea", "convoy-battles-1943", "battle-of-the-atlantic"] },
    { h: "Casablanca: what to do with the advantage" },
    "Roosevelt and Churchill met at Casablanca from 14 to 24 January 1943. Stalin said he could not leave Moscow while the battle at Stalingrad went on. The two leaders chose Sicily as the next target, agreed to step up the bombing of Germany, and let the US Navy go on advancing in the Pacific. They also announced that they would accept nothing less than unconditional surrender.",
    { events: ["casablanca"] },
    { h: "The Axis hits back" },
    "None of this felt settled at the time. In February 1943 Rommel attacked the inexperienced American II Corps in Tunisia and drove it through the Kasserine Pass. German reports counted 201 Germans killed. American losses ran into the thousands, many of them prisoners, with 183 tanks. But the Allied line held farther back, and Rommel withdrew. Eisenhower replaced Lloyd Fredendall, the corps commander, with George Patton.",
    "In Ukraine the Red Army ran too far ahead of its supplies. Erich von Manstein struck its flank from 19 February and retook Kharkov by mid-March. It was the last big German victory in the east. When Germany attacked again, at Kursk in July, it failed.",
    "In Tunisia the end came on 13 May 1943. Rommel had gone home sick, and Hans-Jürgen von Arnim surrendered with the last German and Italian armies in Africa. Estimates of the prisoners run from about 170,000 to 275,000.",
    { events: ["kasserine", "kharkov-1943", "kursk"] },
    { h: "Why did the tide turn then?" },
    { list: [
      "Distance. The Axis armies had gone as far as their supplies could reach, and in places farther. Rommel lacked fuel, the 6th Army lacked trains, and the Japanese on Guadalcanal lacked food.",
      "Numbers. American factories were at full speed, and Soviet factories moved beyond the Urals were turning out tanks. The Axis could not replace its losses of men, ships and aircraft at the same rate.",
      "Skill. The Red Army of November 1942 was not the army of 1941. The British had learned to use tanks, guns and aircraft together, and convoy escorts had learned to hunt.",
      "Codes. The Allies could often read German and Japanese messages. It helped most at Alamein and in the Atlantic, though the convoys won in May 1943 when the codebreakers were seeing less than usual.",
      "Command. Hitler ordered his armies to stand at El Alamein, at Stalingrad and in Tunisia, and each time lost more than he had to."
    ] },
    { h: "Which battle was the turning point?" },
    "People still argue about it. The US Army's historian of the eastern front, Earl Ziemke, saw Stalingrad, Guadalcanal and the landings in North Africa together as the moment when the Axis began to fall back everywhere. Many put Stalingrad first because of its size. In the Pacific, some choose Midway in June 1942, and others Guadalcanal, because that is where Japan stopped advancing.",
    "Others look earlier, to Moscow in December 1941, or later, to Kursk. What the winter of 1942 did was close off the ways in which the Axis could still have won. After it, the question was how long the war would last and what it would cost.",
    { events: ["moscow-1941", "midway", "stalingrad"] }
  ],
  uncertain: "Loss figures differ widely from one history to another, above all for Stalingrad and for the Axis at El Alamein. The Navy's page on the night of 13 November gives a total of 1,429 dead, but its own list by ship adds up to 1,439, which is used here. May 1943 submarine losses run from 34 to 44, depending on which waters and which causes are counted. Kasserine losses also vary with the days and units included. The figures for Toulon, for the evacuation of Guadalcanal, and for the fight for ONS 5 rest mainly on Wikipedia. The list of reasons for the turn is a summary drawn from several of the sources, not the finding of any one of them.",
  sources: ["iwm-alamein-second", "nam-alamein", "awm-alamein-80", "churchill-bright-gleam", "iwm-africa", "ushmm-torch", "cmh-algeria", "wwii-guadalcanal", "wwii-guadalcanal-joint", "nhhc-naval-guadalcanal", "nhhc-friday-13th", "ziemke-encirclement", "ziemke-turning-point", "ziemke-countermarch", "ziemke-bauer-stalingrad", "hayward-airlift", "osu-stalingrad", "sale-shark", "nms-u559", "nhhc-atlantic-1943", "rn-black-may", "fisher-numbers", "ub-losses-1943", "usni-barents", "state-conferences", "wwii-kasserine", "how-kharkov", "the-gilbert", "wiki-alamein-second", "wiki-torch", "wiki-toulon", "wiki-guadalcanal", "wiki-naval-guadalcanal", "wiki-ke", "wiki-buna-gona", "milner-papua", "wiki-hx229", "wiki-ons5", "wiki-black-may", "wiki-petard", "wiki-kharkov-third", "wiki-tunisia"]
},
{
  id: "stalingrad-account", title: "The Battle of Stalingrad: a detailed account", era: "ww2", topic: "The Battle of Stalingrad",
  intro: "For three months two armies fought over the ruins of one city on the Volga. Then the attackers were surrounded, and an entire German army was lost.",
  five: {
    who: "The German 6th Army under Friedrich Paulus and part of the 4th Panzer Army, with Romanian, Italian and Hungarian armies on their flanks, against the Red Army. Vasily Chuikov held the city. Georgy Zhukov and Aleksandr Vasilevsky planned the counterattack.",
    when: "German troops reached the Volga on 23 August 1942. They were surrounded on 23 November, and the last of them surrendered on 2 February 1943.",
    what: "German troops took most of the city in street fighting. The Red Army then broke through on both sides, trapped about 250,000 men or more, and starved and fought them into surrender.",
    why: "Hitler wanted the oil of the Caucasus and a block on the Volga. The city's name made it a matter of prestige. He then refused to let the army leave, and trusted a promise to supply it by air.",
    after: "About 91,000 men were taken prisoner, and some 5,000 to 6,000 came home. Germany lost the initiative in the east. More than a million soldiers and civilians may have died." },
  photo: { src: "stalingrad-ruins-1943.jpg", alt: "A large ruined building behind bare trees and rubble.", caption: "The department store in Stalingrad, photographed in 1943. The German 6th Army had its last headquarters in the cellar.", credit: "Sergey Strunnikov", url: "https://commons.wikimedia.org/wiki/File:%D0%A1%D1%82%D0%B0%D0%BB%D0%B8%D0%BD%D0%B3%D1%80%D0%B0%D0%B4._%D0%A3%D0%BD%D0%B8%D0%B2%D0%B5%D1%80%D0%B3%D0%BC%D0%B0%D0%B3._%D0%97%D0%B4%D0%B5%D1%81%D1%8C_%D0%B1%D1%8B%D0%BB_%D1%88%D1%82%D0%B0%D0%B1_%D0%9F%D0%B0%D1%83%D0%BB%D1%8E%D1%81%D0%B0.jpg" },
  body: [
    "Stalingrad was a long, narrow factory city of more than half a million people, stretched for miles along the west bank of the Volga River. It had been called Tsaritsyn, and took Stalin's name in 1925. Today it is Volgograd.",
    { map: "stalingrad-1942" },
    { h: "Why the Germans went there" },
    "After the defeat at Moscow, Germany no longer had the strength to attack along the whole front. In the summer of 1942 Hitler put his effort into the south. The aim of the plan, called Case Blue, was the oil of the Caucasus. The attack began on 28 June.",
    "At first Stalingrad was a side goal: a place to cut the traffic on the Volga and cover the flank of the drive to the oil. On 23 July Hitler changed the plan. The city was to be taken at the same time as the Caucasus, so his armies went off in two directions at once.",
    "At the end of July Stalin issued Order No. 227, known by its slogan, \"Not a step back\". It threatened commanders who retreated without orders with a military court, and set up units behind the front to stop men from fleeing.",
    { events: ["barbarossa", "moscow-1941"] },
    { h: "23 August 1942: fire from the air" },
    "On 23 August German tanks reached the Volga just north of the city. The same day the air fleet of Wolfram von Richthofen dropped about 1,000 tons of bombs on Stalingrad. The raids went on for days and left most of the city in ruins. Civilians had not been moved out in time.",
    "How many of them died is not known. Early Soviet reports counted 955 dead in the first days. Later writers often give 40,000, and some historians think that figure is too high.",
    { h: "The fight for the city" },
    "Vasily Chuikov took over the Soviet 62nd Army in September with the river at his back. He told his men to stay so close to the Germans that their aircraft and guns could not fire without hitting their own side. He called it hugging the enemy. Small groups fought for single buildings, cellars and stairwells, mostly at night. Men, food and ammunition came over the Volga in boats, under fire.",
    "The fighting moved from the railway station and the hill called Mamayev Kurgan to the big factories in the north: the tractor works, Red October and Barrikady. A sergeant named Yakov Pavlov and his men held one apartment house for about two months. Snipers became heroes in the newspapers. The best known, Vasily Zaitsev, was credited by Soviet sources with more than 200 kills.",
    "Fear was part of it too. Blocking units behind the Stalingrad and Don fronts stopped more than 51,000 men by mid-October. Most were sent back to their units, and 980 were shot. Historians who have interviewed veterans say that fear alone does not explain why the army held.",
    { gallery: [{ src: "stalingrad-street-1942.jpg", alt: "Soviet soldiers crouch in a trench below ruined buildings.", caption: "Soldiers of the Soviet 62nd Army in the ruins of Stalingrad, December 1942.", credit: "Photographer unknown", url: "https://commons.wikimedia.org/wiki/File:62._armata_a_Stalingrado.jpg" }] },
    "By the middle of November the Germans held most of the city, and Chuikov's army was cut into pieces along the bank. The front-line infantry of the 6th Army had already shrunk to about 66,500 in mid-October. Its flanks, hundreds of miles of open steppe, had been handed to weaker allied armies.",
    { h: "Operation Uranus, 19 to 23 November" },
    "In September Zhukov and Vasilevsky had proposed a different answer from more street fighting: hold the city with as little as possible, and build up in secret for a blow on both flanks. Soviet figures give about 1,000,000 men for the whole attack.",
    "It opened on 19 November northwest of the city, against the Romanian Third Army. The next day a second blow fell in the south, on Romanian troops beside the 4th Panzer Army. The Romanians had few guns that could stop a modern tank, and both fronts broke. On 22 November a Soviet battalion took the bridge over the Don at Kalach before dawn. On 23 November the two arms met at Sovetsky.",
    { list: [
      "The ration strength of the pocket on 18 December was 246,000 men, by the army's own count. That included 13,000 Romanians and 19,300 Russians working for the Germans.",
      "Histories give totals from about 250,000 to 330,000 trapped, depending on the date and on who is counted.",
      "The Italian and Hungarian armies were not broken in this attack. The Italian Eighth Army was destroyed on the Don in December, and the Hungarian Second Army in January."
    ] },
    { h: "Hitler says no" },
    "Paulus and the generals above him wanted to break out while there was still time. On 21 November Hitler ordered the army to stand, and on 24 November he promised to supply it by air. Hermann Göring, head of the air force, assured him that it could be done. Richthofen, whose aircraft would have to do it, said that it could not.",
    { table: [
      ["Supplies by air", "Tons a day"],
      ["What Paulus said the army needed", "550"],
      ["What Göring promised", "600"],
      ["The least that would keep the army alive", "300"],
      ["What arrived, 1 to 23 December", "about 90 on average"],
      ["What arrived, first three weeks of January", "about 120 on average"]
    ] },
    "Only once, on 7 December, did 300 tons arrive in a day. Fog, ice, Soviet fighters and the loss of the airfields did the rest. The Luftwaffe lost nearly 500 aircraft. It did fly out about 30,000 wounded, by the US Army's count.",
    { h: "Winter Storm, 12 to 23 December" },
    "Hitler gave Erich von Manstein the task of opening a road to the city. Tanks of Hermann Hoth's army set out from the southwest on 12 December. By 19 December they were on the Mishkova River, about 35 miles from the pocket. They got no closer. The 6th Army said that it had fuel for about 12 miles, and Hitler would not let it give up the city. Manstein never gave the order to break out, and who was to blame has been argued about ever since.",
    "Meanwhile a new Soviet attack, Little Saturn, tore open the Italian front on the Don from 16 December. On 24 December Soviet tanks drove onto the airfield at Tatsinskaya, from which the transport planes flew. The relief force had to turn back to save the rest of the front.",
    { h: "An American at the front" },
    "One foreign officer saw some of this for himself. Brigadier General Patrick Hurley, sent by Roosevelt, spent ten days with the Soviet armies around Stalingrad. On 8 December the American embassy in Moscow cabled his report to Washington. The city and an estimated 20 enemy divisions were completely encircled, he said, and most of the enemy troops he found in the broken front had been Romanian, poorly equipped beside the Soviet soldiers.",
    { h: "The end of the 6th Army" },
    "Inside the pocket men were eating their horses. In early January 1943 Konstantin Rokossovsky, who commanded the ring, offered terms, and Paulus turned them down. On 10 January the Soviet guns opened what may have been the heaviest bombardment of the war so far. The last airfields fell within two weeks. On 22 January Paulus asked to be allowed to surrender, and Hitler refused.",
    { gallery: [{ src: "rokossovsky-stalingrad-1943.jpg", alt: "Two Soviet officers in fur hats look over a snowy plain, one with binoculars.", caption: "Konstantin Rokossovsky, left, and General Telegin watch the last battle for the pocket, 16 January 1943.", credit: "Semyon Alperin", url: "https://commons.wikimedia.org/wiki/File:%D0%A0%D0%BE%D0%BA%D0%BE%D1%81%D1%81%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%B8_%D0%A2%D0%B5%D0%BB%D0%B5%D0%B3%D0%B8%D0%BD_%D0%BD%D0%B0_%D0%BD%D0%B0%D0%B1%D0%BB%D1%8E%D0%B4%D0%B0%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D0%BE%D0%BC_%D0%BF%D1%83%D0%BD%D0%BA%D1%82%D0%B5.jpg" }] },
    "On 30 January, ten years after coming to power, Hitler made Paulus a field marshal. No German field marshal had ever been taken alive, and the promotion was a hint. Paulus did not take it. The next morning Soviet soldiers found him in the cellar of a department store. The northern pocket gave up on 2 February.",
    { gallery: [{ src: "paulus-surrender-1943.jpg", alt: "A tired German officer stands in a doorway facing another man.", caption: "Friedrich Paulus at the headquarters of the Soviet 64th Army after his capture, 31 January 1943.", credit: "Photographer unknown, Imperial War Museums, MH 5646", url: "https://commons.wikimedia.org/wiki/File:The_Battle_of_Stalingrad_MH5646.jpg" }] },
    "German radio announced the defeat and played solemn music. It was the first time that the regime had publicly admitted a failure in the war.",
    { h: "What it cost" },
    { table: [
      ["Losses", "Figure", "Where it comes from"],
      ["German prisoners at the end", "About 91,000, with 24 generals", "Soviet count"],
      ["Prisoners who came home", "5,000 to 6,000", "Estimates in several histories"],
      ["German losses inside the pocket", "Somewhat over 200,000", "US Army history"],
      ["All Axis casualties, all armies", "800,000 to 1,500,000", "Range in different histories"],
      ["Soviet casualties", "1,129,619, of them 478,741 dead or missing", "Soviet archives; others think it too low"],
      ["Civilians", "Not known", "Estimates differ greatly"]
    ] },
    "Casualties here means killed, wounded, captured and missing, unless the table says otherwise. The prisoners were already starving and sick when they gave up, and most died of disease, hunger and forced marches. The last came home in 1955.",
    { h: "What it changed" },
    "Germany had lost an entire army that it could not replace, and its Romanian, Italian and Hungarian allies were broken too. The Red Army went over to the attack and, apart from Manstein's success at Kharkov, kept the initiative for the rest of the war.",
    "It was not the only turning point. Earl Ziemke, who wrote the US Army's history of the eastern front, placed it beside Guadalcanal and the landings in North Africa. He also thought that Hitler's mistakes counted for more than Soviet skill. Other historians give the Soviet planning much more credit.",
    { h: "Paulus afterwards" },
    "In captivity Paulus kept silent until the plot against Hitler in July 1944. Then he called on Germans to give up. He was a witness for the prosecution at Nuremberg, went to live in East Germany in 1953, and died in Dresden in 1957.",
    { events: ["stalingrad", "kharkov-1943", "kursk", "july-20-plot", "nuremberg-opens"] }
  ],
  faces: { "Pavlov": "" },
  uncertain: "Nearly every figure for this battle is disputed: how many were trapped, how many died, and how many civilians were killed in the bombing. The numbers for the airlift, the pocket and the relief attempt come from the US Army's official history. Those for blocking units, civilian deaths, Soviet losses, Pavlov's house, Zaitsev and the Italian and Hungarian armies rest mainly on Wikipedia. The daily minimum of 300 tons is the German staff's own figure, and other studies put the real need at 500 to 750. The army thesis listed here gives slightly lower numbers of survivors than other sources.",
  sources: ["ziemke-encirclement", "ziemke-turning-point", "ziemke-bauer-stalingrad", "hayward-airlift", "akins-stalingrad", "frus-hurley", "reagan-uranus", "osu-stalingrad", "ushmm-eastern", "wwii-eastern", "oer-stalingrad", "wiki-stalingrad", "wiki-uranus", "wiki-little-saturn"]
},
{"id": "kasserine-account", "title": "Kasserine Pass: the American debacle in Tunisia, and what came of it", "era": "ww2", "topic": "Kasserine Pass", "intro": "In nine days of February 1943 the US Army lost its first big fight with the Germans. Troops were scattered over hilltops, tanks charged into hidden guns, and the general in charge sat in a bunker 70 miles away. Then the line held, and the Army set about learning why it had failed.", "five": {"who": "The US II Corps under Lloyd Fredendall, with British troops of Kenneth Anderson's First Army and French units, against German and Italian forces under Erwin Rommel and Hans-Jürgen von Arnim.", "when": "14 to 22 February 1943. The Allies had the pass back by 25 February.", "what": "Two German attacks in a row. The first crushed the Americans at Sidi Bou Zid. The second broke through the Kasserine Pass. The advance was stopped on the roads to Tébessa and Thala.", "why": "The Axis armies in Tunisia were about to be caught between two Allied forces, and Rommel saw a chance to break the weaker one first. The Americans were inexperienced, spread out and badly led.", "after": "Fredendall was replaced by George Patton. The Army changed its commanders, its training and its way of fighting. The Axis lost all of Tunisia in May 1943."}, "photo": {"src": "kasserine-march-1943.jpg", "alt": "Soldiers with packs and rifles walk in two lines along a dirt road below a steep hillside, seen from behind.", "caption": "The 2nd Battalion of the 16th Infantry marches back through the Kasserine Pass on 26 February 1943, after the Germans had left.", "credit": "US Army Signal Corps, in the US National Archives, SC 170121", "url": "https://commons.wikimedia.org/wiki/File:SC_170121_-_2nd_Bn._16th_Inf.,_marching_through_the_Kasserine_Pass,_on_to_Kasserine_and_Farriana._Visa_looking_out_east_toward_Kasserine_through_the_pass._(52232229304).jpg"}, "faces": {"Harmon": "ernest-harmon", "Anderson": "kenneth-anderson", "Ward": "orlando-ward", "Waters": "john-waters", "Drake": "thomas-drake", "Allen": "terry-allen", "Irwin": "leroy-irwin", "Nicholson": "cameron-nicholson", "Ziegler": "heinz-ziegler"}, "body": ["The name of the pass has come to stand for the whole battle, but the worst of it happened 50 miles to the east, before the Germans ever reached Kasserine. This account starts there. It rests mainly on the US Army's own official history, which does not hide much.", {"map": "kasserine-1943"}, {"h": "How they came to be there"}, "American and British troops had landed in Morocco and Algeria in November 1942 and raced for Tunis. They lost the race. Germany and Italy poured troops across from Sicily, and by the new year the front had frozen in the winter mud along the mountains of Tunisia.", "From the other side came Rommel. He had been retreating from El Alamein since November with Bernard Montgomery's Eighth Army behind him. By early February he was reaching the old French forts of the Mareth Line in southern Tunisia. That put two Axis armies side by side: his own, and the Fifth Panzer Army under Arnim. For a few weeks they could strike west before Montgomery was ready to attack from the south.", "The south of the Allied line was held by the American II Corps. Most of its men had never fought Germans.", {"events": ["operation-torch", "el-alamein"]}, {"h": "The general in the ravine"}, "Its commander was Lloyd Fredendall. Eisenhower had been glad to get him, and wrote to George C. Marshall to say so. Fredendall set up his headquarters in a ravine near Tébessa, about 70 miles behind the front. A battalion of engineers blasted tunnels into the rock for it. His soldiers called the place Speedy Valley, or \"Lloyd's very last resort\".", "He seldom went to see the ground. He sent orders over the radio in a slang of his own that was meant to puzzle the Germans and puzzled his officers too. He and Orlando Ward, whose 1st Armored Division was his main force, were barely speaking.", "Above them the command was a tangle. Anderson, a British general, was responsible for a front held by British, French and American troops. He and Fredendall between them had broken up Ward's division and handed out the pieces.", {"h": "Hills too far apart"}, "On 30 January the Germans attacked the Faid Pass, a gap in the eastern mountains held by about 1,000 French soldiers with old weapons. The Americans were slow to help. By 2 February the pass was lost, and with it 905 French soldiers killed or missing.", "On 11 February Fredendall told Ward how to hold the plain in front of it. He had picked the positions from the map. One battalion was to sit on a hill called Djebel Lessouda, another on Djebel Ksaira, across the plain, with some tanks between them near the village of Sidi Bou Zid. In a note added by hand he asked for a very strong active defense, \"not just a passive one\".", "The men on one hill could not help the men on the other. On Lessouda was John K. Waters, a tank officer and Patton's son-in-law. On Ksaira and the hill beside it, Garet Hadid, was Thomas D. Drake with much of the 168th Infantry, a National Guard regiment from the small towns of southwest Iowa.", "Allied intelligence expected the blow to fall farther north. It leaned too heavily on one kind of source. Dwight D. Eisenhower came to look for himself on the night of 13 February. He went as far as Sidi Bou Zid, found the layout as good as could be expected for now, and left in the dark. The attack came a few hours later.", {"h": "Valentine's Day: Sidi Bou Zid"}, "The wind that night drowned every sound but tank engines. At about half past six on the morning of 14 February the first German columns came out of the Faid Pass. They were the 10th Panzer Division under Friedrich von Broich. The 21st Panzer Division swung around through a pass to the south. Ziegler, Arnim's deputy, was in command.", "By noon Lessouda was surrounded. Lieutenant Colonel Louis Hightower drove out to meet the Germans with about forty tanks and lost half of them by the middle of the day. His own was knocked out at the end, and he and his crew got away on foot. By evening the two panzer divisions had met west of the village. The Americans had lost 44 tanks and most of their guns there. Drake and Waters, with some 2,000 men, were left behind on the hills.", {"gallery": [{"src": "kasserine-atgun-1943.jpg", "alt": "Four soldiers in helmets crouch behind a small gun on a stony hillside, looking out over a plain.", "caption": "An American crew with an antitank gun waits for tanks near Sidi Bou Zid, 14 February 1943.", "credit": "US Army Signal Corps, in the US National Archives, SC 170127", "url": "https://commons.wikimedia.org/wiki/File:SC_170127_-_American_crew_and_anti-tank_gun_set_up_to_cover_enemy_tank_approach._(52233980946).jpg"}, {"src": "events/sidi-bou-zid.jpg", "alt": "A tank tows a half-track across a dry, stony river bed on a wide plain.", "caption": "A tank pulls a half-track over a river bed at Sidi Bou Zid the same day.", "credit": "US Army Signal Corps, in the US National Archives, SC 170176, photographer Klein", "url": "https://commons.wikimedia.org/wiki/File:SC_170176_-_An_American_tank_pulling_an_American_half-track_over_a_river_bed._Sidi_Bou_Zid,_North_African._14_February,_1943._(52234437515).jpg"}]}, {"h": "The charge of 15 February"}, "The next day Ward sent a fresh tank battalion under Lieutenant Colonel James Alger to free the men on the hills. The Germans were much stronger than the Americans believed. Alger's companies crossed the open plain one behind the other, in clear afternoon light. The Germans held their fire until all the tanks were in range. Then they opened up, and closed in from both sides.", "Asked over the radio how it was going, Alger answered: \"Still pretty busy. Situation in hand.\" It was the last that was heard from him. He was captured. Four of his tanks came back. The battalion reported 313 men missing.", "Late that evening Ward reported to Fredendall. \"We might have walloped them,\" he said, \"or they might have walloped us.\"", {"h": "The men on the hills"}, "An airplane dropped a message on Lessouda telling the men to get out by night. Waters was soon a prisoner. Major Robert Moore of Villisca, Iowa, led the way down. A German sentry called out, and the shooting began. The official history counts 231 men who had reached the American lines before dawn. More came in later. Iowa veterans put the total at 420 out of more than 900.", "Drake's men were out of water and nearly out of food. They wrecked their heavy weapons and walked off the hills on the night of 16 February, with 15 miles of plain to cross. Daylight caught them still in the open. German trucks and armored cars drove around them and herded most of them into a patch of cactus. About 1,400 men from the two hills were captured, Drake among them.", {"gallery": [{"src": "kasserine-prisoners-1943.jpg", "alt": "A long column of soldiers without weapons marches along a street of low white houses, watched by a few people in robes.", "caption": "American prisoners are marched through a town in Tunisia, early 1943. The archive does not name the place or the battle.", "credit": "Helmuth Pirath, German Federal Archive, Bild 101I-557-1002-10", "url": "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_101I-557-1002-10,_Tunesien,_amerikanische_Kriegsgefangene.jpg", "license": "CC BY-SA 3.0 DE"}, {"src": "kasserine-jeep-1943.jpg", "alt": "Two dusty soldiers sit in a jeep with an automatic weapon while other men stand around it.", "caption": "Two soldiers who had been trapped by the Germans for three days at Sidi Bou Zid, back at Kasserine on 26 February: Philip L. Mahoney, the driver, and R. R. Pollard, in the back.", "credit": "US Army Signal Corps, in the US National Archives, SC 170096", "url": "https://commons.wikimedia.org/wiki/File:SC_170096_-_L-R_Pfc._Philip_L._Mahoney,_driver,_and_T_5_R._R._Pollard,_rear_seat,_were_trapped_for_three_days_by_the_Germans._(52230905997).jpg"}]}, {"events": ["sidi-bou-zid"]}, {"h": "The retreat from Sbeitla"}, "Anderson now ordered everyone back to the western chain of mountains, and Eisenhower agreed. On the night of 16 February German tanks fired into the edge of Sbeitla. Part of the 1st Armored Division broke for the rear, and the road filled with trucks. Paul Robinett's command stood its ground the next day, knocked out several German tanks, and left in good order in the afternoon.", "Farther south the Allies had already given up Gafsa. The airfields at Thelepte were abandoned on the 17th, and 34 aircraft that could not be flown out were destroyed. Four days of fighting had cost the II Corps about 2,500 men and 100 tanks.", {"gallery": [{"src": "kasserine-spitfires-1943.jpg", "alt": "Fighter planes stand spread out on a bare, wet field under a gray sky.", "caption": "Spitfires of the American 31st Fighter Group at Tébessa on 18 February 1943, after leaving Thelepte.", "credit": "US Army Signal Corps, in the US National Archives, SC 170026", "url": "https://commons.wikimedia.org/wiki/File:SC_170026_-_Spitfires_at_Tebessa,_North_Africa_after_being_evacuated_from_Thelepte,_North_Africa._18_February,_1943._(52233683965).jpg"}]}, {"h": "Three German commanders, two plans"}, "The Germans had trouble of their own. Rommel wanted to go straight on to Tébessa with every tank there was, take the supply dumps, and reach the coast behind the Allies. Arnim wanted a smaller attack farther north, and held on to his tanks. Kesselring, who was over them both, had to be asked to decide. Two days went by.", "The order came from Rome late on 18 February. Rommel got the two panzer divisions, though not all of their tanks. But he was to aim for Le Kef, due north, not for Tébessa in the west. He thought that was shortsighted, since it sent him against the Allied reserves. He attacked at once all the same.", {"h": "The pass, 19 and 20 February"}, "The Kasserine Pass is about a mile wide at its narrowest. Mountains rise some 2,000 feet above it on each side, and a river cuts it in two. Behind it the road forks, one way to Tébessa and one to Thala.", "It was held by about 2,000 men: a battalion of infantry, a regiment of engineers, some guns and a few French. On the evening of 18 February Fredendall telephoned Colonel Alexander Stark. \"I want you to go to Kasserine right away,\" he said, and told him to stand like Stonewall, the Civil War general who won that name by not giving way. Stark got there the next morning in the fog, as the attack was starting. Many of the mines were still lying on top of the ground.", "The Germans under Karl Bülowius tried to rush the pass on the 19th and failed. Five of their tanks were lost on the mines. But during a night of fog and confusion they worked their way along the mountainside to the north and cut off an American company there.", "Rommel had also sent the 21st Panzer Division north toward Sbiba. British and American troops stopped it there in the mines and the rain. So he put his weight on Kasserine.", "On 20 February the Germans attacked again, now with rocket launchers as well as guns. Italian Bersaglieri, light infantry, fought on the left. The engineers' command post was overrun around noon. In the late afternoon Rommel threw in everything he had, and the defense came apart. A small British force under Lieutenant Colonel Gore fought on the Thala road until its last tank was gone. Men cut off on the mountains made their way out as best they could.", {"gallery": [{"src": "kasserine-italian-tank-1943.jpg", "alt": "Soldiers look over a small tank with a broken track.", "caption": "American soldiers around an Italian tank knocked out in the Kasserine Pass, 24 February 1943.", "credit": "US Army Signal Corps, in the US National Archives, SC 170095", "url": "https://commons.wikimedia.org/wiki/File:SC_170095_-_Italian_tank_destroyed_by_Allied_gun._Kasserine_Pass,_Tunisia._24_February,_1943.jpg"}]}, {"h": "Where the line held: the road to Tébessa"}, "Rommel now had two roads, and he split his force to use both. That gave the Allies their chance.", "Bülowius took the road to Tébessa on 21 February. Robinett was waiting at Djebel el Hamra. His tanks were dug in with only their turrets showing, and the guns behind them could reach the whole valley. The attack broke down about four miles short of its goal. Rommel himself called the defense very skillful.", "In the night a German and Italian force lost its way. At daylight it was seven miles off course and facing Terry de la Mesa Allen's 1st Infantry Division near another pass to the south. It took a hill and five American guns. That afternoon the Americans took the hill back, with several hundred prisoners.", {"h": "Where the line held: Thala"}, "On the other road Rommel rode with the 10th Panzer Division. Charles Dunphie's British tanks, most of them outdated, fell back from one ridge to the next and lost 15 on a single ridge. They held until evening.", "As they drew back into the lines at dusk, German tanks followed them in, right behind Dunphie's own vehicle, and opened fire only when they were deep inside the British position. Men and tanks fought at close range in the dark. It was about three hours before the attack was stopped. The Germans took about 700 prisoners.", "The defenders were now short of both infantry and tanks. But Irwin, the artillery commander of the American 9th Division, had just arrived with 48 guns. They had come more than 800 miles from western Algeria in four days. His men set them up in the dark. At first light on 22 February Nicholson, the British commander, sent his few tanks forward, and the American guns opened fire.", "Broich had been about to attack. He put it off and telephoned Rommel, who agreed. Later that day Kesselring came forward, and the two decided to end the offensive.", {"gallery": [{"src": "kasserine-guards-1943.jpg", "alt": "Soldiers walk beside small tracked vehicles over broken, rocky ground.", "caption": "British Grenadier Guards move up near the Kasserine Pass, 24 February 1943.", "credit": "War Office photographer, Imperial War Museums NA 880", "url": "https://commons.wikimedia.org/wiki/File:The_British_Army_in_Tunisia_1943_NA880.jpg"}]}, {"h": "Why Rommel turned back"}, "He was not beaten in the open field, and he had not run dry. He still had some fuel, though ammunition was short. He judged that he could not break through any more. The Allies were bringing up more troops every day, the ground and the weather favored them, and Montgomery was closing on the Mareth Line behind him.", "For more than a day the Allies did not notice that he was going. They followed slowly, through roads sown with mines. On 25 February they walked into the pass and found it empty.", {"events": ["kasserine"]}, {"h": "Day by day"}, {"table": [["Date in 1943", "What happened"], ["30 January to 2 February", "The Germans take the Faid Pass from the French."], ["14 February", "Two panzer divisions surround the Americans at Sidi Bou Zid."], ["15 February", "The American counterattack fails. Gafsa is given up."], ["16 to 17 February", "The Americans leave Sbeitla. Drake's men are captured on the plain."], ["19 February", "Rommel attacks at Kasserine and Sbiba and is held."], ["20 February", "The Germans and Italians break through the Kasserine Pass."], ["21 February", "They are stopped at Djebel el Hamra and fight at the edge of Thala."], ["22 February", "Irwin's guns open fire at Thala. Rommel decides to withdraw."], ["25 February", "The Allies are back in the pass."], ["6 March", "Patton takes over the II Corps."]]}, {"h": "What it cost"}, "No two books agree on the American losses, because the records were lost with the units. The table gives what the main sources say.", {"table": [["Side", "Men", "Equipment"], ["American, the whole battle", "More than 6,000 in most recent accounts, about 300 of them killed and up to half missing or captured", "183 tanks, 104 half-tracks, 208 guns and 512 trucks and other vehicles"], ["Allied prisoners, by Axis count", "4,026 from 16 to 24 February", ""], ["German, 16 to 24 February", "201 killed, 536 wounded, 252 missing", "20 tanks and 61 motor vehicles"], ["Italian", "Not found for the whole battle. 535 were taken prisoner", "Not found"]]}, {"h": "The telegrams in Iowa"}, "The 168th Infantry had been raised town by town, so the loss fell on a few places all at once. On the evening of 6 March the telegrams began to arrive in Red Oak, Iowa. One mother, Mae Stifle, got two in 15 minutes and a third the next morning. A local count puts the men of Red Oak killed or missing at 45. Clarinda had 41, Glenwood 39, Atlantic 46.", "Many of the missing turned out to be prisoners. Moore, the major from Villisca, was back in July 1943. A newspaper photograph of his daughter running into his arms at the station won a Pulitzer Prize.", {"h": "The reckoning"}, "Eisenhower sent Ernest Harmon to find out what was wrong. Harmon reached Fredendall's headquarters in the middle of the night. Fredendall handed him the battle and went to bed. Harmon's verdict to Eisenhower was that he was \"no damn good\" and had to go.", "Patton took over on 6 March 1943, with Omar Bradley to help him. Fredendall was not disgraced. He got a hero's welcome, a third star and a training command at home. Eisenhower also replaced his chief of intelligence, a British officer, with another, Kenneth Strong. Harold Alexander had taken over all the armies in Tunisia during the battle, which ended the tangle of command. He came away with a low opinion of American troops, and it took them some time to change his mind.", "Eisenhower wrote to Marshall that all his people had learned \"that this is not a child's game.\" The Army stopped breaking up its divisions. It kept its tanks together, drilled its artillery to bring many guns onto one target quickly, and put its aircraft under one command. The tank men learned not to charge hidden guns.", {"gallery": [{"src": "kasserine-patton-1943.jpg", "alt": "A general in a helmet and a leather jacket with a sheepskin collar looks into the distance.", "caption": "George Patton at the front near El Guettar, 30 March 1943, less than four weeks after he took over the II Corps.", "credit": "US Army Signal Corps, in the US National Archives, SC 171646, photographer Alcock", "url": "https://commons.wikimedia.org/wiki/File:SC_171646_-_Lt._Gen._George_Patton,_commander_of_II_Army_Corps,_at_the_front_viewing_troops_south_of_El_Guettar,_Tunisia._30_March,_1943._(52272132829).jpg"}]}, "The test came on 23 March at El Guettar. The same 10th Panzer Division attacked Allen's 1st Infantry Division across an open valley. This time the American guns were ready. They stopped it and knocked out nearly thirty tanks. In early May the II Corps took Bizerte, and on 13 May the last Axis troops in Africa gave up.", {"h": "How big a debacle?"}, "For the Americans who fought at Sidi Bou Zid and in the pass it was a disaster, and mostly not of their making. They had been put in the wrong places by men who had not looked at the ground. Bradley, many years later, called it the worst performance of the US Army in its history.", "Yet Rommel had failed as well. He had not reached Tébessa or Le Kef, had not destroyed the II Corps, and had not driven the British out of Tunisia. The official history calls it a tactical success and no more. It was his last attack on the Americans in Africa. He left the continent in March and never returned.", {"h": "Where they are remembered"}, "More than 2,800 Americans lie in the North Africa American Cemetery at Carthage, outside Tunis. A wall there carries the names of more than 3,700 missing.", {"gallery": [{"src": "kasserine-cemetery.jpg", "alt": "Rows of white crosses on a lawn, with flowering bushes and a flagpole behind them.", "caption": "The North Africa American Cemetery at Carthage in 1982. The original is in color.", "credit": "US National Archives, 6003571", "url": "https://commons.wikimedia.org/wiki/File:North_Africa_American_Cemetery_and_Memorial,_Tunisia_-_NARA_-_6003571.jpg"}]}], "uncertain": "American losses are the biggest open question. The official history gives no total. The historian Gerhard Weinberg, quoted by the National WWII Museum, puts them at about 2,000. Martin Blumenson, quoted by Wikipedia, gives 300 killed, 3,000 wounded and 3,000 captured. One popular account says that 6,500 Americans were killed, which cannot be right: the Army counted 2,715 dead in the whole Tunisian campaign. The 2,546 men and 103 tanks lost by 17 February are American losses in one Army history and a German claim in another. The number that escaped from Lessouda is 231 or 420, depending on when the count stops. The distance of Fredendall's headquarters from the front is given as 70, 80 or 100 miles, and Irwin's march as 735 or more than 800 miles. The official history has his guns arriving on the afternoon of 21 February and ready early on the 22nd. Other accounts have them arriving at dawn.", "note": "These points rest on popular histories, newspapers or Wikipedia: the nicknames of the headquarters, the figures for lost American equipment, the town counts from Iowa, the Italian prisoners and Bradley's words. The books by Martin Blumenson and Rick Atkinson were not read. The part of the French troops and of the Italian Centauro Division deserves more than it gets here.", "sources": ["kas-howe20", "kas-howe21", "kas-howe22", "kas-howe23", "kas-howe24", "kas-howe25", "kas-howe28", "kas-cmh", "wwii-kasserine", "kas-dmn", "kas-history", "kas-wfn", "kas-wfn-fire", "kas-wiki", "kas-wiki-sidi", "kas-wiki-fredendall", "kas-drake", "kas-redoak", "kas-moritz", "kas-homecoming", "kas-abmc", {"title": "The Second World War: A Complete History, revised edition (1991), chapter 30, page 402", "publisher": "Martin Gilbert"}]},
{
  id: "battle-of-normandy-account", title: "The Battle for Normandy: a detailed account, and the coast today", era: "ww2", topic: "The Battle for Normandy",
  intro: "The landings of 6 June 1944 took one day. The battle for Normandy took eleven weeks, and most of the dying came after the beaches. This account follows it from the first gliders to the Falaise pocket, and then visits what is left.",
  five: {
    who: "The Allied armies under Dwight D. Eisenhower: Americans, British, Canadians, Poles, French and others, with Bernard Montgomery in command on land. Against them stood the German army in the west under Gerd von Rundstedt, then Günther von Kluge, with Erwin Rommel commanding on the coast.",
    when: "From just after midnight on 6 June 1944 to 21 August, when the last fighting around the Falaise pocket ended. Paris was free four days later.",
    what: "The largest seaborne invasion ever made, then a slow battle through hedgerows and ruined towns, then a breakout that surrounded much of the German army.",
    why: "Germany could not be beaten in the west without an army in France. Normandy had open beaches, a port nearby at Cherbourg, and weaker defenses than Calais.",
    after: "The German army in the west was broken and most of France was free within weeks. Just over 200,000 Allied soldiers were killed, wounded or captured, and nearly 20,000 French civilians died. The beaches joined the World Heritage List in July 2026." },
  photo: { src: "normandy-caen-1944.jpg", alt: "A soldier helps an old woman in a long dark coat across a street of rubble between ruined buildings.", caption: "A British soldier helps an old woman through the ruins of Caen, 10 July 1944.", credit: "Capt. E. G. Malindine, No. 5 Army Film and Photographic Unit, Imperial War Museums B 6794", url: "https://commons.wikimedia.org/wiki/File:The_Allied_Campaign_in_North-west_Europe,_6_June_1944_-_7_May_1945_B6794.jpg" },
  faces: { "Hitler Youth": "", "Maxwell Taylor": "maxwell-taylor", "Collins": "collins", "Roosevelt": "", "Taylor": "maxwell-taylor", "Currie": "currie", "Otway": "otway", "Meyer": "kurt-meyer" },
  body: [
    "Two pages on this site give the short version: the landings themselves, and the campaign as a whole. This account goes through the battle place by place. The second half is about Normandy today: the bunkers, the harbor, the cemeteries and the sea that is wearing them away.",
    { events: ["d-day", "overlord", "fortitude"] },
    { map: "normandy-1944" },
    { h: "Why Normandy" },
    "Frederick Morgan and a small British and American staff began planning in the spring of 1943. The Pas-de-Calais was closer to England, but it was the part of the coast the Germans had fortified most. Normandy lay within range of fighter aircraft from England, had wide beaches, and had a large port at the end of the Cotentin peninsula.",
    "Eisenhower became supreme commander at the end of 1943. Arthur Tedder was his deputy, Bertram Ramsay commanded the ships, Trafford Leigh-Mallory the aircraft and Montgomery the land forces. Montgomery and Eisenhower widened the attack from three beaches to five, so that Cherbourg could be reached sooner.",
    "The date hung on the tide, the moon and the weather. A storm was coming in for 5 June. James Stagg, the chief weather officer, told Eisenhower on the evening of 4 June that there would be a short break in it. Eisenhower put the landing back by one day, to 6 June.",
    { h: "The Atlantic Wall" },
    "The Germans had been building bunkers, gun batteries and beach obstacles along the coast since 1942. Rommel, who took over the sector that winter, had millions of mines laid. The wall was strongest at the ports and thin between them.",
    "Allied deception did as much damage to it as bombs did. German commanders went on expecting a second and bigger landing near Calais. As late as 25 June Rundstedt reported that an American army group was still waiting in England. It did not exist, and strong German forces stayed near Calais to meet it.",
    { h: "The night before: gliders and parachutes" },
    "About 23,400 men came by air. Just after midnight three gliders came down beside the bridge over the Caen Canal at Bénouville. Major John Howard and his men took it in minutes, and the bridge over the Orne next to it soon after. They belonged to the British 6th Airborne Division of Richard Gale, whose task was to hold the eastern edge of the landing.",
    "East of the Orne stood the gun battery at Merville. Terence Otway was to take it with about 640 men. The drop was scattered so badly that he attacked with about 150, with almost none of his special equipment. They took the battery and lost nearly half their number. The guns turned out to be old Czech 100 mm pieces, not the big 150 mm guns that had been feared.",
    "On the western edge 13,400 Americans of the 82nd and 101st Airborne Divisions jumped into the dark behind Utah Beach, under Matthew Ridgway and Maxwell Taylor. Cloud and gunfire scattered them too. Small groups found each other in the fields and went for the nearest target. They took the causeways that led off the beach. Sainte-Mère-Église was in American hands soon after four in the morning. American airborne losses that day came to 2,499 killed, wounded and missing.",
    { events: ["airborne-normandy"] },
    { gallery: [{ src: "normandy-pegasus-1944.jpg", alt: "Army trucks cross a steel lifting bridge over a canal.", caption: "Transport crosses the captured canal bridge at Bénouville, 9 June 1944. It was named Pegasus Bridge after the badge of the British airborne troops.", credit: "Sgt. Christie, No. 5 Army Film and Photographic Unit, Imperial War Museums B 5288", url: "https://commons.wikimedia.org/wiki/File:Pegasus_Bridge,_June_1944_B5288.jpg" }] },
    { h: "Five beaches" },
    "Nearly 7,000 vessels and boats lay off the coast at dawn. The first men went ashore at half past six.",
    { table: [
      ["Beach", "Who landed", "What happened"],
      ["Utah", "US 4th Infantry Division", "The current carried the first boats too far south, to a weakly held stretch. Theodore Roosevelt Jr. decided to start the war from there."],
      ["Omaha", "US 1st and 29th Infantry Divisions", "About 34,000 men landed under fire from the bluffs, with about 2,400 killed, wounded or missing. By midnight the beachhead was about a mile deep."],
      ["Gold", "British 50th Division", "Troops got close to Bayeux by night. Stan Hollis earned the only Victoria Cross given for D-Day."],
      ["Juno", "Canadian 3rd Division", "About 14,000 Canadians landed and pushed farthest inland. At least 359 were killed."],
      ["Sword", "British 3rd Division, with British and French commandos", "They joined up with the airborne troops at the bridges, but Caen stayed out of reach."]
    ] },
    "Omaha came close to failing. In the first wave Company A of the 116th Infantry had more than nine men in ten killed or wounded. Destroyers came in to within 800 yards of the beach, some closer, to fire at the bunkers. Norman Cota, a brigadier general of 51, walked along the sand under fire and led one of the first groups up the bluff. Waverly Woodson, a medic of an all-Black barrage balloon battalion, was hit by shrapnel and then treated wounded men for 30 hours.",
    "On Sword, Lord Lovat's commandos came ashore to the sound of Bill Millin's bagpipes. With them were 177 Frenchmen under Philippe Kieffer, who took back a piece of their own country at Ouistreham. The odd tanks that beat paths through mines and laid their own roadway were the work of Percy Hobart.",
    "Women reporters were not allowed to go in with the troops. Martha Gellhorn hid on a hospital ship, crossed the Channel in it and went ashore near Omaha to help bring back the wounded.",
    { list: [
      "About 155,000 Allied soldiers were ashore by midnight, by Martin Gilbert's figure. The Imperial War Museums say more than 150,000.",
      "4,436 Allied dead have been traced by name for that one day: 2,519 Americans and 1,917 from other nations.",
      "None of the armies had reached all of its goals for the day. Caen, which the plan gave to the first day, took more than six weeks."
    ] },
    { h: "Pointe du Hoc and Longues: two batteries" },
    "Between Utah and Omaha a cliff about 100 feet high sticks out into the sea. A battery on top could reach both beaches. James Earl Rudder led about 225 men of the 2nd Ranger Battalion up it on ropes and ladders. They found the gun positions empty. Around nine o'clock Leonard Lomell and Jack Kuhn followed wheel tracks down a lane and found the guns, unguarded, pointed at Utah. They wrecked them with thermite grenades. The Rangers then held out for two days. About 90 were still able to fight at the end.",
    "The battery at Longues-sur-Mer, between Omaha and Gold, did fire. It had four guns of 150 mm in concrete shelters, and an observation post on the cliff edge in front. Bombs had cut the telephone cables between the two. The guns opened fire on the ships early on 6 June, and British and French cruisers and an American battleship answered. The garrison gave up on 7 June.",
    { events: ["pointe-du-hoc"] },
    { h: "Harbors made of concrete" },
    "No port could be counted on, so the Allies brought two with them. Caissons as big as apartment houses were towed over the Channel and sunk in rows, one harbor off Omaha and one off Arromanches. On 19 June a great storm began. It blew until the 22nd. About 800 craft were thrown onto the beaches, and the American harbor was so badly broken that it was given up. The British one at Arromanches was repaired and worked for ten months.",
    { events: ["mulberry-storm"] },
    { h: "Cherbourg" },
    "J. Lawton Collins and the US VII Corps cut across the peninsula and turned north. Hitler ordered the port held to the last man. Its commander, Karl-Wilhelm von Schlieben, asked Rommel for leave to surrender, because 2,000 wounded could not be treated. Rommel passed on the order to fight to the last round. Schlieben was captured in his tunnel on 26 June. The last outposts gave up a few days later.",
    "The prize was a wreck. German engineers had destroyed the port so thoroughly that the first supplies came through only in the middle of July. The campaign on the peninsula cost VII Corps more than 22,000 casualties.",
    { events: ["cherbourg-1944"] },
    { h: "The long fight for Caen" },
    "Caen was the road junction that opened the way to the flat country beyond it. The Germans put most of their tanks there, and Montgomery tried again and again to get past them. On 13 June a British column reached Villers-Bocage, behind the German line. Tiger tanks, one of them commanded by Michael Wittmann, tore it apart within hours.",
    { table: [
      ["Operation", "Dates", "Result"],
      ["Perch", "to 14 June", "The move around Caen ended at Villers-Bocage."],
      ["Epsom", "26 to 30 June", "About 60,000 men attacked west of the city and gained a few miles, for 4,020 casualties."],
      ["Charnwood", "8 to 9 July", "After a heavy bomber raid the northern half of Caen was taken. The attacking corps lost about 3,500 men."],
      ["Goodwood", "18 to 20 July", "The rest of the city was taken. More than 400 British tanks were lost or damaged."]
    ] },
    "What Montgomery had meant to do has been argued over ever since. He said that the plan was to draw the German tanks onto the British so that the Americans could break out. Others, Tedder among them, thought that he had promised a breakthrough and failed to get one. Either way, most of the German armor was in front of Caen when the Americans attacked in the west.",
    "The people of Caen paid for it. Bombers hit the city on D-Day and came back in July. A French study counted 1,741 civilians killed there. The men of Miles Dempsey's Second Army, British and Canadian, had to climb over the rubble of the streets they had fought for.",
    { gallery: [{ src: "normandy-goodwood.jpg", alt: "Infantry sit on the ground beside Sherman tanks in an open field.", caption: "British infantry and Sherman tanks wait for the start of Operation Goodwood, 18 July 1944.", credit: "Sgt. Laing, No. 5 Army Film and Photographic Unit, Imperial War Museums B 7513", url: "https://commons.wikimedia.org/wiki/File:British_infantry_and_Sherman_tanks_wait_to_advance_at_the_start_of_Operation_%27Goodwood%27,_Normandy,_18_July_1944._B7513.jpg" }] },
    { events: ["villers-bocage", "battle-of-caen"] },
    { h: "Murder of prisoners" },
    "Facing the Canadians was the 12th SS Panzer Division, called Hitler Youth because most of its soldiers were teenagers from that movement. In the first ten days it murdered Canadian prisoners in several places. The number is put at up to 156 for the whole campaign. At the Abbaye d'Ardenne, where Kurt Meyer had his command post, 18 were killed on 7 and 8 June, most with a shot to the head, and two more on 17 June. At the Château d'Audrieu 45 were shot.",
    "A Canadian court tried Meyer in December 1945 and sentenced him to death. The sentence was changed to life in prison, and he was free by September 1954.",
    { events: ["ardenne-abbey"] },
    { h: "The hedgerows and Saint-Lô" },
    "South of Omaha the country is cut into small fields by old banks of earth and roots, taller than a man, with bushes on top. The French call it bocage. Each field was a fort. Tanks that climbed a bank showed their thin undersides, and infantry had to take one field at a time. In July the US First Army lost about 40,000 men, and nine in ten of them were infantry.",
    "The road junction of Saint-Lô fell on 18 July. By then hardly anything was left of it. French and British accounts say that 95 percent of the town was destroyed, by Allied bombs that began to fall on D-Day and by the shells of both sides.",
    { events: ["saint-lo"] },
    { h: "Cobra: the breakout" },
    "Omar Bradley planned to blow a hole in the German front west of Saint-Lô with bombers and push through it before it closed. It went wrong twice. On 24 July some aircraft bombed too early and killed 25 Americans. On the 25th about 1,500 heavy bombers dropped more than 3,300 tons, and some again fell short. They killed 111 Americans. One was Lesley McNair, the general who had built and trained the army's ground forces.",
    "The bombs also wrecked the Panzer Lehr Division of Fritz Bayerlein, which lay underneath. Collins sent his tanks in on the 26th. In a few days the front came apart. Avranches, the gate to Brittany and the open country, fell on 30 July. On 1 August George Patton's Third Army joined the battle and drove through.",
    { events: ["operation-cobra"] },
    { h: "Mortain: Hitler strikes back" },
    "Hitler ordered an attack to the sea at Avranches, to cut Patton off. Kluge, who had taken over from Rundstedt early in July, did not believe in it but obeyed. Just after midnight on 7 August his tanks moved. They took Mortain, but a battalion of the US 30th Division stayed on the hill above the town. Cut off for five days, its men called down artillery on everything that moved. Codebreakers had given the Allied command some warning, and when the morning mist rose the fighter-bombers came.",
    "The attack left the best German divisions with their heads in a sack. The Americans were already swinging round behind them.",
    { events: ["mortain"] },
    { h: "The Falaise pocket" },
    "From the north Harry Crerar's First Canadian Army attacked down the road from Caen in two operations led by Guy Simonds. Wittmann was killed there on 8 August. The Canadians entered Falaise on 16 August. The Americans stood at Argentan, only some 15 miles away. Through the gap between them the German army was trying to get out.",
    "On 16 August Hitler dismissed Kluge, whom he suspected of dealing with the Allies. Kluge took poison on the way home. On the 19th Poles and Americans met in the village of Chambois. Stanisław Maczek's Polish 1st Armoured Division held a ridge above the road, Hill 262, against attacks from both sides until 21 August. At Saint-Lambert-sur-Dives David Currie and about 175 Canadians blocked one of the main ways out for three days.",
    "Estimates of what was caught differ. The Imperial War Museums say about 60,000 Germans were killed or taken, and about 50,000 escaped, most without their tanks and guns. Paul Hausser, commander of the German Seventh Army, was badly wounded on the way out. For miles the lanes were blocked with dead men, dead horses and burned vehicles.",
    { events: ["falaise-pocket", "paris-liberated"] },
    { h: "What it cost" },
    { table: [
      ["Who", "Losses in Normandy"],
      ["Allied soldiers", "Just over 200,000 killed, wounded or missing. About 37,000 of them were killed."],
      ["British, Canadians and Poles, part of that total", "About 83,000, with about 16,000 killed. More than 5,000 of the dead were Canadian."],
      ["Germans", "Estimates run from 300,000 to 450,000, with prisoners."],
      ["Civilians of Normandy", "Nearly 20,000 killed, most by Allied bombs and shells."]
    ] },
    { h: "Normandy today" },
    "The beaches are beaches again. Families swim at Omaha. But the coast has also become one long memorial, and since 26 July 2026 it is on the World Heritage List. UNESCO listed six places: the five beaches and Pointe du Hoc. They were listed for what they stand for in the world's memory, more than for the concrete.",
    "UNESCO also asked France to watch how the coast is changing, and to take down an offshore wind farm in the zone around the site when its concession ends in 2057.",
    { map: "normandy-today" },
    { h: "The bunkers" },
    "The Longues-sur-Mer battery is the only one on this coast that still has its big guns. Three of the four shelters still hold one. About 300 yards in front, at the edge of the cliff, is the two-story post from which the fire was directed. It has been a protected monument since 2001. The land belongs to France's coastal protection agency, and the site is open to visitors.",
    { gallery: [
      { src: "normandy-bunker-omalley-2008.jpg", alt: "A low rounded concrete bunker with a flat slab roof, seen up a path between grassy banks and a wooden fence.", caption: "A German bunker on the coast of Normandy in 2008. Compared with other photographs, it is the fire control post of the Longues-sur-Mer battery, seen from the side that faces the sea. The slot under the roof was for the observers.", credit: "Joseph O'Malley", rights: "© 2008 Joseph O'Malley. All rights reserved.", byline: "Photo by Joseph O'Malley. © 2008 Joseph O'Malley. All rights reserved." },
      { src: "normandy-longues-gun-2017.jpg", alt: "The long barrel of a gun points out of a concrete shelter.", caption: "One of the 150 mm guns at Longues-sur-Mer, still in its shelter, 2017.", credit: "Max", url: "https://commons.wikimedia.org/wiki/File:Longues_Battery_Gun_155_(242594203).jpeg", license: "CC BY-SA 3.0" }
    ] },
    "At Pointe du Hoc the ground is still a field of craters. The sea is cutting into the cliff below. A landslide in November 2023 closed the platform on top of the observation bunker. Repairs began in February 2026 and are due to last until the middle of 2027, so parts of the site are fenced off. At Merville the four gun shelters are a museum.",
    { h: "Château de Creully, the BBC's studio" },
    "A few miles inland from Gold Beach stands a castle of the 11th and 12th centuries, much altered since. In June 1944 British war reporters moved in. The BBC built a studio in the square tower, and a radio link carried the reports across the Channel. Frank Gillard, Chester Wilmot, Robin Duff and the French reporter Pierre Lefèvre all spoke from it. The first broadcast went out on 19 June, and the studio worked until 21 July.",
    "Montgomery's headquarters stood in the park of another château, Creullet, just across the river. Churchill came to see him there on 12 June, de Gaulle on the 14th, Eisenhower on the 15th and King George VI on the 16th. Today Creully castle belongs partly to the village, and rooms in the tower recall the studio.",
    { gallery: [{ src: "creully-castle-omalley-2008.jpg", alt: "A stone castle with towers rises above trees and houses beside a road.", caption: "Château de Creully, Calvados, in 2008. The BBC reported the battle from a studio in its square tower.", credit: "Joseph O'Malley", rights: "© 2008 Joseph O'Malley. All rights reserved.", byline: "Photo by Joseph O'Malley. © 2008 Joseph O'Malley. All rights reserved." }] },
    { h: "The harbor in the sea" },
    "At Arromanches a broken ring of concrete still lies in the bay, and at low tide you can walk to the nearest pieces. French government figures give 146 caissons, 2.5 million men, 500,000 vehicles and 4 million tons of supplies. A new museum building opened beside it in 2023. The original Pegasus Bridge was replaced in 1993. It stands on dry land in the museum next to the canal, and markers show where the three gliders came down.",
    { gallery: [{ src: "normandy-mulberry-2015.jpg", alt: "Dark concrete blocks lie in a row in the sea below high cliffs.", caption: "The remains of the British artificial harbor off Arromanches, seen from Longues-sur-Mer in 2015.", credit: "Jebulon", rights: "Dedicated to the public domain (CC0).", url: "https://commons.wikimedia.org/wiki/File:Mulberry_from_Longues-sur-Mer.jpg" }] },
    { h: "The cemeteries" },
    "Each nation buried its dead in its own way: white marble crosses and stars in long lines for the Americans, headstones among flowers for the British and Canadians, dark stone crosses in groups of five for the Germans.",
    { table: [
      ["Cemetery", "Who lies there", "Graves"],
      ["Normandy American Cemetery, Colleville-sur-Mer", "Americans, above Omaha Beach. 1,557 more names are on the wall of the missing.", "9,389"],
      ["La Cambe", "Germans", "21,245"],
      ["Bayeux War Cemetery", "Commonwealth soldiers, and about 500 others, mostly Germans", "4,144 Commonwealth"],
      ["Bény-sur-Mer", "Canadians killed in the landings and around Caen", "2,049"],
      ["Bretteville-sur-Laize", "Mostly Canadians killed south of Caen and around Falaise", "2,958"],
      ["Ranville", "Many of the British 6th Airborne Division, and Germans", "2,235 Commonwealth"],
      ["Urville-Langannerie", "Poles, most of the 1st Armoured Division", "615"]
    ] },
    { gallery: [
      { src: "normandy-american-cemetery.jpg", alt: "Rows of white marble crosses on a lawn under trees.", caption: "The Normandy American Cemetery at Colleville-sur-Mer.", credit: "René Dinkel", url: "https://commons.wikimedia.org/wiki/File:Cimeti%C3%A8re_am%C3%A9ricain.jpg", license: "CC BY-SA 3.0" },
      { src: "normandy-la-cambe-2015.jpg", alt: "Five short stone crosses stand close together on a lawn with flat grave markers.", caption: "The German cemetery at La Cambe, 2015.", credit: "Jebulon", rights: "Dedicated to the public domain (CC0).", url: "https://commons.wikimedia.org/wiki/File:Crosses_german_military_graves_La_Cambe_Calvados_WWII.jpg" },
      { src: "normandy-bayeux-2009.jpg", alt: "White headstones with flowers in front of a long columned memorial.", caption: "Bayeux War Cemetery and its memorial to the missing, 2009.", credit: "Pinpin", url: "https://commons.wikimedia.org/wiki/File:9803-Bayeux_War_Cemetery.JPG", license: "CC BY-SA 3.0" }
    ] },
    "Theodore Roosevelt Jr. died of a heart attack five weeks after the landing and is buried at Colleville. His brother Quentin, a pilot killed in 1918, was moved to lie next to him. Lesley McNair is there too.",
    { h: "Memorials and museums" },
    { list: [
      "The British Normandy Memorial at Ver-sur-Mer, above Gold Beach, was opened on 6 June 2021. It bears 22,442 names of men and women who died under British command.",
      "A garden behind the Abbaye d'Ardenne remembers the murdered Canadian prisoners. It was dedicated on 6 June 1984.",
      "The Montormel memorial stands on the ridge that the Poles held above the Falaise pocket.",
      "La Cambe has a peace park of 1,200 maple trees, planted from 1996 on."
    ] },
    { gallery: [
      { src: "events/ardenne-abbey.jpg", alt: "A small walled garden under trees with a memorial.", caption: "The garden of the Canadians at the Abbaye d'Ardenne, May 2008.", credit: "Laurent Hosansky Goéland", url: "https://commons.wikimedia.org/wiki/File:Ardenne-jardin.jpg", license: "CC BY-SA 3.0" },
      { src: "normandy-montormel-2017.jpg", alt: "A dark metal sculpture on a long stone wall.", caption: "The memorial at Montormel, 2017.", credit: "Harmonide", url: "https://commons.wikimedia.org/wiki/File:M%C3%A9morial_de_Montormel_(Orne).jpg", license: "CC BY-SA 4.0" }
    ] },
    { h: "What the sea is taking" },
    "Two thirds of the Normandy coast is wearing away. The museum at Utah Beach stands on a dune with the sea in front of it, while at Juno the sand is growing. Some bunkers that once stood above the beach have ended up on it. Under water the wrecks lose about a tenth of a millimeter of steel each year. French archaeologists have been mapping them and the harbor remains, so that there is a record when they are gone.",
    "Few of the men who landed are alive to come back. From now on the places will have to speak for them."
  ],
  uncertain: "The death counts for D-Day, Canadian deaths on Juno (355 to 381 in different counts), the number of murdered prisoners, the Germans trapped at Falaise and German losses overall all differ from source to source. British and French sources give 9 to 20 July for the fall of Caen, depending on which part of the city is meant. The date of Montgomery's move away from Creullet is given as 22 June or 2 August. A plaque at Creully says that the BBC broadcast from 6 June, which cannot be right, because the reporters settled in on the 7th. The day of the capture of Falaise is 16 or 17 August. The burials at Ranville, details of the shelling of Longues and parts of the biographies rest on Wikipedia alone. The bunker in the 2008 photograph was identified by comparing pictures.",
  note: "More of Joseph O'Malley's photographs of the Normandy coast in 2008 will be added to the section on Normandy today.",
  sources: ["iwm-dday", "nor-wwii-dday", "nor-wwii-air", "nor-necrology", "nor-navy", "nor-vac-juno", "nor-smallunit", "nor-abmc-hoc", "nor-abmc-utah", "nor-paradata-merville", "nor-merville", "nor-nps-woodson", "nor-iwm-hollis", "nor-iwm-press", "nor-cdm-commando", "nor-cdm-longues", "nor-pop-longues", "nor-wiki-longues", "nor-xchannel", "nor-utah-cherbourg", "nor-wwii-cherbourg", "nor-mod-caen", "nor-mod-normandy", "nor-cdm-caen", "nor-tce-murders", "nor-vac-ardenne", "nor-cdm-hedgerows", "nor-breakout9", "nor-breakout12", "nor-army-cobra", "nor-breakout24", "iwm-falaise", "nor-cdm-falaise", "nam-normandy", "cdm-normandy", "cdm-civilians", "iwm-fortitude", "wwii-overlord", "nor-unesco", "nor-rte-unesco", "nor-lr-creully", "nor-orbem", "nor-wiki-creully", "nor-lr-creullet", "nor-cdm-arromanches", "nor-cdm-pegasus", "nor-abmc-cem", "nor-abmc-visit", "nor-vdk-lacambe", "nor-cwgc-bayeux", "nor-cwgc-bretteville", "nor-vac-beny", "nor-wiki-cem", "nor-cdm-urville", "nor-bnm", "nor-abmc-hocnow", "nor-abmc-hocfix", "nor-cbc", "nor-wrecks", "nor-mulberry-survey", "nor-lr-montormel", { title: "The Second World War: A Complete History, revised edition (1991), chapters 38 to 41, pages 534 to 574", publisher: "Martin Gilbert" }]
},
{
  id: "southern-france-brest-account", title: "Southern France and Brest: the other battles of August 1944", era: "ww2", topic: "Southern France and Brest, 1944",
  intro: "While the Germans were being trapped at Falaise, two more battles for France began. One was for the ports of Brittany. The other opened on the beaches of Provence, where most of the soldiers in the end were French, and many of those came from Africa.",
  five: {
    who: "In the south, the US Seventh Army under Alexander Patch and the French Army B under Jean de Lattre de Tassigny, against the German 19th Army under Friedrich Wiese. In Brittany, the US VIII Corps under Troy Middleton, against garrisons at Saint-Malo under Andreas von Aulock and at Brest under Bernhard Ramcke. French resistance fighters took part in both.",
    when: "The fight for Saint-Malo began on 4 August 1944. The landing in the south came on 15 August. The two Allied fronts met before the middle of September, and Brest surrendered on 18 September.",
    what: "A landing on the Riviera, code name Dragoon, that freed Toulon and Marseille and reached Burgundy in under four weeks. And a slow siege of walled ports in the west, which left Saint-Malo and Brest in ruins.",
    why: "The Allies needed harbors. Their armies in France were growing faster than the Normandy beaches could supply them. The French also wanted to free their own country with their own army.",
    after: "Marseille and Toulon carried more than a third of Allied cargo that October. Brest was so badly wrecked that it was never used. Other ports in Brittany were left surrounded until Germany surrendered in May 1945." },
  photo: { src: "dragoon-tirailleurs-1944.jpg", alt: "A column of African soldiers in helmets on a beach, with ships and hills behind them.", caption: "Men of the 18th Regiment of Senegalese Tirailleurs on the beach at Cavalaire, 18 August 1944.", credit: "US National Archives, photographer not named", url: "https://commons.wikimedia.org/wiki/File:18_ao%C3%BBt_1944_-_une_section_du_18e_R%C3%A9giment_de_Tirailleurs_s%C3%A9n%C3%A9galais_sur_la_plage_de_Cavalaire.jpg" },
  faces: { "Maitland Wilson": "maitland-wilson", "Wilson": "", "Alexander Patch": "patch", "Robert Frederick": "frederick" },
  body: [
    "This account follows on from the Battle for Normandy. It starts in Brittany, then goes back to the long argument over a second landing, and follows the armies from the Riviera to the meeting in Burgundy. It ends at Brest, and with what can be seen today.",
    { events: ["operation-cobra", "falaise-pocket", "paris-liberated"] },
    { map: "southern-france-1944" },
    { h: "Why the ports mattered" },
    "An army lives on what reaches it. By August 1944 nearly everything for the Allied armies in France still came over the open beaches of Normandy and through Cherbourg, which the Germans had wrecked before they lost it. The plan had always been to take the harbors of Brittany next.",
    "When Operation Cobra broke the German front at the end of July, George S. Patton sent one corps west into Brittany, under Troy Middleton. The main German force was the other way. So most of the Third Army turned east instead, toward the Seine, and Middleton was left to take the ports with what he had.",
    { h: "Saint-Malo: the last stone" },
    "Saint-Malo is a walled town on a rock at the edge of the sea. Its commander, Colonel Andreas von Aulock, had fought at Stalingrad. He told the town's leaders that he would defend it to the last stone.",
    "The US 83rd Infantry Division closed in from 4 August. The Germans blew up the harbor on the 7th. Fire took hold inside the walls and burned for about a week. Of 865 buildings in the old town, 683 were destroyed. The Germans had shut 382 men of the town into the Fort National, on a rock off the beach, and 18 of them were killed there by shellfire.",
    "Aulock held out in an old citadel across the harbor. American guns fired at its openings from short range. On 17 August he came out with about 400 men. More than 10,000 Germans were captured in and around the town. A small garrison on the island of Cézembre held on until 2 September.",
    { events: ["saint-malo-1944"] },
    { h: "A landing the Allies argued about" },
    "The idea of a landing in southern France was a year old by then. It was first meant to happen at the same time as Normandy, under the name Anvil, with Normandy as the hammer. There were not enough landing craft for both, so it was put off.",
    "Winston Churchill wanted it dropped. He thought the troops would do more in Italy, and that a push from there toward the Balkans would meet the Red Army further east. Dwight D. Eisenhower and the American chiefs wanted Marseille. Franklin D. Roosevelt backed them, and the order was given on 2 July 1944. At the end of the month the name was changed to Dragoon.",
    "Henry Maitland Wilson, the supreme commander in the Mediterranean, was in charge. Kent Hewitt of the US Navy commanded the ships. Alexander Patch, who had led the last fighting on Guadalcanal, had the Seventh Army. Lucian Truscott had the three American divisions that would land first, all of them veterans of Italy. Behind them came the French.",
    { gallery: [{ src: "dragoon-catoctin-1944.jpg", alt: "Five officers in khaki uniform stand on the deck of a ship.", caption: "The senior American officers on the bridge of USS Catoctin on 14 August 1944, the day before the landing.", credit: "US Navy, 80-G-K-2018", url: "https://commons.wikimedia.org/wiki/File:80-G-K-2018_Senior_Officers_on_the_bridge_of_USS_CATOCTIN_(AGC-5).jpg" }] },
    { h: "An army from Africa" },
    "Of roughly 350,000 men who came ashore in the campaign, about 230,000 were in the French Army B. It had been put together in North Africa and equipped by the United States. In its ranks were Algerians, Moroccans, Tunisians, Senegalese and other West and Central Africans, men from the Pacific and the Caribbean, French settlers from North Africa, and men who had escaped from occupied France. Many had never seen the country they were going to free.",
    "Jean de Lattre de Tassigny commanded them. He had been put in prison by the Vichy government for resisting the Germans in November 1942, and had escaped in 1943. Joseph de Monsabert led the 3rd Algerian Division, which had fought in Italy.",
    { h: "The Vercors, and a rising too early" },
    "The resistance in the southeast had been waiting for this landing. On the Vercors, a high plateau with cliffs on every side southwest of Grenoble, about 4,000 volunteers gathered after D-Day. In early July they declared the French Republic restored there. They were sure that Allied troops would come to them by air.",
    "None came. From 19 to 21 July a German mountain division closed in and climbed the passes. On the 21st gliders brought about 200 soldiers down at the village of Vassieux, behind the defenders. The attackers murdered villagers there. On 27 July they found the hospital hidden in the cave of La Luire and killed the wounded.",
    "More than 600 fighters and 201 civilians died on the plateau. The landing that might have saved them was three weeks away.",
    { events: ["vercors"] },
    { h: "Three prisoners at Digne" },
    "Francis Cammaerts, a British agent who had once refused to fight as a pacifist, had built up a network of more than 10,000 people in the southeast. On 13 August, two days before the landing, he was stopped with two others at a checkpoint and taken to the prison at Digne. The Germans meant to shoot them.",
    "Krystyna Skarbek, a Polish agent of the British who used the name Christine Granville, went to the men who held them. She said who she was. She told them the Allies were about to arrive and that they would pay for it if the prisoners died. She offered two million francs, which was dropped to her by parachute. On 17 August the three men were let go. American troops reached Digne two days later.",
    { h: "15 August: Operation Dragoon" },
    "French commandos landed in the night on the cliff at Cap Nègre. The American and Canadian First Special Service Force took the islands of Port-Cros and Levant. Not every early landing went well. A French naval party ran into a minefield at Le Trayas and was cut to pieces.",
    "Before dawn more than 5,000 parachutists jumped around Le Muy, a road junction behind the coast. Robert Frederick led them, and a British brigade was among them. Fog spread them widely. Even so, by evening nearly 10,000 men had come in by parachute and glider, and the roads to the beaches were blocked.",
    { gallery: [{ src: "dragoon-airborne-1944.jpg", alt: "Soldiers in helmets kneel in a circle beside a glider with the words The Leakin Deacon painted on it.", caption: "Airborne troops gather at their glider on 14 August 1944, before the flight to southern France.", credit: "Leibowitz, 163rd Signal Photo Company, US Army", url: "https://commons.wikimedia.org/wiki/File:Airborne_Task_Force_mass_at_individual_gliders_prior_to_taking_off_for_the_invasion_of_Southern_France._14_August,_1944._(49483540487).jpg" }] },
    "At eight in the morning the 3rd, 45th and 36th Infantry Divisions landed between Cavalaire and Saint-Raphaël. Most beaches fell quickly. The defenders were few, and many were not Germans but men from the Soviet Union who had been put into German uniform. The hardest spot was the gulf of Fréjus, where the landing was moved to another beach.",
    "Close to 100,000 men were ashore by the end of the day. The Allies had lost far fewer than at Omaha Beach. The 3rd Division landed on both sides of Saint-Tropez. One of its sergeants, Audie Murphy, won the Distinguished Service Cross that morning near Ramatuelle. He was 19.",
    { events: ["operation-dragoon"] },
    { h: "Hitler orders a retreat" },
    "On 17 August Adolf Hitler did something rare. He allowed a retreat. Johannes Blaskowitz, who commanded in southern France, was to bring his troops north before they were cut off. Only the garrisons of the ports were to stay and fight to the last man.",
    "British codebreakers at Bletchley Park read the order. Patch now knew that the Germans were leaving, and that no attack would come from the Italian side. He could send Truscott inland at once.",
    { h: "Toulon and Marseille" },
    "The plan was to take the two ports one after the other. But his men were coming ashore faster than expected, so de Lattre went for both at once, before the Germans could settle in. Part of his army was still at sea.",
    "He attacked Toulon on 20 August. It was ringed by forts, and French commandos climbed the steep heights of Mont Faron above the city. The last Germans gave up on the Saint-Mandrier peninsula on 28 August. The French had about 2,700 killed and wounded, and took some 17,000 prisoners.",
    "In Marseille the people did not wait. The resistance rose on 21 August. Monsabert was supposed to stop outside the city. He let his Algerian infantry go in on the 23rd, and fought street by street through crowds of civilians up to the hill of Notre-Dame de la Garde. The German commander surrendered on 28 August. The French had lost 1,825 men, and took about 11,000 prisoners.",
    "Both cities were free well ahead of the plan.",
    { gallery: [{ src: "dragoon-marseille-harbor.jpg", alt: "A passenger ship lies on its side in a harbor below a stone fort.", caption: "One of the ships the Germans sank to block the harbor of Marseille, 1944.", credit: "US Navy, 80-G-364055", url: "https://commons.wikimedia.org/wiki/File:80-G-364055_Destruction_to_the_harbor_and_installations_at_Marseille,_France.jpg" }] },
    { events: ["toulon-marseille-1944"] },
    { h: "Montélimar" },
    "The German 19th Army was marching up the Rhône valley. Truscott sent a small armored column on a wide swing through the hills to get in front of it. On 21 August it reached the heights above the road north of Montélimar.",
    "For eight days the two sides fought over those hills. The Americans never had enough troops, shells or fuel there to close the road. Their guns did terrible work on it all the same. Thousands of burnt vehicles, dead horses and dead men lay along the river. American losses were 1,575. Most of the German army got through, but it left much of its equipment and about 5,800 prisoners behind.",
    { events: ["montelimar"] },
    { h: "The race to Burgundy" },
    "Grenoble had been freed on 22 August, weeks ahead of the plan. Lyon followed on 3 September. The Germans had gone in the night, after blowing up most of its bridges, and French troops led the way in.",
    "Around 10 to 12 September patrols from the south met French troops from Patton's army west of Dijon. There was now one Allied front from near the Swiss border to the sea. On 15 September the two armies from the south came under Jacob Devers and his new 6th Army Group.",
    "They had come about 400 miles in a month. Then the hills of the Vosges, the rain and a hardened German line stopped them.",
    { h: "Brest: the siege in the west" },
    "Meanwhile the siege of Brest had begun. American tanks came to the edge of the city on 7 August and found it too strong. Bernhard Ramcke, a paratroop general, took command there with the 2nd Parachute Division at the core of the garrison. The Americans thought he had about 16,000 men. There were about twice as many.",
    "Middleton attacked with three infantry divisions on 25 August. The 2nd Division came from the east under Walter Robertson, the 8th from the north and the 29th from the west. Shells ran short at once, because everything was going to the armies racing for Germany. The attack nearly stopped until more came in, in the second week of September.",
    "Around the city stood some 75 strongpoints, among them old French forts with walls many feet thick and moats. Fort Montbarey fell on 16 September after three days, when British tanks that threw flame and army engineers with explosives broke in. Then the fight went house to house. Soldiers blew holes from one cellar to the next rather than go out in the street.",
    { gallery: [{ src: "brest-surrender-1944.jpg", alt: "A German general with a stick and a dog stands beside an American general and another German officer among trees.", caption: "Bernhard Ramcke, on the right with his dog, after his surrender on 19 September 1944. The American general in the middle is named in the French archive as Troy Middleton.", credit: "US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:2Fi05191_Liberation_of_Brest.jpg" }] },
    { h: "The shelter of Sadi Carnot" },
    "Most people had been sent out of Brest before the siege. Those who stayed lived in shelters. The largest was a tunnel dug into the hill near the harbor and named after the president Sadi Carnot. French civilians had one end and German soldiers the other, where ammunition was also kept.",
    "In the night of 8 to 9 September a fire started at the German end. It is thought that a generator had been handled wrongly. The ammunition blew up and flame went through the tunnel. It killed 375 people of Brest and several hundred Germans.",
    { h: "Surrender, and a port nobody used" },
    "The city surrendered on 18 September. Ramcke had crossed the bay to the Crozon peninsula, and was captured there the next day. About 38,000 Germans were taken prisoner. The Americans had 9,831 killed, wounded and missing.",
    "Brest itself was gone. Bombs, shells and German demolition had left few buildings standing, and the harbor was full of wrecks. American engineers looked at it and decided that repairs would take too long. No supplies for the armies were ever landed there.",
    { events: ["battle-for-brest"] },
    { h: "Was it worth it?" },
    "Even at the time people asked this about Brest. By the first days of September the front was hundreds of miles away, Marseille had fallen, and the great port of Antwerp was in Allied hands, though its approaches were not. Three divisions and scarce shells were being spent on a harbor that was already wrecked.",
    "Omar Bradley, the American commander, later defended the attack. He said that keeping the garrison shut in would have needed more troops than he could spare on a quiet front. He and Patton agreed that the port was no longer of use, but felt that the army should not let go once it had begun. Eisenhower went on hoping to land new divisions there almost until the city fell. Lorient and Saint-Nazaire were treated in the other way. The Allies put a ring around them and waited, and their garrisons gave up in May 1945.",
    "The southern landing has had better marks. Churchill never came to like it, and some historians think that it took too much from the campaign in Italy. But the ports it won kept the armies going. In October 1944 they handled 524,894 tons, more than a third of all Allied cargo in Europe.",
    { h: "The men who were forgotten" },
    "During the autumn of 1944 many of the Black soldiers of the First French Army were taken out of the line and replaced by young Frenchmen from the resistance. The French called it whitening. The reasons given were the coming winter and the wish to bring the resistance into the army. The men themselves often had to hand over their coats and weapons.",
    "On 1 December 1944 French troops opened fire at Thiaroye, near Dakar, on African soldiers who had come home from German prison camps and were asking for their back pay. The official figure was 35 dead. Historians think that it was more, and the number is still disputed. President Emmanuel Macron called it a massacre in 2024.",
    { h: "What there is to see today" },
    { list: [
      "Boulouris, near Saint-Raphaël: a national cemetery with the graves of 464 French soldiers of 1944, men of different faiths side by side. Charles de Gaulle opened it on 15 August 1964.",
      "Mont Faron, above Toulon: a memorial to the landing in an old fort, with a view over the harbor. It opened in 1964 and tells the story of the soldiers from Africa.",
      "Draguignan: the Rhône American Cemetery, with 860 graves and the names of 294 missing.",
      "Vassieux-en-Vercors: the cemetery of the resistance and a memorial high above the village. The frames of German gliders are still shown. The cave of La Luire can be visited.",
      "Saint-Malo: the old town inside the walls was rebuilt in granite by 1960, close to its old look. The spire of the cathedral was finished in 1971.",
      "Brest: a new city of the 1950s around the old castle and the Tanguy Tower, which survived. The Sadi Carnot tunnel can be visited, and Fort Montbarey holds a memorial museum." ] },
    "Opening times change, so check before you go."
  ],
  uncertain: "Figures differ from source to source. The first day of Dragoon is given as 94,000 men by Martin Gilbert and about 100,000 by the French ministry. French prisoner counts for Toulon and Marseille do not match Gilbert's total of 47,000. The dead of the Vercors are 201 civilians and more than 600 fighters in the French account, 200 and 500 in Gilbert's. The garrison of Brest is given as 30,000 in the American official history and about 40,000 elsewhere. The meeting of the two fronts is dated anywhere from 7 to 12 September, because several patrols met. The conversation at Digne is known mainly from the people who took part.",
  sources: ["drg-navy","drg-cdm-landings","drg-cdm-anvil","drg-abmc","drg-riviera8","drg-riviera9","drg-riviera10","drg-wiki","drg-cdm-vercors","drg-wiki-vercors","drg-wiki-skarbek","drg-wiki-cammaerts","drg-breakout21","drg-wiki-malo","drg-breakout30","drg-ww2m-brest","drg-ww2m-simpson","drg-wiki-brest","drg-carnot","drg-wiki-tir","drg-whitening","drg-wiki-thiaroye","drg-boulouris","drg-faron","drg-elysee","drg-wiki-brestcity",{ title: "The Second World War: A Complete History, revised edition (1991), chapters 39 to 42, pages 557, 568 to 571, 582 and 594", publisher: "Martin Gilbert" }]
},
{
  id: "antwerp-scheldt-account", title: "Antwerp and the Scheldt: the port the Allies could not use", era: "ww2", topic: "Antwerp and the Scheldt, 1944",
  intro: "On 4 September 1944 British tanks drove into Antwerp and found its great harbor almost undamaged. It was the prize the Allies needed most. It took them 85 days, a flooded island and nearly 13,000 casualties before the first convoy could tie up there.",
  five: {
    who: "The First Canadian Army under Guy Simonds, with Canadian, British, Polish and American divisions, part of Bernard Montgomery's army group. The German 15th Army under Gustav-Adolf von Zangen held the river. The Belgian resistance saved the docks.",
    when: "Antwerp was freed on 4 September 1944. The battle for the river ran from 2 October to 8 November. The first convoy arrived on 28 November. Rockets and flying bombs fell on the city until the end of March 1945.",
    what: "A fight over flooded farmland, dykes and islands along the 50 miles of river between Antwerp and the sea. The Allies broke the sea walls of Walcheren and landed on the island from boats.",
    why: "The Allied armies were running short of everything. Antwerp could supply them all, but no ship could reach it while German guns and mines closed the Scheldt.",
    after: "Antwerp became the main port of the Allied armies. Hitler tried to destroy it with V-1s and V-2s, and made it the goal of his last great attack in the west, in the Ardennes. Walcheren stayed under water for a year." },
  photo: { src: "scheldt-alligators-1944.jpg", alt: "Tracked amphibious vehicles with soldiers on board drive along a muddy bank by the water.", caption: "Amphibious vehicles of the First Canadian Army by the Scheldt near Terneuzen, 13 October 1944.", credit: "Donald I. Grant, Canadian Army", url: "https://commons.wikimedia.org/wiki/File:Alligator_amphibious_vehicles_passing_Terrepin_amphibious_vehicles_(to_the_left)_during_the_Battle_of_the_Scheldt_-_October_13,_1944.jpg" },
  faces: { "Walter Model": "model", "Pip Roberts": "pip-roberts", "Terry Allen": "terry-allen", "Clare Armstrong": "clare-armstrong", "Denis Whitaker": "denis-whitaker" },
  body: [
    "This account follows on from Normandy, southern France and Brest. The Allies had by then won or wrecked one harbor after another. This is the story of the one that was handed to them whole.",
    { events: ["falaise-pocket", "battle-for-brest"] },
    { map: "scheldt-1944" },
    { h: "Armies without fuel" },
    "At the end of August 1944 the German army in France was in flight. British tanks went from the Seine to Belgium in a week. The Guards Armoured Division reached Brussels on 3 September.",
    "Every mile made the next one harder. Nearly all supplies still came by truck from Normandy, hundreds of miles behind. The harbors on the Channel were held by German garrisons with orders to fight on. Antwerp was one of the largest ports in Europe, and close to the German border.",
    { h: "4 September: the bridge at Willebroek" },
    "The 11th Armoured Division of Pip Roberts had orders to take the docks. The main road crossed two waterways at Boom, and the Germans were ready to blow the bridges there. Near Fort Breendonk a Belgian engineer named Robert Vekemans ran out and stopped the leading tanks. He knew of another way over, a small bridge at Willebroek without a guard.",
    "He led the tanks across. They came up behind the Germans at Boom before the charges could be fired. By the afternoon they were in Antwerp, in streets so full of cheering people that they could hardly move.",
    { gallery: [{ src: "antwerp-resistance-1944.jpg", alt: "Rows of men march across a small square between old houses while people watch.", caption: "Men of the Belgian resistance, known as the White Brigade, on parade in Antwerp in autumn 1944.", credit: "Photographer unknown, collection of the MAS museum, Antwerp", url: "https://commons.wikimedia.org/wiki/File:Anvers_brigade_blanche,_asset_oQKNXThHpidXVY9hqslOk8Kb.jpg" }] },
    { h: "The men who saved the docks" },
    "The Germans had planned to wreck the harbor. The resistance had planned for years to stop them. In the port they were led by Eugène Colson, a dock worker with the code name Harry. His men took the locks, the pumps and the cranes before the Germans could blow them up.",
    "They also held a bridge over the Albert Canal on the north side of the city. Roberts had been ordered to take the docks, and nobody had told him to cross the canal. By 6 September the bridges had been blown and the Germans were dug in on the far bank. Colson's men had to hold the docks with light weapons until the Canadians relieved the British later that month.",
    { events: ["antwerp-liberated"] },
    { h: "The mistake" },
    "Antwerp lies some 50 miles from the open sea. Ships reach it by the Scheldt, and the Germans held both banks of the river. Bertram Ramsay, the naval commander, had warned on 3 September that the port would be no use until they were cleared. Adolf Hitler had seen it too. He ordered Walcheren and Breskens, on either side of the mouth, to be held. Codebreakers at Bletchley Park could read this within two days.",
    "The road to cut off the German 15th Army was open for a few days. A push of some 18 miles past the city would have done it. Brian Horrocks, who commanded the corps, wrote after the war that his only excuse was that his eyes were fixed entirely on the Rhine.",
    "So Gustav-Adolf von Zangen got his army away. By 22 September more than 86,000 men, over 600 guns and 6,000 vehicles had been ferried across the mouth of the Scheldt from Breskens. Many of them would soon be fighting the Canadians.",
    { h: "Arnhem first" },
    "Bernard Montgomery had another plan. He wanted to jump over the great rivers of the Netherlands with three airborne divisions and be in Germany before winter. Dwight D. Eisenhower agreed on 10 September, and the river could wait. The operation, called Market Garden, began on 17 September. It failed at the last bridge, at Arnhem, where Walter Model's troops overwhelmed the British who had landed there.",
    { events: ["market-garden"] },
    "Meanwhile the Canadians had been told to take Boulogne and Calais. They could not turn to the Scheldt in strength until October. By then the Germans had had a month to dig in, lay mines and flood the fields.",
    "Ramsay and Eisenhower pressed Montgomery. On 9 October Eisenhower warned him that without Antwerp the whole front would come to a stop by the middle of November. On 16 October Montgomery at last gave the river first place over everything else. He later called it a bad mistake that he had thought the Canadians could open Antwerp while he went for the Ruhr.",
    { h: "Mud and dykes" },
    "The land by the Scheldt is lower than the sea. It is cut up by dykes and ditches, and the Germans had let in the water. Tanks sank in it. Men could move only along the tops of the dykes, where machine guns were waiting, or through the wet fields beside them. It rained almost all month.",
    "Harry Crerar, who commanded the First Canadian Army, had fallen ill. Guy Simonds took his place.",
    { h: "Woensdrecht and Black Friday" },
    "The 2nd Canadian Division, under Charles Foulkes, went north from Antwerp to close the neck of land that leads to the islands. Near Woensdrecht it met German paratroopers. On Friday 13 October the Black Watch of Canada attacked across open beet fields. The battalion had 145 men killed, wounded or captured that day, 56 of them dead. All four company commanders were lost.",
    "On 16 October the Royal Hamilton Light Infantry under Denis Whitaker took the village at night, and held it against one attack after another. It lost almost as many men as the Black Watch had.",
    { gallery: [{ src: "scheldt-scouts-1944.jpg", alt: "A soldier in a knitted cap lies behind bushes, a second man with a helmet behind him.", caption: "Two scouts of the Calgary Highlanders, H. A. Marshall and S. Kormendy, north of Kapellen near Antwerp in early October 1944.", credit: "Ken Bell, Canadian Army", url: "https://commons.wikimedia.org/wiki/File:Scout_of_the_Calgary_Highlanders_advancing_north_of_Kappellen,_October_1944.jpg" }] },
    { h: "The Breskens pocket" },
    "On the southern bank a full German division sat behind the Leopold Canal. The 3rd Canadian Division, under Daniel Spry, attacked on 6 October. The men crossed in small boats behind a sheet of fire from flamethrowers, and then clung to a strip of mud on the far side for a week.",
    "On 9 October a second force came in from the water behind the Germans in tracked amphibious vehicles. That broke the defense, but it took until 3 November to clear the pocket, one flooded field at a time. The division took 12,707 prisoners and had 2,077 casualties. Many small towns were in ruins.",
    { events: ["battle-of-the-scheldt"] },
    { h: "To the north: Bergen op Zoom and Breda" },
    "Three more divisions pushed north to guard the flank. The 4th Canadian Armoured Division freed Bergen op Zoom. The 1st Polish Armoured Division under Stanisław Maczek freed Breda on 29 October. He went round the town so that it would not be shelled, and Breda still honors him for it.",
    "Next to them the American 104th Division under Terry Allen went into battle for the first time. It served in a British corps of a Canadian army. In two weeks it had about 1,400 casualties.",
    { h: "Drowning Walcheren" },
    "Walcheren closes the mouth of the Scheldt like a cork. It is shaped like a saucer, with a rim of dunes and dykes and a middle below the level of the sea. Heavy guns in concrete stood on the rim. Simonds asked for the dykes to be bombed, so that the sea would come in and the Germans would be stuck on the edge.",
    "On 2 October planes dropped leaflets that told people to leave the island. They had nowhere to go. The next afternoon about 240 British bombers broke the old sea wall at Westkapelle. Some of the villagers had taken shelter in a windmill. It was hit, and 47 people died there. The dead of the village are counted at more than 150.",
    "Three more breaches followed. Twice a day the tide ran in and out over the farms. In the end four fifths of the island was under water, and people crowded into Middelburg, the dry town in the middle.",
    { events: ["walcheren-dykes"] },
    { h: "The causeway" },
    "By the end of October the 2nd Canadian Division had cleared South Beveland, the long peninsula next to the island. All that joined it to Walcheren was a causeway 40 yards wide and up to 1,500 yards long, bare and straight, with mud on both sides.",
    "Three Canadian battalions tried it one after another from 31 October to 2 November. They won a small foothold and lost 135 men. Then Scottish soldiers of the 52nd Lowland Division, under Edmund Hakewill-Smith, found a way through the mud to the south.",
    { h: "1 November: the landings" },
    "In the dark before dawn on 1 November, British commandos and the French commandos of Philippe Kieffer landed at Flushing, on a spot that they called Uncle Beach. The fight for the town went on for three days, house by house.",
    "A few hours later Royal Marines came in from the sea at Westkapelle, through the gap that the bombs had made. The weather had kept most of the planes on the ground. A line of 27 small support craft with guns and rockets went close in and drew the fire of the German batteries on purpose. Only seven came through without damage. They had more than 370 casualties, 172 of them dead. While the guns were firing at them the marines got ashore.",
    { gallery: [{ src: "walcheren-flushing-1944.jpg", alt: "Soldiers stand along a wall in a street of damaged houses.", caption: "British soldiers in Flushing on 1 November 1944.", credit: "Sergeant Stiggins, No. 5 Army Film and Photographic Unit, Imperial War Museums BU 1246", url: "https://commons.wikimedia.org/wiki/File:British_Landings_on_Walcheren_BU1246.jpg" }] },
    "They worked their way along the dunes from battery to battery. On 6 November a small British force drove through the floods to Middelburg in amphibious vehicles. Wilhelm Daser, the German commander, gave up the town without a fight. It was full of people who had fled from the water. By 8 November the island was free.",
    { events: ["walcheren-landings"] },
    { h: "The first convoy" },
    "Now the river had to be swept. Minesweepers worked on it for three weeks and cleared 267 mines. A few small coasters came up first. On 28 November 1944 the first convoy of ocean ships reached Antwerp, led by the Fort Cataraqui, a freighter built in Canada.",
    "Soon more than 20,000 tons a day were coming over the docks.",
    { gallery: [{ src: "antwerp-first-coaster-1944.jpg", alt: "A small freighter with a tall funnel comes through a harbor lock.", caption: "The first coaster enters Antwerp, late November 1944.", credit: "John Hampton, Royal Navy, Imperial War Museums A 26564", url: "https://commons.wikimedia.org/wiki/File:How_the_Royal_Navy_Cleared_the_Scheldt_To_Antwerp._20_To_30_November_1944,_Antwerp._the_Royal_Navy_Sweeping_the_Scheldt_Channel_Clear_of_Mines_To_Allow_Access_To_Antwerp._A26564.jpg" }] },
    { events: ["antwerp-port-opens"] },
    { h: "City of sudden death" },
    "Hitler could not take the port back, so he set out to destroy it from the air. The first V-2 rocket fell on Antwerp on 13 October. The first V-1 flying bombs came the same month. More V-2s were fired at Antwerp than at London.",
    "An American general, Clare Armstrong, had some 22,000 American, British and Polish gunners around the city. By the last weeks they were shooting down nearly all of the flying bombs that came near the docks. Nothing could stop a V-2. It came down faster than its own sound.",
    "On the afternoon of 16 December about 1,100 people were in the Rex cinema on the Keyserlei, watching a western with Gary Cooper. A V-2 hit it. It killed 567 people, 296 of them Allied servicemen. It took nearly a week to dig out the dead. No other rocket of the war killed so many.",
    "The attacks went on to the end of March 1945. More than 3,000 civilians were killed in the city and around it. The port never stopped working for long.",
    { events: ["antwerp-v-weapons"] },
    { h: "The Ardennes" },
    "On the morning of the day the cinema was hit, three German armies attacked in the Ardennes. Their goal was Antwerp. They never got within 60 miles of it.",
    { events: ["bulge"] },
    { h: "What it cost" },
    { table: [["", "Number", "Notes"], ["Killed, wounded and missing in the First Canadian Army", "12,873", "1 October to 8 November 1944"], ["Of these, Canadians", "6,367", "The rest were mostly British, Polish and American"], ["Germans captured", "41,043", "German dead were not counted"], ["Days from the capture of Antwerp to the first convoy", "85", "4 September to 28 November"]] },
    "Historians still argue about whose fault the delay was. Montgomery gave the orders, Eisenhower let him, and the commanders on the spot did not see what an open road on 5 September was worth. Most agree on the price. The Allies went into the winter without the supplies that might have carried them over the Rhine.",
    { h: "After the water" },
    "The people of Walcheren lived with the tide for a year. Children played on the doorstep as it came up the street. Out of 2,500 horses 500 were left, and the salt spoiled the fields for years. The last of the four main gaps was closed in the autumn of 1945 and the island was dry early in 1946.",
    { gallery: [{ src: "walcheren-children-1945.jpg", alt: "Three children play in the water that stands at the front door of a brick house.", caption: "Children at the door of a house in a flooded street on Walcheren, October 1945.", credit: "Carel Blazer, Anefo, National Archives of the Netherlands", url: "https://commons.wikimedia.org/wiki/File:Kinderen_spelen_bij_de_voordeur_van_een_woning_in_een_ondergelopen_straat,_Bestanddeelnr_900-7616.jpg" }] },
    { h: "What there is to see today" },
    { list: [
      "Westkapelle: the Polderhuis museum tells the story of the bombing and the flood. Monuments to the landing stand in the dunes nearby.",
      "The causeway: a memorial stands beside the road east of Arnemuiden.",
      "Nieuwdorp: the Liberation Museum Zeeland, with a park of bunkers, a Sherman tank and an army bridge.",
      "Bergen op Zoom: about 1,120 soldiers lie in the Canadian war cemetery. The dead of the southern bank are at Adegem in Belgium, more than 1,100 of them.",
      "Antwerp: a plaque in the pavement of the Keyserlei marks the place of the Rex cinema.",
      "Boom: a memorial to Robert Vekemans." ] },
    "Opening times change, so check before you go."
  ],
  uncertain: "Counts differ. Civilian deaths at Westkapelle on 3 October are given as 125 by Martin Gilbert, 152 for the village by one Dutch count and about 180 with the flooding. For the dead of the V-weapons at Antwerp, Gilbert gives 3,752 civilians and 731 servicemen, a Belgian archive 4,229 civilians. Some pages give 20,873 Allied casualties for the battle. The Canadian official history has 12,873, and we use that. The surrender of Middelburg is dated 5 or 6 November. Gilbert has the first convoy on 26 November, when the first coasters came in.",
  sources: ["ant-victory16","ant-uk-walcheren","ant-uk-antwerp","ant-siegfried9","ant-cdnenc","ant-colson","ant-wiki-colson","ant-boom","ant-blunder","ant-wiki-scheldt","ant-cwgc","ant-inundation","ant-breskens","ant-antwerpx","ant-v2rocket","ant-lowcountries","ant-rex","ant-rough",{ title: "The Second World War: A Complete History, revised edition (1991), chapters 41 to 43, pages 585, 598, 601, 610 to 614, 620 and 621", publisher: "Martin Gilbert" }]
},
{
  id: "market-garden-account", title: "Market Garden: the bridges to Arnhem", era: "ww2", topic: "Market Garden and Arnhem, 1944",
  intro: "On 17 September 1944 some 20,000 Allied soldiers came down from the sky over the Netherlands. They were to take a string of bridges, so that tanks could drive across the Rhine and into Germany. They took every great river but the last. At Arnhem about 740 men held one end of the bridge for more than three days, waiting for an army that did not come.",
  five: {
    who: "Three airborne divisions, the American 82nd and 101st and the British 1st, with a Polish parachute brigade. On the ground came the British XXX Corps under Brian Horrocks. The plan was Bernard Montgomery's. Walter Model commanded the Germans.",
    when: "The landings began on Sunday 17 September 1944. The bridge at Arnhem fell on 21 September. The survivors came back over the Rhine in the night of 25 to 26 September.",
    what: "The largest airborne operation up to that time. Troops dropped from the air were to hold the bridges on 64 miles of road, while tanks came up that single road to join them.",
    why: "Montgomery wanted to get round the end of Germany's western defenses, reach the Ruhr and end the war in 1944. The German army had been running for weeks and seemed broken.",
    after: "The Allies had a strip of land 65 miles deep that led nowhere. They lost nearly 12,000 airborne soldiers and airmen. Arnhem was emptied of its people, and the northern Netherlands went through a winter of hunger before freedom came in the spring of 1945." },
  photo: { src: "oosterbeek-paratroopers-1944.jpg", alt: "Four armed soldiers in helmets and camouflage smocks climb through the rubble of a wrecked house.", caption: "British paratroopers move through a shelled house in Oosterbeek, 23 September 1944.", credit: "Sergeant Dennis Smith, Army Film and Photographic Unit", url: "https://commons.wikimedia.org/wiki/File:British_paratroopers_in_Oosterbeek.jpg" },
  faces: { "Walter Model": "model", "Kurt Student": "student" },
  body: [
    "This account follows on from the story of Antwerp. In the same two weeks of September 1944 in which the great port lay useless, the Allies staked their best troops and much of their fuel on a faster way to end the war.",
    { events: ["antwerp-liberated", "market-garden"] },
    { map: "market-garden-1944" },
    { h: "A plan made in a week" },
    "Bernard Montgomery was a careful general, and this was the boldest plan of his life. Airborne troops would lay a carpet across the Netherlands. British tanks would drive over it, past the end of the German border defenses, and turn into the Ruhr, where Germany made its coal and steel. Dwight D. Eisenhower agreed on 10 September.",
    "The air part was called Market, the ground part Garden. Lewis Brereton, an American airman, commanded the new First Allied Airborne Army. Frederick Browning, the founder of Britain's airborne forces, was to lead the corps on the ground. They had seven days. Plans for earlier drops had been made and canceled all summer, and the men were tired of waiting.",
    { table: [["Who", "Where", "What they had to take"], ["101st Airborne Division, Maxwell Taylor", "Eindhoven to Veghel", "Canal and river bridges at Zon, St. Oedenrode and Veghel"], ["82nd Airborne Division, James Gavin", "Grave to Nijmegen", "The bridges over the Maas and the Waal, and the high ground at Groesbeek"], ["British 1st Airborne Division, Roy Urquhart", "Arnhem", "The bridge over the Lower Rhine"], ["XXX Corps, Brian Horrocks", "From the Belgian border", "To reach all of them by one road"]] },
    { h: "The warnings" },
    "There were not enough planes to carry everyone at once. Brereton's staff ruled out two flights on the first day, so the landings had to be spread over several days. The airmen also feared the guns near the Arnhem bridge. They would drop the British six to eight miles away from it.",
    "There was worse news. Two SS tank divisions, the 9th and the 10th, were resting near Arnhem after their defeat in Normandy. Eisenhower's chief of staff, Walter Bedell Smith, went to warn Montgomery, who laughed the idea away. Browning's young intelligence officer, Brian Urquhart, no relation of the general, pressed the danger so hard that he was taken off his post, officially for his health.",
    "Stanisław Sosabowski, who led the Polish brigade, also said openly that the Germans were being taken too lightly. He was right, and he was not forgiven for it.",
    { gallery: [
      { src: "market-garden-browning-gavin-1944.jpg", alt: "Two officers with maps stand on a path, one in a beret and one in an American helmet.", caption: "Frederick Browning, left, and James Gavin near Overasselt, soon after the landing.", credit: "Fotopersbureau Gelderland", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Brigade-Generaal_James_Gavin_(rechts)_in_gesprek_met_Luitenant-Generaal_Browning_(in_het_midden)_na_GN15733.jpeg" },
      { src: "market-garden-assault-boat-1944.jpg", alt: "A group of soldiers carry a folding boat along a road.", caption: "British soldiers carry a folding assault boat to a canal in Belgium, 19 September 1944.", credit: "British Army photographer", url: "https://commons.wikimedia.org/wiki/File:Infantry_carrying_assault_boats.jpg" }
    ] },
    { h: "Sunday, 17 September" },
    "The sky was clear. More than 1,500 transport planes and nearly 500 gliders took off from 24 airfields in England, with fighters all around them. Thousands of Dutch people, many of them walking home from church, stood and looked up. The commanders had feared to lose up to 30 of every 100 aircraft. They lost fewer than three.",
    "That afternoon Horrocks sent his tanks over the Belgian border behind a storm of shells. They got as far as Valkenswaard and stopped for the night, six miles short of Eindhoven.",
    { h: "Hell's Highway" },
    "Maxwell Taylor's 101st Division took its bridges except one. At Zon the Germans blew up the bridge over the canal as the Americans ran toward it. British engineers had to build another, and the tanks crossed it at 6:45 in the morning of 19 September. They were a day and a half late.",
    "Eindhoven was the first big Dutch city to be free. Crowds filled its streets. The next evening German bombers hit the city, where army trucks with fuel and shells were packed in the streets. 227 people died.",
    "In the woods near Best a scout named Joe Mann had been hit four times, and both his arms were bandaged. On 19 September a German grenade fell among his comrades. He lay down on it. He received the Medal of Honor after his death.",
    "For the rest of the battle the Germans cut the road again and again. The Americans called it Hell's Highway.",
    { events: ["hells-highway"] },
    { h: "The bridge at Nijmegen" },
    "James Gavin's 82nd Division took the long bridge at Grave within hours. But the biggest one, over the Waal at Nijmegen, was still in German hands. Browning and Gavin had put the hills at Groesbeek first, because they feared an attack out of the forest on the German border. When a battalion went for the bridge that night, German troops had just got there.",
    "On 19 September the British tanks arrived. Attacks through the town failed. Gavin decided to take both ends of the bridge at once, and for that his men had to cross the river in daylight.",
    "At three in the afternoon of 20 September Julian Cook led his battalion into 26 folding canvas boats. They had seen the boats for the first time some twenty minutes before. The river was 400 yards wide and very fast, and the Germans on the far side fired with everything they had. About half the boats got across. The men ran over the open field and up the dyke and took the far end of the bridges.",
    "In the town Benjamin Vandervoort's paratroopers and British guardsmen stormed the park by the southern end. Around seven in the evening British tanks drove across. The Germans tried to blow up the bridge, and the charges did not go off. Many people in Nijmegen believe that a young man of the resistance, Jan van Hoof, had cut the wires. The Germans had shot him the day before.",
    { gallery: [
      { src: "nijmegen-ruins-1944.jpg", alt: "View over roofless, burned-out houses to a large arched bridge.", caption: "Nijmegen after the battle, with the bridge over the Waal behind the ruins.", credit: "US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:Nijmegen_with_bridge_in_background,_1944_army.mil-2007-09-12-112418.jpg" },
      { src: "arnhem-escaped-nijmegen-1944.jpg", alt: "Four soldiers in berets climb from a small boat on to a river bank, with a long arched bridge behind.", caption: "Four British paratroopers land from a rowing boat at Nijmegen after escaping from Arnhem.", credit: "Jack Esten, Daily Herald", url: "https://commons.wikimedia.org/wiki/File:Operation_'market_Garden'_(the_Battle_For_Arnhem)-_17_-_25_September_1944_HU5416.jpg" }
    ] },
    { events: ["nijmegen-bridge"] },
    { h: "John Frost at the bridge" },
    "At Arnhem the British had landed well, but far from the bridge. Three battalions set out on foot. Two of them ran into quickly gathered German troops and stopped. Only John Frost's 2nd Battalion got through, along the river. At about eight in the evening his men were under the great bridge. They took the houses at the northern end.",
    "The radios hardly worked. Roy Urquhart went forward to find out what was happening, was cut off, and had to hide in a house in Arnhem for almost two days. Nobody knew who was in command.",
    "On Monday morning an SS unit under Viktor Gräbner tried to rush the bridge from the south with 22 armored vehicles. Frost's men destroyed 12 of them. Gräbner was killed.",
    "Then German tanks began to shoot the houses down one by one. Jack Grayburn led his men in the open, wounded and wounded again, until he was killed. Frost himself was hit on the 20th. That evening a truce was made so that the Germans could take the wounded out of the burning cellars. In the early morning of 21 September it was over. The tanks at Nijmegen were about ten miles away. They had not driven on in the night after the bridge was taken, and soldiers and historians have argued about that ever since.",
    { events: ["arnhem-bridge"] },
    { h: "Oosterbeek" },
    "The rest of the division could not reach Frost, though it tried for two days. What was left, about 3,600 men, drew back to the village of Oosterbeek and dug in around a hotel called Hartenstein. The soldiers called it the cauldron.",
    { gallery: [
      { src: "urquhart-hartenstein-1944.jpg", alt: "An officer in a beret stands by a pennant on a lawn in front of a villa.", caption: "Roy Urquhart outside his headquarters at Hartenstein, 22 September 1944.", credit: "Sergeant Dennis Smith, Army Film and Photographic Unit", url: "https://commons.wikimedia.org/wiki/File:Urquhart_outside_his_headquarters.jpg" },
      { src: "arnhem-prisoners-1944.jpg", alt: "A long column of soldiers without weapons walks along a cobbled street.", caption: "British paratroopers are marched away as prisoners.", credit: "German army photographer", url: "https://commons.wikimedia.org/wiki/File:British_paratroops_being_marched_away_by_their_German_captors.jpg" }
    ] },
    "Supplies were dropped every day, but the Germans held the fields where they fell. The crews flew in low through the fire all the same. On 19 September the pilot David Lord, with a wing in flames, went round a second time to drop his last containers. His Dakota crashed with seven of the eight men on board.",
    "Kate ter Horst, a mother of young children, opened her house by the old church to the wounded. More than 250 men lay in the rooms, the hall and the kitchen. She went from one to the next, and read to them from the Bible. 57 men were buried in her garden.",
    "On 24 September the British chief doctor asked the SS general Wilhelm Bittrich for a truce. For some hours the guns stopped, and the wounded were taken to German hands and to hospital.",
    { h: "The Poles at Driel" },
    "Fog in England had held back Sosabowski's brigade for two days. On 21 September about 1,000 of his men jumped at Driel, on the other bank of the Rhine, under fire. The ferry they were to use was gone. They had no boats, and only some 200 got across in the nights that followed.",
    "A British battalion, the 4th Dorsets, crossed on the night of the 24th. Most of the men were taken prisoner.",
    { h: "Back across the river" },
    "On the night of 25 September the survivors wrapped their boots in rags and went down to the river in single file, in heavy rain. Canadian and British engineers took them over in small boats until daylight. 2,398 men came back. Some 300 were still waiting on the bank when the sun rose.",
    "John Hackett, one of the brigade commanders, was too badly wounded to go. A British surgeon in German hands saved his life. The resistance walked him out of the hospital, and the de Nooij family in Ede hid him until he could walk and cycle again. In February 1945 he crossed the last river by boat.",
    { events: ["oosterbeek"] },
    { h: "What it cost" },
    { table: [["Force", "Killed, wounded and missing, to 25 September"], ["British 1st Airborne Division and attached troops", "7,212"], ["101st Airborne Division", "2,110"], ["82nd Airborne Division", "1,432"], ["Transport crews", "596"], ["Polish parachute brigade", "378"], ["American glider pilots", "122"], ["All airborne forces and crews", "11,850"], ["XXX Corps, on the ground", "about 1,480, and some 70 tanks"]] },
    "The Germans counted about 3,300 casualties around Arnhem. Later research found more dead than that count allows. At least 453 Dutch civilians were killed in and around Arnhem, and hundreds more in Nijmegen.",
    { h: "Why it failed" },
    "No one cause explains it, and the argument has gone on ever since. The landing places were too far from the bridge. The troops came over several days. The warning about the tanks was not passed on. The radios failed, and the weather stopped the planes. A whole army depended on one road. And the Germans, who had seemed beaten, fought back faster than anyone thought possible. Kurt Student even had the Allied plan on his desk on the first afternoon, taken from a crashed glider.",
    "Montgomery never called it a mistake. With good weather, he said, it would have been a full success. He and Browning found fault with the Poles instead. Browning's letter helped to bring down Sosabowski, who lost his brigade in December 1944. It took the Netherlands until 2006 to honor him.",
    { h: "The price the Dutch paid" },
    "On the day of the landings the Dutch government in London had called on railway workers to strike, and about 30,000 did. The Germans answered by stopping food from reaching the cities in the west. They ordered the people of Arnhem out, some 100,000 with the villages around it, and then emptied their houses.",
    "The south of the country was free. The north had to wait through the coldest months of the war. About 20,000 people died of hunger. Canadian and British troops took Arnhem on 14 April 1945, and found a city almost without people.",
    { gallery: [
      { src: "arnhem-bridge-destroyed-1944.jpg", alt: "The broken arch of a large bridge lies in a river with ruins behind it.", caption: "The bridge at Arnhem after its destruction. American bombers brought it down on 7 October 1944.", credit: "J. Th. A. van der Wal, Spaarnestad Photo", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Brug_kapot_geschoten_tijdens_Slag_om_Arnhem_september_1944.jpg" }
    ] },
    { events: ["dutch-hunger-winter"] },
    { h: "Arnhem today" },
    "The bridge was rebuilt in its old form in 1948. Since 1977 it has been called the John Frost Bridge. The hotel at Hartenstein is now the Airborne Museum, which Roy Urquhart opened himself in 1978.",
    "More than 1,700 soldiers lie in the war cemetery at Oosterbeek. Each September Dutch schoolchildren lay flowers on every grave. At Driel a monument and a square remember the Poles.",
    "In Nijmegen a new bridge, De Oversteek, was opened near the place where Julian Cook's men crossed. It has 48 pairs of street lights, one for each American who died there. Every evening they come on slowly, pair by pair, and a veteran walks across in step with them.",
    { gallery: [
      { src: "john-frost-bridge-today.jpg", alt: "A white arched bridge seen behind a small park with an old field gun.", caption: "The John Frost Bridge and the airborne memorial in Arnhem, seen in the 2010s.", credit: "EenPlant", url: "https://commons.wikimedia.org/wiki/File:Airborne_Memorial_en_John_Frostbrug_in_Arnhem.jpg" },
      { src: "hartenstein-museum-today.jpg", alt: "A white villa among trees with a row of flags in front.", caption: "The former Hotel Hartenstein, now the Airborne Museum, in 2010.", credit: "Airborne Museum Hartenstein", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Airborne_Museum_Hartenstein.jpg" },
      { src: "oosterbeek-cemetery-1980.jpg", alt: "A girl in a red dress holds a bunch of white flowers between gravestones.", caption: "A Dutch child with flowers for the graves at Oosterbeek, 21 September 1980.", credit: "Master Sergeant Don Sutherland, US Air Force", url: "https://commons.wikimedia.org/wiki/File:Girl_with_flowers_at_war_graves.jpg" },
      { src: "driel-polish-monument.jpg", alt: "A sculpture of a figure inside a broken frame of stone.", caption: "The monument to the Polish paratroopers in Driel.", credit: "Fawcett5", url: "https://commons.wikimedia.org/wiki/File:Monument_at_Plac_Polski,_Driel.jpg" }
    ] },
    { events: ["battle-of-the-scheldt", "bulge"] }
  ],
  sources: ["mkg-mac6", "mkg-mac7", "mkg-mac8", "mkg-iwm", "mkg-raf", "mkg-vc", "mkg-wiki-arnhem", "mkg-wiki-nijmegen", "mkg-museum", "mkg-cwgc", "mkg-evac", "mkg-eindhoven", "mkg-rail", "mkg-famine", "mkg-oversteek", "mkg-lights", "mkg-berlin", "mkg-hartenstein", "mkg-bridge", "mkg-horst", "mkg-hackett", "mkg-sosabowski", { title: "The Second World War: A Complete History, revised edition (1991), chapter 42, pages 593 to 597", publisher: "Martin Gilbert" }],
  uncertain: "The numbers differ from source to source. This page uses the American official history for the losses and for the 2,398 men who came back. Some accounts count fewer, because they leave out some units. The number of Americans who died in the crossing of the Waal is given as 48 on the memorial, which includes the fighting that followed. The official history counts 28 dead in Cook's battalion. Whether Jan van Hoof saved the bridge has never been proved. Brian Urquhart remembered photos of tanks near Arnhem. A Royal Air Force study has found a photo that shows some, but they probably belonged to a training unit and not to the two SS divisions."
},
{
  "id": "airborne-divisions-account",
  "title": "The 82nd and 101st Airborne: Sicily to 1945",
  "era": "ww2",
  "topic": "The 82nd and 101st Airborne",
  "intro": "They jumped at night into country held by the enemy, often miles from where they should have been, and fought with whoever they met in the dark. This account follows the two American airborne divisions from the first drop on Sicily to the end in Germany: what they were sent to do, what went wrong, what it cost, and what some of them did.",
  "five": {"who":"The 82nd Airborne Division under Matthew Ridgway and then James Gavin, and the 101st Airborne Division under Maxwell Taylor. Anthony McAuliffe led the 101st at Bastogne.","when":"The 82nd first jumped in the night of 9 July 1943, the 101st in the night before D-Day, 6 June 1944. Both fought until May 1945.","what":"Parachute and glider landings in Sicily, Italy, Normandy and the Netherlands, and hard fighting on foot in the Ardennes and Germany.","why":"Troops from the air could take bridges, roads and crossings behind the enemy's front before he could use them, and hold them until the army came up.","after":"The 82nd counted 3,228 dead by the end. The Army listed 2,155 for the 101st, by a different way of counting. Five men of the two divisions received the Medal of Honor. Both divisions still exist."},
  "photo": {"src":"airborne-dday-plane-1944.jpg","alt":"Paratroopers with blackened faces sit close together in a transport plane. The man in front holds a sheet of paper and a bazooka.","caption":"Paratroopers of the 101st Airborne Division in their plane before the jump into Normandy. The man in front holds Eisenhower's message to the troops.","credit":"US Department of Defense","url":"https://commons.wikimedia.org/wiki/File:Paratroopers_just_before_They_Took_off_for_the_Initial_Assault_of_D-Day.jpg"},
  "faces": {"Thomas Shanley":"","Cole":"robert-cole","Gavin":"gavin","Ridgway":"ridgway","Taylor":"maxwell-taylor","Lee":"william-c-lee","Funk":"leonard-funk","Gorham":"gorham","Tucker":"reuben-tucker","DeGlopper":"deglopper"},
  "body": [
    {"h":"Two new divisions"},
    "In 1940 the American army had one platoon of paratroopers. William C. Lee, who had seen the German airborne troops, pressed for more and built the training schools. In August 1942 the 82nd Infantry Division was split to make two airborne divisions. Ridgway took the 82nd. Lee took the 101st and told its men that it had no history, but a rendezvous with destiny.",
    "The men were volunteers, except in the glider regiments. Glider troops were assigned to the work and at first got no extra pay for it. In February 1944 Lee had a heart attack. Taylor, who had been Ridgway's artillery commander, took over the 101st.",
    {"table":[["Campaign","82nd Airborne","101st Airborne"],["Sicily, July 1943","Two night drops to shield the landing at Gela","Not engaged"],["Italy, 1943 to 1944","Dropped into the beachhead at Salerno. The 504th Regiment later fought at Anzio","Not engaged"],["Normandy, June 1944","Sainte-Mère-Église and the crossings of the Merderet","The four roads off Utah Beach, then Carentan"],["Netherlands, September 1944","Grave, Groesbeek and Nijmegen","Eindhoven to Veghel, and keeping the road open"],["Ardennes, December 1944","The northern side, along the Amblève and the Salm","Bastogne"],["Germany, 1945","Over the Elbe, and the surrender of the German 21st Army","Alsace, the Rhineland and the Bavarian Alps"]]},
    {"h":"Sicily: the guns of their own side"},
    "On the evening of 9 July 1943 Gavin's 505th Regiment took off from Tunisia. The wind was strong and the crews were new to night flying. Some men came down about 50 miles from their drop zone. Four days later Ridgway had only 3,024 of his 5,307 men.",
    "Small groups did what they could. Arthur Gorham, with about a hundred men, took on the task of a whole regiment and blocked the road to the beach until he was killed. Gavin held Biazza Ridge with a few hundred against German tanks.",
    "On 11 July Reuben Tucker's 504th Regiment was flown in over the Allied fleet. The guns below opened fire. Of 144 planes, 23 were lost and 37 badly damaged. 81 men of the regiment died. No one ever settled who was to blame.",
    {"events":["sicily-airborne"]},
    "In September 1943 the division was to land near Rome. Taylor slipped into the city in secret, saw that it could not work, and had the drop called off at the last hour. Instead the men jumped into the hard-pressed beachhead at Salerno, this time safely, guided by fires on the ground.",
    {"h":"Normandy: into the cloud"},
    "The task before D-Day was the largest yet. The 101st would open the roads that led from Utah Beach over flooded fields. The 82nd would take Sainte-Mère-Église and hold the river behind it, so that no German attack could reach the sea.",
    "The air force's own study, written by John Warren in 1956, shows how the plan broke up. At least nine of the 20 main formations flew into a bank of cloud over the coast and lost each other. Only two planes in five carried a navigator. Gunfire did the rest, as pilots swerved and dropped too fast.",
    {"table":[["Where the 13,348 paratroopers came down","Share"],["On the drop zone","Over 10%"],["Within 1 mile of it","25 to 30%"],["1 to 2 miles away","15 to 20%"],["2 to 5 miles away","About 25%"],["5 to 10 miles away","About 10%"],["10 to 25 miles away","4%"],["Not accounted for","6%"]]},
    {"gallery":[{"src":"airborne-drop-82nd-1944.jpg","alt":"A map of the country around Sainte-Mère-Église, sprinkled with colored dots. Ovals mark the planned drop zones.","caption":"Where the planeloads of the 82nd came down on 6 June 1944. The ovals are the planned drop zones. Each dot is one planeload.","credit":"US Army, Historical Division, 1947","url":"https://commons.wikimedia.org/wiki/File:82nd_Airborne_drop_pattern,_D-Day,_6_June_1944.JPG"},{"src":"airborne-drop-101st-1944.jpg","alt":"A map of the country behind Utah Beach with dots in several colors and ovals for the planned drop zones.","caption":"The same for the 101st. The beach is on the right.","credit":"US Army, Historical Division, 1947","url":"https://commons.wikimedia.org/wiki/File:101st_Airborne_drop_pattern,_D-Day,_6_June_1944.JPG"}]},
    {"map":"airborne-normandy-1944"},
    "At half past six in the morning, when the landing on the beach began, the 101st had about 1,100 men near their goals and the 82nd about 1,500. Much of the equipment lay in the marshes. Of the twelve howitzers that came down with the parachute artillery of the 101st, one was in action that day.",
    "The best known story is that heavily loaded men drowned in great numbers. Some did. The 82nd looked into it in July 1944 and counted 36 men known drowned out of 6,396 who jumped.",
    "Gliders brought guns, doctors and more men. Don Pratt, second in command of the 101st, sat in the jeep inside the first one. It slid on the wet grass into a row of trees, and he was killed. He was the highest Allied officer to die on D-Day.",
    {"gallery":[{"src":"airborne-glider-hiesville-1944.jpg","alt":"A large glider has crashed through a hedge and hangs over the edge of a country road.","caption":"An Allied glider after a crash landing near Hiesville, 6 June 1944.","credit":"US Army","url":"https://commons.wikimedia.org/wiki/File:Allied_glider_that_crash-landed.jpg"}]},
    {"h":"Small groups in the dark"},
    "What saved the night was that lost men did not sit still. They found each other by clicking toy crickets and whispering passwords, and went for the nearest target.",
    {"list":["Cole gathered about 75 strays and took two of the roads off the beach.","Richard Winters, a lieutenant who had become company commander that night, went with about a dozen men against four guns that were firing on the beach, and destroyed them.","At Sainte-Mère-Église the 505th Regiment had the town soon after four in the morning.","Men of the 508th ambushed and killed the commander of the German 91st Division in his car.","Thomas Shanley's men, cut off on Hill 30 west of the Merderet, held out for four days."]},
    "John Warren did not think that the scattering was a hidden blessing, as some have said. It did confuse the Germans. But the few groups that had come down together did the decisive work.",
    {"events":["airborne-normandy"]},
    {"h":"La Fière and Carentan"},
    "The hardest fights came after D-Day. At La Fière the 82nd had to win a flooded river crossing twice. Charles DeGlopper of the glider infantry stood alone in the road so that his friends could get away, and was killed. Later that morning another battalion ran across 500 yards of open causeway into machine guns.",
    "At Carentan Cole led his battalion in a bayonet charge. The town fell on 12 June, and the two American beaches were joined.",
    {"events":["la-fiere","carentan"]},
    {"gallery":[{"src":"airborne-carentan-prayer-1944.jpg","alt":"Soldiers kneel in a town square around a war memorial draped with parachutes, while townspeople look on.","caption":"A chaplain prays for the dead of the 101st in the square at Carentan, 19 June 1944. The memorial to the town's own dead of the First World War is draped with parachutes.","credit":"Collier, US Army Signal Corps","url":"https://commons.wikimedia.org/wiki/File:SC_190626_-_Chaplain_of_an_Airborne_unit_holds_a_prayer_service_for_the_dead_of_the_unit_in_the_square_of_Carentan.jpg"}]},
    {"h":"Prisoners who were killed"},
    "Men who fell into German hands were not always safe. At Hémévez seven men of the 507th Regiment were shot after their capture on D-Day.",
    "At Graignes, far to the south of the landing, about 180 lost men of the 82nd gathered in a village. The people fed them, hid them and brought in their ammunition from the marsh. On 11 June some 2,000 SS soldiers attacked. When they had the village, they killed the American surgeon, two medics and 14 wounded men. They also murdered villagers, two priests among them, and burned the houses. Most of the paratroopers escaped through the marshes.",
    {"h":"Holland: a good drop, and a long stay"},
    "On 17 September 1944 both divisions jumped again, this time by day and in clear weather. Most men came down where they should. It cost 16 transports on the flight of the 101st alone. Several pilots held burning planes level until the last man was out.",
    {"gallery":[{"src":"airborne-grave-drop-1944.jpg","alt":"Many parachutes come down from a line of planes over a flat field where gliders and cattle stand.","caption":"Paratroopers come down near Grave in the Netherlands, among gliders and cattle, September 1944.","credit":"US Army Signal Corps","url":"https://commons.wikimedia.org/wiki/File:82nd_Grave.jpg"}]},
    "The 101st took its bridges except the one at Zon and fought for nine days to keep the road open. Cole was killed at Best. The next day Joe Mann of the same regiment lay down on a grenade to save the men around him. The 82nd took the bridge at Grave and, after a crossing of the Waal in canvas boats, the one at Nijmegen. On 21 September John Towle went out alone with a rocket launcher against two tanks at Oosterhout. He drove them off and was killed.",
    "Then the divisions were not pulled out. They held the line as ordinary infantry until November. Howard Johnson, who had led the 501st Regiment since it was formed, was killed by a shell there on 8 October.",
    {"table":[["Netherlands","To 25 September","After that, until relieved in November"],["82nd Airborne","1,432","1,912"],["101st Airborne","2,110","1,682"]]},
    {"events":["market-garden","hells-highway","nijmegen-bridge"]},
    {"h":"The Ardennes: Bastogne and the Salm"},
    "Both divisions were resting in France when the Germans broke through in Belgium on 16 December 1944. They were almost the only reserve that Eisenhower had. They went to the front in open trucks.",
    "The 101st went to Bastogne. Under McAuliffe, and with tanks, tank destroyers and heavy guns of other units, it held the town for a week against a ring of German divisions. The 82nd went to the north. It drove Peiper's SS men out of Cheneux at a terrible price and held the line of the Salm.",
    {"gallery":[{"src":"airborne-bastogne-resupply-1944.jpg","alt":"Soldiers and trucks at the edge of a snowy field watch transport planes overhead.","caption":"Men of the 101st watch transport planes drop supplies at Bastogne, 26 December 1944.","credit":"US Army Signal Corps","url":"https://commons.wikimedia.org/wiki/File:Bastogne_resupply1944_sm.jpg"},{"src":"airborne-herresbach-1945.jpg","alt":"Soldiers walk in heavy snow behind a tank in a forest. A horse follows them.","caption":"Troops of the 82nd follow a tank through a snowstorm toward Herresbach, 28 January 1945.","credit":"US Army","url":"https://commons.wikimedia.org/wiki/File:Troops_advance_in_a_snowstorm.jpg"}]},
    {"events":["bastogne-siege","cheneux"]},
    {"h":"Germany, and the camps"},
    "In the spring the 101st went by way of Alsace and the Rhineland to the Bavarian Alps, and ended the war at Berchtesgaden. The 82nd crossed the Elbe on 30 April 1945. On 2 May a whole German army surrendered to it.",
    "Both divisions also found what the SS had left behind. The 101st came to one of the Kaufering camps, the 82nd to Wöbbelin.",
    {"events":["wobbelin"]},
    {"h":"The heroism"},
    "Five men of the two divisions received the Medal of Honor in this war. Four did not live to receive it.",
    {"table":[["Man","Unit","Place and date","What he did"],["Charles DeGlopper","325th Glider Infantry, 82nd","La Fière, 9 June 1944","Stood firing in the open road to cover his platoon, until he was killed"],["Robert Cole","502nd Regiment, 101st","Near Carentan, 11 June 1944","Led a bayonet charge over open ground. Killed in September, before the award"],["Joe Mann","502nd Regiment, 101st","Best, September 1944","Wounded four times, then lay down on a grenade"],["John Towle","504th Regiment, 82nd","Oosterhout, 21 September 1944","Went alone with a rocket launcher against tanks, and was killed"],["Leonard Funk","508th Regiment, 82nd","Holzheim, 29 January 1945","Fought a band of freed prisoners that had him at gunpoint"]]},
    "Many others got lesser medals or none. A paratrooper who jumped at night had no front line behind him, no way back and little to eat or shoot with but what he carried.",
    {"h":"What it cost"},
    {"table":[["82nd Airborne, by its own count","Dead","Wounded"],["Sicily","206","474"],["Italy","327","1,140"],["Normandy","1,282","2,373"],["Netherlands","658","1,796"],["Ardennes and Rhineland","670","2,073"],["Central Europe","75","168"],["All","3,228","8,024"]]},
    {"table":[["101st Airborne","Dead","Wounded or injured","Missing or captured"],["Normandy","868","2,303","665"],["Netherlands","752","2,151","398"],["Bastogne, to mid-January 1945","482","2,449","527"]]},
    "These two tables must not be set against each other. The 82nd counted regiments that were only lent to it, and the 101st's table stops in January 1945. In Normandy the 82nd lost 5,436 of the 11,770 men it sent, counting the dead, wounded, missing, injured and sick. That is 46 of every 100.",
    {"h":"What could have gone better"},
    "Most of these judgments come from the army and the air force themselves.",
    {"list":["Sicily: every gun crew on ship and shore had to know that friendly planes were coming, and some said that they did not.","Normandy: nobody sent a plane ahead to look at the weather. John Warren called it \"a serious planning error\". The crews kept radio silence and could not warn those behind them about the cloud.","Normandy: at least 150 lost pilots never switched on the radar that could have led them to the drop zones. Their orders did not tell them to.","Holland: an officer of the 101st wrote in 1949 that guns should have come with the first lift, and that a drop on both sides of the canal might have saved the bridge at Zon.","Nijmegen: the bridge was not attacked in strength at once. Gavin and Frederick Browning put the heights at Groesbeek first. Gavin said that he had told Roy Lindquist to send a battalion to the bridge without delay. Lindquist understood that his other tasks came first.","Bastogne: the medical station was set up outside the town without protection and was lost on the night of 19 December.","After Holland: two divisions trained at great cost to jump were used up in the trenches for weeks."]},
    "Were the pilots to blame for Normandy? The writers S. L. A. Marshall and Stephen Ambrose said so. Warren found that all but two pressed on to drop their men, and that many circled again under fire. A fifth of the crews had had only the barest training. It was a failure of planning, not of courage."
  ],
  "sources": [
    "air-sicily9",
    "air-med",
    "air-82-italy",
    "air-warren",
    "air-82-normandy",
    "air-101-normandy",
    "air-utah2",
    "air-utah5",
    "air-utah7",
    "air-utahB",
    "air-pentagon",
    "air-hemevez",
    "air-graignes",
    "air-brecourt",
    "mkg-mac7",
    "mkg-mac8",
    "air-101-holland",
    "air-ard15",
    "air-ard19",
    "air-ard23",
    "air-mitchell",
    "air-moh82",
    "air-101-losses",
    "air-army1953",
    "air-germany",
    "air-wobbelin",
    "air-ushmm82",
    "air-ushmm101",
    {"title":"William C. Lee","publisher":"Wikipedia","url":"https://en.wikipedia.org/wiki/William_C._Lee"},
    {"title":"American airborne landings in Normandy","publisher":"Wikipedia","url":"https://en.wikipedia.org/wiki/American_airborne_landings_in_Normandy"}
  ],
  "uncertain": "The loss figures conflict. The 82nd counted 3,228 dead. The Army's report of 1953 gives 1,992 for the 82nd and 2,155 for the 101st, and seems to leave out attached regiments and, for the 82nd, perhaps the Mediterranean. The campaign figures for the 101st come from one website's copy of the division's history. The story of Graignes, including the number of villagers killed, rests here on Wikipedia, and so does the criticism by Marshall and Ambrose. The crossing of the Elbe is dated by one unit history website. Joe Mann's citation gives 18 September, and other accounts the 19th."
},
{"id": "patton-tank-battles-account", "title": "Patton's tank battles in Lorraine: Dompaire and Arracourt, September 1944", "era": "ww2", "topic": "Patton's tank battles", "intro": "In September 1944 George Patton's tanks ran out of fuel within reach of Germany. Hitler sent hundreds of new tanks to destroy them. In the fog around a village called Arracourt, American crews in weaker tanks beat them.", "five": {"who": "The US 4th Armored Division of Patton's Third Army, with Bruce C. Clarke and Creighton Abrams, and the French 2nd Armored Division. Against them stood the Fifth Panzer Army of Hasso von Manteuffel.", "when": "12 to 14 September 1944 at Dompaire, and 18 to 29 September 1944 around Arracourt.", "what": "New German tank brigades attacked one after another and were broken up, one by the French and two by the Americans. Up to the Battle of the Bulge it was the largest tank battle the US Army had fought.", "why": "Hitler wanted to cut off Patton's spearhead and hold the line of the Moselle. The Americans had paused for lack of fuel, which gave him time to gather tanks.", "after": "The Germans lost most of their tanks. Patton was still ordered to stop, and Lorraine cost his army about 50,000 casualties by December."}, "photo": {"src": "patton-wood-bradley-1944.jpg", "alt": "Officers in helmets and long raincoats stand close around a large map that a bareheaded man holds open", "caption": "Omar Bradley and an officer named on the file page as John S. Wood hold the map, near Metz, 13 November 1944. George Patton is half hidden behind them.", "credit": "US Army", "url": "https://commons.wikimedia.org/wiki/File:LtGen_Omar_Bradley,_LtGen_George_Patton,_and_MGen_Manton_Eddy.jpg"}, "faces": {"Clarke": "bruce-clarke", "Wood": "john-s-wood", "Fields": "james-fields", "Carpenter": "charles-carpenter"}, "body": ["This account began with the transcript of a television documentary in which men from both sides tell what they saw. Their memories are used here, and named as memories. The dates and figures were checked against the US Army's official history of the campaign and other studies. Where they disagree, the box at the end says so.", {"map": "lorraine-1944"}, {"h": "Out of gas"}, "The Third Army had crossed France in August at a speed nobody had planned for. Veterans of the 4th Armored Division remembered their orders as go east and keep going, and when they met resistance they drove around it.", "Then the fuel ran out. On 30 August the army received about 32,000 gallons of gasoline and needed some 400,000. By 1 September it came in driblets. Tank crews who had been moving every day sat still and did not know why.", "The advance started again on 5 September, but the days had counted. The Germans used them to put a front together along the Moselle.", {"h": "Hitler's new brigades"}, "Hitler had chosen to build new tank brigades instead of refilling his worn-out divisions. On paper they were strong. The newer ones had one battalion of Panthers and one of Panzer IVs, 96 to 98 tanks in all.", "They lacked almost everything else. They had few or no scouts, little artillery and few men to recover broken tanks. Many crews had trained for only about two weeks. One veteran said in the film that they did not even know each other.", "The plan was to strike north into the side of Patton's army. Manteuffel, called from the Eastern Front to command the Fifth Panzer Army, doubted that he had the forces or the time.", {"h": "Dompaire, 13 September"}, "The first brigade was lost before the main attack began. On 12 September the 112th Panzer Brigade moved west from Épinal in two columns. Its Panthers stopped for the night in the low ground around Dompaire. Villagers told the French.", "Paul de Langlade's battle group of the French 2nd Armored Division was close by. At dawn its tank destroyers and Shermans took the rises around the village. An American air officer with the French reached the fighter-bombers by radio, and they came back four times that day with bombs and rockets.", "A young German soldier watched from his foxhole above the valley. Decades later he still spoke of the crews who climbed out burning. By night the brigade had lost about 60 of its 96 tanks. Only four of its Panthers got away from Dompaire.", {"gallery": [{"src": "events/dompaire.jpg", "alt": "A Panther tank in a museum hall, with the number 332 on its turret and a map of France with a cross painted on its front", "caption": "A Panther of the 112th Panzer Brigade, captured by the French at Dompaire. It is now in the tank museum at Saumur.", "credit": "Alan Wilson, 2022", "url": "https://commons.wikimedia.org/wiki/File:Panther_Ausf.G_%E2%80%98332_red%E2%80%99_at_Mus%C3%A9e_des_Blind%C3%A9s,_Saumur,_France_(53291092077).jpg", "license": "CC BY-SA 2.0"}]}, {"events": ["dompaire"]}, {"h": "The 4th Armored reaches Arracourt"}, "On that same 13 September, Clarke's Combat Command A drove over the Moselle at Dieulouard, north of Nancy. The bridgehead was under attack and a general asked if there was room for tanks in it. Abrams answered that the far bank was the shortest way home.", "They went about twenty miles behind the German lines in a day. On 14 September they reached the high ground around Arracourt and cut the roads out of Nancy. There they waited, far out in front, with a thin line of outposts.", {"h": "Fog, 19 September"}, "The 111th Panzer Brigade struck first, on 18 September, at Lunéville to the south. Cavalrymen held it up until tanks and tank destroyers arrived. The next morning the 113th Panzer Brigade came straight at Arracourt with 42 Panthers in the lead.", "The fog was so thick that aircraft could not fly. It looked like a gift to the Germans. In fact it took away their best advantage, because a Panther's gun was deadly at a distance, and in the fog nobody could see that far.", "Captain William Dwight met the column on the road, got away and led four Hellcat tank destroyers to a low hill. They knocked out seven tanks and lost three of their four vehicles. Other Hellcats of Captain Thomas Evans's company fired as the fog lifted. Evans remembered German crews who turned sideways in confusion and showed the thin armor on their sides.", "Some Panthers came within sight of Clarke's headquarters. Artillerymen lowered their howitzers and fired straight at them until Captain Jimmie Leach arrived with his Shermans. In the afternoon two companies went after the Panthers near Réchicourt. One met them head on. Leach's came over a rise at their side.", "Together they knocked out nine Panthers for three Shermans. In the evening Combat Command A reported 43 German tanks destroyed. Its own losses were five Shermans, three Hellcats, 6 men killed and 13 wounded.", {"gallery": [{"src": "weapons/m18.jpg", "alt": "Soldiers stand on and beside a low, open-topped tank destroyer with a long gun, holding shells", "caption": "Men of the 603rd Tank Destroyer Battalion load shells into an M18 outside Brest, France, 12 August 1944. Five weeks later the battalion was in the fight for Lunéville.", "credit": "US Army Signal Corps, SC 195544", "url": "https://commons.wikimedia.org/wiki/File:SC_195544_-_Loading_shells_onto_a_tank_destroyer_just_outside_Brest,_France,_are,_left_to_right_(52598001719).jpg"}, {"src": "panthers-guebling-1944.jpg", "alt": "Wrecked German tanks stand scattered over a muddy field under a cloudy sky, among broken trees", "caption": "Panthers knocked out near Guébling, about 14 miles northeast of Arracourt, photographed on 25 November 1944. They were lost in a later battle with the 4th Armored Division's tanks.", "credit": "US Army Signal Corps, 111-SC-197160", "url": "https://commons.wikimedia.org/wiki/File:Five_damaged_German_Panzer_V_Panthers_and_two_U.S._M4A3_Shermans_near_Gu%C3%A9bling,_Moselle,_France,_25_November_1944_(111-SC-197160).jpg"}]}, {"h": "How a Sherman beat a Panther"}, "A Panther could destroy a Sherman from the front at long range. The Sherman's short 75 mm gun usually could not do the same. The crews knew it, and did not try.", {"list": ["They fired smoke shells to blind a Panther, and moved while it could not see.", "They went for the side, where the Panther's armor was only about 50 mm thick.", "They showed only the turret above a ridge, fired two or three times, backed down and came up somewhere else.", "Their turrets turned faster, and their crews had trained together for two years.", "They called in artillery, and aircraft whenever the sky cleared."]}, {"h": "Ley and Moncourt, 20 September"}, "Patton came to Arracourt on 19 September and agreed with Wood that the advance should go on. The next morning the columns set out, and German tanks appeared behind them. Abrams turned back with a strong force to clear the ground.", "Near Ley his C Company ran into tanks and guns hidden on the hills and lost five or six Shermans in about three minutes. The fight that followed cost each side eleven or twelve tanks.", "Leach had climbed down from his own tank to look over a hill. Behind him a German gun fired at it and missed twice. The third shot went through the side. His driver, Ewing Boggs, and the bow gunner, George Popovitch, were killed. The tank was called Blockbuster.", "After dark Abrams attacked again, which tanks rarely did at night, and took the village of Moncourt.", {"h": "Bazooka Charlie"}, "One of the strangest weapons of the battle was a light spotter plane of wood, tube and fabric. Major Charles Carpenter, a history teacher from Illinois, had tied six bazookas to its wings. On 20 September, when the fog lifted around noon, he dived on German tanks near Arracourt again and again. Soldiers on the ground credited him with two of them. His plane, Rosie the Rocketer, was found in Austria in 2017 and restored.", {"h": "Juvelize, 22 September"}, "Hitler dismissed Johannes Blaskowitz as commander of the army group on 21 September and put Hermann Balck in his place. Balck ordered another attack for the next morning.", "It came through the fog toward Juvelize. Abrams's tanks were waiting on higher ground and destroyed fourteen German tanks. When the sky cleared, the fighter-bombers came. The commander of the 111th Panzer Brigade, Heinrich Bronsart von Schellendorf, was mortally wounded. That evening his brigade had seven tanks and about eighty men.", {"h": "Château-Salins, 24 September"}, "Farther north the Germans tried the division's other wing, Combat Command B. Two infantry regiments and a group of tanks attacked in rain and low cloud. An American tank officer recalled how his Shermans rose over the ridge, fired and slid back, while shells bounced off the crest with a noise he never forgot.", "Then the clouds opened a little and the P-47s dived through. The Germans left eleven wrecked tanks and about 300 dead. Combat Command B had 120 casualties.", {"h": "The last hills"}, "Patton's army was now ordered to stop and defend. The 4th Armored pulled back a little to better ground, and Manteuffel, with about fifty tanks, tried for the hills that overlooked it.", "On 27 September Lieutenant James Fields was shot through the face near Réchicourt and could no longer speak. He led his platoon with hand signals, picked up a machine gun and silenced two German ones. He was the first man in the Third Army to get the Medal of Honor.", "Hill 318 changed hands several times. On 29 September a German attack took its crest in the fog. When the fog lifted, tank crews on the ground guided the aircraft onto the German tanks, and the attackers streamed back. Balck then told Manteuffel to go over to the defensive.", {"events": ["arracourt"]}, {"h": "What it cost"}, {"table": [["", "German", "American"], ["Tanks and other armor at the start", "262 tanks and assault guns brought into the battle", "An armored division had 263 tanks on paper. Only part of this one was at Arracourt"], ["Lost", "86 destroyed, 114 damaged or broken down", "25 tanks and 7 tank destroyers of Combat Command A"], ["The whole month of September", "Not known exactly", "41 Shermans, 7 light tanks, 225 killed and 648 wounded in the 4th Armored Division"]]}, {"h": "Who won?"}, "The Americans won the battle. Two brigades with some of the best tanks in the world had been used up by crews who were better trained, better led and better supplied with information. The Germans had sent their tanks in piece by piece, without scouts.", "Yet the Germans also thought that they had succeeded, because Patton stopped. Friedrich von Mellenthin, a German staff officer, later gave the real reason. Eisenhower had sent the supplies north, to the armies of Bernard Montgomery. Patton's men spent the autumn in the mud of Lorraine and needed three months for the last 40 to 60 miles.", "Abrams and the 4th Armored met the Germans again in December, on the road to Bastogne. Clarke faced Manteuffel once more at St. Vith. Twenty years later the two old generals talked about that battle together in an Army film.", {"gallery": [{"src": "clarke-manteuffel-1965.jpg", "alt": "Two older men in suits stand under an open sky, one with his arm raised to point", "caption": "Bruce C. Clarke, left, and Hasso von Manteuffel in an Army film of 1965. They had fought each other at Arracourt and again at St. Vith.", "credit": "US Army Pictorial Center, from The Big Picture", "url": "https://commons.wikimedia.org/wiki/File:Clarke_Monteuffel_1965.jpg"}]}, {"events": ["bulge"]}, {"h": "Arracourt today"}, "A Sherman stands in the village as a memorial. Leach came back many times, the last time in September 2009 when he was 87. In September 2026 a monument to Boggs and Popovitch was unveiled near Ley, with Boggs's niece and Leach's son present.", {"gallery": [{"src": "arracourt-sherman.jpg", "alt": "A Sherman tank stands on a small plot among flowers and trees, with plaques in front", "caption": "The Sherman that stands at Arracourt in memory of the battle, 2008.", "credit": "Ske", "url": "https://commons.wikimedia.org/wiki/File:Sherman_arracourt1.jpg", "license": "CC BY-SA 3.0"}, {"src": "leach-arracourt-2009.jpg", "alt": "An old man in a dark blazer with medals stands in front of a Sherman tank", "caption": "Jimmie Leach at the Arracourt memorial in September 2009, three months before he died.", "credit": "MattHermes", "url": "https://commons.wikimedia.org/wiki/File:LeachArracourt2009.jpg"}]}], "uncertain": "The documentary and the written histories differ on several points. The film says that the Germans lost 200 tanks. That number adds 86 destroyed to 114 that were damaged or broke down, and it is Steven Zaloga's count, read here through Wikipedia. Its American losses, 41 Shermans, 225 killed and 648 wounded, are for the whole division in the whole of September, not for this battle alone. It calls the 930 tanks of Patton's army Shermans, but one history counts 933 tanks of which 672 were Shermans, and the Army's history counts 669 medium tanks. It credits Hellcats with 19 tanks on 19 September. The Army's history describes 15, and one article gives 19. It has Tiger tanks at Château-Salins. The Army's history mentions none there, and American crews often took other tanks for Tigers. One speaker calls Arracourt the biggest tank battle of the war. Kursk was far larger. Leach remembered being left behind as a rear guard on 20 September, while the Army's history has his company joining Abrams, and the army news report of 2026 says that artillery hit his tank. Carpenter is credited with two to four tanks that day and six in all, and none of these claims can be proved. The commander of the 113th Panzer Brigade, Erich von Seckendorff, was also killed, according to Wikipedia.", "note": "These statements come only from the documentary: the words of the veterans, and the Panther's side armor of 50 mm. The film's claim that Abrams was the leading American tank ace was left out, because no second source was found. Steven Zaloga's books on the battle were not read. The fighting of the 35th Division in the Grémecey forest, at the same time, is not covered here.", "sources": ["cole-lor1", "cole-lor2", "cole-lor4", "cole-lor5", "gabel-lor", "barnes-arr", "whn-arr-barron", "whn-arr-blumberg", "whn-fields", "wiki-arracourt", "wiki-dompaire", "smith-carpenter", "dvids-ley", "leach-11cav", {"title": "Transcript of a television documentary on the Battle of Arracourt, with veterans of both sides", "publisher": "Supplied by Joseph O'Malley; the film's title is not given"}]},
{
  id: "aachen-hurtgen-account", title: "Aachen and the Hürtgen Forest: into Germany, autumn 1944", era: "ww2", topic: "Aachen and the Hürtgen Forest, 1944",
  intro: "In October 1944 Aachen became the first German city to fall to the Allies. Close behind it lay a dark fir forest with a few poor villages. The American army went into it in September and did not come out on the other side until February. It lost about 33,000 men there.",
  five: {
    who: "The US First Army under Courtney Hodges. Clarence Huebner's 1st Division and Leland Hobbs's 30th took Aachen, which Gerhard Wilck defended. Five American infantry divisions were sent through the forest by December. Walter Model commanded the Germans.",
    when: "Aachen was attacked from 2 October and surrendered on 21 October 1944. The fighting in the forest lasted from the middle of September 1944 to February 1945.",
    what: "A battle from house to house in an old imperial city, and then months of fighting among trees, mines and bunkers in rain, mud and snow.",
    why: "Aachen lay in a gap in the hills that leads to Cologne and the Rhine, and behind the first line of Germany's border defenses. The generals wanted the forest cleared so that no attack could come out of it. Only slowly did they see that the dams behind it mattered most.",
    after: "Aachen was four fifths destroyed. The Ardennes attack of 16 December stopped the battle in the forest. The dams were taken only on 9 February 1945, and the flood the Germans let loose held up the march to the Rhine for two weeks." },
  photo: { src: "aachen-hurtgen-1944.jpg", alt: "Three tired soldiers with rifles sit on a muddy slope among trees.", caption: "Men of the 8th Infantry Regiment rest on a slope in the Hürtgen Forest, 18 November 1944.", credit: "US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:SC_196619_-_Weary_infantrymen_take_a_brief_rest_on_a_slope_in_the_Hurtgen_forest_in_Germany._Left_to_right,_Pfc._Maurice_Berzon,_Buffalo,_N.Y.,_S_Sgt._Bernard_Spurr,_Newark,_Ohio,_and_S_Sgt._Harold_Glessler_(49537624178).jpg" },
  faces: { "Walter Model": "model", "Lawton Collins": "collins", "Ernest Hemingway": "hemingway" },
  body: [
    "This account goes on from the failure at Arnhem. While the British and the airborne troops fought for the bridges in the Netherlands, the American First Army had already crossed the German border farther south.",
    { events: ["market-garden", "battle-of-aachen"] },
    { map: "aachen-hurtgen-1944" },
    { h: "The first German city" },
    "American tanks reached the edge of Aachen on 12 September 1944. The city is old. Charlemagne lies buried in its cathedral, and for the Nazis it stood for the first German empire. About 165,000 people had lived there. Most had been sent away or had fled, and bombing had already wrecked much of it.",
    "The German commander, Gerhard von Schwerin, thought the city was lost. He stopped the chaotic evacuation and left a letter for the American commander, asking him to treat the people humanely. But the Americans did not march in. They were short of fuel and shells and went past the city instead. The letter fell into Nazi hands, and Schwerin lost his command.",
    "The chance was gone. Two and a half weeks later the Americans had to fight for the city.",
    { h: "Closing the ring" },
    "On 2 October Leland Hobbs's 30th Division broke through the concrete bunkers north of Aachen. On the 8th the 1st Division attacked from the south and east. A hill with a great wooden cross on top, called Crucifix Hill, was full of pillboxes. Captain Bobbie Brown crawled up to three of them, one after another, with explosive charges. He was wounded three times and went on. He received the Medal of Honor.",
    "On 10 October three Americans with a white flag brought an ultimatum. The Germans had 24 hours to surrender. They refused. For two days planes and guns fired on the city. The ring was closed on 16 October, when patrols of the two divisions met.",
    { h: "House by house" },
    "Clarence Huebner could spare only two battalions, about 2,000 men, to take a whole city. One of them belonged to Derrill Daniel, an insect scientist before the war. His order was to knock it all down. A tank or a heavy gun fired into each house first, and then the infantry went in and cleared it from the cellar to the roof. They closed the sewers, because Germans came up out of them behind their backs.",
    "The heaviest gun was a 155 mm cannon on tracks. It was fired at buildings from across the street.",
    { gallery: [
      { src: "aachen-machine-gun-1944.jpg", alt: "Two soldiers lie behind a machine gun on a street corner next to a stone doorway.", caption: "A machine gun crew of the 26th Infantry in the streets of Aachen, 15 October 1944.", credit: "Ellett, US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:GI_machine_gun_crew_in_Aachen_(Correct_orientation).jpg" },
      { src: "aachen-civilians-1944.jpg", alt: "Women with coats, bags and bundles stand by a wall.", caption: "People of Aachen with what they could carry, 23 October 1944.", credit: "US Army Signal Corps, print in the German Federal Archive", url: "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-H26814,_Aachen,_Fl%C3%BCchtlinge.jpg" }
    ] },
    "Gerhard Wilck, who now led the defense, had been ordered to hold to the last man. On 21 October, with ammunition, food and water nearly gone, he came out of his bunker behind two American prisoners with a white flag. The city surrendered at five minutes past twelve. 3,473 Germans had been taken inside it. The two American battalions had lost 498 men, 75 of them killed.",
    { events: ["battle-of-aachen"] },
    { h: "A prayer and a murder" },
    "On 29 October about 50 Jewish American soldiers held a service in the open near Aachen. Their chaplain was Sidney Lefkowitz. Max Fuchs, a rifleman who wanted to be a cantor, sang. NBC broadcast it to America. Guns can be heard on the recording. It was a Jewish service on German soil, in freedom, while Hitler still ruled.",
    "Two days later the Americans swore in a German mayor, the lawyer Franz Oppenhoff. They kept his name secret to protect his relatives. On Heinrich Himmler's orders a small team of SS men and helpers was dropped by parachute in March 1945. On the evening of 25 March they called him out to his doorstep and shot him.",
    { events: ["oppenhoff-murder"] },
    { h: "The forest" },
    "South and east of Aachen lies the Hürtgen Forest. The firs stood so close together that little light reached the ground. Steep gorges cut through it. There were few roads, and the Germans had laid mines on all of them and built bunkers between the trees.",
    "Courtney Hodges and the corps commander Lawton Collins feared an attack from the forest into their flank, as the generals of 1918 had feared the Argonne. So they sent in infantry. The great advantages of the American army, its tanks, guns and planes, counted for little there.",
    "Worst of all were the tree bursts. Shells exploded in the tops of the trees and rained steel and splinters on the men below. Lying flat made it worse. Men learned to stand against a trunk, or to cover their holes with logs.",
    "The 9th Division tried first, in October. In ten days it gained about 3,000 yards and lost 4,500 men.",
    { gallery: [
      { src: "hurtgen-tree-bursts-1944.jpg", alt: "Bare, broken trunks of a fir forest against a cloudy sky.", caption: "Trees in the Hürtgen Forest stripped by shellfire.", credit: "US Army", url: "https://commons.wikimedia.org/wiki/File:Artillery-damaged_trees_in_the_H%C3%BCrtgen_Forest.jpg" },
      { src: "hurtgen-mud-jeep-1944.jpg", alt: "A jeep drives through deep mud on a road between dark fir trees.", caption: "A jeep in the mud of a forest road, 1944.", credit: "US Army", url: "https://commons.wikimedia.org/wiki/File:Jeep_in_sea_of_mud_in_the_H%C3%BCrtgen_Forest.jpg" }
    ] },
    { events: ["hurtgen-forest"] },
    { h: "Schmidt and the Kall gorge" },
    "On 2 November the 28th Division of Norman Cota took over. It came from Pennsylvania, and its red badge, shaped like a keystone, soon had the name of the Bloody Bucket. It was to take the village of Schmidt, on a ridge beyond the deep gorge of the Kall. No other attack was going on, so the Germans could send everything against it.",
    "The next day a battalion was in Schmidt. But the only way there was a cart track, as wide as a tank and no wider, that fell down one side of the gorge and climbed the other. Almost no tanks or supplies came through. On 4 November German tanks drove the Americans out again. At Kommerscheidt, Turney Leonard stood in the open under fire to direct the guns of his tank destroyers. He was wounded, lost an arm and was never seen again alive.",
    "For a few days a German army doctor, Günter Stüttgen, arranged short truces at the bridge over the Kall. Americans and Germans carried out the wounded side by side.",
    "The division lost 6,184 men, more than a third of its strength. It was one of the costliest attacks by an American division in the whole war.",
    { events: ["schmidt-kall-gorge"] },
    { h: "November in the trees" },
    "On 16 November the whole First Army attacked. Raymond Barton's 4th Division went into the middle of the forest. It took more than two weeks to go three miles, and cost 4,053 men in battle and some 2,000 more to cold, wet and exhaustion.",
    "George Mabry, a battalion commander, went alone through a minefield to find a way for his men, and then took three bunkers. Ernest Hemingway stayed with the regiment of his friend Charles Lanham and called the battle Passchendaele with tree bursts, after the worst battle of the First World War. In another regiment of the division was a sergeant who went on writing stories all through the war, J. D. Salinger.",
    "In a minefield near Hürtgen a wounded American called for help for hours. On 12 November the German lieutenant Friedrich Lengfeld went out with his medics to bring him in, and stepped on a mine himself. In 1994 American veterans of the 22nd Infantry put up a stone for him.",
    { gallery: [
      { src: "hurtgen-medics-1944.jpg", alt: "Medics bend over a wounded soldier on a wooded slope.", caption: "Medics help a wounded man of the 4th Division, 18 November 1944.", credit: "US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:PFC_Benny_Barrow,_of_St._Louis,_Missouri,_is_aided_by_medics_after_being_wounded_in_the_leg_in_the_Hurtgen_forest._November_18,_1944._(49829370178).jpg" },
      { src: "hurtgen-tank-destroyers-1944.jpg", alt: "Two tank destroyers covered with branches stand on a muddy forest slope.", caption: "Tank destroyers in the forest, 18 November 1944.", credit: "US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:SC_196618_-_%2AM10_TDs_move_up_in_the_Hurtgen_forest,_November_18,_1944._(49542655507).jpg" }
    ] },
    { h: "Hürtgen and Hill 400" },
    "The 8th Division took the village of Hürtgen on 28 November, house by house. Early in December the 2nd Ranger Battalion, which had climbed the cliffs at Pointe du Hoc in June, stormed Hill 400 at Bergstein. From its top one can see the river Roer. 65 men led the charge. The Rangers held the hill through five counterattacks and lost 130 men. Nine days later the Germans took it back.",
    { events: ["hurtgen-village-hill-400"] },
    { h: "The dams" },
    "Behind the forest two great dams hold back the water of the Roer and the Urft. Whoever held them could flood the river below at any time and cut off an army that had crossed it. American staff officers had pointed this out in the first days of October. It was weeks before the generals made the dams a goal.",
    "British bombers tried to break them three times in December and failed. On 13 December a ground attack began at last. Three days later the Germans struck in the Ardennes.",
    "In February 1945 the Americans came back. They took Schmidt on 7 and 8 February, and late on the 9th they reached the big dam at Schwammenauel. Engineers felt their way through its tunnels looking for explosives. The Germans had already smashed the valves. The water ran out in a steady flood for about two weeks. Until it fell, no one could cross the Roer.",
    { events: ["roer-dams"] },
    { h: "What it cost" },
    { table: [["American losses in the forest", "Killed, wounded, missing, and sick or exhausted"], ["9th Infantry Division, October", "about 4,500"], ["28th Infantry Division, November", "6,184"], ["4th Infantry Division, November and December", "4,053 in battle, and about 2,000 others"], ["1st Infantry Division, November and December", "3,993 in battle"], ["Village of Hürtgen and Kleinhau", "about 1,250"], ["2nd Ranger Battalion, Hill 400", "130"], ["The whole First Army in the forest, September to December 1944", "about 23,000 in battle, and more than 8,000 others"]] },
    "The Germans lost perhaps 28,000. The battle also used up some German troops before the attack in the Ardennes.",
    { h: "Why did they do it?" },
    "Charles MacDonald fought in these battles as a young captain and later wrote the army's official history. He called the battle misconceived and basically fruitless, one that should have been avoided. The Americans could have gone around the forest, or gone straight for the dams from the south. Hodges never found the time to see the ground for himself.",
    "One soldier of the 28th Division, Eddie Slovik, refused to go into the line at all. Cota approved his sentence. He was shot on 31 January 1945, the only American executed for desertion since the Civil War.",
    { h: "The forest today" },
    "The villages have been rebuilt and the trees have grown again. In Vossenack a museum shows what was found in the ground. 2,347 Germans lie in the cemetery there, and 3,001 dead lie in the one at Hürtgen. At Vossenack lies Walter Model too, who shot himself in April 1945.",
    "On the bridge over the Kall a sculpture recalls the truce of the doctors. The US government is still looking for its missing. Since 2016 it has worked on a list of about 200, and by the end of 2022 it had given names to 50 of them.",
    { gallery: [
      { src: "hurtgen-museum-today.jpg", alt: "A white sign for a museum in front of low houses with slate walls.", caption: "The museum in Vossenack, 2016. The sign says: Hürtgenwald 1944 and in peace.", credit: "Papa1234", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:H%C3%BCrtgenwaldmuseum_1.JPG" },
      { src: "urft-dam-today.jpg", alt: "View from the air of winding lakes among wooded hills.", caption: "The lakes around the Urft dam, seen from the air in recent years.", credit: "Christoph Paulus", url: "https://commons.wikimedia.org/wiki/File:CP_Urfttalsperre.jpg" }
    ] },
    { events: ["bulge"] }
  ],
  sources: ["hrt-mac12", "hrt-mac13", "hrt-mac14", "hrt-mac15", "hrt-mac19", "hrt-mac20", "hrt-mac26", "hrt-last4", "hrt-ushmm", "hrt-westpoint", "hrt-ww2museum", "hrt-fuchs", "hrt-wiki-aachen", "hrt-wiki-hurtgen", "hrt-wilck", "hrt-oppenhoff", "hrt-prefer", "hrt-rangers", "hrt-kall", "hrt-lengfeld", "hrt-vossenack", "hrt-volksbund", "hrt-museum", "hrt-dpaa", { title: "The Second World War: A Complete History, revised edition (1991), chapter 42, pages 600 and 602, and chapter 43, pages 604 and 613", publisher: "Martin Gilbert" }],
  uncertain: "Estimates of the American losses in the forest run from about 33,000 to 55,000, depending on which weeks and which places are counted. The German war graves association speaks of 55,000 American dead. That cannot be right, and probably counts all losses. The German losses are an estimate. The prayer service of 29 October is placed by one source among the tank barriers outside Aachen and by another near the ruined synagogue. It is not known who the American was whom Friedrich Lengfeld tried to save, or what became of him."
},
{
  id: "rhine-crossing-account", title: "Remagen and the crossing of the Rhine, March 1945", era: "ww2", topic: "Crossing the Rhine, 1945",
  intro: "No enemy army had crossed the Rhine into Germany since Napoleon in 1805. In March 1945 the Allies did it in three ways within three weeks: over a bridge the Germans had failed to blow up, in small boats at night without a sound, and with the greatest show of guns and airplanes they could put together.",
  five: {
    who: "Courtney Hodges's First Army at Remagen, George Patton's Third Army at Oppenheim, and Bernard Montgomery's British, American and Canadian troops at Wesel and Rees. Albert Kesselring and Walter Model commanded the Germans.",
    when: "The bridge at Remagen was taken on 7 March 1945. Patton crossed on the night of 22 March, Montgomery on the night of 23 March. By the end of the month the Allies were over the river along most of its length in Germany.",
    what: "The crossing of the last great natural barrier in the west, on a captured railway bridge, by boat and by parachute.",
    why: "Behind the Rhine lay the Ruhr, where Germany made its coal and steel. West of the river the Germans had already lost the armies with which they might have held it.",
    after: "The Ruhr was surrounded on 1 April with more than 300,000 German soldiers inside. The war in Europe ended five weeks later." },
  photo: { src: "rhine-crossing-1945.jpg", alt: "American soldiers with helmets and rifles crouch close together in a small boat on a river.", caption: "American infantry crosses the Rhine under fire at St. Goar, March 1945.", credit: "US Army", url: "https://commons.wikimedia.org/wiki/File:Crossingtherhine.jpg" },
  faces: {},
  body: [
    "This account follows the one about Aachen and the Hürtgen Forest. In February 1945 the Allied armies fought their way through the Rhineland. Hitler had forbidden his generals to withdraw behind the river in time, and it cost him a large part of his army in the west. One by one the bridges were blown up as the last Germans came back over them.",
    { map: "rhine-crossings-1945" },
    { h: "The bridge" },
    "The railway bridge at Remagen was built in the First World War, partly by Russian prisoners, to carry troops to the western front. It was named for Erich Ludendorff. On the far side the rails ran straight into a tunnel in a steep dark cliff.",
    "On 7 March 1945 Captain Willi Bratge was in command in the town, and Captain Karl Friesenhahn had charge of the explosives. About 11 in the morning a stranger, Major Hans Scheller, arrived and said that he was in command now. The bridge was to stay open as long as possible, because German guns and men were still on their way back. Friesenhahn had asked for 600 kilograms of army explosive. He had been sent 300, of a weaker kind made for mining.",
    { h: "Ten minutes before four" },
    "Shortly before one in the afternoon the first Americans came out of the woods above the town. They belonged to the 9th Armored Division. Below them lay the Rhine with a bridge across it, and Germans still walking over. When William Hoge heard of it he gave the order to take it at once. It was a great risk. The bridge could go up with his men on it.",
    "The company that was sent forward was led by Karl Timmermann, who had only just taken it over from a wounded officer. He was 22 and had been born in Frankfurt, not far up the river. His father had been an American soldier in Germany after the First World War, and his mother was German.",
    "As the Americans came up, a first charge tore a hole in the ramp. Then Friesenhahn turned the key for the main charge. Nothing happened. A sergeant ran out under fire and lit the fuse by hand. There was a roar, and the whole bridge lifted. When the smoke cleared it was still there.",
    "Timmermann's men ran. Engineers ran with them and cut every wire they could find. Alexander Drabik, a butcher from Ohio, was the first to reach the other side. He had lost his helmet on the way. The Germans in the tunnel gave up.",
    { gallery: [
      { src: "remagen-damage-1945.jpg", alt: "Two soldiers stand on broken planks between the twisted girders of a bridge.", caption: "What the German charge did to the bridge, 7 March 1945.", credit: "US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:Ludendorff_bridge_damage.jpg" },
      { src: "remagen-dry-feet-1945.jpg", alt: "Eight American soldiers stand around a large sign in front of a tent. It reads: Cross the Rhine with dry feet, courtesy of 9th Armd Div.", caption: "Men of Timmermann's battalion with the sign that stood at the bridge, September 1945.", credit: "W. Spangle, US Army Signal Corps", url: "https://commons.wikimedia.org/wiki/File:CROSS_THE_RHINE_WITH_DRY_FEET_COURTESY_OF_9TH_ARM'D_DIV.jpg" }
    ] },
    { events: ["remagen-bridge"] },
    { h: "What to do with a bridge" },
    "Omar Bradley was delighted. An officer from Dwight Eisenhower's staff who was with him was not. Remagen led only into hills, he said, and did not fit the plan. Eisenhower settled it on the telephone. He told Bradley to put at least five divisions across. In the first 24 hours almost 8,000 men went over.",
    "The Germans tried everything to get rid of the bridge: guns, hundreds of airplanes, among them the first jet bombers, swimmers with explosives, and eleven V-2 rockets, which had been built to hit cities far away. None of it brought the bridge down.",
    "On 17 March, at three in the afternoon, it fell all the same, worn out by the explosion, the shelling and the traffic. Engineers were at work on it. 28 of them died. By then other bridges had been built beside it, and the army hardly noticed.",
    { gallery: [
      { src: "remagen-before-collapse-1945.jpg", alt: "View along a steel railway bridge with men working on the planks of the roadway.", caption: "The bridge four hours before it fell, 17 March 1945.", credit: "US Army, National Archives", url: "https://commons.wikimedia.org/wiki/File:WWII,_Europe,_Germany,_%22U.S._First_Army_at_Remagen_Bridge_before_four_hours_before_it_collapsed_into_the_Rhine%22_-_NARA_-_195341.jpg" },
      { src: "remagen-collapsed-1945.jpg", alt: "Soldiers look at the girders of a bridge that lies in a river.", caption: "The bridge after it fell.", credit: "US Army, National Archives", url: "https://commons.wikimedia.org/wiki/File:WWII,_Europe,_Germany,_%22U.S._First_Army_at_Remagen_Bridge%22_-_NARA_-_195343.jpg" }
    ] },
    { h: "Hitler looks for the guilty" },
    "Hitler dismissed Gerd von Rundstedt and brought Albert Kesselring from Italy. He also set up a court that traveled from place to place and obeyed no ordinary rules. Its head was Rudolf Hübner, a general who had never studied law. In a village in the Westerwald it tried five officers within a few days, without a lawyer to speak for them. All were sentenced to death. Scheller and three others were shot. Bratge was the fifth. He lived, because the Americans had captured him. Friesenhahn was a prisoner too, and was acquitted.",
    { events: ["rimbach-court-martial"] },
    "On the American side a head fell as well. Hodges removed the corps commander at the bridgehead, John Millikin, on the day the bridge collapsed, and gave his corps to James Van Fleet.",
    { h: "Patton's quiet night" },
    "Farther south George Patton was racing to the river. He wanted to be across before Montgomery. At ten in the evening of 22 March the first boats of the 5th Division pushed off at Nierstein and Oppenheim, south of Mainz. There was no bombardment and no smoke. Seven Germans on the far bank surrendered and paddled themselves back over the river without a guard. The assault cost the regiment about 20 men.",
    "In the morning Patton telephoned Bradley and asked him to tell no one that he was across. Late that evening he called again. Now he wanted the whole world to know before Montgomery started.",
    { events: ["oppenheim-crossing"] },
    { h: "A raid that failed" },
    "Four days later Patton made what he called the one mistake of his campaign. He sent Captain Abraham Baum with about 300 men some 50 miles behind the German lines, to free the prisoners in the camp at Hammelburg. His son-in-law, John Waters, was among them. Baum reached the camp, but there were far more prisoners than he could carry. On the way back his column was surrounded and destroyed. Waters was shot and badly hurt.",
    { events: ["hammelburg-raid"] },
    { h: "Montgomery's great crossing" },
    "In the north nothing was left to chance. More than a million men stood ready under Montgomery. For a week a wall of smoke hid what was going on behind the river. Then, on the evening of 23 March, thousands of guns opened fire.",
    "The Highlanders of the 51st Division went first, at Rees. Their commander, Tom Rennie, was killed the next morning. British commandos entered Wesel right after 200 bombers had turned it into a heap of rubble. South of them William Simpson's Ninth Army sent over two American divisions in the night. They lost only 31 men in the crossing itself.",
    { gallery: [
      { src: "wesel-commandos-1945.jpg", alt: "British soldiers lie behind a machine gun on torn-up ground.", caption: "British commandos at the edge of Wesel, March 1945.", credit: "Sergeant Norris, Army Film and Photographic Unit", url: "https://commons.wikimedia.org/wiki/File:British_commandos_in_the_shattered_outskirts_of_Wesel.jpg" },
      { src: "churchill-wesel-bridge-1945.jpg", alt: "Three men in uniform stand among the girders of a broken bridge and look across the river.", caption: "Winston Churchill, Bernard Montgomery and William Simpson on the blown bridge at Wesel, 25 March 1945.", credit: "Sergeant Morris, Army Film and Photographic Unit", url: "https://commons.wikimedia.org/wiki/File:The_British_Army_in_North-west_Europe_1944-45-_the_Prime_Minister_Crosses_the_Rhine_BU2258.jpg" }
    ] },
    { events: ["operation-plunder"] },
    { h: "Parachutes in daylight" },
    "At ten in the morning of 24 March the sky filled with airplanes. Two airborne divisions, the British 6th under Eric Bols and the American 17th under William Miley, came down on the far side of the Rhine within a few hours. After Arnhem no one wanted to drop them far ahead again. They landed in daylight, close to the river, in the middle of the German guns.",
    "They took all they had been sent for before the day was out, and paid a high price. Some 2,500 men were killed, wounded or missing. Frederick Topham, a Canadian medic, was shot through the nose and went on carrying the wounded for two hours. George Peters and Stuart Stryker ran alone toward German guns to save their comrades, and died. Many historians doubt that the landing was needed at all. By then the infantry was already across.",
    { events: ["operation-varsity"] },
    { h: "Churchill goes over" },
    "Winston Churchill would not stay away. He watched the parachutes from a hill. The next day, 25 March, he saw an American landing craft by the bank, got in with Montgomery and Simpson and crossed the Rhine. Afterward he climbed about on the broken railway bridge at Wesel while German shells fell into the water.",
    { gallery: [
      { src: "churchill-crosses-rhine-1945.jpg", alt: "Churchill in a military cap sits among soldiers in an open landing craft on a wide river.", caption: "Churchill crosses the Rhine in an American landing craft, 25 March 1945.", credit: "Sergeant Morris, Army Film and Photographic Unit", url: "https://commons.wikimedia.org/wiki/File:Prime_Minister_Winston_Churchill_Crosses_the_River_Rhine,_Germany_1945_BU2248.jpg" }
    ] },
    { h: "Over the river everywhere" },
    { table: [["1945", "Where", "Who"], ["7 March", "Remagen", "US First Army, over the captured bridge"], ["22 March", "Nierstein and Oppenheim", "US Third Army, in boats"], ["23 and 24 March", "Rees, Wesel and the Lippe", "British Second Army and US Ninth Army"], ["24 March", "East of Wesel", "British and American airborne divisions"], ["25 and 26 March", "Boppard, St. Goar and Oberwesel", "US Third Army"], ["26 March", "Worms", "US Seventh Army"], ["28 March", "Mainz", "US Third Army"], ["31 March", "Speyer and Germersheim", "French First Army"]] },
    "On 1 April the First and Ninth Armies met at Lippstadt and the Ruhr was surrounded. Walter Model's army group was inside. He sent his soldiers home and shot himself on 21 April.",
    { h: "Remagen today" },
    "The bridge was never rebuilt. Its black towers still stand on both banks. When the piers were taken out of the river in 1976, the mayor of Remagen, Hans Peter Kürten, had pieces of the stone cast in resin and sold them. With the money he opened a peace museum in the western towers on 7 March 1980. More than 800,000 people have been there.",
    { gallery: [
      { src: "remagen-towers-today.jpg", alt: "Two dark stone towers with flags among green trees, with a steep hill behind them.", caption: "The bridge towers at Remagen, 2006.", credit: "KnightLago", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Bridge_at_Remagen_2006.jpg" }
    ] }
  ],
  sources: ["rhn-last11", "rhn-last12", "rhn-last13", "rhn-last14", "rhn-wiki-remagen", "rhn-wiki-bridge", "rhn-scheller", "rhn-rimbach", "rhn-wiki-plunder", "rhn-wiki-varsity", "rhn-baum", "rhn-museum", { title: "The Second World War: A Complete History, revised edition (1991), chapter 46, pages 646 to 655", publisher: "Martin Gilbert" }],
  uncertain: "Why the main charge failed is not known. Perhaps a shell had cut the cable. The number of men who died when the bridge fell is given as 25, 28 or 33. Here the American official history is followed. The swimmers sent against the bridge are counted as six or seven. Losses in Operation Varsity also differ from book to book."
},
{
  id: "the-holocaust", title: "How persecution became genocide", era: "ww2", topic: "The Holocaust",
  intro: "The murder of six million Jews was reached by stages, and thousands of people had to take part in each one.",
  five: {
    who: "Nazi Germany and its allies and collaborators, against the Jews of Europe. Roma, people with disabilities, Polish civilians and Soviet prisoners of war were also murdered.",
    when: "1933 to 1945.",
    what: "Persecution grew by stages into the murder of six million Jews, by hunger, by shooting and by gas.",
    why: "Hatred of Jews was at the core of Nazi belief. Conquest put millions more Jews under German control, and thousands of people took part in each stage.",
    after: "What the soldiers found in the camps became central evidence at Nuremberg." },
  photo: { src: "auschwitz-selection-1944.jpg", alt: "A dense crowd of men, women and children stands beside a freight train. SS officers and prisoners in striped uniforms stand among them, and a woman carries a baby. The gatehouse of the camp is in the background",
      caption: "Jews from Hungary during a selection on the ramp at Auschwitz-Birkenau, May or June 1944. The SS sent most new arrivals to the gas chambers and kept some for forced labour.",
      credit: "Bernhard Walter, SS, from the Auschwitz Album, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Selection_on_the_ramp_at_Auschwitz-Birkenau,_1944_(Auschwitz_Album)_1b.jpg" },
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
    "Five sites in occupied Poland were built or adapted for murder by gas: Chelmno, Belzec, Sobibor, Treblinka and Auschwitz-Birkenau. About 2.7 million Jews were murdered in them. The Wannsee Conference did not decide on the genocide. It organized one that had already begun. The camps have their own account: The extermination camps.",
    { events: ["chelmno-begins", "wannsee", "belzec-begins", "treblinka-deportations", "hungary-deportations"] },
    "The photographs below, and the one at the top of this page, come from the Auschwitz Album. SS men took them in the late spring of 1944, as Jews from Hungary arrived at Auschwitz-Birkenau. The album shows each stage except the killing itself. Lili Jacob, a survivor who had arrived on one of those transports, found the album after she was freed from the Dora camp. She gave it to Yad Vashem in 1980.",
    { gallery: [
    { src: "auschwitz-arrival-1944.jpg", alt: "A long crowd of people with bundles fills the platform beside a freight train, seen from the roof of a wagon",
      caption: "Jews from Carpathian Ruthenia, then part of Hungary, just after leaving the train at Auschwitz-Birkenau, May or June 1944. The chimneys of two crematoria are in the background.",
      credit: "Bernhard Walter or Ernst Hofmann, SS, from the Auschwitz Album, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:May_1944_-_Jews_from_Carpathian_Ruthenia_arrive_at_Auschwitz-Birkenau.jpg" },
    { src: "auschwitz-families-1944.jpg", alt: "Women in coats and headscarves and several young children walk together past a fence",
      caption: "Jewish women and children who had been selected for death walk towards the gas chambers at Auschwitz-Birkenau, May 1944.",
      credit: "Bernhard Walter or Ernst Hofmann, SS, from the Auschwitz Album, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Jewish_women_and_children_from_Subcarpathian_Rus_who_have_been_selected_for_death_at_Auschwitz-Birkenau_walk_toward_the_gas_chambers.jpg" },
    { src: "auschwitz-shoes-1944.jpg", alt: "Women prisoners bend over a very large heap of shoes beside a long wooden barrack",
      caption: "Prisoners sort shoes in the part of the camp where stolen belongings were stored, May or June 1944. They are thought to have belonged to Jews from Hungary who were murdered on arrival.",
      credit: "Bernhard Walter or Ernst Hofmann, SS, from the Auschwitz Album, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Kanada,_Auschwitz_Album,_USHMM,_77394.jpg" } ] },
    { h: "Resistance and liberation" },
    { gallery: [{ src: "warsaw-ghetto-1943.jpg", alt: "A frightened boy with his hands raised stands among women and children as German soldiers point guns at them",
    caption: "Jews forced out of hiding during the Warsaw ghetto uprising, spring 1943. The SS took this photograph for its own report.",
    credit: "From the Stroop Report, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Stroop_Report_-_Warsaw_Ghetto_Uprising_06b.jpg" }] },
    "Jews resisted in many ghettos and camps, against impossible odds. As the Allies closed in, the SS drove prisoners west on death marches. What the soldiers found in the camps became central evidence at Nuremberg.",
    { gallery: [{ src: "prisoner-jacket-caen-omalley-2008.jpg", alt: "A striped jacket with a collar and buttons lies in a display case. A cloth triangle pointing down is sewn on the chest, above a white cloth strip with the number 84054.",
      caption: "The jacket of a concentration camp prisoner, displayed at the Mémorial de Caen in Normandy in 2008. Prisoners were given an identification number, worn on the chest and often paired with a coloured triangle that showed why the SS had imprisoned them. We have not found out who wore this jacket, or in which camp.",
      credit: "Joseph O'Malley", rights: "© 2008 Joseph O'Malley. All rights reserved.", byline: "Photo by Joseph O'Malley. © 2008 Joseph O'Malley. All rights reserved." }] },
    { events: ["ghetto-uprising", "auschwitz-liberated", "nuremberg-opens"] }
  ],
  sources: ["ushmm-intro", "ushmm-dates", "ushmm-1933", "ushmm-shootings", "ushmm-wannsee", "ushmm-warsaw", "yv-album", "ushmm-album", "ushmm-classification", "ushmm-jacket"]
},
{
 "id": "extermination-camps-account",
 "title": "The extermination camps",
 "era": "ww2",
 "topic": "The extermination camps",
 "intro": "In occupied Poland, Nazi Germany built places whose purpose was murder. About 2.7 million Jews were killed in five of them, nearly half of all the Jews who died in the Holocaust.",
 "five": {
  "who": "Heinrich Himmler's SS and police, with men from the program that had killed patients in Germany, and guards trained at Trawniki. Their victims were above all Jews, and also Roma, Poles and Soviet prisoners of war.",
  "when": "December 1941 to January 1945. The deadliest months were the summer and autumn of 1942.",
  "what": "Chelmno, Belzec, Sobibor, Treblinka and Auschwitz-Birkenau were killing centers that used gas. Majdanek was a concentration camp where part of the prisoners were gassed.",
  "why": "The Nazi leaders had decided to murder every Jew in Europe. They wanted a method that was faster than shooting, hidden from view and easier on the killers.",
  "after": "The SS tore down most of the camps and burned the bodies to hide the crime. Survivors, captured documents and trials brought it to light. Most of the staff were never punished."
 },
 "photo": {
  "src": "camps-lodz-may-1942.jpg",
  "alt": "Men and women in coats sit on large bundles on open ground beside a building, with other people and a guard standing nearby",
  "caption": "Jews from central Europe wait with their luggage to be deported from the Łódź ghetto, May 1942. They were taken to Chelmno.",
  "credit": "unknown photographer, US Holocaust Memorial Museum pa1118576",
  "url": "https://commons.wikimedia.org/wiki/File:Central_European_Jews_rounded_up_for_deportation_from_the_%C5%81%C3%B3d%C5%BA_Ghetto.jpg"
 },
 "body": [
  "Nazi Germany ran thousands of camps. Most held prisoners for forced labor, and very many of them died there from hunger, disease and violence. The extermination camps were different. Almost everyone who was brought to them was murdered within hours of arriving. This account tells who built them, how they worked, who resisted, and what became of the men who ran them.",
  {
   "h": "Killing centers and concentration camps"
  },
  "Historians today usually name five killing centers: Chelmno, Belzec, Sobibor, Treblinka and Auschwitz-Birkenau. All of them stood in occupied Poland, where most of the victims lived and where railways could bring the others.",
  "Majdanek, beside the city of Lublin, was long counted as the sixth. It had gas chambers, and tens of thousands of Jews were murdered there. Newer research treats it as a concentration camp where part of the killing was done with gas. Auschwitz was both: a concentration camp, a source of slave labor, and the largest killing center.",
  {
   "h": "From hospitals to gas vans"
  },
  "The first people whom the Nazi state murdered with gas were patients. In a program known as T4, doctors chose disabled people from hospitals and homes, and staff killed them with carbon monoxide at six sites. About 70,000 had been killed by August 1941, when Hitler halted the central program after public protest. Killing in the hospitals went on by other means.",
  "The program left behind men who were used to the work. Christian Wirth, Franz Stangl, Irmfried Eberl, Kurt Franz and about a hundred others were soon sent to Poland. In the meantime mobile units were shooting Jews by the hundred thousand in the Soviet lands. Himmler and his officers looked for a method that would take fewer men and spare them the sight of it.",
  {
   "h": "Chelmno: the first killing center"
  },
  "The first camp was in the Warthegau, a part of Poland that Germany had annexed. Its Nazi governor, Arthur Greiser, asked for permission to have about 100,000 Jews killed. The task went to Herbert Lange, whose unit had already murdered hospital patients in sealed vans.",
  "Lange used an empty manor house in the village of Chelmno. People were told that they were going to work and must first wash. They were then locked in vans, and the exhaust gas was led inside. The killing began on 8 December 1941, six weeks before the Wannsee Conference. Hans Bothmann took over in the spring of 1942.",
  "At least 152,000 Jews and about 4,300 Roma were murdered at Chelmno, most of them from the Łódź ghetto and the towns around it. Bothmann's men left in April 1943. They came back in June 1944 to kill about 7,000 more people from Łódź. Two of the very few who lived, Michał Podchlebnik and Szymon Srebrnik, told a court about it at the trial of Adolf Eichmann in 1961.",
  {
   "events": [
    "chelmno-begins"
   ]
  },
  {
   "h": "Operation Reinhard"
  },
  "The largest part of the plan was given to Odilo Globocnik, the SS and police leader in Lublin. His orders were to murder the Jews of the General Government, the part of Poland that Germany ruled but had not annexed. Hermann Höfle organized the deportations. Christian Wirth became inspector of the camps. After the death of Reinhard Heydrich in June 1942 the operation was named for him.",
  "Three camps were built for it: Belzec, Sobibor and Treblinka. Each had only 20 to 30 Germans and about 100 guards. Most of the guards were Soviet prisoners of war or men from occupied lands who had been trained at Trawniki. Each camp was small, lay near a railway, and was hidden behind branches woven into the fences.",
  "The three camps used carbon monoxide from an engine. Between July and November 1942 the operation reached a speed that is hard to take in. A study of the railway records by Lewi Stone found that about 1.47 million Jews were murdered in 100 days, by shooting and in the camps together.",
  {
   "gallery": [
    {
     "src": "treblinka-timetable-1942.jpg",
     "alt": "A typed German railway order dated 3 August 1942, listing stations and times between Warsaw and Treblinka",
     "caption": "A railway order for a daily special train with \"resettlers\" from Warsaw to Treblinka, from 6 August 1942. The train goes back empty the same evening.",
     "credit": "Generaldirektion der Ostbahn, Kraków, 1942",
     "url": "https://commons.wikimedia.org/wiki/File:Ostbahn_Krakau_shuttle_train_Warschau-Treblinka.jpg"
    },
    {
     "src": "hofle-telegram.jpg",
     "alt": "A typed page of decoded German radio messages, with one entry listing figures beside the letters L, B, S and T",
     "caption": "The Höfle telegram, as decoded by British codebreakers in January 1943. Items 13 and 15 give the numbers for Lublin, Belzec, Sobibor and Treblinka.",
     "credit": "The National Archives (UK), HW 16/23",
     "url": "https://commons.wikimedia.org/wiki/File:The_Hoefle_Telegram.jpg"
    }
   ]
  },
  "On 11 January 1943 Höfle reported by radio on the results up to the end of 1942. British codebreakers took down the message but did not see what it meant. It lay unnoticed in the archives until 2000. It gives 24,733 for L, 434,508 for B, 101,370 for S and 71,355 for T, with a total of 1,274,166. The sum is right only if the last figure is 713,555, so a digit was lost. The letters are understood as Lublin (Majdanek), Belzec, Sobibor and Treblinka.",
  {
   "h": "Belzec"
  },
  "Work on Belzec began in November 1941, and the killing on 17 March 1942. Christian Wirth was the first commandant, and Gottlieb Hering followed him that summer. In nine months about 435,000 Jews were murdered there, chiefly from Galicia and the Lublin and Kraków districts.",
  "Kurt Gerstein, an SS hygiene officer, was sent there in August 1942 and watched a gassing. He told a Swedish diplomat about it, and wrote a report in 1945. Almost no one escaped from Belzec. Rudolf Reder, who did, wrote the only full account by a survivor.",
  {
   "events": [
    "belzec-begins"
   ]
  },
  {
   "h": "Sobibor"
  },
  "Sobibor lay in forest near the River Bug and began killing in the spring of 1942. Franz Stangl was its first commandant. Franz Reichleitner took his place that summer, and Gustav Wagner was the sergeant who ran the prisoners' daily life. At least 167,000 people were murdered there. They came from Poland, the Netherlands, Slovakia, Germany, Austria, France and the Soviet Union.",
  {
   "h": "Treblinka"
  },
  "Treblinka, northeast of Warsaw, was the deadliest of the three. It opened on 23 July 1942 with trains from the Warsaw ghetto. In two months about 265,000 people were sent there from that city alone. Among them was Janusz Korczak, a doctor and writer, who refused offers of rescue and went with the nearly 200 children of his orphanage.",
  "The first commandant, Irmfried Eberl, accepted more trains than the camp could take, and it fell into chaos. He was dismissed in August 1942. Franz Stangl replaced him and built larger gas chambers. Kurt Franz, his deputy, was the man the prisoners feared most. About 925,000 Jews were murdered at Treblinka, along with an unknown number of Roma and Poles.",
  {
   "events": [
    "treblinka-deportations"
   ]
  },
  {
   "h": "Majdanek"
  },
  "Himmler ordered a large camp at Lublin in July 1941. Majdanek held Poles, Soviet prisoners of war and Jews, and most who died there were worn down by hunger, disease and cold. Gas chambers were in use from the autumn of 1942. Its first commandant, Karl Otto Koch, had come from Buchenwald. He was later arrested for theft and murder, and the SS shot him in 1945.",
  "The worst day came on 3 November 1943. After the uprisings in Warsaw, Treblinka and Sobibor, Himmler ordered the murder of the Jews who were still at work in the Lublin district. About 18,000 were shot at Majdanek that day, and about 42,000 in two days in the whole district.",
  {
   "events": [
    "harvest-festival",
    "majdanek-liberated"
   ]
  },
  {
   "h": "Auschwitz-Birkenau"
  },
  "Auschwitz was opened in 1940 as a prison camp for Poles, under Rudolf Höss. In September 1941 the SS there used Zyklon B, a pesticide based on cyanide, to murder about 600 Soviet prisoners of war and 250 sick prisoners. From 1942 two farmhouses near the new camp at Birkenau were turned into gas chambers. Four large crematoria with gas chambers were finished in 1943.",
  "Trains came from nearly all of occupied Europe. SS doctors, Josef Mengele among them, stood on the platform and decided who could work. The rest, usually most of the train and nearly all children and old people, were sent to the gas chambers. Prisoners kept for work lived under conditions that killed most of them within months.",
  "The camp reached its height in 1944. Between May and July more than 400,000 Jews arrived from Hungary, and most were killed at once. On the night of 2 August the SS murdered the more than 4,000 people who were left in the Roma camp. Höss had been brought back to oversee the killing. Arthur Liebehenschel and Richard Baer were the other commandants.",
  {
   "events": [
    "auschwitz-first-gassing",
    "hungary-deportations",
    "auschwitz-liberated"
   ]
  },
  {
   "h": "How the killing was organized"
  },
  "The camps depended on many people who never saw them. Officials planned the trains, and the state railway charged fares for the victims. Local police helped to round them up. Firms sold the pesticide and built the furnaces. The SS economic office, under Oswald Pohl, counted the clothes, money and gold that were taken.",
  "Deception was part of the method. The victims were told that they were being moved to work in the east. At Treblinka a false station building was put up. At Auschwitz the gas chambers were described as showers.",
  "The SS forced groups of Jewish prisoners to do the work of removing and burning the dead. At Auschwitz they were called the Sonderkommando, or special unit. The men were kept apart, and were themselves killed from time to time and replaced. Much of what is known about the gas chambers comes from the few who lived, and from notes that others buried in the ground.",
  {
   "h": "Resistance and uprisings"
  },
  "In three of the camps prisoners rose against the SS, with almost no weapons and little hope of living. At Treblinka, on 2 August 1943, they took arms from the store, set the camp on fire and broke out. At Sobibor, on 14 October 1943, Leon Feldhendler and Alexander Pechersky led a revolt that killed 11 SS men. Thomas Blatt, who was 16, was among those who got away. At Birkenau, on 7 October 1944, the Sonderkommando attacked the guards and burned Crematorium IV.",
  "Roza Robota and three other women, who had smuggled gunpowder to the men at Birkenau, were hanged in January 1945. In the revolt at Treblinka more than 300 people got out, and at Sobibor about 300. Perhaps 50 to 100 from each lived to see the end of the war.",
  {
   "gallery": [
    {
     "src": "sobibor-survivors-1944.jpg",
     "alt": "Two rows of young men and women pose for a group photo, with a man in Soviet uniform seated in the middle of the front row",
     "caption": "Survivors of the Sobibor uprising in Chełm, 1944. Leon Feldhendler stands at the far right of the back row. Photographed from a display at the memorial.",
     "credit": "Azymut (Rafał M. Socha), crop by Poeticbent",
     "url": "https://commons.wikimedia.org/wiki/File:Sobib%C3%B3r_extermination_camp_(crop).jpg",
     "license": "CC BY-SA 4.0"
    }
   ]
  },
  {
   "events": [
    "treblinka-uprising",
    "sobibor-uprising",
    "sonderkommando-revolt"
   ]
  },
  {
   "h": "Telling the world"
  },
  "News of the camps came out early, through people who risked everything to bring it. Szlama Ber Winer fled from Chelmno in January 1942 and told his story to the secret archive in the Warsaw ghetto. He was later murdered at Belzec. Witold Pilecki, a Polish officer, let himself be arrested in 1940 so that he could report from inside Auschwitz. He escaped in April 1943.",
  "Jankiel Wiernik escaped from Treblinka in the uprising. His account, \"A Year in Treblinka\", was printed in secret in Warsaw in 1944. In April 1944 Rudolf Vrba and Alfred Wetzler got away from Auschwitz, and their report reached the Allies that summer. By then most of the camps had already finished their work.",
  {
   "events": [
    "vrba-wetzler"
   ]
  },
  {
   "h": "Hiding the evidence"
  },
  "From 1942 a special unit under Paul Blobel had prisoners open the mass graves and burn the bodies. The work was called Action 1005. Belzec, Sobibor and Treblinka were then torn down, plowed over and planted. Ukrainian guards were settled at farmhouses on two of the sites, to keep away people who came to dig for valuables.",
  "At Auschwitz the SS burned papers and blew up the crematoria in the last weeks. The ruins are still there. At Sobibor, archaeologists announced in September 2014 that they had found the foundations of the gas chambers under a road.",
  {
   "h": "How many people were murdered"
  },
  "No single German document lists every victim, and the SS did not register those it killed on arrival. Historians count from train records, census figures, the Höfle telegram, and lists from the towns the victims came from. The figures below are those of the US Holocaust Memorial Museum and the museums at the sites. Other estimates are beside them.",
  {
   "table": [
    [
     "Camp",
     "Jews murdered",
     "All victims",
     "Other estimates"
    ],
    [
     "Chelmno",
     "At least 152,000",
     "At least 156,300",
     "180,000 (West German court), about 200,000 (museum at the site)"
    ],
    [
     "Belzec",
     "About 435,000",
     "Not known",
     "515,000 (Arad), 550,000 to 600,000 (older estimates)"
    ],
    [
     "Sobibor",
     "At least 167,000",
     "Not known",
     "126,000 (train list only), 200,000 to 250,000 (older estimates)"
    ],
    [
     "Treblinka",
     "About 925,000",
     "Not known",
     "750,000 to 900,000"
    ],
    [
     "Majdanek",
     "About 59,000",
     "About 78,000",
     "95,000 to 130,000 with its other camps, 360,000 (1948), 1.5 million (1944)"
    ],
    [
     "Auschwitz",
     "About 1 million",
     "About 1.1 million",
     "4 million (Soviet commission, 1945), 2.5 to 3 million (Höss, 1946)"
    ]
   ]
  },
  "The first figures given after the war were often much too high. A Soviet commission put the dead of Auschwitz at four million. At Nuremberg Rudolf Höss spoke of 2.5 million gassed and half a million dead from hunger and disease, and he later said that this was too much. William Shirer, writing in 1960, set these figures beside a much lower one by Gerald Reitlinger and said that the exact number would never be known.",
  "In about 1990 Franciszek Piper of the Auschwitz museum worked through the transport records. He found that at least 1.3 million people were sent to the camp, and that about 1.1 million were killed. They were about 1 million Jews, 70,000 to 75,000 Poles, 21,000 Roma, 15,000 Soviet prisoners of war and 10,000 to 15,000 others. A lower count of this kind corrects the record. It does not cast doubt on the crime.",
  {
   "h": "Trials and aftermath"
  },
  "The first trial took place in Lublin in November 1944, and five men from Majdanek were hanged. Arthur Greiser was hanged in Poznań in 1946. Rudolf Höss was hanged beside his old camp in April 1947. In Kraków that winter forty members of the Auschwitz staff were tried, and 23 were sentenced to death.",
  {
   "gallery": [
    {
     "src": "majdanek-trial-1944.jpg",
     "alt": "A man in uniform stands beside a woman interpreter in a courtroom, before a table of Soviet and Polish officers",
     "caption": "Anton Thernes, an SS officer at Majdanek, stands before the special court in Lublin, late November or early December 1944. It was the first trial of staff from a large Nazi camp.",
     "credit": "unknown photographer, Majdanek Museum",
     "url": "https://commons.wikimedia.org/wiki/File:Majdanek_-_Anton_Thernes_(1944).jpg"
    }
   ]
  },
  "Others never stood before a court. Odilo Globocnik and Irmfried Eberl killed themselves in custody. Partisans had shot Christian Wirth and Franz Reichleitner in 1944. Josef Mengele lived in South America until he drowned in 1979. Gustav Wagner was found in Brazil, which refused to hand him over.",
  "West German courts took up the cases late. Trials of men from Chelmno, Belzec, Treblinka and Sobibor were held in the 1960s. At Frankfurt the prosecutor Fritz Bauer brought 22 men from Auschwitz to trial in December 1963, and six received life sentences. Franz Stangl, tracked down in Brazil, was sentenced to life in 1970 and died in prison six months later. Hermine Braunsteiner, a guard at Majdanek, had become a housewife in New York. She was sent back to Germany and sentenced to life in 1981.",
  "The last important case was that of John Demjanjuk, a guard at Sobibor. In 2011 a court in Munich found him guilty as an accessory to murder, because he had been part of the staff of a place that existed only to kill. He died before his appeal was heard.",
  "Memorials and museums stand today at all six sites. The names of most of the people who were killed there are known only in part, and the museums are still collecting them.",
  {
   "events": [
    "auschwitz-trial"
   ]
  }
 ],
 "sources": [
  "camp-overview",
  "camp-numbers",
  "camp-chelmno",
  "camp-reinhard",
  "camp-belzec",
  "camp-sobibor",
  "camp-sobibor-uprising",
  "camp-treblinka",
  "camp-treblinka-museum",
  "camp-treblinka-nwm",
  "camp-majdanek-dates",
  "camp-majdanek-admin",
  "camp-majdanek-victims",
  "camp-auschwitz",
  "camp-auschwitz-dates",
  "camp-auschwitz-gas",
  "camp-auschwitz-number",
  "camp-auschwitz-mutiny",
  "camp-auschwitz-revolt",
  "camp-auschwitz-reports",
  "camp-hoss-affidavit",
  "camp-hofle",
  "camp-stone",
  "camp-estimates",
  "camp-sobibor-dig",
  "camp-korczak",
  "ushmm-gerstein",
  "ushmm-1944",
  "camp-wiki-chelmno-trials",
  "camp-wiki-belzec",
  "camp-wiki-sobibor-trial",
  "camp-wiki-treblinka-trials",
  "camp-wiki-majdanek-trials",
  "camp-wiki-frankfurt",
  "camp-wiki-krakow",
  "camp-shirer",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapters 21, 23, 32 to 34, 39, 43 and 44",
   "publisher": "Martin Gilbert"
  }
 ],
 "uncertain": "Every total here is an estimate, and the table shows where they differ. The historian Yitzhak Arad's figure for Sobibor counts only the trains he could trace. The accounts also differ on how many people escaped in the uprisings and how many lived. The date when Gottlieb Hering took over Belzec is given as June or August 1942. Most sentences in the later trials, the railway fares, and details such as the false station and the farmhouses rest on Wikipedia or on general histories, and were not checked against court or railway records."
},
{
  id: "wannsee-conference-account", title: "The Wannsee Conference: who was there and what became of them", era: "ww2", topic: "The Wannsee Conference",
  intro: "Fifteen officials met for about ninety minutes in a lakeside villa to organize the murder of Europe's Jews. Three of them were hanged. Three others lived into the 1980s.",
  five: {
    who: "Reinhard Heydrich, Adolf Eichmann and 13 other officials of the SS, the Nazi Party and the ministries.",
    when: "20 January 1942, from about noon to two o'clock.",
    what: "They met in a villa at Wannsee in Berlin to organize the murder of Europe's Jews. The killing had already begun.",
    why: "Heydrich wanted the ministries to work with the SS, and to accept that the SS was in charge.",
    after: "Three of the fifteen were hanged, and others served short sentences or none. One copy of the minutes survived and was used in a later trial at Nuremberg." },
  photo: { src: "wannsee-villa-1916.jpg", alt: "A long white villa of three floors seen across a lawn, with a curved path leading up to it between bare tree trunks",
    caption: "The villa in 1916, when it was a private house. The SS owned it by the time of the conference.",
    credit: "unknown photographer, Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Villa_Marlier_und_Garten_1916.jpg" },
  faces: { "Müller": "heinrich-muller", "Hofmann": "otto-hofmann" },
  body: [
    "The meeting took place on 20 January 1942. It began at about noon and was probably over by two o'clock. Reinhard Heydrich, head of the Reich Security Main Office of the SS, had called it and led it.",
    "It did not decide on the genocide. Mass shootings had been going on in the occupied Soviet Union since the summer of 1941. Heydrich wanted the ministries to work with the SS, and to accept that the SS was in charge.",
    { events: ["babyn-yar", "wannsee"] },
    { h: "Where it was held" },
    "The address was Am Großen Wannsee 56-58, in the suburb of Wannsee on the south-western edge of Berlin. The house is a large villa above the lake. It was built as a private home, later belonged to an industrialist, and was used by the SS as a guest house. The meeting was probably held in the former dining room.",
    "Heydrich had first invited the officials for 9 December 1941. He postponed the meeting after Pearl Harbor and the Soviet counterattack at Moscow. Since 1992 the villa has been a memorial and museum, the House of the Wannsee Conference.",
    { h: "What was said" },
    "The minutes list more than 11 million Jews to be included, country by country. The list covers neutral states and Britain as well as lands under German control. Those able to work were to be sent east in labour columns to build roads, where \"a large portion will undoubtedly drop out through natural reduction\". Any who survived were to be given \"suitable treatment\".",
    { gallery: [{ src: "auschwitz-ramp-truck-1944.jpg", alt: "Uniformed SS men and an open truck stand on a platform, with long lines of people waiting beside the railway track",
      caption: "Jews from Carpathian Ruthenia, then part of Hungary, during a selection at Auschwitz-Birkenau, May 1944, more than two years after the conference. Hungary was one of the countries listed in the minutes.",
      credit: "Bernhard Walter or Ernst Hofmann, SS, from the Auschwitz Album, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Jews_from_Subcarpathian_Rus_undergo_a_selection_on_the_ramp_at_Auschwitz-Birkenau.jpg" }] },
    "Nobody is recorded as objecting. Josef Bühler asked for the Jews of occupied Poland to be dealt with as quickly as possible. Erich Neumann wanted Jewish workers in war industries kept until they could be replaced. Otto Hofmann and Wilhelm Stuckart spoke in favour of forced sterilization for people of part-Jewish descent.",
    "The minutes use cover words such as \"evacuation\". At his trial in 1961 Adolf Eichmann admitted that means of extermination had been discussed, and that he had left this out of the record on Heydrich's orders.",
    { gallery: [{ src: "eichmann-trial.jpg", alt: "Adolf Eichmann, wearing headphones, writes at a desk inside a glass booth, with police guards beside him", caption: "Adolf Eichmann takes notes in the glass booth at his trial in Jerusalem, 29 May 1961. His lawyer, Robert Servatius, sits in front with headphones.", credit: "Israel Government Press Office", url: "https://commons.wikimedia.org/wiki/File:Adolf_Eichmann_takes_notes_during_his_trial_USHMM_65268.jpg" }] },
    { h: "The SS and police: six men" },
    { table: [
      ["Name", "Rank and office in January 1942", "What became of him"],
      ["Reinhard Heydrich", "SS-Obergruppenführer. Head of the Reich Security Main Office. Led the meeting.", "Attacked in Prague by Czechoslovak agents. Died of his wounds on 4 June 1942."],
      ["Heinrich Müller", "SS-Gruppenführer. Head of the Gestapo.", "Last seen in Berlin at the start of May 1945. Probably died there, but this has never been proved."],
      ["Otto Hofmann", "SS-Gruppenführer. Head of the SS Race and Settlement Main Office.", "Sentenced to 25 years at Nuremberg in March 1948. Released in April 1954. Died on 31 December 1982."],
      ["Karl Eberhard Schöngarth", "SS-Oberführer. Commander of the Security Police in occupied Poland.", "Sentenced to death by a British court for the murder of a captured Allied airman. Hanged on 16 May 1946."],
      ["Adolf Eichmann", "SS-Obersturmbannführer. Head of the Gestapo's office for Jewish affairs. Prepared the minutes.", "Fled to Argentina. Seized by Israeli agents in 1960, tried in Jerusalem and hanged in 1962."],
      ["Rudolf Lange", "SS-Sturmbannführer. Commander of the Security Police in Latvia.", "Died in the battle for Posen (Poznań) in February 1945, in combat or by suicide."]
    ] },
    { h: "The Nazi Party and the ministries: nine men" },
    { table: [
      ["Name", "Rank and office in January 1942", "What became of him"],
      ["Alfred Meyer", "Gauleiter. State secretary in the Ministry for the Occupied Eastern Territories.", "Killed himself in the spring of 1945. His body was found by the River Weser."],
      ["Georg Leibbrandt", "Department head in the same ministry.", "Held until 1949. A case against him was dropped in August 1950. Died on 16 June 1982."],
      ["Wilhelm Stuckart", "State secretary in the Interior Ministry. Also an SS-Brigadeführer.", "Convicted at Nuremberg in April 1949 and freed for time already served. Died in a car crash on 15 November 1953."],
      ["Erich Neumann", "State secretary in the Office of the Four Year Plan. Also an SS-Oberführer.", "Interned, then released in 1948 because of poor health. Never charged. Died on 23 March 1951."],
      ["Roland Freisler", "State secretary in the Justice Ministry.", "Became president of the People's Court in August 1942. Killed in an American air raid on Berlin on 3 February 1945."],
      ["Josef Bühler", "State secretary in the government of occupied Poland.", "Sentenced to death by a Polish court. Hanged in Kraków on 22 August 1948."],
      ["Martin Luther", "Undersecretary in the Foreign Office.", "Sent to the Sachsenhausen camp in 1943 after plotting against his minister. Freed in April 1945 and died in Berlin that May."],
      ["Gerhard Klopfer", "Senior official in the Nazi Party Chancellery. Also an SS-Oberführer.", "Classed as a minor offender in 1949. Practised law again from 1956. A later case was closed in 1962. Died on 29 January 1987, the last of the fifteen."],
      ["Friedrich Wilhelm Kritzinger", "Senior official in the Reich Chancellery.", "Arrested twice and released because of illness. Never tried. Died on 25 April 1947."]
    ] },
    { h: "The secretary" },
    "The minutes do not say that anyone else was in the room. Research on the records of later trials has shown that Eichmann's typist, Ingeburg Werlemann, took notes at the meeting. She was questioned as a witness between 1962 and 1970 and was never prosecuted. She died in 2010.",
    { h: "How many answered for it?" },
    "Five of the fifteen were dead by the middle of May 1945, and Müller had vanished. The other nine were all held at some point by the Allies or, in Eichmann's case, by Israel. Three were hanged: Schöngarth, Bühler and Eichmann. Hofmann and Stuckart were convicted at Nuremberg and served only a few years.",
    "The conference itself played a part in only some of these cases. It was a central charge against Bühler and it figured in the cases of Stuckart and Eichmann. Schöngarth was hanged for killing one airman, not for his part in murdering Jews.",
    "Kritzinger was the only one to show remorse. He told his American questioner that he had been ashamed of German policy during the war.",
    { events: ["nuremberg-opens", "subsequent-trials"] },
    { h: "How the minutes were found" },
    "Thirty copies were made. Only number 16 is known to survive, the one sent to Martin Luther at the Foreign Office. American investigators found it in the ministry's captured files after the main Nuremberg trial had ended, and used it in the later trial of government officials."
  ],
  uncertain: "Müller's death was registered in Berlin, but no body has been identified for certain. Sources disagree on whether Lange was killed or shot himself. Meyer's death is usually dated 11 April 1945. The German Historical Museum gives 1948 for Neumann's death, but the Deutsche Biographie and the standard book on the participants give 1951. Accounts differ on how far Hofmann's sentence was cut before his release, and on whether the minutes were found in December 1946 or March 1947. After the war the participants claimed that killing had not been mentioned, which Eichmann's testimony contradicts. Many exact dates and SS ranks here rest on Wikipedia.",
  sources: ["yv-wannsee-minutes", "wannsee-minutes", "jasch-participants", "ghwk-fates", "ghwk-secretary", "ushmm-wannsee", "lemo-wannsee", "bpb-wannsee", "jta-wannsee", "db-neumann", "wiki-wannsee"]
},
{
  id: "mussolini-downfall-account", title: "The downfall of Mussolini: a detailed account", era: "ww2", topic: "The downfall of Mussolini",
  photo: { src: "mussolini-downfall.jpg", alt: "Mussolini and Hitler sit side by side in the back of an open car, both in uniform",
    caption: "Mussolini and Hitler in Munich, about June 1940, days after Italy entered the war. Three years later his own party voted against him.",
    credit: "Eva Braun's albums, U.S. National Archives", url: "https://commons.wikimedia.org/wiki/File:Hitler_and_Mussolini_June_1940.jpg" },
  intro: "His own party voted against him, his king had him arrested, and Hitler brought him back as a puppet. Partisans shot him two days before Hitler died.",
  five: {
    who: "Benito Mussolini, Dino Grandi and the Grand Council, King Victor Emmanuel III, Hitler, and the Italian partisans.",
    when: "July 1943 to 29 April 1945.",
    what: "Mussolini was voted down, dismissed and arrested. Hitler freed him to lead a puppet state, and partisans shot him in the last days of the war.",
    why: "Italy was losing the war, and both his own party and the king wanted him gone. In 1945 the resistance chose to kill him rather than let the Allies take him.",
    after: "Italians voted to end the monarchy in June 1946. Neo-Fascists still hold rallies at his grave in Predappio." },
  body: [
    "Benito Mussolini had governed Italy since October 1922. He fell twice. The first time, in July 1943, he lost his office in a single day and hardly anyone defended him. The second time, in April 1945, he lost his life.",
    { events: ["march-on-rome", "ethiopia"] },
    { h: "A war going wrong" },
    "Mussolini took Italy into the war on 10 June 1940, when France was already beaten. By the spring of 1943 Italy was close to defeat. Its last forces in North Africa surrendered at Tunis in May. On the night of 9 to 10 July the Allies landed in Sicily.",
    "On 19 July Mussolini met Hitler near Feltre in northern Italy. His generals wanted him to say that Italy could not go on. Hitler did most of the talking, and Mussolini did not say it. During the meeting news arrived that American bombers had struck Rome for the first time. They aimed at rail yards and airfields, but the bombs also killed many civilians. One Italian account puts the dead at about 3,000.",
    { events: ["el-alamein", "italy-surrenders"] },
    { h: "Two plots at once" },
    "Two groups now wanted him gone. King Victor Emmanuel III, his court and the army command were preparing to replace him. Inside the Fascist Party, Dino Grandi, a former foreign minister, wrote a motion asking the king to take back command of the armed forces. Galeazzo Ciano, who was Mussolini's son-in-law and had been his foreign minister until February, supported it.",
    { h: "The night of the Grand Council" },
    "The Grand Council of Fascism met at Palazzo Venezia in Rome at about 5 p.m. on 24 July. The meeting ran into the early hours of 25 July. Grandi's motion passed by 19 votes to 8. Ciano voted for it, and so did Marshal Emilio De Bono, one of the four men who had led the March on Rome.",
    "In law the vote was only advice to the king, and Mussolini went to work the next morning as usual. Several of those who voted for the motion do not seem to have understood where it would lead.",
    { h: "Arrested at the king's door" },
    "At about 5 p.m. on 25 July Mussolini went to see the king at Villa Savoia. The king told him that he was dismissed and that Marshal Pietro Badoglio would replace him. As he left, military police took him into custody. They told him that it was for his own protection.",
    "The radio gave the news at 10:45 that night. It ended with Badoglio's words, \"The war continues.\" Crowds filled the streets, tore off Fascist badges and pulled down the party's emblems. Two days later the new government dissolved the Fascist Party. It also banned other parties and put down demonstrations, and about 83 people were killed.",
    { events: ["fall-of-mussolini"] },
    { h: "Prisoner and armistice" },
    "Mussolini was moved from place to place to hide him from the Germans: the island of Ponza, then La Maddalena off Sardinia, and at last the Hotel Campo Imperatore, high on the Gran Sasso in the Apennines.",
    "Badoglio told Germany that Italy would fight on, and secretly made terms with the Allies. The armistice was signed on 3 September and announced on 8 September. The king and Badoglio fled south to Brindisi and left the army without clear orders. German troops, who had been moving into Italy since July, seized the north and centre of the country, including Rome.",
    { h: "The raid on the Gran Sasso" },
    "Hitler had ordered a search for Mussolini. On 12 September 1943 German gliders landed beside the hotel. The guards gave up within minutes without a fight. An Italian general had been forced to come along so that they would not shoot. At the foot of the mountain a second German force took the cable car station, and two Italians were killed there.",
    "Mussolini was flown out in a small, overloaded plane. He went on to Vienna and Munich, and met Hitler in East Prussia on 14 September.",
    { table: [
      ["Man", "What he did", "What was said afterwards"],
      ["General Kurt Student", "Commanded the German paratroopers and approved the plan.", "He would not correct the public story when Mors asked him to."],
      ["Major Harald Mors", "Planned the raid, by most recent accounts, and led the force at the cable car station.", "He was little known for decades."],
      ["Otto Skorzeny", "Flew in one of the gliders with a small group of SS men, and left in the plane with Mussolini.", "Nazi propaganda gave him the credit, and his own memoirs repeated it."]
    ] },
    { events: ["gran-sasso-raid"] },
    { h: "Hitler's puppet at Salò" },
    "On 18 September Mussolini announced a new Fascist state on Munich radio. The Italian Social Republic was set up within days. It is often called the Salò Republic, after a town on Lake Garda where some of its offices were. It claimed all of Italy but ruled only where the Germans allowed it, and German officials and the SS watched over Mussolini himself.",
    "Its first work was revenge. In January 1944 a court in Verona tried the 19 men who had voted for Grandi's motion. Only six were in custody. Five of them, among them Ciano and De Bono, were shot on 11 January. Grandi was sentenced to death too, but he had already escaped abroad. Ciano's wife Edda, Mussolini's daughter, tried to buy his life with his diaries, and Hitler refused.",
    "The republic also took part in the Holocaust. On 30 November 1943 it ordered the Italian police to arrest Jews and take their property. Germany deported 8,564 Jews from Italy and from lands Italy had occupied, and 1,009 came back. Many others were hidden or warned, and more than 40,000 Jews in Italy survived.",
    { events: ["verona-trial"] },
    { h: "The last three days" },
    { table: [
      ["Date in 1945", "What happened"],
      ["25 April", "Partisans called a general rising in the north. In Milan, Cardinal Alfredo Schuster brought Mussolini together with leaders of the resistance. They offered only unconditional surrender. He walked out, promised an answer and drove to Como instead."],
      ["26 April", "He went up the west side of Lake Como with other Fascist leaders. His mistress, Clara Petacci, followed him."],
      ["27 April", "Partisans of the 52nd Garibaldi Brigade stopped a German convoy near Dongo. They let the Germans go on if the Italians were handed over. Mussolini was found in a truck, wearing a German coat and helmet."],
      ["28 April", "At about 4:10 p.m. he and Petacci were shot at the gate of a villa in Giulino di Mezzegra. Other captured Fascists were shot at Dongo."],
      ["29 April", "Their bodies were left in Piazzale Loreto in Milan."]
    ] },
    "The resistance leaders in Milan had decided to kill him rather than let the Allies take him. They sent Walter Audisio, a Communist partisan who used the name Colonel Valerio. Luigi Longo, a senior Communist commander, gave him the order. There had been no trial. No one had sentenced Petacci, and why she was shot is still argued over.",
    { h: "Piazzale Loreto" },
    "The square was chosen on purpose. In August 1944 Fascists under German orders had shot 15 partisans and left their bodies there. On 29 April 1945 a large crowd kicked and spat on the dead. The bodies of Mussolini, Petacci and several others were then hung by the feet from the frame of a half-built petrol station. American officers had them taken down that afternoon.",
    "Hitler heard that Mussolini was dead on 29 April. He killed himself the next day. He had already decided to die, and to have his body burned. Alan Bullock and William L. Shirer thought that the news strengthened his resolve. Hugh Trevor-Roper doubted that it did.",
    { events: ["mussolini-killed", "berlin"] },
    { h: "What came after" },
    "Mussolini was buried in an unmarked grave in Milan. At Easter 1946 young Fascists dug up the body and stole it. The police found it that August, and the government hid it in a monastery for eleven years. In 1957 it was given to his family and buried in his home town, Predappio. Neo-Fascists still hold rallies there.",
    "The king paid a price as well. He had given Mussolini power in 1922, and removing him in 1943 did not wipe that out. In June 1946 Italians voted to end the monarchy."
  ],
  uncertain: "Who fired the shots on 28 April 1945 is disputed. Audisio always said that he did, and a private account by Aldo Lampredi, who was with him, largely agrees. At least a dozen other names have been put forward, without proof that most historians accept. Longo and others gave different versions of who made the decision. For the Gran Sasso raid, a U.S. Army history and The National WWII Museum name Skorzeny as its leader, while other accounts credit Mors and the paratroopers. Sources also differ on the number of gliders that reached the hotel and on how many people the bombing of Rome killed. Many details here, such as clock times, the 83 deaths under Badoglio and the story of the burial, rest mainly on Wikipedia.",
  sources: ["wwii-italy", "ushmm-italy", "arsof-eiche", "wfn-oak", "history-duce-final", "history-duce-falls", "ilpost-mussolini", "ilpost-rome", "wiki-25-luglio", "wiki-gran-sasso", "wiki-rsi", "wiki-verona", "wiki-holocaust-italy", "wiki-mussolini-death"]
},
{
  id: "making-of-nuremberg", title: "The Nuremberg trials: a detailed account", era: "trials", topic: "The Nuremberg trials",
  intro: "How the victors of 1945 chose a courtroom over a firing squad, what they proved there, and what happened to each of the accused.",
  five: {
    who: "Judges and prosecutors from the United States, Britain, France and the Soviet Union, and 22 accused leaders of Nazi Germany.",
    when: "20 November 1945 to 1 October 1946. Twelve more trials followed until April 1949.",
    what: "An international court tried them for planning a war, for the way it was fought and for the murder of civilians.",
    why: "The Allies had promised in 1943 to punish atrocities. Robert H. Jackson wanted a real trial with a public record, rather than executions without one.",
    after: "Twelve were sentenced to death, seven to prison, and three were acquitted. The idea that a leader can answer for mass murder now stands behind the International Criminal Court." },
  photo: { src: "nuremberg-dock.jpg", alt: "The accused sit in two rows in the dock, with military police standing behind them",
    caption: "The accused in the dock at Nuremberg, 1945 or 1946.",
    credit: "Ray D'Addario, US National Archives, 540127", url: "https://commons.wikimedia.org/wiki/File:Nuremberg_Trials._Looking_down_on_defendants_dock,_circa_1945-1946._-_NARA_-_540127.jpg" },
  body: [
    "On 20 November 1945, in a repaired courthouse in a ruined German city, 21 men sat down in the dock. They had run the foreign policy, armies, police, economy and propaganda of Nazi Germany. Over the next ten months they were tried for planning a war, for the way it was fought, and for the murder of civilians on a scale that had no legal name when it began.",
    "Hitler, Himmler and Goebbels were not there. All three had killed themselves in the last weeks of the war or just after it.",
    { h: "Why hold a trial at all?" },
    "In the Moscow Declaration of 1943, Roosevelt, Churchill and Stalin promised to punish those guilty of atrocities. How to do so was left open. Churchill at first favoured executing the top leaders without trial. After the First World War the Allies had tried to hold Germans to account and had largely failed.",
    "The American view won. President Truman appointed Robert H. Jackson, a justice of the U.S. Supreme Court, as chief prosecutor in the spring of 1945. Jackson wanted a real trial with a public record that later generations could not wave away.",
    "On 8 August 1945 the United States, Britain, France and the Soviet Union signed the London Agreement. The charter attached to it set up the International Military Tribunal and defined what it could punish:",
    { list: [
      "Crimes against peace: planning, starting or waging a war of aggression.",
      "War crimes: breaking the laws of war, for example by murdering prisoners, killing hostages or plundering occupied land.",
      "Crimes against humanity: murder, extermination, enslavement, deportation and persecution of civilians."
    ] },
    "The charter also closed two familiar escape routes. Holding high office was no protection. Acting under orders was not a defence either, although it could be weighed when deciding a sentence.",
    { events: ["moscow-declaration", "potsdam", "london-charter"] },
    { h: "Why Nuremberg?" },
    "The choice was mostly practical. The Palace of Justice was only lightly damaged, was large enough for four delegations, and had a prison next door. Nuremberg was also the city of the Nazi rallies and the 1935 race laws. That gave the place a meaning nobody missed, but it was not the deciding reason.",
    { gallery: [{ src: "nuremberg/prison-guards.jpg", alt: "American soldiers stand at the cell doors along both sides of a long prison corridor", caption: "American guards watch the cells of the accused in the prison beside the Palace of Justice, November 1945.", credit: "US National Archives, by way of the US Holocaust Memorial Museum", url: "https://matthewrozellbooks.com/blogs/teaching-history-matters/nuremberg-80-years-on" }] },
    "Builders knocked out a wall and raised the ceiling to double the size of the main courtroom. There was space for 250 reporters.",
    "It was also an early test of simultaneous interpretation. Everyone wore headphones and could choose the original speech or English, French, German or Russian. A yellow light told speakers to slow down, and a red one told them to stop.",
    { h: "The court" },
    "Each of the four powers supplied one judge and one alternate. The alternates took part in the discussions but had no vote. Sir Geoffrey Lawrence of Britain presided.",
    { table: [
      ["Country", "Judge", "Alternate", "Chief prosecutor"],
      ["Britain", "Sir Geoffrey Lawrence (president)", "Norman Birkett", "Sir Hartley Shawcross"],
      ["United States", "Francis Biddle", "John J. Parker", "Robert H. Jackson"],
      ["France", "Henri Donnedieu de Vabres", "Robert Falco", "François de Menthon, then Auguste Champetier de Ribes"],
      ["Soviet Union", "Iona Nikitchenko", "Alexander Volchkov", "Roman Rudenko"]
    ] },
    { h: "The accused and the charges" },
    "The indictment named 24 men. Robert Ley, head of the German Labour Front, killed himself in his cell before the trial. The industrialist Gustav Krupp was too old and ill to be tried. Martin Bormann could not be found and was tried in his absence. That left 22 to be judged, 21 of them in the dock.",
    "There were four counts. Count One was a common plan, or conspiracy. Count Two was crimes against peace, Count Three war crimes and Count Four crimes against humanity. The prosecution also asked the court to declare six groups criminal, among them the SS, the Gestapo and the army high command.",
    "On 21 November the defendants were asked to plead. All said they were not guilty. Hess simply said \"No\", and the president had it entered as not guilty. Ernst Kaltenbrunner was absent and pleaded later.",
    { events: ["indictment", "nuremberg-opens"] },
    { h: "The prosecution case" },
    "Jackson opened that same day with a speech of about three and a half hours. He called the decision of four victorious nations to submit their enemies to the law \"one of the most significant tributes that Power has ever paid to Reason\".",
    "He then built his case on paper. His staff screened about 100,000 captured German documents and used about 4,000. They included minutes of Hitler's war conferences, orders to shoot prisoners, and a speech in which Himmler called the destruction of the Jews a glorious page in German history.",
    { h: "The film" },
    "On 29 November the lights went down and the court watched Nazi Concentration Camps, an hour of footage taken by Allied troops as they reached the camps. A Soviet film later showed Majdanek and Auschwitz.",
    { h: "The witnesses" },
    "The prosecution called 33 witnesses. Three stand out.",
    "Otto Ohlendorf, who had commanded one of the mobile killing units, said calmly that his men had murdered about 90,000 people in a year.",
    "Marie-Claude Vaillant-Couturier, a member of the French Resistance, testified on 28 January 1946. She had been sent to Auschwitz with 230 French women. Only 49 came home.",
    "Rudolf Höss, the commandant of Auschwitz, was in fact called by the defence, in April 1946. He described the selections and the gas chambers in detail. It was some of the most damaging testimony of the whole trial.",
    { gallery: [{ src: "auschwitz-ramp-1944.jpg", alt: "A crowd of men, women and children stands beside a freight train, with an SS man in the middle and prisoners in striped uniforms at the left",
      caption: "A selection of Jews from Hungary on the ramp at Auschwitz-Birkenau, May 1944. Höss described selections like this one to the court.",
      credit: "Bernhard Walter or Ernst Hofmann, SS, from the Auschwitz Album, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Selection_on_the_ramp_at_Auschwitz-Birkenau,_1944_(Auschwitz_Album)_2.jpg" }] },
    { h: "The Holocaust in court" },
    "The murder of the Jews was not the centre of the case. The prosecutors, the Americans above all, put aggressive war first. Even so, the evidence set out the genocide in public for the first time. An SS officer, Wilhelm Höttl, swore that Adolf Eichmann had told him six million Jews had been killed, and the judgment repeated that figure.",
    "One record this court never saw was the minutes of the Wannsee Conference, where 15 officials had met in January 1942 to organize the murder of Europe's Jews. American investigators found the only surviving copy after the main trial had ended, and used it in the later trial of government officials.",
    { events: ["wannsee", "babyn-yar", "ghetto-uprising", "auschwitz-liberated"] },
    { h: "The defence" },
    "The defendants had German lawyers, mostly of their own choice, and time to answer. The defence called 61 witnesses, and 19 of the accused took the stand themselves. Their arguments came back to the same few points: they had only followed orders, they had not known, Hitler alone had decided, and the crimes they were charged with had not been crimes at the time.",
    "Göring was the most combative. He dominated the dock, defended the regime and fenced with Jackson in cross-examination. Albert Speer took the opposite path and accepted a share of responsibility, while presenting himself as a technician who had not known the worst. Later historians have taken that claim apart.",
    "Dönitz had an unusual defence. His lawyer obtained a statement from the American admiral Chester Nimitz that the United States had also waged unrestricted submarine warfare, in the Pacific. The judges did not base Dönitz's sentence on his breaches of submarine law.",
    { h: "The Katyn affair" },
    "The indictment blamed Germany for shooting 11,000 Polish officers in the Katyn Forest. The Soviet secret police had in fact killed them in 1940. In July 1946 German officers testified against the charge, and it began to fall apart in open court. The chapter of the judgment on war crimes does not mention Katyn. The court never said why.",
    { events: ["katyn"] },
    { h: "The judgment" },
    "The hearings ended on 31 August 1946 and the judges withdrew for nearly a month. The French judge wanted to drop the conspiracy charge altogether. They settled on a compromise: conspiracy would apply only to planning aggressive war, not to war crimes or crimes against humanity.",
    "The judgment was read on 30 September and 1 October. Its best-known line answers the claim that only states can break international law: \"Crimes against international law are committed by men, not by abstract entities.\"",
    "The leadership of the Nazi Party, the SS, and the Gestapo together with the SD were declared criminal organizations. Only members who had known what was being done, or taken part, were covered. The SA, the cabinet and the army high command were not declared criminal, though the judges condemned many of the generals in plain words.",
    { h: "The verdict on each man" },
    "Counts: 1 conspiracy, 2 crimes against peace, 3 war crimes, 4 crimes against humanity.",
    { table: [
      ["Defendant", "Guilty on", "Sentence", "What the judges found"],
      ["Hermann Göring, air force chief", "1, 2, 3, 4", "Death", "The driving force behind the war after Hitler. He directed slave labour and the persecution of Jews. His guilt was \"unique in its enormity\"."],
      ["Rudolf Hess, deputy party leader", "1, 2", "Life", "Backed the preparations for war. Not linked closely enough to war crimes."],
      ["Joachim von Ribbentrop, foreign minister", "1, 2, 3, 4", "Death", "Used diplomacy to prepare invasions and helped with the deportation of Jews."],
      ["Wilhelm Keitel, armed forces chief", "1, 2, 3, 4", "Death", "Signed the war plans and the orders behind mass killings of prisoners and hostages."],
      ["Ernst Kaltenbrunner, security chief", "3, 4", "Death", "Ran the office in charge of the Gestapo and knew of its crimes."],
      ["Alfred Rosenberg, minister for the occupied east", "1, 2, 3, 4", "Death", "Organized plunder and forced labour, and helped to plan the attack on Norway."],
      ["Hans Frank, governor of occupied Poland", "3, 4", "Death", "Ruled by terror and starvation, and took part in the murder of at least three million Jews."],
      ["Wilhelm Frick, interior minister", "2, 3, 4", "Death", "Wrote and signed the laws that persecuted Jews, and knew of the killing of the sick."],
      ["Julius Streicher, publisher of Der Stürmer", "4", "Death", "Called for the extermination of Jews in print while knowing that it was happening."],
      ["Walther Funk, economics minister", "2, 3, 4", "Life", "His bank took in valuables stolen from camp victims. Not a leading figure, which counted in his favour."],
      ["Hjalmar Schacht, former economics minister", "None", "Acquitted", "Rearmament was not a crime in itself, and it was not proved that he knew of the plans for war."],
      ["Karl Dönitz, navy chief", "2, 3", "10 years", "Waged aggressive war and broke the rules of submarine warfare, though his sentence was not based on the submarine breaches."],
      ["Erich Raeder, navy chief until 1943", "1, 2, 3", "Life", "Planned the invasion of Norway and passed on an order to kill captured commandos."],
      ["Baldur von Schirach, governor of Vienna", "4", "20 years", "Took part in deporting Vienna's Jews, knowing what they faced."],
      ["Fritz Sauckel, head of forced labour", "3, 4", "Death", "Responsible for bringing millions of forced workers to Germany."],
      ["Alfred Jodl, chief of operations", "1, 2, 3, 4", "Death", "Helped to plan the invasions and signed criminal orders."],
      ["Franz von Papen, former vice-chancellor", "None", "Acquitted", "His scheming in Austria was not a crime under the charter."],
      ["Arthur Seyss-Inquart, governor of the Netherlands", "2, 3, 4", "Death", "Had hostages shot, sent 500,000 people to forced labour, and helped to deport 120,000 Jews."],
      ["Albert Speer, armaments minister", "3, 4", "20 years", "Used slave labour. His late sabotage of Hitler's scorched-earth orders counted in his favour."],
      ["Konstantin von Neurath, former foreign minister", "1, 2, 3, 4", "15 years", "Advised on the early expansion, and oversaw repression in the Czech lands."],
      ["Hans Fritzsche, radio propagandist", "None", "Acquitted", "Too junior to have joined in planning, and not shown to have called for atrocities."],
      ["Martin Bormann, party secretary", "3, 4", "Death", "Tried in his absence. He was already dead, though nobody knew it for certain."]
    ] },
    "The Soviet judge dissented. He thought that the three acquittals were wrong, that Hess should have been sentenced to death, and that the cabinet and high command should have been declared criminal.",
    { events: ["nuremberg-verdicts"] },
    { h: "Executions and prison" },
    "Göring poisoned himself on the night of 15 October, hours before he was due to hang. How he got the poison has never been settled. The other ten were hanged in the prison gymnasium early on 16 October 1946. Their ashes were scattered in a river so that no grave could become a shrine.",
    "The US Army photographed the bodies of all eleven men. The pictures below show the ten who were hanged, then Göring.",
    { gallery: [
      { src: "nuremberg/ribbentrop.jpg", alt: "The body of Joachim von Ribbentrop lying on a coffin", caption: "Joachim von Ribbentrop, foreign minister.", credit: "US Army, 16 October 1946", url: "https://commons.wikimedia.org/wiki/File:Dead_joachimribbentrop.jpg" },
      { src: "nuremberg/keitel.jpg", alt: "The body of Wilhelm Keitel lying on a coffin", caption: "Wilhelm Keitel, chief of the armed forces high command.", credit: "US Army, 16 October 1946", url: "https://commons.wikimedia.org/wiki/File:Dead_wilhelmkeitel.jpg" },
      { src: "nuremberg/kaltenbrunner.jpg", alt: "The body of Ernst Kaltenbrunner lying on a coffin", caption: "Ernst Kaltenbrunner, head of the Reich Security Main Office.", credit: "US Army, 16 October 1946", url: "https://commons.wikimedia.org/wiki/File:Dead_ernstkaltenbrunner.jpg" },
      { src: "nuremberg/rosenberg.jpg", alt: "The body of Alfred Rosenberg lying on a coffin", caption: "Alfred Rosenberg, minister for the occupied eastern territories.", credit: "US Army, 16 October 1946", url: "https://commons.wikimedia.org/wiki/File:Dead_alfredrosenberg.jpg" },
      { src: "nuremberg/frank.jpg", alt: "The body of Hans Frank lying on a coffin", caption: "Hans Frank, governor general of occupied Poland.", credit: "US Army, 16 October 1946", url: "https://commons.wikimedia.org/wiki/File:Dead_hansfrank.jpg" },
      { src: "nuremberg/frick.jpg", alt: "The body of Wilhelm Frick lying on a coffin", caption: "Wilhelm Frick, interior minister.", credit: "US Army, 16 October 1946", url: "https://commons.wikimedia.org/wiki/File:Dead_wilhelmfrick.jpg" },
      { src: "nuremberg/streicher.jpg", alt: "The body of Julius Streicher lying on a coffin", caption: "Julius Streicher, publisher of Der Stürmer.", credit: "US Army, 16 October 1946", url: "https://commons.wikimedia.org/wiki/File:Dead_Julius_Streicher.jpg" },
      { src: "nuremberg/sauckel.jpg", alt: "The body of Fritz Sauckel lying on a coffin", caption: "Fritz Sauckel, head of the forced labour programme.", credit: "US Army, 16 October 1946", url: "https://commons.wikimedia.org/wiki/File:Dead_Fritz_Sauckel.jpg" },
      { src: "nuremberg/jodl.jpg", alt: "The body of Alfred Jodl lying on a coffin", caption: "Alfred Jodl, chief of the operations staff.", credit: "US Army, 16 October 1946", url: "https://commons.wikimedia.org/wiki/File:Dead_alfredjodl.jpg" },
      { src: "nuremberg/seyss-inquart.jpg", alt: "The body of Arthur Seyss-Inquart lying on a coffin", caption: "Arthur Seyss-Inquart, Reich commissioner for the occupied Netherlands.", credit: "US Army, 16 October 1946", url: "https://commons.wikimedia.org/wiki/File:Dead_arthurseyssinquart.jpg" },
      { src: "nuremberg/goring.jpg", alt: "The body of Hermann Göring", caption: "Hermann Göring, head of the air force. He took poison hours before he was due to hang.", credit: "US Army, 16 October 1946", url: "https://commons.wikimedia.org/wiki/File:Goering-corpse.jpg" }
    ] },
    "The seven with prison terms were moved to Spandau in Berlin in July 1947. Neurath, Raeder and Funk were let out early because of ill health, in 1954, 1955 and 1957. Dönitz served his full term and left in 1956. Speer and Schirach left in 1966. Hess stayed on as the only prisoner until he killed himself in 1987, aged 93.",
    { events: ["nuremberg-executions"] },
    { h: "The twelve trials that followed" },
    "From December 1946 to April 1949, American judges in the same courthouse tried 177 more people. They convicted 142. Of 24 death sentences, 13 were carried out.",
    { table: [
      ["Trial", "Who was tried", "Verdict"],
      ["1. Doctors", "Physicians who ran experiments and the killing of the sick", "August 1947"],
      ["2. Milch", "Erhard Milch, air force field marshal", "April 1947"],
      ["3. Judges", "Judges and justice officials", "December 1947"],
      ["4. Pohl", "SS men who ran the camp economy", "November 1947"],
      ["5. Flick", "Industrialist Friedrich Flick and his directors", "December 1947"],
      ["6. IG Farben", "Directors of the chemical company", "July 1948"],
      ["7. Hostages", "Generals who served in the Balkans", "February 1948"],
      ["8. RuSHA", "Officials of the SS race and resettlement programmes", "March 1948"],
      ["9. Einsatzgruppen", "Commanders of the mobile killing units", "April 1948"],
      ["10. Krupp", "Directors of the arms company", "July 1948"],
      ["11. Ministries", "Senior civil servants and diplomats", "April 1949"],
      ["12. High Command", "Senior military commanders", "October 1948"]
    ] },
    "The Doctors' Trial left a lasting mark on medicine. Its verdict set out ten rules for experiments on people, now called the Nuremberg Code. The first begins with the voluntary consent of the person.",
    "In the Einsatzgruppen trial all 22 men who were judged were convicted and 14 were sentenced to death. Four were hanged, in 1951, Ohlendorf among them. The rest of those convicted were out of prison by 1958. As the Cold War set in, the Western powers needed West Germany as an ally, and the will to punish faded.",
    { events: ["subsequent-trials", "tokyo-trial"] },
    { h: "Was it fair?" },
    "People argued about this at the time and still do. The strongest objections are these:",
    { list: [
      "The winners judged the losers. Allied acts, such as the bombing of cities, were not examined.",
      "The Soviet Union, which had joined in dividing Poland and had carried out the Katyn killings, supplied a judge and prosecutors.",
      "Waging aggressive war had been condemned in treaties, but nobody had been told that individuals could hang for it.",
      "There was no right of appeal."
    ] },
    "On the other side, the accused had lawyers, saw the evidence and could speak at length. The court threw out part of the prosecution's case, treated each man separately and set three free. Nobody was convicted on the conspiracy charge alone. In a poll of Germans in October 1946, 79 percent of those who had heard the judgment thought the trial had been fair.",
    { h: "What it left behind" },
    "On 11 December 1946 the United Nations General Assembly unanimously affirmed the principles of the Nuremberg charter and judgment. In 1950 the UN's International Law Commission wrote them out as a formal list.",
    "Then the Cold War froze progress for more than forty years. The next international criminal court of this kind was created in 1993, for the wars in the former Yugoslavia. A tribunal for Rwanda followed, and then the permanent International Criminal Court in The Hague. All of them rest on the idea tested in Courtroom 600: that a person who orders mass murder can be made to answer for it, whatever office they hold."
  ],
  sources: ["imt-judgment", "imt-sentences", "imt-charter", "imt-organizations", "imt-dissent", "imt-lawcharter", "imt-conspiracy", "imt-warcrimes", "imt-opening", "imt-vaillant", "jackson-report", "ushmm-imt", "ushmm-evidence", "ushmm-courtroom", "ushmm-trials", "ushmm-code", "ushmm-einsatz", "wwii-legacy", "wwii-nuremberg", "wwii-jackson", "nmb-choice", "nmb-judges", "nmb-verdicts", "harvard-imt", "pbs-judges", "msu-katyn", "wiki-spandau", "wiki-subsequent", "un-principles"],
  uncertain: "Sources differ on some details. Records put the end of the hearings at 31 August or 1 September 1946. The U.S. Holocaust Memorial Museum says the bodies were cremated at Dachau, while the Nuremberg trials museum says Munich. The Spandau dates and the list of the twelve trials' dates come from Wikipedia and should be confirmed elsewhere.",
  note: "These points come from general knowledge and have no citation yet: Göring's manner in court, historians' view of Speer's claims, how central the Holocaust was to the prosecution case, and the later courts for Rwanda and in The Hague."
},
{
  id: "shirer-third-reich", title: "The Rise and Fall of the Third Reich: what the press said", era: "trials",
  intro: "In 1960 a former radio correspondent published a history of Nazi Germany that sold more than a million copies. Newspapers praised it, many historians did not, and West Germany's chancellor attacked it.",
  five: {
    who: "William L. Shirer, a former radio correspondent in Berlin, and the reviewers and historians who judged his book.",
    when: "Published in New York on 17 October 1960. The German edition followed in the autumn of 1961.",
    what: "The Rise and Fall of the Third Reich, a history of Nazi Germany, sold more than a million copies in the United States in its first year.",
    why: "The capture of the German government's secret files in 1945 persuaded Shirer to write it. Critics objected above all to his claim that Nazism was a logical continuation of German history.",
    after: "It won the National Book Award and angered West Germany's chancellor. It is still widely read, though historians have mostly rejected its main thesis." },
  photo: { src: "shirer-1940.jpg", alt: "William Shirer sits outdoors at a typewriter beside another reporter",
    caption: "William Shirer, left, reports on the French surrender at Compiègne, 22 June 1940. William Kerker of NBC is beside him.",
    credit: "Attributed to a German army photographer named Jäger", url: "https://commons.wikimedia.org/wiki/File:William_Shirer_at_Compi%C3%A8gne_France_1940_06_22.jpg" },
  body: [
    "William L. Shirer's The Rise and Fall of the Third Reich was published in New York on 17 October 1960. It ran to about 1,250 pages. For many readers it was, and still is, their way into the history of the war. This page follows what newspapers, magazines and historians said about it.",
    { h: "The reporter who was there" },
    "Shirer covered the Nazi Party rally at Nuremberg in 1934. In 1937 Edward R. Murrow recruited him for CBS. He was in Vienna when Germany annexed Austria in March 1938, and flew to London to broadcast the first uncensored account. He reported from wartime Berlin until December 1940, when he left after learning that the Gestapo was building a spying case against him. In 1945 he went back to cover the Nuremberg trials.",
    "His job at CBS ended in 1947, and during the McCarthy years he was blacklisted. The Associated Press recalled that he later called his time out of work \"the best thing that happened to me\", because it let him finish the book. He drew on his own diaries, smuggled out of Germany, and on German records captured by the Allies.",
    { events: ["anschluss", "invasion-of-poland", "fall-of-france"] },
    { h: "What Shirer said he was doing" },
    "In his foreword Shirer says that having lived in Nazi Germany was not reason enough to write its history. What changed his mind was the capture of the German government's secret files in 1945. \"Never before, I believe, has such a vast treasure fallen into the hands of contemporary historians.\" These are some of the records he describes:",
    { list: [
      "485 tons of Foreign Office papers, found in castles and mines in the Harz Mountains just before they were to be burned.",
      "Sixty thousand files of the German navy, going back to 1868.",
      "The diary of General Franz Halder, chief of the army's General Staff, kept from August 1939 to September 1942. Shirer calls it the most revealing of the German diaries. He also names those of Joseph Goebbels and Alfred Jodl.",
      "Part of the shorthand record of 51 of Hitler's daily war conferences, rescued from charred papers at Berchtesgaden.",
      "The Nuremberg evidence. He collected copies while covering the trial, and later used the 42 published volumes."
    ] },
    "He admits that he had not read it all, and that reporters and diplomats in Berlin had known little of what went on in secret. He also answers those who thought 1960 too early for such a history. The documents were already open, he argues, and a writer who waits loses any personal memory of the time.",
    "He is open about his own feelings. He \"came to loathe\" the dictatorship, but tried \"to be severely objective\" and to give a source for each fact. He also saw the arguments coming: \"My interpretations, I have no doubt, will be disputed by many.\"",
    { events: ["nuremberg-opens"] },
    { h: "What American and British reviewers said" },
    { table: [
      ["Where and when", "Reviewer", "Verdict"],
      ["New York Times Book Review, 16 October 1960", "Hugh Trevor-Roper", "\"A splendid work of scholarship, objective in method, sound in judgment, inescapable in its conclusions.\""],
      ["New York Times, 17 October 1960", "Orville Prescott", "\"One of the most important works of history of our time.\""],
      ["Time, 17 October 1960", "Not named", "Shirer \"brings only modest writing gifts\", but the book \"seizes the reader's interest and holds it to the end\"."],
      ["Detroit Jewish News, 21 October 1960", "Not named", "\"It is a fully-documented book.\" The reviewer thought his view of Hitler as a genius could be challenged."],
      ["Kirkus Reviews, 1960", "Not named", "\"A book not only for reference, but for absorbed reading.\""],
      ["Foreign Affairs, January 1961", "Not named", "\"A serious work of scholarship that reads well despite its length.\""],
      ["International Affairs, April 1961", "Elizabeth Wiskemann", "\"Not sufficiently scholarly nor sufficiently well written to satisfy more academic demands\", though useful as a manual."]
    ] },
    "Trevor-Roper also praised it in London's Sunday Times on 6 November 1960. Alan Bullock, Hitler's biographer, gave a cooler view in the Guardian.",
    { h: "A best-seller" },
    "The first printing was 12,500 copies. More than a million were sold in the United States in the first year. The book was number one on the New York Times non-fiction list for 35 weeks of 1961, and it won that year's National Book Award. The Book of the Month Club took it to a very wide public, and Reader's Digest ran it in instalments.",
    { h: "The case against it" },
    "The fullest attack came from the historian Klaus Epstein in The Review of Politics in April 1961. He listed four main faults:",
    { list: [
      "It had a crude view of German history.",
      "It was unbalanced. The Duke of Windsor affair got far too much space, while occupied Europe and the war economy got too little.",
      "It did not explain how a modern totalitarian state works.",
      "It ignored recent research, above all by German historians."
    ] },
    "The deepest quarrel was over one idea. Shirer wrote that Nazism was \"but a logical continuation of German history\". Epstein called this a rewarming of the wartime tale that German history is \"a one-way road leading from Luther to Hitler\". He later complained that the serious criticism appeared mostly in journals with few readers, while the mass media failed to question the book.",
    { h: "Uproar in West Germany" },
    "The German edition came out in the autumn of 1961. The historian Gavriel Rosenfeld, who studied the reaction, found the reviews almost all hostile. Critics called the book simplistic and years out of date, and some called Shirer a hater of Germans.",
    "The headlines give the flavour. Der Spiegel ran \"Von Luther bis Hitler\" (From Luther to Hitler) on 4 October 1961. Die Zeit followed on 13 October with Paul Sethe's \"William Shirers halbe Wahrheiten\" (William Shirer's Half-Truths). Die Welt's headline on 3 November was \"Fragwürdiger 'Historiker'\" (Questionable \"Historian\").",
    "Chancellor Konrad Adenauer called Shirer a \"German-hater\" and the book \"extremely harmful to German-American relations\". Late in 1961 his government sent American editors and reviewers a 24-page pamphlet of bad reviews. Shirer cancelled a tour of Germany after he was warned that he would probably be sued.",
    "None of this stopped the book. It stayed on the German best-seller list for six months. On 12 November 1961 the New York Times headline was \"Sale of Shirer Book on Rise in Germany\". Golo Mann, who wrote the foreword to the German edition, praised its merits and hinted at serious reservations.",
    { h: "On television" },
    "ABC showed a three-part documentary based on the book on 6, 8 and 9 March 1968. Time told its readers that it used film clips, interviews with former Nazis and Shirer's own commentary.",
    { h: "How it is seen now" },
    "When Shirer died in December 1993, the German historian Hans Mommsen remembered him in the Süddeutsche Zeitung as a \"brilliant observer of German affairs\". In 2011 Time put the book on its list of the 100 best non-fiction books. In 2012 Ron Rosenbaum wrote in Smithsonian Magazine that it \"remains an awe-inspiring achievement\".",
    "Professional historians have stayed cooler. Richard J. Evans called it a \"readable general history of Nazi Germany\" and said that there were good reasons for its success, but that Shirer worked outside the academic mainstream.",
    "So how should you read it today? It is strongest as the work of an eyewitness who then read the captured files. Its claim that German history led straight to Hitler is the part that historians have most often rejected, and sixty years of research have been added since."
  ],
  sources: ["shirer-foreword", "rosenfeld-1994", "rosenfeld-1999", "time-shirer-1960", "djn-shirer", "kirkus-shirer", "fa-shirer", "epstein-shirer", "epstein-apuz", "epstein-apuz-1963", "ifz-shirer", "ap-shirer", "ushmm-shirer", "time-shirer-1968", "time-shirer-2011", "smithsonian-shirer", "srg-shirer", "wiki-shirer-book", "wiki-nyt-1961"],
  uncertain: "Richard J. Evans wrote that professional historians \"universally panned\" the book. The praise from Trevor-Roper, and from Gordon Craig and Geoffrey Barraclough, shows that this goes too far. Accounts also differ on whether Shirer resigned from CBS in 1947 or was forced out.",
  note: "The foreword was read in a typed copy, not checked against a printed book. The original New York Times, Sunday Times, Guardian, International Affairs and West German articles were not read for this page. Their words, dates and headlines come from Rosenfeld's studies, the Munich institute's note and Wikipedia. Adenauer's words are Rosenfeld's English version. The first printing, the Reader's Digest instalments and the 35 weeks at number one rest on Wikipedia only."
},
{
  id: "gilbert-second-world-war", title: "Martin Gilbert's The Second World War: what the press said", era: "ww2",
  intro: "In 1989 Winston Churchill's biographer told the story of the war in date order, with its victims at the centre. Reviewers were moved by it. They disagreed about whether dates alone can explain a war.",
  five: {
    who: "Martin Gilbert, the official biographer of Winston Churchill, and the reviewers of his book.",
    when: "Published in Britain in August 1989 and in the United States that November.",
    what: "The Second World War tells the story of the war in date order, on every front, with its victims at the centre.",
    why: "Gilbert saw himself as \"a narrative chronicler, a slave of the facts\". Reviewers disagreed about whether dates alone can explain a war.",
    after: "The book is still in print and has been translated into at least eight languages. This site cites it on 88 event pages from August 1939 on." },
  photo: { src: "coventry-1941.jpg", alt: "Winston Churchill walks with two men through the roofless ruins of Coventry Cathedral",
    caption: "Winston Churchill in the ruins of Coventry Cathedral, 28 September 1941. Gilbert was his official biographer.",
    credit: "William George Horton, Library of Congress", url: "https://commons.wikimedia.org/wiki/File:Winston_Churchill_at_Coventry_Cathedral_cph.3a18421.jpg" },
  body: [
    "Martin Gilbert's one-volume history of the war came out in Britain in August 1989, fifty years after the war began. The British edition was called simply Second World War. The American edition, published that November, was The Second World War: A Complete History. Both ran to 846 pages.",
    { h: "A chronicler's book" },
    "Gilbert is best known as the official biographer of Winston Churchill. He also wrote a major history of the Holocaust and many historical atlases. He once said that he was content to be \"a narrative chronicler, a slave of the facts\".",
    "This book shows what he meant. It moves through the war by date, and passes from one front to another as events unfold. It opens with the staged attack at Gleiwitz in 1939, whose victim Gilbert treats as the first of the war. The murder of the Jews and the deaths of other civilians are part of the main story, not a separate chapter.",
    { events: ["invasion-of-poland", "auschwitz-liberated", "ve-day", "japan-surrenders"] },
    { h: "What reviewers said" },
    { table: [
      ["Where and when", "Reviewer", "Verdict"],
      ["London Review of Books, 12 October 1989", "Richard Overy", "\"A bleak, desolate evocation of the horrors of war\", but \"not a history of the Second World War in any conventional sense\"."],
      ["Kirkus Reviews, 15 October 1989", "Not named", "An \"engaging narrative style bristling with an astonishing wealth of detail\"."],
      ["Publishers Weekly, November 1989", "Not named", "\"A masterful account of history's most destructive conflict.\""],
      ["New York Times", "Herbert Mitgang", "\"A magisterial work.\""],
      ["New York Times Book Review", "Gordon A. Craig", "It \"brings the losses and the horrors of the war home to us more urgently than a more accented account might do\"."],
      ["Newsweek", "Not named", "A \"flowing narrative\", \"spiced with anecdotal details\" from diaries, memoirs and official documents."],
      ["Sunday Telegraph", "John Keegan", "\"There is indeed a relentless force about chronology when it is used as a tool.\""],
      ["British Sunday press", "Max Hastings", "It leaves \"an overpowering sense of the absolute evil of Nazism\"."]
    ] },
    "Keegan had a rival book out. His own The Second World War was published in September 1989, a month after Gilbert's, and the London Review of Books covered the two together.",
    { h: "The argument about chronology" },
    "Everyone saw the same thing in the book and judged it differently. For Keegan and Craig, the steady march of dates gave it its power. The reader meets the dead day after day, with no theory to soften it.",
    "Overy thought that the method came at too high a price. In his view \"one thing happens after another\", and \"any sense of causality\" is \"simply abandoned\". He also found the prose \"clumsy and cramped\".",
    "The complaint came back ten years later. In 1999 Alex Danchev reviewed a different Gilbert book, the second volume of A History of the Twentieth Century, for Times Higher Education. He called it \"not so much a history as an almanac\" and its author \"enslaved by events\".",
    { h: "How it is seen now" },
    "Gilbert died in February 2015. The Irish Times remembered him as a chronicler who built his story from documents and left readers to judge for themselves. That November the historian Richard J. Evans praised his \"huge appetite for facts\" and called The Holocaust his masterpiece.",
    "The war history is still in print and has been translated into at least eight languages. There is also a revised American edition, which this site cites by page.",
    { h: "How this site uses the book" },
    "Event pages from September 1939 on carry a guide to the chapters of this book that cover the same dates. In December 2026 the dates and figures of events from August 1939 on were compared with the revised American edition of 1991. This was done by searching the text event by event, not by reading it from cover to cover. The book is now cited on 88 event pages, by chapter and page.",
    "Where Gilbert's figure differs from a newer or more specialized source, the page keeps its own figure. The main differences are noted under \"Uncertain or disputed\". Some of his numbers were overtaken by later research, such as his count of the dead at Dresden and at Midway. The book itself is under copyright, so this site cites it and does not reprint it.",
    { h: "Reading it beside Shirer" },
    "Gilbert and William L. Shirer make a useful pair. Shirer has a thesis about why Germany followed Hitler, and critics attacked the thesis. Gilbert mostly leaves the thesis out, and critics attacked the gap. Shirer stays with Germany and its leaders. Gilbert covers every front, and gives much of his space to ordinary people."
  ],
  sources: ["lrb-gilbert", "kirkus-gilbert", "pw-gilbert", "powells-gilbert", "openroad-gilbert", "gilbert-site", "gilbert-2004", "the-gilbert", "yv-gilbert", "irish-gilbert", "evans-gilbert"],
  uncertain: "Sources disagree about where Keegan's review appeared. The cover of the revised American edition and American booksellers say the Sunday Telegraph. Gilbert's website says the Sunday Times, and gives the Sunday Telegraph as the source of Max Hastings's review.",
  note: "The New York Times, Newsweek, Keegan and Hastings reviews were not read in full. Their words are extracts chosen by publishers, booksellers and Gilbert's own website, so they show only praise, and their dates are not given. The comparison with Shirer is this site's own."
},
{
  id: "salisbury-900-days", title: "The 900 Days by Harrison E. Salisbury: what the press said", era: "ww2",
  intro: "In 1969 an American reporter told the story of the siege of Leningrad through the people who lived it. It was a best-seller in the West. In the Soviet Union it was attacked in Pravda and never published.",
  five: {
    who: "Harrison E. Salisbury of the New York Times, the reviewers of his book, and the Soviet press.",
    when: "Published in early 1969, twenty-five years after the siege ended.",
    what: "The 900 Days: The Siege of Leningrad follows the city from the German invasion to the end of the blockade, and on to Stalin's later purge of its leaders.",
    why: "Little had been written about the siege outside the Soviet Union. Critics praised the story of the people, and argued with Salisbury about Stalin.",
    after: "Pravda attacked the book and it was not published in the Soviet Union. Historians later called it unsurpassed for its time, until the Soviet archives began to open." },
  photo: { src: "leningrad-water-1942.jpg", alt: "People in heavy winter coats kneel and bend over a channel in the icy street, dipping pots and buckets into the water",
    caption: "People of Leningrad draw water from a channel in the icy street. A frame from the Soviet documentary \"Leningrad in Combat\", 1942.",
    credit: "Leningrad Newsreel Studio, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B3%D1%80%D0%B0%D0%B4_%D0%B2_%D0%B1%D0%BE%D1%80%D1%8C%D0%B1%D0%B5_(1942)_%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D1%84%D0%B8%D0%BB%D1%8C%D0%BC.webm" },
  body: [
    "Harrison E. Salisbury's The 900 Days: The Siege of Leningrad came out in New York in early 1969. Harper and Row published it, at 635 pages. It is one of the books that Joseph O'Malley, who produced this site, read about the war.",
    { h: "The reporter" },
    "Salisbury went to the Soviet Union for the United Press in 1944 and travelled with the Red Army. From 1949 to 1954 he was the New York Times correspondent in Moscow, where he fought a running battle with the censors. His reports won the Pulitzer Prize in 1955. He was then kept out of the country until 1959.",
    "For the book he used published Soviet works and many interviews with soldiers, officials and artists who had lived through the blockade.",
    { events: ["barbarossa", "leningrad"] },
    { h: "What reviewers said" },
    { table: [
      ["Where and when", "Reviewer", "Verdict"],
      ["Kirkus Reviews", "Not named", "An \"overlong if terrible story\", but \"a hard-hitting book\"."],
      ["Time, 14 February 1969", "Not named", "Mixed. He \"obviously loves Leningrad and its people\", but the event \"occasionally\" seems \"too much for him\"."],
      ["New York Review of Books, 10 April 1969", "A. J. P. Taylor", "\"Certainly the most detailed account of the siege written in a Western language, and also the most moving.\""],
      ["Not given", "C. P. Snow", "\"A nonfiction masterpiece.\""],
      ["The Irish Times, 5 February 2000", "Brian Fallon", "Valuable and densely researched, though the detail sometimes weighs the story down."]
    ] },
    { h: "The argument with A. J. P. Taylor" },
    "Taylor thought that the best part was \"the story of what happened to the people\". He also found too much decoration. He complained that the book was written almost entirely from Soviet sources, and that the Germans outside the city had been forgotten. He read it as an indictment of Stalin, and rejected the idea that Stalin was to blame for the blockade. For Taylor, \"Leningrad was among the greatest of German crimes\".",
    "Salisbury answered in the same magazine on 22 May 1969. Stalin's leadership, he wrote, was \"capricious, often incredibly misdirected\". Stalin had refused to believe that Hitler was going to attack, and his orders had helped to cause the disasters at Leningrad and Kiev.",
    { h: "The Soviet answer" },
    "The book was never published in the Soviet Union. Pravda gave a full page to attacking it. The paper said that it tarnished the heroism of Leningrad and played down the part of the Communist Party in the defense of the city. A Russian edition was printed in the United States.",
    { h: "How it is seen now" },
    "The historian Richard Bidlack, who wrote about the siege after the archives began to open, called the book \"an unsurpassed and comprehensive account of the blockade\" for the years when archives were closed and censorship was strict. In his reading its theme is the love of Leningraders for their city, balanced by the admission that \"not all were brave\", the title of one of its chapters.",
    "Roger Moorhouse called it \"seminal\" in a review of Anna Reid's Leningrad. He noted how few books in English had taken up the subject since.",
    { h: "Nine hundred days, or 872?" },
    "The title is the popular name of the siege. Counted from 8 September 1941 to 27 January 1944 it lasted 872 days, the figure this site uses. Salisbury thought that the blockade may have cost a million and a half lives. The figure on this site, about 800,000 to a million civilians, is lower."
  ],
  sources: ["nyrb-900", "nyrb-900-letter", "time-900", "kirkus-900", "irish-900", "slavic-900", "bidlack-900", "moorhouse-900", "spartacus-salisbury", "ency-salisbury", "wiki-salisbury", "hachette-900"],
  uncertain: "The account of the Pravda attack rests on one website, Spartacus Educational. That the book was banned is confirmed by a second reference work. The Kirkus website dates its review January 1968, a year before the book came out, so no date is given here.",
  note: "C. P. Snow's words come second hand, from an encyclopedia that does not say where they were printed. Leon Gouré reviewed the book in Slavic Review in December 1969, but only the first page is free to see and it was not read. Reviews in Soviet papers were not read either."
},
{
  id: "ziemke-stalingrad-to-berlin", title: "Stalingrad to Berlin by Earl F. Ziemke: what was said about it", era: "ww2",
  intro: "In 1968 the US Army published its own history of how Germany lost the war in the East. Its author had fought as a marine in the Pacific. Historians credit it with widening what Americans knew about the largest front of the war.",
  five: {
    who: "Earl F. Ziemke, a historian working for the US Army, and the historians who judged his book.",
    when: "Published in Washington in 1968. Ziemke signed the preface on 1 September 1966.",
    what: "Stalingrad to Berlin: The German Defeat in the East follows the war from the Soviet counterattack at Stalingrad in November 1942 to the fall of Berlin.",
    why: "Ziemke wanted to show \"how the war was won on the battlefield\". Until then Americans had relied mostly on accounts by Germans.",
    after: "David Glantz, an American specialist on the Soviet army, called it sound and scholarly for its time. Its weak point is that it sees the Soviet side mainly through German records." },
  photo: { src: "reichstag-ruins-1945.jpg", alt: "The wrecked front of the Reichstag building, its columns scarred by shells and the square before it covered with rubble",
    caption: "The ruins of the Reichstag in Berlin, 3 June 1945, a month after the city fell.",
    credit: "Sergeant Hewitt, No 5 Army Film and Photographic Unit, Imperial War Museums, BU 8573", url: "https://commons.wikimedia.org/wiki/File:Ruins_of_the_Reichstag_in_Berlin,_3_June_1945._BU8573.jpg" },
  body: [
    "Stalingrad to Berlin: The German Defeat in the East was published in 1968 by the Office of the Chief of Military History of the US Army. It has 549 pages and cost $4.50. It is one of the books that Joseph O'Malley, who produced this site, read about the war.",
    { h: "The author" },
    "Earl F. Ziemke learned Japanese in the Marine Corps, fought at Peleliu and was wounded at Okinawa. He studied on the G.I. Bill and was an official historian for the army from 1955 to 1967. Then he taught at the University of Georgia until 1993.",
    { h: "What the book does" },
    "The preface says that its purpose is to study one side of the Soviet victory, \"how the war was won on the battlefield\". Ziemke had free use of the captured German records held by the National Archives. He also used the Soviet histories that were beginning to appear.",
    { events: ["stalingrad", "kharkov-1943", "kursk", "bagration", "berlin"] },
    { h: "What historians said" },
    { table: [
      ["Where and when", "Who", "Verdict"],
      ["American Historical Review, December 1968", "Norman Luxenburg", "Not read: the review is behind a paywall."],
      ["Journal of American History, December 1968", "James E. Sutton", "Not read: the review is behind a paywall."],
      ["Paper for a Soviet and American meeting in Moscow, October 1986", "David M. Glantz", "A \"sound and scholarly\" work, \"given the available source material\"."]
    ] },
    "Glantz, then a colonel in the US Army, was explaining why Americans knew so little about the war in the East. He called the book a \"commendable effort\" to correct that. In his view it widened the American picture of the war and \"began to dispel some of the more serious errors\" in German accounts. He also noted that it looks at the war from high up, at the level of strategy and large operations.",
    { h: "Its weak point" },
    "Ziemke wrote when Soviet archives were closed. He often had to describe the Red Army from German files, and readers still name this as the main fault of his work. Later historians, Glantz among them, could use far more Soviet material.",
    { h: "Free to read" },
    "As a work of the US government, the book is in the public domain. The whole text is on the HyperWar website. Ziemke later wrote the volume that comes before it, Moscow to Stalingrad: Decision in the East, with Magna E. Bauer. It was published in 1987.",
    { h: "How this site uses the book" },
    "This site's account of the Battle of Stalingrad cites chapters 3, 4 and 5 of Stalingrad to Berlin and one chapter of Moscow to Stalingrad."
  ],
  sources: ["ziemke-foreword", "glantz-american-perspectives", "ahr-ziemke", "jah-ziemke", "uga-ziemke", "wiki-ziemke", "christos-eastern", "ziemke-encirclement", "ziemke-turning-point", "ziemke-countermarch"],
  note: "No newspaper review of this book was found, so this page is shorter than the others of its kind. The remark about relying on German files comes from a history blog, and is about both of Ziemke's books."
},
{
  id: "bullock-hitler-and-stalin", title: "Hitler and Stalin by Alan Bullock: what the press said", era: "ww2",
  intro: "In 1991 Hitler's first major biographer set his life beside Stalin's, in a book of more than a thousand pages. Many reviewers called it a masterpiece. Others asked whether the two men could be compared at all.",
  five: {
    who: "Alan Bullock, the British historian, and the reviewers of his book.",
    when: "Published in London in 1991 and in the United States on 31 March 1992. A revised paperback followed in 1998.",
    what: "Hitler and Stalin: Parallel Lives tells the two dictators' lives side by side, with chapters that compare them directly.",
    why: "Bullock traced the idea to the 1970s, when he flew into Berlin over the Soviet sector and thought about the irony of how the war had ended.",
    after: "Its judgments were widely praised. Critics said that it offered little new, and that the two men and their countries were too different. His British Academy memoir says that the last word on Hitler was left to Ian Kershaw." },
  photo: { src: "stalin-molotov-treaty-1939.jpg", alt: "Molotov sits at a desk signing a paper while Stalin, Ribbentrop and other men stand behind him",
    caption: "Stalin, in the light tunic, watches Molotov sign the German and Soviet friendship treaty in Moscow, 28 September 1939. Ribbentrop stands beside him. It was Hitler's foreign minister who came: the two dictators never met.",
    credit: "Photographer unknown, US National Archives, 540196", url: "https://commons.wikimedia.org/wiki/File:MolotovRibbentropStalin.jpg" },
  body: [
    "Alan Bullock made his name in 1952 with Hitler: A Study in Tyranny, which sold three million copies. Almost forty years later he came back to Hitler and put Joseph Stalin beside him. It is one of the books that Joseph O'Malley, who produced this site, read about the war.",
    { h: "Two lives, side by side" },
    "Hitler and Stalin: Parallel Lives follows both men from childhood to death. It moves from one to the other, period by period, and stops to compare them. It also has tables of German election results, a count of the dead and a map of the camps.",
    { events: ["hitler-chancellor", "nazi-soviet-pact", "barbarossa"] },
    { h: "What reviewers said" },
    { table: [
      ["Where and when", "Reviewer", "Verdict"],
      ["The Spectator, 22 June 1991", "Andrew Roberts", "His \"judgments are sound on all the famous issues\". The comparison is a \"tour de force\"."],
      ["London Review of Books, September 1991", "Walter Laqueur", "Worth reading for the general reader, but much of it \"has been said many times before\"."],
      ["Kirkus Reviews, 1992", "Not named", "\"A masterpiece\", with \"breathtaking analytical power and narrative sweep\"."],
      ["New York Review of Books, 9 April 1992", "Gordon A. Craig", "Bullock \"has mastered the enormous amount of new material\" and is \"the best of guides\"."],
      ["Christian Science Monitor, 5 May 1992", "Name not seen", "\"He writes history the old-fashioned way - as literature rather than grist for social theory.\""],
      ["Publishers Weekly, November 1993", "Not named", "A \"continually absorbing masterpiece\"."],
      ["Times Literary Supplement", "Paul Johnson", "With less description it might have been \"a more valuable and certainly less unwieldy book\"."],
      ["Washington Post Book World", "Ronald Spector", "\"New insights and cogent analysis in every chapter.\""]
    ] },
    { h: "Can the two be compared?" },
    "This was the real argument. Laqueur accepted that what Bullock said about Stalin was \"correct in all essential details\". But he did not think that the chapters on Stalin helped anyone to understand Hitler. \"Both were great villains, but not in the same way.\"",
    "Craig found the comparison convincing. The two men were alike in tactical skill, in self-love and in cruelty. What set them apart was temperament. In his reading Stalin knew better than Hitler when to stop.",
    "Roberts wanted more on how the two regimes \"needed and copied one another\".",
    { h: "How it is seen now" },
    "The British Academy's memoir of Bullock says that adding Stalin gave the book its \"valuable comparative dimension\". It adds that Bullock left the more definitive account of Hitler to Ian Kershaw, whose two volumes came out in 1998 and 2000."
  ],
  sources: ["spectator-bullock", "lrb-bullock", "kirkus-bullock", "nyrb-bullock", "csm-bullock", "pw-bullock", "ency-bullock", "ba-bullock", "wiki-bullock-book"],
  note: "The Times Literary Supplement and Washington Post reviews were not read. Their words come from an encyclopedia entry on Bullock, which gives no dates. Michiko Kakutani in the New York Times and Fritz Stern in Foreign Affairs also reviewed the book, and those reviews were not read."
},
{
  id: "deste-patton", title: "Patton: A Genius for War by Carlo D'Este: what the press said", era: "ww2",
  intro: "In 1995 a retired American officer published a life of George Patton of almost a thousand pages. He had found a religious, well-read man behind the swagger. Most reviewers were won over, though one called the book plodding and another disliked its title.",
  five: {
    who: "Carlo D'Este, a retired lieutenant colonel of the US Army, and the reviewers of his book.",
    when: "Published in November 1995, fifty years after Patton's death.",
    what: "Patton: A Genius for War is a full life of the general. About half of it covers the years before the Second World War.",
    why: "D'Este said that \"no one had shown how Patton's early life had shaped his career\".",
    after: "It was praised as a major biography. In 2011 he won the Pritzker award for lifetime achievement in military writing." },
  photo: { src: "patton-brolo-1943.jpg", alt: "Patton, in a helmet with three stars, leans on the hood of a vehicle and talks with an officer beside a road sign to Messina",
    caption: "George Patton talks with Lieutenant Colonel Lyle Bernard near Brolo, Sicily, 1943. The sign points to Messina.",
    credit: "US Army Signal Corps, National Archives", url: "https://commons.wikimedia.org/wiki/File:Patton_speaking_with_Lt._Col._Lyle_Bernard,_at_Brolo,_circa_1943.jpg" },
  body: [
    "Carlo D'Este's Patton: A Genius for War was published by HarperCollins in November 1995 and runs to 977 pages. In Britain it was called A Genius for War: A Life of General George S. Patton. It is one of the books that Joseph O'Malley, who produced this site, read about the war.",
    { h: "An officer writes about an officer" },
    "D'Este served in the US Army from 1958 to 1978, with two tours in Vietnam. His first book was about Normandy, and others followed on Sicily and on Anzio and Rome. So he knew Patton's battles before he turned to the man.",
    "He used Patton's papers at the Library of Congress, and a family memoir by Patton's daughter Ruth Ellen that had never been published.",
    { h: "Two Pattons" },
    "On C-SPAN's Booknotes in January 1996, D'Este spoke of \"two Pattons\". One was the tough guy whom the public knew. The other was \"the intellectual Patton, whom very few people saw\". He also argued that Patton had dyslexia without knowing it, and that a low opinion of himself drove him on.",
    { events: ["kasserine", "arracourt", "bulge"] },
    { h: "What reviewers said" },
    { table: [
      ["Where and when", "Reviewer", "Verdict"],
      ["Kirkus Reviews, 15 October 1995", "Not named", "\"Plodding\", and \"ponderous in size\"."],
      ["Publishers Weekly, 30 October 1995", "Not named", "\"A major biography of a major American military figure.\""],
      ["Wall Street Journal, 8 December 1995", "Mark Yost", "It \"gives us a new understanding of this great and troubled man\"."],
      ["New York Times Book Review, 10 December 1995", "Alistair Horne", "\"Excellent research\" that reveals \"a deeply religious and well-read romantic\"."],
      ["The Spectator, 16 December 1995", "John Keegan", "\"A bad title for a good book.\""],
      ["London Review of Books, 8 February 1996", "Michael Howard", "Most interesting where it shows that Patton's boldness did not come naturally."],
      ["The Irish Times, 12 October 1996", "Brian Fallon", "Patton was \"not at all the mindless fire eater of the legend\", but even an enthusiast \"may think twice\" about so long a book."],
      ["Dallas Morning News", "Calvin L. Christman", "\"Biography at its very best.\""]
    ] },
    { h: "Was he a genius?" },
    "Keegan doubted it, and did not quite believe D'Este's reading of Patton's character. He suspected \"something deeper and more dangerous\" in the man. What he admired was something else: \"a magnificent portrait of the American army as an institution\".",
    "Howard was struck by the idea that Patton had made himself brave by force of will. He also took up an old question, whether commanding an army was as high as Patton could have gone. D'Este, he wrote, \"questions the verdict but does not reverse it\".",
    { h: "The film and the man" },
    "For many people Patton is George C. Scott in the film. Alistair Horne thought that the book set a very different man beside that picture, one who cared deeply about his soldiers.",
    { h: "After the book" },
    "D'Este went on to write lives of Dwight Eisenhower and of Winston Churchill at war. He died on Cape Cod in November 2020."
  ],
  sources: ["kirkus-deste", "pw-deste", "ency-deste", "spectator-deste", "lrb-deste", "irish-deste", "powells-deste", "booknotes-deste", "osprey-deste", "wiki-deste", "pritzker-deste"],
  note: "The New York Times, Wall Street Journal and Dallas Morning News reviews were not read in full. Their words are extracts from an encyclopedia entry and from a bookseller."
},
{
  id: "flashpoints-before-1914", title: "Flashpoints: the crises that nearly started the war", era: "road", topic: "Flashpoints before 1914",
  intro: "Between 1898 and early 1914 the great powers came close to war again and again. Each time they stepped back, and each time it became harder.",
  five: {
    who: "The great powers of Europe, the Ottoman Empire and the Balkan states.",
    when: "1898 to early 1914.",
    what: "Seven crises, from Fashoda to the Liman von Sanders affair, brought the powers close to war or set off smaller wars.",
    why: "They were rivals for colonies in Africa, for shares of the weakening Ottoman Empire and for influence in the Balkans.",
    after: "Each settlement left someone less willing to give way. Alliances hardened, and in 1914 the next crisis was not contained." },
  photo: { src: "panther-1902.jpg", alt: "A small white warship with two funnels and two masts lies at anchor", caption: "The German gunboat Panther. Its arrival at Agadir in July 1911 set off a European crisis.", credit: "Arthur Renard, 1902", url: "https://commons.wikimedia.org/wiki/File:SMS_Panther_(1901).jpg" },
  body: [
    "The war of 1914 is often told as a sudden fall from a peaceful summer. People at the time knew better. For sixteen years Europe had lived through one alarm after another, in Africa, in the Balkans and at the Turkish Straits.",
    { h: "The crises at a glance" },
    { table: [
      ["When", "Crisis", "Who faced whom", "How it ended"],
      ["1898", "Fashoda", "Britain and France", "France withdrew"],
      ["1905 to 1906", "First Moroccan Crisis", "Germany and France", "A conference backed France"],
      ["1908 to 1909", "Bosnia", "Austria-Hungary and Russia", "Russia gave way"],
      ["1911", "Agadir", "Germany and France, with Britain", "Germany took land in Africa and gave up Morocco"],
      ["1911 to 1912", "Libya", "Italy and the Ottoman Empire", "Italy won"],
      ["1912 to 1913", "Balkan Wars", "The Balkan states, the Ottomans, then each other", "Serbia doubled in size"],
      ["1913 to 1914", "Liman von Sanders", "Russia and Germany", "A compromise"]
    ] },
    { h: "Africa: rivals become friends" },
    "At Fashoda, Britain and France nearly fought over a mud fort on the Nile. France backed down and learned from it. By 1904 the two had settled their quarrels over colonies.",
    "Germany tried to break this new friendship by challenging France in Morocco, first in 1905 and again in 1911, when it sent the gunboat Panther to Agadir. Both times the pressure pushed Britain and France closer. By 1912 their generals and admirals were planning together.",
    { events: ["fashoda", "triple-entente", "first-moroccan-crisis", "agadir-crisis"] },
    { h: "The Ottoman Empire: everyone wants a share" },
    "The Young Turk Revolution of 1908 alarmed the neighbours, since a reformed empire might want its lost provinces back. Austria-Hungary took Bosnia for good that autumn. Russia had to swallow it, because it was still weak after its defeat by Japan, and swore that it would not happen again.",
    "Italy's attack on Libya in 1911 showed the Balkan states that the Ottomans could be beaten. They struck a year later. Each war made the next one easier to start.",
    { events: ["young-turks", "bosnian-crisis", "italo-turkish-war", "balkan-wars"] },
    { h: "The last alarm" },
    "In December 1913 Russia learned that a German general would command the troops at Constantinople. Its ministers discussed war in January 1914. The quarrel was settled by giving him a promotion. Five months later came Sarajevo.",
    { events: ["liman-crisis", "sarajevo"] },
    { h: "Why was 1914 different?" },
    { list: [
      "Those who had given way before felt that they could not do it again. That was true of Russia after Bosnia and of Germany after Agadir.",
      "Alliances had hardened. France was more ready to back Russia, and Germany feared losing Austria-Hungary, its only strong ally.",
      "Armies were larger and their plans faster. Russia's army was growing, and German generals said that war was better now than later.",
      "Success bred confidence. Diplomats had always found a way out, so many expected another one."
    ] },
    { events: ["ultimatum", "russian-mobilization", "invasion-of-belgium", "declarations-of-war"] }
  ],
  sources: ["wiki-fashoda", "we-morocco", "online-balkan", "mf-liman", "online-sazonov", "wiki-young-turks", "wiki-italo-turkish", "ou-july"],
  uncertain: "It is easy to see these crises as steps towards war. They can also be read the other way, as proof that war could be avoided until people chose not to avoid it. Historians have argued for both views."
},
{
  id: "world-at-war-1914-1918", title: "A world at war: the fronts beyond the trenches, 1914 to 1918", era: "ww1", topic: "The war beyond the trenches",
  intro: "The war in France and Belgium is the one people remember. Millions also fought in Poland, Serbia, Iraq, Palestine, East Africa and China, and the map of today owes more to them.",
  five: {
    who: "The powers of Europe and their empires, the Ottomans, Japan and Serbia, with soldiers and porters from Africa and Asia.",
    when: "1914 to 1918.",
    what: "The war was also fought in Poland, Serbia, Iraq, Palestine, East Africa and China, at sea and in the air.",
    why: "The powers ruled most of Africa and much of Asia, and they drew their empires in with them.",
    after: "Four empires were gone, new states appeared, and Britain and France ruled more of the Middle East than ever." },
  photo: { src: "allenby-jerusalem-1917.jpg", alt: "Officers walk through a crowd of soldiers and townspeople towards an old city gate with a clock tower", caption: "Edmund Allenby enters Jerusalem on foot through the Jaffa Gate, 11 December 1917.", credit: "Underwood & Underwood", url: "https://commons.wikimedia.org/wiki/File:Allenby_enters_Jerusalem_1917.jpg" },
  body: [
    "It was called the Great War, and later the World War, for good reason. The powers of Europe ruled most of Africa and much of Asia, and they drew their empires in with them.",
    { h: "The Eastern Front: space instead of trenches" },
    "The front in the east was too long to be sealed with trenches. Armies broke through, ran out of supplies and fell back again. Russia lost Poland in 1915, nearly broke Austria-Hungary in 1916, and collapsed in 1917.",
    { events: ["tannenberg", "gorlice-tarnow", "brusilov", "romania-ww1", "brest-litovsk"] },
    { h: "Serbia: the country where it began" },
    "Serbia threw back the first Austro-Hungarian attacks. In October 1915 three armies came at once. The survivors crossed the Albanian mountains in the snow and came back three years later.",
    { events: ["war-on-serbia", "serbia-1915"] },
    { h: "The Ottoman Empire" },
    "The Ottomans held Gallipoli and took a whole British force at Kut. Then their luck ran out. Britain took Baghdad and Jerusalem in 1917, and an Arab army under Faisal rode with it to Damascus. Behind the front, the government destroyed its own Armenian population.",
    "Britain made three promises about the same lands, to the Arabs, to the French and to the Zionist movement. The quarrels that followed have never been settled.",
    { events: ["ottoman-entry", "armenian-genocide", "gallipoli", "kut", "sykes-picot", "arab-revolt", "balfour-declaration", "jerusalem-1917", "megiddo"] },
    { h: "Africa and Asia" },
    "Japan took Germany's base in China within three months and then pressed China for more. In East Africa a small German-led force stayed in the field until after the Armistice. The people who suffered most there were porters and villagers whose names nobody wrote down.",
    { events: ["tsingtao", "twenty-one-demands", "east-africa"] },
    { h: "At sea and in the air" },
    "Britain ruled the surface of the oceans after the Falklands. Its blockade starved Germany slowly. Germany tried to do the same with submarines, and almost managed it in April 1917, until convoys turned the tide. Airships and bombers brought the war to British cities.",
    { events: ["coronel-falklands", "blockade", "jutland", "convoys-1917", "air-raids-ww1"] },
    { h: "1917 and 1918: armies break" },
    "In 1917 the French army mutinied, the Italians were routed at Caporetto and Russia left the war. In 1918 it was the turn of the other side. Bulgaria gave up in September, the Ottomans in October and Austria-Hungary on 3 November. That same day German sailors in Kiel rose in revolt.",
    { events: ["nivelle-mutinies", "caporetto", "vittorio-veneto", "kiel-mutiny", "armistice"] },
    { h: "What it left behind" },
    { list: [
      "Four empires were gone: the Russian, German, Austro-Hungarian and Ottoman.",
      "New states appeared from Finland to Yugoslavia, most of them with angry minorities inside their borders.",
      "Britain and France ruled more of the Middle East than ever, under the name of League of Nations mandates.",
      "Japan had grown strong in China, and soldiers from India and Africa came home asking what they had fought for."
    ] },
    { events: ["scapa-flow", "versailles", "lausanne"] }
  ],
  sources: ["wiki-gorlice", "wiki-serbian-campaign", "wiki-kut", "nz-arab-revolt", "avalon-sykes", "wiki-tsingtao", "wiki-east-africa", "wiki-convoys-ww1", "online-vittorio", "lemo-kiel"],
  note: "This page gathers events that have their own sources. Many of them were compared with Wikipedia only, and their pages say so."
},
{
  id: "peace-that-nearly-held", title: "Washington, Rapallo and Locarno: the peace that nearly held", era: "peace", topic: "The peace that nearly held",
  intro: "The 1920s were more than a pause between two wars. For a few years diplomats cut navies, settled borders and won Nobel Prizes. Then the money ran out.",
  five: {
    who: "Diplomats such as Charles Evans Hughes, Gustav Stresemann, Aristide Briand and Austen Chamberlain.",
    when: "1921 to 1929.",
    what: "Treaties at Washington, Rapallo, Lausanne and Locarno cut navies, settled borders and brought Germany back among the powers.",
    why: "Nobody had been satisfied in 1919. A naval race was unaffordable, and after the Ruhr both France and Germany had had enough.",
    after: "The crash of 1929 ended the loans that held it together. Japan kept its grievance, the eastern borders stayed open, and nobody acted when Hitler broke the Locarno treaty in 1936." },
  photo: { src: "locarno-1925.jpg", alt: "A group of men in dark coats, some holding top hats, stands on steps in a garden", caption: "The signers of the Locarno Treaties at Downing Street in London, 1 December 1925.", credit: "Agence Rol, Bibliothèque nationale de France", url: "https://commons.wikimedia.org/wiki/File:1-12-25,_Londres,_les_signataires_de_l%27accord_de_Locarno_%C3%A0_Downing_Street_(CNews)_-_btv1b53155725g.jpg" },
  body: [
    "In 1919 nobody was satisfied. Germany hated the peace, France did not trust it, Italy and Japan wanted more, Russia had not been invited, and the United States refused to join the League of Nations it had proposed.",
    { h: "Washington: ships are scrapped" },
    "The first success came at sea. In November 1921 Charles Evans Hughes told the astonished delegates in Washington exactly which battleships the United States would scrap, and which ones he thought the others should. They agreed on a ratio of 5 to 5 to 3 for the United States, Britain and Japan.",
    "It saved a fortune and calmed the Pacific for ten years. It also left Japanese officers with a grievance that they did not forget.",
    { events: ["washington-conference"] },
    { h: "Rapallo: the outcasts find each other" },
    "In April 1922 Germany and Soviet Russia left a conference at Genoa for an afternoon and signed their own treaty at Rapallo. It frightened the West more than it needed to. But it gave the two armies a way to work together out of sight, and it showed what might happen if Germany were left outside.",
    { events: ["rapallo", "ruhr-hyperinflation"] },
    { h: "Lausanne: a peace made twice" },
    "In Turkey the losers of 1918 refused their treaty and won a better one by fighting. For the people moved by force between Greece and Turkey it was a disaster. For other governments it was a lesson, though not the one the diplomats had hoped for.",
    { events: ["lausanne"] },
    { h: "Locarno: a new spirit" },
    "After the disaster in the Ruhr in 1923 both sides had had enough. American loans steadied Germany. Then Gustav Stresemann offered France the thing it wanted most, a German promise to accept the border in the west.",
    "At Locarno in October 1925 he, Aristide Briand and Austen Chamberlain talked as equals, partly on a boat on the lake. Germany joined the League a year later. In 1928 more than a dozen nations signed a pact that outlawed war altogether.",
    { events: ["dawes-plan", "locarno", "league-of-nations", "kellogg-briand"] },
    { h: "Why did it fail?" },
    { list: [
      "The gap in the east. Germany accepted its western border and pointedly not the one with Poland. That told everyone which borders were still open.",
      "Borrowed money. Germany paid its debts with American loans. When the loans stopped after the crash of 1929, so did the good will.",
      "No one to enforce it. The treaties depended on Britain and Italy acting. When Hitler marched into the Rhineland in 1936, neither did.",
      "A few men. Stresemann died in October 1929 and Briand in 1932. Those who came after them believed in it less."
    ] },
    { events: ["great-depression", "mukden", "hitler-chancellor", "rhineland"] }
  ],
  sources: ["state-naval-conference", "lemo-rapallo", "avalon-rapallo", "wiki-lausanne", "uk-locarno", "state-dawes", "state-kellogg"],
  uncertain: "Some historians see the 1920s as a real chance that the Depression destroyed. Others think that the settlement was hollow from the start. The section on why it failed is this site's own summary of that debate."
},
{
  id: "secret-war", title: "The secret war: codebreakers, deceivers and spies", era: "ww2", topic: "The secret war",
  intro: "Some of the war's most important work was done with pencils, radio sets and lies. Much of it stayed secret for thirty years or more.",
  five: {
    who: "Codebreakers such as Marian Rejewski and Alan Turing, the double agent Joan Pujol, and Soviet spies such as Richard Sorge and Klaus Fuchs.",
    when: "From 1914 to 1945. Much of it stayed secret for thirty years or more.",
    what: "They read enemy messages, spread false plans and stole secrets, those of the atomic bomb among them.",
    why: "Intelligence let the Allies use their strength in the right place, and showed them whether their lies were believed.",
    after: "It did not win the war by itself, but it helped convoys to escape, and it helped at Midway and in Normandy. The Soviet Union gained secrets of the bomb." },
  photo: { src: "colossus-1943.jpg", alt: "Two women work at a wall-sized machine covered in switches, plugs and valves, with paper tape running over wheels", caption: "The Colossus computer in use at Bletchley Park, with Dorothy Du Boisson and Elsie Booker.", credit: "British government photograph, The National Archives", url: "https://commons.wikimedia.org/wiki/File:Colossus.jpg" },
  body: [
    "Intelligence did not win the war by itself. Soldiers and workers did that. But it let the Allies use their strength in the right place, and it cost their enemies a great deal of theirs.",
    { h: "It began in the first war" },
    "In 1914 a few teachers and naval officers in Room 40 of the Admiralty started to read German signals. Their greatest prize was the Zimmermann Telegram. Their successors moved to Bletchley Park in 1939.",
    { events: ["room-40", "zimmermann"] },
    { h: "Enigma: a Polish gift" },
    "German forces trusted the Enigma machine, whose settings could be arranged in more ways than anyone could ever test. Polish mathematicians broke it anyway. In July 1939, with war weeks away, they told the British and French how.",
    "At Bletchley Park, Alan Turing and thousands of others turned that start into a factory of secrets. In January 1940 they read their first wartime messages. Reading the naval signals helped convoys to escape the submarines, except for most of 1942, when a new cipher shut the Allies out and losses soared.",
    { events: ["ultra", "battle-of-the-atlantic"] },
    { h: "The Pacific: Purple and the naval code" },
    "The Americans read Japan's diplomatic cipher before Pearl Harbor, but the diplomats had not been told about the attack. In 1942 the US Navy could read enough of a naval code to be waiting at the Coral Sea and at Midway.",
    { events: ["pearl-harbor", "coral-sea", "midway"] },
    { h: "Deception: the art of the lie" },
    "The British caught almost every German agent in the country and made many of them work for the other side. That gave them a way to put stories straight on Hitler's desk. In 1943 a dead man with false letters pointed to Greece. In 1944 a whole army that did not exist pointed to Calais.",
    "The codebreakers closed the circle. By reading German messages, the Allies could see whether their lies were believed.",
    { events: ["mincemeat", "fortitude", "d-day"] },
    { h: "Richard Sorge: the spy who was not believed" },
    "In Tokyo, Richard Sorge drank with the German ambassador and radioed his secrets to Moscow. Stalin ignored his warning of the German invasion in June 1941. He was caught that October, just after he had sent his most useful report, that Japan would not attack Russia.",
    { events: ["barbarossa", "sorge-arrest", "moscow-1941"] },
    { h: "The atomic spies: allies spying on allies" },
    "The most serious leak came from inside the greatest secret of all. Klaus Fuchs, Theodore Hall and David Greenglass passed information from Los Alamos to the Soviet Union. When Truman hinted at the new weapon at Potsdam, Stalin already knew.",
    { events: ["manhattan-project", "atomic-spies", "potsdam"] },
    { h: "Who was who" },
    { table: [
      ["Person", "Worked for", "Known for"],
      ["Marian Rejewski", "Poland", "Solved the wiring of Enigma"],
      ["Alan Turing", "Britain", "The bombe and the naval Enigma"],
      ["Tommy Flowers", "Britain", "Colossus"],
      ["Joan Pujol", "Britain", "Garbo, the double agent"],
      ["Richard Sorge", "Soviet Union", "The spy ring in Tokyo"],
      ["Klaus Fuchs", "Soviet Union", "The plutonium bomb"]
    ] }
  ],
  sources: ["wiki-room-40", "gchq-pyry", "febreaks", "iwm-turing", "nsa-purple", "wiki-colossus", "wwii-mincemeat", "iwm-fortitude", "wiki-double-cross", "nippon-sorge", "osti-espionage", "fbi-atom-spy"],
  uncertain: "Secret work attracts legends. Claims that one spy or one machine decided the war should be read with care, and so should any exact number of months or lives saved."
},
{
  id: "paying-for-war", title: "Paying for war: bonds, rations, Lend-Lease and the Marshall Plan", era: "ww2", topic: "Paying for war",
  intro: "Both world wars were contests of factories, farms and credit as much as of armies. How each war was paid for shaped the peace that came after it.",
  five: {
    who: "The governments of the warring countries, and the people who paid taxes, bought bonds and lived on rations.",
    when: "1914 to 1951.",
    what: "They paid by taxing, borrowing, printing money or taking from others. The United States lent and gave the most to its allies.",
    why: "Both world wars were contests of factories, farms and credit as much as of armies.",
    after: "Debts and reparations troubled the peace after 1918. After 1945 the Marshall Plan helped Western Europe to recover, and helped to draw the line of the Cold War." },
  photo: { src: "ration-book-1943.jpg", alt: "A small boy in a hat hands over a paper across a counter beside a tin can marked with a V", caption: "A schoolboy uses War Ration Book Two in February 1943. The V on the tin stands for victory.", credit: "Office of War Information, US National Archives 535567", url: "https://commons.wikimedia.org/wiki/File:%22An_eager_school_boy_gets_his_first_experience_in_using_War_Ration_Book_Two._With_many_parents_engaged_in_war_work,_chil_-_NARA_-_535567.jpg" },
  body: [
    "A government at war has four ways to pay. It can tax, borrow, print money or take from others. Every country in both wars used some of each.",
    { h: "The first war: borrowing" },
    "Britain and France borrowed from their own people and then from the United States. The Americans did the same at home with Liberty Bonds. Germany borrowed from its people and expected the losers to pay it back. Germany lost, and the savings of a generation went up in the inflation of 1923.",
    "Germany and Britain also tried to starve each other. The blockade and the submarines showed how much a modern country depends on food from overseas.",
    { events: ["blockade", "convoys-1917", "liberty-bonds"] },
    { h: "Debts and reparations" },
    "After 1918 the Allies owed money to the United States, and Germany owed money to the Allies. For a few years American loans kept it all moving in a circle. The crash of 1929 broke the circle.",
    { events: ["reparations", "ruhr-hyperinflation", "dawes-plan", "great-depression"] },
    { h: "The second war: sharing the burden" },
    "Governments had learned. Britain began food rationing four months into the war and not three years in. The United States rationed tires, sugar, petrol and meat, and sold war bonds to tens of millions of people. The bonds raised money, and they also took spare cash out of the shops so that prices stayed under control.",
    { events: ["rationing-britain", "war-bonds"] },
    { h: "Lend-Lease: no more war debts" },
    "Roosevelt wanted no repeat of the quarrel over debts. Under Lend-Lease the United States gave its allies about $50 billion in goods and asked mainly for cooperation after the war.",
    { events: ["lend-lease"] },
    { h: "The Marshall Plan: paying for peace" },
    "In 1919 the winners had sent the bill to the losers. In 1947 the richest winner offered to pay, and included its former enemies. Western Europe recovered. The Soviet Union kept its half of the continent out, and the offer helped to draw the line of the Cold War.",
    { events: ["marshall-plan"] },
    { h: "The figures side by side" },
    { table: [
      ["Programme", "Years", "Amount in dollars of the time"],
      ["Liberty and Victory Loans", "1917 to 1919", "About 21 billion"],
      ["US war bonds", "1941 to 1946", "About 185 billion"],
      ["Lend-Lease", "1941 to 1945", "About 50 billion"],
      ["Marshall Plan", "1948 to 1951", "About 13 billion"]
    ] },
    "The dollar bought less in the 1940s than in 1917, so the sums cannot be compared directly.",
    { h: "The dark side: plunder" },
    "Germany and Japan paid for much of their war by taking from others. Germany emptied the occupied countries of food, gold and machines, and forced millions of foreigners to work for it. The judges at Nuremberg treated this as a crime.",
    { events: ["leningrad", "nuremberg-verdicts"] }
  ],
  sources: ["wiki-liberty-bond", "wiki-blockade", "ebsco-war-bonds", "wwii-home-front", "wiki-rationing-uk", "wiki-rationing-us", "state-lend-lease", "na-lend-lease", "state-marshall-plan", "na-marshall-plan"],
  uncertain: "Totals depend on what is counted, above all for war bonds, where figures from $136 billion to $185 billion are given."
},
{
  id: "home-fronts", title: "Home fronts: women, propaganda and people behind wire", era: "ww2", topic: "The home fronts",
  intro: "In both world wars the people at home were part of the fight. They built the weapons, sat through the bombs and were told what to think. Some were locked up by their own government.",
  five: {
    who: "Women war workers, propagandists, bombed civilians, and about 122,000 people of Japanese descent in the United States.",
    when: "1914 to 1918 and 1939 to 1945.",
    what: "The people at home built the weapons, lived with bombs and rations, and were told what to think. Some were locked up by their own government.",
    why: "This new kind of war used up shells, food and people faster than any before.",
    after: "Many women lost their jobs when the men came home, but the idea of what they could do had changed. The American government apologized for the camps in 1988." },
  photo: { src: "women-chippers-1942.jpg", alt: "Three women in overalls and helmets stand and sit on scaffolding against a ship under construction", caption: "Women war workers called chippers, who smoothed welded seams, at the Marinship yard in Sausalito, California, in 1942.", credit: "US National Archives 522889", url: "https://commons.wikimedia.org/wiki/File:%22Chippers.%22_Women_war_workers_of_Marinship_Corp,_1942_-_NARA_-_522889.jpg" },
  body: [
    "The phrase home front dates from the First World War. It took a new kind of war to need it, one that used up shells, food and people faster than any before.",
    { h: "Women at work" },
    "In 1915 Britain ran short of shells, and women went into the factories. By 1918 almost a million made munitions. The work could poison them or blow them up, and most were sent home when the men returned.",
    "It happened again on a larger scale after 1939. Britain drafted women from December 1941. In the United States the number of working women rose by more than six million. They riveted bombers, welded ships and broke codes. Their pay was lower, and many lost their jobs in 1945, but the idea of what women could do had changed.",
    { events: ["women-ww1", "hello-girls", "women-ww2"] },
    { h: "Propaganda: the war for minds" },
    "In 1914 the British press told the world about German crimes in Belgium. Many were true, and some were made up. That mixture had a price. When reports of the murder of the Jews came out in 1942, some people thought they had heard such stories before.",
    { table: [
      ["Country", "Who ran it, 1939 to 1945", "Main message"],
      ["Germany", "Joseph Goebbels and his ministry", "Faith in Hitler, hatred of Jews, and later total war"],
      ["Britain", "Ministry of Information", "Carry on, save, and keep secrets"],
      ["United States", "Office of War Information", "The Four Freedoms, work and war bonds"],
      ["Soviet Union", "The Communist Party", "The Great Patriotic War against the invader"]
    ] },
    { events: ["invasion-of-belgium", "propaganda-ww2"] },
    { h: "Under the bombs" },
    "Airships had shown in 1915 that civilians could be reached. In 1940 the Blitz killed more than 43,000 people in Britain. From 1942 the Allies did the same to Germany, on a far greater scale. In neither country did people rise against their government because of it.",
    { events: ["air-raids-ww1", "blitz", "bombing-of-germany", "hamburg-1943", "dresden"] },
    { h: "Behind wire: Japanese Americans" },
    "Fear turned on neighbours too. In 1942 the United States forced about 122,000 people of Japanese descent into camps, most of them citizens. Nothing similar was done to German or Italian Americans as a group, though several thousand people born in Germany and Italy were held one by one.",
    "Fred Korematsu fought it as far as the Supreme Court and lost. It took until 1988 for the government to apologize. The camps are remembered as a warning of what a democracy can do when it is afraid.",
    { events: ["pearl-harbor", "japanese-american-internment"] },
    { h: "Doing without" },
    "Everyone knew the ration book. People grew vegetables in parks, mended clothes, collected scrap and bought bonds. For many it was the part of the war they remembered best.",
    { events: ["rationing-britain", "war-bonds", "liberty-bonds"] }
  ],
  sources: ["iwm-women-ww1", "iwm-women-ww2", "gov-women-ww2", "ebsco-women-us", "na-persuasion", "wiki-owi", "wiki-rape-of-belgium", "iwm-blitz", "iwm-allied-bombing", "na-eo9066", "wiki-korematsu"],
  note: "This page covers mainly Britain and the United States. The home fronts of Germany, the Soviet Union, China and Japan deserve pages of their own."
},
{
  id: "admiral-canaris", title: "Admiral Canaris, Hitler's spy chief", era: "ww2", topic: "Admiral Canaris",
  intro: "Wilhelm Canaris ran German military intelligence for nine years. He helped Hitler prepare for war, protested against the crimes that followed, shielded men who were plotting against the regime, and died on its gallows.",
  five: {
    who: "Wilhelm Canaris, head of the Abwehr, with Hans Oster, Erwin Lahousen and Hitler.",
    when: "Born on 1 January 1887. He led the Abwehr from January 1935 to February 1944 and was hanged on 9 April 1945.",
    what: "He ran German military intelligence and helped Hitler to prepare for war. He also protested against crimes and shielded men who plotted against the regime.",
    why: "His motives remain disputed, because his diary is lost. Many accounts date his break with the Nazis to early 1938.",
    after: "Lahousen's testimony helped the prosecution at Nuremberg. In 2002 the president of Germany's highest criminal court called its 1956 ruling, which had cleared the SS judge, shameful." },
  photo: { src: "canaris-naval-officer.jpg", alt: "Portrait of a grey-haired officer in a dark double-breasted naval uniform with an Iron Cross and a submarine badge",
    caption: "Wilhelm Canaris as a naval officer, between 1924 and 1931, before he took over the Abwehr.", credit: "unknown photographer, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Wilhelm_Canaris.jpg" },
  faces: { "Undertaking Himmler": "" },
  body: [
    "Wilhelm Canaris led the Abwehr, Germany's military intelligence service, from January 1935 until February 1944. The SS hanged him at Flossenbürg concentration camp on 9 April 1945, less than a month before Germany surrendered.",
    "He has been called a hero, a traitor and a Nazi who changed his mind too late. His own diary is lost, so his motives remain disputed. This page sets out what the records show and marks the points where they disagree.",
    { events: ["canaris-abwehr", "canaris-protest", "canaris-execution"] },
    { h: "Early life" },
    "Canaris was born on 1 January 1887 in Aplerbeck, now part of Dortmund, the son of an industrialist. He believed he was related to the Greek naval hero Konstantinos Kanaris. A family history made in 1938 traced the family to northern Italy instead, but he kept the Greek admiral's portrait.",
    "He joined the Imperial Navy in 1905. By 1914 he was a lieutenant and intelligence officer on the light cruiser Dresden.",
    { h: "The last voyage of the Dresden" },
    "The Dresden fought at Coronel on 1 November 1914 under Maximilian von Spee. In December she was the only German warship to escape the British at the Falkland Islands. On 14 March 1915 British cruisers found her at the Chilean island of Más a Tierra and opened fire in neutral waters. Canaris was sent across in a small boat to protest. The British captain demanded surrender, and the crew sank their own ship.",
    { gallery: [
      { src: "sms-dresden-kiel-canal.jpg", alt: "A three-funnelled warship passes under a high steel bridge", caption: "The cruiser Dresden in the Kiel Canal, 1908 or 1909.", credit: "Library of Congress", url: "https://commons.wikimedia.org/wiki/File:SMS_Dresden_German_Cruiser_LOC_16727.jpg" },
      { src: "canaris-uboat-1918.jpg", alt: "Sailors crowd the conning tower of a submarine at sea; a small cross marks the man at the right", caption: "Canaris, marked with a small cross at the right, on a U-boat in 1917 or 1918.", credit: "unknown photographer, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Canaris_als_U-Boot-Kapit%C3%A4n_Erster_Weltkrieg.jpg" }
    ] },
    { events: ["coronel-falklands"] },
    { h: "Escape from Chile" },
    "The crew was interned on Quiriquina Island. Canaris escaped in early August 1915, on the 3rd or the 5th depending on the source. He crossed the Andes on horseback and travelled to Europe on false Chilean papers in the name of Reed Rosas. He reached Germany on 4 October 1915.",
    { h: "Spy in Spain, then submarine commander" },
    "The navy sent him to neutral Spain, where he gathered intelligence and arranged supplies for submarines. He was arrested near the Swiss border in February 1916, got free, and was finally picked up by the submarine U 35 off Cartagena that autumn.",
    "He then trained for submarines and served in the Mediterranean. The records credit him with four ships hit, 23,592 tons in all: three in U 34 in January and February 1918, and one in UB 128 that August. Some popular articles say 18 ships, which these records do not support.",
    { h: "Revolution and a murder trial, 1918 to 1919" },
    "Canaris hated the revolution of November 1918 and helped the right-wing volunteer units that fought it. On 15 January 1919 officers murdered the socialist leaders Rosa Luxemburg and Karl Liebknecht in Berlin.",
    "The suspects were tried in May by their own division, and Canaris sat as one of the judges. Lieutenant Kurt Vogel received two years and four months, but not for murder. On 17 May a \"Lieutenant Lindemann\" collected Vogel from prison with a transfer order and helped him flee to the Netherlands. The man was Canaris. He was held for a few days, but an investigator accepted his alibi.",
    { h: "Secret rearmament, 1920 to 1934" },
    { list: [
      "In March 1920 he supported the Kapp Putsch, an attempt to overthrow the republic. He was briefly jailed and kept his career.",
      "In the 1920s he worked on rearmament banned by the Treaty of Versailles, with a mission to Japan about submarines in 1924 and repeated trips to Spain.",
      "In 1928 a scandal over the navy's secret funds, and press attention to his past, sent him back to sea duty.",
      "In 1932 he became captain of the old battleship Schlesien.",
      "In 1933 he welcomed Hitler's government, out of anti-communism and hope of overturning Versailles, and lectured his crew on Nazism."
    ] },
    { h: "How he became head of the Abwehr" },
    "He got the post because his predecessor fell out with the SS, at a moment when his own career seemed finished. In September 1934 he had been given command of the coastal fortress at Swinemünde, a post usually given before retirement.",
    "Captain Conrad Patzig, the Abwehr's chief, had clashed with the SS and the Nazi Party, and in autumn 1934 the war minister, Werner von Blomberg, decided that he had to go. Another account also blames spy flights over Poland that Hitler had forbidden.",
    "Canaris had experience of intelligence work, languages and contacts abroad. Erich Raeder, the head of the navy, at first opposed him. On 11 October 1934 Raeder wrote to Canaris that the minister had approved. Patzig warned him about the SS, and Canaris is said to have answered that he could handle them. He took over at the turn of the year. Sources give 1 January 1935, his 48th birthday, or 2 January.",
    { h: "Building Hitler's spy service, 1935 to 1938" },
    "The Abwehr grew from about 150 people to nearly 1,000 between 1935 and 1937. Its rival was the security service of the SS under Reinhard Heydrich. In December 1936 the two chiefs signed an agreement dividing their work, nicknamed the \"Ten Commandments\". Heydrich called Canaris a \"wily old fox\".",
    "From 1936 Canaris used his old contacts to help bring German aid to Francisco Franco in Spain. In February 1938 he spread false reports of military preparations to put pressure on Austria.",
    "His biographer Heinz Höhne writes that Canaris suggested in 1935 or 1936 that Jews be made to wear a star. This site has seen the claim only as cited from Höhne's book.",
    { h: "Turning against the regime" },
    "Many accounts place his break with the Nazis in early 1938, when the army's commander, Werner von Fritsch, was driven out on a false charge. Canaris backed Fritsch. He kept Hans Oster, a determined enemy of Hitler, in a senior post. He told Erwin Lahousen, an Austrian officer joining his staff, not to bring National Socialists with him.",
    "In September 1938 Oster, Ludwig Beck and several generals planned to remove Hitler if he went to war over Czechoslovakia. Canaris knew of the plan. How far he was committed to it is disputed. The Munich agreement removed the occasion.",
    { events: ["spanish-civil-war", "anschluss", "munich"] },
    { h: "Poland, 1939" },
    "In August 1939 the Abwehr was ordered to supply Polish uniforms for something called \"Undertaking Himmler\". Lahousen testified that Canaris later told his officers that concentration camp prisoners had been dressed in them for the staged attack at Gleiwitz.",
    "When Hitler withdrew his first order to attack on 25 August, Hans Bernd Gisevius heard Canaris say that the peace of Europe was saved for 50 years. When the order came again, Gisevius said, Canaris told him with tears in his eyes: \"That is the end of Germany.\"",
    "On 12 September 1939 Canaris went to Hitler's train and protested to Wilhelm Keitel about the planned killing of Polish nobles, clergy and educated people. Lahousen, who was there, recorded his warning: \"One day the world will also hold the Wehrmacht, under whose eyes these events occurred, responsible for such methods.\" Keitel answered that Hitler had already decided.",
    { gallery: [
      { src: "lahousen-nuremberg-1945.jpg", alt: "A bald man in a dark suit and headphones sits in the witness box beside tables of officers", caption: "Erwin Lahousen on the witness stand at Nuremberg, where he read from notes he had made for Canaris's diary.", credit: "US National Archives, 238-NT-485", url: "https://catalog.archives.gov/id/570036055" }
    ] },
    { events: ["invasion-of-poland"] },
    { h: "Franco and Gibraltar, 1940" },
    "On 7 December 1940 Canaris gave Franco Hitler's request to let German troops enter Spain on 10 January and attack Gibraltar. Franco refused, citing shortages of food and transport.",
    "It is often said that Canaris secretly advised him to refuse. The surviving record of the meeting does not show that. Another account says that in August he had urged Ramón Serrano Súñer, Franco's brother-in-law, to keep Spain out of the war.",
    { h: "Orders he blocked, and orders he could not" },
    { list: [
      "Keitel wanted the French generals Maxime Weygand and Henri Giraud killed. Canaris stalled. In 1942 he told Keitel that he had passed the Giraud order to Heydrich, who was by then dead and could not deny it.",
      "On 15 September 1941 he protested in writing against the treatment of Soviet prisoners of war. Keitel dismissed this as \"the military concept of chivalrous warfare\". The killings went on."
    ] },
    { h: "Rescues" },
    "In late 1939 Abwehr officers got Rabbi Yosef Yitzchak Schneersohn, the leader of the Lubavitch movement, out of Warsaw. Accounts say that Canaris gave the order after an appeal from American officials.",
    "In August and September 1942, 13 or 14 people, most of them Jews facing deportation from Berlin, reached Switzerland posing as Abwehr agents. Hans von Dohnanyi led this rescue, known as Operation 7. Dietrich Bonhoeffer helped to arrange it, and Canaris covered for it.",
    { h: "The Abwehr's record" },
    "The FBI broke the Abwehr's New York spy ring in June 1941 and caught eight saboteurs in June 1942. Its agents in Britain were working for the British. In the Netherlands it controlled captured Allied agents from 1942 to 1943.",
    "Its men were also part of the crimes. The Secret Field Police helped the SS killing squads in the Soviet Union, and no order from Canaris to stop this is known.",
    { events: ["fortitude", "barbarossa"] },
    { h: "Dismissal, 1944" },
    "The Gestapo arrested Dohnanyi and Bonhoeffer on 5 April 1943, and Oster was removed soon after. In early February 1944 an Abwehr man in Istanbul, Erich Vermehren, went over to the British. Hitler dismissed Canaris that month and gave the Abwehr to the SS. Canaris was confined at Lauenstein Castle, then given a minor post on 1 July 1944.",
    { h: "Arrest, trial and execution" },
    { table: [
      ["Date", "What happened"],
      ["23 July 1944", "Walter Schellenberg arrested him, three days after the bomb attack on Hitler. His successor, Georg Hansen, had called him the \"spiritual instigator\" of the plot."],
      ["22 September 1944", "The Gestapo opened a safe at Zossen, south of Berlin. It held plans for the earlier coup and some pages of his diary."],
      ["February 1945", "He was moved to Flossenbürg concentration camp in Bavaria."],
      ["Early April 1945", "The rest of the diary was found at Zossen. Ernst Kaltenbrunner showed it to Hitler on 5 April, and Hitler ordered the conspirators killed."],
      ["8 April 1945", "An SS court met at Flossenbürg. Otto Thorbeck presided and Walter Huppenkothen prosecuted. There were no witnesses, no defense lawyers and no written record. Canaris denied the charges."],
      ["9 April 1945", "He was hanged between 6 and 7 in the morning with Hans Oster, Dietrich Bonhoeffer, Karl Sack and Ludwig Gehre. Their bodies were burned."]
    ] },
    "Hans Lunding, a Danish officer in the next cell, talked with Canaris by tapping on the wall. He reported Canaris's last message: his nose had been broken, he was no traitor, and he had done his duty as a German. American troops reached the camp on 23 April.",
    { events: ["july-20-plot", "ve-day"] },
    { h: "Afterwards" },
    "On 30 November 1945 Lahousen was the first witness for the prosecution at Nuremberg. Keitel and Joachim von Ribbentrop, whom his evidence concerned, were hanged in October 1946.",
    "In June 1956 West Germany's highest criminal court cleared Thorbeck, reasoning that the trial had been lawful at the time. Huppenkothen was convicted only for his conduct at Flossenbürg and was freed in 1959. In 2002 the president of the same court called the 1956 ruling shameful.",
    { events: ["nuremberg-opens", "nuremberg-executions"] },
    { h: "What is disputed" },
    { table: [
      ["Question", "What the sources say"],
      ["Was he a resister?", "Lahousen swore that he hated Hitler and his system. The historian Helmut Krausnick saw clear moral convictions but no consistent action. Höhne found no direct evidence that he took part in the plot of July 1944."],
      ["Was he a British spy?", "Often claimed, never proved. Gisevius testified that he refused to conspire with foreign countries."],
      ["Did he sabotage the Abwehr on purpose?", "Lahousen said its leaders worked against the regime. No proof was found that its failures abroad were arranged."],
      ["Was he an antisemite?", "Höhne says he shared much of the prejudice of his class. He also helped Jews escape. Yad Vashem has honored Dohnanyi, but not him."],
      ["What was in the diary?", "Unknown. It is lost. The papers from the Zossen safe were burned."]
    ] }
  ],
  sources: ["avalon-lahousen", "avalon-gisevius", "avalon-franco-canaris", "imt-canaris-memo", "ndb-canaris", "lemo-canaris", "gdw-canaris", "uboat-canaris", "krausnick-1955", "cryptocellar-huppenkothen", "tablet-schneersohn", "traces-canaris", "wfn-canaris", "wiki-canaris", "de-wiki-canaris", "wiki-dresden-1907", "wiki-vogel", "wiki-abwehr", "wiki-operation-felix", "wiki-operation-7", "wiki-vermehren", "wiki-zossen", "wiki-huppenkothen", "wiki-thorbeck", "wiki-dohnanyi", "chalk-canaris"],
  uncertain: "Many details of his early career and of the trial rest on Wikipedia, which cites the biographies by Heinz Höhne, Michael Mueller and Richard Bassett. Those books were not read for this page. The only accounts of the trial come from its judge and its prosecutor. The two photos of Canaris are marked public domain on Wikimedia Commons, but their photographers are unknown."
},
{
  id: "beria-account", title: "Lavrentiy Beria, Stalin's police chief", era: "ww2", topic: "Lavrentiy Beria",
  intro: "Lavrentiy Beria ran Stalin's secret police from 1938, after his predecessor, Nikolai Yezhov, had carried out the Great Purge. He signed for the murder of prisoners and the exile of whole peoples, and he gave Stalin the atomic bomb. Nine months after Stalin died, his own colleagues had him shot.",
  five: {
    who: "Lavrentiy Beria, with Joseph Stalin, his predecessor Nikolai Yezhov, and the men who brought him down, Nikita Khrushchev and Georgy Malenkov.",
    when: "Born on 29 March 1899. He headed the NKVD from 25 November 1938 to December 1945, was arrested on 26 June 1953 and was shot on 23 December 1953.",
    what: "He ran the Soviet secret police and its labor camps, proposed the shooting of the Polish prisoners in 1940, directed mass deportations and led the atomic bomb project.",
    why: "Stalin wanted loyal and efficient police chiefs who could carry the blame. Beria won his trust in Georgia. In 1953 the other leaders feared that he would take power and turn the police on them.",
    after: "The party took back control of the police, and Khrushchev became the leading man. Russia's Supreme Court refused to clear Beria in 2000." },
  photo: { src: "beria-portrait.jpg", alt: "A balding man with pince-nez glasses in a buttoned police tunic with badges on the collar",
    caption: "Lavrentiy Beria in police uniform, about 1938 to 1940.", credit: "official portrait, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Lavrentiy_Beria_portrait_2.jpg" },
  body: [
    "For most of the Second World War one man controlled the Soviet secret police, the border troops and the labor camps. Lavrentiy Beria was an able organizer and a killer. He replaced a police chief whom Stalin no longer wanted, and had him shot. Fifteen years later the same thing was done to him.",
    { events: ["great-purge", "beria-nkvd", "stalin-death", "beria-fall"] },
    { h: "From Georgia to Stalin's notice" },
    "Beria was born on 29 March 1899 in Merkheuli, a village near Sukhumi on the Black Sea. He said later that he had joined the Bolsheviks in March 1917, while he was a student in Baku. In 1919 he worked in the security service of independent Azerbaijan, which was hostile to them. He explained that he had been a Bolshevik spy there. His enemies used the story against him for the rest of his life.",
    "He joined the Cheka, the Soviet secret police, in 1920 and rose fast. In 1924 he helped to crush a rising in Georgia. By December 1926 he was head of the political police there.",
    "In 1931 Stalin came to the Caucasus for his health, and Beria took charge of his safety. That autumn Stalin put him at the head of the Communist Party of Georgia, and in 1932 of the whole Transcaucasus. In 1935 Beria gave a long lecture that rewrote the party's history to make the young Stalin its hero.",
    { gallery: [
      { src: "beria-svetlana.jpg", alt: "A man with pince-nez glasses holds a girl on his lap in a garden. Behind them a man with a pipe reads papers at a table and another wears headphones", caption: "Beria with Stalin's daughter Svetlana on his lap, in the early or middle 1930s. Stalin works at the table behind them. The man with headphones is named as Nestor Lakoba.", credit: "photographer unknown, from a Library of Congress exhibition", url: "https://commons.wikimedia.org/wiki/File:Lavrenti_Beria_Stalins_family.jpg" },
      { src: "beria-metro-1935.jpg", alt: "Four men in caps and overcoats sit in a row in a railway carriage, one of them reading a newspaper", caption: "Nestor Lakoba, Nikita Khrushchev, Beria and the Armenian leader Aghasi Khanjian, from left, in the new Moscow Metro, May 1935.", credit: "Armenian National Archives, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Nestor_Lakoba,_Nikita_Khrushchev,_Lavrenti_Beria_and_Aghasi_Khanjian.jpg" }
    ] },
    { h: "The dinner in Tbilisi" },
    "Nestor Lakoba, the leader of Abkhazia, had helped Beria to rise and had then become his rival for Stalin's favor. On 27 December 1936 he dined with Beria in Tbilisi. He fell ill that evening and died early the next morning.",
    "The official cause was a heart attack. Historians widely believe that he was poisoned. Beria's biographer Amy Knight argues that he would not have dared to do it without Stalin's consent. Lakoba was then named an enemy of the people. His wife Sariya was tortured and died in prison. His son Rauf was arrested at 15 and later shot.",
    "In 1937 Beria purged Georgia. He reported to Stalin that 12,000 people had been arrested there. In small Abkhazia alone, at least 2,186 were arrested and 754 shot between July 1937 and October 1938.",
    { h: "His predecessor: Nikolai Yezhov" },
    "Stalin had three chiefs of the NKVD between 1934 and 1945, and each of the last two destroyed the man before him.",
    { table: [
      ["Chief", "In office", "What became of him"],
      ["Genrikh Yagoda", "July 1934 to September 1936", "Arrested under Yezhov, tried in public and shot in March 1938"],
      ["Nikolai Yezhov", "September 1936 to November 1938", "Arrested under Beria, tried in secret and shot in February 1940"],
      ["Lavrentiy Beria", "November 1938 to December 1945", "Arrested by his colleagues, tried in secret and shot in December 1953"]
    ] },
    "Yezhov was a small man, about 151 cm tall, and he had risen through the party's personnel offices. In a telegram of 25 September 1936 Stalin asked for him to take over the NKVD from Yagoda. He was in office the next day.",
    "On 30 July 1937 Yezhov signed Order 00447. It set each region a number of people to shoot and a number to send to the camps. The first plan was for about 76,000 executions, but the regions asked for more and Stalin approved. Other orders struck at Poles, Germans and other minorities.",
    "Soviet records count 681,692 people shot in 1937 and 1938. More than 1.5 million were arrested. Beria was not yet in Moscow, but he was one of the regional leaders who carried the purge out.",
    { gallery: [
      { src: "events/great-purge.jpg", alt: "Two men in plain tunics lean their heads together in talk", caption: "Nikolai Yezhov, left, with Stalin, 20 December 1937.", credit: "photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Nikolai_Yezhov_conferring_with_Stalin19371220.jpg" }
    ] },
    { h: "How Beria replaced him" },
    "On 22 August 1938 Stalin made Beria the deputy of Yezhov. In a letter that he probably never sent, Yezhov called it the preparation for his own dismissal. He was drinking, and one of his senior men had fled to Japan. Georgy Malenkov and others gathered complaints against him.",
    "On 17 November the Politburo stopped the mass operations. Yezhov resigned on 23 November, and Beria took his place two days later. Yezhov was arrested on 10 April 1939 and beaten into a confession. On 16 January 1940 Beria sent Stalin a list of 457 names. He proposed death for 346 of them, and Yezhov was one.",
    "At his secret trial on 2 February Yezhov took his confession back. \"I purged 14,000 Chekists,\" he told the court, \"but my enormous guilt lies in the fact that I purged so few of them.\" He was shot within days, and his face was removed from official photographs.",
    { h: "A change of methods, not of purpose" },
    "Beria freed some of the people arrested under Yezhov, and the number of executions fell steeply. He also purged Yezhov's men from the police and put in his own, many of them from the Caucasus. Among them were Vsevolod Merkulov, Bogdan Kobulov, Vladimir Dekanozov and Sergo Goglidze.",
    "Torture went on. On 10 January 1939 Stalin himself wrote to party officials that the Central Committee had allowed \"physical\" methods in questioning since 1937, and he defended them.",
    { h: "Katyn" },
    "On 5 March 1940 Beria sent Stalin a memorandum about the Polish officers, policemen and officials whom the Red Army had captured in 1939. He proposed that about 14,700 men in the camps and 11,000 people in prisons be condemned without being heard or even charged. The sentence was to be \"the supreme penalty: shooting\".",
    "Stalin, Voroshilov, Molotov and Mikoyan signed it. About 22,000 people were killed that spring, many of them in the Katyn Forest.",
    { gallery: [
      { src: "beria-katyn-memo.jpg", alt: "A typed Russian document with large handwritten signatures across the text", caption: "The first page of Beria's memorandum of March 1940, signed across the text by Stalin and others who agreed.", credit: "Russian state archive, RGASPI", url: "https://commons.wikimedia.org/wiki/File:Katyn_-_decision_of_massacre_p1.jpg" }
    ] },
    { events: ["soviet-invasion-poland", "katyn"] },
    { h: "The war" },
    "When Germany attacked in June 1941, Beria joined the State Defense Committee, the small group that ran the war under Stalin. In the first days he ordered the NKVD to form home guard units known as Destruction Battalions. He used prisoners from the camps in war industry and took a share in the production of weapons and aircraft.",
    "As the Germans came near, his police killed the prisoners they could not move. Historians estimate that between 10,000 and 40,000 people were killed in the prisons of the western Soviet Union in eight days.",
    { h: "Whole peoples sent away" },
    "In 1943 and 1944 Beria directed the deportation of entire peoples whom Stalin accused of helping the Germans. They included the Karachai, Kalmyks, Chechens, Ingush, Balkars and Crimean Tatars. He went to Grozny in person for the operation that began on 23 February 1944.",
    "On 7 March he reported that 650,000 people had been moved in three operations, by 19,000 police operatives and up to 100,000 NKVD soldiers. In July he gave the number of Chechens and Ingush as 496,460. Estimates of those who died run from about 123,000 to 200,000.",
    { events: ["barbarossa", "chechen-deportation"] },
    { h: "The bomb" },
    "In August 1945, after Hiroshima, Stalin put Beria in charge of building an atomic bomb. Igor Kurchatov led the science. Beria supplied prisoners, money, and the American secrets that Klaus Fuchs and others had passed on. He also kept the scientists under constant watch.",
    "The physicist Yuli Khariton later called him \"a first class manager\". The first Soviet bomb exploded in Kazakhstan on 29 August 1949, with Beria looking on.",
    { events: ["hiroshima", "atomic-spies", "soviet-atomic-test"] },
    { h: "Crimes against women" },
    "Two of Beria's bodyguards testified that he had women picked up from the streets of Moscow and raped them at his house. The court of 1953 found him guilty of rape, and one of the victims was a schoolgirl of 16. In January 2003 Russian prosecutors showed part of the case file, with a handwritten list, taken from an aide, that is said to hold hundreds of names.",
    "His wife and son denied it, and the historian Rudolf Pikhoia doubts the list. Amy Knight judged that the rumors were almost certainly founded, though perhaps exaggerated.",
    { h: "The death of Stalin" },
    "By 1951 Stalin was turning on Beria too. An investigation in Georgia, the Mingrelian affair, was aimed at his own people. Then, on the night of 28 February 1953, Stalin dined with Beria, Malenkov, Khrushchev and others. Late the next evening he was found helpless on the floor.",
    "Beria and Malenkov came first. A guard recalled that Beria told him Comrade Stalin was sleeping soundly. Doctors arrived only in the morning. Stalin died on 5 March. Molotov said years later that Beria had boasted to him of killing Stalin. Poison has never been proved.",
    { gallery: [
      { src: "events/stalin-death.jpg", alt: "Three men stand in a row in front of palm leaves, with a soldier to the right", caption: "Voroshilov, Beria and Malenkov, from left, beside Stalin's coffin, 6 March 1953.", credit: "Nikolai Sitnikov, TASS", url: "https://commons.wikimedia.org/wiki/File:%D0%9F%D1%80%D0%BE%D1%89%D0%B0%D0%BD%D0%B8%D0%B5_%D1%81_%D0%98._%D0%92._%D0%A1%D1%82%D0%B0%D0%BB%D0%B8%D0%BD%D1%8B%D0%BC_%D0%B2_%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B5_(06-03-1953).jpg" }
    ] },
    { h: "A hundred days of reform" },
    "Beria became first deputy premier and head of an interior ministry that now included state security. Then the chief of the terror began to undo it.",
    { list: [
      "An amnesty of 27 March 1953 freed about 1.2 million prisoners. It left out people with long sentences for political crimes.",
      "On 4 April the Kremlin doctors, accused in Stalin's last months of plotting murder, were declared innocent and set free.",
      "On 21 April he told the leadership that Soviet officials had helped to fake evidence of American germ warfare in Korea.",
      "He asked for an end to repression in Lithuania and western Ukraine, and for more local people in office there.",
      "He criticized the rulers of East Germany. Later Soviet accounts say that he would have given up socialism there for a united and neutral Germany. What he really proposed is still unclear."
    ] },
    "Historians disagree about his motives. He may have wanted popularity, or to put the blame for the terror on others, or he may have seen that the system could not go on. To his colleagues it looked like a bid for power. On 16 and 17 June workers rose in East Germany, and Soviet tanks put them down.",
    { h: "The arrest" },
    "Khrushchev won over Malenkov and the other leaders one by one, and then the army. On 26 June 1953 the Presidium met in the Kremlin. Khrushchev attacked Beria. Malenkov pressed a hidden button, and Georgy Zhukov, Kirill Moskalenko and other armed officers came in. \"Hands up!\" Zhukov ordered, in the account that Khrushchev gave. Beria turned out to be unarmed.",
    "He was held in an underground bunker at Moskalenko's headquarters. From there he wrote to Malenkov on 1 July, admitted rudeness and mistakes, and reminded him of their friendship. In early July the Central Committee condemned him. Pravda told the public on 10 July.",
    { gallery: [
      { src: "events/beria-fall.jpg", alt: "Front page of a Russian newspaper with the title Pravda and a long official notice", caption: "Pravda announces the fall of Beria, 10 July 1953.", credit: "Pravda, 10 July 1953", url: "https://commons.wikimedia.org/wiki/File:Beria_dismissal_officially_reported_with_reasons.jpg" }
    ] },
    { h: "Trial and execution" },
    "Roman Rudenko, who had led the Soviet prosecution at Nuremberg, prepared the case. Marshal Ivan Konev presided over the special court, which sat in secret from 18 to 23 December 1953. There was no defense lawyer and no right of appeal. The procedure dated from a law of December 1934, and the purges had made wide use of it.",
    "The charges mixed real murders with the claim that he had been a British spy since 1919. Beria, Merkulov, Kobulov, Dekanozov, Goglidze, Pavlo Meshyk and Lev Vlodzimirsky were all condemned and shot on 23 December. General Pavel Batitsky shot Beria. His ashes were buried in a common grave at the Donskoye cemetery in Moscow, where Yezhov's also lie.",
    { h: "Aftermath" },
    "In his secret speech of February 1956 Khrushchev called Beria a \"vile enemy\" who had murdered thousands of Communists. It was useful to blame him. It drew attention away from Stalin's other helpers, and from the arrests that Khrushchev had approved himself.",
    "On 29 May 2000 Russia's Supreme Court turned down a request from his family to clear his name. It said that he had organized repression against his own people and could not count as a victim of it. Two of the men shot with him, Meshyk and Vlodzimirsky, had their sentences changed to 25 years in prison.",
    { h: "What is disputed" },
    { table: [
      ["Question", "What the sources say"],
      ["How many died in the Great Purge?", "Soviet records count 681,692 people shot in 1937 and 1938. Estimates of all deaths, with those in the camps, run up to 1.2 million."],
      ["Did Beria end the purge?", "No. Stalin and the Politburo stopped the mass operations on 17 November 1938, eight days before Beria took over. He carried out the new policy."],
      ["Did he kill Stalin?", "Molotov reported a boast. Jonathan Brent and Vladimir Naumov suspected poison, but thought that it would probably never be more than speculation."],
      ["Was he a British spy?", "It was charged in 1953. No source found for this page supports it. In 1999 Nikita Petrov of the Memorial society spoke of \"outrageous judicial mistakes\" in the trial."],
      ["Was he killed in June?", "His son Sergo believed so, and that a double stood trial. Beria's letters from prison, and Batitsky's own claim to have shot him, speak against it."],
      ["Were bodies found at his house?", "The press has reported bones dug up near his Moscow house since the 1990s. This page found no report that says whose they were."]
    ] }
  ],
  sources: ["getty-beria", "jansen-petrov-fall", "jansen-petrov-enemy", "jansen-yezhov", "hoover-great-terror", "viola-torture", "time-beria-yezhov", "msu-katyn-order", "msu-beria-march-1944", "msu-beria-july-1944", "ww2museum-prisons", { title: "The Second World War: A Complete History, revised edition (1991), chapter 15, page 201", publisher: "Martin Gilbert" }, "ahf-beria", "pbs-soviet-test", "smithsonian-stalin-death", "wilson-beria-korea", "wilson-german-uprising", "wilson-beria-letter", "msu-beria-plenum", "time-khrushchev-1970", "historytoday-beria", "time-beria-trial", "time-beria-death", "khrushchev-secret-speech", "moscowtimes-beria-1999", "voa-beria-2000", "ap-beria-dossier", "gazeta-beria-case", "pikhoia-beria", "wiki-beria", "wiki-yezhov", "wiki-yagoda", "wiki-great-purge", "wiki-lakoba", "wiki-abkhazia-terror", "wiki-chechen-deportation", "wiki-stalin-death", "wiki-amnesty-1953"],
  uncertain: "His early years, the purge in Georgia, the death of Lakoba and the evidence about women rest mainly on Wikipedia, which cites Amy Knight's Beria: Stalin's First Lieutenant, Simon Sebag Montefiore's Stalin: The Court of the Red Tsar and other books. Those books were not read for this page. The file of his trial is closed, and most accounts of his fall come from the men who brought him down. The photo with Svetlana is dated 1931 on Wikimedia Commons and to the mid-1930s elsewhere."
},
{
  id: "aef-units-account", title: "The American Expeditionary Forces, unit by unit", era: "ww1", topic: "The AEF, unit by unit",
  intro: "One headquarters, three armies, nine corps, a vast supply service and four separate forces. This is what each one was, who led it and what it did.",
  five: {
    who: "John J. Pershing's headquarters, the First, Second and Third Armies, I to IX Corps, three French corps under American command, the Services of Supply, and the forces in North Russia, Siberia, France and Germany.",
    when: "From May 1917, when Pershing took command, to January 1923, when the last American soldiers left the Rhine.",
    what: "In eighteen months the United States built the frame of a modern army in Europe. About two million men passed through it.",
    why: "The country had no corps or armies when it declared war. Pershing wanted an American army with its own front, and that needed every level of command.",
    after: "Nearly all of it was closed down within a year of the Armistice. Its younger officers rebuilt the same system for the Second World War." },
  photo: { src: "rhine-coblenz-1918.jpg", alt: "A covered army wagon drawn by horses follows other wagons across a wide bridge toward a town below a hilltop fortress",
    caption: "Wagons of III Corps cross the Rhine at Coblenz to occupy the bridgehead, winter of 1918 to 1919.",
    credit: "US Army Signal Corps, US National Archives (111-SC-95855)", url: "https://catalog.archives.gov/id/329569941" },
  faces: { "Read": "read", "Hines": "hines", "Cameron": "cameron", "Muir": "muir", "Wright": "william-wright", "Allen": "henry-allen", "Connor": "william-connor", "Bell": "george-bell", "Patrick": "mason-patrick", "Simonds": "simonds", "Graves": "graves", "Craig": "malin-craig" },
  body: [
    "When the United States declared war in April 1917 its army had regiments, but no divisions ready to fight, and no corps or armies at all. When the war ended nineteen months later there were three American armies and nine corps in Europe. This page goes through them one by one, from the top down.",
    "It follows the army's own record, the Order of Battle that the War Department published in 1937. Some of these units fought the great battles of 1918. Others held quiet fronts, trained newcomers, or existed for only a few months. The page says which was which.",
    { h: "How the pieces fit together" },
    { table: [
      ["Level", "Size and commander", "Its work"],
      ["Division", "About 28,000 men under a major general, twice the size of a French or British one", "The unit that fought. 42 reached France"],
      ["Corps", "Two to six divisions, with its own heavy guns, under a major general", "Ran one part of a battle. Divisions came and went"],
      ["Army", "Several corps, with aircraft and railway guns, under a lieutenant general", "Ran a whole front"],
      ["General Headquarters", "Pershing and his staff at Chaumont", "Directed all of it, and dealt with the Allies and Washington"]
    ] },
    "A corps was a headquarters with a few permanent troops. Divisions were lent to it for a battle and taken away again. That is why a corps could exist for months with hardly any soldiers, and why the same division turns up under several corps.",
    { h: "General Headquarters" },
    "Pershing was told on 2 May 1917 that he would command in France. He sailed on the Baltic on 28 May with a small staff, was in Paris on 13 June, and moved to a barracks in Chaumont on 1 September. James Harbord was his first chief of staff. James W. McAndrew took over in May 1918. Fox Conner ran operations from start to finish.",
    "By July 1917 Pershing's officers had written a plan for an army of a million men, with more to follow. It set the size of every unit and the number of guns, trucks and hospital beds. Headquarters lent divisions to the French and British in the crisis of spring 1918, and then pulled them back to form an American army.",
    { gallery: [{ src: "events/chaumont-headquarters-1918.jpg", alt: "A long four-storey barracks building with many chimneys behind an empty parade ground", caption: "The French barracks at Chaumont that housed Pershing's General Headquarters, February 1918.", credit: "US Army Signal Corps, US National Archives (111-SC-10062)", url: "https://catalog.archives.gov/id/55180455" }] },
    { events: ["aef-arrives", "ghq-chaumont", "hello-girls"] },
    { h: "The three armies" },
    { table: [
      ["Army", "In being", "Commanders", "What it did"],
      ["First Army", "10 August 1918 to 20 April 1919", "John J. Pershing, then Hunter Liggett from 16 October 1918", "Saint-Mihiel and the Meuse-Argonne, the two great American battles of the war"],
      ["Second Army", "Took its front on 12 October 1918, dissolved 15 April 1919", "Robert Lee Bullard", "Held the Woëvre plain east of Saint-Mihiel. Attacked on the last two days of the war"],
      ["Third Army", "7 November 1918 to 2 July 1919", "Joseph T. Dickman, then Hunter Liggett from 2 May 1919", "Marched to the Rhine and occupied the zone around Coblenz. Fought no battle"]
    ] },
    "Pershing commanded the First Army himself for its first two months while he also ran everything else. It was too much for one man. In the middle of October 1918 he created a second army, gave the first one to Liggett, and stood above both.",
    { gallery: [
      { src: "events/liggett-remicourt-1918.jpg", alt: "A general in a long coat, seen from behind, shakes the hand of a pilot in a line of officers", caption: "Hunter Liggett of the First Army gives the Distinguished Service Cross to a pilot at Remicourt, 10 November 1918, the day before the Armistice.", credit: "US Army Signal Corps, US National Archives (111-SC-30941)", url: "https://catalog.archives.gov/id/55221129" },
      { src: "events/bullard-toul-1918.jpg", alt: "Officers stand around a color guard with the American flag on an open field, with troops lined up far behind them", caption: "Robert Lee Bullard of the Second Army decorates two lieutenants at Toul, 7 December 1918.", credit: "Lieutenant Darwin, US Army Signal Corps, US National Archives (111-SC-37912)", url: "https://catalog.archives.gov/id/55234985" }
    ] },
    { events: ["first-army-formed", "second-army-formed", "third-army-rhine"] },
    { h: "I to V Corps: the ones that fought" },
    { table: [
      ["Corps", "In being", "Main commanders", "What it did"],
      ["I Corps", "20 January 1918 to 25 March 1919", "Hunter Liggett, Joseph T. Dickman from 12 October, William M. Wright from 13 November", "The first American corps to hold a battle front, on 4 July 1918. Aisne-Marne, Saint-Mihiel, then the left wing in the Argonne, up to the heights of Sedan"],
      ["II Corps", "24 February 1918 to 1 February 1919", "George W. Read from 15 June. Before that George S. Simonds ran it as chief of staff", "Served with the British to the end. Broke into the Hindenburg Line on 29 September 1918"],
      ["III Corps", "30 March 1918 to 1 July 1919", "William M. Wright, Robert Lee Bullard from 14 July, John L. Hines from 12 October", "The Vesle and Fismes, then the right wing in the Meuse-Argonne. Crossed the Meuse early in November. Held the bridgehead across the Rhine"],
      ["IV Corps", "19 June 1918 to 11 May 1919", "Joseph T. Dickman from 18 August, Charles H. Muir from 12 October", "The south side of the Saint-Mihiel attack, then the front in Lorraine and the occupation of Germany"],
      ["V Corps", "12 July 1918 to 5 March 1919", "William M. Wright, George H. Cameron from 21 August, Charles P. Summerall from 12 October", "The west side at Saint-Mihiel, then the centre of the Meuse-Argonne: Montfaucon, Romagne and the ridge at Barricourt"]
    ] },
    "On 12 October 1918 four corps changed hands on one day. Pershing was dissatisfied with the pace in the Argonne and needed generals for his new army. Liggett and Bullard went up. Dickman, Hines, Muir and Summerall took their places. Cameron lost his command and was sent home.",
    "II Corps had a war of its own. Ten American divisions trained behind the British front in the spring of 1918. Pershing took eight of them away for his own army. The British kept the 27th, from New York, and the 30th, from the Carolinas and Tennessee, and sent them against the strongest part of the Hindenburg Line under the Australian general John Monash.",
    { gallery: [{ src: "events/bellicourt-prisoners-1918.jpg", alt: "Dozens of soldiers in helmets sit and stand among captured Germans on open ground, with four tanks on the skyline behind them", caption: "Men of the American 30th Division of II Corps with German prisoners after the capture of Bellicourt, 29 September 1918. British tanks stand behind them.", credit: "David McLellan, British Ministry of Information, Imperial War Museums Q 9365", url: "https://commons.wikimedia.org/wiki/File:The_Hundred_Days_Offensive,_August-november_1918_Q9365.jpg" }] },
    { events: ["second-marne", "saint-mihiel", "meuse-argonne", "st-quentin-canal"] },
    { h: "VI to IX Corps: the ones that came late" },
    { table: [
      ["Corps", "In being", "Main commanders", "What it did"],
      ["VI Corps", "1 August 1918 to 11 April 1919", "Omar Bundy, Charles C. Ballou from 23 October, Charles T. Menoher from 10 November, then Charles H. Martin, Adelbert Cronkhite and George Bell Jr.", "Used for the Belfort ruse. Held the Marbache sector on the Moselle with the 92nd Division and attacked there on 10 and 11 November. Then Luxembourg and Belgium"],
      ["VII Corps", "19 August 1918 to 11 May 1919", "William M. Wright, Omar Bundy from 13 September, William G. Haan from 21 November, Henry T. Allen at the end", "Looked after American divisions in the Vosges that fought under the French. Never held a battle front. In 1919 it occupied the country around Wittlich"],
      ["VIII Corps", "26 November 1918 to 20 April 1919", "Henry T. Allen, then Walter H. Gordon for the last days", "Formed after the Armistice. Trained divisions at Montigny-sur-Aube. George C. Marshall was its first chief of staff"],
      ["IX Corps", "25 November 1918 to 5 May 1919", "Adelbert Cronkhite, then Charles P. Summerall from 28 February 1919 and others for short spells", "Formed after the Armistice. Looked after divisions around Saint-Mihiel until they went home"]
    ] },
    "These four are hard to find in ordinary histories, and there is a reason. Only VI Corps ever had a piece of the battle line. Its one division there, the 92nd, was made up of Black soldiers. Its attack along the Moselle on 10 November took ground, and was stopped by the Armistice the next morning.",
    "VI Corps had an odder task before that. In late August 1918 Bundy was sent to Belfort to prepare a great attack toward the Rhine. He did not know that it was a trick to draw German eyes away from Saint-Mihiel.",
    { events: ["belfort-ruse"] },
    { h: "Three French corps under American command" },
    "For most of the war American divisions served under French generals. In the autumn of 1918 it also worked the other way. The First Army took over French corps along with their front.",
    { table: [
      ["French corps", "Under American command", "Commander", "What it did"],
      ["II Colonial Corps", "30 August to 21 November 1918", "Ernest Blondlat, then Henri Claudel from 6 November", "Held the point of the Saint-Mihiel salient while the Americans cut in from the sides. Its men entered Saint-Mihiel on 13 September. Later on the heights of the Meuse"],
      ["XVII Corps", "22 September to 13 November 1918", "Henri Claudel, then Frédéric Hellot from 6 November", "Attacked the heights east of the Meuse on 8 October with the American 29th and 33rd Divisions"],
      ["XXXIII Corps", "6 October to 1 November 1918", "Marie Gaston Florent Leconte", "Held a quiet front south-east of Verdun. The American 35th Division served under it. Small local actions only"]
    ] },
    "On 6 November the staffs of the II Colonial and XVII Corps simply changed places, so Claudel moved from one to the other without leaving the hills.",
    { gallery: [{ src: "events/claudel-kuhn-1918.jpg", alt: "Four officers stand on rough ground; the one in the middle wears a helmet and a long fur coat", caption: "Henri Claudel, in the fur coat, with the commander of the American 79th Division on his left and two French officers, near Vacherauville north of Verdun, 31 October 1918.", credit: "US Army Signal Corps, US National Archives (111-SC-28525)", url: "https://catalog.archives.gov/id/55216504" }] },
    { events: ["heights-of-the-meuse"] },
    { h: "The Services of Supply" },
    "Behind the front stood the largest American command of all. The Services of Supply had 644,540 soldiers at the Armistice, about one in three of the Americans in Europe. It began in July 1917 as the Line of Communications under Richard M. Blatchford, with Mason Patrick standing in for a time. Francis J. Kernan built it up. Harbord took it over on 29 July 1918, when the flood of new men threatened to swamp it, and William D. Connor finished the job in 1919.",
    "Its headquarters was at Tours. Its ports ran from Le Havre to Marseille. It baked 800,000 pounds of bread a day, cut its own lumber and put American locomotives together on French docks. William W. Atterbury, a railway man, ran the trains, and Charles G. Dawes, a banker, did the buying. More supplies were bought in Europe than were shipped from America.",
    { gallery: [{ src: "events/bassens-docks-1918.jpg", alt: "A long column of Black soldiers in work clothes stands on a dock beside stacked barrels, with cranes and ships behind them", caption: "The night shift ready for work at the Bassens docks near Bordeaux, April 1918. The Services of Supply depended on Black soldiers for much of its heavy labour.", credit: "US Army Signal Corps, US National Archives (111-SC-10265)", url: "https://catalog.archives.gov/id/55180863" }] },
    { events: ["services-of-supply"] },
    { h: "The separate forces" },
    { table: [
      ["Force", "In being", "Commanders", "What it did"],
      ["AEF, North Russia", "September 1918 to 5 August 1919", "George E. Stewart, then Wilds P. Richardson from April 1919", "About 5,000 men. Fought the Red Army south of Archangel through the winter"],
      ["AEF, Siberia", "15 August 1918 to 1 April 1920", "William S. Graves from September 1918", "About 9,000 men. Guarded the Trans-Siberian Railway and stayed out of the civil war as far as it could"],
      ["American Forces in France", "1 September 1919 to 8 January 1920", "William D. Connor", "Sent the last men and prisoners home and closed the bases"],
      ["American Forces in Germany", "3 July 1919 to January 1923", "Henry T. Allen", "Held the American zone on the Rhine after the Third Army left"]
    ] },
    "The two forces in Russia have an account of their own on this site. So do the 43 divisions that did the fighting.",
    { gallery: [{ src: "events/ehrenbreitstein-flag-1919.jpg", alt: "The American flag flies from a tall pole above a long stone fortress building, with a soldier standing at the right", caption: "The American flag over the fortress of Ehrenbreitstein, across the Rhine from Coblenz. It was raised on Washington's birthday, 22 February 1919, and came down on 24 January 1923.", credit: "Underwood & Underwood, US National Archives (165-WW-60-9)", url: "https://catalog.archives.gov/id/20807170" }] },
    { events: ["north-russia-expedition", "siberia-expedition", "american-forces-france", "american-forces-germany"] },
    { h: "What became of it" },
    "The corps and armies vanished as fast as they had come. By the summer of 1919 only the garrison on the Rhine, the men closing the bases and the regiments in Siberia were left. The army shrank, and generals went back to being colonels.",
    "What lasted was the experience. The staff officers of 1918 knew how to move and feed armies. Marshall, who ran the staff of VIII Corps for a few weeks, was head of the whole army twenty years later. Malin Craig, chief of staff of I Corps and the Third Army, held that post just before him. Joseph Stilwell, later famous in China and Burma, was the intelligence officer of IV Corps."
  ],
  sources: ["ob-aef", "abmc-sos", "abmc-ii-corps", "abmc-occupation", "army-belfort", "historynet-belfort", "wiki-cameron", "wiki-aef", "wiki-meuse-argonne", "wiki-saint-mihiel"],
  uncertain: "The dates come from the army's Order of Battle of 1937. Its lists of commanders and its day-by-day records sometimes differ by a day or two on when a unit began or ended, and the American Battle Monuments Commission gives 14 November 1918, not 7 November, for the choice of the Third Army. Officers who held a corps for only a few days are left out of the tables. No reliable account of the lives of the French generals Hellot and Leconte was found, so they have no biography here."
},
{
  id: "americans-in-russia-account", title: "Americans in Russia, 1918 to 1920", era: "ww1", topic: "Americans in Russia",
  intro: "Some 14,000 American soldiers were sent to opposite ends of Russia in 1918. Many were still there, and still dying, long after the war with Germany was over.",
  five: {
    who: "The 339th Infantry and support troops in North Russia, and the 27th and 31st Infantry in Siberia, among British, French, Japanese, Czechoslovak, White and Red forces.",
    when: "From August 1918. North Russia ended in the summer of 1919, Siberia on 1 April 1920.",
    what: "One force fought the Red Army south of Archangel through an Arctic winter. The other guarded the Trans-Siberian Railway and tried to stay neutral in a civil war.",
    why: "Woodrow Wilson agreed under Allied pressure. The stated reasons were to guard war supplies and to help the Czechoslovak Legion get out of Russia.",
    after: "More than 400 Americans died. The Bolsheviks won the civil war anyway. Dozens of the dead of North Russia were brought home in 1929 and most were buried in Michigan the next year." },
  photo: { src: "toulgas-blockhouse-1919.jpg", alt: "Two soldiers in fur caps stand in the snow in front of a low blockhouse built of logs",
    caption: "Two men of Company D, 339th Infantry, at a log blockhouse in Toulgas on the Dvina, 3 January 1919.",
    credit: "Sergeant Grier M. Shotwell, US Army Signal Corps, US National Archives (111-SC-152806)", url: "https://catalog.archives.gov/id/313150676" },
  faces: { "Stewart": "george-stewart", "Richardson": "wilds-richardson", "Poole": "poole", "Graves": "graves", "Baker": "newton-baker", "Maynard": "maynard", "March": "" },
  body: [
    "In March 1918 the new Bolshevik government made peace with Germany. The Allies had lost their eastern front. They also had mountains of war supplies lying in the ports of Archangel, Murmansk and Vladivostok, and about 40,000 Czechoslovak soldiers strung out along the Trans-Siberian Railway, trying to get out of Russia by way of the Pacific.",
    "Britain and France asked Wilson for troops again and again. His own generals were against it. The army's chief of staff, Peyton C. March, later called the expeditions a military crime. In July 1918 Wilson gave in, up to a point. He wrote a paper that allowed small forces to guard supplies and help the Czechoslovaks, and ruled out taking part in the Russian civil war.",
    { events: ["brest-litovsk", "russian-civil-war"] },
    { h: "North Russia: the Polar Bears" },
    "The 85th Division, mostly men from Michigan and Wisconsin, had trained at Camp Custer near Battle Creek and expected to go to France. In England one of its regiments, the 339th Infantry, was taken out with some engineers and medical troops. The men were handed Russian rifles and winter clothing. They sailed from Newcastle on 27 August 1918 with 143 officers and 4,344 men and reached Archangel on 4 September. Influenza had already broken out on the ships.",
    "The British general in charge, Frederick Poole, put them into the fight at once. He sent one battalion down the railway toward Vologda and another up the Dvina River. By October the Allies held a string of villages in a great half circle south of Archangel, up to 200 miles from the port. The American commander, George E. Stewart, stayed in the city and had little say. Edmund Ironside replaced Poole in October, stopped the advance and told everyone to dig in.",
    { gallery: [{ src: "archangel-officers-1919.jpg", alt: "A row of about fifteen American officers stands in front of the entrance of a stone building with an iron canopy", caption: "George E. Stewart (in the front row) and officers of the 339th Infantry in front of the American headquarters in Archangel, 2 April 1919.", credit: "Sergeant Grier M. Shotwell, US Army Signal Corps, US National Archives (111-SC-158848)", url: "https://catalog.archives.gov/id/313162738" }] },
    { h: "Armistice Day at Toulgas" },
    "On the morning of 11 November 1918, as the guns were about to fall silent in France, about 2,500 Red Army soldiers attacked the village of Toulgas. Some 600 Americans, Scots and Canadians were inside. One Red column came out of a swamp that everyone thought impassable and overran the field hospital. Canadian gunners turned their cannon round and fired at close range. The fight lasted four days, and the Allies held.",
    "The peace in France raised a question that nobody answered. The war was over, so why were they still here? The cold went far below zero. The enemy had more men every month.",
    { h: "The loss of Shenkursk" },
    "On 19 January 1919 the Red Army struck the most distant Allied post, on the Vaga River. Forty-seven Americans held the first village, Nizhnyaya Gora. They had to pull back across half a mile of open snow under machine-gun fire, and seven of them reached the next position unhurt. The Allies fell back for six days. At midnight on 24 January the garrison of Shenkursk slipped out along an old logging trail, with about 100 wounded on sleds. The Red Army shelled the empty town in the morning.",
    "The last big fight was at Bolshie Ozerki, a village on the only winter road between Murmansk and Archangel. The Red Army took it in March. From 31 March to early April it threw thousands of men against American, British, Polish and Russian positions in the forest, and failed to break through.",
    { gallery: [
      { src: "bolshie-ozerki-sleds-1919.jpg", alt: "A line of horses pulling low sleds moves along a snow-covered track at the edge of a dark forest", caption: "Sleds carry supplies along the forest trail between Obozerskaya and the front at Bolshie Ozerki, 8 April 1919.", credit: "Sergeant Shotwell, US Army Signal Corps, US National Archives (111-SC-158865)", url: "https://catalog.archives.gov/id/313162773" },
      { src: "events/moore-obozerskaya-1919.jpg", alt: "A laughing officer in a fur cap holds up a long sword among a crowd of soldiers in helmets outside a wooden building", caption: "The captain of Company M, 339th Infantry, shows his men a sword taken from a Red Army officer killed near Bolshie Ozerki. Obozerskaya, 5 April 1919.", credit: "Sergeant Shotwell, US Army Signal Corps, US National Archives (111-SC-158851)", url: "https://catalog.archives.gov/id/313162745" }
    ] },
    { h: "Going home from Archangel" },
    "Families in Michigan sent petitions to Congress. At the front one company drew up a protest of its own, and newspapers wrote of a mutiny. Officers said later that it had been a misunderstanding. In February 1919 Wilson ordered the troops out as soon as the ice allowed. Wilds P. Richardson, who had spent twenty years in Alaska, arrived in April to see to it. Most of the men sailed in June.",
    "Two companies of American railwaymen, 720 men, had meanwhile gone to Murmansk. They repaired bridges and ran trains for the British general Charles Maynard until the end of July.",
    "In 1919 the army counted 553 casualties: 109 killed in battle, 35 dead of wounds, 81 dead of disease, 19 of accidents and other causes, 305 wounded and 4 prisoners who came back. In 1929 a party of veterans went to Russia and brought home 86 of the dead. Many of them lie at Troy, Michigan, under a statue of a polar bear.",
    { events: ["north-russia-expedition"] },
    { h: "Siberia: walking on eggs" },
    "William S. Graves was training a division in California when a coded message told him to take the next train to Kansas City. Newton D. Baker, the secretary of war, met him at the station and gave him Wilson's paper in a sealed envelope. \"Watch your step,\" Baker said. \"You will be walking on eggs loaded with dynamite.\" That was all the guidance Graves got.",
    "The 27th Infantry landed at Vladivostok from the Philippines on 15 and 16 August 1918, and the 31st five days later. By the end of September there were 8,952 Americans. Japan had promised to send a similar number. It sent about 70,000. Its general, Otani Kikuzo, announced that he commanded all the Allied troops. Graves told him politely that he had no orders to put Americans under Japanese command.",
    { gallery: [{ src: "events/vladivostok-parade-1918.jpg", alt: "A long column of American soldiers with rifles on their shoulders marches down a cobbled street past tall buildings", caption: "American troops march past the headquarters of the Czechoslovaks in Vladivostok, August 1918. A line of Japanese marines stands at the left.", credit: "Underwood & Underwood, US National Archives (165-WW-558C-4)", url: "https://catalog.archives.gov/id/533750" }] },
    { h: "Guarding a railway in a civil war" },
    "In November 1918 Admiral Kolchak seized power in Omsk as leader of the Whites. The British and French backed him and expected Graves to do the same. He refused. From April 1919 the Americans guarded 316 miles of railway in several pieces, from the coal mines at Suchan near the coast to the shores of Lake Baikal.",
    "That was not as neutral as it sounded. The trains carried Kolchak's guns, so his enemies in the villages saw the Americans as his helpers. Early on 25 June 1919 partisans fired from a hill into the tents of a platoon of the 31st Infantry at Romanovka, where nearly everyone was asleep. At least 19 Americans died within a short time. The platoon held out behind a woodpile and a log house until help came. The army then drove the partisans out of the Suchan valley.",
    "The other danger wore a White uniform. Grigory Semyonov, a Cossack leader paid by Japan, ruled the line east of Lake Baikal. He robbed trains and killed whom he liked. In October 1919 he tried to stop a shipment of rifles that Graves was sending through to Kolchak's army. On 10 January 1920 one of his armoured trains fired into a railway car full of sleeping Americans at Posolskaya and killed two of them.",
    { h: "The end in Siberia" },
    "By then Kolchak had lost. The Red Army was coming east along the railway, and the Czechoslovaks were at last on their way to the ships. The order to leave came at the end of December 1919. The last Americans sailed on 1 April 1920. The Japanese stayed until 1922.",
    "Allied officers, and at times the State Department, complained that Graves would not cooperate. Baker asked for details and found that the general had simply kept to his instructions. Graves himself wrote that he could never come to a satisfying conclusion about why the United States had gone into Siberia at all.",
    { events: ["siberia-expedition", "russian-civil-war"] },
    { h: "What it meant" },
    "Neither force was large enough to change the war in Russia, and nobody in Washington could say clearly what it was for. Baker, who had signed the orders, was still trying to explain them when he wrote the foreword to Graves's book in 1931."
  ],
  sources: ["ob-aef", "na-russia-army", "bentley-polar-bear", "army-siberia", "ww1museum-siberia", "historynet-romanovka", "wiki-polar-bear", "wiki-tulgas", "wiki-shenkursk", "wiki-bolshie-ozerki", "wiki-romanovka", "wiki-aef-siberia", "wiki-semyonov", "graves-foreword"],
  uncertain: "The details of the fights in North Russia rest mainly on Wikipedia, which draws on veterans' books. Shenkursk accounts agree that seven of the 47 men got back at first, and that others were found later. The dead in Siberia are counted as 170, 189 or nearly 200. For Romanovka the sources give 19 to 24 dead, between 200 and 400 attackers, and two different names for their leader. Japan's strength is put at 60,000 to 72,000."
},
{
 id: "aef-divisions-account",
 title: "The American divisions of the First World War",
 era: "ww1",
 topic: "The American divisions",
 intro: "Forty-three divisions crossed the Atlantic. Thirty of them fought. This is where their men came from, who led them, what they did and what it cost.",
 five: {
  "who": "Forty-three divisions of about 28,000 men each at full strength: regulars, National Guardsmen, drafted men and two divisions of Black soldiers.",
  "when": "From June 1917, when the first troops of the 1st Division landed, to the autumn of 1919, when the same division came home last.",
  "what": "The divisions were the units that did the fighting. The Army's own count is 50,280 killed in battle and 205,690 wounded.",
  "why": "The Allies wanted American men to fill their own ranks. Pershing wanted whole American divisions, twice as big as European ones, that could fight as an army.",
  "after": "All but a few were broken up in 1919. Their numbers, badges and nicknames were used again in the Second World War, and many are still in use."
 },
 photo: {
  "src": "events/varennes-28th-1918.jpg",
  "alt": "American soldiers with rifles walk in single file along a narrow railway track through a ruined town",
  "caption": "American infantry pass through Varennes, taken on the first day of the Meuse-Argonne offensive, 26 September 1918. The town lay in the path of the 28th Division from Pennsylvania.",
  "credit": "US Army Signal Corps, US National Archives (111-SC-22335)",
  "url": "https://catalog.archives.gov/id/55204369"
 },
 faces: {
  "Pershing": "pershing",
  "Edwards": "clarence-edwards",
  "Wood": "leonard-wood",
  "Duncan": "george-duncan",
  "Alexander": "robert-alexander",
  "Brown": "preston-brown",
  "Buck": "beaumont-buck",
  "Parker": "frank-parker",
  "Ely": "hanson-ely",
  "Hayward": "hayward",
  "Kuhn": "joseph-kuhn",
  "Lewis": "edward-lewis",
  "Hale": "harry-hale",
  "Smith": "william-r-smith",
  "Johnston": "william-johnston",
  "York": "",
  "Duffy": "duffy",
  "Donovan": "donovan",
  "Europe": "james-europe"
 },
 body: [
  "In the spring of 1917 the United States Army did not have a single division ready to fight. Eighteen months later 42 had reached France, and a 43rd, the 93rd, was serving with the French in separate regiments. General Leonard P. Ayres, the army's statistician, counted 29 that went into battle as divisions. This account takes them all, one by one.",
  "The facts come from the second volume of the army's Order of Battle, printed in 1931, which follows each division day by day. The figures for losses are from the table that Ayres published in 1919. The headquarters above them, the armies and corps, have an account of their own: The American Expeditionary Forces, unit by unit.",
  {
   "h": "What a division was"
  },
  {
   "table": [
    [
     "Part",
     "What it was"
    ],
    [
     "Two infantry brigades",
     "Four regiments of about 3,800 men each. The regiment was what a soldier called home"
    ],
    [
     "Three machine-gun battalions",
     "Mostly armed with French guns until the last weeks"
    ],
    [
     "One artillery brigade",
     "72 guns, nearly all of them French"
    ],
    [
     "Engineers, signals, medical and supply trains",
     "Roads, telephones, ambulances, food and shells"
    ],
    [
     "In all",
     "About 28,000 men, twice as many as a French, British or German division had by 1918"
    ]
   ]
  },
  "Pershing's staff chose this size in 1917. A big division could stay in battle longer before it had to be relieved, and the army had few trained generals and staff officers to go round. The price was that such divisions were clumsy. On the narrow roads of the Argonne they blocked each other for days.",
  {
   "h": "Three kinds of soldiers"
  },
  {
   "list": [
    "Regular Army, numbers 1 to 20. The first eight went to France. They kept the old regiments, but most of their men were new volunteers.",
    "National Guard, 26 to 42. These were state militias called into federal service. Men served beside neighbors, and governors watched over them.",
    "National Army, 76 to 93. These were made from the draft of 1917. Each trained in a huge wooden camp built in a few months."
   ]
  },
  "In August 1918 the army dropped the three names. By then the difference was fading, because every division was filled up with whoever came off the ships. The 82nd found that its draftees came from every state, and many had been born abroad. Its first commander in France, William P. Burnham, named it the All-American.",
  {
   "h": "The Regular divisions"
  },
  {
   "table": [
    [
     "Division",
     "From",
     "Main commanders",
     "What it did",
     "Dead / wounded"
    ],
    [
     "1st \"Big Red One\"",
     "Regular regiments from the Mexican border. In France from June 1917",
     "William L. Sibert, Robert Lee Bullard from December 1917, Charles P. Summerall from July 1918, Frank Parker from 18 October",
     "Cantigny, Soissons, Saint-Mihiel, Meuse-Argonne. 220 days in the line",
     "4,411 / 17,201"
    ],
    [
     "2nd \"Indianhead\"",
     "Formed in France from a brigade of army regulars and a brigade of marines",
     "Omar Bundy, James G. Harbord in July 1918, John A. Lejeune from 28 July",
     "Belleau Wood, Soissons, Saint-Mihiel, Blanc Mont, Meuse-Argonne",
     "4,478 / 17,752"
    ],
    [
     "3rd \"Rock of the Marne\"",
     "Camp Greene, North Carolina",
     "Joseph T. Dickman, Beaumont B. Buck from August 1918, Preston Brown from October",
     "Château-Thierry, the Marne, Meuse-Argonne",
     "3,177 / 12,940"
    ],
    [
     "4th \"Ivy\"",
     "Camp Greene, North Carolina",
     "George H. Cameron, John L. Hines from August 1918, Mark L. Hersey from the end of October",
     "The Vesle, Saint-Mihiel, Meuse-Argonne",
     "2,611 / 9,893"
    ],
    [
     "5th \"Red Diamond\"",
     "Camp Logan, Texas",
     "John E. McMahon, Hanson E. Ely from 18 October 1918",
     "Saint-Mihiel, Cunel, the crossing of the Meuse",
     "1,976 / 6,864"
    ],
    [
     "6th",
     "Camp McClellan, Alabama",
     "Walter H. Gordon",
     "A quiet front in the Vosges, then reserve in the Meuse-Argonne",
     "93 / 453"
    ],
    [
     "7th",
     "Camp Wheeler, Georgia",
     "Charles H. Barth, Edmund Wittenmyer from October 1918",
     "The Moselle front, with the attack of the Second Army in the last days",
     "296 / 1,397"
    ]
   ]
  },
  "The 1st Division was made up at the docks from regiments that had been on the Mexican border. Pershing found it badly trained that autumn and dismissed its commander, William L. Sibert. It became the division he trusted most. The 2nd was the odd one: half of it were marines, and from July 1918 its commander was a marine too, John A. Lejeune.",
  "The 1st took its nickname, the Big Red One, from its shoulder patch. The army approved a red figure 1 for it on 31 October 1918, less than two weeks before the Armistice.",
  { "gallery": [{ "src": "first-division-patch.svg", "color": true, "small": true, "label": "Insignia", "alt": "Shoulder patch: a red figure 1 on an olive green shield that comes to a point at the bottom", "caption": "The patch of the 1st Division. Its official description has included the green shield since 1927.", "credit": "US Army, drawing from Wikimedia Commons", "url": "https://commons.wikimedia.org/wiki/File:1st_Infantry_Division_SSI_(1918-2015).svg" }] },
  "On 15 July 1918 the last German offensive of the war crossed the Marne in front of the 3rd Division. Ulysses G. McAlexander's regiment bent its line into a horseshoe and stayed on the river bank. Three days later the 1st and 2nd Divisions struck at Soissons, and the Germans began the retreat that ended in November.",
  {
   "gallery": [
    {
     "src": "events/soissons-1918.jpg",
     "alt": "Soldiers in helmets dig into a steep grassy bank beside a path",
     "caption": "Men of the 16th Infantry, 1st Division, dig in behind a railway bank north of Chaudun, 18 July 1918.",
     "credit": "US Army",
     "url": "https://commons.wikimedia.org/wiki/File:Chaudun.jpg"
    }
   ]
  },
  {
   "events": [
    "cantigny",
    "belleau-wood",
    "rock-of-the-marne",
    "soissons-1918",
    "meuse-crossing-1918"
   ]
  },
  {
   "h": "The National Guard divisions"
  },
  {
   "table": [
    [
     "Division",
     "From",
     "Main commanders",
     "What it did",
     "Dead / wounded"
    ],
    [
     "26th \"Yankee\"",
     "The six New England states",
     "Clarence R. Edwards to October 1918, then F. E. Bamford",
     "Seicheprey, the Marne, Saint-Mihiel, the hills east of the Meuse. 193 days in the line",
     "2,135 / 11,325"
    ],
    [
     "27th \"New York\"",
     "New York",
     "John F. O'Ryan",
     "With the British: Ypres, the Hindenburg Line, the Selle",
     "1,785 / 7,201"
    ],
    [
     "28th \"Keystone\"",
     "Pennsylvania",
     "Charles H. Muir, William H. Hay from 25 October 1918",
     "The Marne, the Ourcq, Fismette, the Argonne",
     "2,551 / 11,429"
    ],
    [
     "29th \"Blue and Gray\"",
     "Delaware, Maryland, New Jersey, Virginia, Washington, D.C.",
     "Charles G. Morton",
     "The hills east of the Meuse in October 1918",
     "951 / 4,268"
    ],
    [
     "30th \"Old Hickory\"",
     "North Carolina, South Carolina, Tennessee",
     "Edward M. Lewis from July 1918, after several others",
     "With the British: Ypres, Bellicourt and the Hindenburg Line, the Selle",
     "1,629 / 7,325"
    ],
    [
     "32nd \"Red Arrow\"",
     "Michigan and Wisconsin",
     "William G. Haan. William Lassiter after the Armistice",
     "The Ourcq, Fismes, Juvigny, Romagne and the Côte Dame Marie",
     "2,915 / 10,477"
    ],
    [
     "33rd \"Prairie\"",
     "Illinois",
     "George Bell Jr.",
     "With the Australians and British on the Somme, then the Meuse-Argonne",
     "989 / 6,266"
    ],
    [
     "35th \"Santa Fe\"",
     "Missouri and Kansas",
     "William M. Wright, Peter E. Traub from July 1918",
     "The Argonne from 26 September to 1 October 1918",
     "1,067 / 6,216"
    ],
    [
     "36th \"Arrowhead\"",
     "Texas and Oklahoma",
     "William R. Smith",
     "Champagne, from Blanc Mont to the Aisne",
     "600 / 1,928"
    ],
    [
     "37th \"Buckeye\"",
     "Ohio",
     "Charles S. Farnsworth from May 1918",
     "The woods west of Montfaucon, then Belgium",
     "977 / 4,266"
    ],
    [
     "42nd \"Rainbow\"",
     "National Guard units from 26 states and Washington, D.C.",
     "Charles T. Menoher, Douglas MacArthur for the last days, Clement A. F. Flagler from 22 November 1918",
     "Champagne, the Ourcq, Saint-Mihiel, the Côte de Châtillon. 164 days in the line",
     "2,644 / 11,275"
    ]
   ]
  },
  "The 26th, from New England, was the first complete American division in France. It paid for that at Seicheprey in April 1918. Clarence R. Edwards was loved by his men and disliked at headquarters, and lost his command in the middle of the last battle. The 42nd was made up of units from 26 states so that no part of the country would be first. Douglas MacArthur, its chief of staff, is said to have remarked that it stretched over the land like a rainbow.",
  "In the 42nd's 165th Infantry, the old Irish 69th of New York, served three men who are still remembered: Father Duffy the chaplain, William J. Donovan, who later founded the OSS, and the poet Joyce Kilmer, who was killed on the Ourcq.",
  {
   "gallery": [
    {
     "src": "events/burial-42nd-1918.jpg",
     "alt": "A long line of soldiers walks across a field beside a wood, following a wagon",
     "caption": "A burial party of the 42nd Division in the summer of 1918.",
     "credit": "US Army Quartermaster Museum",
     "url": "https://commons.wikimedia.org/wiki/File:WWI_42nd_Division_burial_party.jpg"
    }
   ]
  },
  "The 27th and 30th Divisions never served in an American army at all. They fought under the British to the end and broke into the Hindenburg Line in September 1918. The 35th, from Missouri and Kansas, went to pieces in five days in the Argonne. The 32nd took one hard place after another, and a red arrow through a line became its badge.",
  {
   "events": [
    "seicheprey",
    "ourcq-fismette-1918",
    "exermont-1918",
    "blanc-mont",
    "kriemhilde-1918",
    "st-quentin-canal"
   ]
  },
  {
   "h": "The drafted divisions"
  },
  {
   "table": [
    [
     "Division",
     "From",
     "Main commanders",
     "What it did",
     "Dead / wounded"
    ],
    [
     "77th \"Liberty\"",
     "New York City",
     "George B. Duncan from May 1918, Robert Alexander from 27 August",
     "The Vesle, then the whole length of the Argonne forest. It advanced farther than any other, about 71 kilometers",
     "1,992 / 8,505"
    ],
    [
     "78th \"Lightning\"",
     "New Jersey, New York, Delaware",
     "James H. McRae from spring 1918",
     "Saint-Mihiel, Grandpré",
     "1,384 / 5,861"
    ],
    [
     "79th \"Cross of Lorraine\"",
     "Pennsylvania, Maryland, Washington, D.C.",
     "Joseph E. Kuhn",
     "Montfaucon, then the hills east of the Meuse",
     "1,419 / 5,331"
    ],
    [
     "80th \"Blue Ridge\"",
     "Virginia, West Virginia, Pennsylvania",
     "Adelbert Cronkhite. Samuel D. Sturgis Jr. after the Armistice",
     "Three times in the line in the Meuse-Argonne",
     "1,132 / 5,000"
    ],
    [
     "81st \"Wildcat\"",
     "North Carolina, South Carolina, Florida",
     "Charles J. Bailey",
     "The Vosges, then an attack east of Verdun from 9 November",
     "251 / 973"
    ],
    [
     "82nd \"All-American\"",
     "Georgia, Alabama and Tennessee at first, then every state",
     "William P. Burnham, George B. Duncan from 4 October 1918",
     "Saint-Mihiel, the hills east of the Argonne forest",
     "1,298 / 6,248"
    ],
    [
     "88th \"Clover Leaf\"",
     "Minnesota, Iowa, Illinois, North Dakota",
     "Edward H. Plummer, William Weigel from September 1918",
     "A quiet front in Alsace",
     "29 / 89"
    ],
    [
     "89th \"Middle West\"",
     "Missouri, Kansas, Nebraska and the states around them",
     "Leonard Wood in training, F. L. Winn, William M. Wright from September 1918",
     "Saint-Mihiel, Barricourt, the crossing of the Meuse",
     "1,433 / 5,858"
    ],
    [
     "90th \"Tough Ombres\"",
     "Texas and Oklahoma",
     "Henry T. Allen",
     "Saint-Mihiel, Meuse-Argonne from 19 October",
     "1,392 / 5,885"
    ],
    [
     "91st \"Wild West\"",
     "California and the northwestern states",
     "Frederick S. Foltz for a time, William H. Johnston from 29 August 1918",
     "Gesnes in the Meuse-Argonne, then Belgium",
     "1,414 / 4,364"
    ]
   ]
  },
  "The best known of them was the 77th from New York City. Its men were said to speak 42 languages, and few had ever been in a forest. They were sent into the Argonne, the worst forest on the front. On 2 October 1918 Charles W. Whittlesey led about 550 of them through a gap in the German line, and the gap closed behind them. The newspapers called them the Lost Battalion.",
  {
   "gallery": [
    {
     "src": "events/alexander-77th-1918.jpg",
     "alt": "A general sits at a table covered with maps and photographs, with three officers standing behind him",
     "caption": "Robert Alexander of the 77th Division studies air photographs of the Argonne with his chief of staff and aides, October 1918.",
     "credit": "US Army Signal Corps, US National Archives (111-SC-42747)",
     "url": "https://commons.wikimedia.org/wiki/File:111-SC-42747_-_NARA_-_55244695-cropped.jpg"
    }
   ]
  },
  "The way to reach them was from the side. On 7 October the 82nd and 28th Divisions attacked the hills on the forest's eastern edge. The next morning Alvin York of the 82nd came back from one of those hills with 132 prisoners.",
  "Leonard Wood, the most famous general in the country, trained the 89th Division in Kansas and was kept back when it sailed. Pershing did not want a rival in France. The 89th went without him and became one of the strongest divisions of the last weeks.",
  {
   "events": [
    "montfaucon-1918",
    "lost-battalion",
    "argonne-flank-1918",
    "flanders-americans-1918"
   ]
  },
  {
   "h": "The Black divisions"
  },
  {
   "table": [
    [
     "Division",
     "From",
     "Main commanders",
     "What it did",
     "Dead / wounded"
    ],
    [
     "92nd \"Buffalo\"",
     "Draftees from the whole country",
     "Charles C. Ballou. Charles H. Martin after the Armistice",
     "One regiment in the Argonne, the division on the Moselle",
     "176 / 1,466"
    ],
    [
     "93rd",
     "The 369th from New York, 370th from Illinois, 371st of draftees, 372nd from the Guard of several states and Washington, D.C.",
     "Roy Hoffman. The regiments served in French divisions",
     "Champagne, the Argonne, the Oise and Aisne",
     "584 / 2,582"
    ]
   ]
  },
  "The army kept Black and white soldiers apart. It planned to use most Black men as laborers, and did. Two divisions were formed for combat because Black leaders demanded it. The regiments of the 93rd were lent to the French, who treated them as soldiers and gave them medals. The 369th under William Hayward spent 191 days at the front. Its bandleader, James Reese Europe, took ragtime across France.",
  "The 92nd had the harder lot. It was kept with an army whose commanders expected it to fail, got little training together, and was judged for years by the confused fight of a single regiment in the Argonne. Freddie Stowers of the 371st died leading an attack on 28 September 1918. He received the Medal of Honor in 1991.",
  {
   "gallery": [
    {
     "src": "events/black-divisions-ww1.jpg",
     "alt": "Black officers in uniform pose in two rows with a small girl who holds a bunch of flowers",
     "caption": "Officers of the 367th Infantry, 92nd Division, in France. The regiment took the name Buffaloes. The army's caption gives the wrong division.",
     "credit": "International Film Service, US National Archives (165-WW-127A-114)",
     "url": "https://catalog.archives.gov/id/26431510"
    }
   ]
  },
  {
   "events": [
    "black-divisions-ww1"
   ]
  },
  {
   "h": "Thirteen that never fought as divisions"
  },
  {
   "table": [
    [
     "Division",
     "From",
     "Commanders in France"
    ],
    [
     "8th",
     "Camp Fremont, California. Only parts reached France. Thousands of its men went to Siberia",
     "William S. Graves in training, Eli A. Helmick"
    ],
    [
     "31st \"Dixie\"",
     "Alabama, Florida, Georgia",
     "LeRoy S. Lyon"
    ],
    [
     "34th \"Sandstorm\"",
     "Iowa, Minnesota, Nebraska, the Dakotas",
     "John A. Johnston. Beaumont B. Buck for a few days"
    ],
    [
     "38th \"Cyclone\"",
     "Indiana, Kentucky, West Virginia",
     "Robert L. Howze"
    ],
    [
     "39th \"Delta\"",
     "Arkansas, Louisiana, Mississippi",
     "Henry C. Hodges Jr."
    ],
    [
     "40th \"Sunshine\"",
     "California, Arizona, Colorado, Nevada, New Mexico, Utah",
     "Frederick S. Strong"
    ],
    [
     "41st \"Sunset\"",
     "Washington, Oregon, Idaho, Montana, Wyoming",
     "Hunter Liggett, Robert Alexander and others"
    ],
    [
     "76th",
     "New England and New York",
     "Harry F. Hodges"
    ],
    [
     "83rd \"Ohio\"",
     "Ohio and Pennsylvania. One regiment, the 332nd, was the only American infantry in Italy",
     "Edwin F. Glenn"
    ],
    [
     "84th \"Lincoln\"",
     "Illinois, Indiana, Kentucky",
     "Harry C. Hale"
    ],
    [
     "85th \"Custer\"",
     "Michigan and Wisconsin. One regiment, the 339th, went to North Russia",
     "Chase W. Kennedy"
    ],
    [
     "86th \"Black Hawk\"",
     "Illinois and Wisconsin",
     "Charles H. Martin"
    ],
    [
     "87th \"Acorn\"",
     "Arkansas, Louisiana, Mississippi, Alabama",
     "Samuel D. Sturgis Jr."
    ]
   ]
  },
  "Losses had to be made good. Divisions that reached France late were turned into depots or broken up, and their men were sent to others in a few days. When Robert L. Howze brought the 38th over in October 1918, he was soon left with a handful of men. To soldiers who had trained together for a year it was a bitter end. Many went into battle a week later among strangers.",
  {
   "h": "What it cost"
  },
  {
   "table": [
    [
     "Record",
     "Division",
     "Figure"
    ],
    [
     "Most men killed in battle",
     "2nd",
     "4,478"
    ],
    [
     "Longest time in the line",
     "1st",
     "220 days"
    ],
    [
     "Farthest advance against the enemy",
     "77th",
     "about 71 km"
    ],
    [
     "Most prisoners taken",
     "2nd",
     "12,026"
    ],
    [
     "Fewest losses of those in the line",
     "88th",
     "29 killed, 89 wounded"
    ]
   ]
  },
  "Seven Regular, eleven National Guard and eleven National Army divisions fought. More than half of all the Americans in France saw action, about 1,390,000 of 2,084,000. The Germans captured 4,480 Americans. The Americans captured 63,079 Germans.",
  "Pershing replaced commanders without mercy. In October 1918 alone Beaumont B. Buck, John E. McMahon and Clarence R. Edwards lost their divisions. George B. Duncan had been sent away as unfit that summer and talked his way back. Preston Brown, Frank Parker and Hanson E. Ely, who took over in the same month, were colonels or lower when the year began.",
  {
   "h": "Afterwards"
  },
  "After the Armistice the Third Army marched into Germany with veteran divisions. The others waited for ships. The last to leave was the 1st, which marched through New York and Washington in September 1919.",
  "In the next war the numbers came back. The 1st, 4th and 29th landed in Normandy on 6 June 1944, and the 82nd, now airborne, had jumped the night before. The 28th fought in the Ardennes and the 42nd reached Dachau.",
  {
   "events": [
    "third-army-rhine",
    "american-forces-germany",
    "d-day"
   ]
  }
 ],
 sources: [
  "ob-aef-2",
  "heraldry-1st-division", "ushmm-1st-division", "ayres-war-with-germany",
  "ob-aef",
  "abmc-section2",
  "abmc-section4",
  "na-black-soldiers-ww1",
  "park-92nd",
  "na-lost-battalion",
  "wiki-42nd",
  "wiki-stowers"
 ],
 uncertain: "The figures for dead and wounded were compiled by the army in 1919, and later counts differ a little. Dates of command also differ by a few days between sources. Nicknames and badges were often adopted only at the end of the war or after it. MacArthur's remark about the rainbow is known only from later accounts. Roy Hoffman of the 93rd and some generals who held a division for a short time have no biography here."
},
{
 "id": "marine-brigade-account",
 "title": "The marine brigade in the First World War",
 "era": "ww1",
 "topic": "The marine brigade",
 "intro": "One brigade of marines fought in the American army in France. It gave the Marine Corps its founding legend, and paid for it with more men than it had when it began. This account follows it from the first troopship to the last night on the Meuse, and tells which of the famous stories are true.",
 "five": {
  "who": "The 5th and 6th Marine Regiments and the 6th Machine Gun Battalion, about 8,500 men, led in turn by Charles A. Doyen, James G. Harbord, John A. Lejeune and Wendell C. Neville. Navy doctors, dentists and corpsmen went with them.",
  "when": "From 14 June 1917, when the first marines sailed, to 13 August 1919, when the brigade was broken up. Its battles ran from June to November 1918.",
  "what": "The brigade was half the infantry of the army's 2nd Division. It fought at Belleau Wood, Soissons, Saint-Mihiel, Blanc Mont and in the Meuse-Argonne, and was crossing the Meuse when the war ended.",
  "why": "The Marine Corps was a small force that guarded ships and occupied Caribbean ports. Its commandant wanted it in the great war, to prove that the country needed it.",
  "after": "Nearly 12,000 of its men were killed or wounded. The name made at Belleau Wood helped the Corps survive the lean years that followed. Its young officers led the landings in the Pacific a generation later."
 },
 "photo": {
  "src": "events/neville-leutesdorf-1919.jpg",
  "alt": "A general in an overcoat pins a medal on one of a row of young men in caps, while an officer smiles beside them",
  "caption": "Wendell C. Neville pins the French war cross on men of the marine brigade at Leutesdorf on the Rhine, 4 May 1919. The star and Indian head on his sleeve is the badge of the 2nd Division.",
  "credit": "Sergeant Hainlin, US Army Signal Corps, US National Archives (111-SC-159838)",
  "url": "https://catalog.archives.gov/id/313164782"
 },
 "faces": {
  "Doyen": "doyen",
  "Neville": "neville",
  "Harbord": "harbord",
  "Lejeune": "lejeune",
  "Catlin": "catlin",
  "Barnett": "barnett",
  "Feland": "feland",
  "Shearer": "shearer",
  "Turrill": "turrill",
  "Holcomb": "holcomb",
  "Daly": "daly",
  "Hamilton": "george-hamilton",
  "Janson": "janson",
  "Gibbons": "floyd-gibbons",
  "Butler": "smedley-butler",
  "Cates": "cates",
  "Talbot": "ralph-talbot",
  "Robinson": "robert-robinson",
  "Cunningham": "cunningham",
  "Stockham": "stockham",
  "Hulbert": "hulbert",
  "Pershing": "pershing"
 },
 "body": [
  "In April 1917 the United States Marine Corps had 13,725 men. Most Americans knew them, if at all, as the guards on warships. Nineteen months later the Corps had 75,101, and a wood in France had been given its name. One brigade, about 8,500 men at a time, had done that.",
  "This account rests mainly on the Marine Corps's own history, written by Major Edwin N. McClellan in 1920, on the navy's medical history, and on later work by the Marine Corps University and the US Naval Institute. Where they disagree, it says so.",
  {
   "h": "Who they were"
  },
  {
   "table": [
    [
     "Unit",
     "Made up of",
     "Commanders in 1918"
    ],
    [
     "4th Brigade",
     "258 officers and 8,211 men at full strength",
     "Charles A. Doyen to 6 May, James G. Harbord to mid-July, John A. Lejeune for three days in July, Wendell C. Neville to the end"
    ],
    [
     "5th Marine Regiment",
     "Three battalions. Many old hands. In France from June 1917",
     "Wendell C. Neville, then Logan Feland from July"
    ],
    [
     "6th Marine Regiment",
     "Three battalions. New volunteers, many of them from colleges",
     "Albertus W. Catlin to 6 June, then Harry Lee"
    ],
    [
     "6th Machine Gun Battalion",
     "Four companies",
     "Edward B. Cole to 10 June, then others"
    ],
    [
     "Navy medical staff",
     "Doctors, dentists, corpsmen and chaplains",
     "Attached to each battalion"
    ]
   ]
  },
  "The brigade belonged to the 2nd Division of the army. The other half of the division's infantry was the 3rd Brigade, regular soldiers of the 9th and 23rd Infantry. They fought side by side in every battle, and lost about as many men.",
  {
   "h": "Getting to the war"
  },
  "George Barnett, the commandant, had to argue for a place in the first convoy. The army had not asked for marines. Three transports took the 5th Regiment over in June 1917. In France it was split up to guard docks, and its officers feared that it would stay there. When the 6th Regiment arrived in the winter, Pershing put the two together as a fighting brigade.",
  "Among the men was Henry L. Hulbert, who was 50 and had a Medal of Honor from 1899. He had been in the Corps for 19 years and did not mean to be left at his desk.",
  {
   "events": [
    "marine-brigade-formed",
    "marines-verdun-1918"
   ]
  },
  {
   "h": "The road to Paris"
  },
  "On 27 May 1918 the Germans broke the French front on the Aisne, and in three days they were on the Marne. The 2nd Division was driven toward the gap in trucks and marched the rest. On 1 June it lay across the main road to Paris, about 45 miles from the city, while French troops streamed back through it.",
  "Here the first famous line belongs. A French officer advised the marines to retreat. Captain Lloyd W. Williams of the 5th Marines is said to have replied: \"Retreat, hell! We just got here.\" On 3 and 4 June the Germans came on through the wheat, and the marines stopped them with aimed rifle fire at distances the Germans had not met before.",
  {
   "h": "Belleau Wood"
  },
  "Belleau Wood is a small place, about a mile long and half a mile wide, full of boulders and ravines. The Germans filled it with machine guns. The first attack, on 6 June, was the worst. Turrill's battalion took Hill 142 at dawn. In the afternoon two battalions crossed open wheat without artillery support, because Harbord believed that the wood was nearly empty. By night 1,087 men were down.",
  {
   "gallery": [
    {
     "src": "events/wheat-belleau-1919.jpg",
     "alt": "A dirt road and a wide open field that slopes gently up to a line of small trees under a pale sky",
     "caption": "The ground that the 3rd Battalion of the 6th Marines had to cross on 6 June 1918, photographed on 8 April 1919 from the middle of its starting line.",
     "credit": "Sergeant Alfred Richards, US Army Signal Corps, US National Archives (111-SC-160625)",
     "url": "https://catalog.archives.gov/id/313166156"
    }
   ]
  },
  "Then came three weeks inside the wood. Berton W. Sibley's battalion attacked again on 8 June and was thrown back. John A. Hughes went in with his on 10 June and Frederic M. Wise with his on 11 June, and each took a piece of the wood. Officers lost their way among the trees and reported ground that they did not hold. On 11 June headquarters announced that the wood was taken. It was not. On the night of 13 June the Germans drenched it with mustard gas. Stockham gave his own mask to a wounded man and died of it.",
  "By the middle of the month the marines could hardly stand. The army's 7th Infantry took over for a week, and the 2nd Engineers had fought beside them as infantry all along. On 25 June a battalion under Shearer went in behind a heavy bombardment. Next morning he reported: \"Woods now U.S. Marine Corps entirely.\"",
  {
   "events": [
    "marines-6-june-1918",
    "belleau-wood"
   ]
  },
  {
   "h": "Four stories, and what is known"
  },
  {
   "table": [
    [
     "The story",
     "What the sources say"
    ],
    [
     "\"Retreat, hell! We just got here.\"",
     "Probably said by Lloyd W. Williams, who died nine days later. His commander, Frederic M. Wise, claimed it too"
    ],
    [
     "\"Do you want to live forever?\"",
     "Printed by Floyd Gibbons, who gave it to an unnamed sergeant. Daniel Daly later said that he had shouted something like it"
    ],
    [
     "The Germans called the marines Devil Dogs",
     "No German source has been found. American papers printed the name in April 1918, before the battle. \"Teufel Hunden\" is not even good German"
    ],
    [
     "The marines saved Paris",
     "The German advance was already slowing, and army divisions and the French stood there too. But the fight showed both sides that Americans would attack and keep attacking"
    ]
   ]
  },
  {
   "h": "What the wood cost"
  },
  "The brigade lost more than 4,300 men in June, about half its strength. The 2nd Division as a whole counted 1,811 battle deaths from 1 June to 10 July, and at least 1,062 of those were marines. The German units facing them lost about 3,500 in the wood and near it. On 30 June the French commander Jean Degoutte ordered that the place should be called the Wood of the Marine Brigade on all maps.",
  {
   "gallery": [
    {
     "src": "events/belleau-graves-1918.jpg",
     "alt": "People in long coats stand among rows of wooden crosses in the snow beside a wood",
     "caption": "Graves of marines who fell at Belleau Wood, in the winter after the battle.",
     "credit": "Underwood & Underwood, US National Archives (165-WW-177B-51)",
     "url": "https://catalog.archives.gov/id/31483044"
    }
   ]
  },
  "The surgeons, dentists and corpsmen of the navy lived through all of it with the marines. Weedon E. Osborne, a dentist, was killed on 6 June, and Orlando H. Petty, a surgeon, went on working in a wrecked and gassed station on 11 June. Both received the Medal of Honor.",
  {
   "h": "Soissons: two days in July"
  },
  "Three weeks later the brigade was driven to the forest of Retz in trucks, marched through it in rain and total darkness, each man holding on to the one in front, and sent straight into the attack at Soissons on 18 July. Some companies ran the last stretch to be on time. The 5th Marines went forward that day. Louis Cukela and Matej Kocak, two sergeants of the same company, both born in Austria-Hungary, each took machine guns alone.",
  "On 19 July the 6th Marines attacked by themselves over flat wheat fields, in full daylight, behind slow tanks. Half of them fell. Lieutenant Cates sent back a note from an old trench: he had two men left of his company and twenty others. It ended, \"I will hold.\" The navy surgeon Joel T. Boone twice went through the barrage for bandages. In two days the brigade lost 2,015 men.",
  "Harbord was then called away to run the supply services. John A. Lejeune took the brigade for three days and then the whole division, the first marine to lead one in battle. Neville got the brigade.",
  {
   "events": [
    "soissons-1918"
   ]
  },
  {
   "h": "Saint-Mihiel and Blanc Mont"
  },
  "Saint-Mihiel in September was easier. The brigade lost about 700 men around Thiaucourt and Jaulny, where the corpsman David E. Hayden won his medal in an open field.",
  "Then the French asked for help in Champagne. On 27 September General Henri Gouraud put his hand on a relief map, on the ridge of Blanc Mont, and told Lejeune that the Germans would have to fall back to the Aisne if it were taken. Lejeune said that his division could do it. On 3 October the marines and the 3rd Brigade came at the ridge from two sides and were on top in about three hours.",
  "The next day was among the worst of the war for the 5th Marines. They pushed on toward Saint-Étienne with open flanks and were shelled from three sides. Hulbert and Kocak were killed that day, and John H. Pruitt, who had taken forty prisoners the day before. The brigade lost 2,369 men. The Germans left the ground before Reims that they had held for four years.",
  {
   "events": [
    "saint-mihiel",
    "blanc-mont"
   ]
  },
  {
   "h": "The last night on the Meuse"
  },
  "On 1 November the 2nd Division broke the German line in the Argonne near Landres-et-Saint-Georges and went about nine kilometers in a day. Ten days later it stood on the Meuse. Everybody knew that German envoys were with Marshal Ferdinand Foch. The order to cross still came.",
  "On the night of 10 November two crossings were planned, each on footbridges that army engineers had made from planks and floats. Near Mouzon the 6th Marines waited for hours under shellfire. The bridges could not be laid, and they were sent back. At Létanne, farther south, George W. Hamilton sent the 1st and 2nd Battalions of the 5th Marines over in single file. One bridge was already gone. Shells cut the other while men were on it.",
  "By dawn fewer than a hundred men of the first battalion could be found. They went on fighting in the fog on the far side. A runner brought the news over the bridge, and at eleven o'clock it was over. A few minutes later Germans came out to swap souvenirs. The crossing had cost the 5th Marines 32 dead and 148 wounded. Lejeune called it the most trying night he had ever been through.",
  {
   "events": [
    "meuse-argonne",
    "meuse-crossing-1918",
    "armistice"
   ]
  },
  {
   "h": "Battle by battle"
  },
  {
   "table": [
    [
     "Place",
     "Dates in 1918",
     "Killed, wounded and missing in the brigade"
    ],
    [
     "Trenches near Verdun",
     "17 March to 13 May",
     "872"
    ],
    [
     "Belleau Wood and near it",
     "1 June to 10 July",
     "4,598"
    ],
    [
     "Soissons",
     "18 and 19 July",
     "2,015"
    ],
    [
     "Saint-Mihiel",
     "12 to 16 September",
     "about 700"
    ],
    [
     "Blanc Mont",
     "1 to 10 October",
     "2,369"
    ],
    [
     "Meuse-Argonne",
     "1 to 11 November",
     "about 1,260"
    ]
   ]
  },
  "All told that is close to 12,000, in a brigade of 8,500. In the whole American army in France about 2,460 marines were killed in action or died of their wounds. About 30,000 marines were sent to France in all.",
  {
   "h": "The other marines"
  },
  "The rest did work that is mostly forgotten. A second brigade guarded the ports, and Butler rebuilt the camp at Brest. Cunningham's airmen bombed railways in Belgium, where Talbot and Robinson fought twelve Germans. In Washington 305 women took over desks so that clerks could be sent to France. Black Americans were not allowed to join the Marine Corps at all.",
  {
   "gallery": [
    {
     "src": "events/women-marines-1919.jpg",
     "alt": "Four women in uniform jackets, long skirts and boots stand in front of posters with paste buckets and brushes",
     "caption": "Minette Gaby, May English, Lillian Patterson and Theresa Lake put up recruiting posters for the Marine Corps in New York, January 1919.",
     "credit": "Underwood & Underwood, US National Archives (165-WW-598A-4)",
     "url": "https://catalog.archives.gov/id/45567993"
    }
   ]
  },
  {
   "events": [
    "marine-aviation-1918",
    "women-marines-1918",
    "camp-pontanezen"
   ]
  },
  {
   "h": "What came of it"
  },
  "The marines guarded the Rhine until the summer of 1919, came home in August and were paid off within days. In the army there was lasting anger that so few marines had got so much of the glory.",
  "In the Corps the memory held. John W. Thomason drew and wrote it down in Fix Bayonets! in 1926. Holcomb, Cates and Lemuel C. Shepherd Jr. all came to lead the Corps. Earl H. Ellis, who had planned the brigade's last attacks, spent his remaining years on a plan for a war with Japan, from island to island. When it came, men of the old brigade were in charge.",
  {
   "events": [
    "marine-brigade-home",
    "guadalcanal"
   ]
  }
 ],
 "sources": ["abmc-aabe-1938", 
  "mcclellan-marines",
  "wiki-devil-dog",
  "usmcu-marines-ww1",
  "usmcu-belleau",
  "usni-corps-day",
  "usni-devil-dogs",
  "usni-soissons",
  "usni-final-night",
  "wfa-blanc-mont",
  "navy-medical-ww1",
  "thesis-6th-marines",
  "usmc-6th-marines",
  "usni-marines-western-front",
  "hewitt-women-marines",
  "wiki-belleau"
 ],
 "uncertain": "Loss figures differ from source to source. For Belleau Wood they run from about 4,300 to 5,000 for the brigade, depending on the dates and on whether gas cases are counted. The often quoted figure of 9,777 is for the whole 2nd Division, soldiers included. The famous sayings were written down later or by people who were not there. No portraits in the public domain were found of Julius S. Turrill, Lloyd W. Williams, George W. Hamilton and John W. Thomason. Benjamin S. Berry, Berton W. Sibley, John A. Hughes and Frederic M. Wise, who led battalions in the wood, have no biography here yet."
},
{
 "id": "rudolf-hess-account",
 "title": "Rudolf Hess, Hitler's deputy: from Munich to Spandau",
 "era": "ww2",
 "topic": "Rudolf Hess",
 "intro": "He was one of Hitler's first followers, his prison companion and his deputy. In May 1941 he flew alone to Scotland and never returned to power. He spent the remaining 46 years of his life as a prisoner.",
 "five": {
  "who": "Rudolf Hess, with Adolf Hitler, his teacher Karl Haushofer, the Duke of Hamilton, and the judges at Nuremberg.",
  "when": "Born on 26 April 1894. He was Hitler's deputy from April 1933, flew to Scotland on 10 May 1941 and died on 17 August 1987.",
  "what": "Hess helped to build the Nazi Party and ran it for Hitler. He then flew to Britain to offer peace on German terms, was locked up, and was sentenced to life in prison at Nuremberg.",
  "why": "He was devoted to Hitler and shared his ideas. The best supported reasons for the flight are that he wanted to spare Germany a war on two fronts and to win back his lost influence.",
  "after": "Martin Bormann took over his work. Hess was the last prisoner at Spandau, and his grave drew neo-Nazis until it was removed in 2011."
 },
 "photo": {
  "src": "hess-interrogation-1945.jpg",
  "alt": "A man in a coat and tall boots sits in a chair facing two American officers and a woman taking notes at a long desk",
  "caption": "Rudolf Hess, right, is questioned at Nuremberg by Colonel John Amen.",
  "credit": "US National Archives, 238-NT-663",
  "url": "https://catalog.archives.gov/id/570036394"
 },
 "faces": {
  "Albrecht Haushofer": "albrecht-haushofer",
  "Haushofer": "karl-haushofer",
  "Albrecht": "albrecht-haushofer",
  "Hamilton": "hamilton",
  "Kirkpatrick": "kirkpatrick",
  "Simon": "simon",
  "Kelley": "kelley",
  "Seidl": "seidl",
  "Pintsch": "pintsch",
  "Gustave Gilbert": "",
  "Griffith-Jones": "griffith-jones"
 },
 "body": [
  "Rudolf Hess spent about twenty years at Hitler's side and more than twice as long behind bars. His story touches the birth of the Nazi Party, the writing of Mein Kampf, the laws of the dictatorship, one of the strangest flights of the war, and the trial at Nuremberg.",
  "Much of it has been covered by legend. This page sets out what the records show, and marks the points that are still disputed.",
  {
   "events": [
    "hess-deputy",
    "hess-flight",
    "spandau"
   ]
  },
  {
   "h": "Early life and the First World War"
  },
  "Hess was born on 26 April 1894 in Alexandria, Egypt, where his father ran a trading business. He was sent to school in Germany and then trained for commerce in Switzerland and Hamburg.",
  "He volunteered in August 1914 and fought at Ypres and Verdun. Shrapnel wounded him near Verdun in June 1916, and a bullet hit him in the chest in Romania in August 1917. He then trained as a pilot. He joined a fighter squadron in October 1918, too late to see combat.",
  {
   "h": "Joining Hitler, 1919 to 1923"
  },
  "Hess came to Munich bitter about the defeat. He joined the Thule Society, a nationalist and antisemitic group, and a volunteer unit that helped to crush the socialist government in Bavaria. At the university he studied under Karl Haushofer, a retired general who taught that nations need Lebensraum, or living space.",
  "In 1920 he heard Hitler speak and joined the Nazi Party as member number 16. In 1921, when Hitler walked out of the party, Hess helped to bring him back as leader with sweeping powers. That November he was injured while protecting Hitler at a meeting in the Hofbräuhaus.",
  {
   "gallery": [
    {
     "src": "hess-haushofer-1920.jpg",
     "alt": "Two men stand side by side in front of a hedge, the older one in a long coat",
     "caption": "Karl Haushofer, left, and his student Rudolf Hess, about 1920.",
     "credit": "Friedrich V. Hauser, via Wikimedia Commons",
     "url": "https://commons.wikimedia.org/wiki/File:KarlHaushofer_RudolfHess.jpg"
    }
   ]
  },
  {
   "events": [
    "hitler-joins-dap",
    "nazi-party-named",
    "hitler-party-leader"
   ]
  },
  {
   "h": "The Beer Hall Putsch"
  },
  "On 8 November 1923 Hess was with Hitler at the Bürgerbräukeller in Munich, when the Nazis tried to seize power by taking the leaders of Bavaria prisoner. The march the next day ended in gunfire. Hess fled the country, came back of his own accord in 1924, and was sentenced to 18 months.",
  "He served about seven and a half months of it in Landsberg prison, in the same building as Hitler. Haushofer came from Munich to teach them both.",
  {
   "events": [
    "beer-hall-putsch"
   ]
  },
  {
   "h": "Did Hess write Mein Kampf?"
  },
  "For decades the answer was that Hitler dictated the book to Hess in his cell. The Nuremberg prosecutors said so in 1946, and Time magazine repeated it in 1987. Later research does not support this.",
  {
   "list": [
    "The historian Othmar Plöckinger, an editor of the critical edition of 2016, calls the story of Hess's large part in the book a legend. Hess's own letters from Landsberg give no hint of it.",
    "Drafts that survive show Hitler working at the typewriter himself. Most of the first volume was written that way in 1924.",
    "Hess did help to correct the text. The Historical Lexicon of Bavaria says that Ilse Pröhl, his future wife, edited the first volume with the journalist Josef Stolzing-Cerny, and that Hess revised the second.",
    "The idea of Lebensraum in the book may owe something to Haushofer, through Hess. Haushofer denied it, and historians disagree on how much."
   ]
  },
  "The first volume appeared on 18 July 1925 and the second in December 1926. About 12 million copies had been printed by 1945.",
  {
   "gallery": [
    {
     "src": "landsberg-1924.jpg",
     "alt": "Five men pose around a table with a vase of flowers in a prison room",
     "caption": "Prisoners at Landsberg, 1924. From left: Adolf Hitler, Emil Maurice, Hermann Kriebel, Rudolf Hess and Friedrich Weber.",
     "credit": "unknown photographer, via Wikimedia Commons",
     "url": "https://commons.wikimedia.org/wiki/File:Hitler,_Maurice,_Kriebel,_Hess,_Weber,_prison_de_Landsberg_en_1924.jpg"
    }
   ]
  },
  {
   "h": "Rise to deputy, 1925 to 1933"
  },
  "From 1925 Hess was Hitler's private secretary. He later opened the party's rallies at Nuremberg and introduced Hitler to the crowds. In December 1927 he married Ilse Pröhl, with Hitler as a witness. In December 1932 Hitler put him at the head of the party's new central political commission.",
  "Hitler became chancellor on 30 January 1933. On 21 April he made Hess Deputy Führer, with full power to decide party matters in his name. Hess became a minister in December.",
  {
   "gallery": [
    {
     "src": "hess-rohm-1932.jpg",
     "alt": "Two men in long uniform coats stand on the steps of a building beside a doorman",
     "caption": "Ernst Röhm, left, and Hess, center, outside the presidential palace in Berlin, about December 1932.",
     "credit": "press agency Robert Sennecke, Polish National Digital Archives",
     "url": "https://commons.wikimedia.org/wiki/File:3_1_0_17_12262_33680_Adolf_Hitler%E2%80%99s_deputy_Rudolf_Hess_and_SA_Chief_of_Staff_Ernst_R%C3%B6hm_on_the_stairs_of_the_Presidential_Palace_1932-12_(Robert_Sennecke)_Narodowe_Archiwum_Cyfrowe_PDM.jpg"
    },
    {
     "src": "hess-party-portrait.jpg",
     "alt": "Studio portrait of a dark-haired man in a black uniform with oak leaves on the collar",
     "caption": "Hess in uniform, a studio portrait for the party by Heinrich Hoffmann, undated.",
     "credit": "Heinrich Hoffmann, US National Archives, 242-HF-0044",
     "url": "https://catalog.archives.gov/id/162121255"
    }
   ]
  },
  {
   "events": [
    "hitler-chancellor",
    "hess-deputy"
   ]
  },
  {
   "h": "What the deputy did"
  },
  {
   "list": [
    "Laws: from July 1934 he took part in drafting all legislation, and from 1935 he had a say in the appointment of senior officials.",
    "War: he signed the conscription law of March 1935 and told Germans to accept \"guns instead of butter\".",
    "Persecution: prosecutors named him with Wilhelm Frick as in charge of carrying out the Nuremberg Laws of 1935. He privately protected Haushofer's wife, whose father was Jewish, and their sons.",
    "Conquest: he signed decrees on the Sudetenland and on the annexation of Polish land. The judges found that he had proposed laws discriminating against Jews and Poles.",
    "Succession: on 1 September 1939 Hitler named him next in line after Hermann Göring."
   ]
  },
  "How powerful was he? Albert Speer described a weak man on the margins, and many writers followed him. The biographer Manfred Görtemaker, who used Hess's own papers, argues that he was a key figure who ran the party while Hitler ran the government.",
  "His influence did shrink once the war began. Hitler was busy with his generals, and Bormann, Hess's own chief of staff, handled the daily business.",
  {
   "events": [
    "night-of-the-long-knives",
    "rearmament",
    "nuremberg-laws",
    "munich",
    "invasion-of-poland"
   ]
  },
  {
   "h": "Planning the flight"
  },
  "By the summer of 1940 France was beaten but Britain fought on. On 31 August Hess talked with Karl Haushofer about reaching peace. On 8 September he questioned Haushofer's son Albrecht, an expert on Britain, for two hours. Albrecht suggested a contact he knew: the Duke of Hamilton.",
  "Albrecht wrote to the duke on 23 September and proposed a meeting in Lisbon. British intelligence intercepted the letter, and Hamilton did not learn of it until March 1941. No answer came.",
  "In October Hess began to practice on a Messerschmitt Bf 110 at the factory airfield in Augsburg. He had extra fuel tanks and radio equipment fitted. He later said that he had set out three times before May 1941, first in December 1940, and had to turn back.",
  {
   "events": [
    "fall-of-france",
    "battle-of-britain",
    "sea-lion"
   ]
  },
  {
   "h": "The night of 10 May 1941"
  },
  {
   "table": [
    [
     "Time",
     "What happened"
    ],
    [
     "About 5:45 PM",
     "Hess takes off alone from Augsburg. He carries maps, a camera and medicines. A letter is left behind for Hitler."
    ],
    [
     "About 9:00 PM",
     "He is over the North Sea. He flies back and forth to wait for darkness."
    ],
    [
     "10:08 PM",
     "British radar picks him up off the coast of Northumberland. Fighters are sent up but do not catch him."
    ],
    [
     "About 11:00 PM",
     "He misses Dungavel House, the duke's home, in the dark, bails out by parachute and injures his foot."
    ],
    [
     "About 11:09 PM",
     "The empty aircraft crashes at Bonnyton Moor, near Eaglesham, south of Glasgow."
    ]
   ]
  },
  "The same night German bombers killed 1,436 people in London, more than in any other single raid on Britain.",
  {
   "gallery": [
    {
     "src": "hess-wreck-field-1941.jpg",
     "alt": "Soldiers and police stand around the broken tail and fuselage of an aircraft in a field",
     "caption": "The wreck of Hess's Messerschmitt at Bonnyton Moor, near Eaglesham, May 1941.",
     "credit": "Imperial War Museums, via Wikimedia Commons",
     "url": "https://commons.wikimedia.org/wiki/File:Rudolf_Hess_-_Bf_110D_Werk_Nr_3869_-_Wreckage_-_Bonnyton_Moor.jpg"
    },
    {
     "src": "hess-wreck-1941.jpg",
     "alt": "A British officer stands in a heap of twisted aircraft wreckage; a German cross shows on the fuselage",
     "caption": "A British officer looks over the wreck of Hess's aircraft at a Royal Air Force depot, 13 May 1941.",
     "credit": "War Office official photographer, Imperial War Museums, H 9553",
     "url": "https://commons.wikimedia.org/wiki/File:The_Flight_of_Rudolf_Hess_To_Britain_1941_H9553.jpg"
    }
   ]
  },
  {
   "events": [
    "hess-flight",
    "blitz"
   ]
  },
  {
   "h": "Capture"
  },
  "David McLean, the head ploughman of Floors Farm, found a man struggling with his parachute. The stranger gave his name as Captain Alfred Horn and said that he had a message for the Duke of Hamilton. The Home Guard came for him, and he was taken to Maryhill Barracks in Glasgow.",
  "Hamilton, who commanded the air base at Turnhouse, visited him on the morning of 11 May. The prisoner said: \"I am on a mission of humanity.\" He gave his real name and claimed that they had met during the Berlin Olympics of 1936. Hamilton did not recognize him. He reported at once to Winston Churchill.",
  "The Foreign Office sent Ivone Kirkpatrick, who had known Hess when he worked at the embassy in Berlin. He confirmed who the man was and questioned him on 13, 14 and 15 May.",
  {
   "h": "The offer"
  },
  "Anthony Eden, the foreign secretary, set out the terms in a statement to Parliament on 22 September 1943:",
  {
   "list": [
    "Germany would have a free hand in Europe.",
    "Britain would have a free hand in its empire, but would return Germany's former colonies.",
    "Russia counted as part of Asia. Germany had demands there, to be met by negotiation or by war.",
    "Britain would leave Iraq, where a revolt against it was under way.",
    "Citizens on both sides would be paid for property lost in the war.",
    "None of this could be agreed with Churchill's government."
   ]
  },
  "Hess denied the rumors of an early attack on Russia. He repeated his terms in June to the Lord Chancellor, Lord Simon, and signed them on 10 June. The answer was that there would be no talks with Hitler or his government.",
  {
   "h": "Why did he fly?"
  },
  "Hess always said that he wanted to end the bloodshed between two related peoples. The explanations below are not equally strong.",
  {
   "table": [
    [
     "Explanation",
     "For and against"
    ],
    [
     "To avoid a war on two fronts",
     "The judges at Nuremberg noted that he flew ten days after Hitler had fixed 22 June 1941 for the attack on the Soviet Union. Görtemaker takes the same view. Hess told the British that the rumors were baseless, so he gave no warning."
    ],
    [
     "To win back Hitler's favor",
     "He had lost ground to Bormann and to the generals. A peace with Britain would have restored him. This is an inference from his position, not something he stated."
    ],
    [
     "Real belief in a peace party",
     "Haushofer had told him that powerful people in Britain wanted peace. Hess badly misread the country. Hamilton belonged to no such group."
    ],
    [
     "Illness of mind",
     "Hitler's press said that he was deluded. British army doctors found him unstable but not insane. The months of careful planning speak against a sudden fit."
    ],
    [
     "Hitler sent him",
     "Hess denied it, and so did Hitler. His adjutant, Karlheinz Pintsch, wrote in 1948 that Hitler knew. He wrote it as a prisoner of the Soviets and may have been telling them what they wanted to hear."
    ],
    [
     "British intelligence lured him",
     "MI5 had read Albrecht's letter and thought of using it. No document has been found that shows a trap that worked."
    ]
   ]
  },
  "The most cautious answer joins the first three. Hess acted alone, in the belief that he was serving Hitler's aims.",
  {
   "events": [
    "barbarossa"
   ]
  },
  {
   "h": "Hitler's reaction"
  },
  "Pintsch brought Hess's letter to Hitler's mountain house on 11 May. Hitler was furious, and afraid that his allies would think he was seeking a separate peace. German radio said that Hess suffered from a mental disorder.",
  "On 13 May Joachim von Ribbentrop told Benito Mussolini in Rome that Hitler thought it \"the action of a lunatic\", and that Hess would be shot if he returned. The post of deputy was abolished. Bormann became head of the party office and grew into one of the most powerful men in Germany. Pintsch and Albrecht Haushofer were among those arrested.",
  "In Moscow, Stalin suspected that Britain and Germany were making a deal behind his back.",
  {
   "h": "Prisoner in Britain, 1941 to 1945"
  },
  "Hess spent three nights in the Tower of London in May 1941. He was then held at Mytchett Place in Surrey, code-named Camp Z. He grew convinced that his guards were poisoning him.",
  "On 16 June 1941 he threw himself over a staircase railing and broke his thigh. A year later, on 26 June 1942, he was moved to Maindiff Court, a hospital at Abergavenny in Wales. He was sometimes driven out into the countryside. He claimed to have lost his memory, and in February 1945 he stabbed himself with a bread knife, without serious harm.",
  {
   "h": "Nuremberg"
  },
  "Hess was flown to Germany in October 1945. He carried packets of food sealed with wax, which he wanted tested for poison. He told the American interrogators that he had lost his memory. Douglas Kelley, the prison psychiatrist, judged that the loss of memory was partly real and partly acted.",
  "On 30 November 1945 the court debated whether he was fit for trial. Hess then announced: \"Henceforth my memory will again respond to the outside world.\" He said that he had pretended for tactical reasons. The trial went on.",
  {
   "gallery": [
    {
     "src": "hess-cell-door.jpg",
     "alt": "A helmeted American soldier looks through the hatch of a heavy cell door",
     "caption": "A guard watches Hess through the hatch of his cell door in the Nuremberg jail. The watch was meant to prevent suicides.",
     "credit": "US National Archives, 238-NT-093",
     "url": "https://catalog.archives.gov/id/570035332"
    },
    {
     "src": "hess-dock.jpg",
     "alt": "Men in suits sit in a wooden dock while an American officer stands facing them with folded arms",
     "caption": "Hess in the dock at Nuremberg. The officer at the right is the prison psychologist, Gustave Gilbert.",
     "credit": "US National Archives, 238-NT-664",
     "url": "https://catalog.archives.gov/id/570036396"
    }
   ]
  },
  "Mervyn Griffith-Jones presented the case against him on 7 February 1946. Hess refused to testify, and his lawyer, Alfred Seidl, told the court that he did not accept its authority. In his last statement, on 31 August, Hess praised Hitler and ended: \"I do not regret anything.\"",
  {
   "table": [
    [
     "Charge",
     "Verdict on 1 October 1946"
    ],
    [
     "Conspiracy",
     "Guilty"
    ],
    [
     "Crimes against peace",
     "Guilty. He had supported the preparations for war against Austria, Czechoslovakia and Poland."
    ],
    [
     "War crimes",
     "Not guilty. His office had passed on criminal orders, but the judges did not find him closely enough connected."
    ],
    [
     "Crimes against humanity",
     "Not guilty, for the same reason."
    ]
   ]
  },
  "The sentence was life in prison. The Soviet judge, Iona Nikitchenko, wanted him hanged.",
  {
   "events": [
    "nuremberg-opens",
    "nuremberg-verdicts"
   ]
  },
  {
   "h": "Forty years in Spandau"
  },
  "On 18 July 1947 Hess and six others were taken to Spandau Prison in Berlin, where he was prisoner number 7. The four Allied powers guarded it in turn, a month at a time. The rules allowed few letters and short visits. Hess refused to let his family see him until 1969.",
  "The others left one by one. After Albert Speer and Baldur von Schirach walked out in 1966, Hess was alone in a prison of 147 cells. His son, Wolf Rüdiger Hess, led a campaign for his release, and Western governments were willing. The Soviet Union refused every time.",
  {
   "gallery": [
    {
     "src": "spandau-1951.jpg",
     "alt": "The turreted brick gatehouse of a prison",
     "caption": "The gate of Spandau Prison, 1951.",
     "credit": "US Army, via Wikimedia Commons",
     "url": "https://commons.wikimedia.org/wiki/File:6th_Inf_Regt_Spandau_Prison_1951.jpg"
    },
    {
     "src": "spandau-guard-1983.jpg",
     "alt": "A platoon of American soldiers in dress uniform stands at attention in front of brick prison buildings",
     "caption": "American soldiers of the Berlin Brigade at Spandau, 1983. Hess was then the only prisoner.",
     "credit": "US Army, via Wikimedia Commons",
     "url": "https://commons.wikimedia.org/wiki/File:Berlin_Brigade,_Spandau_Prison_(1983).jpg"
    }
   ]
  },
  {
   "h": "Death, 17 August 1987"
  },
  "Hess was found in the small summer house in the prison garden with an electrical extension cord around his neck. He was 93. He was pronounced dead at the British Military Hospital at 4:10 PM. A note to his family was in his pocket.",
  "The four powers held an autopsy and an inquiry by the Royal Military Police. They concluded that he had hanged himself. His son and Seidl did not accept this and spoke of murder. The British reports were released to the public in 2013.",
  "The prison was demolished so that it could not become a place of pilgrimage. The family buried him at Wunsiedel in Bavaria, and neo-Nazis gathered there each August. In July 2011 the parish ended the lease. With the family's agreement, the grave was removed, and the remains were cremated and scattered at sea.",
  {
   "events": [
    "spandau"
   ]
  },
  {
   "h": "Myths and open questions"
  },
  {
   "table": [
    [
     "Claim",
     "What is known"
    ],
    [
     "The prisoner was a double",
     "Disproved. In 2019 scientists compared a blood sample taken from the prisoner in 1982 with a living male relative. They concluded that the prisoner was Hess."
    ],
    [
     "He was murdered in 1987",
     "The inquiry of 1987 found suicide, and a second British inquiry in 1989 found no grounds for the claim. Critics point to his frailty and say that the note reads like an older one."
    ],
    [
     "He was a martyr for peace",
     "He offered peace only on terms that left Europe to Hitler. He kept his faith in Hitler and never expressed regret."
    ],
    [
     "All the files are open",
     "No. Some British papers were weeded or destroyed, and some are said to be still closed."
    ]
   ]
  },
  "Part of his aircraft survives. The rear fuselage belongs to the Imperial War Museums, and one engine is shown at the National Museum of Flight in East Lothian, Scotland."
 ],
 "sources": [
  "hansard-hess-1943",
  "imt-hess",
  "nca-hess",
  "imt-hess-case",
  "avalon-ribbentrop-duce",
  "imt-hess-memory",
  "imt-hess-seidl",
  "imt-hess-last",
  "imt-dissent",
  "tna-hess",
  "tna-haushofer-letter",
  "rmp-hess",
  "hansard-hess-1987",
  "lemo-hess",
  "ushmm-hess",
  "hlb-mein-kampf",
  "plockinger-mein-kampf",
  "brechtken-mein-kampf",
  "ja-gortemaker",
  "hz-gortemaker",
  "zdf-hess",
  "smithsonian-hess-flight",
  "smithsonian-hess-poison",
  "iwm-hess",
  "slater-hess",
  "bmmhs-hess",
  "beacon-hess",
  "spartacus-albrecht",
  "reporter-hess",
  "time-hess-1987",
  "lobster-hess-dna",
  "irishtimes-hess-grave",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 14, page 181",
   "publisher": "Martin Gilbert"
  },
  "wiki-hess",
  "wiki-pintsch",
  "wiki-spandau"
 ],
 "uncertain": "Many details of his youth, the exact times of the flight and daily life in Spandau rest on Wikipedia, which cites books by Roy Nesbit and Georges van Acker, Roger Manvell and Heinrich Fraenkel, and Norman Goda. Those books, and Manfred Görtemaker's biography, were not read for this page; Görtemaker is cited from reviews. The military police reports are scans that could not be read as text, so their findings are cited from the government's answer to Parliament. Sources differ on where Hess fled in 1923 (Austria or Switzerland), on his sentence (18 or 15 months), and on the day Lord Simon saw him (9 or 10 June 1941)."
},
{
  id: "night-of-the-long-knives", title: "The Night of the Long Knives: a detailed account", era: "peace", topic: "The Night of the Long Knives",
  intro: "Over three days in the summer of 1934, Hitler had the leaders of his own storm troopers murdered, settled old scores with other enemies, and then made it legal.",
  five: {
    who: "Adolf Hitler, Hermann Göring, Heinrich Himmler and Reinhard Heydrich ordered and organized it. The SS and the Gestapo did the killing, with weapons and transport from the army. The dead were SA leaders, above all Ernst Röhm, and conservatives, Catholics, old rivals and bystanders.",
    when: "30 June to 2 July 1934.",
    what: "SA leaders were arrested at Bad Wiessee, in Munich and in Berlin, and shot without trial. Former chancellor Kurt von Schleicher and his wife were killed at home. About 90 victims are known by name.",
    why: "Röhm wanted his millions of storm troopers to become the new army. The generals would not have it, and Hitler needed the generals. Göring and the SS leaders wanted a rival out of the way. The plot they said they were stopping did not exist.",
    after: "The cabinet declared the murders legal on 3 July. The SS became independent, and the SA lost its power. When President Hindenburg died on 2 August, Hitler took his office too, and every soldier swore obedience to him by name." },
  photo: { src: "hitler-rohm-blomberg-1933.jpg", alt: "Hitler, in uniform, bends to take flowers from a small child while uniformed men around him smile, the stout Ernst Röhm just behind him",
    caption: "Hitler takes flowers from a child in Hanover, 23 or 24 September 1933. Ernst Röhm is the stout man just to the right of him. Nine months later Hitler had him shot.",
    credit: "Press photograph distributed by Atlantic Photo, National Digital Archives of Poland", url: "https://commons.wikimedia.org/wiki/File:3_1_0_17_12363_2_1_34353_Stahlhelm-Bund_Rally_Reichsf%C3%BChrertagung_Hannover_23-24_Sept_1933_March_through_the_city_Hitler,_R%C3%B6hm,_Franz_Seldte,_R_Hess,_General_v_Blomberg_Flowers_to_Hitler_(Atlantic_Photo)_Narodowe_Archiwum_Cyfrowe_PD.jpg" },
  faces: { "Jung": "edgar-jung", "Bose": "bose", "Strasser": "gregor-strasser", "Willi Schmid": "willi-schmid" },
  body: [
    "Early on 30 June 1934 a line of cars drew up outside a lakeside hotel in Bavaria. Hitler got out, went upstairs and arrested one of his oldest allies in his bedroom. By the evening of the next day Ernst Röhm was dead, and so were dozens of others who had never been near the place.",
    "The regime called it the \"Röhm Putsch\", as if it had put down a revolt. There was no revolt. The historian Peter Longerich calls the putsch a badly made lie and argues that the name should be dropped.",
    { h: "An army of brown shirts" },
    "The Sturmabteilung, or SA, had fought the Nazi Party's street battles since 1921. Röhm took command of it in January 1931. After Hitler became chancellor it swelled with new members, many of them unemployed and hoping for a job. By June 1934 it had close to three million men, and some accounts say four million. The Treaty of Versailles limited the German army, the Reichswehr, to 100,000.",
    "Röhm and his men felt cheated. They had helped to win power, and the old elites still ran the army, the ministries and industry. SA men talked of a \"second revolution\". Röhm wanted the SA to become the core of a people's army and to absorb the Reichswehr.",
    { events: ["versailles", "hitler-party-leader", "hitler-chancellor", "enabling-act"] },
    { gallery: [{ src: "rohm-breslau-1933.jpg", alt: "A stout uniformed man speaks from a high platform hung with garlands and a swastika, with rows of uniformed men below", caption: "Röhm speaks to an SA rally in Breslau, 8 October 1933. The archive also names Edmund Heines and Karl Ernst as present. All three were shot within nine months.", credit: "Robert Sennecke, National Digital Archives of Poland", url: "https://commons.wikimedia.org/wiki/File:3_1_0_17_12796_40113_Sturmabteilung_rally_Breslau_1933-10_80_000_SA_men_Nazi_leader_Ernst_R%C3%B6hm,_Edmund_Heines,_Karl_Ernst,_Prince_August_Wilhelm_of_Hohenzollern_(Robert_Sennecke_Archiwum_Cyfrowe_Public_domain).jpg" }] },
    { h: "Why Hitler chose the generals" },
    "Hitler wanted a modern army that could fight a war, and only the professional officers could build one. On 28 February 1934 he had the defence minister, Werner von Blomberg, and Röhm sign an agreement. The Reichswehr alone would bear arms. The SA was left with training and border duties. Röhm signed, and is said to have mocked Hitler afterwards.",
    "There was a second reason. President Hindenburg was old and ill. Hitler meant to take over his office, and for that he needed the army on his side.",
    "Röhm also had enemies inside the party. Göring had founded the Gestapo in Prussia, and in April 1934 he handed it to Himmler, who put Heydrich in charge. From then on the three worked to turn Hitler against Röhm. Their men watched him and collected rumours. Papers appeared that seemed to show the SA arming for a rising. One was a supposed order from Röhm, which turned up on the desk of the chief of military intelligence on 26 June.",
    { h: "A speech in Marburg" },
    "On 17 June the vice-chancellor, Franz von Papen, spoke at the University of Marburg. He attacked the muzzled press, the terror and the talk of a second revolution. The words were not his own. They had been written by Edgar Jung, a conservative lawyer on his staff.",
    "The Propaganda Ministry stopped the text from being printed. The American ambassador, William E. Dodd, reported that police took newspapers from sellers, and from people sitting in cafés. Jung had copies run off and passed around all the same. On 25 June he was arrested.",
    "On 21 June Hitler went to see Hindenburg at his estate at Neudeck. Blomberg met him there with a blunt message: bring the SA under control, or the president would declare martial law and let the army do it.",
    { h: "The trap is set" },
    "In the last week of June the SS, the Gestapo and the army prepared together. SS and SD officers were told in Berlin that the SA was about to revolt. General Walter von Reichenau of the Defence Ministry worked out the details with Himmler. The army went on alert and lent the SS barracks, weapons and trucks. On 29 June a newspaper article under Blomberg's name declared that the army stood behind Hitler.",
    "On 28 June Hitler told Röhm to gather the SA leaders at Bad Wiessee, a spa south of Munich where he was taking a cure. The meeting was set for the morning of 30 June. Most of the SA was about to go on leave for the whole of July. That is an odd moment to plan a revolt.",
    { h: "The morning at Bad Wiessee" },
    "Hitler flew through the night and landed in Munich at about 4:30 in the morning. At the Bavarian Interior Ministry he confronted the city's police chief, August Schneidhuber, and another SA general, Wilhelm Schmid. He shouted that they were traitors and tore the insignia from their uniforms. Then he drove on to Wiessee.",
    "Hitler's driver, Erich Kempka, described the scene in 1954. The cars rolled quietly up to the Hotel Hanselbauer. Hitler went into Röhm's room with a whip in his hand, followed by detectives with drawn pistols, and said: \"Röhm, you are under arrest.\" Edmund Heines, the SA leader from Silesia, was found with a young SA man and would not get dressed. Hitler threatened to have him shot on the spot. The prisoners were locked in the laundry room while a bus was hired to take them to Munich.",
    "By Kempka's account a truck full of armed SA men drove up before the bus left. They could have freed their leader. Hitler ordered them back to Munich, and they went.",
    { h: "Stadelheim prison" },
    "At about ten o'clock Joseph Goebbels gave Göring in Berlin the signal to begin. The code word was Kolibri, German for hummingbird.",
    "That evening Sepp Dietrich, who commanded Hitler's SS bodyguard, had six SA leaders shot in the yard of Stadelheim prison in Munich. They were Schneidhuber, Wilhelm Schmid, Heines, Hans Hayn, Peter von Heydebreck and Hans Erwin von Spreti.",
    { gallery: [{ src: "stadelheim-list-1934.jpg", zoom: true, label: "Document", alt: "A typed list of names with pencil crosses beside several of them, one name struck out and one marked as released", caption: "The list of prisoners brought to Stadelheim on 30 June 1934. Schneidhuber heads it, and Röhm's name stands among the others. Several names are marked with a cross.", credit: "Stadelheim prison, from the files of the Berlin Document Center", url: "https://commons.wikimedia.org/wiki/File:Stadelheimdetainees.jpg" },
      { src: "rohm-death-record-1934.jpg", zoom: true, label: "Document", alt: "A printed form filled in by hand in old German script", caption: "Röhm's death record of 4 July 1934. It says that he died at the prison's address on 1 July at six in the afternoon. A pencil note in the margin adds: shot.", credit: "Munich registry office", url: "https://commons.wikimedia.org/wiki/File:SUR%C3%B6hm.jpg" }] },
    "Hitler hesitated over Röhm for a day. On 1 July he sent Theodor Eicke, the commandant of Dachau, to the prison with his adjutant Michael Lippert. They left a pistol in the cell and gave Röhm ten minutes to kill himself. No shot came. They went back in and shot him. William L. Shirer reports that he had said: \"If I am to be killed, let Adolf do it himself.\"",
    { h: "Berlin and beyond" },
    "In Berlin Göring and Himmler ran the operation, and it reached far past the SA. Karl Ernst, the Berlin SA leader, was about to leave on his honeymoon when he was seized near Bremen and flown back. He was shot at the barracks of Hitler's bodyguard in Lichterfelde.",
    "Kurt von Schleicher, the last chancellor before Hitler, was shot in his villa outside Berlin. His wife, Elisabeth von Schleicher, was killed with him. His friend Ferdinand von Bredow heard the news in a hotel. He was offered shelter in an embassy and turned it down, and he was shot at his own front door later that day. Both men were army generals.",
    "At Papen's office an SS squad shot his press chief, Herbert von Bose, from behind. Jung was shot too, and his body was left near Oranienburg. Papen was only held at home. Erich Klausener, who led the Catholic lay movement in Berlin, was shot in his office at the Transport Ministry.",
    "Some killings were revenge. Gustav von Kahr had stopped Hitler's putsch in Munich in 1923. He was 71 and long retired when SS men took him to Dachau and shot him. Gregor Strasser, once the second man in the party, had broken with Hitler in 1932. He was shot in a Gestapo cell and left to bleed to death. The journalist Fritz Gerlich, who had mocked Hitler in print, had been a prisoner for more than a year.",
    "Willi Schmid was a music critic. The SS had the wrong man. They came for him while he was playing the cello at home, and days later they sent his wife a sealed coffin with orders not to open it.",
    { events: ["beer-hall-putsch", "dachau"] },
    { h: "The dead: some of the names" },
    { table: [
      ["Person", "Who", "Where killed"],
      ["Ernst Röhm", "Chief of the SA", "Stadelheim prison, Munich"],
      ["Edmund Heines", "SA leader and police chief in Breslau", "Stadelheim prison"],
      ["August Schneidhuber", "SA leader and police chief in Munich", "Stadelheim prison"],
      ["Wilhelm Schmid", "SA leader in Upper Bavaria", "Stadelheim prison"],
      ["Hans Hayn", "SA leader in Saxony", "Stadelheim prison"],
      ["Peter von Heydebreck", "SA leader in Pomerania", "Stadelheim prison"],
      ["Hans Erwin von Spreti", "Röhm's adjutant", "Stadelheim prison"],
      ["Karl Ernst", "SA leader in Berlin", "Lichterfelde barracks, Berlin"],
      ["Kurt von Schleicher", "General, chancellor in 1932 and 1933", "At home near Potsdam"],
      ["Elisabeth von Schleicher", "His wife", "The same house. She died on the way to hospital"],
      ["Ferdinand von Bredow", "General, former head of military intelligence", "At home in Berlin"],
      ["Gregor Strasser", "Former Nazi leader", "Gestapo headquarters, Berlin"],
      ["Herbert von Bose", "Papen's press chief", "The vice-chancellor's office, Berlin"],
      ["Edgar Jung", "Author of Papen's speech", "In or near Berlin"],
      ["Erich Klausener", "Catholic leader and official", "The Transport Ministry, Berlin"],
      ["Gustav von Kahr", "Former head of the Bavarian government", "Dachau"],
      ["Fritz Gerlich", "Journalist", "Dachau"],
      ["Willi Schmid", "Music critic, killed by mistake", "Dachau"]
    ] },
    { h: "How many were killed?" },
    "Hitler told parliament on 13 July that 77 people had died. By his count 61 were shot, 13 were killed resisting arrest and 3 killed themselves. Historians have found more. The U.S. Holocaust Memorial Museum says that 90 victims are known by name and that the total was probably about 100. Rainer Orth's study counts 89 certain victims and two uncertain ones. More than 1,100 people were arrested.",
    "Older books give 150 to 200, or even more than 1,000. No list of names supports those figures. The killers burned papers, so the full number may never be known.",
    { h: "Making murder legal" },
    "On 3 July the cabinet passed a law of one sentence. It declared the measures of 30 June, 1 July and 2 July legal, as emergency defence of the state. Hitler, Interior Minister Wilhelm Frick and Justice Minister Franz Gürtner signed it. Prosecutors who had begun to investigate were told to stop.",
    "Hitler defended himself before parliament on 13 July. He said that Röhm and Schleicher had plotted together with a foreign power. No proof was ever shown. If anyone asked why he had not gone to the courts, he answered: \"At that hour I was responsible for the fate of the German nation and the supreme judge of the German people.\" The lawyer Carl Schmitt praised the speech in a legal journal, under the title \"The Führer protects the law\".",
    "Goebbels gave the public another story. He dwelt on Röhm's homosexuality and on drunken parties in the SA. Hitler had known about Röhm for years, and the newspapers had printed it in 1932. After the purge the persecution of gay men grew much worse.",
    { h: "Germany and the world look on" },
    "Many Germans were relieved. They had disliked the brawling storm troopers and thought that Hitler had restored order. The papers printed a telegram of thanks from Hindenburg. It is doubtful that he wrote it.",
    "The army's leaders were pleased as well, and hardly protested at the murder of two of their own generals. Hitler admitted to a closed meeting in January 1935 that Schleicher and Bredow had been shot in error. The press did not report it.",
    "Dodd was not fooled. He called Hitler's speech \"a completely ex parte one-sided denunciation of persons who can no longer appear in their own defence\". He described a public mood of \"widespread uncertainty and fear\".",
    { h: "What it changed" },
    { list: [
      "The SS. On 20 July 1934 Hitler freed it from the SA and put it directly under himself, as a reward. It took over the concentration camps, with Eicke as inspector, and by 1936 the whole police.",
      "The SA. Viktor Lutze, who had informed on Röhm, became its chief. It shrank from 2.9 million men in August 1934 to 1.2 million in April 1938. It was still used for violence, as in the November pogrom of 1938.",
      "The presidency. Hindenburg died on 2 August. Hitler joined the president's office to his own and called himself Führer and Reich Chancellor.",
      "The army. On the day Hindenburg died, Blomberg and Reichenau had every soldier swear \"unconditional obedience\" to Hitler by name. The generals had destroyed a rival and tied themselves to a dictator. They also got a stronger rival, because the SS went on to build troops of its own."
    ] },
    "The deepest change was in what the state allowed itself. Hitler had ordered people killed without a trial, had said so aloud, and nobody stopped him. In October 1943 Himmler spoke to SS generals in Posen about the murder of the Jews. He reminded them of 30 June 1934, when, he said, they had not hesitated to do their duty as ordered.",
    { events: ["hitler-fuhrer", "rearmament", "kristallnacht"] },
    { h: "Who answered for it" },
    { table: [
      ["Person", "What became of him"],
      ["Hermann Göring", "Condemned to death at Nuremberg. He killed himself in 1946."],
      ["Heinrich Himmler", "Killed himself in British custody in 1945."],
      ["Reinhard Heydrich", "Died in 1942 of wounds from an attack in Prague."],
      ["Theodor Eicke", "Killed in 1943, when his plane was shot down in Ukraine."],
      ["Sepp Dietrich", "Sentenced to 18 months by a Munich court in May 1957."],
      ["Michael Lippert", "Sentenced to 18 months in the same trial, for his part in killing Röhm."],
      ["Kurt Gildisch", "Shot Klausener. Sentenced to 15 years in Berlin in 1953."]
    ] },
    "At Nuremberg, Frick swore that the victims \"were just killed on the spot\". He called it \"the first illegal act by the Party since the accession to power\". By 1934 thousands had already been locked up without trial, and some had been murdered, so that was not true.",
    { h: "Where the name comes from" },
    "\"Long knives\" goes back to an old British legend of a treacherous feast, at which Saxons drew hidden knives and killed their hosts. The Nazis had used the phrase themselves before 1934. A marching song told SA men to sharpen the long knives, and The Times reported in 1932 that Nazi speakers promised a \"night of the long knives\". The name stuck, although the killing lasted three days and was done with guns."
  ],
  sources: ["ushmm-rohm", "krausnick-1934", "longerich-purge", "hancock-2011", "ghi-kempka", "frus-1934-193", "frus-1934-200", "frus-dodd-1934", "avalon-law-1934", "hitler-speech-1934", "frick-affidavit", "imt-sa", "eberstein-1946", "lemo-rohm-putsch", "lemo-rohm", "barch-marburg", "ushmm-77", "ushmm-oath", "ushmm-head-of-state", "ndb-dietrich", "yv-posen", "rohm-death-record", "hlb-rohm-putsch", "wiki-long-knives", "wiki-long-knives-victims"],
  uncertain: "The hour of Röhm's death differs. His death record and the historian Helmut Krausnick say six in the evening, while other accounts say ten to three in the afternoon. Schleicher's murder is put at half past ten or at half past twelve. The day and place of Jung's death are also not certain: 30 June in Berlin, or 1 July at Oranienburg. Shirer wrote that Heines was shot outside the hotel, but the prison's list shows that he was brought to Stadelheim. Kempka told his story twenty years later, was a loyal follower of Hitler, and gave unreliable statements after the war. How far Hitler himself believed in the plot is still debated.",
  note: "These points rest on Wikipedia and the books it cites: the agreement's aftermath, Blomberg's warning at Neudeck, the killings of Bredow, Bose, Strasser, Kahr and Willi Schmid in detail, the Hindenburg telegram, the SA's later numbers, Carl Schmitt's article, the trial of Gildisch, Hitler's words of January 1935 and the history of the name. Longerich's, Hancock's and Orth's studies were known here only from extracts, an abstract and citations, not read in full."
},
{
 "id": "ss-account",
 "title": "The SS: from Hitler's bodyguard to a criminal organization",
 "era": "ww2",
 "topic": "The SS",
 "intro": "It began in 1925 as a handful of men who protected Hitler at meetings. Twenty years later it had run the police, the camps and the murder of Europe's Jews, and a court at Nuremberg declared it criminal.",
 "five": {
  "who": "The Schutzstaffel, or SS, led by Heinrich Himmler from 1929, with men such as Reinhard Heydrich, Theodor Eicke, Oswald Pohl and Sepp Dietrich. Its victims were Jews above all, and also Roma, Poles, Soviet prisoners, political opponents and many others.",
  "when": "1925 to 1945.",
  "what": "A small bodyguard became a state within the state. It controlled the police and the concentration camps, organized the murder of six million Jews and built an army of its own.",
  "why": "Hitler wanted a force that obeyed him personally and was not held back by law. Himmler wanted a racial elite that would rule a conquered Europe.",
  "after": "The SS was banned in 1945 and declared a criminal organization at Nuremberg in 1946. Some of its leaders were hanged and others killed themselves. Most of its men were never tried."
 },
 "photo": {
  "src": "ss-leaders-1932.jpg",
  "alt": "About forty men in black uniforms, high boots and swastika armbands stand in rows on steps for a group portrait",
  "caption": "The leaders of the SS at the Nazi Party headquarters in Munich, about 1932. Heinrich Himmler stands in the front row with Kurt Daluege and Sepp Dietrich. Reinhard Heydrich and Friedrich Jeckeln are behind them.",
  "credit": "US National Archives, 242-HF-0095",
  "url": "https://commons.wikimedia.org/wiki/File:242-HF-0095_001_SS_F%C3%BChrergruppe_Munich_ca_1932_NSDAP_Nazi_propaganda_Schutzstaffel_officiers_leaders_group_portrait_Reichsfuhrer_Himmler_Daluege_Heydrich_Dietrich_etc_uniforms_swastika_armbands_Totenkopf_NARA_unrestricted.jpg"
 },
 "faces": {
  "Berger": "gottlob-berger",
  "Schreck": "schreck",
  "Berchtold": "berchtold"
 },
 "body": [
  "SS is short for Schutzstaffel, which means protection squad. For most of its first years it was a minor part of the Nazi Party. By the end of the war hardly any part of German rule in Europe worked without it.",
  "This account follows the whole organization. Separate pages tell the story of the SA, of the Night of the Long Knives, of the Wannsee Conference and of the trials at Nuremberg.",
  {
   "h": "A few men around Hitler, 1923 to 1929"
  },
  "Hitler had a small bodyguard as early as 1923. Julius Schreck and Joseph Berchtold led it, and its members took part in the failed putsch that November. The unit was banned with the party.",
  "When Hitler rebuilt the party in 1925 he asked Schreck for a new guard. The first squad was formed in Munich in April. Its men protected Hitler, kept order at meetings and sold subscriptions to the party newspaper. It answered to the leaders of the SA, the much larger brown-shirted storm troops.",
  {
   "gallery": [
    {
     "src": "hitler-guard-1925.jpg",
     "alt": "Hitler in a short jacket stands between four men in caps, brown shirts and armbands. The picture is signed in ink",
     "caption": "Hitler with his bodyguard, probably in the autumn of 1925. Julius Schreck, the first leader of the SS, is second from the left. A sixth man was inked out of the picture.",
     "credit": "Probably Erhard Heiden, 1925",
     "url": "https://commons.wikimedia.org/wiki/File:Early_Stabswache.jpg"
    }
   ]
  },
  "Berchtold took over from Schreck in April 1926. He gave up in March 1927 because the SA would not let the SS stand on its own. The third leader, Erhard Heiden, fared no better. By January 1929, when Heinrich Himmler replaced him, the SS had about 280 men.",
  {
   "events": [
    "beer-hall-putsch",
    "ss-founded",
    "himmler-leads-ss"
   ]
  },
  {
   "h": "Himmler's order"
  },
  "Himmler was 28, had a degree in agriculture and had marched in the putsch. He set out to make the SS an elite. Recruits were chosen by supposed racial descent and by loyalty to Hitler. From the end of 1931 a man who wanted to marry needed permission, and his bride had to pass the same racial test. The motto was \"My honour is loyalty\".",
  "In the summer of 1931 Himmler set up a secret service, the SD, to spy on opponents and on the party itself. He put Reinhard Heydrich in charge of it.",
  {
   "table": [
    [
     "When",
     "Members of the SS"
    ],
    [
     "January 1929",
     "About 280"
    ],
    [
     "End of 1932",
     "About 52,000"
    ],
    [
     "End of 1933",
     "About 209,000"
    ],
    [
     "1939",
     "About 240,000 in the general SS"
    ],
    [
     "Autumn 1944",
     "More than 900,000 in the Waffen-SS, its army"
    ]
   ]
  },
  {
   "h": "The murder of the SA leaders, 1934"
  },
  "After Hitler came to power in January 1933 the SA grew to nearly three million men. Its leader, Ernst Röhm, wanted it to replace the army. The generals were alarmed, and Himmler, Heydrich and Hermann Göring worked on Hitler to act against him.",
  "From 30 June to 2 July 1934 the SS arrested and shot the leaders of the SA, together with old enemies of Hitler such as the former chancellor Kurt von Schleicher. Theodor Eicke, commandant of Dachau, and his adjutant Michael Lippert shot Röhm in his cell. About 100 people died, and 90 of them are known by name.",
  "The reward came on 20 July 1934. Hitler made the SS independent of the SA and answerable only to himself.",
  {
   "gallery": [
    {
     "src": "rohm-himmler-1933.jpg",
     "alt": "Hitler and a line of men in uniform march along a street past a saluting crowd",
     "caption": "Hitler at a rally in Hanover, September 1933. The archive names Ernst Röhm among the men in the front row and Heinrich Himmler just behind Hitler. Nine months later the SS shot Röhm.",
     "credit": "Atlantic Photo, Polish National Digital Archives",
     "url": "https://commons.wikimedia.org/wiki/File:3_1_0_17_12363_1_1_34352_Stahlhelm-Bund_Rally_Reichsf%C3%BChrertagung_Hannover_23-24_Sept_1933_March_through_the_city._Hitler,_E_R%C3%B6hm,_Franz_Seldte,_H_Himmler,_General_von_Blomberg_(Atlantic_Photo)_Narodowe_Archiwum_Cyfrowe_PDM.jpg"
    }
   ]
  },
  {
   "events": [
    "hitler-chancellor",
    "night-of-the-long-knives"
   ]
  },
  {
   "h": "The camps"
  },
  "The SS opened Dachau in March 1933. Eicke ran it by a code of harsh punishments and trained his guards to feel no pity. In 1934 Himmler made him inspector of all concentration camps, and Dachau became their model. The guards formed their own branch, the Death's Head Units.",
  "There were seven large camps by 1939 and about 30 main camps with hundreds of branches by 1944. They stood outside the law. The Gestapo decided who went in, and no court could order a release.",
  {
   "gallery": [
    {
     "src": "himmler-mauthausen-1941.jpg",
     "alt": "A damaged photograph of Himmler and other officers walking over planks in a stone quarry",
     "caption": "Himmler, front left, tours the quarry at the Mauthausen camp in Austria, 27 April 1941. Prisoners were worked to death there.",
     "credit": "SS photograph, US Holocaust Memorial Museum, via Wikimedia Commons",
     "url": "https://commons.wikimedia.org/wiki/File:Heinrich_Himmler_et_al._tour_Wiener_Graben_near_Mauthausen.jpg"
    }
   ]
  },
  {
   "events": [
    "dachau",
    "kristallnacht"
   ]
  },
  {
   "h": "Party guard and state police"
  },
  "On 17 June 1936 Hitler made Himmler chief of the whole German police. Heydrich took the Gestapo and the detectives, and Kurt Daluege took the uniformed police. An organization of the party now controlled a power of the state.",
  "On 27 September 1939, weeks after the attack on Poland, Himmler joined the Gestapo, the detectives and the SD in one body, the Reich Security Main Office, under Heydrich. In the occupied countries his senior men, the Higher SS and Police Leaders, could give orders to every branch at once.",
  {
   "gallery": [
    {
     "src": "himmler-heydrich-1938.jpg",
     "alt": "Two officers in long pale greatcoats and peaked caps walk side by side out of a doorway",
     "caption": "Heinrich Himmler, left, and Reinhard Heydrich in Vienna in March 1938, when Germany took over Austria.",
     "credit": "Photographer unknown",
     "url": "https://commons.wikimedia.org/wiki/File:HimmlerAndHeydrich_1938.jpeg"
    }
   ]
  },
  {
   "events": [
    "himmler-police-chief"
   ]
  },
  {
   "h": "How it was organized"
  },
  "By the war years the SS was a web of main offices that often competed with one another. These were the most important.",
  {
   "table": [
    [
     "Office or branch",
     "What it did",
     "Led by"
    ],
    [
     "Reich Security Main Office",
     "Gestapo, detectives and SD. It planned the deportations and sent out the Einsatzgruppen.",
     "Reinhard Heydrich, then Ernst Kaltenbrunner from January 1943"
    ],
    [
     "Order Police",
     "Uniformed police. Its battalions took part in mass shootings.",
     "Kurt Daluege until 1943"
    ],
    [
     "Economic and Administrative Main Office",
     "Camps, forced labour and SS businesses, from early 1942.",
     "Oswald Pohl"
    ],
    [
     "SS Main Office",
     "Recruiting, above all for the Waffen-SS.",
     "Gottlob Berger"
    ],
    [
     "Race and Settlement Main Office",
     "Racial tests, marriage permits and settlement.",
     "Otto Hofmann at the time of Wannsee, and others"
    ],
    [
     "Death's Head Units",
     "Guards of the concentration camps.",
     "Theodor Eicke in the 1930s"
    ],
    [
     "Waffen-SS",
     "The army of the SS.",
     "Himmler, with generals such as Sepp Dietrich and Paul Hausser"
    ]
   ]
  },
  {
   "h": "Race and conquest"
  },
  "In October 1939 Hitler put Himmler in charge of settlement in the conquered east. Poles and Jews were driven from their homes to make room for ethnic Germans. The SS also ran the Lebensborn homes, founded in December 1935, where unmarried women it judged racially suitable could give birth. During the war some foreign children who looked \"German\" were taken from their families to be raised as Germans.",
  {
   "h": "Mass murder"
  },
  "Special units of the security police and SD, the Einsatzgruppen, followed the army into Poland in 1939 and shot thousands of Poles who were seen as leaders of their nation. When Germany invaded the Soviet Union in June 1941 they began to murder whole Jewish communities.",
  "Friedrich Jeckeln, a Higher SS and Police Leader, organized three very large massacres: Kamianets-Podilskyi in August 1941, Babyn Yar outside Kyiv in September, and Rumbula outside Riga that winter. As many as two million Jews were killed by shooting or in gas vans in lands taken from the Soviets.",
  {
   "gallery": [
    {
     "src": "himmler-minsk-1941.jpg",
     "alt": "A shirtless young prisoner stands behind barbed wire and looks at Himmler and a group of officers on the other side",
     "caption": "Himmler inspects a camp for captured Soviet soldiers, August 1941.",
     "credit": "Walter Frentz, US National Archives",
     "url": "https://commons.wikimedia.org/wiki/File:Himmler_besichtigt_die_Gefangenenlager_in_Russland._Heinrich_Himmler_inspects_a_prisoner_of_war_camp_in_Russia,_circa..._-_NARA_-_540164.jpg"
    }
   ]
  },
  "The SS then built centres for killing by gas. In occupied Poland Odilo Globocnik ran the operation that set up Belzec, Sobibor and Treblinka. Rudolf Höss commanded Auschwitz. Adolf Eichmann's office arranged the trains. About 2.7 million Jews were murdered in the five killing centres.",
  "When the last Jews of the Warsaw ghetto fought back in April 1943, Jürgen Stroop had the ghetto burned down house by house. He bound his daily reports and photographs in an album for Himmler. It was later used as evidence at Nuremberg.",
  {
   "gallery": [
    {
     "src": "stroop-warsaw-1943.jpg",
     "alt": "An SS general in a field cap stands with armed men beside cars and looks up at a burning building",
     "caption": "Jürgen Stroop, in the field cap, watches the ghetto burn during the Warsaw uprising, spring 1943. The SS took the picture for its own report.",
     "credit": "From the Stroop Report",
     "url": "https://commons.wikimedia.org/wiki/File:Stroop_Report_-_Warsaw_Ghetto_Uprising_03.jpg"
    }
   ]
  },
  {
   "events": [
    "babyn-yar",
    "wannsee",
    "treblinka-deportations",
    "ghetto-uprising",
    "hungary-deportations"
   ]
  },
  {
   "h": "What the leaders said among themselves"
  },
  "On 4 October 1943 Himmler spoke to 92 senior SS officers at Posen (Poznań). In public the murder was hidden behind words such as \"evacuation\". Here he said that he meant the extermination of the Jewish people. Most of those present, he said, knew what it was to see a hundred corpses lying together, or five hundred, or a thousand, and to have \"remained decent\".",
  "He called it a page of glory that would never be written. But he spoke from notes, a recording was made, and a typed copy was captured. All three survive.",
  {
   "gallery": [
    {
     "src": "himmler-notes-1943.jpg",
     "alt": "A sheet of paper with a few lines of handwriting in pencil and the number 9 in a circle",
     "caption": "A page of Himmler's own notes for the speech at Posen on 4 October 1943. The word \"Judenevakuierung\", evacuation of the Jews, stands alone in the middle.",
     "credit": "US National Archives",
     "url": "https://commons.wikimedia.org/wiki/File:Notes_of_Heinrich_Himmler,_Chief_of_Nazi_Guard_(SS),_for_a_Speech_to_SS_Generals_-_NARA_-_305265.jpg"
    }
   ]
  },
  {
   "events": [
    "posen-speech"
   ]
  },
  {
   "h": "A business built on prisoners"
  },
  "The SS owned quarries, brickworks and factories, and several camps were placed next to stone or clay. From March 1942 all the camps came under Pohl's economic office. Prisoners were hired out to private companies such as IG Farben.",
  "The clothes, money and even the gold teeth of murdered people were collected and used. In all the SS killed about two million prisoners in its camps during the war, counting the Jews gassed on arrival at Auschwitz and Majdanek.",
  {
   "h": "The Waffen-SS"
  },
  "The armed SS grew out of Hitler's guard regiment under Sepp Dietrich, a few other regiments and the camp guards. It had about 40,000 men in the summer of 1939. From late 1939 it was called the Waffen-SS. It fought under army command in most of the main campaigns, but it stayed part of Himmler's organization.",
  "At first it took only volunteers who met its racial rules. Losses soon changed that. Berger recruited ethnic Germans abroad, then Dutch, Danes, Norwegians, Balts, Ukrainians, Bosnian Muslims and many others. Some joined freely and some were forced. According to the Nuremberg judgment, about a third of the men who joined after 1940 were conscripts. In the end the Waffen-SS had 38 divisions on paper, and more than 300,000 of its men died.",
  {
   "gallery": [
    {
     "src": "himmler-galizien-1943.jpg",
     "alt": "Himmler in a long leather coat walks along a line of soldiers in steel helmets",
     "caption": "Himmler inspects men of the SS division Galizien, recruited among Ukrainians, May 1943.",
     "credit": "Markert, Polish National Digital Archives",
     "url": "https://commons.wikimedia.org/wiki/File:Reichsfuhrer_Heinrich_Himmler_wizytuje_14._Dywizje_Grenadier%C3%B3w_Waffen_SS_%22Galizien%22_(2-1995).jpg"
    }
   ]
  },
  "Its units murdered prisoners and civilians in many countries. The table lists only a few cases.",
  {
   "table": [
    [
     "Place and date",
     "Unit",
     "Victims"
    ],
    [
     "Le Paradis, France, 27 May 1940",
     "Death's Head Division",
     "97 British prisoners"
    ],
    [
     "Wormhout, France, 28 May 1940",
     "Leibstandarte",
     "About 80 British and French prisoners"
    ],
    [
     "Normandy, June 1944",
     "12th SS Panzer Division Hitler Youth",
     "Up to 156 Canadian prisoners"
    ],
    [
     "Tulle, France, 9 June 1944",
     "Das Reich",
     "99 men hanged"
    ],
    [
     "Oradour-sur-Glane, France, 10 June 1944",
     "Das Reich",
     "642 villagers, or 643 by a later count"
    ],
    [
     "Warsaw, August 1944",
     "Dirlewanger's brigade, with police and other units",
     "Tens of thousands of civilians"
    ],
    [
     "Near Malmedy, Belgium, 17 December 1944",
     "Kampfgruppe Peiper",
     "84 American prisoners"
    ]
   ]
  },
  "Oskar Dirlewanger's unit was formed from convicted poachers in 1940 and later filled with other criminals and prisoners. It burned villages in Belarus with their people and then took part in the killing in Warsaw.",
  {
   "gallery": [
    {
     "src": "oradour-ruins.jpg",
     "alt": "The rusted shell of a car stands in front of roofless stone houses",
     "caption": "Oradour-sur-Glane in 2006. The ruins were left as they stood in 1944. Shown here in black and white.",
     "credit": "TwoWings, edited by Calibas",
     "url": "https://commons.wikimedia.org/wiki/File:Car_in_Oradour-sur-Glane4.jpg",
     "license": "CC BY-SA 3.0"
    },
    {
     "src": "malmedy-1944.jpg",
     "alt": "A soldier in a long coat looks over a snowy field where many bodies lie",
     "caption": "An American soldier among the murdered prisoners at Baugnez, near Malmedy. The bodies were recovered in January 1945.",
     "credit": "NOAA, Historic Coast and Geodetic Survey Collection",
     "url": "https://commons.wikimedia.org/wiki/File:Malmedy_Massacre_b.jpg"
    }
   ]
  },
  {
   "events": [
    "ardenne-abbey",
    "oradour",
    "warsaw-uprising",
    "malmedy-massacre"
   ]
  },
  {
   "h": "Heydrich and Lidice"
  },
  "Heydrich was the only one of the top SS leaders to be killed by the resistance. Jozef Gabčík and Jan Kubiš, soldiers trained in Britain, attacked his car in Prague on 27 May 1942, and he died on 4 June.",
  "The SS and police answered by destroying the village of Lidice, which had nothing to do with the attack. They shot 173 men and boys there. The women were sent to Ravensbrück, and most of the children were murdered.",
  {
   "gallery": [
    {
     "src": "lidice-1942.jpg",
     "alt": "A man in a dark uniform stands on a hill of rubble with broken houses behind him",
     "caption": "The ruins of Lidice in 1942.",
     "credit": "Library of Congress, cph 3c03052",
     "url": "https://commons.wikimedia.org/wiki/File:Lidice.jpg"
    },
    {
     "src": "lidice-witness-1947.jpg",
     "alt": "A girl in a sailor dress sits in the witness chair of a courtroom beside a soldier with a telephone receiver",
     "caption": "Marie Doležalová, a child survivor of Lidice, gives evidence at Nuremberg on 30 October 1947, against officials of the SS race and settlement offices. She was 15.",
     "credit": "US Army",
     "url": "https://commons.wikimedia.org/wiki/File:Maria_Dole%C5%BEalov%C3%A1_testifies_at_the_RuSHA_trial.jpg"
    }
   ]
  },
  {
   "events": [
    "heydrich-lidice"
   ]
  },
  {
   "h": "Women in the camps"
  },
  "The SS was for men only. But an estimated 3,500 women served as guards in the camps, as employees of the SS and not as members. Most were trained at Ravensbrück. Maria Mandl became head of the women's camp at Birkenau. She was hanged in Kraków in 1948.",
  {
   "h": "One man who tried to tell"
  },
  "Kurt Gerstein was a mining engineer and a Christian who had been jailed by the Nazis. He joined the SS in 1941 after a relative was murdered in the killing of the sick. His job was disinfection, which included delivering the poison gas Zyklon B.",
  "In August 1942 he watched a mass gassing at Belzec. Within days he told a Swedish diplomat, Göran von Otter, whom he met on a train. He tried churchmen and others too, but the Allied governments never heard. He went on making deliveries. In 1945 he wrote down what he had seen, and was then found hanged in a French prison. Whether he should be counted among the guilty has been argued over ever since.",
  {
   "h": "Collapse, 1945"
  },
  "As the front came closer the SS emptied the camps and marched the prisoners away. About 350,000 camp prisoners died in the last five months of the war.",
  "Meanwhile its leaders looked for a way out. Karl Wolff secretly arranged the surrender of the German forces in Italy, which took effect on 2 May. In late April Himmler offered to surrender to the Western Allies through the Swedish count Folke Bernadotte. Hitler heard of it on the radio and dismissed him from every office.",
  "Himmler tried to slip away with false papers as a sergeant. The British were holding him when he gave his name on 23 May. That night he bit on a capsule of poison during a medical search.",
  {
   "gallery": [
    {
     "src": "himmler-dead-1945.jpg",
     "alt": "The body of Himmler in shirt and glasses lies on a wooden floor under a blanket",
     "caption": "Himmler's body at the British headquarters in Lüneburg, 24 May 1945. The archive's caption says April by mistake.",
     "credit": "No 5 Army Film and Photographic Unit, Imperial War Museums BU 6734",
     "url": "https://commons.wikimedia.org/wiki/File:The_Schutzstaffeln_(ss)_BU6734.jpg"
    }
   ]
  },
  {
   "events": [
    "auschwitz-liberated",
    "berlin",
    "himmler-suicide"
   ]
  },
  {
   "h": "Judgment"
  },
  "The Allies banned the SS on 10 October 1945. On 30 September and 1 October 1946 the tribunal at Nuremberg declared it a criminal organization. It found it \"impossible to single out any one portion of the SS which was not involved\" in the crimes, and it included the Waffen-SS and the camp guards by name.",
  "The judgment had limits. It did not cover men who had been drafted with no choice and had committed no crime, or men who had left before the war. It also left out the riding clubs of the SS.",
  {
   "gallery": [
    {
     "src": "pohl-sentence-1947.jpg",
     "alt": "A bald man in a pale jacket stands with headphones between two American military policemen",
     "caption": "Oswald Pohl hears his death sentence at Nuremberg, 3 November 1947.",
     "credit": "US Army",
     "url": "https://commons.wikimedia.org/wiki/File:Pohl_Death_Sentence.jpg"
    },
    {
     "src": "malmedy-trial-1946.jpg",
     "alt": "Rows of men with numbers hung round their necks sit in a courtroom",
     "caption": "The Malmedy trial at Dachau, July 1946. Joachim Peiper is third from the left in the first row.",
     "credit": "US Army Signal Corps",
     "url": "https://commons.wikimedia.org/wiki/File:Malmedyprocessen.jpg"
    }
   ]
  },
  {
   "table": [
    [
     "Name",
     "What became of him"
    ],
    [
     "Heinrich Himmler",
     "Killed himself in British custody, 23 May 1945."
    ],
    [
     "Reinhard Heydrich",
     "Died on 4 June 1942 after the attack in Prague."
    ],
    [
     "Ernst Kaltenbrunner",
     "Hanged at Nuremberg, 16 October 1946."
    ],
    [
     "Odilo Globocnik",
     "Killed himself after British troops caught him, 31 May 1945."
    ],
    [
     "Theodor Eicke",
     "Shot down over the Soviet front, 26 February 1943."
    ],
    [
     "Kurt Daluege",
     "Hanged in Prague, October 1946."
    ],
    [
     "Friedrich Jeckeln",
     "Hanged in Riga, 3 February 1946."
    ],
    [
     "Rudolf Höss",
     "Hanged at Auschwitz, 16 April 1947."
    ],
    [
     "Oswald Pohl",
     "Hanged at Landsberg, June 1951."
    ],
    [
     "Jürgen Stroop",
     "Hanged in Warsaw, 6 March 1952."
    ],
    [
     "Gottlob Berger",
     "Sentenced to 25 years in 1949. Free by the end of 1951."
    ],
    [
     "Sepp Dietrich",
     "Sentenced to life in 1946. Released in 1955. A German court jailed him again over the murders of 1934."
    ],
    [
     "Joachim Peiper",
     "Sentenced to death in 1946. Released in 1956. Killed when his house in France was set on fire, July 1976."
    ],
    [
     "Karl Wolff",
     "Convicted in 1964 over the deportation of Jews to Treblinka. Released in 1971."
    ],
    [
     "Adolf Eichmann",
     "Caught in Argentina in 1960 and hanged in Israel in 1962."
    ]
   ]
  },
  "Hundreds of others were tried in many countries, but the great majority never were. Of the SS garrison at Auschwitz, the Auschwitz museum says that no more than 15 percent ever faced a court.",
  {
   "events": [
    "nuremberg-verdicts",
    "subsequent-trials"
   ]
  },
  {
   "h": "The legend afterwards"
  },
  "In 1951 former members in West Germany founded a veterans' group called HIAG. Its first spokesman was Paul Hausser. It claimed that the men of the Waffen-SS had been ordinary soldiers and campaigned for army pensions, which were partly granted in 1961. It broke up as a national body in 1992.",
  "Historians reject the claim. Men moved between the camps and the fighting units, both served under Himmler, and the record of murdered prisoners and burned villages runs from France in 1940 to Belgium in 1944."
 ],
 "uncertain": "The SS counted 9 November 1925 as its birthday, but the first squad was formed that April. Sources differ on several figures. The number shot at Lidice is given as 173 on the spot, or 199 with those shot later in Prague. Oradour's dead are given as 642 by most sources and as 643 since another victim was named in 2020. The death sentences in the Malmedy trial are given as 43 or 46. The Nuremberg judgment puts the Waffen-SS at about 580,000 men at the end of the war, well below its peak. The US Holocaust Memorial Museum says that Soviet soldiers caught Himmler on 20 May 1945 and handed him over, while a British military museum describes a British patrol on 22 May. Many personal dates here rest on Wikipedia only.",
 "sources": [
  "ushmm-ss",
  "ushmm-ss-dates",
  "ushmm-ss-police",
  "ushmm-ss-camps",
  "ushmm-camp-system",
  "ushmm-ss-policy",
  "ushmm-waffen-ss",
  "ushmm-ss-decline",
  "lemo-ss",
  "lemo-waffen-ss",
  "imt-organizations",
  "ushmm-rohm",
  "posen-text",
  "wwii-posen",
  "wiki-posen",
  "ushmm-shootings",
  "ushmm-lidice",
  "ushmm-oradour",
  "ushmm-malmedy",
  "wwii-malmedy",
  "nor-tce-murders",
  "ushmm-pohl",
  "ushmm-gerstein",
  "auschwitz-unjustice",
  "wiki-female-guards",
  "mim-himmler",
  "stz-ss",
  "wiki-ss",
  "wiki-waffen-ss",
  "wiki-hiag",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), pages 2, 76 to 79, 327, 332, 428, 465 to 466, 537, 564 to 565, 620, 695 and 735",
   "publisher": "Martin Gilbert"
  }
 ]
},
{
 "id": "sepp-dietrich-account",
 "title": "Sepp Dietrich: from Hitler's bodyguard to panzer general",
 "era": "ww2",
 "topic": "Sepp Dietrich",
 "intro": "He guarded Hitler, killed for him in 1934, and rose to command a tank army without ever training as an officer. Two courts convicted him. Thousands of old SS men came to his funeral.",
 "five": {
  "who": "Josef \"Sepp\" Dietrich, 1892 to 1966, commander of the Leibstandarte, Hitler's SS bodyguard, and later of the Sixth Panzer Army.",
  "when": "From 1928, when he joined the Nazi Party and the SS, to his death in West Germany in 1966.",
  "what": "He turned a guard of about 120 men into an armored division. His men shot SA leaders in 1934 and murdered civilians and prisoners of war in one country after another. He led the main attack in the Battle of the Bulge.",
  "why": "Hitler trusted him completely and promoted him for loyalty. Propaganda made him a folk hero, and the generals who thought him out of his depth had little say.",
  "after": "An American court gave him life in prison in 1946, and he was out in 1955. A Munich court gave him 18 months in 1957 for the killings of 1934. He never stood trial for the murders at Wormhout, in Poland or in the Soviet Union."
 },
 "photo": {
  "src": "dietrich-rommel-1944.jpg",
  "alt": "Two officers in peaked caps walk side by side along the edge of a field of tall grass, hands behind their backs",
  "caption": "Erwin Rommel, left, and Sepp Dietrich on a country road in Normandy, July 1944.",
  "credit": "Kempe, a German war photographer, National Digital Archives of Poland",
  "url": "https://commons.wikimedia.org/wiki/File:Marsza%C5%82ek_Erwin_Rommel_i_obergruppenfuhrer_Sepp_Dietrich_na_froncie_w_Normandii_(2-361).jpg"
 },
 "body": [
  "Most of Hitler's generals were career officers. Sepp Dietrich had been a sergeant, a policeman and a petrol station attendant. He became one of the highest ranking soldiers of the Waffen-SS because he had stood next to Hitler since the 1920s, and because on a summer evening in 1934 he had shown that he would shoot anyone he was told to.",
  "Joseph Goebbels remarked that without National Socialism Dietrich would never have risen past sergeant. The historian Christopher Clark, who quotes this, calls it a strange career.",
  {
   "h": "A poor start"
  },
  "Dietrich was born on 28 May 1892 in Hawangen, a village near Memmingen in Bavaria. His mother came from a farming family and his father was a farm servant. He left school at fourteen, trained for the hotel trade in Zurich and then took laboring jobs. Many books call him a butcher. The German national biography, revised in 2024, does not list that trade.",
  "In 1911 he volunteered for the Bavarian field artillery and had to leave after a riding accident. He was called up again in August 1914 and served on the Western Front. In 1918 he was in one of Germany's few tank units, Bavarian Assault Tank Detachment 13. He came home in 1919 as a sergeant with the Iron Cross.",
  "What he did next is partly fog. He joined the Bavarian state police and married in 1921. He later let it be known that he had fought with the Oberland Free Corps and marched in Hitler's putsch of 1923. The regime even gave him medal number 10 of the Blood Order, its decoration for the men of the putsch. His biographer Jens Westemeier found no firm proof of either story, and says that Dietrich's own accounts were partly false and partly polished.",
  {
   "events": [
    "beer-hall-putsch"
   ]
  },
  {
   "h": "The man beside Hitler"
  },
  "In the middle of the 1920s Dietrich worked at a petrol station in Munich. Its owner was Christian Weber, a horse dealer and one of Hitler's oldest friends. That was his way in. From 1927 he was one of Hitler's bodyguards. In 1928 he joined the party and the SS.",
  "He rose fast. Within three years he led the SS in Munich and Upper Bavaria and held a general's rank. In September 1930 he was elected to parliament. He traveled with Hitler, ate at his table and knew his moods. Hitler called him \"simultaneously cunning, energetic and brutal\".",
  {
   "gallery": [
    {
     "src": "ss-leaders-1932.jpg",
     "alt": "About forty men in black uniforms, high boots and swastika armbands stand in rows on steps for a group portrait",
     "caption": "The leaders of the SS at the Nazi Party headquarters in Munich, about 1932. Dietrich stands in the front row with Heinrich Himmler and Kurt Daluege.",
     "credit": "US National Archives, 242-HF-0095",
     "url": "https://commons.wikimedia.org/wiki/File:242-HF-0095_001_SS_F%C3%BChrergruppe_Munich_ca_1932_NSDAP_Nazi_propaganda_Schutzstaffel_officiers_leaders_group_portrait_Reichsfuhrer_Himmler_Daluege_Heydrich_Dietrich_etc_uniforms_swastika_armbands_Totenkopf_NARA_unrestricted.jpg"
    }
   ]
  },
  "In March 1933, weeks after Hitler became chancellor, Dietrich set up a new guard for him in Berlin. It began with about 120 men. It soon bore the name Leibstandarte SS Adolf Hitler. On paper it belonged to Himmler. In practice Dietrich took his orders from Hitler, and he is said to have mocked Himmler behind his back as the \"Reichsheini\".",
  {
   "events": [
    "hitler-chancellor"
   ]
  },
  {
   "h": "The executions at Stadelheim"
  },
  "On 30 June 1934 Hitler turned on Ernst Röhm and the leaders of the SA. That evening Dietrich took a squad to Stadelheim prison in Munich with a list of names. Six SA leaders were shot in the yard, one after another. August Schneidhuber and Edmund Heines were among them.",
  "The next day Hitler promoted him. A historian in the German national biography calls the shootings his proof of unconditional loyalty. The full story of those days is in the account of the Night of the Long Knives.",
  {
   "events": [
    "night-of-the-long-knives"
   ]
  },
  {
   "h": "Poland, 1939"
  },
  "The Leibstandarte went to war as a motorized regiment. It burned villages and killed civilians. At Złoczew men of the regiment and of an army unit murdered close to 200 people. At Błonie, near Warsaw, the regiment's bandmaster had 50 civilians shot, Jews among them. By one account the army brought him before a court, Dietrich stepped in, and Hitler pardoned him.",
  "The army's officers also complained that the regiment took heavier losses than their own units.",
  {
   "events": [
    "invasion-of-poland"
   ]
  },
  {
   "h": "The ditch at Wormhout"
  },
  "On 28 May 1940, his 48th birthday, Dietrich was caught by British fire near Wormhout, inland from Dunkirk, and spent the day hiding in a ditch. The British held up his regiment for hours and put a battalion commander out of action.",
  "That afternoon men of his second battalion herded about 100 prisoners into a barn near Wormhout. They were British soldiers, mostly of the Royal Warwickshire Regiment, and at least one Frenchman. The SS threw in grenades and then shot the survivors. About 80 died. Captain James Lynn-Allen dragged a wounded private, Bert Evans, out of the barn and was shot at a pond close by. Evans lived until 2013.",
  "Wilhelm Mohnke had taken over the battalion that day. He always denied giving an order, and nobody was ever tried. Dietrich said that he had been elsewhere. In July Hitler gave him the Knight's Cross.",
  {
   "events": [
    "dunkirk",
    "wormhout-massacre"
   ]
  },
  {
   "h": "Greece, 1941"
  },
  "In April 1941 the Leibstandarte broke through the mountain passes of northern Greece and cut off the Greek army that had been beating the Italians in Albania. On 20 April, Hitler's birthday, General Georgios Tsolakoglou offered Dietrich the surrender of that army, against the orders of his own commander-in-chief.",
  "The Greeks would surrender to Germans but not to Italians. Officers kept their side arms, and the soldiers could go home. Mussolini would not accept being left out, and the ceremony was repeated three days later with Italians in the room.",
  {
   "gallery": [
    {
     "src": "dietrich-greece-1941.jpg",
     "alt": "An officer stands up in an open car that is hemmed in by a crowd of soldiers on a mountain road",
     "caption": "Dietrich stands in his car among captured Greek soldiers. The archive dates the picture April 1944, which must be a slip for April 1941.",
     "credit": "Neumann, National Digital Archives of Poland",
     "url": "https://commons.wikimedia.org/wiki/File:Obergruppenfuhrer_SS_Sepp_Dietrich_w_samochodzie_(2-490).jpg"
    },
    {
     "src": "dietrich-ioannina-1941.jpg",
     "alt": "An officer comes out of a hotel door behind a wall of sandbags as a helmeted sentry stands guard",
     "caption": "Dietrich leaves the German headquarters in the Hotel Acropole in Ioannina, Greece, April 1941.",
     "credit": "Seuffart, National Digital Archives of Poland",
     "url": "https://commons.wikimedia.org/wiki/File:Obergruppenfuhrer_SS_Sepp_Dietrich_przed_kwater%C4%85_g%C5%82%C3%B3wn%C4%85_wojsk_niemieckich_w_miejscowo%C5%9Bci_Janina_(2-489).jpg"
    }
   ]
  },
  {
   "events": [
    "balkans-1941"
   ]
  },
  {
   "h": "The Soviet Union"
  },
  "The Leibstandarte crossed into the Soviet Union in the summer of 1941 and fought through Ukraine to Rostov on the Don. It lost the city within days in a Soviet counterattack. In March 1943, by now a division, it retook Kharkov house by house. Dietrich got the Swords to his Knight's Cross, and the newspapers got their hero.",
  "Murder went with the fighting. In February 1943 men under Joachim Peiper burned two villages near Kharkov, Yefremovka and Semyonovka. A biography of Peiper counts 872 dead, about 240 of them burned alive in a church. In Kharkov hundreds of wounded Soviet prisoners were killed in a military hospital.",
  "One often repeated charge is less certain. A former war reporter wrote that the division shot 4,000 Soviet prisoners in August 1941 in revenge for murdered comrades. The unit's war diaries do not show it, and historians have not been able to prove it.",
  "One later writer says that Dietrich protested twice to Hitler about the shooting of Jews. No document is given for it. It did not stop his men. In February 1943 soldiers of the Leibstandarte helped the Gestapo drag Jewish workers out of Berlin's factories for deportation to Auschwitz.",
  {
   "events": [
    "barbarossa",
    "kharkov-1943"
   ]
  },
  {
   "h": "Normandy"
  },
  "In July 1943 Dietrich handed over the division and took command of a corps, although he had never had an officer's training. After the landings of June 1944 the corps held the front near Caen for two months against the British and Canadians. Military writers rate this as his best work as a commander.",
  {
   "gallery": [
    {
     "src": "dietrich-rundstedt-1944.jpg",
     "alt": "Officers in greatcoats and peaked caps stand together, one with a raised hand",
     "caption": "An inspection in the west, April 1944. From the left: Gerd von Rundstedt, Kurt Meyer, Sepp Dietrich and, with his hand raised, Fritz Witt.",
     "credit": "Kurth, National Digital Archives of Poland",
     "url": "https://commons.wikimedia.org/wiki/File:Marsza%C5%82ek_Gerd_von_Rundstedt_podczas_inspekcji_na_Wale_Atlantyckim_(2-337).jpg"
    }
   ]
  },
  "He could see that the battle was lost. On 17 July 1944 Rommel came to see him. Dietrich is said to have told him that he would obey Rommel's orders even against Hitler's. Hours later Allied aircraft shot up Rommel's car and put him out of the war. When a bomb failed to kill Hitler three days after that, Dietrich called the attempt cowardly. In August he was given the Diamonds, the 16th man to get them, and the rank of colonel general.",
  {
   "events": [
    "battle-of-caen",
    "july-20-plot",
    "falaise-pocket"
   ]
  },
  {
   "h": "The Battle of the Bulge"
  },
  "Hitler picked Dietrich himself to lead the main thrust of his last great attack in the west. The Sixth Panzer Army was to cross the Meuse on both sides of Liège and drive for Antwerp. The US Army's official history describes him as uncouth, not very bright and despised by most senior officers. It adds that he had asked to lead with his tanks, and was overruled.",
  "The attack began on 16 December 1944. American infantry on the Elsenborn ridge stopped most of his army in the first days, and the main weight shifted to the army on his left.",
  "Before the battle Dietrich had issued an order. At his trial he admitted that, on Hitler's word, it told the troops to go forward behind a wave of terror and fright, without human inhibitions. On 17 December Peiper's battle group shot 84 captured Americans near Malmedy. By 20 December, the official history says, Peiper's men had murdered about 350 American prisoners and at least 100 Belgian civilians at twelve places along their road.",
  {
   "events": [
    "bulge",
    "malmedy-massacre"
   ]
  },
  {
   "h": "Hungary, Vienna and the armbands"
  },
  "In March 1945 Hitler sent the same army to Hungary to save the last oil fields. The tanks sank in the mud near Lake Balaton, and the attack was finished in ten days. The Red Army then pushed Dietrich back to Vienna. He was presented to the city on 2 April as its defender. It fell on 13 April.",
  "Hitler was so angry that he ordered his SS divisions, his own Leibstandarte among them, to take the honor bands with their names off their sleeves. Dietrich did not pass the order on. Most of the bands had already come off weeks before, to hide the move to Hungary.",
  "Goebbels noted in his diary on 2 March that Dietrich \"quite openly criticised measures taken by the Führer\". He went on obeying them. In the second week of May he and his wife gave themselves up to the Americans in the Tyrol.",
  {
   "events": [
    "spring-awakening"
   ]
  },
  {
   "h": "How good a general was he?"
  },
  {
   "table": [
    [
     "Who",
     "What they said"
    ],
    [
     "Gerd von Rundstedt, his superior in the west",
     "\"Decent, but stupid.\""
    ],
    [
     "Hermann Göring",
     "\"He had at most the ability to command a division.\""
    ],
    [
     "Adolf Hitler, 1943",
     "One of his best commanders, from whom he expected miracles, as Goebbels recorded it."
    ],
    [
     "Friedrich von Mellenthin, a tank general",
     "His talk was often disjointed, but he was ready for anything and had a robust sense of humor."
    ],
    [
     "Hugh Cole, US Army historian",
     "Uncouth, with no great intelligence."
    ]
   ]
  },
  "The regime's propaganda made him a model of the plain, tough soldier, and used that image more and more as the war went wrong.",
  {
   "h": "Dachau and Landsberg"
  },
  "In May 1946 Dietrich sat in an American courtroom at Dachau with Peiper and 72 others, charged over the murders in the Ardennes. In July he was sentenced to life in prison, as the commander who had passed on the order.",
  {
   "gallery": [
    {
     "src": "malmedy-trial-1946.jpg",
     "alt": "Rows of men with numbers hung round their necks sit in a courtroom",
     "caption": "The Malmedy trial at Dachau, July 1946. Dietrich was one of the 74 men tried.",
     "credit": "US Army Signal Corps",
     "url": "https://commons.wikimedia.org/wiki/File:Malmedyprocessen.jpg"
    },
    {
     "src": "dietrich-landsberg.jpg",
     "alt": "Prison photograph of a balding man above a board with the name Josef Dietrich and the number WCPL 160",
     "caption": "Dietrich as prisoner 160 of the war criminals' prison at Landsberg, after 1946.",
     "credit": "US government, from the US Holocaust Memorial Museum, photograph 66324",
     "url": "https://commons.wikimedia.org/wiki/File:Sepp_Dietrich.png"
    }
   ]
  },
  "At Landsberg prison he became head gardener. In 1947 Time reported that he had been excused from testifying at another trial because he was needed for the harvest. The magazine called the job his success story. His sentence was cut to 25 years in 1951. In October 1955 the American commander in Europe, General Anthony McAuliffe, ordered his release on parole. McAuliffe was the man who had answered \"Nuts!\" to the German demand for surrender at Bastogne.",
  {
   "events": [
    "malmedy-massacre",
    "subsequent-trials"
   ]
  },
  {
   "h": "A bill from 1934"
  },
  "The German courts had not forgotten Stadelheim. In May 1957 Dietrich stood trial in Munich beside Michael Lippert, one of the men who had killed Röhm. The court found Dietrich guilty of helping in manslaughter and gave him 18 months. He went back to Landsberg in August 1958 and was let out sick in February 1959.",
  "He never stood trial for Poland, Wormhout or Kharkov.",
  {
   "h": "A funeral in Ludwigsburg"
  },
  "Dietrich settled in Ludwigsburg, where an old SS comrade found him a flat and a job with a timber firm. He sat on the board of HIAG, the veterans' group that wanted the Waffen-SS to be seen as soldiers like any others.",
  "He died of a heart attack in April 1966. Between 4,000 and 6,000 people came to the burial, most of them former SS men, from Austria, the Netherlands, Denmark and Finland too. They marched through the town singing. A Catholic dean said that a man of history was being laid to rest, and that it was not the day to look for answers.",
  "The French magazine Paris Match printed the pictures and wrote that for the length of a burial Nazi Germany had risen again. Ludwigsburg's French twin town, Montbéliard, called off a visit. Its mayor had fought in the Resistance and survived a concentration camp. The same small city was, and is, home to the office that investigates Nazi crimes for all Germany.",
  "His grave has since been removed."
 ],
 "sources": [
  "ndb-dietrich",
  "clark-dietrich",
  "krausnick-1934",
  "cole-bulge-5",
  "cole-bulge-11",
  "ushmm-malmedy",
  "ushmm-malmedy-ahrens",
  "wwii-malmedy",
  "time-dietrich-1947",
  "stz-dietrich-funeral",
  "how-dietrich",
  "spartacus-dietrich",
  "jvl-dietrich",
  "tow-dietrich",
  "historyhit-wormhout",
  "historynet-wormhout",
  "eucmh-lssah",
  "whn-balaton",
  "whn-vienna",
  "beevor-berlin-12",
  "wiki-sepp-dietrich",
  "wiki-lssah",
  "wiki-malmedy-trial",
  "wiki-greece-1941",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapter 6, page 78",
   "publisher": "Martin Gilbert"
  }
 ],
 "uncertain": "The German national biography gives 22 April 1966 as the day he died. The Stuttgarter Zeitung and most other accounts say 21 April. The number at his funeral is given as 4,000, 5,000 or 6,000. His first marriage ended in 1937 or in January 1942. He gave himself up on 8 or 9 May 1945, at Kufstein by the German account. His early release is put in October 1955 by most sources and in 1956 by the National WWII Museum. The end of his second sentence is given as February 1958 in some places. The German national biography says February 1959. Wikipedia says that a Soviet court sentenced him to death in his absence in 1943 for the crimes at Kharkov, but the accounts of the Kharkov trial read for this page do not name him. Sources also differ on whether Rundstedt called him decent or capable. The archive's date for the picture with Greek prisoners is wrong.",
 "note": "These points rest on Wikipedia and popular history sites, and the books they cite: the crimes in Poland and near Kharkov with their numbers, the hospital in Kharkov, the factory round-up in Berlin, his words to Rommel, his remarks on Himmler and on the shooting of Jews, the armbands, and the reports of what Hitler, Rundstedt and Mellenthin said about him. The claim that he protested to Hitler comes from a page that draws on Franz Kurowski, a writer known for flattering portraits of German soldiers. Clark's chapter was known here from its published summary only, and the biography of Peiper, by an American writer, from a citation. The verdict of 1957 and the trial record of 1946 were not read."
},
{
 "id": "merchant-marine-ww2",
 "title": "The Merchant Marine: the men who carried the war",
 "era": "ww2",
 "topic": "The Merchant Marine",
 "intro": "Every gun, tank and tin of food that America sent to war crossed the sea on a ship. Civilians sailed those ships. More than 700 large American merchant ships were sunk, and thousands of their crew died.",
 "five": {
  "who": "About 215,000 to 285,000 American civilian seamen, the navy gunners who sailed with them, and the much larger merchant fleets of Britain, Norway and the other Allies.",
  "when": "From September 1939 to August 1945. For American ships the worst year was 1942.",
  "what": "They carried 268 million long tons of cargo out of the United States, and most of its army. In return 733 large American merchant ships were sunk. The Allies and neutrals together lost about 5,150 ships of about 21 million tons.",
  "why": "Britain, the Soviet Union and every American army overseas depended on supplies that could only come by sea. Germany and Japan tried to win by sinking ships faster than the Allies could build them.",
  "after": "The ships got through. American mariners went home without the benefits given to soldiers. A court case won them veteran status in 1988, and Congress gave them its Gold Medal in 2020."
 },
 "photo": {
  "src": "dixie-arrow-1942.jpg",
  "alt": "A tanker, broken in the middle, burns fiercely on the sea under a tower of black smoke",
  "caption": "The American tanker Dixie Arrow burns off Cape Hatteras, North Carolina, on 26 March 1942. Eleven of the 33 men aboard died.",
  "credit": "US Navy, in the US National Archives, 80-G-2183",
  "url": "https://catalog.archives.gov/id/221951767"
 },
 "faces": {},
 "body": [
  "The Merchant Marine is the fleet of civilian ships that carries a country's trade. In wartime it carries the war. Its sailors are not in the navy. In the Second World War they signed on voyage by voyage, wore uniforms only if they wished to, and went back again after being torpedoed.",
  "This account is mainly about the American Merchant Marine. Britain's Merchant Navy lost far more ships and men, and it has its place in the figures below.",
  {
   "h": "What it was for"
  },
  "The United States fought its war an ocean away from home. Nearly everything had to go by ship: troops, tanks, aircraft, fuel, ammunition, locomotives and food. By one common estimate it took 7 to 15 tons of supplies a year to keep one soldier in the field.",
  "On 7 February 1942 President Roosevelt set up the War Shipping Administration under Emory Land, a retired admiral. It took control of the ocean-going ships, decided what each would carry, and had private shipping companies run them. Its order of priority was plain:",
  {
   "list": [
    "First, what the Army and Navy needed.",
    "Second, Lend-Lease supplies, mainly for Britain and the Soviet Union.",
    "Third, raw materials for the war factories and goods for people at home.",
    "Fourth, shipments to Latin America and other countries."
   ]
  },
  {
   "events": [
    "lend-lease"
   ]
  },
  {
   "table": [
    [
     "What went by sea, December 1941 to 1945",
     "Amount"
    ],
    [
     "Dry cargo shipped from the United States",
     "203,522,000 long tons"
    ],
    [
     "Fuel and other liquids shipped",
     "64,730,000 long tons"
    ],
    [
     "Total shipped out",
     "268,252,000 long tons"
    ],
    [
     "Army personnel taken overseas",
     "7,129,907"
    ],
    [
     "Army personnel brought home, to November 1945",
     "4,060,888"
    ]
   ]
  },
  "These are the figures in Land's final report to the president. Ships run by his agency carried about three quarters of that cargo. The rest went in navy, army and foreign ships.",
  {
   "gallery": [
    {
     "src": "atlantic-convoy-1942.jpg",
     "alt": "About a dozen cargo ships in loose rows on a dark sea, seen from the air",
     "caption": "An Atlantic convoy, about 1942. The original caption points out the Liberty ships in it.",
     "credit": "US Office of War Information, Library of Congress",
     "url": "https://commons.wikimedia.org/wiki/File:Atlantic_convoy_underway_c1942.jpg"
    }
   ]
  },
  {
   "h": "Building ships faster than they sank"
  },
  "In 1941 the United States had about 900 dry cargo ships and 440 tankers. Many were old. The answer was the Liberty ship, a plain freighter built from sections and welded together. The first, the Patrick Henry, was launched on 27 September 1941.",
  "Henry J. Kaiser, who had built dams and roads, ran some of the fastest yards. In November 1942 one of them launched a ship less than five days after laying her keel. American yards finished 2,710 Liberty ships. From 1944 the faster Victory ships followed.",
  "By the end of the war Land's agency controlled 4,221 ships.",
  {
   "gallery": [
    {
     "src": "liberty-ship-launch.jpg",
     "alt": "A cargo ship slides backward down a slipway between tall wooden scaffolding and cranes",
     "caption": "A Liberty ship is launched, in a photograph from a series that shows how they were built.",
     "credit": "US Office of War Information, Library of Congress",
     "url": "https://commons.wikimedia.org/wiki/File:Liberty_ship_construction_13_launch.jpg"
    }
   ]
  },
  {
   "events": [
    "liberty-ships"
   ]
  },
  {
   "h": "The dangers"
  },
  {
   "list": [
    "Submarines were the greatest killer. They sank more than half of all the ships lost.",
    "Aircraft attacked with bombs and torpedoes, above all in the Arctic, in the Mediterranean and off the Philippines.",
    "Mines lay off the ports of both sides.",
    "Disguised German raiders caught ships that sailed alone.",
    "The cargo itself could kill. Tankers burned, and ammunition ships vanished in one flash. A ship full of iron ore could go down in a minute or two.",
    "Cold killed in minutes in northern waters. In the tropics men died slowly of thirst in open boats.",
    "Storms, collisions in blacked-out convoys, and cracked hulls sank many more."
   ]
  },
  "Early in the war most ships had no guns. From 1942 the Navy put gunners aboard, the Naval Armed Guard. In all 144,970 men served in it, and 1,810 were dead or missing by the end.",
  {
   "h": "1942: ships burning within sight of the beach"
  },
  "In January 1942 German submarines reached the American coast. Towns had not put out their lights, and ships sailed alone, dark against the glow. Reinhard Hardegen of U-123 carried tourist guides to find his way around New York. In about eight months 609 ships were sunk in American waters.",
  "On 22 March Hardegen sank the tanker Muskogee. Seven of her men reached a raft. A German war reporter photographed them as they drifted up to the submarine. Hardegen gave them food and water and left them, because he had no room for prisoners. Nobody ever saw them again. Years later the son of one of the crew learned the story by writing to Hardegen, and spent the rest of his life telling the other families. The picture inspired the American Merchant Mariners' Memorial in New York.",
  "Four days after the Muskogee, the Dixie Arrow was hit off Cape Hatteras. Oscar Chappell, at the wheel, turned the burning ship into the wind so that seven shipmates on the bow could jump clear. That sent the fire over him.",
  "Admiral King, the head of the Navy, and Adolphus Andrews, who commanded on the east coast, were slow to start convoys. They had few escorts and thought that a weakly guarded convoy was worse than none. The British had learned the opposite. When coastal convoys began in May, the losses there fell quickly.",
  {
   "events": [
    "drumbeat"
   ]
  },
  {
   "h": "The run to Murmansk"
  },
  "The shortest way to the Soviet Union went around the north of Norway, past German airfields and submarine bases. In 1942 about 12 percent of the ships carrying Lend-Lease goods to Russia were sunk. By the end of 1943 it was about 1 percent. Over the whole war some 1,400 merchant ships sailed in the Arctic convoys and about 85 were lost. They brought about four million tons.",
  "The worst was PQ 17. On 4 July 1942 Admiral Dudley Pound, in London, believed that the battleship Tirpitz was coming and ordered the convoy to scatter. She was not coming. Aircraft and submarines sank about two thirds of the ships one by one, and 153 men died.",
  {
   "gallery": [
    {
     "src": "convoy-pq17-explosion.jpg",
     "alt": "A huge bank of smoke rises over the sea from a burning ship, with a Liberty ship turning away on the right",
     "caption": "Convoy PQ 17, 1942. The Navy's caption says that a German plane, hit by gunfire, crashed into an American merchant ship and blew her up. The ship on the right is turning away.",
     "credit": "US Navy, in the US National Archives, 80-G-40319",
     "url": "https://catalog.archives.gov/id/175539996"
    }
   ]
  },
  {
   "events": [
    "pq-17"
   ]
  },
  {
   "h": "One gun against six"
  },
  "On 27 September 1942 the Liberty ship Stephen Hopkins met the German raider Stier in the South Atlantic. Captain Paul Buck would not surrender. His ship had one large gun and the Stier had six. Navy gunners under Kenneth Willett hit her again and again. When they were dead or wounded, Edwin O'Hara, a cadet of 18, fired the last five shells. Both ships sank. Fifteen Americans reached Brazil after 31 days in a lifeboat.",
  {
   "events": [
    "stephen-hopkins"
   ]
  },
  {
   "h": "After the ship went down"
  },
  "Getting off the ship was often only the start. Poon Lim, a Chinese steward on the British ship Benlomond, was the only survivor when she was torpedoed in November 1942. He was alone on a raft for 133 days. He made a fish hook from the spring of a lamp, drank rain and once killed a shark.",
  {
   "gallery": [
    {
     "src": "poon-lim-raft.jpg",
     "alt": "A man sits under a canvas awning on a small wooden raft at sea",
     "caption": "Poon Lim on a raft like his own. The US Navy asked him to show how he had lived, to teach others.",
     "credit": "US Navy",
     "url": "https://commons.wikimedia.org/wiki/File:Poom_i_jego_tratwa.jpg"
    }
   ]
  },
  "In September 1942 Dönitz told his captains to stop rescuing survivors. At Nuremberg the judges found his orders ambiguous and deserving of \"the strongest censure\", but not proof that he had ordered men in the water to be killed.",
  "Some Japanese crews did kill them. On 2 July 1944 the submarine I-8 sank the Liberty ship Jean Nicolet in the Indian Ocean. About 95 of the 100 people aboard were taken onto her deck, tied up, beaten and murdered, or left there when she dived. Only 22 or 23 lived.",
  "About 600 American mariners were made prisoners of war, most by Japan.",
  {
   "h": "The secret at Bari"
  },
  "On 2 December 1943 German bombers hit the crowded port of Bari in Italy. Five American Liberty ships were among those lost. One, the John Harvey, had mustard gas bombs aboard, and the few people who knew died with her. Men pulled from the oily water went blind and blistered, and nobody could say why until Stewart Alexander, an army doctor, worked it out. The US Navy's history says that about 90 percent of the gas casualties were American, most of them merchant seamen.",
  {
   "gallery": [
    {
     "src": "bari-harbor-burning.jpg",
     "alt": "Ships burn under black smoke along a harbor wall, with an anti-aircraft gun in the foreground",
     "caption": "Ships burn in the harbor of Bari after the raid of 2 December 1943.",
     "credit": "Photographer unknown, National Digital Archives of Poland",
     "url": "https://commons.wikimedia.org/wiki/File:Atak_lotniczy_na_flot%C4%99_w_Bari_(2-2443).jpg"
    }
   ]
  },
  {
   "events": [
    "bari-raid"
   ]
  },
  {
   "h": "At the beaches"
  },
  "Merchant ships also went where the landings were. Off Normandy old ones were sunk on purpose to make breakwaters, 22 of them in the first days and 32 American ships in all. More than 1,000 American seamen volunteered to sail them there. In the Philippines merchant crews lived through months of suicide attacks.",
  {
   "events": [
    "d-day",
    "mulberry-storm",
    "leyte"
   ]
  },
  {
   "h": "Who they were"
  },
  "In December 1941 about 55,000 Americans were working as merchant seamen. The peak was about 250,000. Government schools turned out 262,474 graduates between 1938 and 1945. Ages ran from 19 to 72 on a single ship, and a messman shot on the Jean Nicolet was 16.",
  "Cadets of the new Merchant Marine Academy at Kings Point, New York, trained at sea in the war zones, and 142 of them were killed. No other federal service academy sent its students into battle.",
  "The Navy kept Black and white sailors apart. The National Maritime Union had a rule against discrimination, and the shortage of seamen opened more jobs to Black sailors. Hugh Mulzac had held a captain's license since about 1920 and nobody would give him a ship because he was Black. In 1942 he was offered the Liberty ship Booker T. Washington with an all-Black crew. He said no until he could have a mixed one. She made 22 round trips under him and carried 18,000 troops.",
  {
   "gallery": [
    {
     "src": "events/booker-t-washington-1943.jpg",
     "alt": "Ten ship's officers, Black and white, stand together on the deck of a cargo ship in winter coats",
     "caption": "Officers of the Booker T. Washington after her first voyage to England, 8 February 1943. Captain Hugh Mulzac is fourth from the left in the front row.",
     "credit": "US Army Signal Corps, in the US National Archives",
     "url": "https://commons.wikimedia.org/wiki/File:Ss-booker-t-washington-1943.jpg"
    }
   ]
  },
  "Women had worked at sea as stewardesses. After Pearl Harbor they were sent ashore as their ships came home, and Land told those who protested that there was no place for them. Some were torpedoed before that. Winifred Grey of New Orleans died when the Robert E. Lee was sunk on 30 July 1942. Clara Main, a stewardess on the President Harrison, was one of the first American prisoners of Japan.",
  {
   "h": "The losses in numbers: American mariners"
  },
  "Nobody kept a complete list at the time, so the number of dead depends on who counted.",
  {
   "table": [
    [
     "Source",
     "American mariners dead"
    ],
    [
     "War Shipping Administration, 1946 (dead and missing)",
     "5,638"
    ],
    [
     "US Coast Guard list, 1950",
     "5,662"
    ],
    [
     "Arthur Moore, 1998",
     "6,847"
    ],
    [
     "Congressional Research Service estimate, 2017",
     "8,500"
    ],
    [
     "American Merchant Marine at War, with later deaths from wounds",
     "9,521"
    ]
   ]
  },
  "The last number is behind the well-known claim that 1 mariner in 26 died, or 3.9 percent, a higher share than in any of the armed services.",
  {
   "table": [
    [
     "Service",
     "War dead",
     "Share of those who served"
    ],
    [
     "Merchant Marine",
     "9,521 of about 243,000",
     "3.9 percent"
    ],
    [
     "Marine Corps",
     "19,733",
     "2.9 percent"
    ],
    [
     "Army",
     "234,874",
     "2.1 percent"
    ],
    [
     "Navy",
     "36,958",
     "0.9 percent"
    ],
    [
     "Coast Guard",
     "574",
     "0.2 percent"
    ]
   ]
  },
  "It depends on the highest count. With the government's 1946 figures, 5,638 dead out of a peak of 250,000, the share is about 1 in 44. That is still far above the Navy and a little above the Army, but below the Marines. In 1942 and early 1943 there was no doubt. Land's report says that up to then seamen were being lost at a higher rate than all the armed forces together.",
  "About 11,000 to 12,000 mariners were wounded. That is an estimate too.",
  {
   "h": "The losses in numbers: American ships"
  },
  "The report of 1946 counts 733 American merchant ships of more than 1,000 tons sunk. That was more than half the tonnage the country had owned before the war. An earlier count by the same agency, up to 8 May 1945, gives 570 ships lost directly to the war. It adds 984 lost to storms, collisions and other accidents.",
  {
   "table": [
    [
     "Year",
     "American ships lost to enemy action"
    ],
    [
     "Before Pearl Harbor",
     "7"
    ],
    [
     "December 1941",
     "8"
    ],
    [
     "1942",
     "318"
    ],
    [
     "1943",
     "129"
    ],
    [
     "1944",
     "59"
    ],
    [
     "1945, to 8 May",
     "22"
    ],
    ["Sunk on purpose off Normandy, 1944", "27"],
    ["Total", "570"]
   ]
  },
  "The worst month was June 1942, with 49 ships. From March to July that year 204 went down. A Navy count of 1947 gives 538 ships of 3.3 million gross tons from Pearl Harbor to the end, 440 of them sunk by submarines.",
  {
   "h": "The losses in numbers: all the Allies"
  },
  {
   "table": [
    [
     "Year",
     "Allied and neutral merchant ships sunk"
    ],
    [
     "1939, from September",
     "221"
    ],
    [
     "1940",
     "1,059"
    ],
    [
     "1941",
     "1,299"
    ],
    [
     "1942",
     "1,664"
    ],
    [
     "1943",
     "597"
    ],
    [
     "1944",
     "205"
    ],
    [
     "1945",
     "105"
    ],
    [
     "Total",
     "5,150"
    ]
   ]
  },
  "The US Navy's count of 1947 gives the total as 21.1 million gross tons, of which submarines sank about 14.5 million. The British official history shows how 1942 was lost:",
  {
   "table": [
    [
     "Cause of loss in 1942",
     "Ships",
     "Gross tons"
    ],
    [
     "Submarines",
     "1,160",
     "6,266,215"
    ],
    [
     "Aircraft",
     "146",
     "700,020"
    ],
    [
     "Disguised raiders",
     "30",
     "194,625"
    ],
    [
     "Warships",
     "31",
     "130,461"
    ],
    [
     "Mines",
     "51",
     "104,588"
    ],
    [
     "Fast motorboats",
     "23",
     "71,156"
    ],
    [
     "Other and unknown",
     "223",
     "323,632"
    ],
    [
     "Total",
     "1,664",
     "7,790,697"
    ]
   ]
  },
  "The British paid the most. By a count of 1947 Britain lost 2,426 merchant ships of 11.3 million tons. About 30,000 to 36,700 seamen of its Merchant Navy died, many of them from India and China. Norway, a small country with a great fleet, lost 706 ships, 3,670 Norwegian seamen and 977 foreign crewmen.",
  {
   "h": "How the shipping war was won"
  },
  "For much of 1942 the Axis sank ships faster than the Allies could replace them. In 1943 that ended. Convoys had more escorts, long-range aircraft closed the gap in the middle of the ocean, and codebreakers could read the submarines' orders again. Meanwhile new ships poured out of the yards. American losses fell from 318 ships in 1942 to 22 in the last months of the war in Europe.",
  {
   "events": [
    "battle-of-the-atlantic",
    "convoy-battles-1943"
   ]
  },
  {
   "h": "The quarrel over pay"
  },
  "Many soldiers believed that merchant seamen dodged the draft and got rich on bonuses. In 1943 Land's agency compared the pay of men in similar jobs, after taxes. A navy seaman first class had 1,886 dollars a year and an ordinary seaman in the Merchant Marine 1,897. A navy petty officer had 2,308 and an able seaman 2,132. The navy man also had a pension for his widow, medical care and later the GI Bill.",
  "It is often said that a mariner's pay stopped when his ship was sunk. For American seamen that is disputed. The maritime historian Charles Dana Gibson, who served in the war, showed that base pay ran on until a man was brought home. For British seamen it was true until May 1941.",
  {
   "h": "Forty-three years to be called veterans"
  },
  "General MacArthur said, \"I hold no branch in higher esteem than the Merchant Marine.\" But when the GI Bill was passed, mariners were left out. They were civilians.",
  "In 1987 a federal court ruled that the Air Force, which decided such cases, had been wrong to turn them down. In January 1988 men who had served at sea between 7 December 1941 and 15 August 1945 were recognized as veterans. By then many were dead, and the college money and home loans came too late for the rest.",
  "Congress voted them its Gold Medal in 2020. It was presented at the Capitol on 18 May 2022. Dave Yoho, a mariner of 94, spoke for them: \"We gave up our yesterdays for your better tomorrow.\""
 ],
 "sources": [
  "land-report-1946",
  "wsa-1944",
  "wsa-casualties",
  "usmm-casualties",
  "usmm-ww2",
  "usmm-atlantic",
  "usmm-pay",
  "usmm-women",
  "gibson-pay",
  "smithsonian-mariners",
  "wwii-merchant-marine",
  "proceedings-1947",
  "roskill-o",
  "roskill-4",
  "armed-guard-stats",
  "nara-muskogee",
  "uboat-chappell",
  "usni-hopkins",
  "usmm-hopkins",
  "iwm-pq17",
  "wwii-pq17",
  "iwm-arctic",
  "nhhc-bari",
  "smithsonian-bari",
  "nhhc-atrocities",
  "usni-nicolet",
  "nhhc-ag-normandy",
  "marad-mulzac",
  "crs-mariners",
  "navy-gold-medal",
  {
   "title": "2426 British Merchant Ships Lost in War, Northern Advocate, 5 July 1947",
   "publisher": "Papers Past, National Library of New Zealand",
   "url": "https://paperspast.natlib.govt.nz/newspapers/NA19470705.2.62"
  },
  "wiki-usmm-ww2",
  "wiki-liberty-ship",
  "wiki-second-happy",
  "wiki-arctic-convoys",
  "wiki-laconia-order",
  "wiki-british-seamen",
  "wiki-nortraship",
  "wiki-poon-lim",
  "wiki-mulzac",
  "wiki-usmma"
 ],
 "uncertain": "The number of American mariners who served is given as anything from 215,000 to 285,000, and the number who died as 5,638 to more than 9,500. The highest count comes from a website run by researchers and supporters of the mariners, which added names missing from government lists. Counts of ships differ too: 733, 570 and 538 are all official, and each measures something different. Tonnage is mostly gross tonnage, a measure of a ship's volume and not of the weight of her cargo. Worldwide totals run from about 4,770 to 5,150 ships. The number of people killed on the Jean Nicolet varies with the number thought to be aboard.",
 "note": "These points rest on Wikipedia or on the mariners' own website and were not checked further: the 609 ships of early 1942, the losses of the Arctic convoys as a whole, the figures for Norway, the supplies needed for each soldier, and the quotation from MacArthur. No year by year list of American mariners killed was found in an official source."
},
{
 "id": "battle-of-britain-account",
 "title": "The Battle of Britain: the airmen who stopped an invasion",
 "era": "ww2",
 "topic": "The Battle of Britain",
 "intro": "In the summer of 1940 fewer than 3,000 airmen stood between Hitler and Britain. Many were barely 20, and one in five came from abroad. This is what they did, day after day, and what it cost them.",
 "five": {
  "who": "2,937 airmen of RAF Fighter Command, from Britain and 14 other countries, and the ground crews, plotters and observers behind them, against three German air fleets under Hermann Göring.",
  "when": "10 July to 31 October 1940. The hardest fighting was from 12 August to 15 September.",
  "what": "The German air force tried to destroy the RAF so that an invasion fleet could cross the Channel. It attacked ships, radar stations, airfields and then London, and was beaten back each time.",
  "why": "Britain refused to make peace after the fall of France. Hitler needed control of the air before he could land an army.",
  "after": "Hitler put off the invasion on 17 September 1940 and never came back to it. 544 of the airmen died in the battle and 795 more before the war ended. Night bombing of British cities went on until May 1941."
 },
 "photo": {
  "src": "bob-scramble.jpg",
  "alt": "Seven airmen in flying gear run across an airfield toward their parked fighters",
  "caption": "Pilots run to their aircraft during the Battle of Britain, 25 July 1940.",
  "credit": "Official photographer, Imperial War Museums HU 49253",
  "url": "https://commons.wikimedia.org/wiki/File:Pilot_seen_running_to_fighter.jpg"
 },
 "faces": {
  "Park": "park",
  "Bader": "bader",
  "Malan": "malan",
  "Lacey": "lacey",
  "Lock": "lock",
  "Nicolson": "nicolson",
  "Deere": "deere",
  "Hillary": "hillary",
  "Holmes": "ray-holmes",
  "Fiske": "fiske",
  "Frantisek": "frantisek",
  "Urbanowicz": "urbanowicz",
  "Paszkiewicz": "paszkiewicz",
  "Hannah": "john-hannah",
  "Beaverbrook": "beaverbrook",
  "Hemingway": "hemingway",
  "Kesselring": "kesselring",
  "Sperrle": "sperrle",
  "Townsend": "townsend",
  "Galland": "galland",
  "Hughes": "pat-hughes",
  "Henderson": "elspeth-henderson"
 },
 "body": [
  "By the end of June 1940 Germany held the coast of Europe from Norway to Spain. The British army had come home from Dunkirk without most of its guns. Hitler expected Britain to ask for terms. When it did not, he ordered his forces on 16 July to prepare a landing in southern England.",
  "The landing had one condition. The Royal Air Force had to be beaten first, or its bombers and the Royal Navy would wreck the crossing. Göring promised to do it. The men who had to stop him flew alone in single-seat fighters, usually outnumbered, and often several times a day.",
  {
   "events": [
    "fall-of-france",
    "dunkirk",
    "sea-lion"
   ]
  },
  {
   "h": "The Few"
  },
  "The RAF later gave a special clasp to every airman who flew at least one authorized fighter sortie between 10 July and 31 October 1940. The Battle of Britain Monument in London lists 2,937 of them. 2,342 were from Great Britain. The other 595, one in five, came from 14 other countries.",
  {
   "table": [
    [
     "Country",
     "Airmen",
     "Country",
     "Airmen"
    ],
    [
     "Great Britain",
     "2,342",
     "South Africa",
     "25"
    ],
    [
     "Poland",
     "145",
     "France",
     "13"
    ],
    [
     "New Zealand",
     "127",
     "Ireland",
     "10"
    ],
    [
     "Canada",
     "112",
     "United States",
     "9"
    ],
    [
     "Czechoslovakia",
     "88",
     "Rhodesia",
     "3"
    ],
    [
     "Australia",
     "32",
     "Barbados, Jamaica and Newfoundland",
     "1 each"
    ],
    [
     "Belgium",
     "28",
     "",
     ""
    ]
   ]
  },
  "Popular memory has made them all young gentlemen from good schools. Some were. Many others were sergeants. George Unwin, one of the best shots in 19 Squadron, was a miner's son. Bob Doe, the son of a gardener and a cook, had been an office boy at a newspaper. James \"Ginger\" Lacey had been a pharmacist's apprentice, and Ray Holmes a crime reporter.",
  "Many were in their teens or early twenties. The oldest was Sydney Carlin, an air gunner of 51. Not all were pilots, since some aircraft carried gunners and radio operators.",
  {
   "h": "Spitfires, Hurricanes and the men who made them"
  },
  "Two fighters carried the battle. The Hurricane, designed by Sydney Camm, was the more numerous. The Spitfire was faster and the equal of the best German fighter, the Messerschmitt 109. Its designer, R. J. Mitchell, had worked on it through cancer and died in 1937 at 42, before it entered service.",
  "Geoffrey Page flew both. To him they were both delightful aircraft. The Hurricane was the \"bulldog\" and the Spitfire the \"greyhound\".",
  "Losses had to be made good at once. Lord Beaverbrook, a newspaper owner whom Churchill put in charge of aircraft production in May, pushed the factories and repair shops without mercy. In July they delivered 496 fighters, when the plan had been 329. Production was already rising when he arrived, and how much credit he deserves is still argued over. Dowding had no doubts: he wrote that Beaverbrook \"gave us those machines\".",
  {
   "h": "The system"
  },
  "The airmen had help that the Germans never fully understood. Hugh Dowding, the head of Fighter Command, had spent four years building a warning network. A chain of radar stations, grown out of an experiment by Robert Watson-Watt in 1935, saw aircraft coming over the sea. Some 30,000 volunteers of the Observer Corps followed them over land.",
  {
   "gallery": [
    {
     "src": "bob-poling-radar.jpg",
     "alt": "Tall steel and wooden radar masts stand in a row above flat fields",
     "caption": "The radar station at Poling in Sussex, photographed in 1945. Dive bombers knocked it out on 18 August 1940.",
     "credit": "Royal Air Force official photographer, Imperial War Museums CH 15173",
     "url": "https://commons.wikimedia.org/wiki/File:Chain_Home_radar_installation_at_Poling,_Sussex,_1945._CH15173.jpg"
    },
    {
     "src": "bob-ops-room.jpg",
     "alt": "Men and a woman in uniform sit at telephones on two levels above a map table",
     "caption": "The operations room at Duxford, September 1940. From rooms like this the controllers spoke to the pilots.",
     "credit": "Stanley Arthur Devon, Imperial War Museums CH 1401",
     "url": "https://commons.wikimedia.org/wiki/File:Interior_of_RAF_Fighter_Command%27s_Sector_%27G%27_Operations_Room_at_Duxford,_Cambridgeshire,_September_1940._CH1401.jpg"
    }
   ]
  },
  "Reports ran by telephone to Dowding's headquarters at Bentley Priory and out again to the groups and sector stations. There, women of the Women's Auxiliary Air Force, the WAAF, pushed markers across a map table to show each raid. A controller then talked the fighters toward it by radio. Because of this the RAF did not have to fly standing patrols. It could wait, and send the few aircraft it had to the right place.",
  "The southeast, where most raids came, belonged to 11 Group under Keith Park, a New Zealander who had fought at Gallipoli. He flew his own Hurricane from airfield to airfield to see his squadrons. Across the Channel stood the air fleets of Albert Kesselring and Hugo Sperrle, with a smaller one in Norway. Together they had about 2,500 aircraft.",
  {
   "h": "Over the Channel"
  },
  "In July the Germans attacked ships in the Channel to draw the fighters out. Pilots who came down in the sea had little chance. They had life jackets that they had to blow up themselves, and there was no proper rescue service yet. About 200 airmen were lost at sea during the battle.",
  "The British still flew in tight threes, watching each other's wings instead of the sky. German pilots, taught by Werner Mölders and others in Spain, flew in loose pairs and fours. Adolph \"Sailor\" Malan, a South African who led 74 Squadron, was among the first to drop the old way. He boiled his experience down to ten rules, which spread through Fighter Command. They came to this: get close, shoot in short bursts, never fly straight for more than half a minute, and get out.",
  {
   "h": "Eagle Day"
  },
  "The main attack was called Eagle Day. On 12 August bombers hit the radar stations, and Ventnor, on the Isle of Wight, went off the air. On the 13th the Germans flew 1,485 sorties. It began in confusion, because an order to wait for better weather did not reach everyone. They lost 45 aircraft and the RAF 13 fighters. Much of the bombing fell on airfields that had nothing to do with Fighter Command.",
  "On 15 August came the biggest day yet, with about 1,790 German sorties. Aircraft from Norway made for the northeast, sure that every fighter had gone south. They ran into squadrons resting there and lost 15 aircraft without shooting down one. The day cost the Germans 75 aircraft and Fighter Command 34. The official history calls it one of the turning points of the war.",
  "Göring then made a mistake that helped to decide the battle. The attacks on the radar stations, which Germany's own commanders thought were doing little, soon stopped.",
  {
   "events": [
    "eagle-day"
   ]
  },
  {
   "h": "Fire in the cockpit"
  },
  "What pilots feared most was fire. The fuel was in front of them, and a hit could fill the cockpit with flame in seconds. On 12 August Geoffrey Page, 20 years old, was shot down in flames over the Channel and came down in the sea with terrible burns to his hands and face.",
  "On 16 August James Nicolson was on his first combat patrol, near Southampton, when four cannon shells hit his Hurricane. He was wounded in the eye and foot, and the aircraft caught fire. He was about to jump when a German fighter flew into his sights. He stayed in the burning cockpit and kept shooting until it went down. As he hung from his parachute, badly burned, Home Guard men below shot at him by mistake and hit him. He received the Victoria Cross, the only one given to a man of Fighter Command in the whole war.",
  "The same day Billy Fiske, an American, brought his crippled Hurricane back to Tangmere while dive bombers were wrecking the airfield. It burst into flames as it landed. Fiske had won two Olympic gold medals in the bobsled and had passed himself off as a Canadian to join the RAF. Two ground crewmen pulled him out under the bombs. He died the next day. His plaque in St. Paul's Cathedral reads: \"An American citizen who died that England might live.\"",
  {
   "gallery": [
    {
     "src": "bob-americans.jpg",
     "alt": "Three smiling airmen in uniform look at a badge on the sleeve of the shortest of them",
     "caption": "Three Americans who flew in the battle: Eugene Tobin, Vernon \"Shorty\" Keough and Andrew Mamedoff, by then in the new Eagle Squadron, October 1940. None of them lived to see the end of 1941.",
     "credit": "B. J. Daventry, Royal Air Force, Imperial War Museums CH 1442",
     "url": "https://commons.wikimedia.org/wiki/File:Three_American_pilots_of_No._71_(Eagle)_Squadron_RAF,_Pilot_Officers_A_Mamedoff,_V_C_%27Shorty%27_Keough_and_G_Tobin,_show_off_their_new_squadron_badge_at_Church_Fenton,_Yorkshire,_October_1940._CH1442.jpg"
    }
   ]
  },
  "The burned went to Archibald McIndoe, a New Zealand surgeon at East Grinstead. He noticed that men who had come down in the sea healed better than those who fell on land, and began to use salt baths. He rebuilt faces and hands over many operations. He also threw out the hospital uniforms and asked the town to invite his patients in. They called themselves the Guinea Pig Club. By the end of the war it had 649 members.",
  {
   "gallery": [
    {
     "src": "bob-mcindoe-theatre.jpg",
     "label": "Picture",
     "alt": "A painting of a surgeon and his team in masks around a patient on an operating table",
     "caption": "Archibald McIndoe operating at East Grinstead. Painting by Anna Zinkeisen, 1944, shown here in black and white.",
     "credit": "Anna Zinkeisen, Imperial War Museums, Art.IWM ART LD 6001",
     "url": "https://commons.wikimedia.org/wiki/File:Archibald_Mcindoe_-_Consultant_in_Plastic_Surgery_to_the_Royal_Air_Force,_operating_at_the_Queen_Victoria_Plastic_and_Jaw_Injury_centre,_East_Grinstead_Art.IWMARTLD6001.jpg"
    }
   ]
  },
  "One injury changed medicine. On 15 August Gordon Cleaver of 601 Squadron was hit, and splinters of his plastic canopy flew into his eyes. He lost one eye. His doctor, Harold Ridley, saw that the eye that was left did not reject the plastic. In November 1949 Ridley put the first artificial lens into a patient with a cataract.",
  {
   "h": "The hardest day, and the speech"
  },
  "On 18 August the two sides together lost more aircraft than on any other day of the battle, counting those destroyed on the ground. Bombers came in at rooftop height over Kenley. The Stuka dive bombers, the terror of Poland and France, were cut to pieces along the south coast and were soon withdrawn from the battle.",
  "Two days later Churchill spoke in the House of Commons. He praised the airmen as \"undaunted by odds, unwearied in their constant challenge and mortal danger\". Then he said: \"Never in the field of human conflict was so much owed by so many to so few.\" The men have been the Few ever since. In the next breath he asked people not to forget the bomber crews, who flew to Germany night after night.",
  {
   "events": [
    "hardest-day"
   ]
  },
  {
   "h": "The worst two weeks"
  },
  "From 24 August the Germans turned on the airfields around London. Biggin Hill, Hornchurch, North Weald, Debden and Kenley were bombed again and again. Alan Deere, a New Zealander, was moving off for takeoff at Hornchurch on 31 August when a bomb threw his Spitfire onto its back. Another pilot dragged him out of the wreck. He called his memoirs Nine Lives.",
  {
   "gallery": [
    {
     "src": "bob-station-attack.jpg",
     "alt": "Smoke rises from bomb bursts beside an earth wall that shelters a fighter",
     "caption": "An RAF station under attack, 1940. A Spitfire stands inside the earth walls on the left.",
     "credit": "Photographer unknown, Royal Air Force campaign diaries",
     "url": "https://commons.wikimedia.org/wiki/File:RAF_station_under_attack_during_Battle_of_Britain_1940.jpg"
    },
    {
     "src": "bob-waaf-duxford.jpg",
     "alt": "Four women in uniform with headsets sit in wicker chairs at a telephone board while an airman stands beside them",
     "caption": "Women of the WAAF take reports of enemy aircraft at Duxford, September 1940.",
     "credit": "Stanley Arthur Devon, Imperial War Museums CH 1404",
     "url": "https://commons.wikimedia.org/wiki/File:WAAF_telephone_operators_in_RAF_Fighter_Command%27s_Sector_%27G%27_Operations_Room_at_Duxford,_Cambridgeshire,_receiving_reports_of_enemy_aircraft_plots_from_Observer_Corps_posts,_September_1940._CH1404.jpg"
    }
   ]
  },
  "At Biggin Hill 39 people died on 30 August. As the raids went on, Elspeth Henderson and Helen Turner stayed at their telephones while their building was hit and left only when it was on fire. Joan Mortimer ran out among unexploded bombs to mark them with red flags. All three received the Military Medal. Only six went to women of the WAAF in the whole war.",
  "Park's group lost 295 aircraft between 23 August and 6 September. 103 of its pilots were killed and 128 wounded. Fighters could be replaced. Pilots could not. Of about 1,000 who had started, only some 250 were left by early September, according to a study in the RAF's own journal. Training was cut from four weeks to two, and some new men came to their squadrons after as few as nine hours in the kind of aircraft they would fight in.",
  "\"We were desperately short of pilots,\" Deere remembered. Two young New Zealanders sent to his squadron did not last long.",
  {
   "h": "Tired men"
  },
  "The day began before dawn at a hut beside the aircraft. Then came the waiting, until the telephone rang and they ran. A fight lasted minutes. They landed, reported, and waited again while the ground crews filled the tanks and guns.",
  "Denys Gillam of 616 Squadron fell asleep at the controls. \"I realised I was upside down and diving hard to the ground,\" he said. Harold Bird-Wilson recalled that pilots prayed for bad weather. George Bennions, badly burned, felt \"just as though half my life had been taken\".",
  {
   "gallery": [
    {
     "src": "bob-debrief.jpg",
     "alt": "Three pilots in life jackets talk to an officer who has his back to the camera, beside a car and a Spitfire",
     "caption": "Pilots of 19 Squadron, Brian Lane among them, report to their intelligence officer at Fowlmere, September 1940.",
     "credit": "Stanley Arthur Devon, Imperial War Museums CH 1371",
     "url": "https://commons.wikimedia.org/wiki/File:Royal_Air_Force_Fighter_Command,_1939-1945._CH1371.jpg"
    },
    {
     "src": "bob-camera-gun.jpg",
     "alt": "Blurred view of two bombers with lines of tracer bullets streaming toward one of them",
     "caption": "Seen through the gun camera of a Spitfire: bullets hit a Heinkel 111 bomber, 25 September 1940.",
     "credit": "609 Squadron RAF, Imperial War Museums CH 1823",
     "url": "https://commons.wikimedia.org/wiki/File:Spitfires_camera_gun_film_shows_tracer_ammunition.jpg"
    }
   ]
  },
  "Brian Lane, who took over 19 Squadron in September, was 23. His men said that he knew everyone under his command by first name. John Hemingway, an Irishman of 21, was shot down twice in eight days in August and went back to his squadron both times. His commander, Peter Townsend, was shot down on 31 August and lost a toe.",
  {
   "h": "The Poles and Czechs"
  },
  "Some of the best pilots had already lost one or two countries. Poles and Czechoslovaks had escaped through Romania and France, and many had more fighting behind them than their British teachers. The RAF doubted them at first and kept them on training flights.",
  "On 30 August Ludwik Paszkiewicz of 303 Squadron, a Polish unit at Northolt, broke away from such a flight to attack a German aircraft and shot it down. He was told off, and then congratulated. The squadron went into action the next day. It claimed 126 victories in 42 days, more than any other in the battle. Later research puts the real figure nearer 79. Its pilots had their guns set to meet at 200 yards, half the usual distance, and went in close.",
  {
   "gallery": [
    {
     "src": "bob-303-squadron.jpg",
     "alt": "A line of pilots in life jackets walks toward the camera from a Hurricane",
     "caption": "Pilots of 303 Polish Squadron with one of their Hurricanes, October 1940.",
     "credit": "Stanley Arthur Devon, Imperial War Museums CH 1535",
     "url": "https://commons.wikimedia.org/wiki/File:Pilots_of_No._303_(Polish)_Squadron_RAF_with_one_of_their_Hawker_Hurricanes,_October_1940._CH1535.jpg"
    }
   ]
  },
  "Witold Urbanowicz, who led it for much of September, claimed 15. Josef Frantisek, a Czech who had joined the Poles, claimed 17 in four weeks. He would not keep formation, so his commanders let him hunt alone. He died in a crash on 8 October that nobody has explained. 29 Poles died in the battle. Dowding wrote that without the Polish squadrons he hesitated to say that the outcome would have been the same.",
  {
   "h": "London"
  },
  "On the afternoon of 7 September about 300 bombers and 600 fighters flew to London and set the docks on fire. 448 Londoners were killed. It was a disaster for the city. It was also a relief for the airfields, which could now repair their runways and telephone lines. Kesselring had pressed for the attack because he thought that the RAF was almost finished. Sperrle did not believe it.",
  "That day Pat Hughes, the most successful Australian of the battle, went down with the bomber he was attacking. He was 22 and had been married for five weeks.",
  {
   "gallery": [
    {
     "src": "bob-wapping.jpg",
     "alt": "A twin-engine bomber seen from above over a bend in the river and dense streets",
     "caption": "A Heinkel 111 over Wapping and the London docks, 7 September 1940, photographed from another German aircraft.",
     "credit": "German Air Force photographer",
     "url": "https://commons.wikimedia.org/wiki/File:Heinkel_He_111_over_Wapping,_East_London.jpg"
    }
   ]
  },
  {
   "events": [
    "blitz"
   ]
  },
  {
   "h": "15 September"
  },
  "The Germans believed that the RAF was down to its last fighters. On Sunday 15 September they came for London twice. Squadrons met them all the way in. German crews, told that there was almost no one left, saw five British squadrons arrive together over the city.",
  "Churchill was in Park's operations room at Uxbridge. He watched the lights on the wall show squadron after squadron in action and asked what reserves there were. \"There are none,\" Park said.",
  "Over London that morning Ray Holmes attacked a Dornier bomber and found that he had no bullets left. He flew his Hurricane into its tail. The bomber broke up and crashed at Victoria Station. Holmes jumped and came down by parachute in a dustbin.",
  "The British announced 185 German aircraft shot down. The true number was between 56 and 58. It was enough. Two days later Hitler postponed the invasion until further notice. The day is still kept in Britain as Battle of Britain Day.",
  {
   "events": [
    "battle-of-britain-day"
   ]
  },
  {
   "h": "The other crews"
  },
  "Fighters were not the whole story. Bombers attacked the invasion barges in the Channel ports night after night. On 15 September a Hampden bomber was hit over Antwerp and caught fire. Its radio operator, John Hannah, was 18. He fought the flames with extinguishers, then with his logbook and his hands, and the pilot got the aircraft home. Hannah received the Victoria Cross. His health never recovered, and he died in 1947 at 25.",
  "The roll of honor in Westminster Abbey names 1,497 airmen who died in those months. 732 were from Bomber Command, 449 from Fighter Command and 268 from Coastal Command.",
  "Ground crews worked through the raids and through the night. At one depot men worked two shifts of twelve hours and turned out Spitfires in 48 hours, and some of these flew into battle the same day.",
  {
   "h": "The quarrel over tactics"
  },
  "Park sent up squadrons singly or in pairs, to hit bombers before they reached their targets. His neighbor in 12 Group, Trafford Leigh-Mallory, wanted to gather three to five squadrons in a \"Big Wing\". Its champion was Douglas Bader, who had lost both legs in a crash in 1931 and talked his way back into the RAF. The wing took too long to form and claimed far more victories than it had won. Most historians side with Park.",
  "At the time he lost. Dowding was replaced on 24 November and Park in December, by Leigh-Mallory. Arthur Tedder, later head of the RAF, said of Park: \"If ever any one man won the Battle of Britain, he did.\"",
  {
   "h": "The cost"
  },
  {
   "table": [
    [
     "Day",
     "German aircraft lost",
     "Fighter Command aircraft lost"
    ],
    [
     "13 August, Eagle Day",
     "45",
     "13"
    ],
    [
     "15 August",
     "75",
     "34"
    ],
    [
     "18 August, the hardest day",
     "71",
     "27"
    ],
    [
     "15 September",
     "56 to 58",
     "23 to 29"
    ]
   ]
  },
  "544 of the 2,937 airmen were killed in the battle. Another 795 died before the war was over, so almost half did not live to see peace. Eric Lock, the most successful British pilot of the battle, disappeared over France in August 1941. He was 22. Richard Hillary wrote one of the finest books of the war, The Last Enemy, after McIndoe had rebuilt his face and hands. He went back to flying and was killed in January 1943.",
  "The Germans lost more. One count gives 1,977 aircraft and more than 2,500 men dead for the whole battle. Nearly a thousand more were taken prisoner, because they came down in Britain or off its coast.",
  {
   "h": "What they achieved"
  },
  "The RAF did not destroy the German air force. It stayed in the fight, and that was all it had to do. Hitler had lost for the first time. Britain stayed in the war, and four years later it was the base for the invasion of Normandy.",
  "Historians share out the credit differently. Radar and Dowding's system, the factories, the Royal Navy, the bomber crews and German mistakes all had a part. None of it would have been enough without people willing to run to their aircraft again.",
  "The last of them was John Hemingway, the Irishman who had been shot down twice in eight days. He died in Dublin on 17 March 2025. He was 105.",
  {
   "events": [
    "battle-of-britain",
    "sea-lion",
    "barbarossa",
    "d-day"
   ]
  }
 ],
 "uncertain": "The numbers depend on who counts. The Monument lists 2,937 airmen and 544 dead. The Memorial Trust at Capel-le-Ferne has 2,941 names on its wall and lists 534 dead. The Abbey's roll has 449 from Fighter Command. Both sides claimed far more victories than they won, so every pilot's score is approximate, and the Memorial Trust says that no table of top scorers can be fully trusted. Daily losses differ from book to book. The table uses the official history for August, and Gilbert and Wikipedia for 15 September. The figure of 250 experienced pilots left in September comes from one study. Sources date the bravery of the three women at Biggin Hill to 30 or 31 August or 1 September. The number of airmen lost at sea, the total German losses and the details of the Big Wing rest mainly on Wikipedia. Pilots' words come from interviews recorded long afterward.",
 "sources": [
  "bob-monument",
  "bob-memorial",
  "bob-collier-12",
  "bob-collier-13",
  "bob-richards",
  "bob-airpower",
  "bob-bracknell",
  "bob-iwm-voices",
  "bob-iwm-dowding",
  "bob-iwm-poles",
  "bob-iwm-bravery",
  "bob-iwm-seven",
  "bob-rafm-poles",
  "bob-rafm-nicolson",
  "bob-bbm-nicolson",
  "bob-rafm-holmes",
  "bob-rafbf-waaf",
  "bob-abbey",
  "bob-hansard",
  "bob-nzhistory",
  "bob-smithsonian",
  {
   "title": "The Second World War: A Complete History, revised edition (1991), chapters 8 and 9, pages 110 to 125",
   "publisher": "Martin Gilbert"
  },
  "bob-wiki",
  "bob-wiki-15sep",
  "bob-wiki-18aug",
  "bob-wiki-adlertag",
  "bob-wiki-rules"
 ]
},
{
 "id": "higgins-boats",
 "title": "The Higgins boats: the landing craft from New Orleans",
 "era": "ww2",
 "topic": "The Higgins boats",
 "intro": "A boat made for the swamps of Louisiana put American assault troops ashore in the Pacific and in Europe. It was fast to build and brilliant on a beach. It was also made of plywood.",
 "five": {
  "who": "Andrew Jackson Higgins, a New Orleans boatbuilder, and his workers. The US Marine Corps backed him against the Navy's own design office. Navy and Coast Guard crews ran the boats.",
  "when": "Higgins designed the first boat in 1926. The Navy adopted it in September 1940, the ramp was tested in May 1941, and the best-known model, the LCVP, was ordered in November 1942.",
  "what": "A 36-foot wooden boat that could run up on an open beach, drop a ramp, land 36 men or a jeep, and back off for the next load.",
  "why": "Attacking from the sea usually meant capturing a port first. The Marines expected to land on defended islands, and needed a boat that worked on any beach.",
  "after": "More than 20,000 were built and used in landings from Sicily to Okinawa and on the Rhine. Reefs, rough seas and gunfire showed their limits. Higgins Industries shrank quickly after the war, and very few boats survive."
 },
 "photo": {
  "src": "higgins-omaha.jpg",
  "alt": "Soldiers in netted helmets crouch in an open boat, seen from behind, facing a raised steel ramp and a smoky shore",
  "caption": "American soldiers in an LCVP near Omaha Beach on 6 June 1944. The raised ramp is all that stands between them and the shore.",
  "credit": "US Army, SC 320901",
  "url": "https://commons.wikimedia.org/wiki/File:Approaching_Omaha.jpg"
 },
 "body": [
  {
   "h": "A boat for the bayous"
  },
  "Andrew Higgins sold lumber in New Orleans and built boats on the side. In 1926 he designed the Eureka for trappers and oil drillers who worked in shallow, weedy water. Its propeller turned in a tunnel in the hull, safe from logs and mud. Its broad bow, shaped like a spoon, slid up on a bank and came off again.",
  "In those same years the US Marine Corps was working out how to attack islands. Ships' boats were useless for it. They stuck on the beach or turned over in the surf. Higgins called on the Marines at Quantico in 1934. They liked his boat and had no money to buy it.",
  {
   "h": "The fight with the Navy"
  },
  "Boats for the Marines were the Navy's business, and the Navy's Bureau of Construction and Repair, later part of the Bureau of Ships, had designs of its own. In 1937 it offered Higgins $5,200 for one trial boat, no longer than 30 feet. He told Holland Smith that it cost him $12,500 to build.",
  "In the fleet exercise of early 1939 a Marine battalion commander reported: \"The Higgins boat gave the best performance under all conditions.\" The Bureau's man, R. B. Daggett, found it too heavy and too slow. After the next exercise, in 1940, the Navy split its first orders evenly between the two designs.",
  "Higgins wanted a longer boat. He was told that the cranes on the ships were made for 30 feet. \"To hell with designing a boat to fit the davits!\" he answered, by Smith's account. He built a 36-foot boat at his own expense and sent it to Norfolk. In September 1940 the Navy made it the standard.",
  {
   "h": "The ramp"
  },
  "This boat, later called the LCP(L), had one great fault. Men had to climb over its sides and drop into the water under fire, and it could not land a vehicle.",
  "Japan had solved the problem already. In August 1937 a Marine lieutenant, Victor Krulak, had watched Japanese troops land near Shanghai from boats with a bow that dropped to make a ramp. His report went to Washington and was filed. In April 1941 Major Ernest Linsert showed Higgins a picture of such a boat.",
  "Higgins built one at once, again with his own money. On 21 May 1941 it was tried on Lake Pontchartrain, and a light truck drove off it. A board under Brigadier General Emile Moses passed it in the first week of June.",
  {
   "events": [
    "higgins-ramp-test"
   ]
  },
  {
   "h": "A tank boat in 61 hours"
  },
  "At the end of May 1941 the Navy also asked for a craft to carry a tank. Higgins had an unfinished steel river boat in his yard, meant for the Amazon. His men cut it up, gave it a ramp and had it in the water in 61 hours.",
  "Even so, in April 1942 the Bureau of Ships ordered 1,100 tank lighters of its own design. A Senate committee under Harry Truman was already looking into the matter. In the spring of 1942 the two types were tested side by side near Norfolk with 30-ton tanks aboard. The Bureau's boat nearly sank. \"There was no comparison,\" wrote an Army observer. The orders were changed to the Higgins design, which became the LCM(3).",
  "The committee's report said that the Bureau had \"stubbornly persisted for over five years in clinging to an unseaworthy tank lighter design\". It put the waste at more than $7,000,000.",
  {
   "h": "The family"
  },
  {
   "table": [
    [
     "Craft",
     "What it was",
     "Ramp",
     "First big use"
    ],
    [
     "LCP(L)",
     "36-foot personnel boat, from the Eureka",
     "No",
     "Guadalcanal and North Africa, 1942"
    ],
    [
     "LCP(R)",
     "The same boat with a ramp",
     "Yes",
     "Guadalcanal and North Africa, 1942"
    ],
    [
     "LCVP",
     "The Higgins boat proper: 36 men, or a vehicle of 6,000 pounds, or 8,100 pounds of cargo",
     "Yes, full width",
     "Sicily, July 1943"
    ],
    [
     "LCM(3)",
     "50-foot steel lighter: one 30-ton tank or 60,000 pounds of cargo",
     "Yes",
     "North Africa, November 1942"
    ]
   ]
  },
  "The LCVP was 36 feet 3 inches long and under 11 feet wide. Its oak, pine and mahogany hull carried a steel ramp, some armor plate and two machine guns. A diesel engine of 225 horsepower gave it up to 12 knots, or about 9 with a full load. It floated in about 3 feet of water at the stern and less at the bow. The Navy's manual gives it a crew of four: coxswain, engineer and two deck hands.",
  {
   "h": "The factories"
  },
  "In 1938 Higgins had one yard and fewer than 75 workers. By late 1943 he had seven plants and more than 20,000. New Orleans was a segregated city, and his was its first racially integrated work force. Women, Black workers, older people and people with disabilities were paid by the job they did.",
  "His plants turned out about 700 boats a month at their peak. They built some 12,500 of the LCVPs, and other yards built the rest to his design. In September 1943 the Navy owned 14,072 vessels, and 12,964 of them, or 92 percent, were Higgins designs. That count includes every small boat.",
  {
   "gallery": [
    {
     "src": "higgins-shipyard.jpg",
     "alt": "Rows of open wooden boats side by side in a yard, with men at work under canvas awnings",
     "caption": "Ramp boats under construction at the Higgins yard in New Orleans, June 1943.",
     "credit": "John Vachon, Office of War Information, Library of Congress",
     "url": "https://commons.wikimedia.org/wiki/File:Higgins1943Vachonconstruction.jpg"
    },
    {
     "src": "higgins-roosevelt.jpg",
     "alt": "A man in a suit leans forward in an open car to show something to Franklin Roosevelt, with a naval officer behind",
     "caption": "Andrew Higgins, center, explains a detail to President Roosevelt at his plant in 1942.",
     "credit": "US Navy, NH 46879",
     "url": "https://commons.wikimedia.org/wiki/File:Andrew_J_Higgins_and_Franklin_D_Roosevelt_in_New_Orleans,_1942.jpg"
    }
   ]
  },
  {
   "h": "In use"
  },
  "The early boats landed Marines on Guadalcanal in August 1942. In September a Coast Guard signalman, Douglas Munro, used them to bring off nearly 500 trapped Marines. He shielded the last of them with his own boat and was killed.",
  "The LCVP came into use in 1943. It took part in the landings in Sicily and Italy, at Tarawa, in Normandy and southern France, and at Leyte, Iwo Jima and Okinawa. Transports carried the boats on deck. Men climbed down nets into them, the boats circled until all were loaded, and then they ran for the beach in line.",
  "For Normandy the American beaches had 1,089 of them. In March 1945 the Navy took 24 by road to the Rhine. At Remagen they helped carry over 14,000 men across in about ten days, and around Oppenheim 15,000 more in four.",
  {
   "gallery": [
    {
     "src": "events/d-day.jpg",
     "alt": "Seen from inside a boat, its ramp down, soldiers wade through deep water toward a beach under smoke",
     "caption": "Omaha Beach, 6 June 1944: men of the 1st Infantry Division leave an LCVP from the transport Samuel Chase.",
     "credit": "Robert F. Sargent, US Coast Guard",
     "url": "https://commons.wikimedia.org/wiki/File:Into_the_Jaws_of_Death_23-0455M_edit.jpg"
    },
    {
     "src": "higgins-rhine.jpg",
     "alt": "A boat with a square bow full of helmeted soldiers on a wide river",
     "caption": "American troops cross the Rhine near Nierstein in an LCVP, 23 March 1945.",
     "credit": "US Army Signal Corps",
     "url": "https://commons.wikimedia.org/wiki/File:LCVP_crossing_the_Rhine.jpg"
    }
   ]
  },
  {
   "events": [
    "guadalcanal",
    "operation-torch",
    "tarawa",
    "d-day",
    "operation-dragoon",
    "iwo-jima",
    "okinawa"
   ]
  },
  {
   "h": "Why it worked"
  },
  {
   "list": [
    "It made every open beach a possible landing place. Planners no longer had to start with a defended port.",
    "It was quick. It could unload and back off in minutes, turn in little space and go back for more.",
    "It was small enough to hang on a ship and light enough to be taken by road to the Rhine.",
    "It was simple. Most of it was wood, which spared steel, and yards outside New Orleans built it too."
   ]
  },
  "Holland Smith wrote that the Higgins boat did more to help win the war in the Pacific than any other single piece of equipment. Dwight Eisenhower told the historian Stephen Ambrose in 1964 that Higgins was the man who won the war for us.",
  {
   "h": "Its weaknesses"
  },
  {
   "list": [
    "Thin protection. The ramp was steel and the sides had armor about a fifth of an inch thick, over plywood. That could stop some small-arms fire, but not heavy machine guns, shells or mines.",
    "The ramp. Once it dropped, the men inside faced the enemy's guns with nothing in front of them, and they all had to leave by the same opening.",
    "The open hull. In rough water the boats took in spray and waves. Men arrived soaked and seasick.",
    "Water depth. Loaded, it needed three to four feet of water. It could not cross a shallow reef, and a sandbar could stop it far from dry land.",
    "The crew stood in the open. At the request of the Marines Higgins added a shield for the coxswain."
   ]
  },
  "Surf was the first enemy. Off Fedala in Morocco, in November 1942, a single transport lost 21 boats on the rocks in the first landing and eight more in the surf that day.",
  "At Tarawa, a year later, the tide did not rise. The boats stopped at the reef and the Marines had to wade 500 yards and more under fire. \"Marvelous as they were, the Higgins boats couldn't run over dry coral,\" Smith wrote. Only tracked landing vehicles got over it.",
  "At Omaha Beach the run-in was about ten miles, through waves of three to four feet and more. Some men bailed with their helmets. Of the 180 to 200 craft that carried the two assault regiments, ten carrying infantry are known to have swamped. Most of the rest grounded on sandbars 50 to 100 yards out, and men stepped off into water that could be neck deep.",
  {
   "gallery": [
    {
     "src": "higgins-fire.jpg",
     "alt": "A boat trailing thick white smoke heads for a shore lined with obstacles, watched by a man in a helmet",
     "caption": "A bullet has hit a hand grenade in this LCVP on its way to Omaha Beach. The crew landed the troops, put out the fire and returned to the ship.",
     "credit": "Robert F. Sargent, US Coast Guard, 26-G-2342",
     "url": "https://commons.wikimedia.org/wiki/File:Smoking_LCVP_off_Omaha_Beach_6_June_1944.jpg"
    }
   ]
  },
  "The Navy's report of 17 June 1944 lists 81 LCVPs lost in Normandy, 55 at Omaha and 26 at Utah. Not every boat there was a Higgins boat. The company that suffered most in the first minutes at Omaha, Company A of the 116th Infantry, came in British assault craft, the LCA.",
  {
   "h": "After the war"
  },
  "The contracts ended with the war. Higgins had already lost an order for 200 Liberty ships in July 1942, when the government said that there was not enough steel. In 1945 he fell out with the unions, and that autumn he closed his plants. He said that he would reopen under a new company, and died in 1952. The company closed in 1959.",
  "The LCVP went on without him. It landed troops at Inchon in 1950 and in Lebanon in 1958, and the French used armed versions on the rivers of Vietnam. Wooden boats do not last, and only a small number of wartime ones survive. The National WWII Museum in New Orleans shows one built new from the original plans by volunteers. Several of them had worked for Higgins during the war."
 ],
 "uncertain": "Totals differ. For LCVPs the figures are 22,492, about 23,350 and 23,397, and the museum in New Orleans counts 12,500 from Higgins' own plants and more than 20,000 boats of all kinds. For D-Day the usual figure is 1,089 LCVPs on the American beaches, while the museum writes of about 1,500 Higgins boats, perhaps with other types. The Marine Corps history dates the lighter test near Norfolk to 25 April 1942, but the National Park Service and the War Production Board put it in May. Several men are credited with the ramp: Linsert, Moses, Krulak and Higgins himself. The crew is three in some sources and four in the Navy's manual. Smith's stories about Higgins come from his memoir and take his side. Eisenhower's words are known through Ambrose. Hitler is said to have called Higgins a new Noah, but no original source was found.",
 "faces": {
  "Higgins boat": "",
  "Higgins boats": "",
  "Higgins": "andrew-higgins"
 },
 "sources": [
  "hb-usmc",
  "hb-coral",
  "hb-surf",
  "hb-nmusn",
  "hb-neptune",
  "hb-omaha",
  "hb-wpb",
  "hb-truman",
  "hb-uscg-torch",
  "hb-plunder",
  "hb-tarawa-navy",
  "hb-tarawa-reef",
  "hb-munro",
  "hb-krulak",
  "hb-uspto",
  "hb-museum-starter",
  "hb-museum-fact",
  "hb-museum-lcm",
  "hb-64",
  "hb-brinkley",
  "hb-smithsonian",
  "hb-time",
  "hb-how",
  "hb-wiki"
 ]
},
{
 "id": "national-wwii-museum",
 "title": "The National WWII Museum: from a D-Day museum to the whole war",
 "era": "ww2",
 "topic": "The National WWII Museum",
 "intro": "Two history professors in New Orleans wanted a small museum about D-Day, in the city where the landing boats were built. It opened in 2000 after ten years of trouble. Congress then made it America's National World War II Museum.",
 "five": {
  "who": "The historian Stephen Ambrose and his colleague Nick Mueller, both of the University of New Orleans. Two senators who had fought in the war, Ted Stevens and Daniel Inouye, pushed it to cover more.",
  "when": "The idea dates from 1990. The National D-Day Museum opened on 6 June 2000, and the last permanent hall of the planned campus opened on 3 November 2023.",
  "what": "A museum of the American experience of the Second World War. It has seven pavilions in the Warehouse District of New Orleans, with galleries on the home front, Europe, the Pacific and the years after 1945.",
  "why": "Ambrose had collected hundreds of D-Day veterans' stories and needed a home for them. He also wanted to honor Andrew Higgins, whose New Orleans factories built the landing craft.",
  "after": "It had received more than 10 million visitors by 2025. The gallery it began with, on the Normandy invasion, closed in February 2026 to be rebuilt and is due to reopen in 2027."
 },
 "photo": {
  "src": "ww2-museum-2007.jpg",
  "alt": "A large windowless building on a street corner, painted with the words The National WWII Museum over the giant word D-Day, with a service flag banner beside them",
  "caption": "The museum from Camp Street in November 2007, the year after it took its new name. The old one, D-Day, is still on the wall. Shown here in black and white.",
  "credit": "Infrogmation of New Orleans",
  "license": "CC BY-SA 3.0",
  "url": "https://commons.wikimedia.org/wiki/File:DDayMuseumOnCamp30Nov07.jpg"
 },
 "body": [
  {
   "h": "Why New Orleans?"
  },
  "The answer is a boat. Andrew Higgins and his workers built landing craft in New Orleans during the war and tried them out on Lake Pontchartrain. The boats carried troops to beaches from North Africa to Okinawa.",
  "Stephen Ambrose liked to tell how he learned of this. In 1964 he was helping to edit the papers of Dwight Eisenhower. The former president asked him whether he had ever met Higgins, and called him \"the man who won the war for us\".",
  {
   "events": [
    "higgins-ramp-test",
    "d-day"
   ]
  },
  {
   "h": "A talk in a backyard"
  },
  "Ambrose taught at the University of New Orleans, where he had founded the Eisenhower Center. For a book on D-Day he and his helpers recorded hundreds of veterans. Many of them also gave him helmets, guns and letters.",
  "In 1990 the university asked Nick Mueller to plan a research park beside the lake, near the place where Higgins had tested his boats. Ambrose proposed a D-Day museum there. \"It's the best idea you've ever had,\" Mueller answered. \"Let's go do it.\" Ambrose thought it would cost $1 million. Mueller said four.",
  {
   "h": "Ten hard years"
  },
  "It took about $30 million and ten years. The opening was planned for 1994, then 1998, then 2000. Some advisers doubted that visitors would go out to the lake, so the project moved downtown, to an old brewery warehouse in the Warehouse District. By Mueller's account it ran out of money twice, and most of the board left. He then took over as chairman.",
  "Help came from several sides. Congress gave money for design and building, and Louisiana added $3.5 million for the entrance hall, the Louisiana Memorial Pavilion. Tom Brokaw, Steven Spielberg and Tom Hanks spoke up for it. Spielberg's Saving Private Ryan, on which Ambrose advised, had come out in 1998.",
  "The National D-Day Museum opened on 6 June 2000, 56 years after the landings. Thousands of veterans came, and there was a parade.",
  {
   "h": "From D-Day to the whole war"
  },
  "Shortly before the opening Senator Ted Stevens of Alaska walked through the galleries. He liked what he saw, but asked where the Pacific was, and where the war in Italy was in which his friend Daniel Inouye had fought. Both men were veterans, and both sat on the Senate committee that paid for defense. They offered support if the museum would tell the whole American story.",
  "A gallery on the D-Day landings of the Pacific opened in December 2001. Ambrose died in October 2002. In 2003 David Vitter, a congressman from Louisiana, put forward a bill to give the museum a national name. Its text went into the defense spending act, Public Law 108-87, which was signed on 30 September 2003. Section 8134 names it \"America's National World War II Museum\".",
  "The title is an honor and not a takeover. The museum is run by a private nonprofit foundation. The research service of Congress says that such titles generally bring no federal money with them, though Congress did pay for some of this museum's growth in separate grants.",
  {
   "h": "Katrina and the new campus"
  },
  "In August 2005 Hurricane Katrina flooded most of New Orleans. The museum's building escaped the flood, but it stayed shut for about three months and laid off half its staff or more. In the following year only 67,603 people came. It took the name The National WWII Museum officially in 2006.",
  "The board kept its plan for a much larger campus, with fewer buildings and a later finish. The pavilions then opened one after another.",
  {
   "table": [
    [
     "Opened",
     "Building or exhibit",
     "What it shows"
    ],
    [
     "June 2000",
     "Louisiana Memorial Pavilion and the Normandy galleries",
     "The original museum. Its hall holds a Higgins boat, tanks and aircraft"
    ],
    [
     "December 2001",
     "D-Day Invasions in the Pacific",
     "The island landings"
    ],
    [
     "2009",
     "Solomon Victory Theater",
     "Beyond All Boundaries, a film with stage effects, narrated by Tom Hanks"
    ],
    [
     "2011, again in August 2024",
     "John E. Kushner Restoration Pavilion",
     "Repair of large objects, and now the torpedo boat PT-305"
    ],
    [
     "January 2013",
     "US Freedom Pavilion: The Boeing Center",
     "Aircraft, vehicles, the Medal of Honor and the submarine Tang"
    ],
    [
     "December 2014",
     "Campaigns of Courage: Road to Berlin",
     "The war against Germany and its allies"
    ],
    [
     "December 2015",
     "Campaigns of Courage: Road to Tokyo",
     "The war in the Pacific, China, Burma and India"
    ],
    [
     "June 2017",
     "The Arsenal of Democracy",
     "The road to war and the home front"
    ],
    [
     "2019",
     "Hall of Democracy",
     "Research, teaching and special exhibits"
    ],
    [
     "November 2023",
     "Liberation Pavilion",
     "The Holocaust, the cost of the war and the world after it"
    ]
   ]
  },
  "The campaign to pay for it raised $400 million. The Liberation Pavilion was the last permanent hall in the plan.",
  {
   "h": "What you can see"
  },
  {
   "list": [
    "The Higgins boat. The LCVP in the first hall is not a wartime boat. Volunteers built it from the original plans, and some of them had worked for Higgins. A newer exhibit near it, Bayou to Battlefield, tells the story of his company.",
    "The Normandy galleries. This was the museum's first exhibit, with the planning, the Atlantic Wall, the beaches and the hedgerows. It is closed now. The new version will have four galleries where there were two, and will go on to the liberation of Paris.",
    "Road to Berlin. Visitors walk through built settings, among them a briefing room, the air war and the hedgerows of Normandy, up to the breaking of the German frontier.",
    "Road to Tokyo. Ten galleries lead from Pearl Harbor by way of Guadalcanal, the islands, Burma and the Philippines to Iwo Jima, Okinawa and the atomic bomb. A restored P-40 fighter with a shark's mouth is on show.",
    "The aircraft. In the Boeing Center they include the B-17E My Gal Sal, which came down on the ice of Greenland in 1942, a B-25, a Dauntless, an Avenger, a Corsair and a Mustang. In the first hall is a C-47 that dropped pathfinders over Normandy.",
    "The Tang. Visitors take the places of her crew for the last patrol, in October 1944. Her own torpedo sank her. Nine men survived and 78 died.",
    "PT-305. Higgins built this torpedo boat in New Orleans in 1943, and she fought off Italy and southern France. She was sold for $10 in 1948 and became an oyster boat. Volunteers spent more than 120,000 hours on her. She carried visitors on Lake Pontchartrain from 2017 and came back to the museum in 2022.",
    "The Liberation Pavilion. Its first floor deals with the Holocaust, Anne Frank, faith in wartime and the men and women who saved stolen art. The second covers the war crimes trials, civil rights and the world since 1945.",
    "The Merchant Marine Gallery, for the civilian sailors who carried the supplies."
   ]
  },
  {
   "gallery": [
    {
     "src": "ww2-museum-higgins-boat.jpg",
     "alt": "Seen from above, a gray landing craft marked PIO-21 stands on a trailer at the back of a hall full of people at tables",
     "caption": "The museum's Higgins boat in the Louisiana Memorial Pavilion during an event, 23 August 2008. Shown here in black and white.",
     "credit": "TineyHo",
     "license": "CC BY-SA 2.0",
     "url": "https://commons.wikimedia.org/wiki/File:New_Orleans_8-23-08_-_D-Day_Museum.jpg"
    },
    {
     "src": "ww2-museum-aircraft.jpg",
     "alt": "A torpedo bomber with a white star hangs in a tall hall, with a four-engined bomber above it",
     "caption": "An Avenger, in front, and the B-17E My Gal Sal, above, in the US Freedom Pavilion, January 2013. Shown here in black and white.",
     "credit": "Nolabob",
     "license": "CC BY-SA 3.0",
     "url": "https://commons.wikimedia.org/wiki/File:Aircraft_in_the_Freedom_Pavilion_at_the_National_World_War_II_Museum.jpg"
    },
    {
     "src": "ww2-museum-pacific-2012.jpg",
     "alt": "An old man in a light shirt stands with young Marines in uniform in a dark gallery, under a heading about the atomic bomb",
     "caption": "Bert Stolier, a Marine Raider of the war and a museum volunteer, with Marines in the Pacific galleries, 21 April 2012. Shown here in black and white.",
     "credit": "US Marine Corps",
     "url": "https://commons.wikimedia.org/wiki/File:USMC-120421-M-AF823-004.jpg"
    }
   ]
  },
  {
   "events": [
    "guadalcanal",
    "iwo-jima",
    "okinawa",
    "operation-dragoon"
   ]
  },
  {
   "h": "How real are the objects?"
  },
  "Many are originals, and some are partly or wholly new. The museum has described how it found its aircraft. The Spitfire crashed in an English river in 1944 and was dug out in the 1980s. The Dauntless was raised from Lake Michigan. The Messerschmitt was put together from old and new parts, and the Mustang is largely new. The glider is built around a real frame from a farm in Kansas.",
  {
   "h": "The founder's other story"
  },
  "Ambrose brought veterans' voices to millions of readers, and the museum would not exist without him. His work has also been questioned. In 2002 reporters found that several of his books contained passages copied from other authors.",
  "In 2010 Tim Rives of the Eisenhower Library compared Ambrose's claims with the library's records. Ambrose had spoken of hundreds of hours of interviews. The records show three meetings, less than five hours in all, and never the two of them alone. The first was on 14 December 1964 and lasted 35 minutes.",
  "That matters here, because the famous words about Higgins are known only through Ambrose. Eisenhower may well have said them. No other record of them was found for this page.",
  {
   "h": "The museum today"
  },
  "Mueller stepped down in 2017, and Stephen Watson has led the museum since. The campus now covers more than 400,000 square feet, with a research library and its own hotel, the Higgins, opened in 2019. Visits came close to 800,000 in 2019.",
  "Its collection of veterans' recorded memories has grown to thousands. That was the first purpose, and time is short: in 2020 the museum put the number of living American veterans of the war at under 300,000."
 ],
 "uncertain": "The museum's own pages do not always agree. The national title is dated 2003 in the law and in the museum's history, but 2004 on several of its pages. The reopening after Katrina is given as late October or December 2005, and as after 93 days. Veterans at the opening are put at about 10,000, and the crowds at more than 200,000. The bill of 2003 dates Ambrose's talk with Eisenhower to 1963, but Ambrose first wrote to him in September 1964. The text of Section 8134 was read in a congressional summary and in the bill it came from, not in the printed act. Opening dates for the Normandy galleries after the renovation are the museum's plans. Most facts about the exhibits come from the museum itself.",
 "faces": {
  "Ambrose": "stephen-ambrose",
  "Mueller": "nick-mueller",
  "Higgins": "andrew-higgins",
  "Higgins boat": "",
  "Stevens": "ted-stevens",
  "Inouye": "daniel-inouye"
 },
 "sources": [
  "nwm-history",
  "nwm-ambrose",
  "nwm-mueller",
  "nwm-aha",
  "nwm-unc",
  "nwm-historynet",
  "nwm-usni",
  "nwm-crs",
  "nwm-bill",
  "nwm-15",
  "nwm-20",
  "nwm-guide",
  "nwm-louisiana",
  "nwm-dday",
  "nwm-dday-news",
  "nwm-freedom",
  "nwm-campaigns",
  "nwm-tokyo",
  "nwm-aircraft",
  "nwm-liberation",
  "nwm-liberation-fact",
  "nwm-pt305",
  "nwm-kushner",
  "nwm-succession",
  "nwm-tang",
   "nwm-rives",
  "nwm-nation",
  "nwm-wiki"
 ]
}
]);
