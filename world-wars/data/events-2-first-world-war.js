/* FIRST WORLD WAR, June 1914 to November 1918. How to add an event: see README.md. */
WWH.events([
{
  id: "russian-mobilization", date: "1914-07-30", end: "1914-08-01",
  title: "Russia mobilizes its army",
  era: "ww1", place: "St. Petersburg", topics: ["Flashpoint", "Diplomacy", "Turning point"],
  summary: "On 30 July the Tsar approved the call-up of the whole Russian army, after days of hesitation. Germany demanded that Russia stop. When it did not, Germany declared war on 1 August.",
  why: "Foreign minister Sergei Sazonov argued that Austria-Hungary's attack on Serbia threatened Russia's place in the Balkans. The generals said that calling up only part of the army would leave Russia unready against Germany.",
  result: "Germany's war plan depended on beating France before Russia was ready. Once Russia mobilized, the German generals would not wait. A Balkan war became a European one in two days.",
  sources: ["ou-july", "nz-origins", "wiki-russian-entry"], check: "checked",
  uncertain: "Historians disagree over how much blame to put on this step. Mobilizing did not have to mean war for Russia, but for Germany it did.",
  related: ["war-on-serbia", "declarations-of-war", "liman-crisis"]
},
{
  id: "invasion-of-belgium", date: "1914-08-04",
  title: "Germany invades Belgium",
  era: "ww1", place: "Belgium", topics: ["Flashpoint", "Battle", "Genocide and war crimes"],
  summary: "German armies crossed into neutral Belgium on their way to France. As they advanced they shot thousands of civilians. At Dinant 674 people were killed on 23 August. Two days later soldiers burned the university library at Louvain, with about 230,000 books.",
  why: "Germany's plan was to go round the French border forts and win in the west within weeks. German troops, many of them nervous and untrained for this, believed that civilians were shooting at them and took revenge.",
  result: "Britain had promised to protect Belgium's neutrality and declared war the same day. The killings turned opinion in neutral countries against Germany. Allied propaganda also added invented stories, which made some people doubt the true ones later.",
  sources: ["wiki-rape-of-belgium", "iwm-outbreak"], check: "partly",
  uncertain: "About 6,000 Belgian civilians were killed by German troops. Totals of 23,700 also count people who died during deportation or in prison.",
  related: ["declarations-of-war", "marne", "propaganda-ww2"]
},
{
  id: "tsingtao", date: "1914-08-27", end: "1914-11-07",
  title: "Japan takes Germany's port at Tsingtao",
  era: "ww1", place: "Tsingtao, now Qingdao, China", topics: ["Battle", "Naval", "Empire"],
  summary: "Japan joined the war on Britain's side and besieged Germany's naval base in China. About 24,500 Japanese and 1,500 British Empire soldiers faced a garrison of fewer than 4,000. It surrendered on 7 November.",
  why: "Japan was Britain's ally and saw a chance to replace Germany in China and the Pacific.",
  result: "Japan kept Tsingtao and the railway behind it. At Paris in 1919 the powers let it stay, and Chinese students answered with mass protests. Japan returned the province in 1922, as part of the settlement in Washington.",
  sources: ["wiki-tsingtao"], check: "partly", related: ["anglo-japanese-alliance", "twenty-one-demands", "washington-conference"]
},
{
  id: "first-ypres", date: "1914-10-19", end: "1914-11-22",
  title: "First Battle of Ypres",
  era: "ww1", place: "Western Front", topics: ["Battle"],
  summary: "After the Marne each side tried to get round the other's flank, until they reached the sea. The last gap was at Ypres in Belgium. The Germans tried for a month to break through there and failed.",
  why: "Germany wanted the Channel ports, through which Britain supplied its army.",
  result: "Both sides dug in, and the trench line ran from the North Sea to Switzerland. Britain's small professional army had lost more than 50,000 men in the battle and was never the same again.",
  sources: ["wiki-first-ypres"], check: "partly", uncertain: "Estimates of German losses run from about 80,000 to more than 130,000.",
  related: ["marne", "second-ypres", "christmas-truce"]
},
{
  id: "room-40", date: "1914-10",
  title: "Britain's codebreakers set up Room 40",
  era: "ww1", place: "London", topics: ["Intelligence", "Naval"],
  summary: "The Admiralty gathered a small group of teachers, linguists and naval officers to read German radio messages. Russia helped by handing over a codebook taken from the wrecked German cruiser Magdeburg. Under Captain Reginald Hall the group became known by its office, Room 40.",
  why: "Britain had cut Germany's undersea cables, so more German messages had to go by radio, where anyone could listen.",
  result: "Room 40 warned the fleet when German ships put to sea. In January 1917 it read the Zimmermann Telegram, which helped bring the United States into the war. In 1919 it was merged into the Government Code and Cypher School, the service that later worked at Bletchley Park.",
  sources: ["wiki-room-40", "na-zimmermann"], check: "checked", related: ["zimmermann", "jutland", "ultra"]
},
{
  id: "coronel-falklands", date: "1914-11-01", end: "1914-12-08",
  title: "The battles of Coronel and the Falkland Islands",
  era: "ww1", place: "South Pacific and South Atlantic", topics: ["Battle", "Naval"],
  summary: "Admiral Maximilian von Spee's squadron sank two British cruisers off Chile on 1 November, with everyone on board. Five weeks later he ran into two much faster British battlecruisers at the Falkland Islands. Four of his five cruisers were sunk.",
  why: "Spee was trying to get home from Asia and hoped to raid the British base on the way. Britain had sent the battlecruisers to hunt him down after Coronel.",
  result: "Germany's surface fleet lost its power outside home waters. From then on its main weapon against British trade was the submarine.",
  sources: ["wiki-falklands-1914"], check: "partly", uncertain: "The number of German dead at the Falklands is given as about 1,870 by one count and more than 2,000 by others. Spee and two of his sons were among them.",
  related: ["naval-race", "tsingtao", "jutland"]
},
{
  id: "blockade", date: "1914-11", end: "1919-07-12",
  title: "The blockade of Germany",
  era: "ww1", place: "North Sea", topics: ["Naval", "Economy", "Home front and society"],
  summary: "The British navy closed the North Sea to ships bound for Germany, and food was stopped along with weapons. In the winter of 1916 to 1917 the potato harvest failed and many Germans in the cities lived on turnips.",
  why: "Britain could not easily beat Germany on land, but it controlled the way in from the oceans. Germany imported much of its food and fertilizer.",
  result: "Hunger and illness wore down support for the war. Germany answered with submarine warfare, which in the end brought in the United States. The blockade stayed in force after the Armistice until Germany had accepted the peace treaty.",
  sources: ["wiki-blockade", "iwm-naval"], check: "partly", uncertain: "A German count of December 1918 blamed the blockade for 763,000 civilian deaths. Later studies give between 300,000 and 424,000.",
  related: ["lusitania", "zimmermann", "kiel-mutiny", "versailles"]
},
{
  id: "east-africa", date: "1914-08-03", end: "1918-11-25",
  title: "The war in East Africa",
  era: "ww1", place: "Now Tanzania, Kenya, Mozambique and Zambia", topics: ["Battle", "Empire"],
  summary: "Paul von Lettow-Vorbeck, with a small force made up mostly of African soldiers, led much larger Allied armies on a chase of four years. He beat a British landing at Tanga in November 1914 and surrendered only on 25 November 1918, two weeks after the Armistice in Europe.",
  why: "He could not win in Africa. He wanted to tie down Allied troops who would otherwise fight in France.",
  result: "Africans paid for it. The armies had few roads and depended on hundreds of thousands of porters. About 95,000 of those working for Britain had died by 1917. Armies took food from the villages, and famine and disease followed.",
  sources: ["wiki-east-africa"], check: "partly", uncertain: "Estimates of civilian deaths run to 350,000 and more. No one kept a full count.",
  related: ["declarations-of-war", "armistice"]
},
{
  id: "twenty-one-demands", date: "1915-01-18", end: "1915-05-25",
  title: "Japan's Twenty-One Demands on China",
  era: "ww1", place: "Beijing", topics: ["Flashpoint", "Diplomacy", "Empire"],
  summary: "While Europe was at war, Japan gave China a list of demands. They covered Shandong, Manchuria, mines and ports. The last group would have put Japanese advisers over China's police and finances.",
  why: "The European powers could not protect their interests in China, and Japan wanted to fix its own position there before the war ended.",
  result: "Britain and the United States objected, and Japan dropped the last group. China signed the rest in May after an ultimatum. The Chinese boycotted Japanese goods, and the distrust between Japan and the United States grew.",
  sources: ["wiki-21-demands"], check: "partly", related: ["tsingtao", "washington-conference", "mukden"]
},
{
  id: "air-raids-ww1", date: "1915-01-19", end: "1918-08-05",
  title: "Zeppelins and bombers over Britain",
  era: "ww1", place: "Britain", topics: ["Air war", "Civilian bombing", "Home front and society"],
  summary: "On the night of 19 January 1915 German airships bombed Great Yarmouth, King's Lynn and other towns. Big aeroplanes, the Gothas, took over in 1917. Their daylight raid on London on 13 June 1917 killed 162 people, 18 of them children at a school in Poplar.",
  why: "Germany hoped to frighten civilians into calling for peace and to force Britain to keep guns and fighters at home.",
  result: "About 1,400 people were killed. Britain merged its two air services into the Royal Air Force on 1 April 1918. Many people drew the wrong lesson, that bombing alone could break a country's will.",
  sources: ["he-first-blitz", "wiki-air-raids-ww1"], check: "checked", related: ["blitz", "bombing-of-germany", "guernica"]
},
{
  id: "gorlice-tarnow", date: "1915-05-02", end: "1915-07-13",
  title: "The Gorlice-Tarnów Offensive",
  era: "ww1", place: "Eastern Front, now southern Poland", topics: ["Battle", "Turning point"],
  summary: "German and Austro-Hungarian troops under August von Mackensen broke through the Russian line in Galicia after a short, very heavy bombardment. The whole Russian front began to give way. Warsaw fell in early August.",
  why: "Austria-Hungary was close to collapse after a winter of defeats in the Carpathians, and Germany had to save its ally. Russia was desperately short of shells and rifles.",
  result: "Russia lost Poland and hundreds of thousands of prisoners in what is called the Great Retreat. That autumn the Tsar took command of the army himself, and so tied his own name to every later defeat.",
  sources: ["wiki-gorlice"], check: "partly", uncertain: "The Germans and Austrians claimed about 445,000 prisoners by early July. Such wartime claims are hard to test.",
  related: ["tannenberg", "brusilov", "february-revolution"]
},
{
  id: "women-ww1", date: "1915-05-25", end: "1918-11-11",
  title: "Women take over war work in Britain",
  era: "ww1", place: "Britain", topics: ["Home front and society", "Economy"],
  summary: "A shortage of shells brought down the government in May 1915. David Lloyd George became minister of munitions, and women were hired in large numbers to fill the factories. By 1918 close to a million worked in munitions. Others ran trams, drove ambulances and worked the land.",
  why: "Millions of men had joined the army while the guns needed more shells than industry had ever made.",
  result: "The work was well paid by the standards of the day, but women often earned half of what men did. It was also dangerous. TNT turned workers' skin yellow and poisoned some of them, and an explosion at Chilwell on 1 July 1918 killed 134 people. Most lost these jobs when the men came home. In 1918 women over 30 who met a property rule gained the vote.",
  gallery: [{ src: "chilwell-shells-1917.jpg", alt: "Two women stand among hundreds of tall artillery shells in a long factory hall", caption: "Women among 12-inch shells at the National Filling Factory, Chilwell, in July 1917.", credit: "Horace Nicholls, Imperial War Museums Q 30041", url: "https://commons.wikimedia.org/wiki/File:12_inch_shells_at_Chilwell_1917_IWM_Q_30041.jpg" }],
  sources: ["iwm-women-ww1", "na-women-ww1", "wiki-shell-crisis"], check: "checked", related: ["somme", "women-ww2", "hello-girls"]
},
{
  id: "serbia-1915", date: "1915-10-06", end: "1915-11-24",
  title: "Serbia is overrun",
  era: "ww1", place: "Balkans", topics: ["Battle"],
  summary: "Serbia had driven out the Austro-Hungarian army in 1914. In October 1915 it was attacked from three sides by Germany, Austria-Hungary and Bulgaria, under August von Mackensen. What was left of the army, with many civilians, escaped over the mountains of Albania in winter.",
  why: "Germany needed a railway link to its Ottoman ally, and Bulgaria wanted the land it had lost to Serbia in 1913.",
  result: "Allied ships carried the survivors to Corfu. They later fought again from Greece and returned home in 1918. In proportion to its people, Serbia lost more than almost any other country in the war.",
  sources: ["wiki-serbian-campaign"], check: "partly", uncertain: "Estimates of Serbian military deaths run from about 177,000 to 265,000. Civilian deaths, many from typhus and hunger, were higher still.",
  related: ["balkan-wars", "war-on-serbia", "gallipoli"]
},
{
  id: "kut", date: "1915-12-07", end: "1916-04-29",
  title: "The siege of Kut",
  era: "ww1", place: "Mesopotamia, now Iraq", topics: ["Battle", "Empire"],
  summary: "A British Indian force under Charles Townshend pushed up the Tigris towards Baghdad, was beaten and fell back to Kut. The Ottomans surrounded it. After 147 days about 13,000 soldiers and followers surrendered.",
  why: "Britain first landed to protect its oil in the Persian Gulf. Easy early wins tempted its commanders to go too far with too few boats and supplies.",
  result: "Attempts to break the siege cost about 30,000 killed and wounded. Many of the prisoners died on forced marches. Britain rebuilt its army there and took Baghdad on 11 March 1917.",
  sources: ["wiki-kut"], check: "partly", related: ["ottoman-entry", "sykes-picot", "arab-revolt"]
},
{
  id: "easter-rising", date: "1916-04-24", end: "1916-04-29",
  title: "The Easter Rising in Dublin",
  era: "ww1", place: "Dublin, Ireland", topics: ["Revolution and politics", "Empire"],
  summary: "About a thousand or more Irish rebels seized the General Post Office and other buildings, and Patrick Pearse read out a proclamation of an Irish republic. The British army shelled the centre of the city. Pearse surrendered after six days.",
  why: "Self-government for Ireland had been passed into law and then put off until after the war. Republicans thought that Britain's difficulty was their chance, and hoped for German rifles.",
  result: "About 485 people died, more than half of them civilians. The British shot fifteen of the leaders in May, and the anger over this did more for independence than the rising itself. Sinn Féin won 73 of Ireland's 105 seats in 1918.",
  sources: ["rte-rising", "it-rising", "wiki-easter-rising"], check: "checked", uncertain: "Sixteen men were executed in all, if Roger Casement, hanged in London that August, is counted.",
  related: ["somme", "versailles"]
},
{
  id: "sykes-picot", date: "1916-05-16",
  title: "The Sykes-Picot Agreement",
  era: "ww1", place: "London and Paris", topics: ["Diplomacy", "Treaty", "Empire"],
  summary: "Mark Sykes for Britain and François Georges-Picot for France drew up a secret plan to divide the Arab lands of the Ottoman Empire into zones. Russia agreed to it.",
  why: "Each ally wanted its share settled before the empire fell. Britain cared most about the route to India and the oil of the Gulf, and France about Syria and Lebanon.",
  result: "Britain had also encouraged Hussein, Sharif of Mecca, to expect a large Arab state, and in 1917 it promised support for a Jewish national home in Palestine. The three promises did not fit together. The Bolsheviks published the secret text in November 1917.",
  sources: ["avalon-sykes", "wiki-sykes-picot"], check: "checked", uncertain: "The borders of today are not the lines that Sykes and Picot drew. Most were settled at later conferences.",
  related: ["arab-revolt", "balfour-declaration", "lausanne"]
},
{
  id: "arab-revolt", date: "1916-06-05", end: "1918-10-01",
  title: "The Arab Revolt",
  era: "ww1", place: "Arabia, Palestine and Syria", topics: ["Battle", "Revolution and politics", "Empire"],
  summary: "Hussein, Sharif of Mecca, rose against Ottoman rule. His son Faisal led an army north, with T. E. Lawrence among its British advisers. They raided the railway, took the port of Aqaba in July 1917 and reached Damascus on 1 October 1918.",
  why: "Hussein feared that the Ottoman government would remove him. The British promised arms, gold and support for Arab independence.",
  result: "The revolt tied down Ottoman troops and helped Allenby's advance. After the war Britain and France divided the region between them. Faisal was driven out of Damascus by the French in 1920, and Britain made him king of Iraq a year later.",
  sources: ["nz-arab-revolt", "wiki-arab-revolt"], check: "checked", uncertain: "Who entered Damascus first, Arab or Australian horsemen, has been argued over ever since.",
  related: ["sykes-picot", "jerusalem-1917", "megiddo"]
},
{
  id: "romania-ww1", date: "1916-08-27", end: "1916-12-06",
  title: "Romania joins the war and is overrun",
  era: "ww1", place: "Romania", topics: ["Battle", "Diplomacy"],
  summary: "Encouraged by Russia's success that summer, Romania declared war on Austria-Hungary and marched into Transylvania. Germany struck back at once. Bucharest fell on 6 December.",
  why: "Romania wanted Transylvania, where many Romanians lived under Hungarian rule, and the Allies promised it.",
  result: "Germany gained Romanian grain and oil. Romania signed a harsh peace in 1918, joined in again on 10 November, one day before the Armistice, and came out of the war with Transylvania after all.",
  sources: ["wiki-romania-ww1"], check: "partly", related: ["brusilov", "blockade"]
},
{
  id: "vimy-ridge", date: "1917-04-09", end: "1917-04-12",
  title: "Battle of Vimy Ridge",
  era: "ww1", place: "Western Front", topics: ["Battle"],
  summary: "All four Canadian divisions attacked together for the first time. They took a ridge that earlier French and British attacks had failed to hold. The infantry had practised on a full-size copy of the ground and moved close behind a wall of shellfire.",
  why: "The ridge overlooked the plain around Arras, where the British were attacking to help a French offensive further south.",
  result: "The ridge was taken in four days, at a cost of 10,602 Canadian casualties, 3,598 of them dead. The larger battle bogged down. In Canada, Vimy became a symbol of the nation.",
  sources: ["tce-vimy", "wiki-vimy"], check: "checked", related: ["nivelle-mutinies", "somme", "passchendaele"]
},
{
  id: "nivelle-mutinies", date: "1917-04-16", end: "1917-06",
  title: "The Nivelle Offensive and the French mutinies",
  era: "ww1", place: "Western Front, the Chemin des Dames", topics: ["Battle", "Home front and society"],
  summary: "General Robert Nivelle promised a breakthrough within two days. It failed with very heavy losses. In the weeks that followed, soldiers in about half the French divisions refused to go back to the attack, though most still held their trenches.",
  why: "The Germans knew the plan and had pulled back to stronger lines. After three years, the men had stopped believing in such promises.",
  result: "Philippe Pétain replaced Nivelle. He gave the men more leave, better food and an end to hopeless attacks. Courts passed several hundred death sentences, of which about 26 were carried out. Britain had to carry more of the fighting for the rest of the year.",
  sources: ["wiki-mutinies"], check: "partly", uncertain: "Counts of the death sentences differ, from 554 to 629.",
  related: ["verdun", "vimy-ridge", "passchendaele"]
},
{
  id: "liberty-bonds", date: "1917-04-24", end: "1919-05-10",
  title: "Liberty Bonds: Americans lend money for the war",
  era: "ww1", place: "United States", topics: ["Economy", "Home front and society"],
  summary: "The US Treasury under William Gibbs McAdoo borrowed directly from the public. Four Liberty Loans and a Victory Loan raised about $21 billion. Film stars, Boy Scouts and volunteer speakers sold them everywhere.",
  why: "The United States had to pay for its own army and lend to its allies as well. McAdoo wanted ordinary people to feel they had a share in the war.",
  result: "Millions of people bought a bond for the first time. There was an ugly side, since neighbours who did not buy could be publicly shamed or threatened, German Americans above all. The campaign was the model for the war bonds of 1941.",
  sources: ["wiki-liberty-bond"], check: "partly", related: ["us-enters-ww1", "selective-service", "war-bonds"]
},
{
  id: "convoys-1917", date: "1917-04-27",
  title: "The convoy system beats the submarines",
  era: "ww1", place: "Atlantic", topics: ["Naval", "Turning point"],
  summary: "In April 1917 submarines sank about 860,000 tons of shipping, the worst month of the war. Britain had grain for about six weeks. On 27 April the Admiralty agreed to send merchant ships across the ocean in groups with an escort. Regular convoys began that summer.",
  why: "Naval leaders had long thought convoys too slow and too tempting a target. The losses, and the arrival of American destroyers, changed their minds.",
  result: "Only 154 of 16,539 ships that crossed the Atlantic in convoy were sunk. Germany's gamble on unlimited submarine war had failed, and American troops could cross safely. The lesson was used again in 1939.",
  sources: ["wiki-convoys-ww1", "iwm-naval"], check: "partly", related: ["zimmermann", "aef-arrives", "battle-of-the-atlantic"]
},
{
  id: "cambrai", date: "1917-11-20", end: "1917-12-07",
  title: "Battle of Cambrai: tanks in mass",
  era: "ww1", place: "Western Front", topics: ["Battle", "Technology"],
  summary: "The British attacked with 476 tanks and no long bombardment to warn the enemy. They advanced up to five miles on the first day, and church bells rang in England. Over half the tanks were out of action by the evening.",
  why: "Tank officers wanted dry, firm ground to show what their machines could do, after the mud of Passchendaele.",
  result: "On 30 November the Germans struck back and retook most of the ground. Each side lost more than 40,000 men. The battle settled little, but surprise, tanks, aircraft and guns working together would win the war in 1918.",
  gallery: [{ src: "cambrai-tank-1917.jpg", alt: "A tank tilts nose up out of a wide trench while soldiers stand and sit around it", caption: "The British tank Hyacinth, stuck in a German trench near Ribécourt on the first day at Cambrai, 20 November 1917.", credit: "John Warwick Brooke, Imperial War Museums Q 6432", url: "https://commons.wikimedia.org/wiki/File:A_Mark_IV_(Male)_tank_of_%27H%27_Battalion,_%27Hyacinth%27,_ditched_in_a_German_trench_while_supporting_1st_Battalion,_Leicestershire_Regiment_near_Ribecourt_during_the_Battle_of_Cambrai,_20_November_1917._Q6432.jpg" }],
  sources: ["iwm-cambrai", "wiki-cambrai"], check: "checked", related: ["passchendaele", "hundred-days"]
},
{
  id: "jerusalem-1917", date: "1917-11-17", end: "1917-12-30",
  title: "The capture of Jerusalem",
  era: "ww1", place: "Palestine", topics: ["Battle", "Empire"],
  summary: "British Empire troops under Edmund Allenby drove the Ottoman army out of southern Palestine. Jerusalem surrendered on 9 December. Two days later Allenby walked in through the Jaffa Gate on foot, as a mark of respect.",
  why: "Prime minister David Lloyd George wanted a victory that people at home could celebrate after a terrible year in Flanders.",
  result: "Four centuries of Ottoman rule in the city ended. Britain governed Palestine until 1948, with the conflicting promises it had made during the war.",
  sources: ["wiki-jerusalem-1917"], check: "partly", related: ["balfour-declaration", "arab-revolt", "megiddo"]
},
{
  id: "second-marne", date: "1918-07-15", end: "1918-08-06",
  title: "Second Battle of the Marne",
  era: "ww1", place: "Western Front", topics: ["Battle", "Turning point"],
  summary: "Germany's last offensive crossed the Marne and was stopped within three days. On 18 July Ferdinand Foch struck its open flank with French and American divisions and hundreds of tanks. British and Italian troops fought there as well.",
  why: "Ludendorff wanted to draw Allied reserves away from Flanders, where he planned a final blow. Prisoners had given the plan away.",
  result: "The Germans gave up the ground they had won since May and never attacked on that scale again. Three weeks later the Allies began the advance that ended the war.",
  sources: ["wiki-second-marne"], check: "partly", uncertain: "Some accounts end the battle on 18 July, when the counter-attack began. Others include the German retreat, up to 6 August.",
  related: ["spring-offensive", "belleau-wood", "hundred-days"]
},
{
  id: "vittorio-veneto", date: "1918-10-24", end: "1918-11-04",
  title: "Vittorio Veneto and the end of Austria-Hungary",
  era: "ww1", place: "Italian Front", topics: ["Battle", "Turning point"],
  summary: "A year after Caporetto, Italian troops under Armando Diaz crossed the Piave with British and French help. They reached Vittorio Veneto on 30 October and cut the Austro-Hungarian army in two. The armistice took effect on the afternoon of 4 November.",
  why: "Italy wanted to win back its lost land before the war ended. Austria-Hungary was already coming apart, and many of its regiments no longer wished to fight.",
  result: "Italy took hundreds of thousands of prisoners. The Czechs, South Slavs and Hungarians had declared for themselves by then, and an empire of centuries was gone. Germany now stood alone.",
  sources: ["online-vittorio", "wiki-vittorio"], check: "checked", related: ["caporetto", "armistice", "italy-enters-ww1"]
},
{
  id: "kiel-mutiny", date: "1918-11-03", end: "1918-11-09",
  title: "The Kiel mutiny and the fall of the Kaiser",
  era: "ww1", place: "Kiel and Berlin", topics: ["Revolution and politics", "Naval", "Turning point"],
  summary: "German admirals ordered the fleet out for a last battle, and sailors refused to go. On 3 November a patrol in Kiel shot seven demonstrators. By the next evening the city was in the hands of the rebels, and within days councils of workers and soldiers had taken over across Germany.",
  why: "The crews knew that the war was lost and saw the order as a death sentence. Years of hunger and poor treatment lay behind their anger.",
  result: "On 9 November the Kaiser's abdication was announced in Berlin and a republic was proclaimed. Gustav Noske had calmed Kiel for the Social Democrats. Two days later the new government signed the Armistice, and the far right blamed it for the defeat ever after.",
  sources: ["lemo-kiel", "wiki-kiel"], check: "checked", related: ["blockade", "armistice", "weimar-constitution"]
},
{
  id: "sarajevo", date: "1914-06-28",
  title: "Assassination of Archduke Franz Ferdinand",
  era: "ww1", place: "Balkans", topics: ["Flashpoint", "Turning point", "Diplomacy"],
  summary: "Gavrilo Princip, a Bosnian Serb, shot the heir to the Austro-Hungarian throne and his wife Sophie in Sarajevo. An earlier attempt the same day had failed.",
  why: "Princip and his fellow plotters wanted Bosnia freed from Austro-Hungarian rule. They had been armed with help from Serbian officers.",
  result: "Vienna decided to settle its score with Serbia. Within six weeks most of Europe was at war.",
  sources: ["nz-origins", "ou-july"], check: "checked",
  uncertain: "How much the Serbian government knew is still debated. NZHistory says it learned of a plot in May 1914.",
  related: ["bosnian-crisis", "blank-cheque", "ultimatum"]
},
{
  id: "blank-cheque", date: "1914-07-05", end: "1914-07-06",
  title: "Germany gives Austria-Hungary the \"blank cheque\"",
  era: "ww1", place: "Berlin", topics: ["Diplomacy", "Turning point"],
  summary: "An Austro-Hungarian envoy, Count Hoyos, visited Berlin. The Kaiser and Chancellor Bethmann Hollweg promised unconditional support for action against Serbia.",
  why: "Austria-Hungary was Germany's only dependable great-power ally. Some German leaders also thought war was better now than later, when Russia would be stronger.",
  result: "Two days later ministers in Vienna agreed to send Serbia an ultimatum written to be refused.",
  sources: ["ou-july"], check: "checked", related: ["dual-alliance", "ultimatum"]
},
{
  id: "ultimatum", date: "1914-07-23", end: "1914-07-25",
  title: "Austria-Hungary's ultimatum to Serbia",
  era: "ww1", place: "Balkans", topics: ["Flashpoint", "Diplomacy"],
  summary: "Austria-Hungary gave Serbia 48 hours to accept a list of harsh demands. Serbia accepted almost all of them, but Vienna broke off relations anyway.",
  why: "Vienna wanted a short local war. It timed delivery for after the French president left St. Petersburg, so that France and Russia could not easily coordinate.",
  result: "Britain proposed a mediation conference on 26 July. Berlin and Vienna ignored it.",
  sources: ["ou-july"], check: "checked", related: ["blank-cheque", "war-on-serbia"]
},
{
  id: "war-on-serbia", date: "1914-07-28",
  title: "Austria-Hungary declares war on Serbia",
  era: "ww1", place: "Balkans", topics: ["Turning point"],
  summary: "One month after the Sarajevo murders, Austria-Hungary declared war. It was the first declaration of the First World War.",
  why: "Leaders in Vienna believed that only war would end the Serbian threat to their empire, and that German support would keep Russia out.",
  result: "Russia did not stay out. On 30 July the Tsar approved general mobilization, which set off Germany's own war plan.",
  sources: ["ou-july", "nz-origins"], check: "checked", related: ["ultimatum", "declarations-of-war"]
},
{
  id: "declarations-of-war", date: "1914-08-01", end: "1914-08-04",
  title: "The great powers go to war",
  era: "ww1", place: "Europe", topics: ["Turning point", "Diplomacy"],
  summary: "Germany declared war on Russia on 1 August and on France on 3 August, and invaded Belgium. Britain declared war on Germany on 4 August.",
  why: "German plans required beating France before Russia could mobilize, and the route ran through neutral Belgium. Britain had guaranteed Belgian neutrality since 1839.",
  result: "A Balkan crisis had become a European war in a week, and empires drew in troops and resources from around the world.",
  sources: ["ou-july", "nz-origins"], check: "checked", related: ["franco-russian-alliance", "marne", "tannenberg"]
},
{
  id: "tannenberg", date: "1914-08-26", end: "1914-08-30",
  title: "Battle of Tannenberg",
  era: "ww1", place: "Eastern Front", topics: ["Battle"],
  summary: "The German 8th Army encircled and destroyed Russia's 2nd Army in East Prussia. Russia lost about 120,000 men, some 95,000 of them captured. Its commander, Samsonov, killed himself.",
  why: "Russia attacked early, before it was fully ready, partly to take pressure off France. Its two armies failed to work together.",
  result: "Paul von Hindenburg became a national hero. As president of Germany in 1933 he would appoint Hitler chancellor.",
  sources: ["online-tannenberg"], check: "checked", related: ["hitler-chancellor", "marne"]
},
{
  id: "marne", date: "1914-09-06", end: "1914-09-10",
  title: "First Battle of the Marne",
  era: "ww1", place: "Western Front", topics: ["Battle", "Turning point"],
  summary: "French and British armies counter-attacked near Paris and forced the Germans to retreat.",
  why: "The German advance had outrun its supplies, and a gap had opened between two of its armies.",
  result: "Germany's plan for a quick win in the west had failed. Both sides dug in, and trench warfare began.",
  sources: ["iwm-battles"], check: "checked", related: ["declarations-of-war", "christmas-truce", "second-ypres"]
},
{
  id: "ottoman-entry", date: "1914-10-29",
  title: "The Ottoman Empire enters the war",
  era: "ww1", place: "Middle East", topics: ["Diplomacy", "Naval", "Empire"],
  summary: "Ottoman warships, including two handed over by Germany, attacked Russian ports on the Black Sea. Russia, Britain and France declared war in the days that followed.",
  why: "Ottoman leaders feared Russia most of all, and saw Germany as the partner most likely to protect the empire.",
  result: "The war spread to the Dardanelles, Mesopotamia, the Caucasus and Palestine. Russia's best supply route from its allies was cut.",
  sources: ["nz-ottoman"], check: "open", related: ["gallipoli", "armenian-genocide", "megiddo"]
},
{
  id: "christmas-truce", date: "1914-12-24", end: "1914-12-25",
  title: "The Christmas Truce",
  era: "ww1", place: "Western Front", topics: ["Home front and society"],
  summary: "Along parts of the Western Front, British and German soldiers stopped firing, sang carols, buried their dead and met in no man's land.",
  why: "The trenches were close together, the men were worn out, and Christmas was shared by both sides. No commander ordered it.",
  result: "It was unofficial and patchy, and fighting went on elsewhere. Commanders acted to stop it happening on the same scale again.",
  sources: ["iwm-truce"], check: "open", related: ["marne"]
},
{
  id: "second-ypres", date: "1915-04-22", end: "1915-05-25",
  title: "Poison gas at the Second Battle of Ypres",
  era: "ww1", place: "Western Front", topics: ["Battle", "Technology"],
  summary: "German troops released chlorine along four miles of front held by French and Algerian soldiers. It was the first large-scale use of chlorine gas.",
  why: "Germany was looking for a way to break the trench deadlock.",
  result: "The line was breached but held. British Empire casualties in the battle passed 55,000, and gas became a normal weapon on both sides.",
  sources: ["iwm-ypres"], check: "checked", related: ["marne", "somme"]
},
{
  id: "armenian-genocide", date: "1915-04", end: "1916",
  title: "The Armenian Genocide",
  era: "ww1", place: "Middle East", topics: ["Genocide and war crimes", "Empire"],
  summary: "The Ottoman government deported and killed its Armenian population through massacres, forced marches, starvation and disease. At least 664,000 people died, and possibly as many as 1.2 million.",
  why: "The ruling Committee of Union and Progress wanted Muslim Turkish dominance in Anatolia, and treated Armenians as a wartime enemy within.",
  result: "Armenian life in Anatolia was all but destroyed. The lack of punishment afterwards influenced later thinking on international law and the word genocide.",
  sources: ["ushmm-armenian"], check: "checked",
  uncertain: "Death toll estimates vary widely. The range here is from the U.S. Holocaust Memorial Museum. Turkey disputes the description of these events as genocide.",
  related: ["ottoman-entry", "london-charter"]
},
{
  id: "gallipoli", date: "1915-04-25", end: "1916-01-09",
  title: "The Gallipoli campaign",
  era: "ww1", place: "Middle East", topics: ["Battle", "Naval"],
  summary: "British, French, Australian, New Zealand and Indian troops landed on the Gallipoli peninsula, but Ottoman defenders held the high ground. The Allies withdrew after more than eight months.",
  why: "The Allies hoped to open the Dardanelles, knock the Ottoman Empire out of the war and reach Russia by sea.",
  result: "About 142,000 Allied and an estimated 250,000 Ottoman soldiers were killed or wounded. The campaign shaped national identity in Australia, New Zealand and Turkey.",
  sources: ["iwm-battles", "nz-gallipoli"], check: "checked",
  uncertain: "Casualty figures vary by source.", related: ["ottoman-entry"]
},
{
  id: "lusitania", date: "1915-05-07",
  title: "Sinking of the Lusitania",
  era: "ww1", place: "Atlantic", topics: ["Naval", "Diplomacy"],
  summary: "A German submarine sank the British liner Lusitania off southern Ireland. About 1,200 people died, including 128 Americans.",
  why: "Germany had declared the waters around Britain a war zone, in answer to the British naval blockade.",
  result: "American opinion turned against Germany. After further sinkings Germany limited its submarine attacks, until 1917.",
  sources: ["na-america", "iwm-naval"], check: "checked", related: ["sussex-pledge", "zimmermann", "us-enters-ww1"]
},
{
  id: "italy-enters-ww1", date: "1915-05-23",
  title: "Italy joins the Allies",
  era: "ww1", place: "Italian Front", topics: ["Diplomacy"],
  summary: "Italy, once an ally of Germany and Austria-Hungary, declared war on Austria-Hungary.",
  why: "In the secret Treaty of London, the Allies had promised Italy territory at Austria-Hungary's expense.",
  result: "A costly mountain front opened along the Isonzo. Italy's disappointment with its gains in 1919 helped Mussolini later.",
  sources: ["history-italy"], check: "partly",
  uncertain: "The date matches the linked page. The rest still needs checking against it.",
  related: ["dual-alliance", "caporetto", "march-on-rome"]
},
{
  id: "verdun", date: "1916-02-21", end: "1916-12-18",
  title: "Battle of Verdun",
  era: "ww1", place: "Western Front", topics: ["Battle"],
  summary: "Germany attacked the French fortress town of Verdun in the longest battle of the war. France held on.",
  why: "German commander Erich von Falkenhayn chose a place that France would feel bound to defend.",
  result: "About 550,000 French and more than 430,000 German soldiers were killed or wounded. Britain had to take the lead on the Somme.",
  sources: ["iwm-battles", "iwm-verdun"], check: "checked",
  uncertain: "Falkenhayn later claimed that he meant to \"bleed France white\". Historians dispute whether that was the original plan. Casualty estimates also vary.",
  related: ["somme"]
},
{
  id: "sussex-pledge", date: "1916-05-04",
  title: "Germany's Sussex pledge",
  era: "ww1", place: "Atlantic", topics: ["Diplomacy", "Naval"],
  summary: "Germany promised the United States that its submarines would stop attacking passenger ships.",
  why: "In March 1916 a U-boat had torpedoed the unarmed French ferry Sussex in the English Channel. President Wilson threatened to break off relations unless such attacks ended.",
  result: "The promise kept the peace between the two countries for nine months. When Germany went back on it in January 1917, Wilson had already said what would follow.",
  sources: ["state-us-entry"], check: "checked", related: ["lusitania", "zimmermann", "us-enters-ww1"]
},
{
  id: "jutland", date: "1916-05-31", end: "1916-06-01",
  title: "Battle of Jutland",
  era: "ww1", place: "North Sea", topics: ["Battle", "Naval"],
  summary: "The only full clash between the British and German battle fleets. Britain lost 14 ships and more than 6,000 men. Germany lost 11 ships and more than 2,500.",
  why: "The German fleet hoped to trap and destroy part of the larger British one.",
  result: "Germany sank more, but Britain kept control of the North Sea and its blockade. Germany turned back to submarines.",
  sources: ["iwm-battles"], check: "checked", related: ["naval-race", "zimmermann"]
},
{
  id: "brusilov", date: "1916-06-04", end: "1916-09-20",
  title: "The Brusilov Offensive",
  era: "ww1", place: "Eastern Front", topics: ["Battle"],
  summary: "Russian general Aleksei Brusilov broke through the Austro-Hungarian lines in Russia's most successful offensive of the war.",
  why: "Russia attacked to help its allies, who were under pressure at Verdun and in Italy.",
  result: "Austria-Hungary was badly weakened, but Russia could not repeat the effort. The strain fed the unrest that led to revolution.",
  sources: ["iwm-battles"], check: "checked", related: ["verdun", "february-revolution"]
},
{
  id: "somme", date: "1916-07-01", end: "1916-11-18",
  title: "Battle of the Somme",
  era: "ww1", place: "Western Front", topics: ["Battle", "Technology"],
  summary: "On the first day the British Army lost more than 57,000 men, 19,240 of them killed. The battle went on for four and a half months, and tanks were used for the first time in September.",
  why: "It was planned as a joint attack, then became urgent as a way to relieve the French at Verdun.",
  result: "More than a million men on all sides were killed, wounded or captured for an advance of a few miles.",
  sources: ["iwm-battles", "iwm-somme"], check: "checked", related: ["verdun", "passchendaele"]
},
{
  id: "rasputin-murder", date: "1916-12-30",
  title: "Murder of Rasputin",
  era: "ww1", place: "Russia", topics: ["Revolution and politics"],
  summary: "Prince Felix Yusupov, the politician Vladimir Purishkevich and a cousin of the tsar killed Grigori Rasputin at the Yusupov palace in Petrograd. They pushed his body through the ice of a river.",
  why: "Rasputin had won the trust of Empress Alexandra because he seemed able to help her sick son. His influence over the government had become a scandal, and the plotters hoped to save the monarchy.",
  result: "It changed nothing. The tsar lost his throne less than three months later.",
  sources: ["wiki-rasputin", "wiki-yusupov"], check: "partly",
  uncertain: "Yusupov told of poison that did not work and a victim who would not die. The autopsy found no poison and no water in the lungs. Rasputin died of gunshot wounds. The facts here were compared with Wikipedia only.",
  related: ["february-revolution"]
},
{
  id: "zimmermann", date: "1917-01", end: "1917-03",
  title: "Unlimited submarine war and the Zimmermann Telegram",
  era: "ww1", place: "Atlantic", topics: ["Diplomacy", "Naval", "Intelligence"],
  summary: "On 31 January Germany told the United States that unrestricted U-boat attacks would resume. Britain had also intercepted a German offer to help Mexico regain Texas, New Mexico and Arizona if it joined a war against the United States.",
  why: "Germany gambled that it could starve Britain out before American troops could make a difference.",
  result: "The telegram caused outrage when the American press published it, and President Wilson moved toward war.",
  sources: ["na-america", "na-zimmermann"], check: "checked",
  uncertain: "The National Archives article gives 24 February as the date the telegram became public. Many histories give 1 March, when newspapers printed it.",
  related: ["lusitania", "sussex-pledge", "us-enters-ww1"]
},
{
  id: "february-revolution", date: "1917-03-08", end: "1917-03-16",
  title: "Russia's February Revolution",
  era: "ww1", place: "Russia", topics: ["Revolution and politics", "Turning point"],
  summary: "Strikes and bread protests in Petrograd grew until about 200,000 people filled the streets. Tsar Nicholas II abdicated, ending three centuries of Romanov rule.",
  why: "Food shortages, terrible losses and distrust of the Tsar, who had taken personal command of the army in 1915, had drained support for the regime.",
  result: "A Provisional Government shared power uneasily with the Petrograd Soviet, and chose to stay in the war.",
  sources: ["iwm-february"], check: "checked",
  uncertain: "Russia still used the Julian calendar, 13 days behind the rest of Europe. That is why a revolution in March is called the February Revolution.",
  related: ["october-revolution", "brusilov", "bloody-sunday", "rasputin-murder", "romanovs-to-siberia"]
},
{
  id: "us-enters-ww1", date: "1917-04-06",
  title: "The United States enters the war",
  era: "ww1", place: "United States", topics: ["Turning point", "Diplomacy"],
  summary: "President Wilson asked Congress for war on the evening of 2 April 1917. The Senate agreed on 4 April by 82 votes to 6, and the House of Representatives in the early hours of 6 April by 373 to 50. Jeannette Rankin, the first woman in Congress, voted no.",
  why: "Germany had resumed submarine attacks without warning on 1 February, and American ships and sailors were being lost. The Zimmermann Telegram showed that Germany was also seeking an alliance with Mexico.",
  result: "American money, supplies and ships helped the Allies at once. The army took a year to arrive in strength. About two million Americans reached France, and they tipped the balance in 1918. War on Austria-Hungary followed on 7 December 1917.",
  sources: ["na-america", "state-us-entry", "na-war-message", "wiki-us-declaration", "iwm-hundred"], check: "checked",
  uncertain: "The National Archives article prints the House vote as 373 to 6. The usual figure, and the one other accounts give, is 50 votes against. Accounts put the House vote at 3 or 4 in the morning.",
  related: ["lusitania", "sussex-pledge", "zimmermann", "selective-service", "aef-arrives", "fourteen-points", "hundred-days"]
},
{
  id: "selective-service", date: "1917-05-18",
  title: "The United States brings in the draft",
  era: "ww1", place: "United States", topics: ["Home front and society"],
  summary: "The Selective Service Act made men aged 21 to 30 register for military service. In 1918 the ages were widened to 18 to 45.",
  why: "The regular army had only about 127,000 men when war was declared. Volunteers alone could not build an army for the Western Front.",
  result: "About 2.7 million men were drafted, more than half of all the Americans who served.",
  sources: ["na-america", "wiki-selective-service", "crs-casualties"], check: "checked",
  uncertain: "Sources give slightly different totals for the men drafted, from 2.7 to 2.8 million.",
  related: ["us-enters-ww1", "aef-arrives"]
},
{
  id: "aef-arrives", date: "1917-06-26", end: "1917-06-30",
  title: "The first American troops land in France",
  era: "ww1", place: "Western Front", topics: ["Naval", "Turning point"],
  summary: "A convoy brought the first soldiers of the American Expeditionary Forces to Saint-Nazaire. On 4 July one battalion marched through Paris to cheering crowds.",
  why: "The French were worn out and wanted to see Americans at once. John J. Pershing, their commander, had reached France earlier that month to prepare the way.",
  result: "It was a promise more than an army. Less than one division had arrived, and it needed months of training. By the summer of 1918, 10,000 men were landing each day.",
  sources: ["abmc-first-ships", "wiki-us-ww1"], check: "checked",
  related: ["us-enters-ww1", "selective-service", "cantigny"]
},
{
  id: "passchendaele", date: "1917-07-31", end: "1917-11-10",
  title: "Third Battle of Ypres (Passchendaele)",
  era: "ww1", place: "Western Front", topics: ["Battle"],
  summary: "A British-led offensive in Flanders sank into mud after heavy rain and shelling destroyed the drainage. The battle ended with the capture of Passchendaele ridge.",
  why: "Commander Douglas Haig hoped to break out of Ypres and reach a vital rail junction and the Belgian coast.",
  result: "About 250,000 British Empire and 220,000 German casualties, and no breakthrough.",
  sources: ["iwm-passchendaele", "iwm-battles"], check: "checked",
  uncertain: "Casualty totals, German ones above all, are still argued over.", related: ["somme"]
},
{
  id: "july-days", date: "1917-07-16", end: "1917-07-20",
  title: "The July Days in Petrograd",
  era: "ww1", place: "Russia", topics: ["Revolution and politics"],
  summary: "Armed soldiers, sailors and workers marched in Petrograd to demand that power pass to the soviets. Troops loyal to the Provisional Government fired on them.",
  why: "People were tired of the war, and the government had put off peace and land reform.",
  result: "Bolshevik leaders were arrested, and Vladimir Lenin fled to Finland. Alexander Kerensky became prime minister.",
  sources: ["wiki-july-days", "wiki-october"], check: "partly",
  uncertain: "Possibly several hundred people were killed, but there is no exact count. The facts here were compared with Wikipedia only.",
  related: ["february-revolution", "kornilov-affair", "october-revolution"]
},
{
  id: "romanovs-to-siberia", date: "1917-08-14", end: "1917-08-26",
  title: "The tsar's family is sent to Siberia",
  era: "ww1", place: "Russia", topics: ["Revolution and politics"],
  summary: "After five months under arrest near Petrograd, Nicholas II and his family were taken by train and river steamer to Tobolsk in Siberia. They were held in the former governor's house.",
  why: "Alexander Kerensky wanted them far from the capital after the July riots. Britain had offered them a home in March and then dropped the idea when King George V objected.",
  result: "Life was quiet at first. It grew harsher after the Bolsheviks took power in November.",
  sources: ["gilliard-xix", "na-uk-asylum", "wiki-nicholas"], check: "checked",
  related: ["february-revolution", "july-days", "romanovs-yekaterinburg"]
},
{
  id: "kornilov-affair", date: "1917-09-09", end: "1917-09-13",
  title: "The Kornilov affair",
  era: "ww1", place: "Russia", topics: ["Revolution and politics"],
  summary: "General Lavr Kornilov, the army's commander, sent troops towards Petrograd. Prime minister Alexander Kerensky dismissed him and called on the Petrograd Soviet for help.",
  why: "Kornilov wanted to crush the Soviet, which he blamed for the collapse of the army.",
  result: "Railway workers stopped the troops and Kornilov was arrested. The Bolsheviks came out of prison with new support, and with rifles that they used two months later.",
  sources: ["wiki-kornilov-affair", "wiki-kornilov"], check: "partly",
  uncertain: "Historians disagree about whether this was a planned coup or a misunderstanding between the two men. The facts here were compared with Wikipedia only, and its pages differ by a day on when Kornilov was dismissed.",
  related: ["july-days", "october-revolution"]
},
{
  id: "caporetto", date: "1917-10-24", end: "1917-11",
  title: "Battle of Caporetto",
  era: "ww1", place: "Italian Front", topics: ["Battle"],
  summary: "German and Austro-Hungarian troops broke the Italian line and drove it back about 60 miles to the Piave River. Some 280,000 Italians were captured.",
  why: "Germany sent troops to help its struggling ally, using surprise, gas and fast-moving assault units.",
  result: "Italy's commander, Luigi Cadorna, was forced out. The new line on the Piave held.",
  sources: ["history-caporetto"], check: "checked", related: ["italy-enters-ww1"]
},
{
  id: "balfour-declaration", date: "1917-11-02",
  title: "The Balfour Declaration",
  era: "ww1", place: "London and Palestine", topics: ["Diplomacy", "Empire"],
  summary: "The British foreign secretary, Arthur Balfour, wrote to Walter Rothschild that the government favoured \"a national home for the Jewish people\" in Palestine. The letter added that nothing should harm the civil and religious rights of the non-Jewish communities who lived there. It was published on 9 November.",
  why: "Britain wanted a stronger claim to Palestine than its allies had. Ministers also hoped to win over Jewish opinion in Russia and the United States, and overrated the power it had. Chaim Weizmann and other Zionists had pressed the case for years.",
  result: "The promise became part of Britain's mandate over Palestine. The Arab majority had not been consulted and opposed it. The conflict that followed has not ended.",
  gallery: [{ src: "balfour-declaration-1917.jpg", label: "Letter", alt: "A short typed letter from the Foreign Office dated November 2nd, 1917, addressed to Dear Lord Rothschild and signed by Arthur James Balfour", caption: "The letter of 2 November 1917. Walter Rothschild gave the original to the British Library in 1924.", credit: "UK Government, British Library", url: "https://commons.wikimedia.org/wiki/File:Balfour_declaration_unmarked.jpg" }],
  sources: ["avalon-balfour", "roth-balfour", "wiki-balfour-declaration"], check: "checked",
  uncertain: "Edwin Montagu, the only Jewish member of the cabinet, opposed the declaration. Historians still argue over which British motive counted most.",
  related: ["megiddo", "ottoman-entry", "fourteen-points"]
},
{
  id: "october-revolution", date: "1917-11-07",
  title: "Russia's October Revolution",
  era: "ww1", place: "Russia", topics: ["Revolution and politics", "Turning point"],
  summary: "Lenin's Bolsheviks overthrew the Provisional Government in Petrograd, promising peace, land and bread.",
  why: "The Provisional Government had kept Russia in an unpopular war and had put off land reform.",
  result: "Russia began to leave the war and slid into civil war. Fear of communism shaped European politics for decades, and helped the Nazis win support.",
  sources: ["wwi-russia", "wiki-october"], check: "checked",
  uncertain: "The date is 25 October in the old Russian calendar. The takeover began the day before, and the Winter Palace fell in the early hours of 8 November.",
  related: ["february-revolution", "kornilov-affair", "constituent-assembly", "russian-civil-war", "brest-litovsk"]
},
{
  id: "russian-civil-war", date: "1917-11-07", end: "1922-10-25",
  title: "The Russian Civil War",
  era: "ww1", place: "Russia", topics: ["Revolution and politics", "Battle"],
  summary: "The Bolshevik Red Army fought the White armies, national movements and foreign troops across the old Russian Empire. Between 7 and 12 million people became casualties, most of them civilians.",
  why: "Many Russians rejected Bolshevik rule. The revolt of the Czechoslovak Legion in May 1918 gave their enemies control of much of Siberia, and the Allies sent troops.",
  result: "The Whites were divided and lost. Admiral Alexander Kolchak was shot in February 1920. The Bolsheviks ruled alone, and the war led to the creation of the Soviet Union.",
  sources: ["wiki-civil-war", "wiki-kolchak"], check: "partly",
  uncertain: "Historians use different end dates. The last main White stronghold, Vladivostok, fell in October 1922, and small groups held out until 1923. The casualty figures are estimates. They were compared with Wikipedia only.",
  related: ["october-revolution", "romanov-murder", "brest-litovsk"]
},
{
  id: "fourteen-points", date: "1918-01-08",
  title: "Wilson's Fourteen Points",
  era: "ww1", place: "United States", topics: ["Diplomacy"],
  summary: "President Woodrow Wilson set out his terms for peace: open diplomacy, free seas, fewer arms, self-government for many peoples, an independent Poland and a league of nations.",
  why: "Wilson wanted to give the war a moral purpose and remove what he saw as its causes.",
  result: "Germany asked for an armistice on this basis. Many Germans later felt that the actual treaty had betrayed it.",
  sources: ["wilson14"], check: "checked", related: ["armistice", "versailles", "league-of-nations"]
},
{
  id: "constituent-assembly", date: "1918-01-18", end: "1918-01-19",
  title: "Lenin closes Russia's elected assembly",
  era: "ww1", place: "Russia", topics: ["Revolution and politics", "Turning point"],
  summary: "The Constituent Assembly, chosen in a national election in November 1917, met in Petrograd for a single session. The next day the deputies found the doors locked.",
  why: "The Socialist Revolutionaries had won 370 seats to the Bolsheviks' 175. The assembly would not accept Bolshevik rule.",
  result: "Soldiers fired on people who marched to support the assembly. Russia became a one-party state, and the path to civil war was open.",
  sources: ["wiki-constituent", "wiki-october"], check: "partly",
  uncertain: "Sources give different totals for the number of seats. The facts here were compared with Wikipedia only.",
  related: ["october-revolution", "russian-civil-war"]
},
{
  id: "brest-litovsk", date: "1918-03-03",
  title: "Treaty of Brest-Litovsk",
  era: "ww1", place: "Eastern Front", topics: ["Diplomacy", "Treaty"],
  summary: "Soviet Russia made peace with the Central Powers and gave up huge territories, including Ukraine, Poland, Finland and the Baltic lands.",
  why: "The Bolsheviks needed peace to survive at home, and had no army able to resist.",
  result: "Germany could move troops west for one last offensive. The treaty was cancelled after Germany's defeat.",
  sources: ["brest"], check: "checked", related: ["october-revolution", "spring-offensive"]
},
{
  id: "badonviller-raid", date: "1918-03-05",
  title: "The raid at Badonviller",
  era: "ww1", place: "Western Front", topics: ["Battle"],
  summary: "German raiders attacked Le Chamois, a ruined farm in Lorraine held by Iowa infantry of the American 42nd, or Rainbow, Division. Maryland's 117th Trench Mortar Battery and Georgia machine gunners helped to drive them off.",
  why: "The division had come into the line in February to learn trench warfare in a quiet sector. The Germans wanted to test the newcomers.",
  result: "The raiders did not reach the first trench. The division lost 19 men killed and 22 wounded. Four days later French and American troops raided the German trenches in their turn.",
  gallery: [{ src: "maryland-117th-mortar-1918.jpg", alt: "In a sandbagged pit, a soldier in a steel helmet lowers a large finned bomb onto the short barrel of a trench mortar while another soldier stands behind him",
    caption: "Men of Maryland's 117th Trench Mortar Battery load a French 58 mm trench mortar at Badonviller, France, March 1918.",
    credit: "US Army Signal Corps", url: "https://www.slideshare.net/guimera/first-world-war-centenary-ww-i-in-photos-1", rights: "Public domain in the United States, as a work of the US Army" },
    { src: "chamois-farm-1918.jpg", alt: "A smashed trench with splintered timbers runs across churned ground towards bare trees and a wooded hill", caption: "No Man's Land at Chamois Farm, Badonviller, on 7 March 1918, just after the raid.", credit: "US Army Signal Corps, National Archives", url: "https://catalog.archives.gov/id/55176216", rights: "Unrestricted use, as a work of the US Army" }],
  sources: ["tompkins-rainbow", "valor-fanning", "stars-stripes-1918", "military-times-117th"], check: "partly",
  uncertain: "Captions of the army's photos give 4 March. The division's story and the citation for Harry W. Fanning's Distinguished Service Cross both give 5 March. The German side has not been checked, and the reason given for the raid is the usual one for this kind of attack, not taken from a German source.",
  related: ["aef-arrives", "spring-offensive", "cantigny"]
},
{
  id: "spring-offensive", date: "1918-03-21", end: "1918-07-18",
  title: "Germany's Spring Offensives",
  era: "ww1", place: "Western Front", topics: ["Battle"],
  summary: "Germany made its biggest advances in the west since 1914 in a series of attacks.",
  why: "It had to win before American troops arrived in strength, and peace with Russia had freed extra divisions.",
  result: "The attacks cost Germany men that it could not replace. The Allies placed their armies under one commander, Ferdinand Foch, and prepared to strike back.",
  sources: ["iwm-battles"], check: "checked", related: ["brest-litovsk", "hundred-days"]
},
{
  id: "hello-girls", date: "1918-03-24", end: "1918-11-11",
  title: "The \"Hello Girls\" run the army's telephones",
  era: "ww1", place: "Western Front", topics: ["Home front and society", "Technology"],
  summary: "American women who spoke French took over the army's switchboards in France. The first 33, led by Grace Banker, sailed in early March 1918 and were at work by 24 March. By the Armistice 223 were serving there.",
  why: "Telephones carried orders to the front, but untrained soldiers took about a minute to connect a call. Experienced women took about ten seconds. On 8 November 1917 Pershing asked for women operators, and more than 7,000 applied for the first 100 places.",
  result: "Calls rose from 13,000 a day to 150,000, and the women connected about 26 million by the end of the war. They had taken the army oath and worn its uniform, but the army told them afterwards that they had been civilians.",
  gallery: [
    { src: "hello-girls-1918.jpg", alt: "About thirty women in long dark uniforms, broad-brimmed hats and white armbands stand in rows with four army officers in front of a statue of a winged horse", caption: "American telephone operators on their arrival in France, March 1918. The army's caption says they could all speak both English and French.", credit: "US Army Signal Corps, US National Archives (111-SC-8445)", url: "https://catalog.archives.gov/id/530718" },
    { src: "hello-girls-switchboard-1918.jpg", alt: "A row of women in uniform with headsets sit on high stools at a long telephone switchboard, seen from behind", caption: "Operators at the switchboard of Pershing's headquarters in Chaumont, 5 November 1918, six days before the Armistice.", credit: "Sergeant Abbott, US Army Signal Corps, US National Archives (111-SC-33446)", url: "https://catalog.archives.gov/id/55226041" }
  ],
  more: [
    { h: "Close to the front" },
    "In August 1918 Banker took five operators forward with the First Army. They handled orders, many of them in code, during Saint-Mihiel and the Meuse-Argonne, within reach of German guns and aircraft. When their building caught fire they stayed at the board until they were ordered out, and they had it working again within an hour of going back. Banker received the Distinguished Service Medal.",
    "Two operators died of influenza in France. One was Inez Crittenden, chief of the second group, who died in Paris on Armistice Day.",
    { h: "Sixty years to be called soldiers" },
    "The women came home without discharge papers or veterans' benefits. Merle Egan Anderson and others petitioned Congress for decades. A law of 23 November 1977 opened the way, and in 1979 the few who were still alive received their discharges. In December 2024 Congress awarded the whole unit its Gold Medal."
  ],
  sources: ["na-hello-photo", "na-hello", "congress-hello", "army-hello", "va-hello", "abmc-hello", "vfw-hello", "wiki-banker"], check: "checked",
  uncertain: "Sources differ on some numbers. Between 7,000 and 10,000 women applied, and 18 or 33 lived to receive their papers. The National Archives record of the group photo gives only March 1918 and no place or names, so it is not certain that it shows the first 33.",
  related: ["aef-arrives", "saint-mihiel", "meuse-argonne", "influenza"]
},
{
  id: "romanovs-yekaterinburg", date: "1918-04-30",
  title: "The tsar is brought to Yekaterinburg",
  era: "ww1", place: "Russia", topics: ["Revolution and politics"],
  summary: "Nicholas II, Empress Alexandra and Grand Duchess Maria were handed to the Bolsheviks of the Urals and locked in the Ipatiev House. The other children followed on 23 May.",
  why: "A commissar, Vasily Yakovlev, had been sent to fetch Nicholas from Tobolsk, perhaps for a trial in Moscow. The Ural Bolsheviks stopped his train near Omsk.",
  result: "The family spent their last weeks behind whitewashed windows and a double fence.",
  sources: ["prlib-execution", "wiki-yakovlev", "wiki-romanov-murder"], check: "checked",
  uncertain: "Historians disagree about where Yakovlev was really trying to take them.",
  related: ["romanovs-to-siberia", "romanov-murder"]
},
{
  id: "cantigny", date: "1918-05-28", end: "1918-05-31",
  title: "Battle of Cantigny",
  era: "ww1", place: "Western Front", topics: ["Battle"],
  summary: "The US 1st Division, under Robert Lee Bullard, took the village of Cantigny in the first American attack of the war by a whole division. It then held off several German counterattacks.",
  why: "The Germans were advancing on Paris, and Pershing wanted to prove that Americans could plan and win a battle of their own. George C. Marshall worked out the plan.",
  result: "The gain was small, but the Allies learned that the new army would fight. It cost more than 1,000 American casualties.",
  more: [
    { h: "The memorial in Wheaton, Illinois" },
    "The battle has a memorial in America too: Cantigny Park, at 1S151 Winfield Road in Wheaton, Illinois, about 30 miles west of Chicago. It was the country estate of Robert R. McCormick, publisher of the Chicago Tribune. He commanded an artillery battalion of the 1st Division at Cantigny while ill with influenza, and named his farm after the village when he came home.",
    "McCormick died there in 1955 and left the estate to the public as a park and museum. The park opened in 1958. The museum followed in 1960 as the Cantigny War Memorial Museum of the First Division. Today it is the First Division Museum, in its own building since 1992, with memorial markers, tanks and guns outside. It tells the story of the 1st Division, the \"Big Red One\", from 1917 to recent times.",
    "A sculpture in the park, The Lion of Cantigny, was set up on 11 November 2008. It honours the battle and the 28th Infantry, the \"Black Lions\", who did most of the fighting. On 28 May 2018, the battle's 100th anniversary, a wreath was laid at the museum for the division's war dead. In France, an American monument to the battle from 1919 was moved into the village that same weekend, paid for by the foundation that bears McCormick's name."
  ],
  sources: ["abmc-cantigny", "wiki-cantigny", "wiki-marshall", "cantigny-park", "mccormick-cantigny", "legion-lion", "herald-museum", "army-cantigny-100", "herald-monument", "heritage-mccormick"], check: "partly",
  uncertain: "Casualty figures were compared with Wikipedia only, and it gives two different numbers for the American dead: 199 and 318.",
  related: ["spring-offensive", "belleau-wood"]
},
{
  id: "belleau-wood", date: "1918-06-01", end: "1918-06-26",
  title: "Battle of Belleau Wood",
  era: "ww1", place: "Western Front", topics: ["Battle"],
  summary: "US Marines and soldiers of the 2nd Division stopped the Germans near the Marne, then spent three weeks clearing a wood full of machine guns. The Marine brigade was led by an army officer, James Harbord.",
  why: "The German attack of late May had reached the Marne, about 50 miles from Paris. American divisions were rushed in to help close the gap.",
  result: "The wood was taken on 26 June at a cost of 9,777 American casualties, 1,811 of them killed. It became the founding legend of the modern Marine Corps, and France renamed it the Wood of the Marine Brigade.",
  sources: ["wiki-belleau", "nps-wwi"], check: "partly",
  uncertain: "The casualty figures were compared with Wikipedia only.",
  related: ["cantigny", "spring-offensive", "saint-mihiel"]
},
{
  id: "influenza", date: "1918", end: "1919",
  title: "The influenza pandemic",
  era: "ww1", place: "Worldwide", topics: ["Home front and society"],
  summary: "A new and deadly strain of influenza spread around the world in three waves. It is estimated to have killed at least 50 million people, far more than the fighting.",
  why: "Crowded camps, troopships and rail journeys helped the virus spread. Wartime censorship hid its scale.",
  result: "It weakened armies and civilians in the last months of the war and into the peace.",
  sources: ["cdc-flu"], check: "open",
  uncertain: "Global death estimates range widely. The nickname \"Spanish flu\" came from uncensored Spanish newspapers, not from where it began, which is unknown.",
  related: ["armistice"]
},
{
  id: "romanov-murder", date: "1918-07-17",
  title: "Murder of the Romanov family",
  era: "ww1", place: "Russia", topics: ["Revolution and politics", "Turning point"],
  summary: "Tsar Nicholas II, Empress Alexandra, their five children, their doctor and three servants were shot in a cellar in Yekaterinburg by a squad under Yakov Yurovsky.",
  why: "White and Czechoslovak troops were close, and the Ural Bolsheviks did not want the tsar freed. Nobody has found a written order from Moscow, but the leaders there approved afterwards.",
  result: "The Bolsheviks announced only the death of Nicholas and hid the bodies in a forest. The main grave was found in 1979 and the last two children in 2007. Nine of the eleven were buried in St. Petersburg in 1998.",
  sources: ["wiki-romanov-murder", "yurovsky-note", "prlib-execution", "coble-2009"], check: "checked",
  uncertain: "How far Lenin and Yakov Sverdlov ordered the killing is still disputed. So is the number of men who fired.",
  related: ["romanovs-yekaterinburg", "alapayevsk", "russian-civil-war"],
  gallery: [
    { src: "ipatiev-cellar-1919.jpg", alt: "An empty cellar room with striped wallpaper, a double door, and a wall torn open down to the laths, with plaster on the floor", caption: "The cellar room in the Ipatiev House, photographed in 1918 or 1919. Investigators tore open the wall to look for bullets.", credit: "unknown photographer, State Archive of the Russian Federation", url: "https://commons.wikimedia.org/wiki/File:Ipatyev_house_basement.jpg" },
    { src: "romanov-execution-painting.jpg", alt: "Painting of armed men firing at the tsar, who sinks down holding his son, while the others press against the wall", caption: "An artist's idea of the shooting, not a photograph. No photograph of that night is known. It was made in France a few years later, before the killers' own accounts were known.", label: "Picture", credit: "S. Sarmat, for Histoire des Soviets by Henri de Weindel, about 1922 to 1924", rights: "Public domain in the United States", url: "https://www.meisterdrucke.us/fine-art-prints/S.-Sarmat/362760/Execution-of-Tsar-Nicholas-II-and-his-Family-at-Yekaterinburg,-17th-July-1918,-from-Histoire-des-Soviets-by-H.-de-Weindel,-1923-24.html" }
  ]
},
{
  id: "alapayevsk", date: "1918-07-18",
  title: "The Alapayevsk murders",
  era: "ww1", place: "Russia", topics: ["Revolution and politics"],
  summary: "A day after the tsar's family died, the Bolsheviks killed Grand Duchess Elizabeth, the empress's sister, five other Romanovs, a nun and a secretary at a mine near Alapayevsk in the Urals.",
  why: "The Bolsheviks were removing every Romanov whom the Whites might rally around.",
  result: "The killers faked a rescue to cover up the crime. White troops found the bodies in October 1918. In 1921 Elizabeth was buried in Jerusalem.",
  sources: ["sokolov-alapayevsk", "ur-romanovs", "wiki-elizabeth"], check: "checked",
  uncertain: "The autopsies showed that one man had been shot and that the others were thrown into the shaft alive.",
  related: ["romanov-murder"]
},
{
  id: "hundred-days", date: "1918-08-08", end: "1918-11-11",
  title: "The Hundred Days Offensive",
  era: "ww1", place: "Western Front", topics: ["Battle", "Turning point"],
  summary: "Starting at Amiens, Allied armies used infantry, artillery, tanks and aircraft together and pushed the Germans back until the war ended.",
  why: "Germany's spring attacks had left it overstretched, while the Allies were growing stronger with American help.",
  result: "German commander Erich Ludendorff called the first day the \"black day\" of the German army. The Hindenburg Line was broken on 29 September. Casualties were about 700,000 Allied and 760,000 German.",
  sources: ["iwm-hundred", "iwm-battles"], check: "checked", related: ["spring-offensive", "armistice"]
},
{
  id: "saint-mihiel", date: "1918-09-12", end: "1918-09-16",
  title: "Battle of Saint-Mihiel",
  era: "ww1", place: "Western Front", topics: ["Battle", "Air war"],
  summary: "The new US First Army, about half a million men with 110,000 French troops, cut off a bulge in the front that the Germans had held for four years. Billy Mitchell directed nearly 1,500 Allied aircraft, the largest air operation of the war so far.",
  why: "Pershing wanted an American army under American command, and a victory to show for it. The bulge also threatened the railways behind the coming attack in the Argonne.",
  result: "The Germans were already preparing to leave, and the bulge was gone in four days. The Allies lost about 7,000 men and took about 15,000 prisoners and 450 guns.",
  sources: ["wiki-saint-mihiel", "nps-wwi", "wiki-mitchell"], check: "partly",
  uncertain: "Strengths and losses differ between sources. That it was the largest air operation so far, and that the Germans had begun to withdraw, are widely stated but still need their own citations here.",
  related: ["belleau-wood", "meuse-argonne", "hundred-days"]
},
{
  id: "meuse-argonne", date: "1918-09-26", end: "1918-11-11",
  title: "The Meuse-Argonne offensive",
  era: "ww1", place: "Western Front", topics: ["Battle", "Turning point"],
  summary: "About 1.2 million Americans fought for 47 days between the Meuse River and the Argonne Forest. It was the largest battle the United States had ever fought, and it is still the one that killed the most Americans: 26,277.",
  why: "It was the American part of the general attack that Ferdinand Foch had ordered along the whole front. The aim was the railway through Sedan, which supplied the German armies in the west.",
  result: "The first attacks bogged down in mud, traffic jams and four lines of defences. After fresh divisions came in and Hunter Liggett took over the First Army in October, the front broke open. The Americans were on the heights above Sedan when the Armistice came.",
  sources: ["loc-meuse-argonne", "na-meuse-argonne", "army-meuse-argonne", "nps-wwi", "wiki-meuse-argonne"], check: "checked",
  uncertain: "Total American casualties are given as between 117,000 and 122,000.",
  related: ["saint-mihiel", "hundred-days", "influenza", "armistice"]
},
{
  id: "megiddo", date: "1918-09-19", end: "1918-09-25",
  title: "Battle of Megiddo",
  era: "ww1", place: "Middle East", topics: ["Battle", "Empire"],
  summary: "A British-led force broke the Ottoman army in Palestine, using cavalry, infantry, armour and aircraft together.",
  why: "Britain wanted to finish the Ottoman Empire and secure the Middle East.",
  result: "Damascus fell and the Ottomans signed an armistice on 30 October. The empire's Arab lands were later divided between Britain and France.",
  sources: ["iwm-battles"], check: "checked", related: ["ottoman-entry"]
},
{
  id: "armistice", date: "1918-11-11",
  title: "The Armistice",
  era: "ww1", place: "Western Front", topics: ["Turning point", "Diplomacy"],
  summary: "Germany signed an armistice in a railway carriage in the forest of Compiègne. The guns stopped at 11 a.m.",
  why: "Its army was in retreat, its allies had given up, and revolution at home had forced the Kaiser to abdicate two days before.",
  result: "The fighting ended with German troops still on foreign soil. That made it easier to spread the lie that the army had been \"stabbed in the back\" at home. About 9 to 10 million soldiers had died.",
  sources: ["iwm-armistice", "online-losses"], check: "checked",
  uncertain: "Historians' totals for military deaths run from about 9.2 to 10.1 million. Civilian deaths cannot be counted reliably.",
  related: ["hundred-days", "versailles", "fall-of-france"]
}
]);
