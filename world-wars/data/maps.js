/* MAPS: campaign maps, drawn by assets/app.js on maps.html, in the backstory named by "story", and linked from each event in "places".
   box: [west, south, east, north] in degrees. East of 180 the count goes on, so Hawaii is 202.
   places: numbered in the order given. at: [longitude, latitude]. side: where the name goes (l, r, t or b; r if left out). shift: [x, y] in pixels, for a number that would cover another. events: ids of connected events.
   towns: other names for orientation, as [name, longitude, latitude, side].   seas: names set in the water or across a country.
   lines: "attack" (red arrow), "other" (blue arrow), "front" (red dashes), "border" (grey dashes), "route" (blue dots) or "coast" (thick red).
          points: [longitude, latitude] pairs. Lines with the same label share one row in the key.
   woods, roads: for a close-up map, where Natural Earth has too little detail. Lists of [longitude, latitude] outlines and lines.
   note: what is simplified. Say so honestly: arrows and lines here are drawn by hand from the text, not traced from a survey.
   After you add a map or change a box, run tools/build-map-shapes.js, which draws the coasts and rivers into data/map-shapes.js. */
WWH.maps([
{
  id: "prussia-germany", title: "Prussia and the making of Germany, 1701 to 1871", era: "road",
  box: [1, 46.9, 23.6, 56.3], rivers: 5,
  intro: "Seven places on the road from a Baltic kingdom to a German empire.",
  places: [
    { name: "Königsberg", at: [20.51, 54.71], side: "b", date: "18 January 1701", text: "The first Prussian king crowned himself here. The city is now Kaliningrad, in Russia." },
    { name: "Berlin", at: [13.4, 52.52], side: "r", date: "Capital of Prussia, and of Germany from 1871", text: "Bismarck took charge of the Prussian government here in September 1862." },
    { name: "Frankfurt", at: [8.68, 50.11], side: "b", date: "1849, 1866 and 1871", text: "The first elected German parliament met here. Prussia annexed the city in 1866, and the peace with France was signed here on 10 May 1871." },
    { name: "Königgrätz", at: [15.83, 50.21], side: "b", date: "3 July 1866", text: "Prussia defeated Austria and ended its say in German affairs. The town is now Hradec Králové, in the Czech Republic." },
    { name: "Bad Ems", at: [7.71, 50.33], side: "l", date: "13 July 1870", text: "The meeting of Wilhelm I and the French ambassador at this spa gave Bismarck his telegram." },
    { name: "Sedan", at: [4.94, 49.7], side: "l", date: "1 to 2 September 1870", text: "Napoleon III surrendered with his army." },
    { name: "Versailles", at: [2.12, 48.8], side: "b", date: "18 January 1871", text: "The German Empire was proclaimed in the Hall of Mirrors. In 1919 the treaty that punished Germany was signed in the same room.", events: ["franco-prussian-war", "versailles"] }
  ],
  towns: [["Paris", 2.35, 48.86, "r"], ["Hanover", 9.73, 52.37, "b"], ["Dresden", 13.74, 51.05, "l"], ["Breslau", 17.03, 51.11, "r"], ["Munich", 11.58, 48.14, "b"], ["Stuttgart", 9.18, 48.78, "b"], ["Strasbourg", 7.75, 48.58, "l"], ["Vienna", 16.37, 48.21, "r"]],
  seas: [["Prussia", 15.6, 53.2], ["Bavaria", 11.7, 49.0], ["France", 4.4, 47.6], ["Austria-Hungary", 19.3, 48.9], ["Russian Empire", 21.3, 52.3], ["Denmark", 9.2, 55.95], ["North Sea", 5, 54.6], ["Baltic Sea", 17.6, 55.4]],
  lines: [
    { kind: "border", label: "German Empire, 1871", points: [[8.65, 55.28], [9, 55.42], [9.6, 55.45]] },
    { kind: "border", label: "German Empire, 1871", points: [[21.05, 56.07], [21.4, 55.95], [21.6, 55.65], [22, 55.2], [22.6, 55.05], [22.85, 54.9], [22.75, 54.35], [22.55, 54.1], [22.6, 53.8], [22.2, 53.6], [21.6, 53.47], [21, 53.35], [20.5, 53.2], [20.2, 53.12], [19.7, 53.1], [19.3, 52.95], [18.75, 52.87], [18.4, 52.7], [18.1, 52.4], [17.75, 52.25], [17.8, 51.95], [17.95, 51.75], [18.2, 51.15], [18.6, 50.85], [19.05, 50.4], [19.2, 50.15], [18.9, 49.95], [18.6, 49.92], [18.3, 49.87], [17.9, 49.97], [17.6, 50.15], [17.7, 50.32], [17.35, 50.28], [16.9, 50.45], [17, 50.22], [16.7, 50.1], [16.2, 50.42], [16.35, 50.6], [15.8, 50.74], [15.3, 50.83], [15, 51], [14.8, 50.87], [14.3, 51], [13.9, 50.78], [13.5, 50.7], [13, 50.45], [12.5, 50.38], [12.1, 50.3], [12.5, 50], [12.4, 49.75], [12.7, 49.4], [13.1, 49.15], [13.5, 48.95], [13.83, 48.77], [13.5, 48.58], [13.4, 48.35], [12.95, 48.2], [12.85, 47.95], [13, 47.7], [13.05, 47.5], [12.75, 47.68], [12.2, 47.65], [11.6, 47.58], [11.2, 47.42], [10.9, 47.5], [10.45, 47.55], [10.25, 47.3], [9.75, 47.55], [9.2, 47.65], [8.6, 47.75], [8.4, 47.6], [7.6, 47.57], [7.2, 47.45], [7, 47.6], [6.95, 47.85], [7.1, 48.1], [7.15, 48.35], [7.1, 48.5], [6.9, 48.65], [6.5, 48.8], [6.2, 48.95], [5.95, 49.1], [5.9, 49.35], [5.97, 49.47], [6.35, 49.47], [6.5, 49.75], [6.2, 49.95], [6.13, 50.15], [5.95, 50.35], [5.95, 50.6], [6, 50.75], [6, 51], [6.2, 51.3], [6.1, 51.6], [5.95, 51.8], [6.4, 51.87], [6.75, 51.95], [7.05, 52.25], [7, 52.5], [6.75, 52.6], [7.05, 52.7], [7.2, 53.2]] },
    { kind: "route", label: "Southern edge of the North German Confederation, 1867 to 1870", points: [[6.37, 49.47], [6.85, 49.2], [7.3, 49.15], [7.3, 49.45], [7.6, 49.65], [7.9, 49.97], [8.25, 50.02], [8.7, 50.05], [9, 50.1], [9.5, 50.2], [9.6, 50.4], [10, 50.5], [10.6, 50.2], [11, 50.2], [11.4, 50.5], [11.9, 50.4], [12.1, 50.3]] }
  ],
  note: "The borders are approximate, drawn by hand. Prussia itself covered most of the north, but Saxony and some smaller states lay between its lands."
},
{
  id: "russo-japanese-war", title: "The Russo-Japanese War, 1904 to 1905", era: "road", story: "russo-japanese-war-account",
  box: [117.5, 32.2, 136.5, 45], rivers: 5,
  intro: "Two empires fought over Korea and Manchuria, mostly on Chinese soil.",
  places: [
    { name: "Port Arthur", at: [121.26, 38.81], side: "l", date: "February 1904 to January 1905", text: "Japan attacked the Russian fleet at anchor, then besieged the fortress until it surrendered.", events: ["port-arthur-1904"] },
    { name: "Yalu River", at: [124.4, 40.13], side: "r", date: "1 May 1904", text: "Japan's First Army forced the crossing from Korea into Manchuria." },
    { name: "Mukden", at: [123.43, 41.8], side: "l", date: "February to March 1905", text: "About half a million men fought here, after an earlier battle at Liaoyang to the south. Mukden is now Shenyang.", events: ["mukden-1905"] },
    { name: "Tsushima", at: [129.6, 34.6], side: "r", date: "27 to 28 May 1905", text: "Admiral Tōgō destroyed the Russian Baltic Fleet in the strait between Korea and Japan.", events: ["tsushima"] }
  ],
  towns: [["Vladivostok", 131.9, 43.12, "b"], ["Seoul", 126.98, 37.57, "r"], ["Changchun", 125.32, 43.88, "r"]],
  seas: [["Manchuria", 121.4, 43.6], ["Korea", 127.4, 39.3], ["Japan", 133.4, 34.75], ["Yellow Sea", 122.9, 35.9], ["Sea of Japan", 132.6, 39.6]],
  lines: [
    { kind: "attack", label: "Japan's First Army", points: [[126.7, 37.6], [125.8, 38.9], [124.75, 39.9]] },
    { kind: "attack", label: "Japan's First Army", points: [[124.2, 40.4], [123.7, 41], [123.45, 41.5]] },
    { kind: "other", label: "Russia's Baltic Fleet, on the last stretch of its voyage", points: [[126.2, 32.3], [127.8, 33.2], [129.2, 34.2]] },
    { kind: "route", label: "Railway that Russia handed to Japan", points: [[121.26, 38.95], [121.75, 39.4], [122.35, 40.3], [123.1, 41.2], [123.43, 41.8], [124.1, 42.6], [124.35, 43.2], [125.32, 43.88]] }
  ],
  note: "The arrows and the railway are approximate."
},
{
  id: "americans-in-france", title: "The Americans on the Western Front, 1917 to 1918", era: "ww1", story: "america-enters-ww1-account",
  box: [1.7, 47.85, 7.4, 51.25], rivers: 7,
  intro: "From the first deaths in Lorraine to the heights above Sedan.",
  places: [
    { name: "Bathelémont", at: [6.52, 48.7], side: "t", date: "3 November 1917", text: "A German raid killed three American soldiers, the first to die in battle in American units." },
    { name: "Badonviller", at: [6.89, 48.5], side: "b", date: "5 March 1918", text: "The Rainbow Division threw back a German raid with the help of Maryland's trench mortars.", events: ["badonviller-raid"] },
    { name: "Cantigny", at: [2.49, 49.66], side: "l", date: "28 to 31 May 1918", text: "The 1st Division won the first American attack by a whole division.", events: ["cantigny"] },
    { name: "Belleau Wood", at: [3.29, 49.07], side: "l", date: "1 to 26 June 1918", text: "Marines and soldiers cleared the wood near Château-Thierry in three weeks of close fighting.", events: ["belleau-wood"] },
    { name: "Saint-Mihiel", at: [5.54, 48.89], side: "l", date: "12 to 16 September 1918", text: "The US First Army cut off the German bulge in its first battle.", events: ["saint-mihiel"] },
    { name: "Bellicourt", at: [3.23, 49.96], side: "r", date: "29 September 1918", text: "II Corps, fighting with the British and Australians, broke into the Hindenburg Line over the Saint-Quentin Canal.", events: ["st-quentin-canal"] },
    { name: "Meuse-Argonne", at: [5.1, 49.25], side: "l", date: "26 September to 11 November 1918", text: "The largest American battle of the war was fought between the Argonne Forest and the Meuse.", events: ["meuse-argonne"] },
    { name: "Toul", at: [5.89, 48.68], side: "b", date: "12 October 1918", text: "Headquarters of the new US Second Army, which held the front east of Saint-Mihiel.", events: ["second-army-formed"] },
    { name: "Sedan", at: [4.94, 49.7], side: "r", date: "November 1918", text: "The Americans reached the heights above the town. The French entered it.", events: ["meuse-argonne", "armistice"] }
  ],
  towns: [["Paris", 2.35, 48.86, "l"], ["Compiègne", 2.83, 49.42, "l"], ["Reims", 4.03, 49.26, "b"], ["Verdun", 5.38, 49.16, "r"], ["Chaumont, Pershing's headquarters", 5.14, 48.11, "l"], ["Brussels", 4.35, 50.85, "r"], ["Metz", 6.18, 49.12, "r"]],
  seas: [["France", 3.6, 48.45], ["Belgium", 4.9, 50.45], ["Germany", 6.75, 50.2]],
  lines: [
    { kind: "front", label: "Front line about 18 July 1918", points: [[2.75, 51.13], [2.9, 50.85], [2.62, 50.63], [2.8, 50.42], [2.8, 50.2], [2.6, 50], [2.53, 49.68], [2.9, 49.5], [3.15, 49.36], [3.2, 49.1], [3.42, 49.05], [3.75, 49.08], [4.0, 49.2], [4.15, 49.27], [4.6, 49.19], [5.05, 49.2], [5.4, 49.27], [5.6, 49.1], [5.5, 48.9], [5.65, 48.84], [6.05, 48.93], [6.45, 48.75], [6.85, 48.5], [7.05, 48.2], [7.1, 47.85]] },
    { kind: "border", label: "Front line at the Armistice, 11 November 1918", points: [[3.75, 51.22], [3.75, 51], [3.85, 50.7], [4.05, 50.45], [4.2, 50.15], [4.4, 49.9], [4.75, 49.76], [4.98, 49.66], [5.25, 49.5], [5.45, 49.3], [5.75, 49.1], [6.05, 48.95]] },
    { kind: "other", label: "Main American attacks", points: [[5.12, 49.2], [5.08, 49.4], [4.98, 49.6]] },
    { kind: "other", label: "Main American attacks", points: [[5.95, 48.86], [5.85, 48.98]] }
  ],
  note: "The front lines and arrows are approximate, drawn by hand from general descriptions."
},
{
  id: "american-battles-1918", title: "The American battles of 1918", era: "ww1", story: "aef-divisions-account",
  box: [2.2, 48.4, 7.05, 51.1], rivers: 7,
  intro: "Twelve places where American divisions fought, from a raid in Lorraine in April to the Scheldt in November.",
  places: [
    { name: "Seicheprey", at: [5.8, 48.87], shift: [10, 0], side: "r", date: "20 to 21 April 1918", text: "The 26th Division from New England took the first big German raid on American troops.", events: ["seicheprey"] },
    { name: "Cantigny", at: [2.49, 49.66], side: "r", date: "28 to 31 May 1918", text: "The 1st Division took the village and held it.", events: ["cantigny"] },
    { name: "Belleau Wood", at: [3.29, 49.07], side: "l", date: "1 to 26 June 1918", text: "The 2nd Division, with its brigade of marines, fought for the wood for three weeks.", events: ["belleau-wood"] },
    { name: "The Marne", at: [3.51, 49.06], shift: [4, 4], side: "b", date: "15 to 17 July 1918", text: "The 3rd Division held the river bank against the last German offensive.", events: ["rock-of-the-marne", "second-marne"] },
    { name: "Soissons", at: [3.25, 49.32], side: "l", date: "18 to 22 July 1918", text: "The 1st and 2nd Divisions attacked beside the French, and the Germans began to pull back.", events: ["soissons-1918"] },
    { name: "Fismes", at: [3.68, 49.31], side: "t", date: "26 July to 4 September 1918", text: "The 42nd, 32nd, 28th, 4th and 77th Divisions followed the Germans from the Ourcq to the Vesle.", events: ["ourcq-fismette-1918"] },
    { name: "Saint-Mihiel", at: [5.54, 48.89], side: "l", date: "12 to 16 September 1918", text: "The new First Army cut off the bulge in the front in four days.", events: ["saint-mihiel", "first-army-formed"] },
    { name: "Meuse-Argonne", at: [5.1, 49.27], side: "r", date: "26 September to 11 November 1918", text: "The greatest American battle of the war. It has a map of its own.", events: ["meuse-argonne"] },
    { name: "Séchault", at: [4.74, 49.27], side: "b", date: "26 September to early October 1918", text: "Three Black regiments of the 93rd Division attacked here with the French. The 369th took the village on 29 September.", events: ["black-divisions-ww1"] },
    { name: "Bellicourt", at: [3.23, 49.96], side: "r", date: "27 September to 21 October 1918", text: "The 27th and 30th Divisions broke into the Hindenburg Line with the British and Australians.", events: ["st-quentin-canal"] },
    { name: "Blanc Mont", at: [4.51, 49.28], side: "t", date: "3 to 28 October 1918", text: "The 2nd Division took the ridge for the French Fourth Army, and the 36th followed the Germans to the Aisne.", events: ["blanc-mont"] },
    { name: "Oudenaarde", at: [3.6, 50.85], side: "l", date: "31 October to 11 November 1918", text: "The 37th and 91st Divisions fought their way to the Scheldt under the King of the Belgians.", events: ["flanders-americans-1918"] }
  ],
  towns: [["Paris", 2.35, 48.86, "b"], ["Reims", 4.03, 49.26, "b"], ["Verdun", 5.38, 49.16, "r"], ["Sedan", 4.94, 49.7, "r"], ["Metz", 6.18, 49.12, "r"], ["Amiens", 2.3, 49.89, "r"], ["Brussels", 4.35, 50.85, "r"], ["Nancy", 6.18, 48.69, "r"]],
  seas: [["France", 4, 48.6], ["Belgium", 4.9, 50.45], ["Germany", 6.6, 50.2]],
  lines: [
    { kind: "front", label: "Front line about 18 July 1918", points: [[2.75, 51.13], [2.9, 50.85], [2.62, 50.63], [2.8, 50.42], [2.8, 50.2], [2.6, 50], [2.53, 49.68], [2.9, 49.5], [3.15, 49.36], [3.2, 49.1], [3.42, 49.05], [3.75, 49.08], [4.0, 49.2], [4.15, 49.27], [4.6, 49.19], [5.05, 49.2], [5.4, 49.27], [5.6, 49.1], [5.5, 48.9], [5.65, 48.84], [6.05, 48.93], [6.45, 48.75], [6.85, 48.5], [7.05, 48.2], [7.1, 47.85]] },
    { kind: "border", label: "Front line at the Armistice, 11 November 1918", points: [[3.75, 51.22], [3.75, 51], [3.85, 50.7], [4.05, 50.45], [4.2, 50.15], [4.4, 49.9], [4.75, 49.76], [4.98, 49.66], [5.25, 49.5], [5.45, 49.3], [5.75, 49.1], [6.05, 48.95]] }
  ],
  note: "The front lines are approximate, drawn by hand from general descriptions."
},

{
  id: "meuse-argonne-1918", title: "The Meuse-Argonne offensive, 26 September to 11 November 1918", era: "ww1", story: "aef-divisions-account",
  box: [4.78, 49.17, 5.52, 49.72], rivers: 9,
  intro: "Five weeks to go the first ten miles or so, then eleven days to reach the hills above Sedan.",
  places: [
    { name: "Montfaucon", at: [5.142, 49.272], side: "t", date: "26 to 30 September 1918", text: "The hill was to fall on the first day. The 79th Division took it on the second, and the offensive stalled beyond it.", events: ["montfaucon-1918"] },
    { name: "Exermont", at: [4.999, 49.29], side: "r", date: "29 September to 4 October 1918", text: "The 35th Division was thrown back from here. The 1st Division took the village five days later.", events: ["exermont-1918"] },
    { name: "Binarville", at: [4.892, 49.24], side: "l", date: "30 September 1918", text: "A battalion of the 368th Infantry, from the 92nd Division, went into the village against orders.", events: ["black-divisions-ww1"] },
    { name: "The Lost Battalion", at: [4.918, 49.251], shift: [6, -8], side: "r", date: "2 to 7 October 1918", text: "About 550 men of the 77th Division were cut off below the Charlevaux road.", events: ["lost-battalion"] },
    { name: "Châtel-Chéhéry", at: [4.957, 49.281], side: "l", date: "7 to 10 October 1918", text: "The 82nd and 28th Divisions struck the Argonne forest from the side. Alvin York fought west of the village.", events: ["argonne-flank-1918"] },
    { name: "Consenvoye", at: [5.288, 49.287], side: "b", date: "From 8 October 1918", text: "The French XVII Corps attacked the hills east of the river, with the American 29th and 33rd Divisions, to get at the German guns there.", events: ["heights-of-the-meuse"] },
    { name: "Romagne", at: [5.085, 49.331], side: "b", date: "12 to 19 October 1918", text: "The 32nd, 42nd and 5th Divisions broke the Kriemhilde line in the hills around the village.", events: ["kriemhilde-1918"] },
    { name: "Grandpré", at: [4.872, 49.34], side: "l", date: "15 to 27 October 1918", text: "The 77th Division reached the river here, and the 78th Division then fought around the town until 27 October.", events: ["meuse-argonne"] },
    { name: "Bayonville", at: [5.011, 49.396], side: "l", date: "1 November 1918", text: "The last attack broke through. The 2nd and 89th Divisions went nearly four miles in a day.", events: ["meuse-argonne"] },
    { name: "Dun-sur-Meuse", at: [5.181, 49.388], side: "r", date: "3 to 10 November 1918", text: "The 5th Division crossed the river on both sides of the town and climbed the hills behind it.", events: ["meuse-crossing-1918"] },
    { name: "Létanne", at: [5.082, 49.545], side: "l", date: "10 to 11 November 1918", text: "Marines of the 2nd Division crossed the Meuse here on the last night of the war.", events: ["meuse-crossing-1918", "armistice"] },
    { name: "Sedan", at: [4.941, 49.702], side: "l", date: "7 November 1918", text: "The 42nd Division reached the hills across the river. The railway through the town had been the goal from the start.", events: ["meuse-argonne", "armistice"] }
  ],
  towns: [["Varennes", 5.034, 49.226, "l"], ["Damvillers", 5.399, 49.34, "t"], ["Stenay", 5.187, 49.491, "l"], ["Buzancy", 4.954, 49.424, "l"], ["Mouzon", 5.077, 49.607, "r"], ["Jametz", 5.385, 49.428, "l"], ["Beaumont", 5.41, 49.245, "b"]],
  seas: [["Argonne forest", 4.93, 49.215]],
  lines: [
    { kind: "border", label: "Front on the morning of 26 September 1918", points: [[4.918, 49.204], [4.934, 49.194], [4.955, 49.185], [4.974, 49.187], [4.993, 49.19], [5.009, 49.194], [5.039, 49.2], [5.059, 49.202], [5.089, 49.202], [5.114, 49.202], [5.134, 49.206], [5.149, 49.213], [5.167, 49.226], [5.185, 49.236], [5.205, 49.243], [5.233, 49.247], [5.273, 49.252], [5.318, 49.257], [5.36, 49.256], [5.41, 49.257], [5.44, 49.248], [5.474, 49.243]] },
    { kind: "coast", label: "The Kriemhilde line, the main German position", points: [[4.891, 49.332], [4.917, 49.352], [4.928, 49.349], [4.953, 49.353], [4.987, 49.348], [5.012, 49.351], [5.039, 49.346], [5.069, 49.339], [5.097, 49.335], [5.123, 49.338], [5.149, 49.346], [5.171, 49.35], [5.183, 49.348], [5.213, 49.341], [5.248, 49.34], [5.271, 49.347], [5.333, 49.34], [5.418, 49.338]] },
    { kind: "front", label: "Front on 31 October, before the last attack", points: [[4.857, 49.362], [4.875, 49.359], [4.91, 49.358], [4.923, 49.353], [4.944, 49.352], [4.984, 49.353], [4.992, 49.356], [5.004, 49.359], [5.019, 49.358], [5.039, 49.359], [5.057, 49.362], [5.082, 49.362], [5.092, 49.363], [5.097, 49.369], [5.12, 49.373], [5.137, 49.368], [5.148, 49.356], [5.164, 49.349], [5.169, 49.344], [5.185, 49.333], [5.213, 49.33], [5.238, 49.329], [5.253, 49.326], [5.253, 49.32], [5.267, 49.318], [5.302, 49.311], [5.322, 49.317], [5.357, 49.308], [5.367, 49.308], [5.381, 49.3], [5.391, 49.287], [5.398, 49.267], [5.412, 49.257]] },
    { kind: "route", label: "Front at the Armistice, 11 November 1918", points: [[4.949, 49.681], [4.976, 49.661], [5.009, 49.649], [5.031, 49.631], [5.042, 49.616], [5.076, 49.601], [5.088, 49.591], [5.083, 49.58], [5.07, 49.564], [5.089, 49.551], [5.103, 49.537], [5.123, 49.544], [5.143, 49.551], [5.155, 49.548], [5.159, 49.53], [5.169, 49.514], [5.175, 49.502], [5.246, 49.495], [5.251, 49.485], [5.292, 49.482], [5.316, 49.476], [5.335, 49.456], [5.364, 49.447], [5.395, 49.434], [5.38, 49.411], [5.397, 49.391], [5.414, 49.378], [5.42, 49.361], [5.423, 49.342], [5.43, 49.32], [5.441, 49.304], [5.436, 49.293], [5.435, 49.27], [5.434, 49.249], [5.444, 49.244], [5.474, 49.243]] },
    { kind: "other", label: "Main attacks", points: [[5.07, 49.204], [5.078, 49.232], [5.075, 49.262]] },
    { kind: "other", label: "Main attacks", points: [[5.125, 49.208], [5.13, 49.232], [5.13, 49.253]] },
    { kind: "other", label: "Main attacks", points: [[5.225, 49.25], [5.222, 49.28], [5.205, 49.312]] },
    { kind: "other", label: "Main attacks", points: [[5.33, 49.26], [5.34, 49.28], [5.345, 49.303]] },
    { kind: "other", label: "Main attacks", points: [[5.05, 49.365], [5.06, 49.42], [5.05, 49.5]] },
    { kind: "other", label: "Main attacks", points: [[5.19, 49.355], [5.24, 49.36], [5.3, 49.378]] }
  ],
  note: "The lines were traced from the map that American headquarters printed for Pershing's report of 20 November 1918, and are good to about half a mile. The army's map leaves gaps in the Kriemhilde line, which are joined up here. The arrows are drawn by hand."
},

{
  id: "belleau-wood-1918",
  title: "Belleau Wood, day by day, June 1918",
  era: "ww1",
  story: "marine-brigade-account",
  box: [3.2603, 49.0502, 3.3221, 49.0914],
  rivers: 9,
  intro: "The whole battle fits on a square of ground less than three miles across. The wood itself is about a mile and a half from end to end.",
  places: [
    {name: "Lucy-le-Bocage", at: [3.2794, 49.058], side: "l", date: "1 to 5 June", text: "The 2nd Division digs in on both sides of the village, across the way to Paris. By 4 June the German advance has been stopped in front of its line.", events: ["belleau-wood"]},
    {name: "Hill 142", at: [3.2741, 49.0817], side: "l", date: "6 June, 3:45 in the morning", text: "Julius S. Turrill's battalion attacks northward through the wheat and takes the hill. Ernest A. Janson earns the first marine Medal of Honor of the war here.", events: ["belleau-wood", "marines-6-june-1918"]},
    {name: "The wheat field", at: [3.285, 49.073], side: "t", date: "6 June, 5 in the afternoon", text: "Benjamin S. Berry's battalion crosses about 400 yards of open wheat toward the wood and is shot down. The reporter Floyd Gibbons is hit beside it.", events: ["belleau-wood", "marines-6-june-1918"]},
    {name: "Bouresches", at: [3.3094, 49.0627], side: "r", date: "6 June, evening", text: "Marines of the 6th Regiment take the village with a few dozen men and keep it against every counterattack.", events: ["belleau-wood", "marines-6-june-1918"]},
    {name: "The southern end", at: [3.2902, 49.0603], side: "l", date: "6 to 10 June", text: "Berton W. Sibley's battalion gets into the trees on 6 June. An attack on 8 June fails. On 9 June the marines pull back so that the guns can shell the wood, and on the 10th John A. Hughes's battalion goes in again.", events: ["belleau-wood", "marines-6-june-1918"]},
    {name: "The narrow middle", at: [3.298, 49.0666], side: "r", date: "11 June", text: "Frederic M. Wise's battalion attacks from the west, loses its way in the mist and crosses the waist of the wood instead of turning north. Headquarters reports by mistake that the wood is taken.", events: ["belleau-wood"]},
    {name: "The northern half", at: [3.2965, 49.0713], side: "r", date: "12 to 22 June", text: "Part of it is taken on 12 June. A gas bombardment follows on the night of the 13th. The army's 7th Infantry then relieves the marines for a week and cannot clear the rest.", events: ["belleau-wood"]},
    {name: "The last corner", at: [3.2932, 49.0765], side: "l", date: "23 to 26 June", text: "After 14 hours of shelling, Maurice E. Shearer's battalion attacks at five in the afternoon on 25 June. The next morning Shearer reports the wood clear.", events: ["belleau-wood"]}
  ],
  towns: [["Torcy", 3.2825, 49.0887, "l"], ["Belleau", 3.2951, 49.0852, "r"], ["Triangle farm", 3.3071, 49.0517, "l"], ["American cemetery today", 3.2935, 49.0799, "r"]],
  seas: [["Belleau Wood", 3.3081, 49.0684]],
  woods: [
    [[3.2913, 49.0787], [3.2931, 49.0783], [3.2951, 49.0771], [3.2976, 49.0765], [3.2989, 49.0751], [3.2992, 49.0739], [3.3017, 49.0726], [3.3006, 49.0716], [3.2989, 49.0713], [3.2992, 49.0695], [3.3003, 49.0681], [3.3011, 49.0659], [3.3017, 49.0643], [3.3017, 49.063], [3.3003, 49.0616], [3.2978, 49.0612], [3.2951, 49.0605], [3.2931, 49.06], [3.2896, 49.0589], [3.2873, 49.0587], [3.2872, 49.0598], [3.2885, 49.0609], [3.2903, 49.0618], [3.2913, 49.063], [3.2931, 49.0641], [3.2937, 49.0654], [3.2944, 49.0668], [3.2948, 49.0687], [3.2931, 49.069], [3.2921, 49.0705], [3.2913, 49.071], [3.289, 49.0708], [3.2873, 49.0717], [3.2876, 49.0735], [3.289, 49.0753], [3.2887, 49.0762], [3.2896, 49.0775]],
    [[3.2753, 49.0722], [3.2771, 49.0724], [3.2787, 49.0713], [3.2814, 49.0729], [3.2828, 49.0717], [3.2825, 49.0702], [3.2801, 49.0697], [3.2787, 49.0695], [3.2783, 49.0672], [3.2767, 49.0659], [3.2733, 49.0652], [3.2753, 49.0661], [3.2746, 49.0681], [3.2756, 49.0699], [3.275, 49.0714]]
  ],
  roads: [
    [[3.2794, 49.058], [3.2805, 49.0614], [3.2821, 49.0654], [3.2825, 49.0668], [3.281, 49.0686], [3.2831, 49.0704], [3.2835, 49.0722], [3.2821, 49.0735], [3.2797, 49.0784], [3.279, 49.0829], [3.2814, 49.0879], [3.2825, 49.0887], [3.2819, 49.0928]],
    [[3.2825, 49.0887], [3.289, 49.0872], [3.2931, 49.0858], [3.2951, 49.0852], [3.2948, 49.0829], [3.3019, 49.0798], [3.3074, 49.0753], [3.3108, 49.0741], [3.3131, 49.0757], [3.3156, 49.0738], [3.319, 49.0734], [3.3238, 49.0746], [3.3279, 49.0742]],
    [[3.3142, 49.0746], [3.3122, 49.0695], [3.3123, 49.0677], [3.3101, 49.065], [3.3094, 49.0627]],
    [[3.2794, 49.058], [3.2814, 49.0569], [3.2835, 49.056], [3.2869, 49.0572], [3.291, 49.0587], [3.2978, 49.0598], [3.3026, 49.0609], [3.306, 49.0623], [3.3094, 49.0626], [3.3135, 49.0605], [3.3169, 49.0569], [3.3191, 49.0539], [3.3246, 49.0522], [3.3279, 49.0502]],
    [[3.2821, 49.0636], [3.2876, 49.0663], [3.2903, 49.069], [3.2917, 49.0739]],
    [[3.2794, 49.058], [3.2801, 49.0569], [3.2794, 49.0542], [3.2814, 49.0524], [3.2801, 49.0493]],
    [[3.2794, 49.058], [3.2767, 49.0584], [3.2678, 49.0585], [3.2589, 49.0578]]
  ],
  lines: [
    {kind: "border", label: "American line on 4 June", points: [[3.2593, 49.0756], [3.2599, 49.0766], [3.263, 49.0768], [3.2651, 49.0757], [3.2671, 49.0754], [3.2678, 49.0744], [3.2692, 49.0755], [3.2698, 49.0748], [3.2719, 49.0744], [3.273, 49.074], [3.2753, 49.0739], [3.2776, 49.073], [3.2783, 49.0717], [3.2794, 49.0699], [3.2784, 49.0681], [3.2783, 49.067], [3.2769, 49.0664], [3.2784, 49.0653], [3.2789, 49.0641], [3.2804, 49.0612], [3.2828, 49.0594], [3.2839, 49.0576], [3.2855, 49.0569], [3.2896, 49.0569], [3.2951, 49.0567], [3.2967, 49.0564], [3.2976, 49.0569], [3.2999, 49.0565], [3.3022, 49.0571], [3.3033, 49.0562], [3.3063, 49.0555], [3.3081, 49.0565], [3.309, 49.0566], [3.3097, 49.0547], [3.3094, 49.0499]]},
    {kind: "front", label: "American line on 10 July, reached in the wood by 26 June", points: [[3.2596, 49.0877], [3.2617, 49.0865], [3.2678, 49.0854], [3.273, 49.0845], [3.2743, 49.0838], [3.276, 49.0838], [3.2787, 49.0831], [3.2795, 49.0817], [3.2842, 49.0807], [3.2896, 49.0793], [3.2937, 49.0788], [3.2958, 49.0774], [3.2981, 49.0768], [3.2989, 49.076], [3.3003, 49.0748], [3.2995, 49.0739], [3.3006, 49.0732], [3.3019, 49.0735], [3.303, 49.0723], [3.3006, 49.0713], [3.2992, 49.0707], [3.2995, 49.0698], [3.3006, 49.0693], [3.3019, 49.0659], [3.303, 49.0652], [3.303, 49.0644], [3.3044, 49.0639], [3.3053, 49.0632], [3.3071, 49.0632], [3.3081, 49.0648], [3.3088, 49.0651], [3.3118, 49.0634], [3.3111, 49.0623], [3.3112, 49.0596], [3.312, 49.0582], [3.3101, 49.0533], [3.3098, 49.0515], [3.3122, 49.0499]]},
    {kind: "route", label: "Ground held in the wood about 12 June, roughly", points: [[3.2875, 49.0722], [3.2913, 49.0716], [3.2951, 49.0723], [3.2984, 49.072], [3.3015, 49.0724]]},
    {kind: "attack", label: "Attacks of 6 June", points: [[3.2705, 49.0759], [3.2719, 49.0783], [3.2735, 49.0802]]},
    {kind: "attack", label: "Attacks of 6 June", points: [[3.2782, 49.0705], [3.2821, 49.0705], [3.2864, 49.0716]]},
    {kind: "attack", label: "Attacks of 6 June", points: [[3.2842, 49.0569], [3.2864, 49.0582], [3.2894, 49.0592]]},
    {kind: "attack", label: "Attacks of 6 June", points: [[3.3019, 49.0564], [3.3049, 49.0587], [3.3081, 49.0614]]},
    {kind: "other", label: "Later attacks, 10 to 25 June", points: [[3.2951, 49.0578], [3.2959, 49.0605], [3.2962, 49.0636]]},
    {kind: "other", label: "Later attacks, 10 to 25 June", points: [[3.2831, 49.0653], [3.2883, 49.0659], [3.2935, 49.0664]]},
    {kind: "other", label: "Later attacks, 10 to 25 June", points: [[3.2921, 49.0695], [3.2932, 49.0722], [3.2935, 49.0747]]}
  ],
  note: "The lines of 4 June and 10 July, the woods, the roads and the villages were traced from the map that the American Battle Monuments Commission printed in 1938. They are good to about 200 yards. The arrows and the dotted line are drawn by hand from written accounts, which do not agree on how far the marines had come on each day."
},
{
  id: "western-front", title: "The Western Front, 1914 to 1918", era: "ww1",
  box: [0.6, 47.4, 8.2, 51.7], rivers: 6,
  intro: "After the first autumn the line hardly moved for more than three years.",
  places: [
    { name: "The Marne", at: [3.2, 48.96], side: "b", date: "September 1914", text: "French and British armies turned the Germans back near Paris.", events: ["marne"] },
    { name: "Ypres", at: [2.89, 50.85], side: "r", date: "1915 and 1917", text: "Poison gas in April 1915, then the mud of Passchendaele in 1917.", events: ["second-ypres", "passchendaele"] },
    { name: "Verdun", at: [5.38, 49.16], side: "r", date: "February to December 1916", text: "The longest battle of the war. France held on.", events: ["verdun"] },
    { name: "The Somme", at: [2.72, 50.05], side: "r", date: "July to November 1916", text: "More than 57,000 British losses on the first day.", events: ["somme"] },
    { name: "Amiens", at: [2.3, 49.89], side: "l", date: "8 August 1918", text: "The Hundred Days began here and ended with the war.", events: ["hundred-days"] },
    { name: "Compiègne", at: [2.9, 49.42], side: "l", date: "11 November 1918", text: "Germany signed the Armistice in a railway carriage in the forest.", events: ["armistice"] }
  ],
  towns: [["Paris", 2.35, 48.86, "l"], ["Brussels", 4.35, 50.85, "r"], ["Reims", 4.03, 49.26, "b"], ["Strasbourg", 7.75, 48.58, "l"], ["Cologne", 6.96, 50.94, "l"]],
  seas: [["France", 3.9, 48], ["Belgium", 4.9, 50.45], ["Germany", 7.4, 50.2]],
  lines: [{ kind: "front", label: "Front line, late 1914 to early 1917", points: [[2.73, 51.14], [2.86, 51], [3.0, 50.87], [2.9, 50.68], [2.78, 50.45], [2.82, 50.28], [2.72, 50.02], [2.82, 49.87], [2.75, 49.7], [2.98, 49.56], [3.35, 49.42], [4.05, 49.31], [4.85, 49.2], [5.35, 49.32], [5.62, 49.12], [5.5, 48.9], [6.05, 48.88], [6.65, 48.55], [7.05, 48.2], [7.12, 47.75], [7.1, 47.5]] }],
  note: "The front line is approximate, and it moved by some kilometres in many places."
},
{
  id: "romanovs", title: "The last journey of the Romanovs, 1917 to 1918", era: "ww1", story: "last-tsar-account",
  box: [27, 51.8, 74, 62.6], rivers: 3,
  intro: "The family was sent to Siberia, then brought back to the Urals.",
  places: [
    { name: "Tsarskoye Selo", at: [30.4, 59.72], side: "r", date: "March to August 1917", text: "Nicholas II and his family were held under guard in the Alexander Palace near Petrograd.", events: ["february-revolution"] },
    { name: "Tobolsk", at: [68.25, 58.2], side: "t", date: "August 1917 to spring 1918", text: "They were held in the former governor's house.", events: ["romanovs-to-siberia"] },
    { name: "Yekaterinburg", at: [60.6, 56.84], side: "b", date: "April to July 1918", text: "Nicholas, Alexandra and Maria were brought here on 30 April, and the other children on 23 May. All were shot on 17 July.", events: ["romanovs-yekaterinburg", "romanov-murder"] },
    { name: "Alapayevsk", at: [61.7, 57.85], shift: [6, -8], side: "t", date: "18 July 1918", text: "The empress's sister, five other Romanovs, a nun and a secretary were killed at a mine.", events: ["alapayevsk"] }
  ],
  towns: [["Moscow", 37.62, 55.75, "r"], ["Tyumen", 65.53, 57.15, "b"], ["Omsk", 73.37, 54.99, "l"], ["Perm", 56.25, 58.01, "t"]],
  seas: [["Russia", 46, 57], ["Siberia", 69.5, 60.8]],
  lines: [
    { kind: "route", label: "By train and river steamer to Tobolsk, August 1917", points: [[30.4, 59.72], [39.9, 59.22], [49.66, 58.6], [56.25, 58.01], [60.6, 56.84], [65.53, 57.15], [66.6, 57.6], [68.25, 58.2]] },
    { kind: "attack", label: "Nicholas, Alexandra and Maria to Yekaterinburg, April 1918", points: [[68, 57.85], [65.9, 56.9], [71.6, 55.2], [66.5, 56], [61.4, 56.65]] }
  ],
  note: "The routes are sketches. In April 1918 the train was stopped near Omsk and sent back."
},
{
  id: "poland-1939", title: "The invasion of Poland, 1939", era: "ww2", story: "invasion-of-poland-account",
  box: [14, 47.9, 30.2, 56], rivers: 5,
  intro: "Germany attacked from three sides on 1 September and the Soviet Union from the fourth on 17 September.",
  places: [
    { name: "Gleiwitz", at: [18.67, 50.29], side: "l", date: "31 August", text: "SS men posing as Poles seized the radio station, to give Hitler an excuse." },
    { name: "Wieluń", at: [18.57, 51.22], side: "r", date: "1 September", text: "German aircraft bombed the sleeping town before dawn.", events: ["invasion-of-poland"] },
    { name: "Westerplatte", at: [18.67, 54.41], side: "r", date: "1 to 7 September", text: "About 200 men held a depot at the mouth of Danzig harbour for almost seven days." },
    { name: "Kraków", at: [19.94, 50.06], side: "b", date: "6 September", text: "The city fell to Army Group South." },
    { name: "The Bzura", at: [19.7, 52.12], side: "t", date: "9 to 19 September", text: "Poland's main counterattack, and the largest battle of the campaign." },
    { name: "Brest", at: [23.7, 52.1], side: "r", date: "14 to 22 September", text: "German tanks reached the city, then handed it to the Red Army.", events: ["soviet-invasion-poland"] },
    { name: "Warsaw", at: [21.01, 52.23], side: "r", date: "28 September", text: "The capital surrendered after a siege of nearly three weeks." },
    { name: "Kock", at: [22.45, 51.64], side: "b", date: "6 October", text: "The last sizeable Polish force surrendered." }
  ],
  towns: [["Poznań", 16.93, 52.41, "b"], ["Königsberg", 20.5, 54.71, "r"], ["Vilnius", 25.28, 54.69, "r"], ["Lwów", 24.03, 49.84, "l"], ["Breslau", 17.03, 51.11, "l"], ["Grodno", 23.83, 53.68, "l"]],
  seas: [["Germany", 15.2, 53.3], ["East Prussia", 21.2, 54.12], ["Soviet Union", 28.65, 52.6], ["Lithuania", 23.7, 55.4], ["Slovakia", 19.2, 48.6], ["Baltic Sea", 17.6, 55.4]],
  lines: [
    { kind: "attack", label: "German attacks", points: [[16.4, 53.95], [17.6, 53.7], [18.7, 53.45]] },
    { kind: "attack", label: "German attacks", points: [[20.7, 53.65], [21.9, 53], [23.3, 52.35]] },
    { kind: "attack", label: "German attacks", points: [[17.5, 51.4], [18.9, 51.6], [20.5, 52]] },
    { kind: "attack", label: "German attacks", points: [[17.9, 49.95], [18.7, 49.85], [19.55, 50]] },
    { kind: "other", label: "Soviet advance from 17 September", points: [[28.8, 54.05], [26.6, 53.95], [24.5, 53.75]] },
    { kind: "other", label: "Soviet advance from 17 September", points: [[28.4, 50.2], [26.6, 50.1], [24.7, 49.92]] },
    { kind: "border", label: "Poland's border before the invasion", points: [[18.0, 54.83], [17.85, 54.45], [17.4, 53.95], [17.35, 53.6], [17.0, 53.3], [16.7, 53.05], [15.9, 52.75], [15.85, 52.3], [16.2, 51.9], [16.6, 51.65], [17.2, 51.6], [17.85, 51.2], [18.3, 51.05], [18.65, 50.85], [18.7, 50.5], [18.95, 50.35], [18.7, 50.2], [18.35, 49.95], [18.55, 49.55], [19, 49.4], [19.5, 49.55], [20.07, 49.18], [20.9, 49.35], [22, 49.25], [22.55, 49.08], [23.5, 48.6], [24.6, 47.98], [25.2, 48.1], [26.4, 48.53], [26.2, 49.3], [26.2, 50], [26.6, 50.4], [27.2, 50.7], [27.6, 51.5], [27.2, 52.1], [27.2, 52.8], [26.85, 53.25], [26.7, 53.8], [27.15, 54.1], [27.4, 54.5], [27.95, 54.85], [28.2, 55.4], [27.6, 55.8], [26.6, 55.67], [26.2, 55.25], [25.7, 54.95], [25, 54.8], [24.6, 54.4], [23.9, 54], [23.3, 54.25], [22.8, 54.35], [22.6, 53.95], [22.35, 53.7], [21.6, 53.45], [20.9, 53.3], [20.3, 53.12], [19.95, 53.3], [19.55, 53.5], [19, 53.6], [18.85, 53.95], [18.4, 54.15], [18.5, 54.42]] },
    { kind: "front", label: "Dividing line agreed on 28 September", points: [[22.1, 53.5], [21.6, 53.1], [22.1, 52.65], [23.2, 52.3], [23.65, 52.05], [23.6, 51.5], [24.1, 50.6], [23.5, 50.3], [22.8, 50.05], [22.8, 49.7], [22.6, 49.1]] }
  ],
  note: "Borders and arrows are approximate, and the arrows show only the main thrusts. The dates are all in 1939."
},
{
  id: "operation-sea-lion", title: "Operation Sea Lion, 1940", era: "ww2", story: "operation-sea-lion-account",
  box: [-3.4, 49.3, 5, 52.1], rivers: 6,
  intro: "The army wanted to land along the whole south coast. The navy could protect only a narrow strip.",
  places: [
    { name: "Dunkirk", at: [2.38, 51.04], side: "r", date: "26 May to 4 June 1940", text: "More than 338,000 Allied soldiers escaped, but most of their heavy equipment stayed behind.", events: ["dunkirk"] },
    { name: "Folkestone", at: [1.17, 51.08], side: "t", date: "Planned for September 1940", text: "The eastern end of the landings in the final plan. Airborne troops were to come down near Hythe, next door.", events: ["sea-lion"] },
    { name: "Brighton", at: [-0.14, 50.83], side: "t", date: "Planned for September 1940", text: "The western end of the landings in the final plan." },
    { name: "London", at: [-0.12, 51.51], side: "l", date: "7 September 1940", text: "Mass bombing began. That evening the code word Cromwell warned that invasion was thought to be imminent.", events: ["battle-of-britain"] }
  ],
  towns: [["Lyme Bay", -2.9, 50.68, "t"], ["Ramsgate", 1.42, 51.33, "t"], ["Calais", 1.86, 50.95, "b"], ["Portsmouth", -1.09, 50.8, "t"], ["Antwerp", 4.4, 51.22, "b"]],
  seas: [["England", -1.7, 51.75], ["France", 2.4, 49.95], ["Belgium", 4.2, 50.7], ["English Channel", -1.2, 50.1], ["North Sea", 3, 51.85]],
  lines: [
    { kind: "border", label: "The wide front that the army asked for", points: [[1.6, 51.28], [1.45, 51.05], [1, 50.8], [0.2, 50.62], [-0.8, 50.55], [-1.9, 50.42], [-2.85, 50.58]] },
    { kind: "coast", label: "Landing coast in the final plan", points: [[1.17, 51.07], [0.97, 50.93], [0.6, 50.86], [0.26, 50.74], [-0.14, 50.82]] }
  ],
  note: "Both landing fronts are approximate. The invasion never took place."
},
{
  id: "leningrad", title: "The siege of Leningrad, 1941 to 1944", era: "ww2", story: "siege-of-leningrad-account",
  box: [28.9, 59.2, 34, 61.1], rivers: 9,
  intro: "The ring had one gap: Lake Ladoga.",
  places: [
    { name: "Mga", at: [31.06, 59.76], side: "b", date: "End of August 1941", text: "The Germans took the rail junction and cut the last railway to the rest of the country." },
    { name: "Shlisselburg", at: [31.03, 59.94], side: "r", date: "8 September 1941", text: "Its fall closed the last road. In January 1943 Soviet forces opened a narrow corridor just south of the lake." },
    { name: "Tikhvin", at: [33.52, 59.65], side: "b", date: "November to December 1941", text: "The Germans took the railway town that fed the lake route, and lost it again a month later." },
    { name: "Road of Life", at: [31.35, 60.06], side: "r", date: "From 22 November 1941", text: "Trucks crossed the frozen lake with food and took people out." },
    { name: "River Svir", at: [33.5, 60.75], side: "b", date: "Autumn 1941", text: "Finland's army stopped here and went no further." },
    { name: "Leningrad", at: [30.32, 59.94], side: "t", date: "27 January 1944", text: "Guns fired a salute over the city. The siege was over after 872 days.", events: ["leningrad"] }
  ],
  towns: [["Kronstadt", 29.77, 59.99, "l"]],
  seas: [["Lake Ladoga", 31.9, 60.6], ["Gulf of Finland", 29.45, 60.1]],
  lines: [
    { kind: "front", label: "German front, winter of 1941 to 1942", points: [[30.12, 59.85], [30.32, 59.77], [30.55, 59.73], [30.78, 59.78], [30.95, 59.86], [31.03, 59.93], [31.25, 59.9], [31.35, 59.75], [31.6, 59.58], [32.02, 59.45], [31.9, 59.22]] },
    { kind: "border", label: "Finnish front north of the city", points: [[29.96, 60.17], [30.2, 60.25], [30.55, 60.35], [30.95, 60.42]] },
    { kind: "route", label: "The Road of Life over the ice", points: [[31.08, 60.06], [31.35, 60.06], [31.56, 60.02]] }
  ],
  note: "The lines are approximate. A pocket that the Red Army kept on the coast west of the city is not shown."
},
{
  id: "eastern-front", title: "The Eastern Front, 1941 to 1945", era: "ww2",
  box: [11, 43.5, 48.5, 61.3], rivers: 4,
  intro: "The Germans came within reach of Moscow and the Volga, and were driven back to Berlin.",
  places: [
    { name: "Leningrad", at: [30.32, 59.94], side: "r", date: "September 1941 to January 1944", text: "Cut off and starved for 872 days.", events: ["leningrad"] },
    { name: "Kyiv", at: [30.52, 50.45], side: "b", date: "29 to 30 September 1941", text: "33,771 Jews were shot in two days at the ravine of Babyn Yar.", events: ["babyn-yar"] },
    { name: "Moscow", at: [37.62, 55.75], side: "r", date: "December 1941", text: "Fresh Soviet armies drove the Germans away from the city.", events: ["moscow-1941"] },
    { name: "Stalingrad", at: [44.5, 48.7], side: "t", date: "August 1942 to February 1943", text: "The German 6th Army was surrounded and its survivors surrendered.", events: ["stalingrad"] },
    { name: "Kursk", at: [36.19, 51.73], side: "r", date: "July to August 1943", text: "Germany attacked a bulge in the Soviet line and failed.", events: ["kursk"] },
    { name: "Belarus", at: [27.56, 53.9], side: "b", date: "June to August 1944", text: "Operation Bagration destroyed the German Army Group Centre.", events: ["bagration"] },
    { name: "Warsaw", at: [21.01, 52.23], side: "b", date: "August to October 1944", text: "The Polish Home Army rose and fought for 63 days.", events: ["warsaw-uprising"] },
    { name: "Berlin", at: [13.4, 52.52], side: "b", date: "April to May 1945", text: "The Red Army fought its way in, and Hitler killed himself.", events: ["berlin"] }
  ],
  towns: [["Riga", 24.1, 56.95, "l"], ["Odesa", 30.73, 46.48, "r"]],
  seas: [["Black Sea", 34, 43.9], ["Baltic Sea", 18.6, 56.4], ["Soviet Union", 43, 53.7]],
  lines: [
    { kind: "attack", label: "Germany's three army groups, summer 1941", points: [[22, 55], [25.5, 57.2], [29.4, 59.2]] },
    { kind: "attack", label: "Germany's three army groups, summer 1941", points: [[23.4, 52.9], [28.5, 54.4], [33, 55]] },
    { kind: "attack", label: "Germany's three army groups, summer 1941", points: [[24.3, 50.9], [27.5, 50.9], [29.6, 50.65]] }
  ],
  note: "The arrows show only the first main directions of the invasion of 22 June 1941."
},
{
  id: "pacific", title: "The war in the Pacific, 1941 to 1945", era: "ww2", story: "road-to-pearl-harbor",
  box: [96, -14, 208, 49], rivers: 1,
  intro: "Japan struck across an ocean. It took the Allies three and a half years to cross it the other way.",
  places: [
    { name: "Pearl Harbor", at: [202.04, 21.36], side: "l", date: "7 December 1941", text: "Japanese carrier aircraft struck the U.S. Pacific Fleet.", events: ["pearl-harbor"] },
    { name: "Singapore", at: [103.82, 1.35], side: "r", date: "15 February 1942", text: "Britain's great base in Asia surrendered.", events: ["singapore"] },
    { name: "Bataan", at: [120.5, 14.65], side: "l", date: "9 April 1942", text: "American and Filipino forces surrendered, and the Death March followed.", events: ["bataan"] },
    { name: "Midway", at: [182.63, 28.2], side: "t", date: "3 to 7 June 1942", text: "Four Japanese carriers were sunk.", events: ["midway"] },
    { name: "Guadalcanal", at: [160.1, -9.6], side: "t", date: "August 1942 to February 1943", text: "Six months of fighting for an airfield.", events: ["guadalcanal"] },
    { name: "Leyte", at: [125, 10.9], side: "r", date: "October 1944", text: "American forces returned to the Philippines, and Japan's navy was decisively beaten.", events: ["leyte"] },
    { name: "Iwo Jima", at: [141.32, 24.78], side: "r", date: "February to March 1945", text: "More than five weeks of fighting for a small volcanic island.", events: ["iwo-jima"] },
    { name: "Okinawa", at: [127.9, 26.45], side: "l", date: "April to June 1945", text: "The last big battle of the war.", events: ["okinawa"] },
    { name: "Hiroshima and Nagasaki", at: [132.45, 34.4], side: "l", date: "6 and 9 August 1945", text: "Atomic bombs were dropped on two cities. The marker is at Hiroshima.", events: ["hiroshima", "nagasaki"] }
  ],
  towns: [["Tokyo", 139.7, 35.68, "r"]],
  seas: [["China", 105, 27], ["Australia", 133, -13.2], ["Pacific Ocean", 167, 12]],
  lines: [],
  note: "This map stretches distances towards the north."
},
{
  id: "midway-1942", title: "The Battle of Midway, 3 to 7 June 1942", era: "ww2",
  box: [169.5, 26, 189, 33.6], rivers: 1,
  intro: "The fleets fought without seeing each other. Only their aircraft and submarines met.",
  places: [
    { name: "Midway", at: [182.63, 28.21], side: "b", date: "4 June, about 6:30 AM", text: "Japanese aircraft bombed the American base. The invasion never came.", events: ["midway"] },
    { name: "Troopships sighted", at: [171.4, 27.2], side: "r", date: "3 June, about 9 AM", text: "Jack Reid's flying boat found the invasion force some 700 miles west of the island." },
    { name: "Kaga, Soryu and Akagi", at: [180.95, 30.5], side: "l", date: "4 June, about 10:25 AM", text: "Three carriers were wrecked within minutes. They sank here that evening and the next morning." },
    { name: "Hiryu", at: [180.6, 31.46], side: "l", date: "4 June, about 5 PM", text: "The fourth carrier was hit by four bombs. She sank on the morning of 5 June." },
    { name: "Yorktown", at: [183.43, 30.6], side: "r", date: "4 to 7 June", text: "Bombed, torpedoed and left, she stayed afloat until a submarine hit her on 6 June. She sank at dawn the next day." },
    { name: "Mikuma", at: [173.5, 29.33], side: "b", date: "6 June, evening", text: "The heavy cruiser sank after three attacks by carrier aircraft." }
  ],
  towns: [],
  seas: [["Pacific Ocean", 176.5, 27]],
  lines: [
    { kind: "route", label: "Japanese carriers, 3 to 4 June", points: [[176.6, 33.4], [178.6, 32.6], [180.3, 31.7]] },
    { kind: "attack", label: "Japanese air attacks, 4 June", points: [[180.5, 31.6], [181.8, 30], [182.5, 28.6]] },
    { kind: "attack", label: "Japanese air attacks, 4 June", points: [[181, 31.6], [182.3, 31.5], [183.3, 31]] },
    { kind: "other", label: "American carrier strikes, 4 June", points: [[185.2, 31.4], [183.4, 30.1], [181.3, 30.35]] }
  ],
  note: "The places where the ships sank are from published positions. The arrows and the route are approximate, drawn by hand. The three carriers sank several miles apart and share one marker."
},
{
  id: "italy-1943-1945", title: "The downfall of Mussolini, 1943 to 1945", era: "ww2", story: "mussolini-downfall-account",
  box: [5.5, 36.2, 19.6, 47.2], rivers: 6,
  intro: "He fell in Rome, was freed on a mountain and died on a lake shore in the north.",
  places: [
    { name: "Sicily", at: [14.35, 37], side: "t", date: "9 to 10 July 1943", text: "The Allies landed on the south coast during the night.", events: ["italy-surrenders"] },
    { name: "Rome", at: [12.49, 41.89], side: "l", date: "24 to 25 July 1943", text: "The Grand Council voted against Mussolini, and the king had him arrested.", events: ["fall-of-mussolini"] },
    { name: "Gran Sasso", at: [13.56, 42.45], side: "r", date: "12 September 1943", text: "German gliders landed beside the mountain hotel where he was held.", events: ["gran-sasso-raid"] },
    { name: "Verona", at: [10.99, 45.44], side: "r", date: "8 to 11 January 1944", text: "A court of his new state, which had offices at Salò on Lake Garda, tried the men who had voted against him.", events: ["verona-trial"] },
    { name: "Dongo", at: [9.28, 46.12], side: "r", date: "27 to 28 April 1945", text: "Partisans caught him on the shore of Lake Como. He was shot the next day.", events: ["mussolini-killed"] },
    { name: "Milan", at: [9.19, 45.46], side: "l", date: "29 April 1945", text: "The bodies were hung up in Piazzale Loreto.", events: ["mussolini-killed"] }
  ],
  towns: [["Ponza", 12.96, 40.9, "b"], ["La Maddalena", 9.41, 41.21, "b"], ["Feltre", 11.91, 46.02, "r"], ["Brindisi", 17.94, 40.64, "t"]],
  seas: [["Tyrrhenian Sea", 11.6, 39.4], ["Adriatic Sea", 15.6, 43.3]],
  lines: [{ kind: "route", label: "Mussolini as a prisoner: Ponza, La Maddalena, Gran Sasso", points: [[12.49, 41.89], [12.96, 40.95], [9.45, 41.25], [13.56, 42.45]] }],
  note: "The dotted line joins the places in order. It is not the exact route."
},
{
  id: "normandy-to-berlin", title: "From Normandy to Berlin, 1944 to 1945", era: "ww2",
  box: [-5, 46.8, 15.5, 54.2], rivers: 5,
  intro: "Eleven months from the beaches to the surrender.",
  places: [
    { name: "Normandy", at: [-0.85, 49.35], side: "b", date: "June to August 1944", text: "The largest seaborne invasion ever, then a hard battle that lasted into late August.", events: ["d-day", "overlord"] },
    { name: "Paris", at: [2.35, 48.86], side: "b", date: "25 August 1944", text: "French and American troops entered the city after its people had risen.", events: ["paris-liberated"] },
    { name: "The Ardennes", at: [5.72, 50.05], side: "r", date: "December 1944 to January 1945", text: "Germany's surprise attack became the Battle of the Bulge.", events: ["bulge"] },
    { name: "Berlin", at: [13.4, 52.52], side: "l", date: "April to May 1945", text: "The Red Army took the city, and Hitler killed himself.", events: ["berlin"] },
    { name: "Reims", at: [4.03, 49.26], side: "b", date: "7 May 1945", text: "Germany signed an unconditional surrender.", events: ["ve-day"] },
    { name: "Nuremberg", at: [11.08, 49.45], side: "b", date: "From November 1945", text: "The surviving leaders were put on trial.", events: ["nuremberg-opens"] }
  ],
  towns: [["London", -0.12, 51.51, "l"], ["Brussels", 4.35, 50.85, "r"], ["Cologne", 6.96, 50.94, "r"]],
  seas: [["Germany", 10, 51.3], ["France", 1.6, 47.5], ["English Channel", -2.9, 50], ["North Sea", 3.6, 53.3]],
  lines: [{ kind: "other", label: "Allied landings, 6 June 1944", points: [[-1, 50.6], [-0.95, 50.1], [-0.85, 49.6]] }],
  note: "The arrow is approximate."
},
{
  id: "tide-turns", title: "Where the tide turned, October 1942 to May 1943", era: "ww2", story: "tide-turns-1942",
  box: [-58, -18, 177, 77], rivers: 1,
  intro: "The Axis was stopped in the desert, in Russia, in the Pacific and in the Atlantic within about seven months.",
  places: [
    { name: "El Alamein", at: [28.95, 30.83], side: "r", date: "23 October to 4 November 1942", text: "The British Eighth Army broke Rommel's front.", events: ["el-alamein"] },
    { name: "Operation Torch", at: [-7.6, 33.6], side: "l", date: "From 8 November 1942", text: "American and British troops landed at Casablanca, Oran and Algiers. The marker is at Casablanca.", events: ["operation-torch"] },
    { name: "Guadalcanal", at: [160.1, -9.6], side: "l", date: "August 1942 to February 1943", text: "Japan failed to retake the island and its airfield, and left.", events: ["guadalcanal", "naval-battle-guadalcanal"] },
    { name: "Stalingrad", at: [44.51, 48.71], side: "r", date: "19 November 1942 to 2 February 1943", text: "The Red Army surrounded and destroyed the German 6th Army.", events: ["stalingrad"] },
    { name: "Toulon", at: [5.93, 43.12], side: "l", date: "27 November 1942", text: "The French fleet sank itself to keep out of German hands.", events: ["toulon-scuttling"] },
    { name: "Barents Sea", at: [30, 73], side: "r", date: "31 December 1942", text: "British destroyers saved a convoy to Russia from much larger ships.", events: ["barents-sea"] },
    { name: "Kasserine", at: [8.7, 35.25], side: "b", date: "14 to 22 February 1943", text: "Rommel beat the Americans in Tunisia, but could not hold what he took.", events: ["kasserine"] },
    { name: "Kharkov", at: [36.23, 49.99], side: "t", date: "19 February to 18 March 1943", text: "Manstein retook the city. It was Germany's last big victory in the east.", events: ["kharkov-1943"] },
    { name: "North Atlantic", at: [-35, 54], side: "b", date: "March to May 1943", text: "After heavy losses in March the convoys beat the wolf packs in May.", events: ["convoy-battles-1943"] }
  ],
  towns: [],
  seas: [["Soviet Union", 90, 60], ["Pacific Ocean", 150, 22], ["Indian Ocean", 78, -8], ["Japan", 137, 41]],
  lines: [],
  note: "This map stretches distances towards the north. The markers for the sea battles are approximate."
},
{
  id: "stalingrad-1942", title: "The trap at Stalingrad, November 1942 to February 1943", era: "ww2", story: "stalingrad-account",
  box: [39.6, 47.2, 46.2, 50.3], rivers: 7,
  intro: "Two arms closed behind the German 6th Army in five days.",
  places: [
    { name: "Stalingrad", at: [44.51, 48.71], side: "r", date: "23 August 1942 to 2 February 1943", text: "The city was fought over street by street. The last German troops surrendered here.", events: ["stalingrad"] },
    { name: "Serafimovich", at: [42.73, 49.58], side: "t", date: "19 November 1942", text: "From ground that the Red Army had kept south of the Don here, its tanks broke through the Romanian Third Army." },
    { name: "Kalach", at: [43.53, 48.69], side: "l", date: "22 to 23 November 1942", text: "A Soviet battalion took the bridge over the Don. The next day the two arms met at Sovetsky, just to the southeast." },
    { name: "Kotelnikovo", at: [43.14, 47.63], side: "l", date: "12 December 1942", text: "Hoth's tanks set out from here to open a road to the trapped army." },
    { name: "Mishkova River", at: [43.95, 48.06], side: "r", date: "19 to 23 December 1942", text: "The relief force got this far, about 35 miles from the pocket, and no farther." },
    { name: "Tatsinskaya", at: [41.28, 48.19], side: "b", date: "24 December 1942", text: "Soviet tanks drove onto the main airfield of the airlift." }
  ],
  towns: [],
  seas: [["Volga River", 45.6, 49.3], ["Don River", 41.6, 49.75]],
  lines: [
    { kind: "other", label: "Operation Uranus, from 19 November", points: [[42.7, 49.45], [42.85, 49.0], [43.4, 48.76]] },
    { kind: "other", label: "Operation Uranus, from 19 November", points: [[44.65, 48.2], [44.2, 48.4], [43.78, 48.58]] },
    { kind: "attack", label: "German relief attempt, 12 to 23 December", points: [[43.2, 47.7], [43.5, 47.9], [43.85, 48.03]] },
    { kind: "other", label: "Operation Little Saturn, from 16 December", points: [[40.7, 49.75], [40.95, 49.0], [41.2, 48.35]] },
    { kind: "front", label: "The pocket at the end of November", points: [[44.52, 48.86], [44.2, 48.88], [43.95, 48.82], [43.86, 48.68], [44.0, 48.54], [44.3, 48.5], [44.55, 48.55]] }
  ],
  note: "The arrows and the outline of the pocket are approximate, drawn by hand. The wide water on the Don is a reservoir that was built after the war."
},
{
  id: "normandy-1944", title: "The battle for Normandy, June to August 1944", era: "ww2", story: "battle-of-normandy-account",
  box: [-2.05, 48.42, 0.62, 49.78], rivers: 9,
  intro: "From five beaches to the trap at Falaise in eleven weeks.",
  places: [
    { name: "Utah Beach", at: [-1.17, 49.415], side: "l", date: "6 June 1944", text: "The US 4th Infantry Division landed here. The 82nd and 101st Airborne Divisions had come down inland during the night.", events: ["d-day", "airborne-normandy"] },
    { name: "Pointe du Hoc", at: [-0.989, 49.396], side: "t", date: "6 to 8 June", text: "The Rangers climbed the cliff and held it for two days.", events: ["pointe-du-hoc"] },
    { name: "Omaha Beach", at: [-0.87, 49.37], side: "b", date: "6 June", text: "The hardest of the five landings, with about 2,400 American casualties.", events: ["d-day", "mulberry-storm"] },
    { name: "Gold Beach", at: [-0.57, 49.342], side: "t", date: "6 June", text: "The British 50th Division landed here. The harbor of Arromanches was built at its western end.", events: ["d-day", "mulberry-storm"] },
    { name: "Juno and Sword", at: [-0.33, 49.315], side: "r", date: "6 June", text: "Canadians landed at Juno, British and French troops at Sword. The British airborne division held the ground east of the Orne.", events: ["d-day", "airborne-normandy"] },
    { name: "Caen", at: [-0.36, 49.18], side: "r", date: "6 June to 20 July", text: "The goal of the first day took more than six weeks. Prisoners were murdered at the Abbaye d'Ardenne just to the northwest.", events: ["battle-of-caen", "ardenne-abbey"] },
    { name: "Villers-Bocage", at: [-0.656, 49.08], side: "b", date: "13 June", text: "Tiger tanks stopped a British move around Caen.", events: ["villers-bocage"] },
    { name: "Cherbourg", at: [-1.62, 49.64], side: "r", date: "22 June to 1 July", text: "The port fell after a week of fighting. It had been wrecked.", events: ["cherbourg-1944"] },
    { name: "Saint-Lô", at: [-1.09, 49.115], side: "b", date: "18 July", text: "The town was taken in ruins after two weeks in the hedgerows. Operation Cobra started just west of it on 25 July.", events: ["saint-lo", "operation-cobra"] },
    { name: "Avranches", at: [-1.357, 48.685], side: "l", date: "30 to 31 July", text: "The way out of Normandy. Patton's Third Army poured through from 1 August.", events: ["operation-cobra"] },
    { name: "Mortain", at: [-0.945, 48.65], side: "b", date: "7 to 13 August", text: "A German attack toward the sea was stopped here.", events: ["mortain"] },
    { name: "Falaise", at: [-0.198, 48.893], side: "l", date: "16 August", text: "The Canadians entered the town from the north.", events: ["falaise-pocket"] },
    { name: "Chambois", at: [0.107, 48.805], side: "r", date: "19 to 21 August", text: "Poles and Americans met here and closed the ring. The Montormel ridge is just to the northeast.", events: ["falaise-pocket"] }
  ],
  towns: [["Bayeux", -0.703, 49.276, "b"], ["Le Havre", 0.107, 49.494, "r"], ["Argentan", -0.02, 48.744, "b"], ["Coutances", -1.445, 49.046, "l"], ["Vire", -0.889, 48.84, "r"]],
  seas: [["English Channel", -0.75, 49.66], ["Bay of the Seine", -0.55, 49.49]],
  lines: [
    { kind: "other", label: "Allied attacks", points: [[-1.3, 49.36], [-1.5, 49.42], [-1.6, 49.58]] },
    { kind: "other", label: "Allied attacks", points: [[-1.2, 49.1], [-1.36, 48.95], [-1.36, 48.74]] },
    { kind: "other", label: "Allied attacks", points: [[-1.3, 48.63], [-0.95, 48.48], [-0.35, 48.52], [-0.04, 48.7]] },
    { kind: "other", label: "Allied attacks", points: [[-0.32, 49.14], [-0.24, 49.02], [-0.16, 48.93]] },
    { kind: "attack", label: "German attack at Mortain, 7 August", points: [[-0.72, 48.74], [-0.9, 48.7], [-1.17, 48.68]] },
    { kind: "front", label: "The front on 24 July", points: [[-1.63, 49.2], [-1.35, 49.16], [-1.1, 49.09], [-0.85, 49.08], [-0.55, 49.12], [-0.35, 49.12], [-0.2, 49.17], [-0.17, 49.28]] }
  ],
  note: "The arrows and the front are approximate, drawn by hand. Juno and Sword were two beaches side by side, and share one number here."
},
{
  "id": "airborne-normandy-1944",
  "title": "Where the American paratroopers fought in Normandy, June 1944",
  "era": "ww2",
  "story": "airborne-divisions-account",
  "box": [-1.62,49.2,-1.03,49.56],
  "rivers": 10,
  "intro": "The 101st came down nearest the beach, the 82nd around the Merderet behind it. Many men landed far from both.",
  "places": [
    {"name":"Utah Beach","at":[-1.175,49.415],"side":"r","date":"6 June 1944","text":"The 101st had to open the roads that led inland from here over flooded fields.","events":["d-day","airborne-normandy"]},
    {"name":"Sainte-Mère-Église","at":[-1.317,49.408],"side":"t","date":"6 June","text":"The 505th Regiment had the town soon after four in the morning.","events":["airborne-normandy"]},
    {"name":"La Fière","at":[-1.364,49.401],"side":"l","date":"6 to 9 June","text":"The bridge and causeway over the Merderet, won on the fourth day.","events":["la-fiere"]},
    {"name":"Hill 30","at":[-1.375,49.377],"side":"l","date":"6 to 10 June","text":"Thomas Shanley's men held out here, cut off west of the river.","events":["la-fiere"]},
    {"name":"Brécourt","at":[-1.226,49.39],"side":"t","date":"6 June","text":"Richard Winters and about a dozen men destroyed four German guns.","events":["airborne-normandy"]},
    {"name":"Hiesville","at":[-1.262,49.372],"side":"b","date":"6 June","text":"Headquarters of the 101st. Don Pratt was killed when his glider crashed near here.","events":["airborne-normandy"]},
    {"name":"Carentan","at":[-1.243,49.304],"side":"r","date":"10 to 13 June","text":"Robert Cole charged with bayonets on the causeway north of the town.","events":["carentan"]},
    {"name":"Graignes","at":[-1.206,49.243],"side":"r","date":"6 to 12 June","text":"About 180 lost men of the 82nd held the village. SS troops killed wounded prisoners and villagers.","events":["airborne-normandy"]},
    {"name":"Hémévez","at":[-1.436,49.503],"side":"l","date":"6 June","text":"Seven captured men of the 507th Regiment were shot.","events":["airborne-normandy"]}
  ],
  "towns": [
    ["Montebourg",-1.379,49.487,"r"],
    ["Saint-Sauveur-le-Vicomte",-1.53,49.387,"b"]
  ],
  "seas": [
    ["Bay of the Seine",-1.12,49.49]
  ],
  "lines": [
    {"kind":"attack","label":"The fight for Carentan","points":[[-1.273,49.342],[-1.255,49.322],[-1.245,49.308]]}
  ],
  "note": "The arrows are approximate, drawn by hand. The positions of Hill 30 and Brécourt are close but not exact. In 1944 the valleys of the Merderet and the Douve were flooded."
},
{
  id: "normandy-today", title: "Normandy today: what there is to see", era: "ww2", story: "battle-of-normandy-account",
  box: [-1.52, 49.0, 0.1, 49.54], rivers: 9,
  intro: "Bunkers, harbors, cemeteries and memorials along the landing coast.",
  places: [
    { name: "Utah Beach", at: [-1.175, 49.415], side: "t", date: "Beach and museum", text: "The museum stands on the dune, in the ruins of a German strongpoint.", events: ["d-day"] },
    { name: "Sainte-Mère-Église", at: [-1.317, 49.409], side: "b", date: "Town", text: "The first town freed by American troops on D-Day.", events: ["airborne-normandy"] },
    { name: "Pointe du Hoc", at: [-0.989, 49.396], side: "t", date: "Memorial, under repair to mid-2027", text: "Craters and bunkers on a cliff that the sea is cutting away.", events: ["pointe-du-hoc"] },
    { name: "La Cambe", at: [-1.026, 49.343], side: "l", date: "German cemetery", text: "21,245 graves, and a peace park of maple trees." },
    { name: "American cemetery", at: [-0.857, 49.36], side: "b", date: "Colleville-sur-Mer", text: "9,389 graves above Omaha Beach." },
    { name: "Longues battery", at: [-0.693, 49.343], side: "t", date: "Bunkers and guns", text: "The only battery on this coast that kept its guns. Joseph O'Malley's 2008 photograph of a bunker was taken here, judging by comparison with other pictures." },
    { name: "Arromanches", at: [-0.622, 49.34], side: "r", date: "Artificial harbor", text: "Concrete blocks of the British Mulberry harbor lie in the bay.", events: ["mulberry-storm"], shift: [6, 0] },
    { name: "Bayeux", at: [-0.714, 49.273], side: "l", date: "Commonwealth cemetery", text: "4,144 Commonwealth graves and a memorial to more than 1,800 missing." },
    { name: "Creully", at: [-0.539, 49.286], side: "b", date: "Castle", text: "The BBC's studio in June and July 1944." },
    { name: "Bény-sur-Mer", at: [-0.451, 49.303], side: "r", date: "Canadian cemetery", text: "2,049 graves, most from the landings and the fight for Caen." },
    { name: "Pegasus Bridge", at: [-0.275, 49.242], side: "r", date: "Museum", text: "The old bridge stands beside the canal.", events: ["airborne-normandy"] },
    { name: "Merville battery", at: [-0.196, 49.27], side: "r", date: "Museum", text: "Four gun shelters taken by British parachutists.", events: ["airborne-normandy"] },
    { name: "Abbaye d'Ardenne", at: [-0.414, 49.197], side: "l", date: "Memorial garden", text: "Twenty Canadian prisoners were murdered here.", events: ["ardenne-abbey"] }
  ],
  towns: [["Caen", -0.36, 49.18, "r"], ["Carentan", -1.243, 49.304, "b"], ["Saint-Lô", -1.09, 49.115, "r"], ["Villers-Bocage", -0.656, 49.08, "r"]],
  seas: [["Bay of the Seine", -0.55, 49.46]],
  lines: [
    { kind: "coast", label: "The five landing beaches", points: [[-1.2, 49.445], [-1.15, 49.4]] },
    { kind: "coast", label: "The five landing beaches", points: [[-0.94, 49.387], [-0.8, 49.358]] },
    { kind: "coast", label: "The five landing beaches", points: [[-0.61, 49.345], [-0.5, 49.343]] },
    { kind: "coast", label: "The five landing beaches", points: [[-0.48, 49.342], [-0.35, 49.333]] },
    { kind: "coast", label: "The five landing beaches", points: [[-0.34, 49.327], [-0.24, 49.298]] }
  ],
  note: "The beaches are marked roughly. The Polish cemetery at Urville-Langannerie and the memorial at Montormel lie farther south, off this map. Check opening times before a visit."
},
{
  id: "southern-france-1944", title: "From the Riviera to Burgundy, August and September 1944", era: "ww2", story: "southern-france-brest-account",
  box: [2.4, 42.75, 8.0, 47.65], rivers: 8,
  intro: "The landing of 15 August, the two ports, and the pursuit up the Rhône.",
  places: [
    { name: "Landing beaches", at: [6.68, 43.27], side: "r", date: "15 August 1944", text: "Three American divisions landed between Cavalaire and Saint-Raphaël. The French army followed from the next day.", events: ["operation-dragoon"] },
    { name: "Le Muy", at: [6.565, 43.472], side: "t", date: "15 August", text: "Parachutists and gliders came down here before and after dawn to block the roads to the coast.", events: ["operation-dragoon"] },
    { name: "Toulon", at: [5.93, 43.125], side: "b", date: "20 to 28 August", text: "French troops took the naval base, fort by fort.", events: ["toulon-marseille-1944"] },
    { name: "Marseille", at: [5.37, 43.296], side: "l", date: "21 to 28 August", text: "The resistance rose on the 21st, and Algerian infantry came in on the 23rd.", events: ["toulon-marseille-1944"] },
    { name: "Digne", at: [6.236, 44.092], side: "r", date: "17 August", text: "Krystyna Skarbek got Francis Cammaerts and two others out of prison here, hours before they were to be shot.", events: ["operation-dragoon"] },
    { name: "Montélimar", at: [4.75, 44.558], side: "r", date: "21 to 29 August", text: "American guns shelled the Germans on the river road, but could not close it.", events: ["montelimar"] },
    { name: "Vercors", at: [5.42, 44.95], side: "t", date: "21 to 27 July", text: "The free republic of the resistance was destroyed three weeks before the landing.", events: ["vercors"] },
    { name: "Grenoble", at: [5.724, 45.188], side: "r", date: "22 August", text: "Freed a week after the landing, far ahead of the plan.", events: ["operation-dragoon"] },
    { name: "Lyon", at: [4.835, 45.764], side: "r", date: "3 September", text: "French troops led the way in. The Germans had left and blown up most of the bridges.", events: ["operation-dragoon"] },
    { name: "Dijon", at: [5.04, 47.322], side: "r", date: "7 to 12 September", text: "The armies from the south and from Normandy met in the country to the west of the city.", events: ["operation-dragoon"] }
  ],
  towns: [["Avignon", 4.806, 43.949, "r"], ["Nice", 7.262, 43.71, "t"], ["Vichy", 3.426, 46.128, "r"], ["Geneva", 6.143, 46.204, "r"]],
  seas: [["Mediterranean Sea", 4.2, 42.95]],
  lines: [
    { kind: "attack", label: "Landing, 15 August", points: [[7.1, 42.95], [6.75, 43.22]] },
    { kind: "attack", label: "American advance through Grenoble", points: [[6.38, 43.72], [5.95, 44.2], [5.8, 44.75], [5.72, 45.1], [5.35, 45.9], [5.6, 46.6]] },
    { kind: "attack", label: "French advance west of the Rhône", points: [[5.2, 43.5], [4.6, 43.95], [4.55, 44.9], [4.6, 45.6], [4.7, 46.6], [4.85, 47.2]] }
  ],
  note: "The arrows are approximate, drawn by hand."
},
{
  id: "brittany-1944", title: "The ports of Brittany, 1944 and 1945", era: "ww2", story: "southern-france-brest-account",
  box: [-5.25, 47.05, -0.9, 48.95], rivers: 9,
  intro: "Two harbors taken at great cost, and two surrounded until the end of the war.",
  places: [
    { name: "Saint-Malo", at: [-2.02, 48.649], side: "t", date: "4 to 17 August 1944", text: "The walled town burned for a week. The citadel surrendered on 17 August.", events: ["saint-malo-1944"] },
    { name: "Avranches", at: [-1.357, 48.684], side: "b", date: "End of July 1944", text: "The gap through which Patton's troops drove into Brittany.", events: ["operation-cobra"] },
    { name: "Brest", at: [-4.486, 48.39], side: "t", date: "7 August to 18 September 1944", text: "Three American divisions took the city in a long siege. The harbor was never used.", events: ["battle-for-brest"] },
    { name: "Crozon", at: [-4.49, 48.246], side: "r", date: "19 September 1944", text: "Bernhard Ramcke was captured on this peninsula across the bay.", events: ["battle-for-brest"] },
    { name: "Lorient", at: [-3.366, 47.748], side: "r", date: "Surrounded until May 1945", text: "A submarine base. The Allies did not attack it, and the garrison gave up when Germany did.", events: ["battle-for-brest"] },
    { name: "Saint-Nazaire", at: [-2.21, 47.274], side: "l", date: "Surrounded until May 1945", text: "Another submarine base left behind the front to the end of the war.", events: ["battle-for-brest"] }
  ],
  towns: [["Rennes", -1.677, 48.117, "b"], ["Quimper", -4.1, 47.996, "r"], ["Vannes", -2.76, 47.658, "t"], ["Saint-Brieuc", -2.765, 48.514, "b"]],
  seas: [["English Channel", -3.4, 48.87], ["Bay of Biscay", -4.3, 47.35]],
  lines: [
    { kind: "attack", label: "Drive to Saint-Malo", points: [[-1.4, 48.55], [-1.75, 48.52], [-1.96, 48.6]] },
    { kind: "attack", label: "Drive to Brest", points: [[-1.45, 48.48], [-2.4, 48.25], [-3.5, 48.3], [-4.3, 48.42]] }
  ],
  note: "The arrows are approximate, drawn by hand."
},
{
 "id": "battle-of-britain",
 "title": "The Battle of Britain, 1940",
 "era": "ww2",
 "story": "battle-of-britain-account",
 "box": [
  -3.6,
  49.2,
  3.4,
  52.5
 ],
 "rivers": 6,
 "intro": "Most of the fighting was over the southeast, within reach of German fighters.",
 "places": [
  {
   "name": "Bentley Priory",
   "at": [
    -0.33,
    51.61
   ],
   "side": "t",
   "date": "Headquarters of Fighter Command",
   "text": "Reports from radar and observers came here to Hugh Dowding's staff and went out to the groups.",
   "shift": [
    0,
    -10
   ]
  },
  {
   "name": "Uxbridge",
   "at": [
    -0.46,
    51.54
   ],
   "side": "l",
   "date": "15 September 1940",
   "text": "Keith Park ran 11 Group from an underground room here. Churchill watched the climax of the battle in it.",
   "events": [
    "battle-of-britain-day"
   ],
   "shift": [
    -14,
    2
   ]
  },
  {
   "name": "Duxford",
   "at": [
    0.13,
    52.09
   ],
   "side": "r",
   "date": "September 1940",
   "text": "Base of the Big Wing of 12 Group, led by Douglas Bader."
  },
  {
   "name": "Ventnor",
   "at": [
    -1.2,
    50.6
   ],
   "side": "l",
   "date": "12 August 1940",
   "text": "The radar station was bombed and went off the air.",
   "events": [
    "eagle-day"
   ]
  },
  {
   "name": "Southampton",
   "at": [
    -1.4,
    50.91
   ],
   "side": "l",
   "date": "16 August 1940",
   "text": "James Nicolson won the Victoria Cross in a burning Hurricane near here."
  },
  {
   "name": "Tangmere",
   "at": [
    -0.71,
    50.85
   ],
   "side": "t",
   "date": "16 August 1940",
   "text": "Dive bombers wrecked the airfield. Billy Fiske crash-landed his Hurricane here.",
   "shift": [
    -8,
    0
   ]
  },
  {
   "name": "Poling",
   "at": [
    -0.51,
    50.83
   ],
   "side": "r",
   "date": "18 August 1940",
   "text": "The radar station was knocked out for the rest of the month.",
   "events": [
    "hardest-day"
   ],
   "shift": [
    10,
    2
   ]
  },
  {
   "name": "Biggin Hill",
   "at": [
    0.03,
    51.33
   ],
   "side": "r",
   "date": "30 August to 1 September 1940",
   "text": "Bombed day after day. Three women won the Military Medal here.",
   "shift": [
    12,
    14
   ]
  },
  {
   "name": "Hornchurch",
   "at": [
    0.2,
    51.54
   ],
   "side": "r",
   "date": "31 August 1940",
   "text": "Alan Deere's Spitfire was blown over by a bomb as he moved off for takeoff.",
   "shift": [
    8,
    -2
   ]
  },
  {
   "name": "London docks",
   "at": [
    -0.03,
    51.5
   ],
   "side": "l",
   "shift": [
    -8,
    16
   ],
   "date": "7 September 1940",
   "text": "About 300 bombers set the docks on fire. The attacks moved from the airfields to the city.",
   "events": [
    "blitz"
   ]
  }
 ],
 "towns": [
  [
   "Portland",
   -2.44,
   50.55,
   "b"
  ],
  [
   "Dover",
   1.31,
   51.13,
   "r"
  ],
  [
   "Calais",
   1.86,
   50.95,
   "r"
  ],
  [
   "Cherbourg",
   -1.62,
   49.64,
   "b"
  ],
  [
   "Le Havre",
   0.11,
   49.49,
   "r"
  ],
  [
   "Dieppe",
   1.08,
   49.92,
   "r"
  ]
 ],
 "seas": [
  [
   "England",
   -1.9,
   51.7
  ],
  [
   "France",
   2.4,
   49.7
  ],
  [
   "English Channel",
   -0.9,
   50.15
  ],
  [
   "North Sea",
   2.6,
   51.9
  ]
 ],
 "lines": [
  {
   "kind": "attack",
   "label": "Main directions of the German air attacks",
   "points": [
    [
     1.8,
     50.85
    ],
    [
     1.1,
     51
    ],
    [
     0.5,
     51.2
    ]
   ]
  },
  {
   "kind": "attack",
   "label": "Main directions of the German air attacks",
   "points": [
    [
     0.6,
     49.75
    ],
    [
     0.15,
     50.2
    ],
    [
     -0.2,
     50.65
    ]
   ]
  },
  {
   "kind": "attack",
   "label": "Main directions of the German air attacks",
   "points": [
    [
     -1.45,
     49.75
    ],
    [
     -1.4,
     50.2
    ],
    [
     -1.35,
     50.5
    ]
   ]
  }
 ],
 "note": "The arrows are hand drawn and only show general directions. Raids came on many different courses, and one on 15 August crossed the North Sea from Norway to the northeast, off this map."
},
{
  id: "kasserine-1943", title: "Sidi Bou Zid and the Kasserine Pass, February 1943", era: "ww2", story: "kasserine-account",
  box: [7.7, 34.2, 10.4, 36.35], rivers: 9,
  intro: "Nine days in the mountains of western Tunisia: how far the Germans came, and where they were stopped.",
  places: [
    { name: "Faid Pass", at: [9.62, 34.99], side: "t", date: "30 January and 14 February 1943", text: "The Germans took the pass from the French, and two weeks later attacked through it.", events: ["sidi-bou-zid"] },
    { name: "Sidi Bou Zid", at: [9.48, 34.87], side: "b", date: "14 to 15 February", text: "American troops were cut off on the hills around the village, and two tank battalions were destroyed.", events: ["sidi-bou-zid"] },
    { name: "Sbeitla", at: [9.13, 35.23], side: "r", date: "16 to 17 February", text: "The Americans held the town for a day and then left it.", events: ["sidi-bou-zid"] },
    { name: "Gafsa", at: [8.78, 34.42], side: "l", date: "15 February", text: "Rommel's troops moved in after the Allies had left.", events: ["kasserine"] },
    { name: "Kasserine Pass", at: [8.68, 35.25], side: "b", date: "19 to 20 February", text: "The Germans and Italians broke through on the second afternoon.", events: ["kasserine"] },
    { name: "Djebel el Hamra", at: [8.38, 35.3], side: "l", date: "21 to 22 February", text: "American tanks and guns stopped the advance toward Tébessa.", events: ["kasserine"] },
    { name: "Thala", at: [8.67, 35.57], side: "l", date: "21 to 22 February", text: "British troops and American artillery stopped the 10th Panzer Division just south of the town.", events: ["kasserine"] },
    { name: "Sbiba", at: [9.07, 35.55], side: "r", date: "19 to 20 February", text: "British and American troops held off the 21st Panzer Division.", events: ["kasserine"] }
  ],
  towns: [["Tébessa", 8.12, 35.4, "t"], ["Feriana", 8.57, 34.95, "l"], ["Le Kef", 8.71, 36.17, "r"], ["Kairouan", 10.1, 35.68, "t"], ["El Guettar", 8.95, 34.34, "b"]],
  seas: [["Algeria", 7.98, 34.75], ["Tunisia", 9.75, 36.05]],
  lines: [
    { kind: "attack", label: "German and Italian attacks", points: [[9.95, 34.97], [9.68, 34.98], [9.52, 34.92]] },
    { kind: "attack", label: "German and Italian attacks", points: [[9.42, 34.93], [9.3, 35.08], [9.17, 35.19]] },
    { kind: "attack", label: "German and Italian attacks", points: [[9.25, 34.3], [8.85, 34.4], [8.62, 34.85], [8.72, 35.1], [8.69, 35.21]] },
    { kind: "attack", label: "German and Italian attacks", points: [[8.67, 35.28], [8.7, 35.4], [8.68, 35.52]] },
    { kind: "attack", label: "German and Italian attacks", points: [[8.65, 35.27], [8.55, 35.32], [8.42, 35.31]] },
    { kind: "attack", label: "German and Italian attacks", points: [[9.12, 35.27], [9.12, 35.4], [9.08, 35.51]] }
  ],
  note: "The arrows are approximate, drawn by hand, and so are the marks for the passes and hills."
},
{
  id: "hess-flight-1941", title: "The flight of Rudolf Hess, 10 May 1941", era: "ww2", story: "rudolf-hess-account",
  box: [-7.6, 47.6, 13.2, 58], rivers: 4,
  intro: "From Augsburg to Scotland in a little over five hours, and the places where Britain then held him.",
  places: [
    { name: "Augsburg", at: [10.86, 48.32], side: "l", date: "10 May 1941, 5:45 PM", text: "Hess took off alone in a Messerschmitt Bf 110 from the factory airfield at Haunstetten.", events: ["hess-flight"] },
    { name: "Bonn", at: [7.1, 50.73], side: "r", date: "Early evening", text: "He set his first course toward Bonn and found his way by landmarks on the ground." },
    { name: "Frisian Islands", at: [5.3, 53.45], side: "l", date: "Evening", text: "Near the islands he turned east for about 20 minutes to stay out of reach of British radar. Then he headed out over the North Sea." },
    { name: "Turn for Britain", at: [4.2, 57.15], side: "t", date: "8:58 PM", text: "He turned southwest toward Northumberland. It was still light, so he flew back and forth for about 40 minutes to wait for darkness." },
    { name: "Floors Farm", at: [-4.28, 55.77], side: "l", date: "Shortly after 11 PM", text: "He came down by parachute near Eaglesham, south of Glasgow. The second map shows this last stretch." },
    { name: "Mytchett Place, Camp Z", at: [-0.72, 51.29], side: "b", date: "May 1941 to 26 June 1942", text: "After three nights in the Tower of London he was held at this house in Surrey." },
    { name: "Maindiff Court", at: [-2.99, 51.83], side: "l", date: "26 June 1942 to October 1945", text: "He spent the rest of the war in this hospital at Abergavenny in Wales, and was then taken to Nuremberg." }
  ],
  towns: [["London", -0.13, 51.51, "r"], ["Newcastle", -1.61, 54.97, "b"], ["Nuremberg", 11.08, 49.45, "t"], ["Paris", 2.35, 48.86, "r"], ["Amsterdam", 4.9, 52.37, "l"], ["Hamburg", 9.99, 53.55, "b"]],
  seas: [["North Sea", 2.2, 54.6], ["Germany", 9.6, 51.4], ["Great Britain", -1.6, 52.75], ["Occupied France", 1.9, 49.6]],
  lines: [
    { kind: "attack", label: "Hess's flight", points: [[10.86, 48.32], [7.1, 50.73], [5.3, 53.45], [6.9, 53.95], [4.2, 57.15], [-1.72, 55.61], [-4.05, 55.7]] }
  ],
  note: "The route is approximate. It was drawn by hand from the headings and places in published accounts, which cite Roy Nesbit and Georges van Acker. The point of the turn over the sea was worked out from two of those headings. The wait for darkness is not drawn."
},
{
  id: "hess-scotland-1941", title: "The last hour of Hess's flight, over Scotland", era: "ww2", story: "rudolf-hess-account",
  box: [-5.5, 55.25, -1.2, 56.15], rivers: 7,
  intro: "He crossed the country in the dark, missed the duke's house and turned back from the west coast.",
  places: [
    { name: "Bamburgh", at: [-1.72, 55.61], shift: [8, -8], side: "t", date: "After 10 PM", text: "He reached the coast of Northumberland near here. Radar had picked him up at 10:08 PM. Spitfires looked for him and found nothing." },
    { name: "Chatton", at: [-1.91, 55.55], shift: [-8, 4], side: "b", date: "After 10 PM", text: "A volunteer of the Royal Observer Corps recognized a Messerschmitt Bf 110 and put its height at only 50 feet." },
    { name: "Dungavel House", at: [-4.13, 55.61], shift: [0, 10], side: "b", date: "His goal", text: "This was the Duke of Hamilton's home. Hess could not find it in the dark and flew on to the west coast." },
    { name: "West coast", at: [-4.85, 55.66], side: "b", date: "Before 11 PM", text: "He took his bearings over the water and turned back inland. A Defiant night fighter from Ayr was looking for him." },
    { name: "Floors Farm", at: [-4.27, 55.77], side: "r", date: "11:06 PM", text: "He bailed out. The ploughman David McLean found him here. The empty aircraft crashed close by at Bonnyton Moor three minutes later.", events: ["hess-flight"] },
    { name: "Maryhill Barracks", at: [-4.29, 55.89], shift: [0, -14], side: "t", date: "11 May 1941", text: "The army held him at these barracks in Glasgow, where he told the Duke of Hamilton his real name." },
    { name: "Turnhouse", at: [-3.36, 55.95], side: "t", date: "11 May 1941", text: "The duke commanded this air base near Edinburgh. He went from here to see the prisoner in Glasgow." }
  ],
  towns: [["Edinburgh", -3.19, 55.95, "r"], ["Ayr", -4.63, 55.46, "r"], ["Berwick", -2.0, 55.77, "l"]],
  seas: [["Firth of Clyde", -4.98, 55.36], ["North Sea", -1.6, 55.95], ["Scotland", -3.0, 55.75], ["England", -2.2, 55.35]],
  lines: [
    { kind: "attack", label: "Hess's flight", points: [[-1.25, 55.73], [-1.72, 55.61], [-1.91, 55.55], [-3, 55.55], [-4.13, 55.64], [-4.88, 55.64], [-4.8, 55.71], [-4.33, 55.77]] }
  ],
  note: "The route is approximate, drawn by hand between the places that published accounts name. They do not agree on how he crossed southern Scotland."
},
{
  id: "scheldt-1944", title: "The river to Antwerp, September to November 1944", era: "ww2", story: "antwerp-scheldt-account",
  box: [3.15, 51.0, 4.95, 51.75], rivers: 10,
  intro: "Some 50 miles of river between the harbor and the sea, with the Germans on both banks.",
  places: [
    { name: "Boom", at: [4.366, 51.092], side: "r", date: "4 September 1944", text: "Robert Vekemans led British tanks around the mined bridges here.", events: ["antwerp-liberated"] },
    { name: "Antwerp", at: [4.4, 51.23], side: "r", date: "4 September", text: "The docks were taken almost undamaged. The first convoy came on 28 November.", events: ["antwerp-liberated", "antwerp-port-opens", "antwerp-v-weapons"] },
    { name: "Woensdrecht", at: [4.302, 51.429], side: "r", date: "13 to 16 October", text: "The neck of land that leads to the islands. The Black Watch of Canada was cut down near here on Black Friday.", events: ["battle-of-the-scheldt"] },
    { name: "Breskens", at: [3.556, 51.396], side: "r", date: "6 October to 3 November", text: "The pocket on the southern bank, cleared by the 3rd Canadian Division.", events: ["battle-of-the-scheldt"] },
    { name: "Westkapelle", at: [3.44, 51.53], side: "t", date: "3 October and 1 November", text: "Bombers broke the sea wall, and four weeks later marines landed through the gap.", events: ["walcheren-dykes", "walcheren-landings"] },
    { name: "Flushing", at: [3.575, 51.445], side: "l", date: "1 to 3 November", text: "British and French commandos landed here before dawn.", events: ["walcheren-landings"] },
    { name: "Middelburg", at: [3.61, 51.5], side: "t", date: "6 November", text: "The dry town in the middle of the flood, where the German commander surrendered.", events: ["walcheren-landings"] },
    { name: "Causeway", at: [3.72, 51.503], side: "r", date: "31 October to 2 November", text: "The only way to Walcheren by land.", events: ["walcheren-landings"] },
    { name: "Bergen op Zoom", at: [4.291, 51.495], side: "t", date: "27 October", text: "Freed by the 4th Canadian Armoured Division. About 1,120 soldiers lie in the Canadian cemetery.", events: ["battle-of-the-scheldt"] },
    { name: "Breda", at: [4.776, 51.589], side: "t", date: "29 October", text: "Freed by the 1st Polish Armoured Division of Stanisław Maczek.", events: ["battle-of-the-scheldt"] }
  ],
  towns: [["Bruges", 3.224, 51.209, "r"], ["Ghent", 3.717, 51.054, "r"], ["Terneuzen", 3.828, 51.335, "r"], ["Roosendaal", 4.465, 51.531, "r"]],
  seas: [["North Sea", 3.3, 51.65]],
  lines: [
    { kind: "attack", label: "Canadian attacks", points: [[4.42, 51.29], [4.37, 51.36], [4.32, 51.41]] },
    { kind: "attack", label: "Canadian attacks", points: [[3.5, 51.21], [3.51, 51.28], [3.52, 51.36]] },
    { kind: "attack", label: "Canadian attacks", points: [[4.2, 51.42], [4.05, 51.43], [3.86, 51.47]] },
    { kind: "attack", label: "Landings of 1 November", points: [[3.25, 51.5], [3.32, 51.52], [3.41, 51.53]] },
    { kind: "attack", label: "Landings of 1 November", points: [[3.56, 51.41], [3.565, 51.425], [3.572, 51.437]] }
  ],
  note: "The arrows are approximate, drawn by hand. The coast has changed since 1944: dams now join several of the islands."
},
{
  id: "market-garden-1944", title: "The road to Arnhem, 17 to 26 September 1944", era: "ww2", story: "market-garden-account",
  box: [4.95, 51.2, 6.3, 52.1], rivers: 10,
  intro: "One road of 64 miles, over canals and three great rivers. The airborne troops held the bridges, and the tanks came up from the south.",
  places: [
    { name: "Arnhem", at: [5.91, 51.975], side: "r", date: "17 to 21 September", text: "The last bridge. John Frost's men held its northern end for more than three days.", events: ["arnhem-bridge"] },
    { name: "Oosterbeek", at: [5.835, 51.985], side: "t", date: "19 to 26 September", text: "The pocket around the Hotel Hartenstein, from which 2,398 men escaped over the river.", events: ["oosterbeek"] },
    { name: "Landing zones", at: [5.73, 51.99], side: "l", date: "17 and 18 September", text: "The British landed six to eight miles west of the bridge.", events: ["market-garden"] },
    { name: "Driel", at: [5.815, 51.957], side: "l", date: "21 September", text: "The Polish brigade jumped here, across the river from the British.", events: ["oosterbeek"] },
    { name: "Nijmegen", at: [5.858, 51.853], side: "r", date: "20 September", text: "American paratroopers crossed the Waal in canvas boats, and the bridge was taken whole.", events: ["nijmegen-bridge"] },
    { name: "Groesbeek", at: [5.935, 51.777], side: "r", date: "17 September", text: "The heights by the German border, which the 82nd Airborne Division took first.", events: ["nijmegen-bridge"] },
    { name: "Grave", at: [5.74, 51.765], side: "l", date: "17 September", text: "The long bridge over the Maas, taken within hours.", events: ["market-garden"] },
    { name: "Veghel", at: [5.548, 51.616], side: "l", date: "17 to 26 September", text: "The bridges here were taken at once. North and south of the town the Germans cut the road twice.", events: ["hells-highway"] },
    { name: "Best", at: [5.395, 51.51], side: "l", date: "17 to 19 September", text: "Joe Mann gave his life here for his comrades.", events: ["hells-highway"] },
    { name: "Zon", at: [5.5, 51.511], side: "r", date: "17 to 19 September", text: "The canal bridge was blown up. British engineers built a new one.", events: ["hells-highway"] },
    { name: "Eindhoven", at: [5.478, 51.44], side: "r", date: "18 and 19 September", text: "The first large Dutch city to be freed, and bombed the next evening.", events: ["hells-highway"] }
  ],
  towns: [["Ede", 5.66, 52.045, "l"], ["Valkenswaard", 5.46, 51.351, "r"], ["Den Bosch", 5.304, 51.69, "l"], ["Kleve", 6.14, 51.789, "r"]],
  seas: [],
  lines: [
    { kind: "attack", label: "XXX Corps", points: [[5.41, 51.24], [5.46, 51.351], [5.478, 51.44], [5.5, 51.511]] },
    { kind: "attack", label: "XXX Corps", points: [[5.5, 51.511], [5.548, 51.616], [5.6, 51.66], [5.74, 51.765], [5.845, 51.835]] }
  ],
  note: "The arrows and the landing zones are approximate, drawn by hand. The borders and rivers are those of today."
},
{
  id: "lorraine-1944", title: "Patton's tank battles in Lorraine, September 1944", era: "ww2", story: "patton-tank-battles-account",
  box: [5.75, 48.08, 7.25, 49.0], rivers: 12,
  intro: "Where three German tank brigades attacked the front and the side of Patton's army, and were broken up.",
  places: [
    { name: "Dompaire", at: [6.223, 48.223], side: "l", date: "12 to 14 September 1944", text: "French tanks and American aircraft destroyed most of the 112th Panzer Brigade.", events: ["dompaire"] },
    { name: "Dieulouard", at: [6.071, 48.841], side: "l", date: "13 September", text: "Combat Command A of the 4th Armored Division crossed the Moselle here and broke out to the east.", events: ["arracourt"] },
    { name: "Lunéville", at: [6.502, 48.589], side: "b", date: "18 September", text: "The 111th Panzer Brigade attacked the town and was held.", events: ["arracourt"] },
    { name: "Arracourt", at: [6.534, 48.724], side: "l", date: "14 to 29 September", text: "Headquarters of Combat Command A. Panthers came within sight of it in the fog of 19 September.", events: ["arracourt"] },
    { name: "Moncourt", at: [6.639, 48.719], side: "r", date: "20 September", text: "Creighton Abrams took the village in an attack after dark.", events: ["arracourt"] },
    { name: "Juvelize", at: [6.65, 48.775], side: "r", date: "22 September", text: "The 111th Panzer Brigade was reduced to seven tanks.", events: ["arracourt"] },
    { name: "Château-Salins", at: [6.509, 48.822], side: "r", date: "24 September", text: "Fighter-bombers broke up an attack on Combat Command B.", events: ["arracourt"] }
  ],
  towns: [["Nancy", 6.185, 48.694, "l"], ["Épinal", 6.451, 48.174, "r"], ["Sarrebourg", 7.05, 48.735, "b"]],
  seas: [["Lorraine", 6.95, 48.45]],
  lines: [
    { kind: "attack", label: "German attacks", points: [[6.43, 48.185], [6.33, 48.2], [6.26, 48.215]] },
    { kind: "attack", label: "German attacks", points: [[6.82, 48.53], [6.68, 48.56], [6.55, 48.585]] },
    { kind: "attack", label: "German attacks", points: [[6.92, 48.755], [6.8, 48.745], [6.7, 48.735]] },
    { kind: "other", label: "Advance of Combat Command A, 13 to 14 September", points: [[6.1, 48.845], [6.25, 48.86], [6.4, 48.83], [6.47, 48.77], [6.52, 48.74]] }
  ],
  note: "The arrows are approximate, drawn by hand from the written accounts."
},
{
  id: "bismarck-1941",
  title: "The voyage of the Bismarck, 18 to 27 May 1941",
  era: "ww2",
  story: "sinking-of-the-bismarck",
  box: [-51,45,23,69.5],
  rivers: 3,
  intro: "From the Baltic round Iceland and almost to France. The chase from the Denmark Strait to the last battle took three days.",
  places: [
    {"name":"Gotenhafen","at":[18.55,54.53],"side":"b","date":"18 and 19 May","text":"The two German ships left this port, now Gdynia in Poland, within a few hours of each other.","events":["denmark-strait"]},
    {"name":"Kattegat","at":[11.3,57.6],"side":"r","date":"20 May","text":"The Swedish cruiser Gotland saw them pass."},
    {"name":"Bergen","at":[5.1,60.3],"side":"r","date":"21 May","text":"Michael Suckling photographed the ships in a fjord nearby. They left that evening."},
    {"name":"First sighting","at":[-24.5,67.1],"side":"r","date":"23 May, 19:22","text":"HMS Suffolk met them at the edge of the ice."},
    {"name":"HMS Hood lost","at":[-31.8,63.3],"side":"l","date":"24 May, about 6:00","text":"Hood blew up after about eight minutes of fighting. Three men lived.","events":["denmark-strait"]},
    {"name":"Contact lost","at":[-35.5,56.6],"side":"l","date":"24 to 25 May","text":"Prinz Eugen slipped away here. Planes from HMS Victorious attacked that night. Then the cruisers lost the trail.","events":["bismarck-sunk"]},
    {"name":"Found again","at":[-21.8,49.55],"side":"l","date":"26 May, 10:10","text":"A Catalina flying boat with Leonard B. Smith at the controls saw her.","events":["bismarck-sunk"]},
    {"name":"Sunk","at":[-16.12,48.15],"side":"b","date":"27 May, about 10:40","text":"Her wreck lies near here at about 4,790 meters. The torpedo that jammed her rudders struck the evening before, a little to the west.","events":["bismarck-sunk"]}
  ],
  towns: [["Reykjavik",-21.9,64.13,"r"],["Scapa Flow",-3.1,58.9,"r"],["London",-0.12,51.5,"r"],["Brest",-4.49,48.39,"r"],["Hamburg",10,53.55,"b"]],
  seas: [["Greenland",-41,65],["Denmark Strait",-29.5,65.6],["North Atlantic",-31,51.5],["Norwegian Sea",2,66.5],["North Sea",3.2,56.3]],
  lines: [
    {"kind":"attack","label":"Bismarck","points":[[18.55,54.6],[13.4,54.9],[10.8,56],[11.1,57.6],[8,57.9],[4.3,59],[4.6,60.3]]},
    {"kind":"attack","label":"Bismarck","points":[[4.6,60.5],[2,62.8],[-4,66.2],[-12,68.2],[-20,68],[-25,66.9],[-31.3,63.6]]},
    {"kind":"attack","label":"Bismarck","points":[[-31.8,63.1],[-35.3,59.5],[-35.5,56.6],[-32,54],[-21.8,49.55],[-16.6,48.25]]},
    {"kind":"other","label":"British forces","points":[[-3.4,59.1],[-11,62],[-22,62.9],[-30.3,63.1]]},
    {"kind":"other","label":"British forces","points":[[-4,58.7],[-16,60.3],[-28,58.7],[-32.5,56.8],[-27,55.3],[-17.5,50.5],[-16.4,48.6]]},
    {"kind":"other","label":"British forces","points":[[-11.5,45.3],[-14,46.9],[-16,47.9]]}
  ],
  note: "The routes are approximate, drawn by hand from the accounts. The blue arrows show Hood and Prince of Wales, the Home Fleet, and Force H coming up from Gibraltar."
},
{
  id: "aachen-hurtgen-1944", title: "Aachen and the Hürtgen Forest, September 1944 to February 1945", era: "ww2", story: "aachen-hurtgen-account",
  box: [5.95, 50.55, 6.62, 50.89], rivers: 10,
  intro: "From the first German city to the dams on the Roer is only about 20 miles. It took the Americans five months.",
  places: [
    { name: "Aachen", at: [6.084, 50.775], side: "l", date: "2 to 21 October 1944", text: "The first German city to fall to the Allies.", events: ["battle-of-aachen", "oppenhoff-murder"] },
    { name: "Crucifix Hill", at: [6.158, 50.802], side: "r", date: "8 October", text: "Bobbie Brown blew up three pillboxes here with charges he carried himself.", events: ["battle-of-aachen"] },
    { name: "Würselen", at: [6.134, 50.83], side: "r", date: "16 October", text: "Near here the 30th and the 1st Division closed the ring around Aachen.", events: ["battle-of-aachen"] },
    { name: "Hürtgen", at: [6.37, 50.713], side: "l", date: "28 November", text: "The village that gave the forest its name, taken house by house.", events: ["hurtgen-village-hill-400", "hurtgen-forest"] },
    { name: "Vossenack", at: [6.372, 50.682], side: "r", date: "2 to 7 November", text: "The 28th Division's base on the near side of the Kall gorge.", events: ["schmidt-kall-gorge"] },
    { name: "Schmidt", at: [6.415, 50.656], side: "r", date: "3 and 4 November, and February 1945", text: "Taken by the 28th Division, lost the next day, and taken again three months later.", events: ["schmidt-kall-gorge", "roer-dams"] },
    { name: "Hill 400", at: [6.455, 50.701], side: "t", date: "Early December", text: "The Rangers stormed this hill above Bergstein and held it against five counterattacks.", events: ["hurtgen-village-hill-400"] },
    { name: "Schwammenauel dam", at: [6.44, 50.634], side: "r", date: "9 February 1945", text: "The great dam on the Roer. The Germans had destroyed the valves, and the river was in flood for two weeks.", events: ["roer-dams"] }
  ],
  towns: [["Düren", 6.483, 50.804, "r"], ["Monschau", 6.242, 50.555, "r"], ["Eupen", 6.036, 50.63, "r"], ["Stolberg", 6.226, 50.77, "r"]],
  seas: [],
  lines: [
    { kind: "attack", label: "30th Division", points: [[6.07, 50.885], [6.1, 50.86], [6.125, 50.838]] },
    { kind: "attack", label: "1st Division", points: [[6.18, 50.755], [6.18, 50.775], [6.166, 50.793]] },
    { kind: "attack", label: "Attacks in the forest", points: [[6.27, 50.685], [6.31, 50.69], [6.355, 50.683]] },
    { kind: "attack", label: "February 1945", points: [[6.3, 50.6], [6.35, 50.625], [6.405, 50.65]] },
    { kind: "front", label: "The river Roer", points: [[6.242, 50.555], [6.29, 50.585], [6.36, 50.608], [6.44, 50.634], [6.475, 50.655], [6.485, 50.7], [6.475, 50.75], [6.475, 50.8], [6.43, 50.85], [6.39, 50.885]] }
  ],
  note: "The arrows and the river are approximate, drawn by hand. The forest itself is not shown. It covers most of the land between Aachen, Düren and Monschau."
},
{
  id: "rhine-crossings-1945", title: "Crossing the Rhine, March 1945", era: "ww2", story: "rhine-crossing-account",
  box: [5.7, 49.45, 10.2, 51.95], rivers: 10,
  intro: "In three weeks the Allies crossed the Rhine from the Dutch border to Worms.",
  places: [
    { name: "Remagen", at: [7.244, 50.579], side: "b", date: "7 March 1945", text: "The railway bridge that did not fall. The first Allied troops crossed here.", events: ["remagen-bridge"] },
    { name: "Rimbach", at: [7.6, 50.74], side: "r", date: "11 to 14 March", text: "Hitler's traveling court condemned five officers for the loss of the bridge.", events: ["rimbach-court-martial"] },
    { name: "Oppenheim", at: [8.36, 49.856], side: "r", date: "22 March", text: "Patton's infantry crossed at night in boats, with no bombardment.", events: ["oppenheim-crossing"] },
    { name: "Rees", at: [6.397, 51.758], side: "l", date: "23 March", text: "The Scots of the 51st Division went first in Montgomery's crossing.", events: ["operation-plunder"] },
    { name: "Wesel", at: [6.62, 51.658], side: "r", date: "23 and 24 March", text: "Commandos took the ruined town, and two airborne divisions landed behind it.", events: ["operation-plunder", "operation-varsity"] },
    { name: "St. Goar", at: [7.71, 50.153], side: "l", date: "26 March", text: "The 89th Division crossed under heavy fire in the narrow valley.", events: ["oppenheim-crossing"] },
    { name: "Hammelburg", at: [9.89, 50.117], side: "b", date: "26 and 27 March", text: "Abraham Baum's column reached the prison camp and was destroyed on the way back.", events: ["hammelburg-raid"] },
    { name: "Worms", at: [8.37, 49.633], side: "l", date: "26 March", text: "The Seventh Army crossed here.", events: ["oppenheim-crossing"] }
  ],
  towns: [["Cologne", 6.96, 50.938, "l"], ["Essen", 7.01, 51.456, "r"], ["Frankfurt", 8.68, 50.11, "t"], ["Aachen", 6.084, 50.775, "r"], ["Lippstadt", 8.35, 51.674, "r"], ["Aschaffenburg", 9.15, 49.975, "b"], ["Koblenz", 7.6, 50.36, "r"]],
  seas: [],
  lines: [
    { kind: "attack", label: "First Army, 7 March", points: [[6.75, 50.64], [7.0, 50.62], [7.18, 50.59]] },
    { kind: "attack", label: "Third Army, 22 March", points: [[7.85, 49.8], [8.1, 49.83], [8.3, 49.85]] },
    { kind: "attack", label: "Montgomery, 23 March", points: [[6.15, 51.55], [6.4, 51.62], [6.56, 51.65]] },
    { kind: "attack", label: "Hammelburg raid", points: [[9.15, 50.0], [9.5, 50.07], [9.82, 50.115]] },
    { kind: "attack", label: "Toward Lippstadt, 1 April", points: [[7.3, 50.6], [8.3, 50.75], [8.75, 51.2], [8.42, 51.62]] }
  ],
  note: "The arrows are approximate, drawn by hand."
},
{
 "id": "extermination-camps",
 "title": "The extermination camps in occupied Poland",
 "era": "ww2",
 "story": "extermination-camps-account",
 "box": [
  17.2,
  49.3,
  25.2,
  53.6
 ],
 "rivers": 10,
 "intro": "Six camps where people were murdered with gas, and the cities from which many of the victims came.",
 "places": [
  {
   "name": "Chelmno",
   "at": [18.72, 52.15],
   "side": "l",
   "date": "From 8 December 1941",
   "text": "Gas vans. At least 152,000 Jews were murdered here.",
   "events": [
    "chelmno-begins"
   ]
  },
  {
   "name": "Belzec",
   "at": [23.457, 50.372],
   "side": "b",
   "date": "From 17 March 1942",
   "text": "The first camp of Operation Reinhard. About 435,000 Jews were murdered here.",
   "events": [
    "belzec-begins"
   ]
  },
  {
   "name": "Sobibor",
   "at": [23.594, 51.447],
   "side": "r",
   "date": "From spring 1942",
   "text": "At least 167,000 Jews were murdered here. The prisoners rose on 14 October 1943.",
   "events": [
    "sobibor-uprising"
   ]
  },
  {
   "name": "Treblinka",
   "at": [22.053, 52.631],
   "side": "r",
   "date": "From 23 July 1942",
   "text": "About 925,000 Jews were murdered here. The prisoners rose on 2 August 1943.",
   "events": [
    "treblinka-deportations",
    "treblinka-uprising"
   ]
  },
  {
   "name": "Majdanek",
   "at": [22.6, 51.219],
   "side": "b",
   "date": "October 1941 to July 1944",
   "text": "A concentration camp at Lublin with gas chambers. About 78,000 people died here.",
   "events": [
    "harvest-festival",
    "majdanek-liberated"
   ]
  },
  {
   "name": "Auschwitz-Birkenau",
   "at": [19.178, 50.036],
   "side": "b",
   "date": "1940 to 1945",
   "text": "The largest camp. About 1.1 million people were murdered here.",
   "events": [
    "auschwitz-first-gassing",
    "vrba-wetzler",
    "sonderkommando-revolt",
    "auschwitz-liberated"
   ]
  }
 ],
 "towns": [
  [
   "Warsaw",
   21.01,
   52.23,
   "b"
  ],
  [
   "Łódź",
   19.455,
   51.76,
   "b"
  ],
  [
   "Kraków",
   19.94,
   50.06,
   "r"
  ],
  [
   "Lwów",
   24.03,
   49.84,
   "b"
  ],
  [
   "Białystok",
   23.16,
   53.13,
   "t"
  ],
  [
   "Radom",
   21.15,
   51.4,
   "b"
  ]
 ],
 "seas": [],
 "lines": [],
 "note": "Borders are not drawn. Chelmno and Auschwitz lay in parts of Poland that Germany had annexed. The other four were in the General Government."
}
]);
