# Fact-check

Editorial note: this guide has no manuscript. The route and the practical facts were checked against official pages on 10 December 2026. The history of every stop and the context block were checked on the same date; every claim of the text comes from this file with a status. The text tells `legend` claims only in a `legend` aside, one aside per legend claim, and `disputed` claims only in their safe form. Word meanings in the text (Graben «ditch», Kohlmarkt «coal market», Am Hof «at the court», k.u.k. «imperial and royal») are translations of the names, not claims.

Each section below covers one heading of `index.md`, keyed by its heading id, in text order: the stops, then `practical`.
Claims list the checked statements with a status: `confirmed`, `corrected`, `legend`, `disputed` or `unverified`.
Every linked source was opened on the check date given with it. Wikipedia was used only to find sources and is never cited.

The guide is evergreen: it names no date of a trip. Practical facts that change (hours, closures, transport) carry their check date here and in the `practical` section of the text.

Route:

A walk from St. Stephen's Cathedral through the medieval core and the Hofburg out onto the Ringstraße, ending between the Rathaus and the Burgtheater. Every stop is seen from the outside, so the route works when museums and churches are closed. Paid interiors (cathedral towers and catacombs, the State Hall of the National Library, the Albertina, Opera tours) are optional and are not in the visit times.

Changes from the plan's stop hypothesis, and why:

- Added `am-hof` between `peterskirche` and `kohlmarkt`. The thirteen hypothesis stops measure 2.8 km in straight lines between the OSM points below; with a usual 1.3 factor for real paths that is about 3.6 km, at the lower edge of the planned 3.5-4.5 km. Am Hof lies 250 m north-west of the Peterskirche and 280 m north of the Kohlmarkt, so the loop Peterskirche -> Am Hof -> Kohlmarkt adds about 350 m in straight lines (about 4.1 km in all) with no backtracking: north from the Graben, then south-west by Bognergasse or Naglergasse to the Kohlmarkt. It fits the Roman and medieval theme (the square of the Babenberg residence, the 1806 proclamation from the church balcony, Roman remains under the square), which the history tasks check. The other candidates are not added: Volksgarten (the walk passes it between `heldenplatz` and `parliament`), Mölker Bastei / Pasqualatihaus and Hoher Markt (both off the line of the walk and would make it backtrack).
- Order kept as in the hypothesis otherwise. The OSM points run east to west through the old town (Stephansplatz 16.3722, Graben 16.3698, Kohlmarkt 16.3672, Michaelerplatz 16.3664), south through the Hofburg (Swiss Gate 48.2070, Josefsplatz 48.2065, Albertina 48.2046, Opera 48.2033) and then west and north along the Ring (Maria-Theresien-Platz 16.3608, Heldenplatz, Parliament 48.2080, Rathausplatz 48.2107).
- `heldenplatz` after `maria-theresien-platz`: the walk crosses the Ring and enters the Heldenplatz through the Burgtor, then leaves it on the Ring side towards the Parliament. The Heldenplatz point lies 300 m east of the Maria-Theresien-Platz and the Parliament 400 m north-west of it, so the walk turns back on itself by about 300 m; the alternative order (Opera -> Burggarten -> Heldenplatz -> Maria-Theresien-Platz -> Parliament) depends on the Burggarten gates, whose hours were not checked. Task 2 checks the real paths.
- `schweizerhof` is placed at the Swiss Gate, the passage between the In der Burg courtyard and the Schweizerhof, so the gate and both courtyards are told from one point. The stop works from In der Burg if the Schweizerhof is closed.
- `parliament` is placed at the Pallas-Athene-Brunnen in front of the ramp on the Ring, not at the building centroid.
- `rathaus-burgtheater` is placed on the Rathausplatz in front of the Rathaus; the Burgtheater stands across the Ring from it and Café Landtmann next to the Burgtheater.

Visit times (`visit`, minutes): `stephansplatz` 20 (the west front, the roof and a look into the nave), `michaelerplatz` 15 (the excavation, the Michaelertor and the Looshaus), every other stop 10. Sum: 155 minutes, before walks. These are editorial estimates, not measured. With about 4 km of walking (about 55 minutes at 75 m a minute) the total is about 3.5 hours, inside the planned 3-4 hours; Task 2 computes it from `map.json`.

No stop has a `price`: every stop is seen from the outside, and the paid interiors are not in the route total.

Stop coordinates come from OpenStreetMap objects found with Nominatim on 10 December 2026, rounded to 4 decimals:

- `stephansplatz` - way 212496461 (Stephansdom, Stephansplatz 3); its centroid is 48.2085, 16.3731, inside the church, so the stop is a point on the square in front of the west front (Riesentor); the U1/U3 station node 3500528328 is at 48.2081, 16.3715 - 48.2085, 16.3722
- `graben` - way 107803504 (Pestsäule, Graben) - 48.2087, 16.3698
- `peterskirche` - way 23329490 (Peterskirche, Petersplatz 6) - 48.2094, 16.3700
- `am-hof` - relation 20205022 (Am Hof, highway=pedestrian); the Kirche am Hof is way 107885641 at 48.2109, 16.3685 - 48.2111, 16.3677
- `kohlmarkt` - node 964884519 (Demel, Kohlmarkt 14); the street is way 4583750 - 48.2086, 16.3672
- `michaelerplatz` - relation 2979377 (Michaelerplatz, highway=pedestrian); the Looshaus is way 107222887 at 48.2085, 16.3666 - 48.2080, 16.3664
- `schweizerhof` - way 37675404 (Schweizertor, footway through the gate); the Schweizerhof courtyard is way 37675402 at 48.2069, 16.3658 and In der Burg relation 9273246 at 48.2075, 16.3654 - 48.2070, 16.3656
- `josefsplatz` - relation 8075646 (Josefsplatz, highway=pedestrian); the Prunksaal is node 1334741420 at 48.2062, 16.3667 - 48.2065, 16.3668
- `albertina` - node 60438337 (Albertina, Albertinaplatz 1); the Augustinerbastei is relation 8075617 at 48.2044, 16.3683 - 48.2046, 16.3683
- `staatsoper` - way 8097595 (Wiener Staatsoper, Opernring 2) - 48.2033, 16.3692
- `maria-theresien-platz` - way 93891798 (Maria-Theresien-Denkmal); the square is way 93888477 at 48.2045, 16.3609 - 48.2045, 16.3608
- `heldenplatz` - node 276645373 (Heldenplatz, place=square); the Prinz-Eugen-Denkmal is way 309374238 at 48.2059, 16.3643, the Erzherzog-Karl-Denkmal way 309323012 at 48.2067, 16.3632 and the Burgtor way 26587369 at 48.2057, 16.3627 - 48.2061, 16.3640
- `parliament` - way 309376128 (Pallas-Athene-Brunnen, Dr.-Karl-Renner-Ring); the Parlament is relation 54286 (Dr.-Karl-Renner-Ring 3) at 48.2081, 16.3585 - 48.2080, 16.3594
- `rathaus-burgtheater` - way 29143417 (Rathausplatz, highway=pedestrian); the Rathaus is relation 11101 at 48.2108, 16.3566, the Burgtheater way 8083399 at 48.2103, 16.3615 and Café Landtmann node 339910920 at 48.2116, 16.3614 - 48.2107, 16.3590

Segments between stops (front matter `next`), checked on 10 December 2026:

- Every leg is a walk. Walk meters and paths come from `map.json` (`task map` run on a temp copy of this bundle, FOSSGIS foot router on OSM data, 10 December 2026); walk minutes add the climb per Naismith's rule (`ceil(m/75 + up/10)`), with `up` from the Open-Meteo elevation data. No stop has a walk minutes override.
- Walk legs in `map.json`: `stephansplatz` -> `graben` 242 m, `graben` -> `peterskirche` 109 m, `peterskirche` -> `am-hof` 375 m, `am-hof` -> `kohlmarkt` 382 m, `kohlmarkt` -> `michaelerplatz` 112 m, `michaelerplatz` -> `schweizerhof` 246 m, `schweizerhof` -> `josefsplatz` 111 m, `josefsplatz` -> `albertina` 354 m, `albertina` -> `staatsoper` 175 m, `staatsoper` -> `maria-theresien-platz` 748 m, `maria-theresien-platz` -> `heldenplatz` 316 m, `heldenplatz` -> `parliament` 584 m, `parliament` -> `rathaus-burgtheater` 393 m. Total 4147 m.
- The paths follow real pedestrian ways: the Graben and the Petersplatz, north to Am Hof and back south to the Kohlmarkt, the Michaelerplatz, through the Michaelertor and the rotunda of the Michaelertrakt into the In der Burg courtyard and east to the Swiss Gate, the Josefsplatz and the Augustinerstraße to the Albertinaplatz, the Opera, then west along the Opernring and the Burgring, across the Burgring and through the Burgtor onto the Heldenplatz, then north-west past the Archduke Charles monument and across the Ring to the Parliament, and north along the Ring to the Rathausplatz. The `michaelerplatz` leg is 246 m for 126 m in a straight line: there is no passage from the Michaelerplatz straight to the Swiss Gate, so the path goes through the rotunda into In der Burg and turns back east. The `maria-theresien-platz` -> `heldenplatz` leg passes the Burgtor, so the gate is seen on the way in; the walk then turns back west-north-west for about 300 m to the Parliament, as Task 1 expected.
- Climb overrides: `map.json` shows 10 m of descent on `peterskirche` -> `am-hof`, 10 m of descent on `michaelerplatz` -> `schweizerhof`, 14 m of climb on `schweizerhof` -> `josefsplatz`, 14 m of climb on `heldenplatz` -> `parliament` and 10 m of descent on `parliament` -> `rathaus-burgtheater`. These legs run inside the old town, through the Hofburg courtyards and along the flat Ring; the figures are noise of the surface model (the Hofburg wings, the trees of the Volksgarten, the buildings along the streets). `next.down: 0` on the first, second and fifth leg and `next.up: 0` on the third and fourth override them; the other direction is already 0 m in `map.json`. Every other leg has 0 m of climb and descent in `map.json`.
- Distance: 4.1 km, inside the planned 3.5-4.5 km.
- Total time: 155 min of visits plus 62 min of walking is 217 min. Rounded to 15 min it is 210 min, shown as about 3 hours 30 minutes; it fits the planned 3-4 hours, so the visit times stay as they are.

### Context

The city and imperial story told in the introduction and the timeline. These claims belong to no stop heading, so they sit here. Checked 10 December 2026.

- **confirmed** Vindobona: in the last decade of the 1st century AD the Roman army built a base on the plateau of today's inner city, about 30 Roman miles up the Danube from Carnuntum; the plateau had room for a legionary camp of 22 hectares and its camp suburb (canabae legionis), which ran along the east, south and west of the camp. Source: [Wien Museum, «Vindobona: Historischer Abriss und Rundgang», information on the Römermuseum for teachers (PDF)](https://www.wienmuseum.at/items/uploads/items/Vindobona_Informationen_zum_Roermuseum_fuer_LehrerInnen.pdf), text extracted with pdf.js.
- **confirmed** In 114 the legio X Gemina was stationed in Vindobona and stayed until the end of Roman rule; the military administration dissolved by about 430, and in 433 the area was handed to the Huns by treaty. Source: [Wien Geschichte Wiki, «Römische Kaiserzeit»](https://www.geschichtewiki.wien.gv.at/R%C3%B6mische_Kaiserzeit)
- **disputed** Marcus Aurelius died in Vindobona in 180. The Wien Geschichte Wiki says only that he died in 180 «möglicherweise in Vindobona oder Sirmium». Safe text: he campaigned on the Danube and died in 180, perhaps in Vindobona. Source: [Wien Geschichte Wiki, «Römische Kaiserzeit»](https://www.geschichtewiki.wien.gv.at/R%C3%B6mische_Kaiserzeit)
- **confirmed** The Babenbergs were margraves from 976 (Leopold I); from 1155 they moved their residence to Vienna, into the palace (Pfalz) Am Hof; Heinrich II Jasomirgott became Duke of Austria in 1156 with the Privilegium minus; the line died out in 1246, when Friedrich II fell at the Leitha. Source: [Wien Geschichte Wiki, «Babenberger»](https://www.geschichtewiki.wien.gv.at/Babenberger)
- **confirmed** The Habsburgs in Austria: Austria and Styria were under Habsburg control after the victory on the Marchfeld in 1278; in 1282 Rudolf I enfeoffed his sons Albrecht and Rudolf «jointly and severally» with the two lands. Source: [habsburger.net, «Albrecht, the first Habsburg ruler in Austria and Styria»](https://www.habsburger.net/en/chapter/albrecht-first-habsburg-ruler-austria-and-styria)
- **unverified** Rudolf I took Vienna in 1276: the habsburger.net chapter opened does not mention 1276. The text starts Habsburg rule with the Marchfeld (1278) and the enfeoffment (1282).
- **confirmed** The first Ottoman siege: in the autumn of 1529 the army of Sultan Suleiman the Magnificent camped south-east of Vienna and besieged the city for three weeks. Source: [habsburger.net, «The first Turkish siege of Vienna, 1529»](https://www.habsburger.net/en/events/first-turkish-siege-vienna-1529)
- **confirmed** After 1529 the city was not taken; its suburbs were worst hit; from 1530 the medieval walls were replaced by modern fortifications with bastions on the Italian model, and a cleared strip, the glacis, lay before them. After 1683 a building boom gave the city its Baroque look. Source: [Stadt Wien, «History: Turkish sieges»](https://www.wien.gv.at/en/education/history-turkish-sieges)
- **confirmed** The second Ottoman siege: in the summer of 1683 up to 200,000 men massed before the city; Leopold I and many residents fled in July; the city commander Count Ernst Rüdiger von Starhemberg held the walls with 11,000 soldiers; on 12 September the 70,000-strong relief army under the supreme command of Jan Sobieski came down from the Kahlenberg, the Ottoman army was crushed and Kara Mustafa fled. Source: [habsburger.net, «The Turk at the gates of Vienna», episode 2](https://habsburger.net/en/chapter/turk-gates-vienna-episode-2)
- **confirmed** On 11 August 1804 Franz II announced that he took the title and rank of Emperor of Austria. Source: [habsburger.net, «Franz I and the Austrian Empire»](https://www.habsburger.net/en/chapter/franz-i-and-austrian-empire)
- **confirmed** On 6 August 1806 imperial court commissioners announced from the balcony of the Kirche am Hof that Franz II laid down the imperial crown; this ended the Holy Roman Empire. Source: [Wien Geschichte Wiki, «Kirche am Hof»](https://www.geschichtewiki.wien.gv.at/Kirche_am_Hof). The stop `am-hof` tells it.
- **confirmed** The 1867 Compromise (Ausgleich) was concluded on 29 May 1867 by Count Beust for Austria and Count Gyula Andrássy and Ferenc Deák for Hungary; it created the dual monarchy of Austria-Hungary with one sovereign and common military, foreign affairs and finance. Source: [EBSCO Research Starters, «Austrian Ausgleich»](https://ebsco.com/research-starters/politics-and-government/austrian-ausgleich)

The timeline is written from these claims and the stop claims below in the text task. Not used: the croissant (Kipferl) said to be baked after 1683 in the shape of the Ottoman crescent. No opened source supports it, so the text does not tell it.

### Images

Every image was checked on 10 December 2026 on its own Wikimedia Commons file page, read through the Commons `imageinfo`/`extmetadata` API: license, author, date, description and source. Each stop section below lists its candidates with their outcome and the images used. `source_url` is the Commons file page; `download_url` is the Commons original when it is at most 1920 px wide and the Commons 1920 px thumbnail otherwise (Commons serves only fixed thumbnail widths); the build publishes at most 1600 px. Each downloaded file was checked visually against its description.

- The photochrom views of the 1890s were printed by Photoglob in Zürich and are held by the Library of Congress; Commons gives them as public domain and links the Library of Congress record. `archive` names the Library of Congress, `attribution` Photoglob and the Library of Congress. The Library of Congress dates them «between 1890 and 1900»; two newer records (`images/stephansdom-c1890.jpg`, `images/am-hof-c1890.jpg`) give 1890 alone, so their captions say «около 1890 года».
- Two Wien Museum items are used through their Commons copies: August Stauda's Kohlmarkt photo (Stauda died in 1928; public domain on its Commons page) and the 1911 Looshaus plate, which the Wien Museum Online Sammlung releases under CC0 (object 127812, linked from the Commons page).
- Paintings and prints are by artists dead for more than 70 years (Rudolf von Alt died in 1905, Joseph Daniel Huber in 1798) or anonymous and older than 1900; the Commons page states public domain for each.
- Modern photos are under CC BY-SA 4.0 or CC0, as their Commons pages state. CC0 is new to this site, so `NOTICE.md` gains a CC0 row. Licenses outside the `NOTICE.md` table (CC BY-SA 3.0 AT) were not used.
- ÖNB Bildarchiv and Europeana were not needed: every stop has a licensed image on Commons. No stop is in `image_exempt`.

The guide holds 24 images. The historical maps are Folbert van Alten-Allen's bird's-eye view of Vienna before the 1683 siege (`albertina`) and sheet Q of Joseph Daniel Huber's plan of 1769-1774 with the Hofburg and the old town (`schweizerhof`).

The then-and-now pairs are `compare` galleries, the older image first: the cathedral about 1890 and in 2014 (`stephansplatz`); the Michaelerplatz with the old Burgtheater in 1888 and the finished Michaelertrakt in the 1890s (`michaelerplatz`); the Josefsplatz in 1831 and in 2022 (`josefsplatz`); the Kärntnertor and the city ditch before 1863 and the Opera in the 1890s, the walls and what replaced them (`staatsoper`); the Parliament in the 1890s and in 2024 (`parliament`).

The cover is `images/michaelertrakt-1890s.jpg`: the Michaelertrakt joins the old court and the 19th-century capital, as the walk does, and its landscape format leaves room for the title on the A5 cover.

## stephansplatz

### Claims

Checked 10 December 2026.

- **confirmed** The cathedral is open Monday to Saturday 6:00-22:00, Sundays and holidays 7:00-22:00; the visiting times are Monday to Saturday 9:00-11:30 and 13:00-16:30, Sundays and holidays 13:00-16:30; during services the visit of the church interior and the catacombs may be restricted, the towers are not affected. Source: [Dom St. Stephan, «Hinweise für den Besuch»](https://stephansdom-wien.at/besichtigung/hinweise-fuer-den-besuch)
- **confirmed** The paid parts are the south tower (343 steps, no lift), the north tower with the Pummerin, the catacombs (only with a guided tour) and the church interior with an audio guide; an all-inclusive ticket covers them. Source: [Dom St. Stephan, home page](https://stephansdom-wien.at/)
- **unverified** The rear part of the nave is free to enter without a ticket. The official pages give the opening and visiting times but do not say which area is free; only third-party guides (visitingvienna.com, thebettervacation.com) say so. The text says the church is open and names the paid parts, not a free area.
- **confirmed** Stephansplatz station is served by the U1 and U3. Source: [Wien Tourismus, «Subway»](https://www.wien.info/en/travel-info/transport/subway-362202)

History, checked 10 December 2026:

- **confirmed** Building phases: a Romanesque church was consecrated in 1147 by Bishop Reginbert of Passau; a new building followed in 1230-1250 (the Riesentor and the Heidentürme date from it); the Gothic Albertine choir was consecrated on 23 April 1340; Rudolf IV laid the cornerstone of the south tower in 1359, and the Gothic nave was begun at the same time; the south tower was completed in 1433; work on the north tower stopped in 1511 because of the Ottoman threat. Source: [Wien Geschichte Wiki, «Stephansdom»](https://www.geschichtewiki.wien.gv.at/Stephansdom)
- **disputed** The day of the 1945 fire: the Wien Geschichte Wiki «Stephansdom» page dates the outbreak to 11 April 1945; its «Pummerin» page says the bell fell during the fire on 12 April 1945; the cathedral's page says only «April 1945», in the last days of the war. Fires from neighbouring houses spread to the cathedral and sparks set the wooden roof frame alight. Safe text: «в апреле 1945 года», with the cause from the cathedral. Sources: [Wien Geschichte Wiki, «Stephansdom»](https://www.geschichtewiki.wien.gv.at/Stephansdom), [Wien Geschichte Wiki, «Pummerin»](https://www.geschichtewiki.wien.gv.at/Pummerin), [Dom St. Stephan, «Geschichte»](https://stephansdom-wien.at/geschichte)
- **confirmed** Rebuilding: post-war funds were very short; the appeal «Jeder Österreicher spendet einen Schilling für den Steffl» was a success; each of the nine federal states paid for specific parts; the new roof was finished in 1950; on 26 April 1952 the cathedral was reopened together with the blessing of the new Pummerin. Source: [Dom St. Stephan, «Geschichte»](https://stephansdom-wien.at/geschichte). The Wien Geschichte Wiki names some gifts: Lower Austria the stone floor, Tyrol the windows, Upper Austria a bell, Vienna the roof - [Wien Geschichte Wiki, «Stephansdom»](https://www.geschichtewiki.wien.gv.at/Stephansdom)
- **confirmed** The old Pummerin was cast in 1711 for Joseph I from Ottoman cannons captured in 1683; the Wien Geschichte Wiki says from 180 cannons taken in the relief battle of 12 September 1683, cast by Johann Achamer. This anecdote from the plan's list is supported by both the cathedral and the city's wiki. Sources: [Dom St. Stephan, «Pummerin»](https://stephansdom-wien.at/glocken/pummerin), [Wien Geschichte Wiki, «Pummerin»](https://www.geschichtewiki.wien.gv.at/Pummerin)
- **confirmed** In the 1945 fire the old Pummerin fell from the south tower and broke; in 1951 the new Pummerin was recast in St. Florian (Upper Austria) from its remains; it was raised into the north tower on 5 October 1957 and first rung on 13 October 1957. It rings on set days such as Christmas, Easter and the National Day (26 October). Sources: [Dom St. Stephan, «Pummerin»](https://stephansdom-wien.at/glocken/pummerin), [Wien Geschichte Wiki, «Pummerin»](https://www.geschichtewiki.wien.gv.at/Pummerin)
- **disputed** The weight of the new Pummerin: the cathedral gives 20,130 kg («rund 20 Tonnen»), the Wien Geschichte Wiki 21,383 kg with clapper and bolt. Safe text: «около 20 тонн». Sources: [Dom St. Stephan, «Pummerin»](https://stephansdom-wien.at/glocken/pummerin), [Wien Geschichte Wiki, «Pummerin»](https://www.geschichtewiki.wien.gv.at/Pummerin)
- **unverified** A Turkish cannonball in the cathedral wall: no opened source mentions it. The text does not tell it.
- **confirmed** Link to Budapest: three years after the relief of Vienna, on 2 September 1686, Buda was retaken from the Ottomans (`castle-hill`). Source: [Budavár (HUN-REN BTK), «The history of Buda Castle after 1686»](https://budavar.abtk.hu/en/the-history-of-the-site/the-history-of-buda-castle-after-1686.html)

### Image candidates

- [Wien. Stephansdom LCCN2017659113](https://commons.wikimedia.org/wiki/File:Wien._Stephansdom_LCCN2017659113.jpg) - used as `images/stephansdom-c1890.jpg`.
- [Wien - Stephansdom (1)](https://commons.wikimedia.org/wiki/File:Wien_-_Stephansdom_(1).JPG) - used as `images/stephansdom-2014.jpg`.
- [Brand des Stephansdoms](https://commons.wikimedia.org/wiki/File:Brand_des_Stephansdoms.jpg) - not used: 660 px wide, and the file page names a company as author and a private website as source, so the public domain claim could not be checked.

### Images

- `images/stephansdom-c1890.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien._Stephansdom_LCCN2017659113.jpg), c. 1890, Photoglob Co., Public domain
- `images/stephansdom-2014.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien_-_Stephansdom_(1).JPG), 2014, C.Stadler/Bwag, CC BY-SA 4.0

## graben

### Claims

Checked 10 December 2026.

- **confirmed** The Pestsäule stands on the Graben (OSM way 107803504, historic=memorial). Source: [OpenStreetMap, way 107803504](https://www.openstreetmap.org/way/107803504)
- **confirmed** The Art Nouveau public toilet is on the Graben at No. 22; it was planned for Stephansplatz and moved about 300 m after objections from the church. The City of Vienna runs over 160 public toilets, most of them free, all shown in the free ivie app. Source: [Wien Tourismus, «Public restrooms in Vienna»](https://www.wien.info/en/travel-info/tourist-info/public-restrooms-in-vienna-1067220)

History, checked 10 December 2026:

- **confirmed** The Graben runs exactly where the southern ditches of the Roman legionary camp lay; in the Middle Ages the Roman ditches were joined into one large ditch and kept in use. The south wall of the camp ran along the Naglergasse, and the porta decumana probably stood where the Tuchlauben meets the Graben. Source: [Wien Museum, «Vindobona: Historischer Abriss und Rundgang» (PDF)](https://www.wienmuseum.at/items/uploads/items/Vindobona_Informationen_zum_Roermuseum_fuer_LehrerInnen.pdf)
- **confirmed** In 1679 Vienna was struck by a particularly severe plague; Leopold I, who had fled to Prague, vowed to put up a monument to the Holy Trinity on the Graben and to hold a yearly commemorative mass; after long and interrupted planning the column was finished in 1692. Leopold kneels below the Trinity as an intercessor for his lands, among their coats of arms; the base shows faith triumphing over the plague. The Graben lay on the procession route between the Hofburg and St. Stephen's. Source: [Universität Münster, Cluster of Excellence «Religion and Politics», «Plague and urban areas: Vienna, 1679 (and 1713)»](https://www.uni-muenster.de/Religion-und-Politik/en/aktuelles/schwerpunkte/epidemien/05_thema_raum.shtml)
- **unverified** The column's designers (Burnacini, Rauchmiller, Fischer von Erlach, Strudel) and the consecration date 29 October 1693: only search snippets and Wikipedia copies were seen, and they disagree on the roles. The text names no designers and says only «завершена в 1692 году».
- **confirmed** Link to Budapest: in Buda's Holy Trinity Square a Holy Trinity column was put up in 1700-1706 after the plague of 1691; the present column was put up in 1710-1713 after another plague (`castle-hill`, stop `holy-trinity-square`). Source: [Budavár (HUN-REN BTK), «Holy Trinity Square»](https://budavar.abtk.hu/en/streets-squares-buildings/holy-trinity-square/holy-trinity-square.html)

### Image candidates

- [The Graben, Vienna, Austro-Hungary-LCCN2002708406](https://commons.wikimedia.org/wiki/File:The_Graben,_Vienna,_Austro-Hungary-LCCN2002708406.tif) - used as `images/graben-1890s.jpg`.

### Images

- `images/graben-1890s.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Graben,_Vienna,_Austro-Hungary-LCCN2002708406.tif), 1890-1900, Photoglob Co., Public domain

## peterskirche

### Claims

Checked 10 December 2026.

- **confirmed** The church is open Monday to Friday 8:00-19:00, Saturday and Sunday 9:00-19:00; it holds concerts, some with tickets and some for a donation. Source: [Peterskirche Wien](https://www.peterskirche.at/)
- **unverified** Entry is free outside ticketed concerts: wien.info and other tourist pages say so, the church's own page does not state it.

History, checked 10 December 2026:

- **confirmed** In its original form the Peterskirche is one of the oldest churches of Vienna. Source: [Wien Geschichte Wiki, «Peterskirche»](https://www.geschichtewiki.wien.gv.at/Peterskirche)
- **legend** The foundation by Charlemagne: a relief by Rudolf Weyr on the south-east façade shows the legend; the Wien Geschichte Wiki says there is no evidence for it. Source: [Wien Geschichte Wiki, «Peterskirche»](https://www.geschichtewiki.wien.gv.at/Peterskirche)
- **confirmed** The old church was pulled down in 1701; the Baroque church was begun in 1702 to the plan of Gabriele Montani (after Dehio); the dome fresco «Mariä Himmelfahrt» is by Johann Michael Rottmayr (1713/1714); the church was consecrated on 17 May 1733 by Cardinal Sigismund Kollonitsch. Source: [Wien Geschichte Wiki, «Peterskirche»](https://www.geschichtewiki.wien.gv.at/Peterskirche)
- **disputed** Johann Lukas von Hildebrandt as the architect: the Wien Geschichte Wiki only supposes that he finished the shell «nach verändertem Plan 1708» and says the accounts of the builders differ widely. Safe text: Montani's plan, Hildebrandt only as «возможно». Source: [Wien Geschichte Wiki, «Peterskirche»](https://www.geschichtewiki.wien.gv.at/Peterskirche)
- No sourced link to Budapest or Bratislava for this stop.

### Image candidates

- [Portal der Peterskirche in Wien c1900](https://commons.wikimedia.org/wiki/File:Portal_der_Peterskirche_in_Wien_c1900.jpg) - used as `images/peterskirche-portal-c1900.jpg`.

### Images

- `images/peterskirche-portal-c1900.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Portal_der_Peterskirche_in_Wien_c1900.jpg), c. 1900, Public domain

## am-hof

### Claims

Checked 10 December 2026.

- **confirmed** Am Hof is a pedestrian square (OSM relation 20205022); the Kirche am Hof stands on its east side (way 107885641). Source: [OpenStreetMap, relation 20205022](https://www.openstreetmap.org/relation/20205022)
- **unverified** Opening hours of the Kirche am Hof and access to the Roman remains under the square: not checked; the stop is seen from the square.

History, checked 10 December 2026:

- **confirmed** Heinrich II Jasomirgott built a palace (Pfalz) Am Hof for himself and his wife Theodora; the page dates it 1155. In the middle of the square stands the Mariensäule. Source: [Wien Geschichte Wiki, «Am Hof»](https://www.geschichtewiki.wien.gv.at/Am_Hof)
- **confirmed** Roman remains: at Am Hof 9, in the cellar of today's fire brigade headquarters, a small display room shows a two-metre piece of the Roman sewer under the via sagularis, the road along the inside of the camp wall; the room is «derzeit geschlossen» (currently closed). The camp wall ran along the curved Naglergasse, just south of the square. Source: [Wien Museum, «Vindobona: Historischer Abriss und Rundgang» (PDF)](https://www.wienmuseum.at/items/uploads/items/Vindobona_Informationen_zum_Roermuseum_fuer_LehrerInnen.pdf); the Wien Geschichte Wiki «Am Hof» also names «museal gestaltete Baureste des römischen Legionslagers» at Am Hof 9-10.
- **confirmed** The Kirche am Hof stands on the site of the Babenberg palace chapel; Albrecht III gave the building to the Carmelites in 1386, their church was consecrated in 1418; in 1554 Ferdinand I gave the monastery to the Jesuits; the church was rebuilt after a fire in 1607; the façade was built in 1657-1662 as a foundation of the widowed Empress Eleonore, attributed by Dehio to Filiberto Lucchese. Source: [Wien Geschichte Wiki, «Kirche am Hof»](https://www.geschichtewiki.wien.gv.at/Kirche_am_Hof)
- **confirmed** On 6 August 1806 imperial court commissioners announced from the balcony (Altane) of the church that Franz II laid down the imperial crown, the end of the Holy Roman Empire. Source: [Wien Geschichte Wiki, «Kirche am Hof»](https://www.geschichtewiki.wien.gv.at/Kirche_am_Hof)
- No sourced link to Budapest or Bratislava for this stop.

### Image candidates

- [Am Hof, Vienna, Austria, with open air market and equestrian statue in foreground LCCN92522634](https://commons.wikimedia.org/wiki/File:Am_Hof,_Vienna,_Austria,_with_open_air_market_and_equestrian_statue_in_foreground_LCCN92522634.jpg) - used as `images/am-hof-c1890.jpg`.

### Images

- `images/am-hof-c1890.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Am_Hof,_Vienna,_Austria,_with_open_air_market_and_equestrian_statue_in_foreground_LCCN92522634.jpg), c. 1890, Photoglob Co., Public domain

## kohlmarkt

### Claims

Checked 10 December 2026.

- **confirmed** Demel is at Kohlmarkt 14 (OSM node 964884519, amenity=cafe). Source: [OpenStreetMap, node 964884519](https://www.openstreetmap.org/node/964884519)
- **unverified** Demel's opening hours: not checked from its own page; the stop is seen from the street.

History, checked 10 December 2026:

- **confirmed** In 1786 the confectioner's journeyman Ludwig Dehne opened a confectionery on the Michaelerplatz, opposite the old Burgtheater; in 1857 August Dehne sold the business to his journeyman Christoph Demel; Josef and Karl Demel received the title of court supplier (Hoflieferant) in 1874; after 1888 the shop was at its present address, Kohlmarkt 14; Anna Demel ran it from 1917 to 1956. Source: [Wien Geschichte Wiki, «Hofkonditorei Demel»](https://www.geschichtewiki.wien.gv.at/Hofkonditorei_Demel)
- **confirmed** Demel's own history page gives the same 1786 and 1857 dates, says the Demel brothers moved to the «Palais am Kohlmarkt» in 1888 because of the imperial rebuilding of the Michaelerplatz, and that in 1918 Anna Demel insisted on keeping the «K.u.k.» title after the monarchy fell; the firm still trades as k.u.k. Hofzuckerbäcker. Source: [Demel, «Demel's history»](https://www.demel.com/en/pages/demels-history)
- **confirmed** Viennese coffee house culture was entered in Austria's national inventory of intangible cultural heritage in 2011; the entry describes the coffee house as a place «in dem Zeit und Raum konsumiert werden, aber nur der Kaffee auf der Rechnung steht», with newspaper tables among its features; the Kramersche Kaffeehaus was the first to put out newspapers, in 1720. Source: [Österreichische UNESCO-Kommission, «Wiener Kaffeehauskultur»](https://www.unesco.at/kultur/immaterielles-kulturerbe/oesterreichisches-verzeichnis/detail/article/wiener-kaffeehauskultur)
- **corrected** «UNESCO listing»: the 2011 entry is in the Austrian national inventory kept by the Austrian UNESCO Commission, not on UNESCO's international list. The text says «внесена в австрийский список нематериального культурного наследия». Sources: [Österreichische UNESCO-Kommission, «Wiener Kaffeehauskultur»](https://www.unesco.at/kultur/immaterielles-kulturerbe/oesterreichisches-verzeichnis/detail/article/wiener-kaffeehauskultur), [Stadt Wien, «History of Viennese coffee house culture»](https://www.wien.gv.at/en/leisure/viennese-coffee-culture)
- **legend** Kolschitzky as the founder of the first coffee house after 1683: the City of Vienna tells it as «Legend has it» and says the first coffee house was in fact opened by the Armenian Diodato. Source: [Stadt Wien, «History of Viennese coffee house culture»](https://www.wien.gv.at/en/leisure/viennese-coffee-culture)
- No sourced link to Budapest or Bratislava for this stop.

### Image candidates

- [Lange Städte in Deutschland Band 2 Nr. 43](https://commons.wikimedia.org/wiki/File:Lange_St%C3%A4dte_in_Deutschland_Band_2_Nr._43.jpg) - used as `images/kohlmarkt-1840.jpg`.
- [Kohlmarkt und Michaelerplatz 1900](https://commons.wikimedia.org/wiki/File:Kohlmarkt_und_Michaelerplatz_1900.jpg) - used as `images/kohlmarkt-c1900.jpg`.

### Images

- `images/kohlmarkt-1840.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lange_St%C3%A4dte_in_Deutschland_Band_2_Nr._43.jpg), 1840, Jakob Meinrad Bayrer, Louis Thümling, Public domain
- `images/kohlmarkt-c1900.jpg` - [Wien Museum via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kohlmarkt_und_Michaelerplatz_1900.jpg), c. 1900, August Stauda, Public domain

## michaelerplatz

### Claims

Checked 10 December 2026.

- **confirmed** The excavation in the middle of the square shows remains of Roman buildings of the canabae, the settlement around the legionary fortress, with medieval and modern remains found in the 1989-1991 excavations; the presentation was designed in 1991 by Hans Hollein; it is open-air and «always open». Source: [Haus der Geschichte Österreich / habsburger.net, «Ausgrabungen Michaelerplatz»](https://habsburger.net/en/partner/locations/ausgrabungen-michaelerplatz)
- **confirmed** The entrance to the Sisi Museum and the Imperial Apartments is under the Michaeler dome, the paid part of the Hofburg on this side. Source: [Wien Tourismus, «Hofburg am Heldenplatz»](https://www.wien.info/de/kunst-kultur/imperiales/hofburg-348014)

History, checked 10 December 2026:

- **confirmed** Roman remains: the window in the paving shows walls from a large excavation of 1990/91; the oldest layers belong to the Roman camp suburb (canabae): rooms of two houses, partly with wall paintings, and a workshop wing with traces of an iron forge, non-ferrous metalwork, bone carving and pottery. The same dig found part of the Renaissance wall of the Hofburg's «Paradeisgartel», the foundations of the Hofburgtheater built in 1776 and early 18th-century apartment houses, pulled down in 1889. Source: [Wien Museum, «Vindobona: Historischer Abriss und Rundgang» (PDF)](https://www.wienmuseum.at/items/uploads/items/Vindobona_Informationen_zum_Roermuseum_fuer_LehrerInnen.pdf)
- **corrected** The excavation years: habsburger.net (above) says 1989-1991; the Wien Museum and the Wien Geschichte Wiki give 1990/1991. The text says «в 1990-1991 годах». The Wien Geschichte Wiki dates the Roman buildings to the 2nd-5th centuries, with heated houses. Source: [Wien Geschichte Wiki, «Michaelerplatz»](https://www.geschichtewiki.wien.gv.at/Michaelerplatz)
- **confirmed** The Michaelertrakt of the Hofburg, with the Michaelertor, was built in 1889-1893, after the old Burgtheater and the neighbouring houses were removed, following the Baroque plans of Joseph Emanuel Fischer von Erlach. The Michaelerkirche was founded in the first half of the 13th century as the second parish church beside St. Stephen's. Source: [Wien Geschichte Wiki, «Michaelerplatz»](https://www.geschichtewiki.wien.gv.at/Michaelerplatz)
- **confirmed** The Looshaus was built in 1909-1911 by Adolf Loos for the men's outfitters Goldman & Salatsch; work was halted for a time and a competition for a façade decoration was held; in 1912 Loos reluctantly added copper flower boxes to the plain façade. Source: [Wien Geschichte Wiki, «Looshaus»](https://www.geschichtewiki.wien.gv.at/Looshaus)
- **legend** Franz Joseph and the Looshaus, one legend told in one aside: he called it the «Haus ohne Augenbrauen» (house without eyebrows), for its windows without frames, which the Wien Geschichte Wiki gives only as «reportedly»; and the Looshaus window anecdote: he saw the house as a provocation and from then on allegedly («angeblich») avoided looking from the Hofburg at the Michaelerplatz; other versions say he kept the curtains closed or had the windows nailed shut. No primary source was found. Sources: [Wien Geschichte Wiki, «Looshaus»](https://www.geschichtewiki.wien.gv.at/Looshaus), [ADAC Maps, «Looshaus»](https://maps.adac.de/poi/looshaus-wien)
- **confirmed** Café Central, a few steps away in the Palais Ferstel at the corner of Herrengasse and Strauchgasse, opened in 1876; Peter Altenberg practically lived there; Karl Kraus, Stefan Zweig, Hofmannsthal and Freud were guests; it closed in 1943 and reopened in 1982. Source: [ORF Wien, «Cafe Central feiert 140-Jahr-Jubiläum»](https://wien.orf.at/v2/news/stories/2763667/)
- **confirmed** Café Central is closed for renovation from 16 March 2026 «bis Winter 2026»; meanwhile the pop-up café Decentral is open in the Palais Harrach, Freyung 3. Source: [Wien Tourismus, «Café Central»](https://www.wien.info/de/café-central-127222). The text gives no status: it names the café as a historical place only.
- No sourced link to Budapest or Bratislava for this stop.

### Image candidates

- [Rudolf von Alt Wien Michaelerplatz 1888](https://commons.wikimedia.org/wiki/File:Rudolf_von_Alt_Wien_Michaelerplatz_1888.jpg) - used as `images/michaelerplatz-1888.jpg`.
- [Hofburg, Vienna, Austro-Hungary-LCCN2002708397](https://commons.wikimedia.org/wiki/File:Hofburg,_Vienna,_Austro-Hungary-LCCN2002708397.jpg) - used as `images/michaelertrakt-1890s.jpg`.
- [Herrengasse 2-4 - Blick vom Michaelerplatz (Beilage zur Nr. 33 des Bautechniker 1911](https://commons.wikimedia.org/wiki/File:Herrengasse_2-4_-_Blick_vom_Michaelerplatz_(Beilage_zur_Nr._33_des_Bautechniker_1911.jpg) - used as `images/looshaus-1911.jpg`.
- [Michaelerplatz-Ausgrabung-römische Mauer300912](https://commons.wikimedia.org/wiki/File:Michaelerplatz-Ausgrabung-r%C3%B6mische_Mauer300912.JPG) - not used: CC BY-SA 3.0 AT is not listed in `NOTICE.md`; the text describes the excavation without a picture.

### Images

- `images/michaelerplatz-1888.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rudolf_von_Alt_Wien_Michaelerplatz_1888.jpg), 1888, Rudolf von Alt, Public domain
- `images/michaelertrakt-1890s.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hofburg,_Vienna,_Austro-Hungary-LCCN2002708397.jpg), 1890-1900, Photoglob Co., Public domain
- `images/looshaus-1911.jpg` - [Wien Museum via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Herrengasse_2-4_-_Blick_vom_Michaelerplatz_(Beilage_zur_Nr._33_des_Bautechniker_1911.jpg), 1911, Unknown photographer, CC0

## schweizerhof

### Claims

Checked 10 December 2026.

- **confirmed** The Swiss Gate was completed in 1552 and has been called the Swiss Gate since the 18th century; the courtyard behind it is the Swiss Court (Schweizerhof). Source: [Burghauptmannschaft Österreich, «Swiss Wing»](https://www.burghauptmannschaft.at/en/Properties/Properties/Vienna/Imperial-Palace-Vienna/Swiss-Wing.html)
- **confirmed** The square in the middle of the Hofburg is called In der Burg. Source: [Wien Tourismus, «Hofburg am Heldenplatz»](https://www.wien.info/de/kunst-kultur/imperiales/hofburg-348014)
- **unverified** Public access to the Hofburg courtyards and passages (Michaelertor, In der Burg, Schweizerhof, the way to the Heldenplatz) at all hours. No official page found states their hours; the Burghauptmannschaft and Wien Tourismus pages do not cover it. The text gives no hours for the courtyards.

History, checked 10 December 2026:

- **confirmed** Around 1275 King Ottokar II Přemysl began a fortress around a rectangular courtyard, today's Swiss Court; a chapel is first mentioned in 1296; Ferdinand I (1503-1564) made Vienna the capital of the archduchy again and enlarged the castle; the Imperial Treasury goes back to him. Source: [Burghauptmannschaft Österreich, «Swiss Wing»](https://www.burghauptmannschaft.at/en/Properties/Properties/Vienna/Imperial-Palace-Vienna/Swiss-Wing.html)
- **confirmed** The Habsburgs ruled from the Hofburg from the 13th century until the end of the monarchy in 1918; the complex covers over 240,000 m² with 18 wings, 19 courtyards and 2,600 rooms; the offices of the Federal President are there today. Source: [Sisi Museum, Kaiserappartements, Silberkammer, «The Hofburg»](https://www.sisimuseum-hofburg.at/geschichte)
- **confirmed** Link to Bratislava: in 1536 Pressburg (Bratislava) became the capital of the Habsburg part of Hungary and the coronation city; coronations were held in St Martin's Cathedral from 1563 to 1830 and the Diet met there until 1847 (`bratislava-old-town`). Source: [OME-Lexikon, Universität Oldenburg, «Pressburg/Bratislava»](https://ome-lexikon.uni-oldenburg.de/en/places/pressburg-bratislava)

### Image candidates

- [Wien Huber-Plan Blatt Q](https://commons.wikimedia.org/wiki/File:Wien_Huber-Plan_Blatt_Q.jpg) - used as `images/huber-plan-1769.jpg`.
- [Top Schweizertor Hofburg Vienna](https://commons.wikimedia.org/wiki/File:Top_Schweizertor_Hofburg_Vienna.jpg) - used as `images/schweizertor-2012.jpg`.
- [Hofburg Schweizertor 5.2006](https://commons.wikimedia.org/wiki/File:Hofburg_Schweizertor_5.2006.jpg) - not used: 634 px wide; the CC0 photo of the dated pediment is used.

### Images

- `images/huber-plan-1769.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien_Huber-Plan_Blatt_Q.jpg), 1769-1774, Joseph Daniel Huber, Public domain
- `images/schweizertor-2012.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Top_Schweizertor_Hofburg_Vienna.jpg), 2012, Jebulon, CC0

## josefsplatz

### Claims

Checked 10 December 2026.

- **confirmed** The State Hall (Prunksaal) of the Austrian National Library: from June to September Monday to Wednesday 9:00-18:00, Thursday 9:00-21:00, Friday to Sunday 9:00-18:00; from October to May closed on Mondays. Tickets are sold through the library's shop. Source: [Österreichische Nationalbibliothek, «Prunksaal»](https://www.onb.ac.at/museen/prunksaal)

History, checked 10 December 2026:

- **confirmed** Charles VI (1685-1740) had the State Hall built for his court library; Joseph Emanuel Fischer von Erlach built it in 1723-1726 to the plans of his father Johann Bernhard Fischer von Erlach (1656/1665-1723); the court painter Daniel Gran finished the ceiling frescoes in 1730, and the dome fresco shows the apotheosis of Charles VI; the hall runs the whole width of the Josefsplatz and is 77.7 m long, 14.2 m wide and 19.6 m high; a marble statue of Charles VI as «Hercules of the Muses», attributed to Antonio Corradini and dated 1735, stands in the oval centre; the hall holds about 200,000 books of 1501-1850, among them much of Prince Eugene's library of 15,000 volumes. Source: [Österreichische Nationalbibliothek, State Hall leaflet (French, PDF)](https://www.onb.ac.at/fileadmin/content/Museen/Prunksaal/saalblatt_fra.pdf), text extracted with pdf.js; the page [«Prunksaal»](https://www.onb.ac.at/museen/prunksaal) gives the 200,000 books. The father's birth year differs between ONB (1665) and other sources (1656), so the text gives none.
- **confirmed** The Spanish Riding School: the riding arena is first mentioned in a document of 20 September 1565; the Winter Riding School was begun in 1729 under Charles VI and completed in 1735, designed by Johann Bernhard Fischer von Erlach and built by his son; the court stud was stocked with horses imported from Spain; the horses were called «Spanish Karsters» until 1780 and Lipizzaners after that; the High School of Classical Horsemanship is on the UNESCO list of the intangible cultural heritage of humanity. Source: [Spanische Hofreitschule, «History»](https://www.srs.at/en/about-us/geschichte)
- **confirmed** Link to Bratislava: Charles VI was crowned King of Hungary (as Charles III) in St Martin's Cathedral in Pressburg on 22 May 1712 (`bratislava-old-town`, stop `cathedral`). Source: [TASR, «História od korunovácie Karola III.»](https://www.teraz.sk/magazin/historia-od-korunovacie-karola-iii-z/635072-clanok.html)
- **unverified** The Hungarian Diet's acceptance of the Pragmatic Sanction in Pressburg in 1723: only Wikipedia and course pages were found. The text does not tell it.

### Image candidates

- [Rudolf von Alt - Der Josefsplatz in Wien - 1831](https://commons.wikimedia.org/wiki/File:Rudolf_von_Alt_-_Der_Josefsplatz_in_Wien_-_1831.jpeg) - used as `images/josefsplatz-1831.jpg`.
- [Josefsplatz Wien 2022-08-08 01](https://commons.wikimedia.org/wiki/File:Josefsplatz_Wien_2022-08-08_01.jpg) - used as `images/josefsplatz-2022.jpg`.

### Images

- `images/josefsplatz-1831.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rudolf_von_Alt_-_Der_Josefsplatz_in_Wien_-_1831.jpeg), 1831, Rudolf von Alt, Public domain
- `images/josefsplatz-2022.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Josefsplatz_Wien_2022-08-08_01.jpg), 2022, Leonhard Lenz, CC0

## albertina

### Claims

Checked 10 December 2026.

- **confirmed** The Albertina museum is open daily 10:00-18:00, on Wednesdays and Fridays until 21:00. Source: [Albertina, «Visit»](https://www.albertina.at/en/visit/)
- **unverified** Free access to the bastion terrace in front of the museum without a ticket: the Albertina's visit and services pages do not mention it.

History, checked 10 December 2026:

- **confirmed** The medieval ring wall was financed from the ransom extorted for Richard I the Lionheart; it was begun about 1193/1194 and took until the middle of the 13th century. After 1529 Ferdinand I decided as early as 1530 to make the city a fortress without the suburbs; between 1531 and 1672 the ring wall was replaced by a much wider fortress wall along the same line. Between the city ditch and the suburbs lay the glacis, a meadow with a building ban. Source: [Wien Geschichte Wiki, «Stadtbefestigung»](https://www.geschichtewiki.wien.gv.at/Stadtbefestigung)
- **confirmed** The Augustinian bastion (Augustinerbastei, also the bastion at the Kärntnertor) was begun early in 1548 under the master builder Hermes Schallautzer, outside the medieval wall, and finished in 1552; it was heavily damaged in the 1683 siege, when the city was attacked mainly from the south-west; French troops blew it up in October 1809 and it was restored in 1816/1817; in 1863 it was pulled down with the rest of the fortifications. Only the access ramp and part of the adjoining curtain wall survive, and the Palais Albertina stands on them. Source: [Wien Geschichte Wiki, «Augustinerbastei»](https://www.geschichtewiki.wien.gv.at/Augustinerbastei)
- **confirmed** Duke Albert of Saxe-Teschen married Marie Christine, Maria Theresa's daughter, at Schloss Hof in 1766; he was governor (Statthalter) of Hungary from 1765 to 1780 and moved to Pressburg, then the capital; from 1780 to 1792 he was governor-general of the Austrian Netherlands; he died in Vienna on 10 February 1822. Source: [Wien Geschichte Wiki, «Albert von Sachsen-Teschen»](https://www.geschichtewiki.wien.gv.at/Albert_von_Sachsen-Teschen)
- **confirmed** The collection was founded in 1776 by Duke Albert of Saxe-Teschen and built up until his death in 1822. Source: [Albertina, «History» of the Drawings and Prints collection](https://albertina.at/en/research/drawing-print/history/). The Wien Geschichte Wiki says he began collecting in 1776 in Pressburg, moved with Marie Christine to Vienna in 1794 into the Palais Silva-Tarouca, given to them by Emperor Franz, and that the palace on the Augustinian bastion and the collection are named after him - [Wien Geschichte Wiki, «Albertina»](https://www.geschichtewiki.wien.gv.at/Albertina)
- **disputed** When the collection began: the Albertina and the Wien Geschichte Wiki «Albertina» page give 1776; the Wiki's page on Albert says he had begun buying drawings and prints systematically as early as 1770. Safe text: «основал собрание в 1776 году», as the museum says. Sources: [Albertina, «History»](https://albertina.at/en/research/drawing-print/history/), [Wien Geschichte Wiki, «Albert von Sachsen-Teschen»](https://www.geschichtewiki.wien.gv.at/Albert_von_Sachsen-Teschen)
- **unverified** Bomb damage to the Albertina in 1945: the Wien Geschichte Wiki shows only photo captions of war damage dated 10 September 1944 and 1949. The text does not date the damage.
- **confirmed** Link to Bratislava: after 1760, under Maria Theresa, Bratislava Castle was rebuilt as a Baroque residence for her son-in-law Albert of Saxe-Teschen, royal governor of Hungary (`bratislava-old-town`, stop `castle`, which cites its own sources); the Wien Geschichte Wiki confirms his governorship from 1765 and his move to Pressburg. Source: [Wien Geschichte Wiki, «Albert von Sachsen-Teschen»](https://www.geschichtewiki.wien.gv.at/Albert_von_Sachsen-Teschen)

### Image candidates

- [Wien-1683(1686)-Allen](https://commons.wikimedia.org/wiki/File:Wien-1683(1686)-Allen.jpg) - used as `images/vienna-1683.jpg`.
- [Wien 01 Augustinerbastei a](https://commons.wikimedia.org/wiki/File:Wien_01_Augustinerbastei_a.jpg) - used as `images/augustinerbastei-2013.jpg`.
- [Albertina mit Augustinerbastei und Museum, Augustinerturm](https://commons.wikimedia.org/wiki/File:Albertina_mit_Augustinerbastei_und_Museum,_Augustinerturm.JPG) - not used: CC BY-SA 3.0 AT is not listed in `NOTICE.md`; the CC0 view of the bastion is used.

### Images

- `images/vienna-1683.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien-1683(1686)-Allen.jpg), 1683, Folbert van Alten-Allen, Public domain
- `images/augustinerbastei-2013.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien_01_Augustinerbastei_a.jpg), 2013, Gugerell, CC0

## staatsoper

### Claims

Checked 10 December 2026.

- **confirmed** The Vienna State Opera offers guided tours; the standard tour takes about 40 minutes; tickets are sold online and, for the standard tour, on site from 30 minutes before, subject to availability; tour dates are published around the middle of each month for the next month. Source: [Wiener Staatsoper, «Guided tours»](https://www.wiener-staatsoper.at/en/guided-tours/)

History, checked 10 December 2026:

- **confirmed** On 20 December 1857 Franz Joseph I ordered the fortifications to be pulled down and the glacis to be built on; the demolition was carried out mainly in 1858-1864, the last remains went in 1870-1875 and 1884. Source: [Wien Geschichte Wiki, «Stadtbefestigung»](https://www.geschichtewiki.wien.gv.at/Stadtbefestigung). The Wien Geschichte Wiki «Ringstraße» page adds that the handwritten decree was signed on 20 December 1857, published in the Wiener Zeitung on 25 December, asked for a boulevard 40 fathoms (Klafter) wide around the inner city, and that demolition began on 29 March 1858 - [Wien Geschichte Wiki, «Ringstraße»](https://www.geschichtewiki.wien.gv.at/Ringstra%C3%9Fe)
- **confirmed** The competition for the plan ran for six months, from the end of January to the end of July 1858; the basic plan was first sanctioned on 1 September 1858 and finally approved on 8 October 1859; surveyors staked out the first areas in the spring of 1860. The Ring is a polygon 5,200 m long and 57 m wide around the inner city. Source: [Wien Geschichte Wiki, «Ringstraße»](https://www.geschichtewiki.wien.gv.at/Ringstra%C3%9Fe)
- **confirmed** Financing: by a decision of 14 May 1859 the land was given to a new fund (Stadterweiterungsfonds) under the Ministry of the Interior; the fund sold the land plot by plot to private builders, and the proceeds were to pay for new public buildings. Source: [Wien Geschichte Wiki, «Stadterweiterungsfonds»](https://www.geschichtewiki.wien.gv.at/Stadterweiterungsfonds)
- **confirmed** On 1 May 1865 Emperor Franz Joseph I opened the Ringstraße: the first stretch was handed over to the public. Source: [Wien Geschichte Wiki, «Ringstraße»](https://www.geschichtewiki.wien.gv.at/Ringstra%C3%9Fe)
- **confirmed** The new opera house was the first of the public building projects after the Ringstraße decree; the competition was held in July 1860 and 35 designs were sent in; August Sicard von Sicardsburg and Eduard van der Nüll won; the house was first planned for 1864; on 25 May 1869 it opened with Mozart's «Don Giovanni» in German; it was soon derided as a «sunken box» (versunkene Kiste); Franz Joseph personally changed some details of the decoration. Source: [Wiener Staatsoper, «History»](https://wiener-staatsoper.at/en/history)
- **corrected** «The Opera was the first building on the Ring»: the Staatsoper says only that it was the first of the public building projects. The text says «первая из больших общественных построек Ринга». Source: [Wiener Staatsoper, «History»](https://wiener-staatsoper.at/en/history)
- **confirmed** Van der Nüll, who was seriously ill and suffered from depression, hanged himself on 3 April 1868; Sicardsburg died of a heart attack about ten weeks later; neither saw the opening. The Viennese called the building «versunkene Kiste» and «Königgrätz der Architektur», and the emperor too criticised the new court opera. Source: [Wien Geschichte Wiki, «Eduard van der Nüll»](https://www.geschichtewiki.wien.gv.at/Eduard_van_der_N%C3%BCll); the Staatsoper also says van der Nüll took his life before the building was finished and Sicardsburg died shortly afterwards - [Wiener Staatsoper, «History»](https://wiener-staatsoper.at/en/history)
- **legend** That Franz Joseph, after the architects' deaths, only ever said «Es war sehr schön, es hat mich sehr gefreut» at openings, and that his criticism drove van der Nüll to suicide: the Wien Geschichte Wiki introduces the phrase with «Man sagt, dass» and does not make the criticism the cause of the death; it names his illness and depression. No primary source was found. The text tells it as a legend and names the illness. Source: [Wien Geschichte Wiki, «Eduard van der Nüll»](https://www.geschichtewiki.wien.gv.at/Eduard_van_der_N%C3%BCll)
- **confirmed** On 12 March 1945 bombs destroyed the opera house on the Ring: the stage, the workshops and the auditorium were destroyed and the building burned for about a day; the last performance before was Flotow's «Martha» on 5 January 1945, not Wagner's «Götterdämmerung» as legend often has it. Source: [Wiener Staatsoper, «Destroyed and rebuilt. 80 years after the bombs»](https://www.wiener-staatsoper.at/en/magazin/detail/destroyed-and-rebuilt-80-years-after-the-bombs). The main façade, the grand staircase and the Schwind foyer were spared - [Wiener Staatsoper, «History»](https://wiener-staatsoper.at/en/history)
- **confirmed** The house reopened on 5 November 1955 under Karl Böhm with Beethoven's «Fidelio». Source: [Wiener Staatsoper, «History»](https://wiener-staatsoper.at/en/history)
- No sourced link to Budapest or Bratislava for this stop.

### Image candidates

- [Kärntnertor und Stadtgraben](https://commons.wikimedia.org/wiki/File:K%C3%A4rntnertor_und_Stadtgraben.jpg) - used as `images/kaerntnertor-pre1863.jpg`.
- [The Opera House, Vienna, Austro-Hungary-LCCN2002708423](https://commons.wikimedia.org/wiki/File:The_Opera_House,_Vienna,_Austro-Hungary-LCCN2002708423.tif) - used as `images/staatsoper-1890s.jpg`.
- [Opernring, Vienna, Austro-Hungary-LCCN2002708403](https://commons.wikimedia.org/wiki/File:Opernring,_Vienna,_Austro-Hungary-LCCN2002708403.jpg) - not used: it shows the Ring avenue, not the Opera; the photochrom of the Opera pairs with the gate.

### Images

- `images/kaerntnertor-pre1863.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:K%C3%A4rntnertor_und_Stadtgraben.jpg), before 1863, Public domain
- `images/staatsoper-1890s.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Opera_House,_Vienna,_Austro-Hungary-LCCN2002708423.tif), 1890-1900, Photoglob Co., Public domain

## maria-theresien-platz

### Claims

Checked 10 December 2026.

- **confirmed** The Maria-Theresien-Denkmal stands in the middle of the Maria-Theresien-Platz (OSM way 93891798), between the Kunsthistorisches Museum (relation 20165, Burgring 5) and the Naturhistorisches Museum (relation 11187, Burgring 7). Source: [OpenStreetMap, way 93891798](https://www.openstreetmap.org/way/93891798)

History, checked 10 December 2026:

- **confirmed** The Maria Theresa monument is by the sculptor Caspar von Zumbusch, who worked on it for 13 years, with architecture by Carl von Hasenauer: model 1874, completed 1887, unveiled on 13 May 1888, the empress's birthday; it is 19.4 m high. Maria Theresa sits enthroned at the top; four allegorical figures (strength, wisdom, justice, mildness) stand on the cornice; four of her generals ride below (Laudon, Daun, Khevenhüller, Traun); her advisers Kaunitz, Haugwitz, Liechtenstein and van Swieten stand in front of the central block. Source: [Wien Geschichte Wiki, «Maria-Theresien-Denkmal»](https://www.geschichtewiki.wien.gv.at/Maria-Theresien-Denkmal)
- **corrected** «Ministers on horseback»: the riders are generals; the statesmen stand. Source: [Wien Geschichte Wiki, «Maria-Theresien-Denkmal»](https://www.geschichtewiki.wien.gv.at/Maria-Theresien-Denkmal)
- **confirmed** The Kaiserforum: Franz Joseph I commissioned Gottfried Semper to plan the whole residence area, which he worked out with Hasenauer in 1869-1871; the central dome of the museums with its four smaller domes goes back to Hasenauer; building began with the two court museums and the Maria-Theresien-Platz, whose shells were finished in 1871-1881, followed by the Neue Burg in 1881-1907; the link across the Ring was to be two triumphal arches; the rest was never built. Source: [Wien Geschichte Wiki, «Kaiserforum»](https://www.geschichtewiki.wien.gv.at/Kaiserforum)
- **confirmed** The Naturhistorisches Museum was founded on 30 April 1876 and opened on 10 August 1889. Source: [Wien Geschichte Wiki, «Naturhistorisches Museum»](https://www.geschichtewiki.wien.gv.at/Naturhistorisches_Museum)
- **confirmed** The Kunsthistorisches Museum opened in Franz Joseph's presence on 17 October 1891, and to the public on 22 October 1891. Source: [Wien Geschichte Wiki, «Kunsthistorisches Museum»](https://www.geschichtewiki.wien.gv.at/Kunsthistorisches_Museum)
- **confirmed** Link to Bratislava: Maria Theresa, the only reigning queen crowned in Pressburg, was crowned in St Martin's Cathedral on 25 June 1741 (`bratislava-old-town`, stop `cathedral`). Source: [TASR, «História od korunovácie Karola III.»](https://www.teraz.sk/magazin/historia-od-korunovacie-karola-iii-z/635072-clanok.html)

### Image candidates

- [Maria Theresa Monument, Vienna, Austro-Hungary-LCCN2002708414](https://commons.wikimedia.org/wiki/File:Maria_Theresa_Monument,_Vienna,_Austro-Hungary-LCCN2002708414.tif) - used as `images/maria-theresa-monument-1890s.jpg`.

### Images

- `images/maria-theresa-monument-1890s.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Maria_Theresa_Monument,_Vienna,_Austro-Hungary-LCCN2002708414.tif), 1890-1900, Photoglob Co., Public domain

## heldenplatz

### Claims

Checked 10 December 2026.

- **confirmed** The Heldenplatz is dominated by the equestrian statues of Prince Eugene and Archduke Charles; Viennese come to picnic on its lawns in good weather, so it is an open public square. Source: [Wien Tourismus, «Hofburg am Heldenplatz»](https://www.wien.info/de/kunst-kultur/imperiales/hofburg-348014)

History, checked 10 December 2026:

- **confirmed** The square exists because the French occupation troops, leaving Vienna in 1809, blew up parts of the fortifications in front of the Hofburg, the Burgbastei among them. Source: [Wien Geschichte Wiki, «Heldenplatz»](https://www.geschichtewiki.wien.gv.at/Heldenplatz)
- **confirmed** The outer Burgtor was begun in 1821 by Luigi Cagnola (cornerstone on 22 September 1821, with Emperor Franz I present) and finished in 1824 by Pietro Nobile; it commemorates the victory at the Battle of Leipzig (1813) and was opened on 18 October 1824, the anniversary of the battle; in 1933/1934 Rudolf Wondracek rebuilt it as a memorial to the fallen of the First World War (Heldendenkmal). Source: [Wien Geschichte Wiki, «Äußeres Burgtor»](https://www.geschichtewiki.wien.gv.at/%C3%84u%C3%9Feres_Burgtor)
- **confirmed** The Archduke Charles monument was made in 1853-1859 and unveiled on 22 May 1860, a year late because of the defeat at Solferino; the Prince Eugene monument followed in 1853-1865 and was unveiled on 18 October 1865. Source: [Wien Geschichte Wiki, «Heldenplatz»](https://www.geschichtewiki.wien.gv.at/Heldenplatz)
- **confirmed** The Prince Eugene monument was commissioned from Anton Dominik Fernkorn on 19 October 1860; because of Fernkorn's illness it was largely finished by Franz Pönninger; it was made as the pendant of the monument to Archduke Charles, the victor of Aspern in 1809. Source: [Wien Geschichte Wiki, «Prinz-Eugen-Denkmal»](https://www.geschichtewiki.wien.gv.at/Prinz-Eugen-Denkmal)
- **confirmed** Prince Eugene of Savoy was born in Paris on 18 October 1663 and died in Vienna on 21 April 1736; he went to Austria in 1683 and fought in the siege of Vienna; in 1686 he took part in the recapture of Buda; he won at Zenta in 1697 and at Peterwardein in 1716 and took Belgrade in 1717; Hildebrandt built for him the Belvedere and the town palace in the Himmelpfortgasse. Source: [Wien Geschichte Wiki, «Eugen von Savoyen»](https://www.geschichtewiki.wien.gv.at/Eugen_von_Savoyen)
- **confirmed** The Neue Burg: planned from 1879 and begun in 1881; after Semper died in Rome in May 1879, Hasenauer led the work alone, then Emil von Förster (1896-1899) and Friedrich Ohmann (1899-1907); it was not finished by the end of the monarchy and was part of the only partly built Kaiserforum. The Austrian National Library moved into large parts of it in 1966, and the Haus der Geschichte Österreich opened there on 10 November 2018. Source: [Wien Geschichte Wiki, «Neue Burg»](https://www.geschichtewiki.wien.gv.at/Neue_Burg)
- **confirmed** On 15 March 1938 Adolf Hitler gave his «Anschluss» speech from the terrace of the central projection of the Neue Burg, at a mass rally on the Heldenplatz; he announced «den Eintritt meiner Heimat in das Deutsche Reich». Sources: [Wien Geschichte Wiki, «Neue Burg»](https://www.geschichtewiki.wien.gv.at/Neue_Burg), [Wien Geschichte Wiki, «Heldenplatz»](https://www.geschichtewiki.wien.gv.at/Heldenplatz). The text tells it in a neutral tone, without quoting the speech.
- **confirmed** Link to Budapest: the equestrian statue of Prince Eugene in front of the Royal Palace in Buda (`castle-hill`, stop `eugene-of-savoy`) was made by József Róna for the town of Zenta, which could not pay for it; Franz Joseph bought it and it was put up in 1900. Source: [MaNDA, «Equestrian statues in Budapest»](https://en.mandadb.hu/cikk/1215371/Equestrian_statues_in_Budapest)

### Image candidates

- [Vienna. Statue of Archduke Charles LCCN91784367](https://commons.wikimedia.org/wiki/File:Vienna._Statue_of_Archduke_Charles_LCCN91784367.tif) - used as `images/archduke-charles-1860.jpg`.

### Images

- `images/archduke-charles-1860.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vienna._Statue_of_Archduke_Charles_LCCN91784367.tif), 1860, Public domain

## parliament

### Claims

Checked 10 December 2026.

- **confirmed** The Parliament building is open to visitors Monday 8:00-13:00, Tuesday, Wednesday and Friday 8:00-18:00, Thursday 8:00-21:00, Saturday 9:00-17:00 (last entry 16:00), longer on session days; closed on Sundays and public holidays; last entry 30 minutes before closing. Visitors need a valid photo ID, pass a person and baggage check, and the ID is scanned temporarily. Without a tour visitors see the Demokratikum, the exhibitions and the historic library rooms. Guided tours are free. Source: [Parlament Österreich, «Zutritt und Öffnungszeiten»](https://www.parlament.gv.at/services/zutritt)

History, checked 10 December 2026:

- **confirmed** Theophil Hansen received the commission after a competition the ministry announced on 12 October 1864; he built the building in 1874-1883 in Hellenistic forms, the foundations begun on 2 September 1874; until 1918 it was the Reichsrat building and served both the House of Deputies (Abgeordnetenhaus) and the House of Lords (Herrenhaus). Source: [Wien Geschichte Wiki, «Parlament»](https://www.geschichtewiki.wien.gv.at/Parlament)
- **confirmed** Austria-Hungary after 1867: the empire had two halves, politically and economically largely independent, each with its own parliament, government, laws and courts; the Reichsrat in Vienna became the parliament of «the kingdoms and lands represented in the Reichsrat» (the Austrian half), and the old Hungarian Diet became the parliament of the Hungarian half (Országgyűlés); foreign policy, the military and their finance were common affairs, and laws on them were made by Delegations of 60 members each from the Reichsrat and the Hungarian parliament, mostly in writing; the December Constitution of 1867 was a set of basic laws passed together with the Delegations law. Source: [Parlament Österreich, «Abschied vom gesamtstaatlichen Kaiserreich»](https://www.parlament.gv.at/verstehen/historisches/1848-1918/abschied-kaiserreich/index.html)
- **confirmed** Link to Budapest: while the Reichsrat met in Vienna, the Hungarian Chamber of Deputies sat in Pest in a building finished for it in 1865, today the Italian Cultural Institute, until 1902 (`palace-quarter`, stop `brody-sandor-utca`, which tells the building and the 1902 move to the Parliament on the Danube). Source: [Istituto Italiano di Cultura Budapest, «La sede»](https://iicbudapest.esteri.it/en/chi-siamo/la-sede/)
- **confirmed** The Pallas-Athene-Brunnen in front of the ramp was designed about 1870 by Hansen and built in 1898-1902; the 5 m statue of Pallas Athena is by Carl Kundmann; two seated figures by Josef Tautenhayn senior stand for the legislative and the executive power; the river figures are the Danube and the Inn (Hugo Haerdtl) in front and the Elbe and the Vltava (Kundmann) behind. Source: [Wien Geschichte Wiki, «Pallas-Athene-Brunnen»](https://www.geschichtewiki.wien.gv.at/Pallas-Athene-Brunnen)
- **confirmed** On 12 November 1918 the deputies agreed on the republican form of state, and the Reichsrat held its last session the same day. Source: [Parlament Österreich, «Erster Weltkrieg und Ende der Monarchie»](https://www.parlament.gv.at/verstehen/historisches/1848-1918/erster-weltkrieg-ende-monarchie). The Wien Geschichte Wiki adds that the Provisional National Assembly for German-Austria then met in the building in plenary session for the first time - [Wien Geschichte Wiki, «Parlament»](https://www.geschichtewiki.wien.gv.at/Parlament)
- **confirmed** On 12 November 1918 the Republic of German-Austria was proclaimed from the ramp in front of the Parliament (Franz Dinghofer, with Karl Seitz); a crowd gathered around the building; members of the Red Guard tore the white stripe out of a red-white-red flag and tried to hoist a red one; shots were fired at the building from the street, and a police account counts some thirty injured. Source: [habsburger.net, World War I, «12 November 1918»](https://ww1.habsburger.net/en/node/5607)
- **confirmed** The bomb damage of 1945 was repaired by 1956, with a new design by Max Fellerer and Eugen Wörle. Source: [Wien Geschichte Wiki, «Parlament»](https://www.geschichtewiki.wien.gv.at/Parlament)
- **confirmed** The renovation: Parliament moved to temporary quarters in the Hofburg and elsewhere from 2017; the whole building was renovated from the cellar to the roof in 2018-2022; it reopened in January 2023; the new parts include a glass roof over the National Council chamber and the Demokratikum visitor area. Source: [Parlament Österreich, «Die nachhaltige Sanierung des Parlaments»](https://www.parlament.gv.at/erleben/parlamentsgebaeude/sanierung). The text tells it without years (Testing Strategy).

### Image candidates

- [Parliament, Vienna, Austro-Hungary-LCCN2002708394](https://commons.wikimedia.org/wiki/File:Parliament,_Vienna,_Austro-Hungary-LCCN2002708394.tif) - used as `images/parliament-1890s.jpg`.
- [Wien Parlament Dr. Karl Renner-Ring-0835](https://commons.wikimedia.org/wiki/File:Wien_Parlament_Dr._Karl_Renner-Ring-0835.jpg) - used as `images/parliament-2024.jpg`.
- [Wien Parlament-01](https://commons.wikimedia.org/wiki/File:Wien_Parlament-01.jpg) - not used: taken in 2017, during the renovation, with the ramp fenced off; the 2024 view from the same side is used.

### Images

- `images/parliament-1890s.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Parliament,_Vienna,_Austro-Hungary-LCCN2002708394.tif), 1890-1900, Photoglob Co., Public domain
- `images/parliament-2024.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien_Parlament_Dr._Karl_Renner-Ring-0835.jpg), 2024, Isiwal, CC BY-SA 4.0

## rathaus-burgtheater

### Claims

Checked 10 December 2026.

- **confirmed** The City Hall offers free guided tours on foot, with online registration required; they start at the Stadtinformation, Friedrich-Schmidt-Platz 1. Source: [Stadt Wien, «Führungen zu Fuß»](https://www.wien.gv.at/verwaltung/rathaus/fuehrung/fuss/)
- **confirmed** The Stadtinformation in the Rathaus is open Monday to Friday 7:30-17:00. Source: [Stadt Wien, «Rathaus»](https://www.wien.gv.at/verwaltung/rathaus/)
- **unverified** Public access to the Arkadenhof without a tour: the city's Rathaus pages do not mention it. The stop is seen from the Rathausplatz.

History, checked 10 December 2026:

- **confirmed** The Rathaus was built in 1872-1883 in historicist forms to the plans and under the direction of Friedrich Schmidt; the first sod was turned on 23 May 1872 and the building was completed on 12 September 1883; it stands in the middle of the Josefstädter Glacis, then still a military drill and parade ground; the Rathausmann crowns the main tower; of its seven courtyards the central Arkadenhof is the most important, with concerts there since 12 July 1952. Source: [Wien Geschichte Wiki, «Rathaus»](https://www.geschichtewiki.wien.gv.at/Rathaus)
- **confirmed** The old Burgtheater on the Michaelerplatz opened on 14 May 1748; in 1776 Joseph II made it a «Teutsches Nationaltheater» by decree; the last performance in the old house was on 12 October 1888, and the company moved to the new building on the Ring, which opened on 14 October 1888; it was reopened after the war on 14 October 1955. Source: [Wien Geschichte Wiki, «Burgtheater»](https://www.geschichtewiki.wien.gv.at/Burgtheater)
- **confirmed** The Burgtheater on the Ring was built between 1874 and 1888 to plans by Gottfried Semper and Karl von Hasenauer. Source: [Wien Tourismus, «Burgtheater»](https://www.wien.info/en/burgtheater-131850). habsburger.net names Semper for the ground plan and Hasenauer for the façade, says work began in 1874, that the new theatre opened with «Wallensteins Lager» on 14 October 1888, and that poor acoustics meant the auditorium had to be remodelled in 1897 - [habsburger.net, «Buried alive? The new Burgtheater on Vienna's Ringstrasse»](https://habsburger.net/en/chapter/buried-alive-new-burgtheater-viennas-ringstrasse)
- **unverified** The Burgtheater's war damage in 1945 (fire, bomb): the Wien Geschichte Wiki «Burgtheater» page has a section on the end of the war to the reopening but describes no damage. The text says only that it reopened in 1955.
- **confirmed** Café Landtmann: Franz Landtmann opened a coffee house on 1 October 1873 in a house built in 1872 by Carl Schumann (Oppolzergasse 6); Wilhelm Kerrl took it over in 1881; Karl Goldmark met Gustav Mahler there; passing guests included Gary Cooper, Marlene Dietrich, Thomas Mann and J. B. Priestley. Source: [Wien Geschichte Wiki, «Café Landtmann»](https://www.geschichtewiki.wien.gv.at/Caf%C3%A9_Landtmann)
- **unverified** Sigmund Freud as a regular at Café Landtmann: the Wien Geschichte Wiki does not name him. The text does not say it.
- No sourced link to Budapest or Bratislava for this stop.

### Image candidates

- [Wien. Rathhaus -i.e. Rathaus--LCCN2002708399](https://commons.wikimedia.org/wiki/File:Wien._Rathhaus_-i.e._Rathaus--LCCN2002708399.jpg) - used as `images/rathaus-1890s.jpg`.
- [Wien. Burgtheater-LCCN2002708395](https://commons.wikimedia.org/wiki/File:Wien._Burgtheater-LCCN2002708395.jpg) - used as `images/burgtheater-1890s.jpg`.

### Images

- `images/rathaus-1890s.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien._Rathhaus_-i.e._Rathaus--LCCN2002708399.jpg), 1890-1900, Photoglob Co., Public domain
- `images/burgtheater-1890s.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien._Burgtheater-LCCN2002708395.jpg), 1890-1900, Photoglob Co., Public domain

## practical

### Claims

Checked 10 December 2026.

- **confirmed** Start: Stephansplatz station, U1 and U3. End: Rathaus station on the U2, behind the Rathaus (OSM node 4104690590 at 48.2102, 16.3554). The U5 is to take over the U2 section between Karlsplatz and Rathaus, with its first stage to Frankhplatz planned for 2030. Source: [Wien Tourismus, «Subway»](https://www.wien.info/en/travel-info/transport/subway-362202)
- **unverified** Current service on the U2 at Rathaus during the U2/U5 works: the Wiener Linien page returned a bot check and was not read. The text names the station and the trams on the Ring and says to check the current service.
- **confirmed** Public toilets: the City of Vienna runs over 160, most of them free, all shown in the free ivie app; more are in Wiener Linien and ÖBB stations; on the route the Art Nouveau toilet is at Graben 22. Source: [Wien Tourismus, «Public restrooms in Vienna»](https://www.wien.info/en/travel-info/tourist-info/public-restrooms-in-vienna-1067220)
- **unverified** The staffed toilet in Stephansplatz station: ORF reported its reopening in 2019; its current status and fee were not checked.
