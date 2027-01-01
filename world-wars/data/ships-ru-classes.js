/* Whole classes of smaller and older warships of Russia and the Soviet Union, one record for each class.
   The fields are explained in README.md, under "Add a warship". The list of every ship is in data/rosters/ru-classes.js. */
WWH.ships([
{
  id: "ru-novik",
  name: "Novik",
  navy: "ru",
  type: "destroyer",
  war: ["ww1", "ww2"],
  builder: "Putilov Works, Saint Petersburg",
  commissioned: "1913-09-04",
  fateText: "Sunk by a mine, 28 August 1941",
  text: "A single large destroyer paid for by public subscription. When new she was one of the fastest ships afloat, and she was the pattern for all later Russian destroyers of the First World War. From 1923 her name was Yakov Sverdlov.",
  carried: "Four 10.2 cm guns, eight 45.7 cm torpedo tubes, up to 60 mines.",
  log: [
    { d: "1915-05-06", to: "1915-05-07", k: "s", t: "Novik and ten other destroyers lay mines off Liepaja, which the Germans are attacking.", one: true },
    { d: "1915-08-17", k: "b", t: "In the Gulf of Riga Novik meets the German destroyers V 99 and V 100 and sets V 99 on fire. V 99 runs into mines and is lost.", one: true },
    { d: "1915-08-17", k: "d", t: "Two of Novik's men are slightly wounded in the fight.", one: true },
    { d: "1915-11-19", to: "1915-11-20", k: "b", t: "She leads seven destroyers against the German patrol line off Windau." },
    { d: "1916-05-13", k: "b", t: "With two newer destroyers she attacks a German iron ore convoy on the Swedish coast.", one: true },
    { d: "1916-06-26", k: "d", t: "She runs aground off Naissaar." },
    { d: "1917-10-26", k: "s", t: "Her crew joins the Bolsheviks." },
    { d: "1925", to: "1929", k: "r", t: "She is rebuilt after seven years laid up.", one: true },
    { d: "1941-08-28", k: "f", t: "She strikes a mine during the evacuation of Tallinn and sinks." }
  ],
  losses: [
    { d: "1915-08-17", t: "Fight with V 99 and V 100", killed: "0", wounded: "2", note: "Lightly wounded", one: true },
    { d: "1941-08-28", t: "Mined off Tallinn", killed: "not found", wounded: "not found" }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-novik.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Novik(EM)2.jpg", alt: "Photograph: Novik", caption: "Novik." },
  sources: [
    { title: "Russian destroyer Novik", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Novik" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Новик (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Новик_(эсминец)" },
    { title: "Эскадренные миноносцы типа «Новик»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Новик»" }
  ],
  roster: "classes"
},
{
  id: "ru-derzky",
  name: "Derzky class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1", "ww2"],
  builder: "Naval Yard, Nikolayev; Metal Works and Putilov Yard, Kherson and Nikolayev",
  commissioned: "1918-01",
  fateText: "Two scuttled and one wrecked, 1918 to 1919; five interned in Tunisia; the last sunk in 1941",
  text: "Nine large destroyers for the Black Sea, based on Novik. They hunted Turkish coal ships and escorted the new battleships. Bystry was the only one the Soviet navy kept, as Frunze.",
  carried: "Three 10.2 cm guns, ten 45.7 cm torpedo tubes, 80 mines.",
  log: [
    { d: "1914-12-23", to: "1914-12-24", k: "b", t: "Bespokoiny, Derzky, Gnevny and Pronzitelny cover the attempt to block the Turkish coal port of Zonguldak." },
    { d: "1915-01-04", k: "b", t: "The four destroyers and the cruiser Pamiat Merkuria hit the Turkish cruiser Hamidiye." },
    { d: "1915-12-10", k: "b", t: "Off Kirpen Island three destroyers of the class beat two Turkish gunboats and shell the stranded German submarine UC-13." },
    { d: "1916-09-09", k: "d", t: "Bespokoiny strikes two mines off Constanta and stays afloat." },
    { d: "1918-06-18", k: "f", t: "Pronzitelny and Gromki are scuttled off Novorossiysk so that Germany does not get them." },
    { d: "1919-10-24", k: "f", t: "Schastlivy, under tow to Malta, is driven ashore on Lemnos in a storm and wrecked." },
    { d: "1920-11", k: "s", t: "Five ships leave the Crimea with the White fleet for Bizerte in Tunisia." },
    { d: "1931-06-08", k: "d", t: "Frunze, the former Bystry, rams the submarine Metallist, which sinks with 24 men.", one: true },
    { d: "1941-09-21", k: "f", t: "Nine dive bombers sink Frunze off Tendra while she helps the sinking gunboat Krasnaya Armenia." }
  ],
  losses: [
    { d: "1914", t: "The other eight ships, 1914 to 1920", killed: "not found", wounded: "not found", note: "No figures given in the histories used" },
    { d: "1931-06-08", t: "Frunze rams the submarine Metallist", killed: "24", wounded: "not found", note: "All aboard the submarine", one: true },
    { d: "1941-09-21", t: "Frunze bombed off Tendra", killed: "160", wounded: "not found", note: "English list: 160 of 238 aboard. Russian Wikipedia: more than 50", one: true }
  ],
  doubt: ["The sources give a different date or end for 8 ships. The list of ships shows both."],
  photo: { src: "ships/ru-derzky.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Bespokoynyy1916.jpg", alt: "Photograph: Bespokoiny, August 1916", caption: "Bespokoiny, August 1916." },
  sources: [
    { title: "Derzky-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Derzky-class_destroyer" },
    { title: "Russian destroyer Bespokoiny (1913)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Bespokoiny_(1913)" },
    { title: "Soviet destroyer Frunze", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Frunze" },
    { title: "Russian destroyer Gnevny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Gnevny" },
    { title: "Russian destroyer Schastlivy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Schastlivy" },
    { title: "Russian destroyer Pronzitelny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Pronzitelny" },
    { title: "Russian destroyer Gromki (1913)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Gromki_(1913)" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Дерзкий»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Дерзкий»" },
    { title: "Эскадренные миноносцы типа «Счастливый»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Счастливый»" },
    { title: "Беспокойный (эсминец, 1913)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Беспокойный_(эсминец,_1913)" },
    { title: "Дерзкий (эсминец, 1914)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Дерзкий_(эсминец,_1914)" },
    { title: "Гневный (эсминец, 1913)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Гневный_(эсминец,_1913)" },
    { title: "Пронзительный (эсминец, 1914)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Пронзительный_(эсминец,_1914)" },
    { title: "Быстрый (эсминец, 1914)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Быстрый_(эсминец,_1914)" },
    { title: "Громкий (эсминец, 1913)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Громкий_(эсминец,_1913)" },
    { title: "Поспешный (эсминец, 1914)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Поспешный_(эсминец,_1914)" },
    { title: "Пылкий (эсминец, 1914)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Пылкий_(эсминец,_1914)" },
    { title: "Счастливый (эсминец, 1914)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Счастливый_(эсминец,_1914)" }
  ],
  roster: "classes"
},
{
  id: "ru-orfey",
  name: "Orfey class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1", "ww2"],
  builder: "Metal Works, Petrograd",
  commissioned: "1915-10-25",
  last: "1916-11-21",
  fateText: "Two lost in 1917; three mined in August 1941; three survived",
  text: "Eight Baltic destroyers built from 1915 to 1916 after the pattern of Novik. They fought the German landing in the Estonian islands in October 1917. Seven of the names were changed after the Revolution.",
  carried: "Four 10.2 cm guns, nine 45.7 cm torpedo tubes, 80 mines.",
  log: [
    { d: "1916-01-06", k: "d", t: "Zabiyaka strikes a mine and is under repair until August." },
    { d: "1916-11-07", k: "d", t: "A mine blows off Letun's stern. She is never repaired.", one: true },
    { d: "1917-10-14", k: "f", t: "In the fight in Kassar Bay the battleship Kaiser hits Grom from long range. The Germans board her and take her in tow, but she sinks." },
    { d: "1917-10-14", k: "d", t: "Zabiyaka is hit in the same battle." },
    { d: "1919-06-04", k: "b", t: "Azard, with the battleship Petropavlovsk, sinks the British submarine L55 with all 42 men.", one: true },
    { d: "1941-08-24", k: "f", t: "Engels, the former Desna, is mined off Tallinn. Accounts of her dead differ widely." },
    { d: "1941-08-28", k: "f", t: "Volodarsky (Pobeditel) and Artem (Azard) are mined in the evacuation of Tallinn." },
    { d: "1953", k: "f", t: "Stalin, the former Samson, is broken up." }
  ],
  losses: [
    { d: "1916-01-06", t: "Zabiyaka mined", killed: "12", wounded: "9", note: "From Russian Wikipedia", one: true },
    { d: "1917-10-14", t: "Grom sunk in Kassar Bay", killed: "19", wounded: "21", note: "From Russian Wikipedia. English Wikipedia: seven killed and six wounded by the first hits", one: true },
    { d: "1917-10-14", t: "Zabiyaka hit in Kassar Bay", killed: "5", wounded: "4", one: true },
    { d: "1919-06-04", t: "British submarine L55, sunk by Azard", killed: "42", wounded: "0", note: "All aboard", one: true },
    { d: "1941-08-24", t: "Engels mined off Tallinn", killed: "169", wounded: "not found", note: "English list: 169 of 180. Russian Wikipedia says most were saved", one: true },
    { d: "1941-08-28", t: "Volodarsky mined", killed: "about 140", wounded: "not found", note: "English Wikipedia: about 140, or all hands. Russian Wikipedia: a few dozen saved; a company commander and 68 cadets also died", one: true },
    { d: "1941-08-28", t: "Artem mined", killed: "nearly all", wounded: "not found", one: true }
  ],
  doubt: ["The sources give a different date or end for 2 ships. The list of ships shows both."],
  photo: { src: "ships/ru-orfey.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Pobeditel'.jpg", alt: "Photograph: Pobeditel, 1915 to 1917", caption: "Pobeditel, 1915 to 1917." },
  sources: [
    { title: "Orfey-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Orfey-class_destroyer" },
    { title: "Russian destroyer Pobeditel", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Pobeditel" },
    { title: "Russian destroyer Zabiyaka", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Zabiyaka" },
    { title: "Russian destroyer Grom", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Grom" },
    { title: "Russian destroyer Letun", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Letun" },
    { title: "Russian destroyer Orfey", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Orfey" },
    { title: "Russian destroyer Desna", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Desna" },
    { title: "Russian destroyer Azard", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Azard" },
    { title: "Russian destroyer Samson", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Samson" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Орфей»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Орфей»" },
    { title: "Победитель (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Победитель_(эсминец)" },
    { title: "Забияка (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Забияка_(эсминец)" },
    { title: "Орфей (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Орфей_(эсминец)" },
    { title: "Гром (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Гром_(эсминец)" },
    { title: "Летун (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Летун_(эсминец)" },
    { title: "Десна (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Десна_(эсминец)" },
    { title: "Азард (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Азард_(эсминец)" },
    { title: "Самсон (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Самсон_(эсминец)" }
  ],
  roster: "classes"
},
{
  id: "ru-leytenant-ilin",
  name: "Leytenant Ilin class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1", "ww2"],
  builder: "Putilov Works, Petrograd",
  commissioned: "1916-07-10",
  last: "1928-08-03",
  fateText: "Three served in both navies; one sold to Peru; one blown up in 1941; three never finished",
  text: "Eight destroyers ordered from the Putilov Works. Two were ready before the Revolution and one just after it. Two more were finished by the Soviet Union ten years later.",
  carried: "Four 10.2 cm guns, nine 45.7 cm torpedo tubes, 80 mines.",
  log: [
    { d: "1918-12-26", k: "f", t: "British cruisers and destroyers catch Spartak, the former Miklukha-Maklai, off Tallinn. She becomes the Estonian Wambola." },
    { d: "1941", to: "1945", k: "s", t: "Karl Libknekht and Valerian Kuybyshev escort Arctic convoys. Voykov serves in the Pacific." },
    { d: "1941-06-24", k: "f", t: "Lenin, under repair without engines, is blown up by her crew at Liepaja as the Germans arrive." },
    { d: "1942-11-20", to: "1942-11-22", k: "s", t: "Valerian Kuybyshev and Uritsky take men off the destroyer Sokrushitelny, broken in a Barents Sea storm.", one: true },
    { d: "1945-08-14", to: "1945-08-16", k: "b", t: "Voykov escorts landing ships to Seishin in northern Korea and shells Japanese troops there.", one: true }
  ],
  losses: [
    { d: "1918-12-26", t: "Spartak captured", killed: "not found", wounded: "not found", note: "Her crew became prisoners" },
    { d: "1941-06-24", t: "Lenin blown up at Liepaja", killed: "not found", wounded: "not found" }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-leytenant-ilin.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Lenin1922-1945d.jpg", alt: "Photograph: Lenin, the former Kapitan Izylmetyev", caption: "Lenin, the former Kapitan Izylmetyev." },
  sources: [
    { title: "Leytenant Ilin-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Leytenant_Ilin-class_destroyer" },
    { title: "Soviet destroyer Lenin", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Lenin" },
    { title: "Soviet destroyer Karl Libknekht", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Karl_Libknekht" },
    { title: "Soviet destroyer Valerian Kuybyshev", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Valerian_Kuybyshev" },
    { title: "Soviet destroyer Voykov", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Voykov" },
    { title: "Estonian destroyer Wambola", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Estonian_destroyer_Wambola" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Лейтенант Ильин (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Лейтенант_Ильин_(эсминец)" },
    { title: "Капитан Изыльметьев (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Капитан_Изыльметьев_(эсминец)" },
    { title: "Капитан Керн (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Капитан_Керн_(эсминец)" },
    { title: "Капитан 1-го ранга Миклухо-Маклай (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Капитан_1-го_ранга_Миклухо-Маклай_(эсминец)" }
  ],
  roster: "classes"
},
{
  id: "ru-gavriil",
  name: "Gavriil class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1"],
  builder: "Russo-Baltic Yard, Tallinn",
  commissioned: "1916-10-07",
  last: "1917-10-09",
  fateText: "All three finished ships mined together, 21 October 1919",
  text: "Six destroyers ordered at Tallinn, three of them finished. They fought the Germans in 1917 and the British in 1919, and were lost in one night.",
  carried: "Four 10.2 cm guns, nine 45.7 cm torpedo tubes, 80 mines.",
  log: [
    { d: "1917-10", k: "b", t: "Gavriil and Konstantin take part in the defense of the Estonian islands." },
    { d: "1919-08-18", k: "b", t: "Gavriil, on guard outside Kronstadt during the British torpedo boat raid, sinks three of the boats." },
    { d: "1919-10-21", k: "f", t: "Gavriil, Konstantin and Svoboda run into a minefield in Koporye Bay and sink. Azard, the fourth ship, gets clear." }
  ],
  losses: [
    { d: "1919-10-21", t: "Gavriil, Konstantin and Svoboda mined", killed: "485", wounded: "not found", note: "25 men were rescued", one: true }
  ],
  photo: { src: "ships/ru-gavriil.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Gavriil1918.jpg", alt: "Photograph: Gavriil, April 1918", caption: "Gavriil, April 1918." },
  sources: [
    { title: "Gavriil-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Gavriil-class_destroyer" },
    { title: "Russian destroyer Gavriil", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Gavriil" },
    { title: "Russian destroyer Konstantin", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Konstantin" },
    { title: "Soviet destroyer Svoboda", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Svoboda" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Гавриил (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Гавриил_(эсминец)" },
    { title: "Константин (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Константин_(эсминец)" },
    { title: "Владимир (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Владимир_(эсминец)" }
  ],
  roster: "classes"
},
{
  id: "ru-izyaslav",
  name: "Izyaslav class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1", "ww2"],
  builder: "Becker, Tallinn",
  commissioned: "1917-06-16",
  last: "1927-07-20",
  fateText: "One given to Estonia; two sunk in August 1941; two never finished",
  text: "Five larger destroyers with a fifth gun, designed with the French yard Normand and built at Tallinn.",
  carried: "Five 10.2 cm guns, nine 45.7 cm torpedo tubes, 80 mines.",
  log: [
    { d: "1917-10", k: "b", t: "Izyaslav and Avtroil fight in the defense of the Estonian islands. Avtroil is hit three times." },
    { d: "1918-12-27", k: "f", t: "A British squadron captures Avtroil in the Gulf of Finland. She becomes the Estonian Lennuk.", one: true },
    { d: "1941-08-08", k: "f", t: "Karl Marx, the former Izyaslav, is bombed in Loksa Bay and sinks." },
    { d: "1941-08-28", k: "f", t: "Kalinin, the former Pryamislav, is mined off Cape Juminda while leading the rear guard from Tallinn. Most of the crew gets off." }
  ],
  losses: [
    { d: "1941-08-08", t: "Karl Marx bombed", killed: "38", wounded: "47", one: true },
    { d: "1941-08-28", t: "Kalinin mined", killed: "not found", wounded: "not found", note: "Most of the crew was saved" }
  ],
  photo: { src: "ships/ru-izyaslav.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Avtroil1913-1919.jpg", alt: "Photograph: Avtroil", caption: "Avtroil." },
  sources: [
    { title: "Izyaslav-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Izyaslav-class_destroyer" },
    { title: "Soviet destroyer Karl Marx", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Karl_Marx" },
    { title: "BAP Almirante Guise (1933)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/BAP_Almirante_Guise_(1933)" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Изяслав»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Изяслав»" },
    { title: "Изяслав (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Изяслав_(эсминец)" },
    { title: "Автроил (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Автроил_(эсминец)" },
    { title: "Прямислав (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Прямислав_(эсминец)" }
  ],
  roster: "classes"
},
{
  id: "ru-fidonisy",
  name: "Fidonisy class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1", "ww2"],
  builder: "Naval Yard and Russud, Nikolayev",
  commissioned: "1917-05-28",
  last: "1925-12-10",
  fateText: "Four scuttled in 1918; two lost in 1942; one scrapped; one interned in Tunisia",
  text: "Eight destroyers for the Black Sea, named after Russian naval victories. Four were sunk by their own crews in June 1918 so that Germany would not get them. One of these was raised and served again.",
  carried: "Four 10.2 cm guns, twelve 45.7 cm torpedo tubes, 80 mines.",
  log: [
    { d: "1918-06-18", k: "f", t: "Fidonisy, Gadzhibey and Kaliakria are scuttled off Novorossiysk. Kerch torpedoes the battleship Svobodnaya Rossiya there." },
    { d: "1918-06-19", k: "f", t: "Kerch scuttles herself off Tuapse." },
    { d: "1941", to: "1942", k: "s", t: "Nezamozhnik, Shaumyan, Zheleznyakov and Dzerzhinsky carry troops to Odessa and Sevastopol and shell the enemy ashore." },
    { d: "1942-04-03", k: "f", t: "Shaumyan runs aground off Gelendzhik in a storm and is lost.", one: true },
    { d: "1942-05-14", k: "f", t: "Dzerzhinsky hits a Soviet mine in fog near Sevastopol while bringing troops." }
  ],
  losses: [
    { d: "1941", t: "Zheleznyakov's gunnery observers ashore, 1941 to 1942", killed: "7", wounded: "not found", one: true },
    { d: "1941-09-01", t: "Shaumyan under fire", killed: "0", wounded: "9", one: true },
    { d: "1941-12-29", t: "Shaumyan at the Feodosia landing", killed: "2", wounded: "6 or 7", one: true },
    { d: "1942-05-14", t: "Dzerzhinsky mined with troops aboard", killed: "about 268 or 283", wounded: "not found", note: "Russian Wikipedia: 158 of the crew and 110 or 125 soldiers. English Wikipedia: 27 rescued of 170 crew and 125 passengers", one: true }
  ],
  doubt: ["The sources give a different date or end for 5 ships. The list of ships shows both."],
  photo: { src: "ships/ru-fidonisy.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Fidonisy-classDDs.jpg", alt: "Photograph: Ships of the class before November 1943", caption: "Ships of the class before November 1943." },
  sources: [
    { title: "Fidonisy-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Fidonisy-class_destroyer" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Фидониси»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Фидониси»" },
    { title: "Фидониси (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Фидониси_(эсминец)" },
    { title: "Гаджибей (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Гаджибей_(эсминец)" },
    { title: "Калиакрия (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Калиакрия_(эсминец)" },
    { title: "Керчь (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Керчь_(эсминец)" },
    { title: "Железняков (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Железняков_(эсминец)" },
    { title: "Шаумян (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Шаумян_(эсминец)" },
    { title: "Незаможник (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Незаможник_(эсминец)" }
  ],
  roster: "classes"
},
{
  id: "ru-leytenant-shestakov",
  name: "Leytenant Shestakov class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1"],
  builder: "Naval Yard, Nikolayev",
  commissioned: "1909-10-01",
  last: "1909-10-16",
  fateText: "One mined in 1917; two scuttled in 1918; one interned in Tunisia",
  text: "Four mine cruisers for the Black Sea, later counted as destroyers.",
  carried: "One 12 cm and five 7.5 cm guns at first, two 12 cm later; three 45.7 cm torpedo tubes, 40 mines.",
  log: [
    { d: "1914-10-29", k: "b", t: "Kapitan Saken and Kapitan-leytenant Baranov patrol off Sevastopol as the Ottoman fleet attacks.", one: true },
    { d: "1917-06-30", k: "f", t: "Leytenant Zatsarenny, bringing men and radio gear to Snake Island, strikes a mine laid by the cruiser Breslau and breaks in two." },
    { d: "1918-06-18", k: "f", t: "Leytenant Shestakov and Kapitan-leytenant Baranov are scuttled off Novorossiysk." },
    { d: "1920-12-29", k: "f", t: "Kapitan Saken is interned at Bizerte with the White fleet." }
  ],
  losses: [
    { d: "1917-06-30", t: "Leytenant Zatsarenny mined", killed: "44", wounded: "not found", note: "Three officers among them, one the captain, Pavel Shtilberg. English Wikipedia: 37", one: true }
  ],
  photo: { src: "ships/ru-leytenant-shestakov.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:LeytenantShestakov1906-1918-1.jpg", alt: "Photograph: Leitenant Shestakov", caption: "Leitenant Shestakov." },
  sources: [
    { title: "Leytenant Shestakov-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Leytenant_Shestakov-class_destroyer" },
    { title: "Russian destroyer Leytenant Shestakov", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Leytenant_Shestakov" },
    { title: "Russian destroyer Kapitan Saken", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Kapitan_Saken" },
    { title: "Russian destroyer Kapitan-leytenant Baranov", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Kapitan-leytenant_Baranov" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Лейтенант Шестаков»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Лейтенант_Шестаков»" },
    { title: "Лейтенант Шестаков (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Лейтенант_Шестаков_(эсминец)" },
    { title: "Капитан Сакен (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Капитан_Сакен_(эсминец)" },
    { title: "Капитан-лейтенант Баранов (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Капитан-лейтенант_Баранов_(эсминец)" },
    { title: "Лейтенант Зацарённый (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Лейтенант_Зацарённый_(эсминец)" }
  ],
  roster: "classes"
},
{
  id: "ru-ukraina",
  name: "Ukraina class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1", "ww2"],
  builder: "Lange, Riga",
  commissioned: "1905",
  last: "1906",
  fateText: "Kazanets torpedoed in 1916; three served into the 1940s",
  text: "Eight destroyers built with public money during the war with Japan. Three went to the Caspian after the Revolution and served there through the Second World War.",
  carried: "Two 10.2 cm guns by 1914, three in some ships by 1916; two 45.7 cm torpedo tubes.",
  log: [
    { d: "1916-10-28", k: "f", t: "Kazanets is torpedoed by the German submarine UC-27 off Osmussaar while escorting Ukraina.", one: true },
    { d: "1919", k: "s", t: "Ukraina, Voiskovoy and Turkmenets-Stavropolsky are moved to the Caspian Sea. They later serve as the gunboats Bakinsky Rabochy, Markin and Altfater.", one: true }
  ],
  losses: [
    { d: "1916-10-28", t: "Kazanets torpedoed", killed: "45", wounded: "not found", note: "Of 79 aboard; 34 were saved", one: true }
  ],
  photo: { src: "ships/ru-ukraina.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Voyskovoy1904-1958.jpg", alt: "Photograph: Voiskovoi", caption: "Voiskovoi." },
  sources: [
    { title: "Ukraina-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Ukraina-class_destroyer" },
    { title: "Russian destroyer Ukraina", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Ukraina" },
    { title: "Russian destroyer Voiskovoy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Voiskovoy" },
    { title: "Russian destroyer Kazanets", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Kazanets" },
    { title: "Russian destroyer Turkmenets-Stavropolsky", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Turkmenets-Stavropolsky" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Украйна»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Украйна»" }
  ],
  roster: "classes"
},
{
  id: "ru-emir-bukharsky",
  name: "Emir Bukharsky class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1"],
  builder: "Sandvik Yard, Helsinki; Putilov Works",
  commissioned: "1906",
  fateText: "One mined in 1916; one sunk in 1919; two scrapped",
  text: "Four destroyers of the Baltic Fleet, also called the Finn class. Three went to the Caspian in the Civil War.",
  carried: "Two 10.2 cm guns by 1914, three 45.7 cm torpedo tubes.",
  log: [
    { d: "1916-08-21", k: "f", t: "Dobrovolets strikes a mine in the Irben Strait and sinks.", one: true },
    { d: "1919-05-21", k: "f", t: "Moskvitianin is sunk at Fort Aleksandrovsky on the Caspian in the fight with British ships and aircraft." }
  ],
  losses: [
    { d: "1916-08-21", t: "Dobrovolets mined", killed: "37", wounded: "not found", note: "From one English Wikipedia page", one: true },
    { d: "1919-05-21", t: "Moskvitianin sunk", killed: "not found", wounded: "not found" }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-emir-bukharsky.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:EmirBukharskiy1904-1925.jpg", alt: "Photograph: Emir Bukharsky", caption: "Emir Bukharsky." },
  sources: [
    { title: "Emir Bukharsky-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Emir_Bukharsky-class_destroyer" },
    { title: "Russian destroyer Emir Bukharsky", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Emir_Bukharsky" },
    { title: "Russian destroyer Finn", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Finn" },
    { title: "Russian destroyer Moskvitianin", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Moskvitianin" },
    { title: "Russian destroyer Dobrovolets", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Dobrovolets" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Финн»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Финн»" },
    { title: "Эмир Бухарский (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эмир_Бухарский_(эсминец)" },
    { title: "Москвитянин (эсминец, 1905)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Москвитянин_(эсминец,_1905)" }
  ],
  roster: "classes"
},
{
  id: "ru-gaidamak",
  name: "Gaidamak class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1", "ww2"],
  builder: "Germaniawerft, Kiel and Helsinki",
  commissioned: "1906-06",
  last: "1907",
  fateText: "No war losses; Amurets broken up after 1945",
  text: "Four mine cruisers of German design, later counted as destroyers. In Russian books they are the Vsadnik class.",
  carried: "Two 10.2 cm guns by 1914, three 45.7 cm torpedo tubes.",
  log: [
    { d: "1915-08-12", k: "d", t: "Amurets is holed when a drifting piece of anti-submarine net with a small charge goes off against her side.", one: true },
    { d: "1918-04", to: "1918-05", k: "s", t: "The ships come home from Helsinki to Kronstadt. Vsadnik, held by the Germans at first, follows in May.", one: true },
    { d: "1922", k: "s", t: "Amurets is renamed Zheleznyakov, Vsadnik Sladkov and Ussuriets Roshal.", one: true }
  ],
  losses: [
    { d: "1914", t: "Whole class, 1914 to 1918", killed: "none found", wounded: "not found", note: "No loss of life is mentioned in the histories used", one: true }
  ],
  doubt: ["The sources give a different date or end for 2 ships. The list of ships shows both."],
  photo: { src: "ships/ru-gaidamak.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Amurets1905-1947.jpg", alt: "Photograph: Amurets", caption: "Amurets." },
  sources: [
    { title: "Gaidamak-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Gaidamak-class_destroyer" },
    { title: "Russian destroyer Gaidamak", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Gaidamak" },
    { title: "Russian destroyer Amurets", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Amurets" },
    { title: "Russian destroyer Ussuriets", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Ussuriets" },
    { title: "Russian destroyer Vsadnik", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Vsadnik" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Всадник»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Всадник»" },
    { title: "Всадник (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Всадник_(эсминец)" },
    { title: "Амурец (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Амурец_(эсминец)" }
  ],
  roster: "classes"
},
{
  id: "ru-okhotnik",
  name: "Okhotnik class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1", "ww2"],
  builder: "Crichton, Turku; Sandvik Yard, Helsinki",
  commissioned: "1906-07-03",
  last: "1907-09-27",
  fateText: "Okhotnik mined in 1917; Sibirsky Strelok served to 1957",
  text: "Four mine cruisers paid for by public gifts. They laid mines and fought in the Gulf of Riga. Sibirsky Strelok became the trials ship Konstruktor and escorted ships on Lake Ladoga in the siege of Leningrad.",
  carried: "Two 10.2 cm guns by 1914, three 45.7 cm torpedo tubes, 40 to 50 mines.",
  log: [
    { d: "1915-08-10", k: "d", t: "Two 15 cm shells from German cruisers hit Sibirsky Strelok off Utö. Nobody is killed.", one: true },
    { d: "1917-09-26", k: "f", t: "Okhotnik strikes a mine in the Gulf of Riga and sinks.", one: true },
    { d: "1941-11-04", k: "d", t: "Konstruktor is bombed on Lake Ladoga with evacuees aboard. Her bow is wrecked, but she is saved." },
    { d: "1942", to: "1944", k: "s", t: "Repaired, she escorts convoys on the lake.", one: true }
  ],
  losses: [
    { d: "1915-08-10", t: "Sibirsky Strelok hit by two shells", killed: "0", wounded: "not found", one: true },
    { d: "1917-09-26", t: "Okhotnik mined", killed: "52", wounded: "not found", note: "From one English Wikipedia page", one: true },
    { d: "1941-11-04", t: "Konstruktor bombed on Lake Ladoga", killed: "about 200", wounded: "not found", note: "Crew and people being evacuated. From one English Wikipedia page", one: true }
  ],
  photo: { src: "ships/ru-okhotnik.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Okhotnik1905-1917a.jpg", alt: "Photograph: Okhotnik", caption: "Okhotnik." },
  sources: [
    { title: "Okhotnik-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Okhotnik-class_destroyer" },
    { title: "Russian destroyer Okhotnik", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Okhotnik" },
    { title: "Russian destroyer General Kondratenko", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_General_Kondratenko" },
    { title: "Russian destroyer Pogranichnik", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Pogranichnik" },
    { title: "Russian destroyer Sibirsky Strelok", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Sibirsky_Strelok" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Охотник»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Охотник»" },
    { title: "Сибирский стрелок", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Сибирский_стрелок" },
    { title: "Конструктор", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Конструктор" },
    { title: "Пограничник (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Пограничник_(эсминец)" }
  ],
  roster: "classes"
},
{
  id: "ru-zverev",
  name: "Inzhener-mekhanik Zverev class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1"],
  builder: "Schichau, Elbing and Riga",
  commissioned: "1906",
  last: "1907",
  fateText: "Bditelny mined in 1917; the rest scrapped by 1930",
  text: "Ten destroyers of German design, first named after fish and then after heroes of the war with Japan.",
  carried: "Two 7.5 cm guns, three 45.7 cm torpedo tubes.",
  log: [
    { d: "1914", to: "1917", k: "s", t: "The class escorts, patrols and lays mines in the Baltic." },
    { d: "1917-11-27", k: "f", t: "Bditelny strikes a mine in the Åland Sea and sinks.", one: true },
    { d: "1918-04", k: "s", t: "The ships are brought from Helsinki to Kronstadt through the ice.", one: true }
  ],
  losses: [
    { d: "1917-11-27", t: "Bditelny mined", killed: "about 60", wounded: "not found", note: "60 from English Wikipedia. Russian Wikipedia: only ten men were saved", one: true }
  ],
  photo: { src: "ships/ru-zverev.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Bditelnyi1906-1917.jpg", alt: "Photograph: Bditelny", caption: "Bditelny." },
  sources: [
    { title: "Inzhener-mekhanik Zverev-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Inzhener-mekhanik_Zverev-class_destroyer" },
    { title: "Russian destroyer Bditelny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Bditelny" },
    { title: "Russian destroyer Inzhener-mekhanik Zverev", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Inzhener-mekhanik_Zverev" },
    { title: "Russian destroyer Boevoy (1905)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Boevoy_(1905)" },
    { title: "Russian destroyer Burny (1905)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Burny_(1905)" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Инженер-механик Зверев»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Инженер-механик_Зверев»" },
    { title: "Инженер-механик Зверев (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Инженер-механик_Зверев_(эсминец)" },
    { title: "Инженер-механик Дмитриев (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Инженер-механик_Дмитриев_(эсминец)" },
    { title: "Боевой (эсминец, 1906)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Боевой_(эсминец,_1906)" },
    { title: "Бурный (эсминец, 1906)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бурный_(эсминец,_1906)" },
    { title: "Внимательный (эсминец, 1906)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Внимательный_(эсминец,_1906)" },
    { title: "Бдительный (эсминец, 1906)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бдительный_(эсминец,_1906)" },
    { title: "Внушительный (эсминец, 1906)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Внушительный_(эсминец,_1906)" },
    { title: "Выносливый (эсминец, 1906)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Выносливый_(эсминец,_1906)" },
    { title: "Капитан Юрасовский (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Капитан_Юрасовский_(эсминец)" },
    { title: "Лейтенант Сергеев (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Лейтенант_Сергеев_(эсминец)" }
  ],
  roster: "classes"
},
{
  id: "ru-burakov",
  name: "Leytenant Burakov class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1"],
  builder: "French yards; Nevsky Works, Saint Petersburg",
  commissioned: "1905-12",
  last: "1906-09",
  fateText: "Three lost in the war; the rest scrapped by 1925",
  text: "Eleven destroyers of French design, built in haste during the war with Japan. Two were lost with every man in one winter gale.",
  carried: "Two 7.5 cm guns, two or three 45.7 cm torpedo tubes, mines.",
  log: [
    { d: "1914-12-12", k: "f", t: "Ispolnitelny and Letuchy, on the way to lay mines off Liepaja, ice up in a gale and are lost at the mouth of the Gulf of Finland. The wreck of Ispolnitelny was found in 2014." },
    { d: "1917-08-12", k: "f", t: "Leytenant Burakov strikes a mine off Ledsund in the Gulf of Bothnia." }
  ],
  losses: [
    { d: "1914-12-12", t: "Ispolnitelny lost", killed: "about 130", wounded: "0", note: "All aboard. The figure is from one English Wikipedia page and looks high for a ship of this size", one: true },
    { d: "1914-12-12", t: "Letuchy lost", killed: "65", wounded: "0", note: "All aboard", one: true },
    { d: "1917-08-12", t: "Leytenant Burakov mined", killed: "23", wounded: "not found", note: "From one English Wikipedia page", one: true }
  ],
  photo: { src: "ships/ru-burakov.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Metkiy1905-1925.jpg", alt: "Photograph: Metky", caption: "Metky." },
  sources: [
    { title: "Leytenant Burakov-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Leytenant_Burakov-class_destroyer" },
    { title: "Russian destroyer Leytenant Burakov (1905)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Leytenant_Burakov_(1905)" },
    { title: "Russian destroyer Ispolnitelny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Ispolnitelny" },
    { title: "Russian destroyer Letuchy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Letuchy" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Лейтенант Бураков»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Лейтенант_Бураков»" },
    { title: "Лейтенант Бураков (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Лейтенант_Бураков_(эсминец)" },
    { title: "Меткий (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Меткий_(эсминец)" },
    { title: "Молодецкий (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Молодецкий_(эсминец)" },
    { title: "Мощный (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Мощный_(эсминец)" },
    { title: "Искусный (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Искусный_(эсминец)" },
    { title: "Исполнительный (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Исполнительный_(эсминец)" },
    { title: "Крепкий (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Крепкий_(эсминец)" },
    { title: "Лёгкий (эсминец, 1905)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Лёгкий_(эсминец,_1905)" },
    { title: "Ловкий (эсминец, 1905)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Ловкий_(эсминец,_1905)" },
    { title: "Летучий (эсминец, 1905)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Летучий_(эсминец,_1905)" },
    { title: "Лихой (эсминец, 1905)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Лихой_(эсминец,_1905)" }
  ],
  roster: "classes"
},
{
  id: "ru-deyatelny",
  name: "Deyatelny class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1"],
  builder: "Nevsky Works, Saint Petersburg",
  commissioned: "1907-11-22",
  last: "1908-04-01",
  fateText: "Stroyny wrecked in 1917; the rest scrapped by 1925",
  text: "Eight destroyers of the Baltic Fleet, an improved form of the older Grozny class. Four went to the Caspian in the Civil War.",
  carried: "Two 7.5 cm guns, three 45.7 cm torpedo tubes.",
  log: [
    { d: "1917-08-28", k: "f", t: "Stroyny, steaming at 17 knots at night, runs aground in the Gulf of Riga. German aircraft bomb the wreck.", one: true }
  ],
  losses: [
    { d: "1917-08-28", t: "Stroyny wrecked and bombed", killed: "not found", wounded: "not found" }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-deyatelny.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Del'nyy1907-1917.jpg", alt: "Photograph: Delny", caption: "Delny." },
  sources: [
    { title: "Deyatelny-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Deyatelny-class_destroyer" },
    { title: "Russian destroyer Deyatelny (1907)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Deyatelny_(1907)" },
    { title: "Russian destroyer Delny (1907)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Delny_(1907)" },
    { title: "Russian destroyer Stroyny (1906)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Stroyny_(1906)" },
    { title: "Russian destroyer Silny (1905)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Silny_(1905)" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Деятельный»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Деятельный»" },
    { title: "Дельный (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Дельный_(эсминец)" },
    { title: "Деятельный (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Деятельный_(эсминец)" },
    { title: "Достойный (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Достойный_(эсминец)" },
    { title: "Разящий (эсминец, 1907)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Разящий_(эсминец,_1907)" },
    { title: "Сильный (эсминец, 1905)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Сильный_(эсминец,_1905)" },
    { title: "Сторожевой (эсминец, 1906)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Сторожевой_(эсминец,_1906)" },
    { title: "Стройный (эсминец, 1907)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Стройный_(эсминец,_1907)" }
  ],
  roster: "classes"
},
{
  id: "ru-tverdy",
  name: "Tverdy class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1"],
  builder: "Nevsky Works; assembled at Vladivostok",
  fateText: "Scrapped between 1923 and 1927",
  text: "Five small destroyers of the Siberian Flotilla, sent to Vladivostok in parts.",
  carried: "Two 7.5 cm guns, two 38.1 cm torpedo tubes.",
  log: [
    { d: "1917-12-12", k: "s", t: "The ships join the Red Siberian Flotilla. Japanese forces take them in 1918.", one: true },
    { d: "1922-11", k: "s", t: "Tverdy and Tochny return to service as Lazo and Potapenko.", one: true }
  ],
  losses: [
    { d: "1914", t: "Whole class, 1914 to 1922", killed: "none found", wounded: "not found", note: "No loss of life is mentioned in the histories used", one: true }
  ],
  sources: [
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Эскадренные миноносцы типа «Твёрдый»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Твёрдый»" },
    { title: "Твёрдый (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Твёрдый_(миноносец)" },
    { title: "Точный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Точный_(миноносец)" },
    { title: "Тревожный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Тревожный_(миноносец)" },
    { title: "Инженер-механик Анастасов (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Инженер-механик_Анастасов_(миноносец)" },
    { title: "Лейтенант Малеев (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Лейтенант_Малеев_(миноносец)" }
  ],
  roster: "classes"
},
{
  id: "ru-pushchin",
  name: "Leytenant Pushchin class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1"],
  builder: "Lazarev Admiralty, Sevastopol; Nikolayev",
  commissioned: "1903",
  last: "1907-08",
  fateText: "Two mined in 1916; one foundered in 1920; the rest scrapped",
  text: "Nine small destroyers of the Black Sea Fleet, also called the Zavidny class. On the first day of the war with Turkey three of them charged the battlecruiser Goeben to save a minelayer.",
  carried: "One or two 7.5 cm guns, two 38.1 cm torpedo tubes, mines.",
  log: [
    { d: "1914-10-29", k: "b", t: "Leytenant Pushchin, Zhivuchy and Zharky attack the Goeben off Sevastopol to protect the minelayer Prut. Three 15 cm shells hit Leytenant Pushchin, which gets home.", one: true },
    { d: "1916-03-22", k: "f", t: "Leytenant Pushchin strikes a mine off Varna and sinks.", one: true },
    { d: "1916-04-25", k: "f", t: "Zhivuchy strikes a mine laid by the submarine UC-15 off Sevastopol and breaks in two.", one: true },
    { d: "1920-11-15", k: "f", t: "Zhivoy, crowded with refugees from the Crimea, disappears in a storm in the Black Sea.", one: true }
  ],
  losses: [
    { d: "1914-10-29", t: "Leytenant Pushchin hit by the Goeben", killed: "7", wounded: "not found", note: "Five killed and two missing", one: true },
    { d: "1916-03-22", t: "Leytenant Pushchin mined", killed: "56", wounded: "not found", note: "From one English Wikipedia page", one: true },
    { d: "1916-04-25", t: "Zhivuchy mined", killed: "48", wounded: "not found", note: "From one English Wikipedia page", one: true },
    { d: "1920-11-15", t: "Zhivoy lost with refugees", killed: "about 250", wounded: "not found", note: "Crew and refugees", one: true }
  ],
  doubt: ["The sources give a different date or end for 2 ships. The list of ships shows both."],
  sources: [
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Battle of Cape Sarych", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battle_of_Cape_Sarych" },
    { title: "Эскадренные миноносцы типа «Лейтенант Пущин»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Лейтенант_Пущин»" },
    { title: "Прут (минный заградитель)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Прут_(минный_заградитель)" },
    { title: "Завидный (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Завидный_(эсминец)" },
    { title: "Заветный (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Заветный_(эсминец)" },
    { title: "Жуткий (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Жуткий_(эсминец)" },
    { title: "Жаркий (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Жаркий_(эсминец)" },
    { title: "Живучий (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Живучий_(эсминец)" }
  ],
  roster: "classes"
},
{
  id: "ru-sokol-1895",
  name: "Sokol class",
  navy: "ru",
  type: "destroyer",
  war: ["ww1"],
  builder: "Nevsky and Izhora Works, Saint Petersburg; Yarrow; Crichton",
  commissioned: "1895",
  last: "1904",
  fateText: "Two scuttled in 1918; most scrapped by 1925",
  text: "The first Russian destroyers, 27 in all. Those lost in the war with Japan are left out here. The survivors served as minesweepers in the Baltic and as escorts in the Black Sea and at Vladivostok.",
  carried: "One 7.5 cm gun, three 47 mm guns, two 38.1 cm torpedo tubes.",
  log: [
    { d: "1916-03-22", k: "b", t: "Strogy, with two transports off the Turkish coast, rams the conning tower of the German submarine U-33 but cannot sink her.", one: true },
    { d: "1918-06-18", k: "f", t: "Smetlivy and Stremitelny are scuttled at Novorossiysk." },
    { d: "1918-08", to: "1918-10", k: "b", t: "Retivy, Prytky, Prochny and Porazhayushchy, brought by river to the Volga, fight for Kazan and on the Kama." },
    { d: "1925-10-04", k: "f", t: "Prozorlivy, by now a Finnish ship, is lost with all hands in a storm in the Gulf of Bothnia." }
  ],
  losses: [
    { d: "1914", t: "Russian service, 1914 to 1922", killed: "none found", wounded: "not found", note: "No loss of life is mentioned in the histories used", one: true },
    { d: "1925-10-04", t: "Prozorlivy lost under the Finnish flag", killed: "all aboard", wounded: "0", note: "Number not found", one: true }
  ],
  photo: { src: "ships/ru-sokol-1895.jpg", credit: "Cassier's Magazine, 1897", url: "https://commons.wikimedia.org/wiki/File:Sokol_(ship,_1895)_-_Cassier's_1897-11.png", alt: "Photograph: Sokol in 1895", caption: "Sokol in 1895." },
  sources: [
    { title: "Russian destroyer Sokol (1895)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_destroyer_Sokol_(1895)" },
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "Миноносцы типа «Сокол»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Миноносцы_типа_«Сокол»" },
    { title: "Прыткий (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Прыткий_(миноносец)" },
    { title: "Прочный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Прочный_(миноносец)" },
    { title: "Послушный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Послушный_(миноносец)" },
    { title: "Поражающий (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Поражающий_(миноносец)" },
    { title: "Прозорливый (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Прозорливый_(миноносец)" },
    { title: "Резвый (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Резвый_(миноносец)" },
    { title: "Ретивый (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Ретивый_(миноносец)" },
    { title: "Подвижный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Подвижный_(миноносец)" },
    { title: "Рьяный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Рьяный_(миноносец)" },
    { title: "Пылкий (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Пылкий_(миноносец)" },
    { title: "Пронзительный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Пронзительный_(миноносец)" },
    { title: "Сметливый (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Сметливый_(миноносец)" },
    { title: "Стремительный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Стремительный_(миноносец)" },
    { title: "Строгий (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Строгий_(миноносец)" },
    { title: "Свирепый (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Свирепый_(миноносец)" },
    { title: "Сердитый (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Сердитый_(миноносец)" },
    { title: "Скорый (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Скорый_(миноносец)" },
    { title: "Смелый (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Смелый_(миноносец)" },
    { title: "Статный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Статный_(миноносец)" }
  ],
  roster: "classes"
},
{
  id: "ru-early-destroyers",
  name: "Kit, Forel, Buiny and Grozny classes",
  navy: "ru",
  type: "destroyer",
  war: ["ww1"],
  builder: "Schichau, Elbing; Normand and La Seyne; Nevsky Works, Saint Petersburg",
  commissioned: "1900-06-30",
  last: "1902-09-19",
  fateText: "Most scrapped by 1925; one seized by Britain",
  text: "Ten survivors of four classes that fought Japan in 1904 and 1905. Most stayed at Vladivostok. Two sailed to the Arctic in 1916, where Grozovoy sank a German submarine.",
  carried: "One 7.5 cm gun, five 47 mm guns, two or three torpedo tubes.",
  log: [
    { d: "1916-01", to: "1916-11", k: "s", t: "Vlastny and Grozovoy sail from Vladivostok to Arkhangelsk.", one: true },
    { d: "1916-11-02", k: "b", t: "Grozovoy finds the German submarine U-56 near Vardø while escorting ships, hits her four times and sinks her with all 35 men." },
    { d: "1917-12-12", k: "s", t: "The Vladivostok ships join the Red Siberian Flotilla. Japanese forces take them in 1918.", one: true }
  ],
  losses: [
    { d: "1914", t: "The ten destroyers, 1914 to 1922", killed: "none found", wounded: "not found", note: "No loss of life is mentioned in the histories used", one: true },
    { d: "1916-11-02", t: "German submarine U-56, sunk by Grozovoy", killed: "35", wounded: "0", note: "All aboard", one: true }
  ],
  sources: [
    { title: "List of destroyers of the Imperial Russian Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_destroyers_of_the_Imperial_Russian_Navy" },
    { title: "SM U-56", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SM_U-56" },
    { title: "Миноносцы типа «Буйный»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Миноносцы_типа_«Буйный»" },
    { title: "Миноносцы типа «Кит»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Миноносцы_типа_«Кит»" },
    { title: "Миноносцы типа «Форель»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Миноносцы_типа_«Форель»" },
    { title: "Миноносцы типа «Грозный»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Миноносцы_типа_«Грозный»" },
    { title: "Беспощадный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Беспощадный_(миноносец)" },
    { title: "Бесстрашный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бесстрашный_(миноносец)" },
    { title: "Бесшумный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бесшумный_(миноносец)" },
    { title: "Властный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Властный_(миноносец)" },
    { title: "Грозовой (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Грозовой_(миноносец)" },
    { title: "Бойкий (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бойкий_(миноносец)" },
    { title: "Бравый (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бравый_(миноносец)" },
    { title: "Бодрый (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бодрый_(миноносец)" },
    { title: "Видный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Видный_(миноносец)" },
    { title: "Грозный (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Грозный_(миноносец)" },
    { title: "Громящий (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Громящий_(миноносец)" }
  ],
  roster: "classes"
},
{
  id: "ru-leningrad",
  name: "Leningrad class",
  navy: "ru",
  type: "destroyer",
  war: ["ww2"],
  builder: "Zhdanov Yard, Leningrad; Marti Yard, Nikolayev; Komsomolsk",
  commissioned: "1936-12-05",
  last: "1940-12-11",
  fateText: "Moskva lost in 1941, Kharkov in 1943; four survived",
  text: "Six large flotilla leaders, the first big surface warships designed in the Soviet Union. Two each served in the Baltic, the Black Sea and the Pacific. Baku came to the Arctic in 1942 through the ice of the Northern Sea Route.",
  carried: "Five 13 cm guns, two 7.6 cm and several smaller anti-aircraft guns, eight 53.3 cm torpedo tubes.",
  log: [
    { d: "1941-06-26", k: "f", t: "Moskva shells Constanta with Kharkov, strikes a mine as she turns away, breaks in two and sinks." },
    { d: "1941-09-23", k: "f", t: "Bombs sink Minsk in shallow water at Kronstadt." },
    { d: "1941-11-12", k: "d", t: "Leningrad strikes a mine on the way to Hanko and turns back.", one: true },
    { d: "1942-05-14", k: "d", t: "Shells bursting close to Leningrad wound four men." },
    { d: "1943-06-22", k: "r", t: "Minsk, raised in 1942, is back in service." },
    { d: "1943-10-06", k: "f", t: "Dive bombers sink Kharkov and the destroyers Besposhchadny and Sposobny south of the Crimea. Stalin then forbids large ships to sail without his leave." }
  ],
  losses: [
    { d: "1941-06-26", t: "Moskva mined off Constanta", killed: "more than 200", wounded: "not found", note: "69 were taken prisoner", one: true },
    { d: "1941-09-23", t: "Minsk bombed", killed: "not found", wounded: "not found" },
    { d: "1942-05-14", t: "Leningrad shelled", killed: "0", wounded: "4", one: true },
    { d: "1943-10-06", t: "Kharkov, Besposhchadny and Sposobny", killed: "about 716", wounded: "not found", note: "Of 903 aboard the three ships, 187 were saved", one: true }
  ],
  photo: { src: "ships/ru-leningrad.jpg", credit: "US National Archives 80-G-176369", url: "https://commons.wikimedia.org/wiki/File:Leningrad-class_DD_1944_80-G-176369.jpg", alt: "Photograph: A ship of the class, June 1944", caption: "A ship of the class, June 1944." },
  sources: [
    { title: "Leningrad-class destroyer leader", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Leningrad-class_destroyer_leader" },
    { title: "Soviet destroyer Moskva", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Moskva" },
    { title: "Soviet destroyer Kharkov", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Kharkov" },
    { title: "Soviet destroyer Leningrad", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Leningrad" },
    { title: "Soviet destroyer Minsk", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Minsk" },
    { title: "Soviet destroyer Baku", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Baku" },
    { title: "Soviet destroyer Tbilisi", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Tbilisi" },
    { title: "Ленинград (лидер эскадренных миноносцев)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Ленинград_(лидер_эскадренных_миноносцев)" },
    { title: "Харьков (лидер эскадренных миноносцев)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Харьков_(лидер_эскадренных_миноносцев)" },
    { title: "Москва (лидер эскадренных миноносцев)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Москва_(лидер_эскадренных_миноносцев)" },
    { title: "Минск (лидер эскадренных миноносцев)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Минск_(лидер_эскадренных_миноносцев)" },
    { title: "Баку (лидер эскадренных миноносцев)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Баку_(лидер_эскадренных_миноносцев)" },
    { title: "Тбилиси (лидер эскадренных миноносцев)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Тбилиси_(лидер_эскадренных_миноносцев)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-tashkent",
  name: "Tashkent",
  navy: "ru",
  type: "destroyer",
  war: ["ww2"],
  builder: "OTO, Livorno, Italy",
  commissioned: "1939-10-22",
  fateText: "Bombed at Novorossiysk, 2 July 1942",
  text: "A fast flotilla leader built in Italy, painted light blue and nicknamed the Blue Cruiser. She was the last large ship to reach besieged Sevastopol and to leave it.",
  carried: "Six 13 cm guns, six 3.7 cm anti-aircraft guns, nine 53.3 cm torpedo tubes.",
  log: [
    { d: "1941-08-30", k: "d", t: "A bomb tears her stern open off Odessa. Repairs last until November." },
    { d: "1942-06-26", to: "1942-06-27", k: "b", t: "She is the last large ship to break through to besieged Sevastopol. Aircraft attack her for hours on the way back, and she reaches Novorossiysk badly damaged, full of wounded and civilians." },
    { d: "1942-07-02", k: "f", t: "Bombs sink her at her berth in Novorossiysk." }
  ],
  losses: [
    { d: "1941-08-30", t: "Bombed off Odessa", killed: "not found", wounded: "not found" },
    { d: "1942-07-02", t: "Bombed at Novorossiysk", killed: "not found", wounded: "not found" }
  ],
  photo: { src: "ships/ru-tashkent.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Tashkent1937.jpg", alt: "Photograph: Tashkent in 1937", caption: "Tashkent in 1937." },
  sources: [
    { title: "Tashkent-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Tashkent-class_destroyer" },
    { title: "Ташкент (лидер эскадренных миноносцев)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Ташкент_(лидер_эскадренных_миноносцев)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-gnevny",
  name: "Gnevny class",
  navy: "ru",
  type: "destroyer",
  war: ["ww2"],
  builder: "Yards at Leningrad, Nikolayev and Vladivostok",
  commissioned: "1938-08-28",
  last: "1942-11-29",
  fateText: "Eleven lost in the war, one of them repaired; one wrecked in 1938",
  text: "The standard Soviet destroyer, also called Project 7, built with Italian advice. They were fast and well armed, but their hulls were weak in heavy seas. Thirty were built or begun.",
  carried: "Four 13 cm guns, two 7.6 cm and two 4.5 cm anti-aircraft guns, six 53.3 cm torpedo tubes, 60 to 96 mines.",
  log: [
    { d: "1938-11", k: "f", t: "Reshitelny, unfinished and in tow to Vladivostok, is wrecked in a storm." },
    { d: "1941-06-23", k: "d", t: "Gnevny loses her bow to a German mine at the mouth of the Gulf of Finland. German aircraft sink the wreck three days later." },
    { d: "1941-07-01", k: "f", t: "Bystry strikes a mine in Sevastopol harbor." },
    { d: "1941-07-20", k: "f", t: "Bombs sink Stremitelny in the Kola Inlet." },
    { d: "1941-09-21", k: "f", t: "Steregushchy is bombed near Kronstadt. She is raised in 1944." },
    { d: "1941-11-04", k: "f", t: "Smetlivy strikes three mines on the way back from Hanko with troops aboard." },
    { d: "1941-11-14", k: "f", t: "Gordy is mined on the way to Hanko. Her captain, Yefet, stays aboard and is lost." },
    { d: "1942-03-29", to: "1942-03-30", k: "b", t: "Gremyashchy and Sokrushitelny escort convoy PQ 13 and drive off the German destroyer Z26 and a submarine." },
    { d: "1942-06-26", k: "f", t: "Bezuprechny, bringing troops to Sevastopol, is bombed and breaks in two. Three men live." },
    { d: "1942-07-02", k: "f", t: "Bditelny is bombed at Novorossiysk." },
    { d: "1942-11-20", to: "1942-11-22", k: "f", t: "A storm in the Barents Sea breaks Sokrushitelny's stern off. Four other destroyers take off most of the crew before she sinks." },
    { d: "1943-10-06", k: "f", t: "Besposhchadny is bombed and sunk south of the Crimea." },
    { d: "1945-01-23", k: "d", t: "Submarine U-293 torpedoes Razyaryonny. She is towed home." }
  ],
  losses: [
    { d: "1938-11", t: "Reshitelny wrecked", killed: "1", wounded: "not found", one: true },
    { d: "1941", t: "Razumny in action, 1941 to 1945", killed: "1", wounded: "3", one: true },
    { d: "1941-06-23", t: "Gnevny mined", killed: "20", wounded: "23", one: true },
    { d: "1941-07-01", t: "Bystry mined", killed: "24", wounded: "81", one: true },
    { d: "1941-07-20", t: "Stremitelny bombed", killed: "111 or 121", wounded: "not found", note: "111 from Russian Wikipedia", one: true },
    { d: "1941-09-21", t: "Steregushchy bombed", killed: "not found", wounded: "not found" },
    { d: "1941-11-04", t: "Smetlivy mined", killed: "not found", wounded: "not found", note: "About 80 of the crew and 270 soldiers were saved" },
    { d: "1941-11-14", t: "Gordy mined", killed: "not found", wounded: "not found", note: "Russian Wikipedia: 76 picked up and 12 reached shore in a boat" },
    { d: "1942-06-26", t: "Bezuprechny bombed", killed: "about 550 to 640", wounded: "0", note: "English Wikipedia: some 300 crew, 320 soldiers and 16 medical staff aboard, three rescued", one: true },
    { d: "1942-07-02", t: "Bditelny bombed", killed: "not found", wounded: "not found" },
    { d: "1942-07-16", t: "Bodry bombed at Poti", killed: "4", wounded: "49", note: "Another hit during the war killed 10 and wounded 16", one: true },
    { d: "1942-11-20", t: "Sokrushitelny lost in a storm", killed: "35", wounded: "not found", note: "191 were saved", one: true },
    { d: "1943-10-06", t: "Besposhchadny bombed", killed: "part of about 716", wounded: "not found", note: "41 or 53 of her men were saved", one: true },
    { d: "1945-01-23", t: "Razyaryonny torpedoed", killed: "38", wounded: "17", note: "Another count: 39 killed", one: true }
  ],
  doubt: ["The sources give a different date or end for 4 ships. The list of ships shows both."],
  photo: { src: "ships/ru-gnevny.jpg", credit: "British naval photographer, A 22471", url: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Razumny_A_22471.jpg", alt: "Photograph: Razumny from the air, March 1944", caption: "Razumny from the air, March 1944." },
  sources: [
    { title: "Gnevny-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Gnevny-class_destroyer" },
    { title: "Эскадренные миноносцы проекта 7", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_проекта_7" },
    { title: "Soviet destroyer Bodry", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Bodry" },
    { title: "Бодрый (эсминец, 1936)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бодрый_(эсминец,_1936)" },
    { title: "Soviet destroyer Bystry (1936)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Bystry_(1936)" },
    { title: "Быстрый (эсминец, 1936)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Быстрый_(эсминец,_1936)" },
    { title: "Soviet destroyer Bezuprechny (1937)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Bezuprechny_(1937)" },
    { title: "Безупречный (эсминец, 1937)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Безупречный_(эсминец,_1937)" },
    { title: "Soviet destroyer Bditelny (1937)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Bditelny_(1937)" },
    { title: "Бдительный (эсминец, 1937)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бдительный_(эсминец,_1937)" },
    { title: "Soviet destroyer Boyky (1936)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Boyky_(1936)" },
    { title: "Бойкий (эсминец, 1936)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бойкий_(эсминец,_1936)" },
    { title: "Soviet destroyer Besposhchadny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Besposhchadny" },
    { title: "Беспощадный (эсминец, 1936)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Беспощадный_(эсминец,_1936)" },
    { title: "Soviet destroyer Gnevny (1936)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Gnevny_(1936)" },
    { title: "Soviet destroyer Gordy (1937)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Gordy_(1937)" },
    { title: "Гордый (эсминец, 1937)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Гордый_(эсминец,_1937)" },
    { title: "Soviet destroyer Gromky", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Gromky" },
    { title: "Soviet destroyer Grozny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Grozny" },
    { title: "Soviet destroyer Gremyashchy (1937)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Gremyashchy_(1937)" },
    { title: "Гремящий (эсминец, 1937)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Гремящий_(эсминец,_1937)" },
    { title: "Soviet destroyer Grozyashchy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Grozyashchy" },
    { title: "Soviet destroyer Sokrushitelny (1937)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Sokrushitelny_(1937)" },
    { title: "Сокрушительный (эсминец, 1937)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Сокрушительный_(эсминец,_1937)" },
    { title: "Soviet destroyer Smetlivy (1937)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Smetlivy_(1937)" },
    { title: "Soviet destroyer Steregushchy (1938)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Steregushchy_(1938)" },
    { title: "Стерегущий (эсминец, 1938)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Стерегущий_(эсминец,_1938)" },
    { title: "Soviet destroyer Stremitelny (1937)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Stremitelny_(1937)" },
    { title: "Решительный (эсминец, 1937)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Решительный_(эсминец,_1937)" },
    { title: "Soviet destroyer Rezvy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Rezvy" },
    { title: "Soviet destroyer Ryany", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Ryany" },
    { title: "Soviet destroyer Rastoropny (1938)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Rastoropny_(1938)" },
    { title: "Soviet destroyer Redky", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Redky" },
    { title: "Soviet destroyer Razyashchy (1938)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Razyashchy_(1938)" },
    { title: "Soviet destroyer Reshitelny (1940)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Reshitelny_(1940)" },
    { title: "Soviet destroyer Retivy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Retivy" },
    { title: "Soviet destroyer Revnostny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Revnostny" },
    { title: "Soviet destroyer Razyaryonny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Razyaryonny" },
    { title: "Soviet destroyer Razumny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Razumny" },
    { title: "Разумный (эсминец, 1939)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Разумный_(эсминец,_1939)" },
    { title: "Soviet destroyer Rekordny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Rekordny" },
    { title: "Soviet destroyer Rezky", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Rezky" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-storozhevoy",
  name: "Storozhevoy class",
  navy: "ru",
  type: "destroyer",
  war: ["ww2"],
  builder: "Yards at Leningrad and Nikolayev",
  commissioned: "1940-10-06",
  last: "1942-01-02",
  fateText: "Nine of 18 lost between 1941 and 1943",
  text: "An improved Gnevny class, also called Project 7U, with the engine and boiler rooms arranged so that one hit could not stop the ship. Most entered service in the weeks around the German attack.",
  carried: "Four 13 cm guns, two 7.6 cm and three 4.5 cm anti-aircraft guns, six 53.3 cm torpedo tubes, 60 mines.",
  log: [
    { d: "1941-06-27", k: "d", t: "A German torpedo boat blows Storozhevoy's bow off. She gets a new one, taken from an unfinished destroyer." },
    { d: "1941-07-19", k: "f", t: "Serdity is bombed and burns out in the Moon Sound." },
    { d: "1941-07-27", k: "f", t: "The motor torpedo boat S 54 torpedoes Smely off the coast of Latvia. She cannot be towed and is sunk by her own side." },
    { d: "1941-08-23", k: "f", t: "Statny, mined on 18 August, breaks up in a storm in the Moon Sound." },
    { d: "1941-08-28", k: "f", t: "Skory is mined in the evacuation of Tallinn." },
    { d: "1941-11-13", k: "f", t: "Surovy is mined on the way to Hanko and scuttled." },
    { d: "1942-03-06", to: "1942-03-08", k: "f", t: "Smyshlyony runs onto a Soviet mine off Kerch and sinks in a storm two days later. Two men live." },
    { d: "1942-06-10", k: "f", t: "Svobodny is bombed and burns out at Sevastopol. The unfinished Sovershenny is wrecked there too." },
    { d: "1943-10-06", k: "f", t: "Sposobny is bombed and sunk south of the Crimea while saving the crews of two other ships." }
  ],
  losses: [
    { d: "1941", t: "Svirepy, two hits, 1941 to 1942", killed: "7", wounded: "9", one: true },
    { d: "1941-06-27", t: "Storozhevoy torpedoed", killed: "85", wounded: "not found", note: "Her captain, Lomakin, among them", one: true },
    { d: "1941-07", t: "Strashny mined", killed: "7", wounded: "22", one: true },
    { d: "1941-07-19", t: "Serdity bombed", killed: "35", wounded: "30 or more", one: true },
    { d: "1941-07-27", t: "Smely torpedoed", killed: "20", wounded: "30", one: true },
    { d: "1941-08-23", t: "Statny lost", killed: "not found", wounded: "not found" },
    { d: "1941-08-28", t: "Skory mined", killed: "57", wounded: "not found", note: "Crew only; passengers also died", one: true },
    { d: "1941-11", t: "Strogy shelled", killed: "1", wounded: "2", one: true },
    { d: "1941-11", t: "Soobrazitelny, boiler accident", killed: "5", wounded: "not found", note: "Died of burns", one: true },
    { d: "1941-11-13", t: "Surovy mined", killed: "not found", wounded: "not found" },
    { d: "1942-01-08", t: "Sposobny mined", killed: "106", wounded: "not found", note: "20 crew and 86 soldiers", one: true },
    { d: "1942-03-08", t: "Smyshlyony lost", killed: "nearly all", wounded: "not found", note: "With her captain, Shegula-Tikhomirov", one: true },
    { d: "1942-04-10", t: "Sposobny bombed", killed: "34 or 41", wounded: "45 or 67", one: true },
    { d: "1942-06-10", t: "Svobodny bombed", killed: "67", wounded: "not found", one: true },
    { d: "1943-05-01", t: "Slavny shelled", killed: "7", wounded: "3", one: true },
    { d: "1943-10-06", t: "Sposobny bombed", killed: "part of about 716", wounded: "not found", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-storozhevoy.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Unidentified_Project_7U_in_the_Black_Sea.jpg", alt: "Photograph: A ship of the class in the Black Sea before November 1943", caption: "A ship of the class in the Black Sea before November 1943." },
  sources: [
    { title: "Storozhevoy-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Storozhevoy-class_destroyer" },
    { title: "Эскадренные миноносцы проекта 7-У", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_проекта_7-У" },
    { title: "Soviet destroyer Storozhevoy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Storozhevoy" },
    { title: "Сторожевой (эсминец, 1938)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Сторожевой_(эсминец,_1938)" },
    { title: "Soviet destroyer Silny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Silny" },
    { title: "Soviet destroyer Serdity (1940)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Serdity_(1940)" },
    { title: "Soviet destroyer Slavny (1939)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Slavny_(1939)" },
    { title: "Soviet destroyer Smely (1939)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Smely_(1939)" },
    { title: "Soviet destroyer Stoyky (1938)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Stoyky_(1938)" },
    { title: "Soviet destroyer Strashny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Strashny" },
    { title: "Soviet destroyer Surovy (1940)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Surovy_(1940)" },
    { title: "Soviet destroyer Skory (1939)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Skory_(1939)" },
    { title: "Soviet destroyer Statny (1939)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Statny_(1939)" },
    { title: "Soviet destroyer Strogy (1939)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Strogy_(1939)" },
    { title: "Soviet destroyer Stroyny (1940)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Stroyny_(1940)" },
    { title: "Soviet destroyer Svirepy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Svirepy" },
    { title: "Soviet destroyer Smyshlyony (1940)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Smyshlyony_(1940)" },
    { title: "Смышлёный (эсминец, 1939)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Смышлёный_(эсминец,_1939)" },
    { title: "Soviet destroyer Soobrazitelny (1940)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Soobrazitelny_(1940)" },
    { title: "Сообразительный (эсминец, 1939)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Сообразительный_(эсминец,_1939)" },
    { title: "Soviet destroyer Sposobny (1940)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Sposobny_(1940)" },
    { title: "Способный (эсминец, 1939)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Способный_(эсминец,_1939)" },
    { title: "Soviet destroyer Sovershenny (1940)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Sovershenny_(1940)" },
    { title: "Совершенный (эсминец, 1939)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Совершенный_(эсминец,_1939)" },
    { title: "Soviet destroyer Svobodny (1940)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Svobodny_(1940)" },
    { title: "Свободный (эсминец, 1939)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Свободный_(эсминец,_1939)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-opytny",
  name: "Opytny and Ognevoy",
  navy: "ru",
  type: "destroyer",
  war: ["ww2"],
  builder: "Zhdanov Yard, Leningrad; 61 Communards Yard, Nikolayev",
  commissioned: "1941-09-11",
  last: "1945-03-22",
  fateText: "Both survived the war",
  text: "Two single ships. Opytny was an experiment with new boilers that never worked well. She served as a floating battery at Leningrad. Ognevoy was the first of a new class, begun in 1939 and finished in 1945. Her sisters came after the war.",
  carried: "Opytny: three 13 cm guns, eight 53.3 cm torpedo tubes. Ognevoy: four 13 cm guns, six torpedo tubes.",
  log: [
    { d: "1941-08", k: "s", t: "Ognevoy, unfinished, is towed from Nikolayev as the Germans come close. She is completed in Georgia.", one: true },
    { d: "1941-09", to: "1944-01", k: "b", t: "Opytny fires on German positions around Leningrad from a berth on the Neva." },
    { d: "1945-03-22", k: "s", t: "Ognevoy enters service." }
  ],
  losses: [
    { d: "1941", t: "Both ships, 1941 to 1945", killed: "none found", wounded: "not found", note: "No loss of life is mentioned in the histories used", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  sources: [
    { title: "Soviet destroyer Opytny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Opytny" },
    { title: "Ognevoy-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Ognevoy-class_destroyer" },
    { title: "Опытный (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Опытный_(эсминец)" },
    { title: "Огневой (эсминец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Огневой_(эсминец)" }
  ],
  roster: "classes"
},
{
  id: "ru-lend-lease-destroyers",
  name: "Zharky class (American Town class)",
  navy: "ru",
  type: "destroyer",
  war: ["ww2"],
  builder: "American yards, 1918 to 1920",
  commissioned: "1944-07-16",
  last: "1944-08-26",
  fateText: "Deyatelny lost in 1945; the rest returned to Britain",
  text: "Nine old American destroyers. Britain had received them in 1940 and lent them to the Soviet Northern Fleet in 1944, in place of a share of the captured Italian fleet. One was used only for spare parts, by Western accounts.",
  carried: "Varied: one to three 10.2 cm guns, three 53.3 cm torpedo tubes, many depth charges.",
  log: [
    { d: "1944-07-16", k: "s", t: "Britain hands over the first of the ships." },
    { d: "1944-08-24", k: "s", t: "The group reaches the Kola Inlet with a convoy." },
    { d: "1945-01-16", k: "f", t: "Deyatelny, escorting a convoy to the White Sea, blows up. Submarine U-956 may have torpedoed her, or her own depth charges went off." }
  ],
  losses: [
    { d: "1945-01-16", t: "Deyatelny lost", killed: "117", wounded: "not found", note: "Of 124 aboard. No higher count was found", one: true }
  ],
  doubt: ["The sources give a different date or end for 9 ships. The list of ships shows both."],
  photo: { src: "ships/ru-lend-lease-destroyers.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Zharkiy1944-1949a.jpg", alt: "Photograph: Zharky, the former HMS Brighton", caption: "Zharky, the former HMS Brighton." },
  sources: [
    { title: "USS Herndon (DD-198)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Herndon_(DD-198)" },
    { title: "USS Cowell (DD-167)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Cowell_(DD-167)" },
    { title: "USS Fairfax (DD-93)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Fairfax_(DD-93)" },
    { title: "USS Maddox (DD-168)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Maddox_(DD-168)" },
    { title: "USS Foote (DD-169)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Foote_(DD-169)" },
    { title: "USS Thomas (DD-182)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Thomas_(DD-182)" },
    { title: "USS Yarnall (DD-143)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Yarnall_(DD-143)" },
    { title: "USS Crowninshield", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Crowninshield" },
    { title: "USS Twiggs (DD-127)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/USS_Twiggs_(DD-127)" },
    { title: "Soviet destroyer Dejatelny", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_destroyer_Dejatelny" },
    { title: "USS Herndon (DD-198)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/USS_Herndon_(DD-198)" },
    { title: "USS Cowell (DD-167)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/USS_Cowell_(DD-167)" },
    { title: "USS Fairfax (DD-93)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/USS_Fairfax_(DD-93)" },
    { title: "USS Maddox (DD-168)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/USS_Maddox_(DD-168)" },
    { title: "USS Crowninshield (DD-134)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/USS_Crowninshield_(DD-134)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-romanian-destroyers",
  name: "Captured Romanian warships",
  navy: "ru",
  type: "destroyer",
  war: ["ww2"],
  builder: "Pattison, Naples; Galati and others",
  commissioned: "1944-09-14",
  fateText: "Seized in 1944, most returned by 1951",
  text: "When Romania changed sides in August 1944 the Soviet navy took over its fleet at Constanta. The four destroyers and the minelayer Amiral Murgescu then served under Soviet names.",
  carried: "Destroyers: five 12 cm guns and six 53.3 cm torpedo tubes, or four 12 cm guns and four 45 cm tubes.",
  log: [
    { d: "1944-08-29", k: "s", t: "Soviet troops take the ships at Constanta.", one: true },
    { d: "1944-09-14", k: "s", t: "The two newest destroyers join the Black Sea Fleet as Likhoy and Letuchy." },
    { d: "1951", k: "s", t: "Likhoy and Letuchy go back to Romania." }
  ],
  losses: [
    { d: "1944", t: "Under the Soviet flag, 1944 to 1945", killed: "none found", wounded: "not found", one: true }
  ],
  doubt: ["The sources give a different date or end for 5 ships. The list of ships shows both."],
  photo: { src: "ships/ru-romanian-destroyers.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:RegeleFerdinand1935.jpg", alt: "Photograph: Regele Ferdinand, later Likhoi, under the Romanian flag", caption: "Regele Ferdinand, later Likhoi, under the Romanian flag." },
  sources: [
    { title: "Regele Ferdinand-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Regele_Ferdinand-class_destroyer" },
    { title: "Vifor-class destroyer", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Vifor-class_destroyer" },
    { title: "NMS Mărăști", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/NMS_M%C4%83r%C4%83%C8%99ti" },
    { title: "NMS Mărășești", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/NMS_M%C4%83r%C4%83%C8%99e%C8%99ti" },
    { title: "NMS Amiral Murgescu", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/NMS_Amiral_Murgescu" },
    { title: "Эскадренные миноносцы типа «Реджеле Фердинанд»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_миноносцы_типа_«Реджеле_Фердинанд»" },
    { title: "Амирал Мурджеску (минный заградитель)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Амирал_Мурджеску_(минный_заградитель)" }
  ],
  roster: "classes"
},
{
  id: "ru-uragan",
  name: "Uragan class",
  navy: "ru",
  type: "escort",
  war: ["ww2"],
  builder: "Zhdanov Yard, Leningrad; Marti Yard, Nikolayev; Vladivostok",
  commissioned: "1931-09-12",
  last: "1938-09-25",
  fateText: "Four lost for good; four more sunk and raised",
  text: "Eighteen guard ships, the first surface warships built in the Soviet Union, all named after bad weather. Sailors called them the bad weather division. They served in all four fleets.",
  carried: "Two 10.2 cm guns, two to four 4.5 cm guns, three 45 cm torpedo tubes, depth charges, up to 48 mines.",
  log: [
    { d: "1941-08-28", k: "f", t: "Tsiklon and Sneg strike mines and sink in the evacuation of Tallinn.", one: true },
    { d: "1941-09-21", to: "1941-09-23", k: "d", t: "Bombs sink Vikhr and damage others of the class at Kronstadt.", one: true },
    { d: "1942-08-24", k: "f", t: "Burya is mined off Hogland." },
    { d: "1942-09-01", k: "d", t: "Bombs sink Purga on Lake Ladoga, where she guarded the supply route to Leningrad. She is raised the next year." },
    { d: "1942-12-08", k: "d", t: "Bombs sink Smerch at Murmansk. She is raised and repaired." },
    { d: "1944-05-11", k: "d", t: "Submarine U-9 torpedoes Shtorm off Tuapse and tears her stern off. She is towed home." },
    { d: "1945-08", k: "b", t: "Metel supports the landings in northern Korea." }
  ],
  losses: [
    { d: "1941-08-28", t: "Tsiklon and Sneg mined", killed: "not found", wounded: "not found" },
    { d: "1941-09-22", t: "Vikhr bombed", killed: "not found", wounded: "not found" },
    { d: "1942-08-24", t: "Burya mined", killed: "not found", wounded: "not found" },
    { d: "1942-09-01", t: "Purga bombed", killed: "14", wounded: "not found", note: "Died in the attack or of wounds", one: true },
    { d: "1942-12-08", t: "Smerch bombed", killed: "not found", wounded: "not found" }
  ],
  doubt: ["The sources give a different date or end for 2 ships. The list of ships shows both."],
  photo: { src: "ships/ru-uragan.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Shtorm1927-1946.jpg", alt: "Photograph: Shtorm", caption: "Shtorm." },
  sources: [
    { title: "Uragan-class guard ship", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Uragan-class_guard_ship" },
    { title: "Soviet guard ship Groza", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_guard_ship_Groza" },
    { title: "Шквал (сторожевой корабль)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Шквал_(сторожевой_корабль)" },
    { title: "Шторм (сторожевой корабль)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Шторм_(сторожевой_корабль)" },
    { title: "Метель (сторожевой корабль)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Метель_(сторожевой_корабль)" },
    { title: "Пурга (сторожевой корабль)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Пурга_(сторожевой_корабль)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-yastreb",
  name: "Yastreb class",
  navy: "ru",
  type: "escort",
  war: ["ww2"],
  builder: "Zhdanov Yard, Leningrad; Komsomolsk; Sevastopol and Nikolayev",
  commissioned: "1944-12-30",
  last: "1951-01-21",
  fateText: "Two in service by the end of 1945; the rest late or never finished",
  text: "A larger and faster guard ship begun in 1939. The war stopped the work. Yastreb was the only one finished before the peace in Europe.",
  carried: "Three 10 cm guns, four 3.7 cm anti-aircraft guns, three 45 cm torpedo tubes, depth charges, mines.",
  log: [
    { d: "1941-06-22", k: "s", t: "Yastreb is about half built when Germany attacks.", one: true },
    { d: "1944-12-30", k: "s", t: "Yastreb enters service at Leningrad.", one: true },
    { d: "1945-09-29", k: "s", t: "Albatros enters service in the Pacific.", one: true }
  ],
  losses: [
    { d: "1944", t: "Yastreb, 1944 to 1945", killed: "none found", wounded: "not found", one: true }
  ],
  sources: [
    { title: "Yastreb-class guard ship", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Yastreb-class_guard_ship" },
    { title: "Альбатрос (тральщик)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Альбатрос_(тральщик)" }
  ],
  roster: "classes"
},
{
  id: "ru-border-guard-ships",
  name: "Border guard ships",
  navy: "ru",
  type: "escort",
  war: ["ww2"],
  builder: "Ansaldo, Genoa; Zhdanov Yard, Leningrad",
  commissioned: "1935",
  last: "1937-12",
  fateText: "Zhemchug and Brilliant lost with every man",
  text: "Ships of the border guard of the NKVD, which passed to the navy when war came. Kirov and Dzerzhinsky were built in Italy for the Pacific. Four ships of Project 43 were built at Leningrad and served in the Arctic.",
  carried: "Kirov class: three 10.2 cm guns, four 4.5 cm guns. Project 43: one 10.2 cm gun, two smaller guns, depth charges.",
  log: [
    { d: "1941-08-10", k: "f", t: "Submarine U-451 torpedoes Zhemchug in the entrance to the White Sea." },
    { d: "1942-05-12", k: "d", t: "Brilliant is bombed and sinks at Iokanga. She is raised in September and serves again from 1944." },
    { d: "1944-09-23", k: "f", t: "Submarine U-957 torpedoes Brilliant in the Kara Sea." },
    { d: "1945-08-18", k: "b", t: "Kirov and Dzerzhinsky shell the Japanese on Shumshu in the Kuril Islands." }
  ],
  losses: [
    { d: "1941-08-10", t: "Zhemchug torpedoed", killed: "all aboard", wounded: "0", note: "Her captain, Dolgov, among them", one: true },
    { d: "1942-05-12", t: "Brilliant bombed", killed: "not found", wounded: "not found" },
    { d: "1944-09-23", t: "Brilliant torpedoed", killed: "64", wounded: "0", note: "All aboard", one: true },
    { d: "1945-08-18", t: "Kirov near-missed by bombs", killed: "0", wounded: "2", one: true }
  ],
  doubt: ["The sources give a different date or end for 2 ships. The list of ships shows both."],
  sources: [
    { title: "List of ships of the Soviet Navy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_ships_of_the_Soviet_Navy" },
    { title: "Пограничные сторожевые корабли типа «Киров»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Пограничные_сторожевые_корабли_типа_«Киров»" },
    { title: "Пограничные сторожевые корабли проекта 43", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Пограничные_сторожевые_корабли_проекта_43" },
    { title: "Киров (сторожевой корабль)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Киров_(сторожевой_корабль)" },
    { title: "Дзержинский (сторожевой корабль)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Дзержинский_(сторожевой_корабль)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-project-hula-frigates",
  name: "EK frigates (American Tacoma class)",
  navy: "ru",
  type: "escort",
  war: ["ww2"],
  builder: "American yards, 1943 and 1944",
  commissioned: "1945",
  fateText: "None lost in the war with Japan; EK-3 wrecked in 1948",
  text: "Twenty-eight American frigates handed over at Cold Bay in Alaska in the summer of 1945, in a secret plan called Project Hula. Ten arrived in time for the war with Japan. Most went back in 1949.",
  carried: "Three 7.6 cm guns, two 4 cm and nine 2 cm guns, depth charges, Hedgehog.",
  log: [
    { d: "1945-07-12", k: "s", t: "The first ten ships change flags at Cold Bay." },
    { d: "1945-07-15", k: "s", t: "The ten leave for the Soviet Far East." },
    { d: "1945-08", k: "b", t: "EK-2, EK-7 and EK-9 land troops at Seishin in northern Korea. Others of the ten take part in the war with Japan." },
    { d: "1945-09-04", k: "s", t: "The last four are handed over." }
  ],
  losses: [
    { d: "1945-08", t: "War with Japan", killed: "0", wounded: "not found", note: "No frigate was lost", one: true }
  ],
  doubt: ["The sources give a different date or end for 28 ships. The list of ships shows both."],
  photo: { src: "ships/ru-project-hula-frigates.jpg", credit: "US Navy", url: "https://commons.wikimedia.org/wiki/File:USS_Hoquiam_(PF_5).jpg", alt: "Photograph: USS Hoquiam, later EK-13, in June 1944", caption: "USS Hoquiam, later EK-13, in June 1944." },
  sources: [
    { title: "Tacoma-class frigate", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Tacoma-class_frigate" },
    { title: "Project Hula", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Project_Hula" },
    { title: "Фрегаты типа «Такома»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Фрегаты_типа_«Такома»" },
    { title: "Проект «Хула»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Проект_«Хула»" }
  ],
  roster: "classes"
},
{
  id: "ru-lend-lease-minesweepers",
  name: "T-111 class (American Admirable and YMS classes)",
  navy: "ru",
  type: "minesweeper",
  war: ["ww2"],
  builder: "American yards, 1942 to 1945",
  commissioned: "1944",
  last: "1945",
  fateText: "Four lost; most scrapped by 1960",
  text: "American minesweepers given under Lend-Lease: 34 large ones of the Admirable class, 43 wooden YMS boats, and trawlers built in Britain. The Arctic ships swept channels and escorted convoys in the Kara Sea. The Pacific ships took part in the landings of August 1945.",
  carried: "Admirable class: one 7.6 cm gun, two 4 cm guns, depth charges.",
  log: [
    { d: "1944-08-12", k: "f", t: "Submarine U-365 sinks T-114 and T-118 and the transport Marina\u00a0Raskova in the Kara Sea.", one: true },
    { d: "1944-09-22", k: "b", t: "T-116 sinks the German submarine U-362 in the Kara Sea." },
    { d: "1944-09-24", k: "f", t: "Submarine U-739 sinks T-120 in the Kara Sea." },
    { d: "1945-08-18", k: "b", t: "T-152 is lost in the landing on Shumshu. The others put men ashore in Korea, on Sakhalin and in the Kurils.", one: true },
    { d: "1945-10-15", k: "f", t: "T-523 and T-610 strike Japanese mines after the war.", one: true }
  ],
  losses: [
    { d: "1944-08-12", t: "T-114 and T-118 sunk", killed: "not found", wounded: "not found" },
    { d: "1944-09-24", t: "T-120 sunk", killed: "41", wounded: "not found", note: "44 were saved", one: true },
    { d: "1945-08-18", t: "T-152 lost", killed: "not found", wounded: "not found" }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-lend-lease-minesweepers.jpg", credit: "US National Archives", url: "https://commons.wikimedia.org/wiki/File:Popov_on_minesweeper.jpg", alt: "Photograph: Admiral Popov aboard an American built minesweeper, May 1945", caption: "Admiral Popov aboard an American built minesweeper, May 1945." },
  sources: [
    { title: "Admirable-class minesweeper", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Admirable-class_minesweeper" },
    { title: "Project Hula", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Project_Hula" },
    { title: "Военно-морской ленд-лиз в СССР", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Военно-морской_ленд-лиз_в_СССР" },
    { title: "Проект «Хула»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Проект_«Хула»" },
    { title: "Т-116 (тральщик)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-116_(тральщик)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-fugas",
  name: "Fugas class",
  navy: "ru",
  type: "minesweeper",
  war: ["ww2"],
  builder: "Yards at Leningrad and Sevastopol",
  commissioned: "1936-12-10",
  last: "1947-11-05",
  fateText: "Some 17 of 40 lost",
  text: "The standard Soviet minesweeper, 44 ships built between 1933 and 1947. They carried troops and guns as often as they swept mines. Their deep hulls made mines a constant danger to them.",
  carried: "One 10 cm gun, one 4.5 cm gun, two or three 3.7 cm guns, depth charges, 31 mines.",
  log: [
    { d: "1941-06-24", k: "f", t: "T-208 Shkiv, escorting the damaged cruiser Maxim Gorky, is the first of the class to be lost." },
    { d: "1941-07", to: "1941-11", k: "f", t: "Mines sink ten more in the Baltic, most of them on the way to and from Tallinn and Hanko." },
    { d: "1941-09-12", k: "f", t: "T-402 Minrep is mined at Feodosia." },
    { d: "1941-11-05", k: "s", t: "T-206 Verp takes 350 men off the sinking destroyer Smetlivy. She is mined herself nine days later." },
    { d: "1942-01-05", k: "f", t: "T-405 Vzryvatel lands sailors at Yevpatoria behind the German lines, is wrecked by gunfire and driven ashore." },
    { d: "1943-02-27", k: "f", t: "E-boats sink T-403 Gruz at the beachhead of Myskhako." },
    { d: "1943-06-15", k: "f", t: "Submarine U-24 torpedoes T-411 Zashchitnik off Sukhumi." },
    { d: "1944-09-02", k: "f", t: "Submarine U-19 sinks T-410 Vzryv off Romania." }
  ],
  losses: [
    { d: "1941", t: "T-404, T-407 and T-408 in action, 1941 to 1944", killed: "8", wounded: "39", note: "Added up from Russian Wikipedia: 4 and 11, 3 and 26, 1 and 2", one: true },
    { d: "1941-08-03", t: "T-212 Shtag mined", killed: "4", wounded: "not found", one: true },
    { d: "1941-09-12", t: "T-402 Minrep mined", killed: "61", wounded: "not found", note: "Of 77 aboard", one: true },
    { d: "1941-11-14", t: "T-206 Verp mined", killed: "32", wounded: "not found", note: "21 were saved", one: true },
    { d: "1942-01-05", t: "T-405 Vzryvatel lost", killed: "5 or more", wounded: "not found", note: "Nineteen were captured. The landing party of about 700 men was nearly wiped out", one: true },
    { d: "1942-06-13", t: "T-413 bombed", killed: "18", wounded: "not found", one: true },
    { d: "1943-06-15", t: "T-411 Zashchitnik torpedoed", killed: "26", wounded: "not found", note: "Of 52 or more aboard; 32 saved by the Russian account", one: true },
    { d: "1944-09-02", t: "T-410 Vzryv torpedoed", killed: "about 75", wounded: "not found", note: "All officers, 53 sailors and 22 soldiers", one: true }
  ],
  doubt: ["The sources give a different date or end for 8 ships. The list of ships shows both."],
  photo: { src: "ships/ru-fugas.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:T-206-Verp.jpg", alt: "Photograph: Verp, T-206, before 1941", caption: "Verp, T-206, before 1941." },
  sources: [
    { title: "Fugas-class minesweeper", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Fugas-class_minesweeper" },
    { title: "Базовые тральщики типа «Фугас»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Базовые_тральщики_типа_«Фугас»" },
    { title: "Минреп", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Минреп" },
    { title: "Т-404 (тральщик, 1935)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-404_(тральщик,_1935)" },
    { title: "Т-410 (тральщик, 1938)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-410_(тральщик,_1938)" },
    { title: "Т-411 (тральщик, 1937)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-411_(тральщик,_1937)" },
    { title: "Т-401 (тральщик, 1934)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-401_(тральщик,_1934)" },
    { title: "Т-402 (тральщик, 1935)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-402_(тральщик,_1935)" },
    { title: "Т-403 (тральщик, 1935)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-403_(тральщик,_1935)" },
    { title: "Т-405 (тральщик, 1937)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-405_(тральщик,_1937)" },
    { title: "Т-406 (тральщик, 1937)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-406_(тральщик,_1937)" },
    { title: "Т-407 (тральщик, 1937)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-407_(тральщик,_1937)" },
    { title: "Т-408 (тральщик, 1938)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-408_(тральщик,_1938)" },
    { title: "Т-409 (тральщик, 1938)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-409_(тральщик,_1938)" },
    { title: "Т-412 (тральщик, 1939)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-412_(тральщик,_1939)" },
    { title: "Т-413 (тральщик, 1940)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Т-413_(тральщик,_1940)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-polukhin",
  name: "Vladimir Polukhin class",
  navy: "ru",
  type: "minesweeper",
  war: ["ww2"],
  builder: "Ordzhonikidze and Zhdanov Yards, Leningrad",
  commissioned: "1943-12-09",
  fateText: "Two in service in the war; the others finished later",
  text: "A large fleet minesweeper begun in 1939. Two were finished in besieged Leningrad. Thirteen more followed after the war to a changed design.",
  carried: "Two 10 cm guns, one 4.5 cm and three 3.7 cm guns, depth charges, mines.",
  log: [
    { d: "1939-05-29", k: "s", t: "Work begins on Vladimir Polukhin.", one: true },
    { d: "1943", k: "s", t: "Vladimir Polukhin and Vasily Gromov join the Baltic Fleet." }
  ],
  losses: [
    { d: "1943", t: "Both ships, 1943 to 1945", killed: "none found", wounded: "not found", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  sources: [
    { title: "Polukhin-class minesweeper", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Polukhin-class_minesweeper" },
    { title: "Эскадренные тральщики типа «Владимир Полухин»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эскадренные_тральщики_типа_«Владимир_Полухин»" }
  ],
  roster: "classes"
},
{
  id: "ru-auxiliary-minesweepers",
  name: "Auxiliary minesweepers",
  navy: "ru",
  type: "minesweeper",
  war: ["ww2"],
  builder: "Former trawlers, tugs and coasters",
  fateText: "More than 70 lost",
  text: "Fishing trawlers, tugs, river steamers and foreign ships taken over and given sweeps. The best known is Virsaitis, a German minesweeper of the First World War that had been the flagship of Latvia. The list gives every one that English Wikipedia's day-by-day lists of shipwrecks name as lost or badly damaged.",
  carried: "Usually one or two 4.5 cm or 7.6 cm guns and machine guns.",
  log: [
    { d: "1941-11-24", k: "f", t: "T-56 Klyuz is mined off Hanko with 208 people aboard.", one: true },
    { d: "1941-12-03", k: "f", t: "Virsaitis is mined off Hanko with troops aboard." },
    { d: "1943-03-26", k: "f", t: "T-511 is mined off Myskhako with a load of wounded men.", one: true }
  ],
  losses: [
    { d: "1941-11-15", t: "T-889 torpedoed", killed: "43", wounded: "0", note: "All aboard", one: true },
    { d: "1941-11-24", t: "T-56 Klyuz mined", killed: "160", wounded: "not found", note: "Of 208 aboard", one: true },
    { d: "1941-12-03", t: "Virsaitis mined", killed: "about 130", wounded: "not found", note: "English Wikipedia: 130 of the troops killed, 220 saved. Russian Wikipedia: 96 saved", one: true },
    { d: "1943-03-26", t: "T-511 mined", killed: "more than 300", wounded: "not found", note: "Most of them wounded being evacuated", one: true },
    { d: "1943-10-01", t: "T-896 torpedoed", killed: "43", wounded: "0", note: "All aboard", one: true },
    { d: "1944-12-29", t: "T-883 Dvina torpedoed", killed: "49", wounded: "0", note: "All aboard", one: true }
  ],
  photo: { src: "ships/ru-auxiliary-minesweepers.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Lettischer_Minensucher_Virsaitis.jpg", alt: "Photograph: The Latvian Virsaitis, later T-297", caption: "The Latvian Virsaitis, later T-297." },
  sources: [
    { title: "SMS M68", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SMS_M68" },
    { title: "Вирсайтис (тральщик)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Вирсайтис_(тральщик)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-guard-trawlers",
  name: "Auxiliary guard ships",
  navy: "ru",
  type: "escort",
  war: ["ww2"],
  builder: "Former trawlers, icebreakers and yachts",
  commissioned: "1901",
  last: "1911",
  fateText: "Some 20 lost",
  text: "Trawlers, icebreakers and other ships that served as SKR, guard ships, above all in the Arctic. Several fought German destroyers or cruisers with a few light guns.",
  carried: "Usually two to four 4.5 cm or 7.6 cm guns.",
  log: [
    { d: "1941-07-13", k: "f", t: "German destroyers sink Passat and the trawler RT-67 off the Kola coast." },
    { d: "1941-08-10", k: "f", t: "Three German destroyers sink Tuman off the Kola coast. She has two light guns." },
    { d: "1941-10-18", k: "f", t: "Submarine U-132 sinks Ural in the approach to the White Sea.", one: true },
    { d: "1942-08-25", k: "f", t: "The icebreaker Sibiryakov, two 7.6 cm guns against the heavy cruiser Admiral Scheer, warns the convoys by radio and is sunk." },
    { d: "1942-08-27", k: "b", t: "Dezhnev, with shore guns, drives Admiral Scheer off Dikson. She is hit and beached." }
  ],
  losses: [
    { d: "1941-07-13", t: "Passat sunk", killed: "all but 2", wounded: "not found", one: true },
    { d: "1941-07-13", t: "Trawlers RT-67 and RT-32 shelled", killed: "26", wounded: "not found", note: "19 on RT-67 and 7 on RT-32 by the Russian account. The English list gives a higher figure for RT-67", one: true },
    { d: "1941-08-10", t: "Tuman sunk", killed: "15", wounded: "not found", note: "37 were saved", one: true },
    { d: "1941-10-18", t: "Ural torpedoed", killed: "40", wounded: "0", note: "All aboard", one: true },
    { d: "1942-08-25", t: "Sibiryakov sunk", killed: "79", wounded: "not found", note: "Nineteen were captured and one was rescued", one: true },
    { d: "1942-08-27", t: "Dezhnev shelled", killed: "7", wounded: "20", one: true },
    { d: "1943-05-12", t: "SKR-31 bombed", killed: "51", wounded: "not found", one: true }
  ],
  sources: [
    { title: "A. Sibiryakov (icebreaker)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/A._Sibiryakov_(icebreaker)" },
    { title: "Operation Wunderland", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Operation_Wunderland" },
    { title: "Туман (сторожевой корабль)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Туман_(сторожевой_корабль)" },
    { title: "Пассат (сторожевой корабль)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Пассат_(сторожевой_корабль)" },
    { title: "Александр Сибиряков (корабль)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Александр_Сибиряков_(корабль)" },
    { title: "Красный вымпел", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Красный_вымпел" },
    { title: "Воровский (сторожевой корабль, 1901)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Воровский_(сторожевой_корабль,_1901)" },
    { title: "Фёдор Литке (ледокол)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Фёдор_Литке_(ледокол)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-old-battleships-ru",
  name: "Older battleships",
  navy: "ru",
  type: "old-battleship",
  war: ["ww1"],
  builder: "Yards at Saint Petersburg, Nikolayev and Sevastopol",
  commissioned: "1876",
  last: "1893",
  fateText: "None lost in action; scrapped or used as hulks",
  text: "Five battleships finished before 1893 were still on the list in 1914, as guard ships, training ships and headquarters. None fought another ship in the war.",
  carried: "From four 30.5 cm guns in Petr Veliky to six in Sinop and Georgii Pobedonosets, partly replaced by 20.3 cm guns or removed by 1914.",
  log: [
    { d: "1914-10-29", k: "b", t: "Georgii Pobedonosets, at anchor in Sevastopol, fires at the battlecruiser Goeben.", one: true },
    { d: "1916", k: "s", t: "Sinop is given bulges to run ahead of the fleet through the mines of the Bosporus. The attack never comes." },
    { d: "1917-05", k: "s", t: "Imperator Aleksandr II is renamed Zarya Svobody, Dawn of Freedom. In November she comes to Petrograd to back the Bolsheviks.", one: true },
    { d: "1919-04", k: "d", t: "The British wreck Sinop's engines before they leave Sevastopol." },
    { d: "1920-11", k: "s", t: "The Whites tow Georgii Pobedonosets to Bizerte, where refugees live aboard her.", one: true }
  ],
  losses: [
    { d: "1914", t: "All five ships, 1914 to 1918", killed: "none found", wounded: "not found", note: "No loss of life in the war is mentioned in the histories used", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-old-battleships-ru.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Sinop.jpg", alt: "Photograph: Sinop", caption: "Sinop." },
  sources: [
    { title: "Russian battleship Sinop", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_battleship_Sinop" },
    { title: "Russian battleship Georgii Pobedonosets", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_battleship_Georgii_Pobedonosets" },
    { title: "Russian battleship Dvenadsat Apostolov", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_battleship_Dvenadsat_Apostolov" },
    { title: "Russian battleship Imperator Aleksandr II", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_battleship_Imperator_Aleksandr_II" },
    { title: "Russian battleship Petr Veliky", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_battleship_Petr_Veliky" },
    { title: "Синоп (броненосец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Синоп_(броненосец)" },
    { title: "Георгий Победоносец (броненосец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Георгий_Победоносец_(броненосец)" },
    { title: "Двенадцать апостолов (броненосец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Двенадцать_апостолов_(броненосец)" },
    { title: "Император Александр II (броненосец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Император_Александр_II_(броненосец)" },
    { title: "Пётр Великий (броненосец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Пётр_Великий_(броненосец)" }
  ],
  roster: "classes"
},
{
  id: "ru-varyag",
  name: "Varyag",
  navy: "ru",
  type: "light-cruiser",
  war: ["ww1"],
  builder: "Cramp, Philadelphia",
  commissioned: "1901",
  fateText: "Seized by Britain in 1917; stranded off Scotland, 1920",
  text: "The cruiser that fought a Japanese squadron alone off Chemulpo in 1904. Japan raised her and used her as Soya. Russia bought her back in 1916.",
  carried: "Twelve 15.2 cm guns.",
  log: [
    { d: "1916-04-05", k: "s", t: "Russia takes her over again at Vladivostok under her old name." },
    { d: "1916-11", k: "s", t: "She reaches the Arctic by way of the Indian Ocean.", one: true },
    { d: "1917-02", k: "r", t: "She goes to Liverpool for repairs." },
    { d: "1917-12-08", k: "s", t: "British soldiers board her after her crew raises the red flag.", one: true },
    { d: "1920-02-05", k: "f", t: "Sold for scrap and under tow, she runs onto rocks off Lendalfoot in Scotland.", one: true }
  ],
  losses: [
    { d: "1916", t: "Second Russian service, 1916 to 1920", killed: "none found", wounded: "not found", one: true }
  ],
  photo: { src: "ships/ru-varyag.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Russian_cruiser_Variag.jpg", alt: "Photograph: Varyag", caption: "Varyag." },
  sources: [
    { title: "Russian cruiser Varyag (1899)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_cruiser_Varyag_(1899)" },
    { title: "Варяг (бронепалубный крейсер)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Варяг_(бронепалубный_крейсер)" }
  ],
  roster: "classes"
},
{
  id: "ru-almaz",
  name: "Almaz",
  navy: "ru",
  type: "carrier",
  war: ["ww1"],
  builder: "Baltic Works, Saint Petersburg",
  commissioned: "1903",
  fateText: "Interned in Tunisia, 1920; scrapped 1934",
  text: "A small cruiser and admiral's yacht, the only larger ship to reach Vladivostok after the battle of Tsushima. In the war she carried seaplanes with the Black Sea Fleet.",
  carried: "Seven 12 cm guns, later three; four seaplanes.",
  log: [
    { d: "1914-11-18", k: "b", t: "Scouting ahead of the fleet, she is the first to sight the battlecruiser Goeben off Cape Sarych." },
    { d: "1915-05-03", k: "b", t: "Her seaplanes and those of Imperator Nikolai I attack the Bosporus forts.", one: true },
    { d: "1918-01", k: "s", t: "Her crew sides with the Bolsheviks in Odessa.", one: true },
    { d: "1920-12", k: "f", t: "The White fleet takes her to Bizerte.", one: true }
  ],
  losses: [
    { d: "1914", t: "War service, 1914 to 1918", killed: "none found", wounded: "not found", one: true }
  ],
  photo: { src: "ships/ru-almaz.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Almaz_01.jpg", alt: "Photograph: Almaz", caption: "Almaz." },
  sources: [
    { title: "Russian cruiser Almaz", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_cruiser_Almaz" },
    { title: "Battle of Cape Sarych", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battle_of_Cape_Sarych" },
    { title: "Алмаз (крейсер)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Алмаз_(крейсер)" }
  ],
  roster: "classes"
},
{
  id: "ru-prut-medzhidiye",
  name: "Prut (the Turkish Mecidiye)",
  navy: "ru",
  type: "light-cruiser",
  war: ["ww1"],
  builder: "Cramp, Philadelphia",
  commissioned: "1915-10-29",
  fateText: "Mined 1915; served Russia to 1918; returned to Turkey",
  text: "A Turkish cruiser that struck a Russian mine off Odessa. The Russians raised her within two months and put her in their own fleet, named after the minelayer lost in 1914.",
  carried: "Ten 13 cm guns in Russian service.",
  log: [
    { d: "1915-04-03", k: "f", t: "On the way to shell Odessa she strikes a mine and settles in shallow water.", one: true },
    { d: "1915-05-31", k: "r", t: "The Russians raise her." },
    { d: "1915-10-29", k: "s", t: "She enters Russian service as Prut." },
    { d: "1918-05", k: "s", t: "The Germans find her at Sevastopol and give her back to Turkey. She serves until 1947." }
  ],
  losses: [
    { d: "1915", t: "Russian service, 1915 to 1918", killed: "none found", wounded: "not found", one: true },
    { d: "1915-04-03", t: "Mined off Odessa, under the Turkish flag", killed: "26", wounded: "not found", one: true }
  ],
  photo: { src: "ships/ru-prut-medzhidiye.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Prut1915-1918f.jpg", alt: "Photograph: Prut in Russian service", caption: "Prut in Russian service." },
  sources: [
    { title: "Ottoman cruiser Mecidiye", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Ottoman_cruiser_Mecidiye" },
    { title: "Меджидие (крейсер)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Меджидие_(крейсер)" }
  ],
  roster: "classes"
},
{
  id: "ru-pamiat-azova",
  name: "Pamiat Azova",
  navy: "ru",
  type: "armored-cruiser",
  war: ["ww1"],
  builder: "Baltic Works, Saint Petersburg",
  commissioned: "1890",
  fateText: "Torpedoed at Kronstadt, 18 August 1919",
  text: "An armored cruiser of 1890 that had carried the later Nicholas II around Asia. By 1914 she was the Dvina, headquarters of the Baltic submarines.",
  carried: "Two 20.3 cm and thirteen 15.2 cm guns when new; nearly all gone by the war.",
  log: [
    { d: "1917-04-13", k: "s", t: "After the February Revolution she gets her old name back.", one: true },
    { d: "1919-08-18", k: "f", t: "The British torpedo boat CMB 79 torpedoes her in the harbor of Kronstadt." }
  ],
  losses: [
    { d: "1919-08-18", t: "Torpedoed at Kronstadt", killed: "not found", wounded: "not found" }
  ],
  photo: { src: "ships/ru-pamiat-azova.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Dvina1910sReval.jpg", alt: "Photograph: The ship as Dvina at Reval in the 1910s", caption: "The ship as Dvina at Reval in the 1910s." },
  sources: [
    { title: "Russian cruiser Pamiat Azova", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_cruiser_Pamiat_Azova" },
    { title: "British campaign in the Baltic (1918–1919)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/British_campaign_in_the_Baltic_(1918%E2%80%931919)" },
    { title: "Память Азова (крейсер)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Память_Азова_(крейсер)" }
  ],
  roster: "classes"
},
{
  id: "ru-seaplane-carriers",
  name: "Black Sea and Baltic seaplane carriers",
  navy: "ru",
  type: "carrier",
  war: ["ww1"],
  builder: "British, Austrian and French yards; passenger liners",
  commissioned: "1915",
  last: "1917",
  fateText: "All survived the war under the Russian flag",
  text: "Passenger liners turned into carriers for flying boats, which were lowered onto the water by crane. Two Russian ships and Almaz raided the Turkish coast from 1915. Romania lent more in 1916. Orlitsa served in the Gulf of Riga.",
  carried: "Six 12 cm guns in the two emperors, eight 7.5 cm guns in Orlitsa; four to eight flying boats.",
  log: [
    { d: "1915-05-03", k: "b", t: "Flying boats from Imperator Nikolai I bomb the forts of Constantinople.", one: true },
    { d: "1916-02-07", k: "b", t: "Imperator Aleksandr I and Imperator Nikolai I attack Zonguldak and sink the steamer Irmingard. It is the first large ship sunk from the air in harbor.", one: true },
    { d: "1916-07-17", k: "b", t: "Four aircraft from Orlitsa shoot down two of four German aircraft over the Gulf of Riga.", one: true },
    { d: "1917-03-11", k: "b", t: "Rumania and the two emperors photograph the Bosporus defenses with ten aircraft.", one: true },
    { d: "1918-01-26", k: "s", t: "On Rumania, off Yevpatoria, revolutionary sailors kill captured officers.", one: true }
  ],
  losses: [
    { d: "1916-02-07", t: "Steamer Irmingard bombed at Zonguldak", killed: "7", wounded: "not found", note: "Aboard the target", one: true },
    { d: "1918-01-26", t: "Prisoners killed aboard Rumania", killed: "46 or more", wounded: "0", note: "White officers and others", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-seaplane-carriers.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Суда_Воздушной_дивизии_Черноморского_флота.jpg", alt: "Photograph: Ships of the Black Sea Fleet's air division, October 1916", caption: "Ships of the Black Sea Fleet's air division, October 1916." },
  sources: [
    { title: "Seaplane tender", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Seaplane_tender" },
    { title: "Император Александр I (гидроавиатранспорт)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Император_Александр_I_(гидроавиатранспорт)" },
    { title: "Орлица (гидроавиатранспорт)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Орлица_(гидроавиатранспорт)" },
    { title: "Румыния (гидроавиатранспорт)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Румыния_(гидроавиатранспорт)" },
    { title: "Дакия (гидроавиатранспорт)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Дакия_(гидроавиатранспорт)" },
    { title: "Король Карл (гидроавиатранспорт)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Король_Карл_(гидроавиатранспорт)" },
    { title: "Принчипесса Мария (гидроавиатранспорт)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Принчипесса_Мария_(гидроавиатранспорт)" }
  ],
  roster: "classes"
},
{
  id: "ru-minelayers-ww1",
  name: "Amur class and other minelayers",
  navy: "ru",
  type: "minelayer",
  war: ["ww1"],
  builder: "Baltic Works, Saint Petersburg; various",
  commissioned: "1892-12-08",
  fateText: "Prut and Yenisei lost with heavy loss of life",
  text: "Russia laid more mines than any other navy in the first years of the war. Amur and Yenisei were built for the work. Others were old warships or steamers.",
  carried: "Amur class: five 12 cm guns, some 320 mines.",
  log: [
    { d: "1914-07-31", k: "s", t: "Amur, Yenisei, Ladoga and Narova lay 2,129 mines across the Gulf of Finland in four and a half hours, before war is declared.", one: true },
    { d: "1914-10-29", k: "f", t: "Prut, alone off Sevastopol, meets the Goeben. Captain Bykov has her sea valves opened, and she sinks with her flag flying." },
    { d: "1914-11-17", k: "b", t: "Mines laid by Amur off Germany's coast sink the cruiser Friedrich Carl." },
    { d: "1915-06-04", k: "f", t: "Submarine U-26 torpedoes Yenisei on the way to the Gulf of Riga. She sinks in ten minutes. Captain Prokhorov stays on the bridge.", one: true },
    { d: "1920-11-12", k: "f", t: "Bug is wrecked in a storm off the Crimea.", one: true },
    { d: "1941-08-28", k: "f", t: "The hulk of Amur is sunk to block the harbor of Tallinn.", one: true }
  ],
  losses: [
    { d: "1914-10-29", t: "Prut scuttled under fire", killed: "30", wounded: "not found", note: "About 145 reached shore in boats and 76 were captured, the captain among them", one: true },
    { d: "1915-06-04", t: "Yenisei torpedoed", killed: "more than 200", wounded: "not found", note: "Twenty men and one officer were saved", one: true }
  ],
  photo: { src: "ships/ru-minelayers-ww1.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Amur1906-1941.jpg", alt: "Photograph: Amur", caption: "Amur." },
  sources: [
    { title: "Russian minelayer Prut", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_minelayer_Prut" },
    { title: "Battle of Cape Sarych", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battle_of_Cape_Sarych" },
    { title: "SM U-26 (Germany)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/SM_U-26_(Germany)" },
    { title: "Амур (минный транспорт, 1906)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Амур_(минный_транспорт,_1906)" },
    { title: "Енисей (минный транспорт, 1905)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Енисей_(минный_транспорт,_1905)" },
    { title: "Прут (минный заградитель)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Прут_(минный_заградитель)" },
    { title: "Буг (минный транспорт, 1891)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Буг_(минный_транспорт,_1891)" },
    { title: "Дунай (минный транспорт, 1891)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Дунай_(минный_транспорт,_1891)" },
    { title: "Великий князь Константин (минный транспорт)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Великий_князь_Константин_(минный_транспорт)" }
  ],
  roster: "classes"
},
{
  id: "ru-gilyak",
  name: "Gilyak class",
  navy: "ru",
  type: "gunboat",
  war: ["ww1"],
  builder: "Nevsky and Admiralty Yards, Saint Petersburg",
  commissioned: "1907-10-23",
  fateText: "Two lost in the Gulf of Riga in 1915; one blown up in 1918; one captured",
  text: "Four gunboats built to patrol the rivers of the Far East. They stayed in the Baltic, too slow and too weak to meet a real enemy.",
  carried: "Two 12 cm and four 7.5 cm guns.",
  log: [
    { d: "1915-08-19", k: "f", t: "Sivuch and Koreets, leaving the mouth of the Dvina at dusk, run into the German fleet. Sivuch fights on alone against the battleships Posen and Nassau until she sinks." },
    { d: "1915-08-20", k: "f", t: "Koreets, aground and with Germans thought to be near, is blown up by her crew." },
    { d: "1918-04-03", k: "f", t: "Gilyak is blown up at Turku as the Germans land in Finland. Bobr is captured there.", one: true }
  ],
  losses: [
    { d: "1915-08-19", t: "Sivuch sunk", killed: "98 or more", wounded: "not found", note: "A tablet at Kronstadt names five officers, the doctor and 92 men. Another count: 120. The Germans picked up about 50", one: true },
    { d: "1915-08-20", t: "Koreets blown up", killed: "none found", wounded: "not found", one: true }
  ],
  doubt: ["The sources give a different date or end for 2 ships. The list of ships shows both."],
  photo: { src: "ships/ru-gilyak.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Koreets1906-1915.jpg", alt: "Photograph: Koreets", caption: "Koreets." },
  sources: [
    { title: "Russian gunboat Korietz", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_gunboat_Korietz" },
    { title: "Russian gunboat Sivuch (1907)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Russian_gunboat_Sivuch_(1907)" },
    { title: "Battle of the Gulf of Riga", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Battle_of_the_Gulf_of_Riga" },
    { title: "Канонерские лодки типа «Гиляк II»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Канонерские_лодки_типа_«Гиляк_II»" },
    { title: "Гиляк II (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Гиляк_II_(канонерская_лодка)" },
    { title: "Кореец II (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Кореец_II_(канонерская_лодка)" },
    { title: "Бобр II", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бобр_II" },
    { title: "Сивуч II", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Сивуч_II" }
  ],
  roster: "classes"
},
{
  id: "ru-old-gunboats",
  name: "Older gunboats",
  navy: "ru",
  type: "gunboat",
  war: ["ww1", "ww2"],
  builder: "New Admiralty, Saint Petersburg; Sevastopol and Nikolayev",
  commissioned: "1887",
  last: "1910",
  fateText: "Donets sunk in 1914 and Krasnoye Znamya in 1942, both raised",
  text: "Seagoing gunboats from 1887 to 1906. Two of them, Khrabry and Khivinets, fought the Germans in the Gulf of Riga. Khrabry served for sixty years and, as Krasnoye Znamya, fought in the Second World War.",
  carried: "From one 22.9 cm and one 15.2 cm gun in Khrabry when new to five 13 cm guns after her rebuilding.",
  log: [
    { d: "1914-10-29", k: "f", t: "Two Turkish destroyers enter Odessa before dawn and torpedo Donets at her berth. Kubanets fires back.", one: true },
    { d: "1914-12", k: "r", t: "Donets is raised.", one: true },
    { d: "1917-10-14", k: "b", t: "Khrabry takes men off the sinking destroyer Grom in Kassar Bay and later torpedoes the wreck.", one: true },
    { d: "1920-08-23", k: "f", t: "The Whites scuttle Kubanets when they leave Temryuk.", one: true },
    { d: "1942-11-18", k: "f", t: "Finnish torpedo boats enter the harbor of Lavansaari and sink Krasnoye Znamya." },
    { d: "1943-11-13", k: "r", t: "She is raised, and serves again from September 1944." }
  ],
  losses: [
    { d: "1914-10-29", t: "Donets torpedoed", killed: "not found", wounded: "not found", note: "Her dead were buried in a common grave in Odessa" },
    { d: "1942-11-18", t: "Krasnoye Znamya torpedoed", killed: "64", wounded: "not found", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-old-gunboats.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Khrabryy1895.jpg", alt: "Photograph: Khrabry in 1895", caption: "Khrabry in 1895." },
  sources: [
    { title: "Imperial Russian Navy Gunboat Khrabryy", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Imperial_Russian_Navy_Gunboat_Khrabryy" },
    { title: "Храбрый (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Храбрый_(канонерская_лодка)" },
    { title: "Грозящий (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Грозящий_(канонерская_лодка)" },
    { title: "Хивинец (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Хивинец_(канонерская_лодка)" },
    { title: "Кубанец (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Кубанец_(канонерская_лодка)" },
    { title: "Терец (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Терец_(канонерская_лодка)" },
    { title: "Донец (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Донец_(канонерская_лодка)" },
    { title: "Запорожец (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Запорожец_(канонерская_лодка)" },
    { title: "Черноморец (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Черноморец_(канонерская_лодка)" },
    { title: "Манджур (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Манджур_(канонерская_лодка)" },
    { title: "Ардаган (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Ардаган_(канонерская_лодка)" },
    { title: "Карс (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Карс_(канонерская_лодка)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-torpedo-boats-ww1",
  name: "Pernov, Tsiklon and other torpedo boats",
  navy: "ru",
  type: "torpedo-boat",
  war: ["ww1"],
  builder: "Yards in Russia, Finland, France and Germany",
  commissioned: "1903-02-12",
  last: "1903-11-18",
  fateText: "One lost in collision in 1914; the rest worn out by 1925",
  text: "Small torpedo boats of the 1890s and early 1900s. They swept mines, guarded harbors and carried messages. After 1895 most had numbers in place of names.",
  carried: "Pernov class: two 37 mm guns, three 38.1 cm torpedo tubes. Tsiklon class: two 47 mm guns, two torpedo tubes.",
  log: [
    { d: "1914-08-28", k: "f", t: "No. 272 sinks after a collision with the minesweeper Uspekh in the Black Sea.", one: true },
    { d: "1919-04", k: "d", t: "The British blow up Adler, now a dispatch boat, at Sevastopol.", one: true },
    { d: "1923-05-01", k: "f", t: "The old No. 142 sinks at Kronstadt from a leak.", one: true }
  ],
  losses: [
    { d: "1914-08-28", t: "No. 272 sunk in collision", killed: "not found", wounded: "not found" }
  ],
  photo: { src: "ships/ru-torpedo-boats-ww1.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:PernovMinonosets.jpg", alt: "Photograph: A torpedo boat of the Pernov class", caption: "A torpedo boat of the Pernov class." },
  sources: [
    { title: "Pernov-class torpedo boat", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Pernov-class_torpedo_boat" },
    { title: "Миноносцы типа «Пернов»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Миноносцы_типа_«Пернов»" },
    { title: "Миноносцы типа «Циклон»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Миноносцы_типа_«Циклон»" },
    { title: "Миноносцы типа «Нарген»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Миноносцы_типа_«Нарген»" },
    { title: "Миноносцы типа «Або»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Миноносцы_типа_«Або»" },
    { title: "Котка (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Котка_(миноносец)" },
    { title: "Адлер (миноносец)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Адлер_(миноносец)" }
  ],
  roster: "classes"
},
{
  id: "ru-golub",
  name: "Golub class",
  navy: "ru",
  type: "escort",
  war: ["ww1"],
  builder: "Helsinki and Turku",
  commissioned: "1917",
  fateText: "Taken by Germany in 1918; later Finnish, Chilean and Italian",
  text: "Small guard ships ordered in Finland in 1916. Only the first were delivered before the Revolution. They became the Finnish navy's Uusimaa and Hämeenmaa.",
  carried: "Two 10.2 cm guns, one 4 cm gun, 30 mines.",
  log: [
    { d: "1918-04", k: "s", t: "The Germans capture the ships at Helsinki.", one: true },
    { d: "1920", k: "s", t: "Germany passes them to Finland." }
  ],
  losses: [
    { d: "1917", t: "Russian service, 1917 to 1918", killed: "none found", wounded: "not found", one: true }
  ],
  photo: { src: "ships/ru-golub.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Uusimaa.jpg", alt: "Photograph: Golub as the Finnish Uusimaa", caption: "Golub as the Finnish Uusimaa." },
  sources: [
    { title: "Golub-class guard ship", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Golub-class_guard_ship" },
    { title: "Finnish gunboat Matti Kurki", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Finnish_gunboat_Matti_Kurki" },
    { title: "Finnish gunboat Klas Horn", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Finnish_gunboat_Klas_Horn" },
    { title: "Голубь (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Голубь_(канонерская_лодка)" }
  ],
  roster: "classes"
},
{
  id: "ru-marti",
  name: "Marti and the other Soviet minelayers",
  navy: "ru",
  type: "minelayer",
  war: ["ww2"],
  builder: "Burmeister & Wain, Copenhagen, and others",
  commissioned: "1936-12-25",
  fateText: "Suurop lost in 1941; Marti and Ural survived",
  text: "Marti was the emperor's yacht Standart, rebuilt as a fast minelayer. With Ural she mined the Gulf of Finland in 1941 and brought the garrison home from Hanko.",
  carried: "Marti: four 13 cm guns, seven 7.6 cm guns, 320 mines.",
  log: [
    { d: "1941-06-22", to: "1941-06-23", k: "s", t: "Marti leaves on her first war mission, a minefield at the mouth of the Gulf of Finland." },
    { d: "1941-08-11", k: "f", t: "The small minelayer Suurop is mined off Kuivastu.", one: true },
    { d: "1941-09-23", k: "d", t: "Bombs damage Marti at Kronstadt.", one: true },
    { d: "1941-10-01", k: "b", t: "A mine laid by Marti off Hanko sinks the German submarine chaser UJ 117.", one: true },
    { d: "1941-11-01", to: "1941-11-03", k: "s", t: "Marti brings some 2,000 men home from Hanko in one trip." },
    { d: "1942-02-11", k: "f", t: "The auxiliary minelayer Doob is mined off Sevastopol.", one: true },
    { d: "1942-03-23", k: "f", t: "Ostrovsky is bombed at Tuapse.", one: true }
  ],
  losses: [
    { d: "1941-09-23", t: "Marti bombed", killed: "not found", wounded: "not found" },
    { d: "1942-02-11", t: "Doob mined", killed: "6", wounded: "not found", one: true },
    { d: "1942-03-23", t: "Ostrovsky bombed at Tuapse", killed: "about 100", wounded: "not found", note: "Crew, shipyard workers and firemen", one: true },
    { d: "1943-03-05", t: "Zarya mined off Myskhako", killed: "7 or more", wounded: "not found", one: true }
  ],
  doubt: ["The sources give a different date or end for 4 ships. The list of ships shows both."],
  photo: { src: "ships/ru-marti.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Marti1942.jpg", alt: "Photograph: Marti in 1942", caption: "Marti in 1942." },
  sources: [
    { title: "Soviet minelayer Marti", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Soviet_minelayer_Marti" },
    { title: "Штандарт (яхта, 1895)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Штандарт_(яхта,_1895)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-elpidifor",
  name: "Elpidifor type",
  navy: "ru",
  type: "gunboat",
  war: ["ww1", "ww2"],
  builder: "Russud and Naval, Nikolayev",
  commissioned: "1920",
  last: "1921",
  fateText: "One lost in the Civil War, two in 1941 to 1943; two survived",
  text: "Flat landing ships copied from a grain steamer and ordered in 1916 for a landing at the Bosporus. The Whites sailed off with some in 1920. The Soviets finished the rest as gunboats, which carried troops and shelled the shore around the Black Sea.",
  carried: "Three 13 cm guns, two or three 7.6 cm guns, up to 180 mines.",
  log: [
    { d: "1921-01-09", k: "f", t: "No. 415 runs aground off Anapa in a fight with French warships and is shot to pieces.", one: true },
    { d: "1941-09-21", k: "f", t: "Bombers sink Krasnaya Armenia off Tendra.", one: true },
    { d: "1943-02-04", k: "b", t: "The type puts tanks and men ashore at Yuzhnaya Ozereyka." },
    { d: "1943-02-27", k: "f", t: "German torpedo boats wreck Krasnaya Gruziya at the Myskhako beachhead." }
  ],
  losses: [
    { d: "1921-01-09", t: "No. 415 lost in action off Anapa", killed: "12", wounded: "not found", note: "One of her stokers counted about 70 killed and wounded", one: true },
    { d: "1941-09-21", t: "Krasnaya Armenia bombed", killed: "not found", wounded: "not found" },
    { d: "1943-02-27", t: "Krasnaya Gruziya torpedoed", killed: "13 or more", wounded: "not found", one: true }
  ],
  photo: { src: "ships/ru-elpidifor.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:KrasnayaGruziya1925-1943.jpg", alt: "Photograph: Krasnaya Gruziya", caption: "Krasnaya Gruziya." },
  sources: [
    { title: "Канонерские лодки типа «Эльпидифор»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Канонерские_лодки_типа_«Эльпидифор»" },
    { title: "Эльпидифор № 415", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Эльпидифор_№_415" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-baltic-lake-gunboats",
  name: "Gunboats of the Baltic, Ladoga, Onega and Azov",
  navy: "ru",
  type: "gunboat",
  war: ["ww2"],
  builder: "Deutsche Werft, Hamburg (Amgun type); various",
  commissioned: "1941",
  fateText: "At least 18 lost",
  text: "Hopper barges, tugs and dredgers with army guns bolted to their decks. The best known are the Amgun type mud barges built in Hamburg in 1940 and 1941. Five of them shelled the Finnish and German lines on Lake Ladoga and guarded the road to besieged Leningrad.",
  carried: "Amgun type: two 13 cm guns, two 4.5 cm guns, machine guns.",
  log: [
    { d: "1941-06-24", k: "f", t: "Tunguska is scuttled at Liepāja to keep her from the Germans." },
    { d: "1941-10-05", k: "f", t: "Aircraft sink Olyokma on Lake Ladoga." },
    { d: "1942-05-11", k: "f", t: "Rion, carrying wounded from the Crimea, is bombed and sunk." },
    { d: "1942-07-08", to: "1942-07-11", k: "b", t: "Kama is sunk by Finnish aircraft in the fight for the island of Someri." },
    { d: "1942-08-21", to: "1942-08-23", k: "f", t: "The Azov gunboats Burlak, Bug and Don are scuttled off Temryuk, out of ammunition." },
    { d: "1942-09-03", k: "f", t: "Four German torpedo boats sink Oktyabr and Rostov-Don off Taman." },
    { d: "1944-11-10", k: "f", t: "Amgun hits mines off Tallinn and sinks in tow." }
  ],
  losses: [
    { d: "1941", t: "Bira, whole war, 1941 to 1944", killed: "14", wounded: "37", one: true },
    { d: "1942-07-31", t: "KL-13 lost in a storm on Lake Onega", killed: "31", wounded: "0", note: "All hands", one: true },
    { d: "1943-06-01", t: "KL-12 sunk by aircraft on Lake Onega", killed: "27", wounded: "not found", note: "22 saved", one: true },
    { d: "1944-11-10", t: "Amgun mined", killed: "1", wounded: "not found", one: true },
    { d: "1945-01-10", t: "Arax mined at Odessa", killed: "93", wounded: "not found", note: "64 crew and 29 others", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-baltic-lake-gunboats.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:BIRA_gunboat_(1),_1944.jpg", alt: "Photograph: Bira in 1944", caption: "Bira in 1944." },
  sources: [
    { title: "Бира (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бира_(канонерская_лодка)" },
    { title: "И-8 (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/И-8_(канонерская_лодка)" },
    { title: "Пионер (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Пионер_(канонерская_лодка)" },
    { title: "Ладожская военная флотилия", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Ладожская_военная_флотилия" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-volga-gunboats",
  name: "Gunboats of the Volga",
  navy: "ru",
  type: "gunboat",
  war: ["ww2"],
  builder: "River steamer yards",
  fateText: "Three lost to mines in 1943",
  text: "Paddle tugs armed in 1941 and 1942. They shelled the Germans in Stalingrad from the far bank and carried troops and wounded across the river, then swept a way through the mines the Germans had dropped in the Volga.",
  carried: "Two 10 cm guns, anti-aircraft guns and machine guns.",
  log: [
    { d: "1942-08", to: "1943-01", k: "b", t: "Usyskin and Chapaev give fire support to the defenders of Stalingrad." },
    { d: "1943-05-04", k: "f", t: "A mine cripples Usyskin.", one: true },
    { d: "1943-05-17", k: "f", t: "A mine wrecks Krasny Dagestan near Gusiny Island." },
    { d: "1943-05-26", k: "f", t: "A mine sinks Krasnogvardeets near Bezymyanny Island." }
  ],
  losses: [
    { d: "1943-05-04", t: "Usyskin mined", killed: "not found", wounded: "not found" },
    { d: "1943-05-17", t: "Krasny Dagestan mined", killed: "2", wounded: "not found", one: true },
    { d: "1943-05-26", t: "Krasnogvardeets mined", killed: "12", wounded: "10", note: "One of 11 wounded died later", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-volga-gunboats.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Gunboat_Usyskin_1.jpg", alt: "Photograph: Usyskin", caption: "Usyskin." },
  sources: [
    { title: "Усыскин (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Усыскин_(канонерская_лодка)" },
    { title: "Щорс (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Щорс_(канонерская_лодка)" },
    { title: "Громов (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Громов_(канонерская_лодка)" },
    { title: "Руднев (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Руднев_(канонерская_лодка)" },
    { title: "Киров (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Киров_(канонерская_лодка)" },
    { title: "Волжская военная флотилия", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Волжская_военная_флотилия" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-dnieper-ships",
  name: "Gunboats and guard ships of the Dnieper",
  navy: "ru",
  type: "gunboat",
  war: ["ww2"],
  builder: "River yards; Pinsk (Trudovoy, Beloruss)",
  fateText: "All lost in the summer of 1941",
  text: "Paddle steamers of the Pinsk Flotilla, given armor, army guns and reserve crews. They held bridges and crossings on the Pripyat, Berezina and Dnieper. When Kiev was surrounded, no way out was left.",
  carried: "Usually two 7.6 cm guns or howitzers and four machine guns.",
  log: [
    { d: "1941-08-24", k: "b", t: "Verny shells the bridge at Okuninovo, which the Germans have just taken, and sets it on fire." },
    { d: "1941-08-25", k: "f", t: "Dive bombers sink Verny. Her commander, Lieutenant Terekhin, dies." },
    { d: "1941-08-26", k: "f", t: "Kreml and Dimitrov are lost trying to pass the Okuninovo crossing." },
    { d: "1941-09-18", k: "f", t: "Beloruss and Smolny are lost as Kiev falls." }
  ],
  losses: [
    { d: "1941-08-25", t: "Verny bombed", killed: "20", wounded: "9", note: "9 killed and 11 missing", one: true },
    { d: "1941-08-26", t: "Kreml sunk", killed: "21", wounded: "not found", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  photo: { src: "ships/ru-dnieper-ships.jpg", credit: "Vasyatka1, Commons", url: "https://commons.wikimedia.org/wiki/File:Sketch_of_Verny_gunboat.jpg", alt: "Photograph: Sketch of Verny", caption: "Sketch of Verny.", license: "CC BY-SA 4.0" },
  sources: [
    { title: "Верный (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Верный_(канонерская_лодка)" },
    { title: "Кремль (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Кремль_(канонерская_лодка)" },
    { title: "Белорус (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Белорус_(канонерская_лодка)" },
    { title: "Трудовой (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Трудовой_(канонерская_лодка)" },
    { title: "Передовой (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Передовой_(канонерская_лодка)" },
    { title: "Димитров (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Димитров_(канонерская_лодка)" },
    { title: "Смольный (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Смольный_(канонерская_лодка)" },
    { title: "Каганович (канонерская лодка)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Каганович_(канонерская_лодка)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-dnieper-monitors",
  name: "Zhitomir class and Smolensk",
  navy: "ru",
  type: "gunboat",
  war: ["ww2"],
  builder: "Danziger Werft, Danzig; Zieleniewski, Krakow",
  fateText: "All five lost, July to September 1941",
  text: "Polish river monitors of the 1920s. Their crews scuttled them in September 1939 as the Red Army came in. The Soviets raised them and lost them all two years later on the same rivers.",
  carried: "Zhitomir class: three 7.6 cm guns in two turrets. Smolensk: two 12.2 cm howitzers.",
  log: [
    { d: "1939-09-18", k: "s", t: "Polish crews scuttle the monitors on the Pripyat. The Soviets raise them that autumn.", one: true },
    { d: "1941-07-15", k: "f", t: "Vinnitsa runs aground under fire on the Berezina and is blown up in the night." },
    { d: "1941-08-31", k: "f", t: "Bobruisk fires all her shells, then her crew blows her up. Zhitomir runs aground on the Dnieper." },
    { d: "1941-09-18", k: "f", t: "Vitebsk is blown up near Kiev." }
  ],
  losses: [
    { d: "1941-07", t: "Smolensk hit by ten small shells on the Berezina", killed: "8", wounded: "10", one: true },
    { d: "1941-08-31", t: "Zhitomir hit twice, then aground", killed: "6", wounded: "not found", note: "Another account names no dead", one: true }
  ],
  doubt: ["The sources give a different date or end for 2 ships. The list of ships shows both."],
  photo: { src: "ships/ru-dnieper-monitors.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:FlotyllaPinsk.jpg", alt: "Photograph: Pińsk, Warszawa and Toruń at Pinsk before 1926", caption: "Pińsk, Warszawa and Toruń at Pinsk before 1926." },
  sources: [
    { title: "Мониторы типа «Житомир»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Мониторы_типа_«Житомир»" },
    { title: "Мониторы типа «Краков»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Мониторы_типа_«Краков»" },
    { title: "Житомир (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Житомир_(монитор)" },
    { title: "Бобруйск (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бобруйск_(монитор)" },
    { title: "Винница (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Винница_(монитор)" },
    { title: "Витебск (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Витебск_(монитор)" },
    { title: "Смоленск (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Смоленск_(монитор)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-zheleznyakov",
  name: "Zheleznyakov class (Project SB-37)",
  navy: "ru",
  type: "gunboat",
  war: ["ww2"],
  builder: "Leninskaya Kuznitsa, Kiev",
  commissioned: "1936-10-27",
  last: "1937-05-13",
  fateText: "Five of six blown up by their crews in 1941",
  text: "Six small monitors for the Dnieper. Zheleznyakov fought on the Danube, Bug, Don and Kuban and back to Belgrade. She stands ashore in Kiev as a monument.",
  carried: "Two 10.2 cm guns in one turret, three or four 4.5 cm guns.",
  log: [
    { d: "1941-06-22", k: "b", t: "The monitors of the Danube flotilla exchange fire with Romanian guns on the first day." },
    { d: "1941-08-12", k: "f", t: "Zhemchuzhin, badly hit by tanks and guns, is blown up by her crew." },
    { d: "1941-09-18", k: "f", t: "Levachev, Flyagin, Rostovtsev and Martynov are blown up. The way down the Dnieper is closed." },
    { d: "1944-06-29", k: "r", t: "Rostovtsev is raised and later used as a training ship." }
  ],
  losses: [
    { d: "1941-08", t: "Five monitors blown up by their crews", killed: "not found", wounded: "not found", note: "Crews fought on ashore" }
  ],
  photo: { src: "ships/ru-zheleznyakov.jpg", credit: "Pavlo1, Commons", url: "https://commons.wikimedia.org/wiki/File:Монітор_Железняков.jpg", alt: "Photograph: Zheleznyakov as a monument in Kiev", caption: "Zheleznyakov as a monument in Kiev.", license: "CC BY-SA 3.0" },
  sources: [
    { title: "Речные мониторы проекта СБ-37", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Речные_мониторы_проекта_СБ-37" },
    { title: "Железняков (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Железняков_(монитор)" },
    { title: "Ростовцев (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Ростовцев_(монитор)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-udarny",
  name: "Udarny, Aktivny and the Vidlitsa type",
  navy: "ru",
  type: "gunboat",
  war: ["ww2"],
  builder: "Leninskaya Kuznitsa, Kiev",
  fateText: "Udarny bombed 1941; Aktivny served on the Amur to 1952",
  text: "Two single monitors built before the Zheleznyakov class, and a larger type that the war stopped.",
  carried: "Udarny: two 13 cm guns, four 4.5 cm guns.",
  log: [
    { d: "1941-08-19", k: "f", t: "The unfinished Vidlitsa is sunk by her own side at Zaporozhye." },
    { d: "1941-09-19", k: "f", t: "German aircraft sink Udarny off the Tendra Spit." }
  ],
  losses: [
    { d: "1941-09-19", t: "Udarny bombed off Tendra", killed: "56", wounded: "not found", one: true }
  ],
  sources: [
    { title: "Ударный (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Ударный_(монитор)" },
    { title: "Активный (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Активный_(монитор)" },
    { title: "Речные мониторы проекта СБ-57", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Речные_мониторы_проекта_СБ-57" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-khasan",
  name: "Khasan class (Project 1190)",
  navy: "ru",
  type: "gunboat",
  war: ["ww2"],
  builder: "Krasnoye Sormovo, Gorky; finished at Khabarovsk",
  commissioned: "1942-12-01",
  last: "1946-10-31",
  fateText: "None lost",
  text: "The largest river monitors of their day, for the Amur and the Tatar Strait. They came into service too late to fight Germany and were still working up when war with Japan began.",
  carried: "Six 13 cm guns in three turrets, six 7.6 cm guns.",
  log: [

  ],
  losses: [
    { d: "1942", t: "War service, 1942 to 1945", killed: "none found", wounded: "not found", one: true }
  ],
  doubt: ["The sources give a different date or end for 2 ships. The list of ships shows both."],
  sources: [
    { title: "Khasan-class monitor", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Khasan-class_monitor" },
    { title: "Мониторы типа «Хасан»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Мониторы_типа_«Хасан»" },
    { title: "Хасан (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Хасан_(монитор)" },
    { title: "Перекоп (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Перекоп_(монитор)" },
    { title: "Сиваш (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Сиваш_(монитор)" }
  ],
  roster: "classes"
},
{
  id: "ru-shkval-amur",
  name: "Shkval class of the Amur",
  navy: "ru",
  type: "gunboat",
  war: ["ww1", "ww2"],
  builder: "Baltic Works, Saint Petersburg; assembled near Khabarovsk",
  commissioned: "1910-08-15",
  last: "1910-10-03",
  fateText: "One lost in the Civil War; seven in service in 1945",
  text: "Eight turret gunboats for the Amur, among the first warships driven only by diesel engines. In 1914 most gave up their engines and guns to the other fleets. Rebuilt under new names, they fought China in 1929 and Japan in 1945.",
  carried: "Two 15.2 cm and four 12 cm guns when new; by 1944 eight 12 cm, four 13 cm or four 15.2 cm guns.",
  log: [
    { d: "1914-08", k: "s", t: "Only Shkval and Smerch stay in service.", one: true },
    { d: "1929-10-12", k: "b", t: "The monitors beat the Chinese river flotilla at the mouth of the Sungari.", one: true },
    { d: "1945-08-09", k: "b", t: "The monitors, all but Kirov, support the Red Army's advance up the Sungari toward Harbin.", one: true }
  ],
  losses: [
    { d: "1929-10", t: "Amur flotilla against China, all ships", killed: "3", wounded: "11", one: true },
    { d: "1945-08", t: "Advance up the Sungari", killed: "not found", wounded: "not found" }
  ],
  photo: { src: "ships/ru-shkval-amur.jpg", credit: "K. Chernitsky and E. Eltsberg, 1911", url: "https://commons.wikimedia.org/wiki/File:Shkval_gunboat.jpg", alt: "Photograph: Shkval", caption: "Shkval." },
  sources: [
    { title: "Мониторы типа «Шквал»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Мониторы_типа_«Шквал»" },
    { title: "Дзержинский (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Дзержинский_(монитор)" },
    { title: "Дальневосточный комсомолец (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Дальневосточный_комсомолец_(монитор)" },
    { title: "Красный Восток (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Красный_Восток_(монитор)" },
    { title: "Ленин (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Ленин_(монитор)" },
    { title: "Свердлов (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Свердлов_(монитор)" },
    { title: "Киров (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Киров_(монитор)" },
    { title: "Сун-Ят-Сен (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Сун-Ят-Сен_(монитор)" }
  ],
  roster: "classes"
},
{
  id: "ru-azov-danube",
  name: "Azov and the other Romanian monitors",
  navy: "ru",
  type: "gunboat",
  war: ["ww2"],
  builder: "Austro-Hungarian and Romanian yards",
  commissioned: "1904",
  last: "1915",
  fateText: "Returned to Romania in 1951",
  text: "Five Romanian monitors taken when Romania changed sides in August 1944. Two were Romanian built, three had served Austria-Hungary. Their crews were sent to camps and Soviet crews took over.",
  carried: "Mostly 12 cm guns, with smaller guns against aircraft.",
  log: [
    { d: "1944-08", k: "s", t: "The Romanian monitors surrender to the Danube flotilla.", one: true },
    { d: "1944-10-30", k: "s", t: "Azov and Kerch join the 1st Kerch brigade of river ships.", one: true }
  ],
  losses: [
    { d: "1944", t: "Soviet service, 1944 to 1945", killed: "none found", wounded: "not found", one: true }
  ],
  photo: { src: "ships/ru-azov-danube.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Romanian_river_monitor_Brătianu_in_1913.jpg", alt: "Photograph: The Romanian Brătianu, later Azov, in 1913", caption: "The Romanian Brătianu, later Azov, in 1913." },
  sources: [
    { title: "Мониторы типа «Азов»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Мониторы_типа_«Азов»" },
    { title: "Азов (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Азов_(монитор)" },
    { title: "Мариуполь (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Мариуполь_(монитор)" },
    { title: "Измаил (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Измаил_(монитор)" },
    { title: "Керчь (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Керчь_(монитор)" },
    { title: "Бердянск (монитор)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бердянск_(монитор)" }
  ],
  roster: "classes"
},
{
  id: "ru-floating-battery-3",
  name: "Floating Battery No. 3",
  navy: "ru",
  type: "coast-defense",
  war: ["ww2"],
  builder: "Sevastopol, on an unfinished battleship section",
  commissioned: "1941-08-16",
  fateText: "Lost off Sevastopol, June 1942",
  text: "A steel box anchored off Sevastopol to keep aircraft from the harbor. Sailors called her Touch-me-not. She claimed more than twenty aircraft.",
  carried: "Two 13 cm guns, four 7.6 cm guns, three or four 3.7 cm guns, machine guns.",
  log: [
    { d: "1941-08-03", k: "s", t: "The naval flag is raised over the battery." },
    { d: "1941-08-16", k: "s", t: "She is towed to her place off the Belbek valley." },
    { d: "1942-06-19", k: "f", t: "Out of ammunition, she is bombed. Her commander, Captain Lieutenant Moshensky, is killed." }
  ],
  losses: [
    { d: "1942-06-19", t: "Bombed off Sevastopol", killed: "29", wounded: "27", note: "Commander Moshensky among the dead", one: true }
  ],
  doubt: ["The sources give a different date or end for 1 ship. The list of ships shows both."],
  sources: [
    { title: "Не тронь меня (плавучая зенитная батарея)", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Не_тронь_меня_(плавучая_зенитная_батарея)" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-mo-boats",
  name: "MO, BMO and BO-2 submarine chasers",
  navy: "ru",
  type: "escort",
  war: ["ww2"],
  builder: "Various yards in the Soviet Union and the United States",
  fateText: "More than 80 on the list below",
  text: "Wooden boats of 56 tons that did everything: escorted convoys, landed raiders, laid smoke and hunted submarines. BMO boats were built with armor in besieged Leningrad. The larger BO-2 boats came from America.",
  carried: "MO-4: two 4.5 cm guns, two heavy machine guns, 24 depth charges.",
  log: [
    { d: "1944-12-05", k: "f", t: "Submarine U-365 torpedoes BO-230 in the Barents Sea. No one is saved.", one: true }
  ],
  losses: [
    { d: "1941", t: "Losses of the boats, 1941 to 1945", killed: "not found", wounded: "not found", note: "The dead of each boat, where known, stand in the list below" }
  ],
  sources: [
    { title: "Малые охотники проекта МО-4", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Малые_охотники_проекта_МО-4" },
    { title: "Бронированные малые охотники за подводными лодками проекта 194", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Бронированные_малые_охотники_за_подводными_лодками_проекта_194" },
    { title: "Большие охотники проекта 122 типа «БО-2»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Большие_охотники_проекта_122_типа_«БО-2»" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-motor-torpedo-boats",
  name: "G-5, D-3, Sh-4 and other torpedo boats",
  navy: "ru",
  type: "motor-torpedo-boat",
  war: ["ww2"],
  builder: "Various yards",
  fateText: "More than 100 on the list below",
  text: "Fast small boats designed by the aircraft builder Tupolev. The G-5 dropped its torpedoes over the stern and had to swerve out of their way. About 330 were built. The wooden D-3 was larger and could stay at sea in bad weather; 73 were built.",
  carried: "Two torpedoes; one or two heavy machine guns, rocket launchers on some.",
  log: [
    { d: "1941-07-13", k: "b", t: "G-5 boats attack a German convoy in the Irben Strait.", one: true },
    { d: "1942-07-08", k: "b", t: "G-5 boats fight Finnish ships off Someri.", one: true }
  ],
  losses: [
    { d: "1941", t: "Losses of the boats, 1941 to 1945", killed: "not found", wounded: "not found", note: "The dead of each boat, where known, stand in the list below" }
  ],
  photo: { src: "ships/ru-motor-torpedo-boats.jpg", credit: "Commons, photographer unknown", url: "https://commons.wikimedia.org/wiki/File:Kirov&TKA-G-5-1940.jpg", alt: "Photograph: A G-5 boat passes the cruiser Kirov, 1940", caption: "A G-5 boat passes the cruiser Kirov, 1940." },
  sources: [
    { title: "Торпедные катера типа «Г-5»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Торпедные_катера_типа_«Г-5»" },
    { title: "Торпедные катера типа «Комсомолец»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Торпедные_катера_типа_«Комсомолец»" },
    { title: "Торпедные катера типа «Д-3»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Торпедные_катера_типа_«Д-3»" },
    { title: "Торпедные катера типа «Ш-4»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Торпедные_катера_типа_«Ш-4»" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-armored-boats",
  name: "Armored boats, Projects 1124 and 1125",
  navy: "ru",
  type: "gunboat",
  war: ["ww2"],
  builder: "Various yards",
  fateText: "More than 30 on the list below",
  text: "River tanks: shallow armored boats with the turret of a T-28 or T-34 tank. They crossed the Volga to Stalingrad by night and led the way up the Danube to Budapest and Vienna.",
  carried: "Project 1124: two 7.6 cm tank guns. Project 1125: one 7.6 cm tank gun. Both with three or four machine guns.",
  log: [
    { d: "1942-10-09", k: "f", t: "BK-31 is sunk in the Volga at Stalingrad." }
  ],
  losses: [
    { d: "1941", t: "Losses of the boats, 1941 to 1945", killed: "not found", wounded: "not found", note: "The dead of each boat, where known, stand in the list below" }
  ],
  photo: { src: "ships/ru-armored-boats.jpg", credit: "David Holt, Commons", url: "https://commons.wikimedia.org/wiki/File:BK-1_class_armoured_boats_in_Kiev.jpg", alt: "Photograph: Armored boats in Kiev", caption: "Armored boats in Kiev.", license: "CC BY-SA 2.0" },
  sources: [
    { title: "Малые речные бронекатера проекта 1125", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Малые_речные_бронекатера_проекта_1125" },
    { title: "Дозорные бронекатера — бронекатера типа «Д»", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Дозорные_бронекатера_—_бронекатера_типа_«Д»" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-minesweeping-boats",
  name: "Minesweeping boats",
  navy: "ru",
  type: "minesweeper",
  war: ["ww2"],
  builder: "Various yards",
  fateText: "More than 60 on the list below",
  text: "Motor launches, fishing boats and river tugs with sweep gear. They cleared harbors and rivers, and carried troops when landings were short of boats.",
  carried: "Machine guns; one 4.5 cm gun on some.",
  log: [
    { d: "1943-11", k: "b", t: "Minesweeping boats ferry troops to the Eltigen beachhead and suffer heavily.", one: true }
  ],
  losses: [
    { d: "1941", t: "Losses of the boats, 1941 to 1945", killed: "not found", wounded: "not found", note: "The dead of each boat, where known, stand in the list below" }
  ],
  sources: [
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
},
{
  id: "ru-landing-boats",
  name: "Landing boats, tenders and ships",
  navy: "ru",
  type: "landing-craft",
  war: ["ww2"],
  builder: "Various yards in the Soviet Union and the United States",
  fateText: "More than 60 on the list below",
  text: "The Soviet Union began the war with almost no landing craft. Small motor boats and tenders were built by the dozen for Lake Ladoga and the Kerch Strait. American LCI ships came in 1945 for the war with Japan.",
  carried: "None to two machine guns; LCI ships four or five 20 mm guns.",
  log: [
    { d: "1943-11-01", k: "b", t: "Landing at Eltigen. Storms, mines and German landing barges destroy many boats within days." },
    { d: "1945-08-18", k: "f", t: "Japanese guns destroy five American built landing ships off Shumshu, the northernmost Kuril island.", one: true }
  ],
  losses: [
    { d: "1941", t: "Losses of the boats, 1941 to 1945", killed: "not found", wounded: "not found", note: "The dead of each boat, where known, stand in the list below" }
  ],
  photo: { src: "ships/ru-landing-boats.jpg", credit: "PIRZKHGL, Commons", url: "https://commons.wikimedia.org/wiki/File:Пам'ятник-мотобот.JPG", alt: "Photograph: A landing boat kept as a monument", caption: "A landing boat kept as a monument.", license: "CC BY-SA 3.0" },
  sources: [
    { title: "Десантный мотобот типа ДБ пр. 165", publisher: "Russian Wikipedia", url: "https://ru.wikipedia.org/wiki/Десантный_мотобот_типа_ДБ_пр._165" },
    { title: "Lists of shipwrecks, 1939 to 1945 (Soviet Navy entries)", publisher: "English Wikipedia", url: "https://en.wikipedia.org/wiki/Lists_of_shipwrecks" }
  ],
  roster: "classes"
}
]);
