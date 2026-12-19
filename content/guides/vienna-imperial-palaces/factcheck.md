# Fact-check

Editorial note: this guide has no manuscript. The route and the practical facts were checked against official pages on 10 December 2026. The history of every stop and the context block were checked on the same date; every claim of the text comes from this file with a status. The text tells `legend` claims only in a `legend` aside, one aside per legend claim, and `disputed` claims only in their safe form. Word meanings in the text (Schönbrunn «beautiful spring», Hochstrahlbrunnen «high-jet fountain», Gloriette as a word related to «glory») are translations of the names, not claims.

Each section below covers one heading of `index.md`, keyed by its heading id, in text order: the stops, then `practical`.
Claims list the checked statements with a status: `confirmed`, `corrected`, `legend`, `disputed` or `unverified`.
Every linked source was opened on the check date given with it. Wikipedia was used only to find sources and is never cited.

The guide is evergreen: it names no date of a trip. Practical facts that change (hours, closures, fares, transport) carry their check date here and in the `practical` section of the text.

Route:

Schönbrunn first: the palace front, the Great Parterre and the Neptune Fountain at the foot of the Gloriette hill, then out of the park by the Engelstor to Otto Wagner's Hofpavillon. One U4 ride from Hietzing to Karlsplatz. Then a walk east by the Karlskirche and the Schwarzenbergplatz to the Lower Belvedere and uphill through the Belvedere garden to the Upper Belvedere. Every stop is seen from the outside, so the route works when museums and churches are closed. Paid interiors (Schönbrunn state rooms, the Privy Garden, the Maze, the Gloriette terrace, the Hofpavillon, the Karlskirche, the Belvedere museums) are optional and are not in the visit times.

Changes from the plan's stop order, and why:

- None. The order was fixed by the user and fits the geography: the palace (Ehrenhof, 48.1857) lies north of the Great Parterre (48.1830) and the Neptune Fountain (48.1818) on one axis; the Engelstor (OSM node 293169382, 48.1872, 16.3050), opened on 25 August 2026 by the Kennedybrücke, is the park gate nearest to Hietzing station and the Hofpavillon (48.1875, 16.3060); the older Hietzinger Tor (node 1871751969, 48.1861, 16.3024) lies about 200 m further west. The walk from the Neptune Fountain back north-west to the gate (about 0.8 km in a straight line) is the one turn back of the route; it is needed because the U4 leaves from Hietzing, not from the south side of the park.
- After the ride the points run east and then south, with no backtracking: Karlsplatz (16.3713), Schwarzenbergplatz (16.3761), Lower Belvedere (16.3801, 48.1962), the Great Cascade (48.1934), Upper Belvedere (48.1922). The Belvedere garden rises from the Lower to the Upper Belvedere, so the walk goes uphill, as planned.
- The Gloriette is not a stop. It is an optional detour from the Neptune Fountain; its meters, climb and minutes are measured under `neptune-fountain`.
- `karlsplatz` is placed at the Moore pond in front of the Karlskirche, so the church and the two Wagner pavilions (about 150 m north) are told from one point.
- `schwarzenbergplatz` is placed at the Hochstrahlbrunnen; the Soviet memorial stands behind it to the south and the Schwarzenberg monument about 300 m north at the Ring end of the square, in view along it.
- `lower-belvedere` is placed on the garden side of the Lower Belvedere, `upper-belvedere` on the garden terrace in front of the Upper Belvedere, where the view over the city opens.

Visit times (`visit`, minutes): `schoenbrunn-palace`, `karlsplatz` and `upper-belvedere` 20 (the palace front and the Ehrenhof; the church and both pavilions; the facade, the view and the State Treaty story), `schoenbrunn-gardens`, `neptune-fountain` and `lower-belvedere` 15, `hofpavillon-hietzing`, `schwarzenbergplatz` and `belvedere-gardens` 10. Sum: 135 minutes, before walks and the ride. These are editorial estimates, not measured. The total computed from `map.json` is under Segments below.

No stop has a `price`: every stop is seen from the outside, and the paid interiors are not in the route total. The only `price` is the U4 single fare on the `hofpavillon-hietzing` leg.

Stop coordinates come from OpenStreetMap objects found with Nominatim and the Overpass API on 10 December 2026, rounded to 4 decimals:

- `schoenbrunn-palace` - way 364565565 (Ehrenhof, the main courtyard); the palace is way 8756754 (Schloss Schönbrunn) at 48.1850, 16.3123 - 48.1857, 16.3127
- `schoenbrunn-gardens` - relation 5183571 (Schlosspark Schönbrunn); the Great Parterre has no OSM object of its own, so the stop is a point on the garden axis between the palace and the Neptune Fountain, on the pedestrian way 8079285 - 48.1830, 16.3112
- `neptune-fountain` - way 1053208551 (Neptunbrunnen) at 48.1815, 16.3104; the stop is a point in front of the fountain on the parterre side; the Gloriette is way 22893165 at 48.1783, 16.3087 - 48.1818, 16.3106
- `hofpavillon-hietzing` - way 162819245 (Otto Wagner Hofpavillon Hietzing, Schönbrunner Schloßstraße); Hietzing U4 station is node 3993274358 at 48.1876, 16.3046 - 48.1875, 16.3060
- `karlsplatz` - way 8097149 (Karlskirche, Karlsplatz 10) at 48.1983, 16.3719; the stop is on the north side of the pond in front of it (Mooreteich, way 34102897, 48.1989, 16.3714); the Otto-Wagner-Pavillon is way 50557072 at 48.2003, 16.3703 - 48.1991, 16.3713
- `schwarzenbergplatz` - way 12990452 (Hochstrahlbrunnen); the Heldendenkmal der Roten Armee is way 187078721 at 48.1980, 16.3763 and the Schwarzenberg monument node 441390280 (Karl zu Schwarzenberg) at 48.2009, 16.3747 - 48.1984, 16.3761
- `lower-belvedere` - way 31313338 (Unteres Belvedere) at 48.1967, 16.3799; the stop is on its garden side; the Orangerie is way 31313348 at 48.1971, 16.3784 - 48.1962, 16.3801
- `belvedere-gardens` - relation 7000697 (Belvederegarten); the stop is at the basin of the Great Cascade, way 98116794 - 48.1934, 16.3805
- `upper-belvedere` - way 5887599 (Oberes Belvedere, Prinz-Eugen-Straße 27) at 48.1915, 16.3809; the stop is on the garden terrace north of it - 48.1922, 16.3808

Segments between stops (front matter `next`), checked on 10 December 2026:

- Every leg is a walk except `hofpavillon-hietzing` -> `karlsplatz`, a U4 ride of 12 minutes. Walk meters and paths come from `map.json` (`task map` run on a temp copy of this bundle, FOSSGIS foot router on OSM data, 10 December 2026); walk minutes add the climb per Naismith's rule (`ceil(m/75 + up/10)`), with `up` from the Open-Meteo elevation data unless overridden. No stop has a walk minutes override.
- Walk legs in `map.json`: `schoenbrunn-palace` -> `schoenbrunn-gardens` 551 m, `schoenbrunn-gardens` -> `neptune-fountain` 141 m, `neptune-fountain` -> `hofpavillon-hietzing` 1193 m, `karlsplatz` -> `schwarzenbergplatz` 400 m, `schwarzenbergplatz` -> `lower-belvedere` 542 m, `lower-belvedere` -> `belvedere-gardens` 453 m, `belvedere-gardens` -> `upper-belvedere` 133 m. Total 3413 m.
- The paths follow real garden paths and gates. `schoenbrunn-palace` -> `schoenbrunn-gardens` is 551 m for about 310 m in a straight line: OSM maps no passage through the central wing of the palace, so the path leaves the Ehrenhof through the passage in the west wing (way 337677853, `tunnel=building_passage`) and reaches the Great Parterre along the west side of the palace. `neptune-fountain` -> `hofpavillon-hietzing` runs north along the parterre and north-west on the park alleys, leaves the park by the Engelstor (node 293169382, open with the park hours) and crosses the Schönbrunner Schloßstraße at the Kennedybrücke, about 130 m west of the Hofpavillon, because the pavilion stands on the north side of the street. `schwarzenbergplatz` -> `lower-belvedere` follows the Rennweg and enters the Belvedere garden by the gate east of the Lower Belvedere (node 4395840558). `lower-belvedere` -> `belvedere-gardens` is 453 m for about 310 m in a straight line: the path goes up the alley along the east side of the lower parterre and turns west to the Great Cascade, the shortest way on the garden paths mapped in OSM. `belvedere-gardens` -> `upper-belvedere` climbs the ramp beside the cascade to the terrace.
- Climb overrides: `map.json` shows 0 m of climb on every leg, as the 90 m surface model flattens the Belvedere slope. The 1 m terrain model of Austria (laser scan, geoland.at, read through the VoIBOS height service every 25 m along the router path on 10 December 2026) gives 173 m on the garden side of the Lower Belvedere, 184 m at the Great Cascade and 189 m on the terrace of the Upper Belvedere - [VoIBOS height service, geoland.at terrain model](https://voibos.rechenraum.com/voibos/voibos?name=hoehenservice&Koordinate=16.3801,48.1962&CRS=4326). The City of Vienna benchmarks confirm the ends: 173.734 m at Rennweg 25 by the lower entrance and 188.825 m at Prinz-Eugen-Straße 50, level with the terrace - [Stadt Wien, Höhenfestpunkte (Open Government Data)](https://data.wien.gv.at/daten/geo?service=WFS&request=GetFeature&version=1.1.0&typeName=ogdwien:HOEHENFESTPKTADRIAOGD&srsName=EPSG:4326&outputFormat=json&bbox=48.1910,16.3780,48.1975,16.3830,urn:ogc:def:crs:EPSG::4326). `lower-belvedere` -> `belvedere-gardens` gets `next.up: 11` (11.1 m summed in the terrain model) and `belvedere-gardens` -> `upper-belvedere` gets `next.up: 6` (5.6 m). The `belvedere-gardens` point at the Great Cascade lies two thirds up the slope, so the leg that holds the Belvedere climb of 10 m or more is the one before it, `lower-belvedere` -> `belvedere-gardens`, not the last leg. Every other leg has 0 m of climb and descent in `map.json`.
- Distance: 3.4 km, inside the planned 3-4 km.
- Total time: 135 min of visits, 12 min of the U4 ride and 51 min of walking is 198 min. Rounded to 15 min it is 195 min, shown as about 3 hours 15 minutes; it fits the planned 3-3.5 hours, so the visit times stay as they are.
- Map: the map box spans Schönbrunn to the Belvedere, about 7.2 x 2.6 km with its margin. `fetch-map.mjs` leaves the foot-only ways (footway, path, steps) out of the street layer of a map box over 5 km wide or tall, so this map draws streets and roads only, and the garden alleys are not drawn. With them the layers were 282 KB, over the 150 KB budget (the footways alone 148 KB); without them 106 KB. The walk paths themselves are drawn in full.

### Context

The Habsburg and Austrian story told in the introduction and the timeline. These claims belong to no stop heading, so they sit here. Checked 10 December 2026.

- **confirmed** In 1713 Emperor Charles VI issued the Pragmatic Sanction: all Habsburg lands were indivisible and his daughters came before those of his father and brother in the succession. After his death in 1740 Maria Theresa succeeded, several rulers rejected her claim, and the War of the Austrian Succession followed; the Sanction was generally recognised at the Peace of Aix-la-Chapelle in 1748. Source: [habsburger.net, «The Pragmatic Sanction, 1713»](https://www.habsburger.net/en/events/pragmatic-sanction-1713)
- **confirmed** Maria Theresa was the elder daughter of Charles VI and was not brought up to rule; in 1736 she married Franz Stephan of Lorraine; the Sanction was issued before she was born, so it was not a law made for her; she took over the government on her father's sudden death in 1740. Source: [habsburger.net, «Maria Theresa - the heiress»](https://www.habsburger.net/en/chapter/maria-theresa-heiress)
- **confirmed** The 1867 Compromise created the Austro-Hungarian Dual Monarchy; Franz Joseph was King of Hungary and Emperor of Austria in personal union, and the two halves were formally independent states of equal status; Elisabeth had strongly favoured the Compromise. Source: [habsburger.net, «The Austro-Hungarian Dual Monarchy: the coronation of the Hungarian royal couple»](https://www.habsburger.net/en/chapter/austro-hungarian-dual-monarchy-coronation-hungarian-royal-couple)
- **confirmed** On 28 June 1914 Franz Ferdinand, heir to the throne since the death of his father Karl Ludwig in 1896, and his wife Sophie were shot in Sarajevo by Gavrilo Princip; Serbia's government was not proved to be party to the plot; the ultimatum to Serbia and the alliances led to the First World War. Source: [habsburger.net, «The fatal assassination in Sarajevo»](https://www.habsburger.net/en/chapter/fatal-assassination-sarajevo)
- **confirmed** Franz Joseph died in 1916 after a reign of sixty-eight years; on 21 October 1918 the 208 remaining deputies of the German electoral districts of the Reichsrat met as the Provisional National Assembly for German-Austria; on 30 October they adopted a provisional constitution and elected the State Council, and the Republic of German-Austria was founded, while the imperial government still existed. Source: [Parlament Österreich, «Geburt der Republik»](https://www.parlament.gv.at/verstehen/historisches/1918-1945/geburt-der-republik/index.html)
- **confirmed** On 12 November 1918 the Provisional National Assembly passed the law on the form of the state: Article 1 «Deutschösterreich ist eine demokratische Republik», Article 2 «Deutschösterreich ist ein Bestandteil der Deutschen Republik». The victorious powers forbade the union with Germany and bound Austria to independence in the peace treaty of Saint-Germain in September 1919; a few weeks later Parliament repealed Article 2 and changed the state's name to «Republik Österreich» (StGBl. 484/1919), while the deputies protested against the ban on «deutsch» and on the union. Source: [Parlament Österreich, «Geburt der Republik»](https://www.parlament.gv.at/verstehen/historisches/1918-1945/geburt-der-republik/index.html)
- **confirmed** On 11 March 1938 Chancellor Schuschnigg resigned under Hitler's pressure and a day later the Wehrmacht crossed the border; in the 1943 Moscow Declaration the United Kingdom, the USA and the Soviet Union declared the occupation of Austria null and void; a provisional Austrian government declared independence on 27 April 1945. Source: [Bundeszentrale für politische Bildung, «Vor 65 Jahren: Österreich unterzeichnet Staatsvertrag»](https://www.bpb.de/kurz-knapp/hintergrund-aktuell/309806/vor-65-jahren-oesterreich-unterzeichnet-staatsvertrag/)
- **confirmed** The road to the State Treaty: on 30 October 1946 the Nationalrat, in its only secret session, passed the first resolution for a free Austria; talks stalled for years in the Cold War; in the Moscow Memorandum of 15 April 1955 the Soviet Union agreed to sign if Austria declared permanent neutrality on the Swiss model; the treaty was signed on 15 May 1955, approved by the Nationalrat on 7 June and came into force on 27 July 1955; the occupation troops had to leave within 90 days, by 25 October, and on 26 October 1955 the Nationalrat passed the constitutional law on neutrality. Source: [Parlament Österreich, «Der Staatsvertrag und sein langer Weg durchs Parlament», 15 May 2025](https://www.parlament.gv.at/aktuelles/news/Der-Staatsvertrag-und-sein-langer-Weg-durchs-Parlament/)
- **confirmed** Neutrality is politically, not legally, tied to the treaty: it was the condition of the Moscow Memorandum, not part of the treaty text; just before the signing Figl had the clause on Austria's share of responsibility for the war struck from the preamble; 26 October is the national holiday since 1965. Source: [Bundeszentrale für politische Bildung, «Vor 65 Jahren: Österreich unterzeichnet Staatsvertrag»](https://www.bpb.de/kurz-knapp/hintergrund-aktuell/309806/vor-65-jahren-oesterreich-unterzeichnet-staatsvertrag/)

The timeline in `upper-belvedere` (1569 to 1955) is written from these claims and the stop claims below; it names years only where a claim gives them. The Wien Geschichte Wiki (wien.gv.at) answered this task's requests with HTTP 403 after the first pages, so the history here rests on habsburger.net, the Schönbrunn, Belvedere and Karlskirche pages, the Austrian Parliament, the Bundeszentrale für politische Bildung, Wien Tourismus and ORF. Two Wien Geschichte Wiki pages are cited from the `vienna-imperial-center` research of the same day, as noted where they are used.

### Images

Every image was checked on 10 December 2026 on its own Wikimedia Commons file page, read through the Commons `imageinfo`/`extmetadata` API: license, author, date, description and source. Each stop section below lists its candidates with their outcome and the images used. `source_url` is the Commons file page; `download_url` is the Commons original when it is at most 1920 px wide and the Commons 1920 px thumbnail otherwise; the build publishes at most 1600 px. Each downloaded file was checked visually against its description.

- Bernardo Bellotto's three Vienna views (Schönbrunn from the Ehrenhof, Schönbrunn from the garden, Vienna from the Belvedere) belong to the Kunsthistorisches Museum Wien (inventory GG 1666, GG 1667 and GG 1669). Commons gives them as public domain and credits the museum, so `archive` names it. Bellotto died in 1780. The two Schönbrunn views are dated 1759-1760 after the Schönbrunn claim under `schoenbrunn-gardens`, the Belvedere view 1758-1761 after its Commons page.
- The photochrom views were printed by Photoglob in Zürich and are held by the Library of Congress; Commons gives them as public domain and links the Library of Congress record. As in `vienna-imperial-center`, `attribution` names Photoglob and the Library of Congress. The records of the park and Schwarzenbergplatz views say «between 1890 and 1900», so their captions say «1890-е годы»; the records of the Roman Ruin and the Karlskirche give 1890 alone, so their captions say «около 1890 года». The Bain News Service glass negative of the Gloriette is dated 1915 on its Commons page, after the Library of Congress record; the caption says «около 1915 года».
- Salomon Kleiner's bird's-eye view of the Belvedere (about 1731) and Rudolf von Alt's watercolour of 1872 are by artists dead for more than 70 years (Kleiner died in 1761, Alt in 1905); the Commons page states public domain for each.
- Modern photos are under CC BY-SA 4.0, CC BY 3.0 or CC0, as their Commons pages state; all three are in the `NOTICE.md` table. Licenses outside it (CC BY-SA 3.0 AT) were not used.
- Wien Museum Online Sammlung, ÖNB Bildarchiv and Europeana were not needed: every stop has a licensed image on Commons. No stop is in `image_exempt`.

The guide holds 20 images. The historical views are Bellotto's three paintings and Kleiner's bird's-eye view of the Belvedere and its garden (`belvedere-gardens`).

The then-and-now pairs are `compare` galleries, the older image first: Schönbrunn from the Ehrenhof by Bellotto and in 2023 (`schoenbrunn-palace`); the garden side by Bellotto and in 2007 (`schoenbrunn-gardens`); the parterre with the Neptune Fountain in the 1890s and the fountain in 2018 (`neptune-fountain`); the Karlskirche about 1890 and in 2019 (`karlsplatz`); the Schwarzenbergplatz in the 1890s and the Hochstrahlbrunnen with the Soviet memorial in 2010 (`schwarzenbergplatz`); Vienna from the Belvedere by Bellotto and in 2009 (`belvedere-gardens`).

The cover is `images/belvedere-bellotto-1758.jpg`: Bellotto's view from the Upper Belvedere shows where the walk ends, and its landscape format leaves room for the title on the A5 cover.

## schoenbrunn-palace

### Claims

Checked 10 December 2026.

- **confirmed** The palace (state rooms) is open 3 November to 31 March 8:30-17:00 (17:30 on some holiday dates), 1 April to 30 June 8:30-17:30, 1 July to 31 August 8:30-18:00, 1 September to 2 November 8:30-17:30; last admission 45 minutes before closing. Source: [Schloss Schönbrunn, «Opening times»](https://schoenbrunn.at/en/visitor-information/opening-times)
- **confirmed** The Palace Park is free to enter during its opening hours; the Privy Garden, the Orangery Garden, the Maze and the Gloriette terrace need their own tickets. Source: [Schloss Schönbrunn, «Opening times»](https://schoenbrunn.at/en/visitor-information/opening-times)
- **confirmed** Schönbrunn station on the U4 is next to the palace; the Wiener Linien timetable lists the U4 (and bus 10A) at the stop Schönbrunn. Source: [Wiener Linien, GTFS timetable data, feed of 7 December 2026](https://www.wienerlinien.at/ogd_realtime/doku/ogd/gtfs/gtfs.zip)
- **confirmed** The ticket centre has a wheelchair-accessible toilet, reached by a platform lift. Source: [Wien Tourismus, «Public restrooms in Vienna»](https://www.wien.info/en/travel-info/tourist-info/public-restrooms-in-vienna-1067220)

History, checked 10 December 2026:

- **confirmed** From the early 14th century the estate was called Katterburg and belonged to Klosterneuburg Abbey; in 1569 it came into Habsburg possession through Maximilian II, who extended the game park; Eleonora Gonzaga, widow of Ferdinand II, had a château de plaisance built about 1642, and the name Schönbrunn is first documented in the same year. Source: [Schloss Schönbrunn, «The early history of Schönbrunn»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/history/the-beginnings-of-the-park-at-schoenbrunn)
- **legend** Emperor Matthias found the «Schöner Brunnen», the fair spring that gave the estate its name, while hunting in 1612. The palace page tells it «according to a legend». Source: [Schloss Schönbrunn, «The early history of Schönbrunn»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/history/the-beginnings-of-the-park-at-schoenbrunn)
- **confirmed** In 1683 the château and its deer park were destroyed by Ottoman troops during the siege of Vienna; from 1686 the estate belonged to Leopold I, who meant it for his heir Joseph; Johann Bernhard Fischer von Erlach presented a first design in 1688; in 1693 Leopold commissioned plans for a grand hunting lodge, work began in 1696, the central section was ready by the spring of 1700, and the wings stopped after Joseph I's sudden death in 1711. Sources: [Schloss Schönbrunn, «The early history of Schönbrunn»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/history/the-beginnings-of-the-park-at-schoenbrunn), [Schloss Schönbrunn, «Architectural history: 17th and early 18th century»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/history/architectural-history-17th-and-early-18th-century)
- **confirmed** Charles VI acquired Schönbrunn in 1728 and gave it to Maria Theresa; under her influence and the supervision of Nikolaus Pacassi the hunting lodge became a summer residence: first phase 1743-1749, used every summer from 1745, second phase 1753-1763 entirely in Pacassi's hands, work into the 1760s; the theatre opened in 1747; with the court more than 1,000 people had to be housed. Sources: [Schloss Schönbrunn, «Architectural history: 17th and early 18th century»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/history/architectural-history-17th-and-early-18th-century), [Schloss Schönbrunn, «Architectural history: 18th century»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/history/architectural-history-18th-century)
- **confirmed** Napoleon occupied Schönbrunn in 1805 and 1809 and used the memorial rooms of Franz Stephan in the east wing; Emperor Franz had the facade simplified in 1817-1819 to designs by Johann Aman, which gave the palace its present look; «Schönbrunn yellow» became established only from the middle of the 19th century. Sources: [Schloss Schönbrunn, «Architectural history: 19th century»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/history/architectural-history-19th-century), [Schloss Schönbrunn, «Napoleon Room»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/tour-of-the-palace/napoleon-room)
- **confirmed** Franz Joseph was born in the east wing in 1830, chose Schönbrunn as his favourite residence after 1848 and lived in the west wing apartments until his death on 21 November 1916; apartments for Elisabeth were fitted out in the west wing for the marriage of 1854. Source: [Schloss Schönbrunn, «Architectural history: 19th century»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/history/architectural-history-19th-century)
- **confirmed** In the Hall of Mirrors Franz Joseph held public audiences every Monday and Thursday, open to any subject. Source: [Schloss Schönbrunn, «Hall of Mirrors»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/tour-of-the-palace/hall-of-mirrors)
- **confirmed** On 13 October 1762 the ten-year-old Maria Anna and the six-year-old Wolfgang Amadeus Mozart played for the imperial family at Schönbrunn; Leopold Mozart wrote to his wife that Wolfgang sprang onto the Empress's lap, flung his arms around her neck and kissed her. Sources: [habsburger.net, «Wolferl and Nannerl at court»](https://www.habsburger.net/en/chapter/wolferl-and-nannerl-court), [Schloss Schönbrunn, «Hall of Mirrors»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/tour-of-the-palace/hall-of-mirrors)
- **disputed** The room of the 1762 concert: habsburger.net names the Hall of Mirrors; the palace says only that it «is believed» to have been there. Safe text: «по преданию, в Зеркальном зале». Sources: [habsburger.net, «Wolferl and Nannerl at court»](https://www.habsburger.net/en/chapter/wolferl-and-nannerl-court), [Schloss Schönbrunn, «Hall of Mirrors»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/tour-of-the-palace/hall-of-mirrors)
- **legend** After the concert Wolfgang slipped, Archduchess Marie Antoinette picked him up, and he said he would marry her when he was grown up. habsburger.net calls it «anecdotal evidence» and «is said to»; no letter of 1762 tells it. Source: [habsburger.net, «Wolferl and Nannerl at court»](https://www.habsburger.net/en/chapter/wolferl-and-nannerl-court)
- **confirmed** On 11 November 1918, in the Blue Chinese Salon at Schönbrunn, negotiations led to Karl I's signed declaration renouncing any participation in the affairs of state; he did not abdicate formally; the next day the Republic was proclaimed. Karl and Zita had lived in Maria Theresa's apartments, as the imperial rooms were a building site, and after the signing left the park by a side gate. Sources: [Schloss Schönbrunn, «Blue Chinese Salon»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/tour-of-the-palace/blue-chinese-salon), [habsburger.net, «The final days of the Monarchy»](https://www.habsburger.net/en/chapter/final-days-monarchy)
- **confirmed** Schönbrunn was Crown property and passed to the state at the end of Habsburg rule; the family drove the same night to the private hunting lodge of Eckartsau; on 13 November a Hungarian delegation obtained there a similar declaration for Hungary, again without formal abdication; in March 1919 the family left for Swiss exile, and at Feldkirch Karl revoked his declaration. Source: [habsburger.net, «Schloss Eckartsau: Emperor Karl on his way into exile»](https://www.habsburger.net/en/chapter/schloss-eckartsau-emperor-karl-his-way-exile)
- **confirmed** Schönbrunn was the residence of the Habsburg emperors from the 18th century to 1918, designed by Fischer von Erlach and Pacassi; it was inscribed on the UNESCO World Heritage List in 1996; since 1918 it has kept the form it had then. Source: [UNESCO World Heritage Centre, «Palace and Gardens of Schönbrunn»](https://whc.unesco.org/en/list/786/)
- **confirmed** Link to Bratislava: Maria Theresa, the only reigning queen crowned in Pressburg, was crowned in St Martin's Cathedral on 25 June 1741 (`bratislava-old-town`, stop `cathedral`). Source: [TASR, «História od korunovácie Karola III.»](https://www.teraz.sk/magazin/historia-od-korunovacie-karola-iii-z/635072-clanok.html)
- **confirmed** Link to Budapest: Franz Joseph and Elisabeth were crowned King and Queen of Hungary in the Matthias Church on 8 June 1867 (`castle-hill`, stop `sisi`); Andrássy gave them Gödöllő in the name of the Hungarian people, and Elisabeth spent more time there than in Vienna. Sources: [habsburger.net, «The Austro-Hungarian Dual Monarchy: the coronation of the Hungarian royal couple»](https://www.habsburger.net/en/chapter/austro-hungarian-dual-monarchy-coronation-hungarian-royal-couple), [habsburger.net, «Gödöllő Palace»](https://habsburger.net/en/chapter/godollo-palace-country-residence-hungarian-royal-couple)
- **confirmed** Link to Budapest: Karl's declaration for Hungary of 13 November 1918 at Eckartsau ended Habsburg rule there too, the end of the monarchy that `castle-hill` tells in its modern timeline (`castle-hill`, section `timeline-modern`). Source: [habsburger.net, «Schloss Eckartsau: Emperor Karl on his way into exile»](https://www.habsburger.net/en/chapter/schloss-eckartsau-emperor-karl-his-way-exile)

### Image candidates

- [Bernardo Bellotto, gen. Canaletto, , Kunsthistorisches Museum Wien, Gemäldegalerie - Das kaiserliche Lustschloß Schönbrunn, Ehrenhofseite - GG 1666 - Kunsthistorisches Museum](https://commons.wikimedia.org/wiki/File:Bernardo_Bellotto,_gen._Canaletto,_,_Kunsthistorisches_Museum_Wien,_Gem%C3%A4ldegalerie_-_Das_kaiserliche_Lustschlo%C3%9F_Sch%C3%B6nbrunn,_Ehrenhofseite_-_GG_1666_-_Kunsthistorisches_Museum.jpg) - used as `images/schoenbrunn-bellotto-1759.jpg`.
- [Schönbrunn September 2023 1](https://commons.wikimedia.org/wiki/File:Sch%C3%B6nbrunn_September_2023_1.jpg) - used as `images/schoenbrunn-2023.jpg`.
- [Schoenbrunn Castle (i.e., Schönbrunn), Vienna, Austro-Hungary-LCCN2002708400](https://commons.wikimedia.org/wiki/File:Schoenbrunn_Castle_(i.e.,_Sch%C3%B6nbrunn),_Vienna,_Austro-Hungary-LCCN2002708400.jpg) - not used: it shows the palace from the Gloriette hill, not from the Ehrenhof where the stop is; the Bellotto and 2023 pair shows the side the text describes.
- [Schloss Schönbrunn Ehrenhof](https://commons.wikimedia.org/wiki/File:Schloss_Sch%C3%B6nbrunn_Ehrenhof.jpg) - not used: a panorama strip of 10000 x 430 px, too narrow for a page.

### Images

- `images/schoenbrunn-bellotto-1759.jpg` - [Kunsthistorisches Museum Wien via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bernardo_Bellotto,_gen._Canaletto,_,_Kunsthistorisches_Museum_Wien,_Gem%C3%A4ldegalerie_-_Das_kaiserliche_Lustschlo%C3%9F_Sch%C3%B6nbrunn,_Ehrenhofseite_-_GG_1666_-_Kunsthistorisches_Museum.jpg), 1759-1760, Bernardo Bellotto, Public domain
- `images/schoenbrunn-2023.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sch%C3%B6nbrunn_September_2023_1.jpg), 2023, Conny Duck, CC BY-SA 4.0

## schoenbrunn-gardens

### Claims

Checked 10 December 2026.

- **confirmed** The park gates are open daily from 6:30; closing at 17:30 in January, February, November and December, 19:00 in March and October, 20:00 in April and September, 21:00 from May to August. Source: [Schloss Schönbrunn, «Opening times»](https://schoenbrunn.at/en/visitor-information/opening-times)
- **confirmed** The Privy Garden and the Orangery Garden are open 1 April to 2 November only (9:30-17:30, in July and August to 18:30, from 31 October to 16:00); the Maze has the same hours. Source: [Schloss Schönbrunn, «Opening times»](https://schoenbrunn.at/en/visitor-information/opening-times)
- **confirmed** The park has a historic public toilet, modernised, after designs by Wilhelm Beetz. Source: [Wien Tourismus, «Public restrooms in Vienna»](https://www.wien.info/en/travel-info/tourist-info/public-restrooms-in-vienna-1067220)

History, checked 10 December 2026:

- **confirmed** The last project of Maria Theresa, in the 1770s, was the redesign of the gardens under the court architect Johann Ferdinand Hetzendorf von Hohenberg, who built the Gloriette, the Neptune Fountain, the Roman Ruin and the Obelisk Fountain; Wilhelm Beyer and his studio made the statues in the antique style; the work was finished just before her death in 1780. Source: [Schloss Schönbrunn, «Architectural history: 18th century»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/history/architectural-history-18th-century)
- **confirmed** The Great Parterre: in the middle of the 18th century its beds were «broderie» patterns of box on coloured gravel, probably by the Lorraine architects around Franz I Stephan; in the 1770s Hohenberg's present design replaced it, with flower beds and tall hedges lined with marble statues, most of them by Christian Wilhelm Beyer; the palace axis is the backbone of the garden. Source: [Schloss Schönbrunn, «Great Parterre»](https://www.schoenbrunn.at/en/about-schoenbrunn/gardens/tour-through-the-park/great-parterre)
- **confirmed** The Roman Ruin, first called the Ruin of Carthage, was designed by Hohenberg and built in 1778 as a new structure on the model of the temple of Vespasian and Titus after Piranesi; the name probably alluded to Rome's victory over Carthage and the Habsburg claim to Roman succession. Source: [Schloss Schönbrunn, «Roman Ruin»](https://www.schoenbrunn.at/en/about-schoenbrunn/gardens/tour-through-the-park/roman-ruin)
- **confirmed** The gardens hold the world's first zoo, of 1752; the Orangery east of the palace is 186 m long; the Great Palm House of 1880 is 114 m long. Source: [UNESCO World Heritage Centre, «Palace and Gardens of Schönbrunn»](https://whc.unesco.org/en/list/786/)
- **confirmed** Bernardo Bellotto painted the Parade Court and garden facades of Schönbrunn in 1759/60, showing their Rococo decoration before Aman's changes. Source: [Schloss Schönbrunn, «Architectural history: 18th century»](https://www.schoenbrunn.at/en/about-schoenbrunn/the-palace/history/architectural-history-18th-century)

### Image candidates

- [Bernardo Bellotto, gen. Canaletto - Das kaiserliche Lustschloß Schönbrunn, Gartenseite - GG 1667 - Kunsthistorisches Museum](https://commons.wikimedia.org/wiki/File:Bernardo_Bellotto,_gen._Canaletto_-_Das_kaiserliche_Lustschlo%C3%9F_Sch%C3%B6nbrunn,_Gartenseite_-_GG_1667_-_Kunsthistorisches_Museum.jpg) - used as `images/schoenbrunn-garden-bellotto-1759.jpg`.
- [Wien, Schloss Schönbrunn, Gartenseite (1)](https://commons.wikimedia.org/wiki/File:Wien,_Schloss_Sch%C3%B6nbrunn,_Gartenseite_(1).jpg) - used as `images/schoenbrunn-garden-2007.jpg`.
- [Wien. Schönbrunn. Römische Ruine LCCN2017659109](https://commons.wikimedia.org/wiki/File:Wien._Sch%C3%B6nbrunn._R%C3%B6mische_Ruine_LCCN2017659109.jpg) - used as `images/roman-ruin-c1890.jpg`.
- [Schönbrunn von der Gartenseite](https://commons.wikimedia.org/wiki/File:Sch%C3%B6nbrunn_von_der_Gartenseite.JPG) - not used: CC BY-SA 3.0 AT is not listed in `NOTICE.md`.

### Images

- `images/schoenbrunn-garden-bellotto-1759.jpg` - [Kunsthistorisches Museum Wien via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bernardo_Bellotto,_gen._Canaletto_-_Das_kaiserliche_Lustschlo%C3%9F_Sch%C3%B6nbrunn,_Gartenseite_-_GG_1667_-_Kunsthistorisches_Museum.jpg), 1759-1760, Bernardo Bellotto, Public domain
- `images/schoenbrunn-garden-2007.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien,_Schloss_Sch%C3%B6nbrunn,_Gartenseite_(1).jpg), 2007, Dguendel, CC BY 3.0
- `images/roman-ruin-c1890.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien._Sch%C3%B6nbrunn._R%C3%B6mische_Ruine_LCCN2017659109.jpg), c. 1890, Photoglob Co., Public domain

## neptune-fountain

### Claims

Checked 10 December 2026.

- **confirmed** The Neptunbrunnen stands at the south end of the Great Parterre (OSM way 1053208551, amenity=fountain), below the Gloriette (way 22893165). Source: [OpenStreetMap, way 1053208551](https://www.openstreetmap.org/way/1053208551)
- **confirmed** The Gloriette viewing terrace is paid and open with the hours of the Privy Garden, 1 April to 2 November; last admission 30 minutes before closing. The Gloriette hill is part of the park, so it is free during the park hours. Source: [Schloss Schönbrunn, «Opening times»](https://schoenbrunn.at/en/visitor-information/opening-times)
- **unverified** The Café Gloriette inside the building and its hours: not checked from its own page.

Route notes:

- Gloriette detour: measured with `fetch-map.mjs` on a scratch bundle with two stops, `neptune-fountain` -> `gloriette` (way 22893165, 48.1783, 16.3087), on 10 December 2026: 575 m, 50 m of climb, 13 min by the `leg.html` rule (`ceil(575/75 + 50/10)`). The 1 m terrain model gives 45 m of climb on the same path (192 m at the fountain, 237 m at the Gloriette), which gives the same 13 minutes. The way back down is about 8 minutes, so the detour adds about 20 minutes plus the time at the top.

History, checked 10 December 2026:

- **confirmed** The Neptune Fountain closes the Great Parterre at the foot of the hill; under Hohenberg the basin was dug from 1776 and the work finished four years later, in 1780, just before Maria Theresa's death; it was very probably designed by Hohenberg, and Wilhelm Beyer carved the group of Sterzing marble: Neptune in his shell chariot, Thetis asking him to favour the voyage of her son Achilles to Troy, Tritons and sea horses. Source: [Schloss Schönbrunn, «Neptune Fountain»](https://www.schoenbrunn.at/en/about-schoenbrunn/gardens/tour-through-the-park/neptune-fountain)
- **confirmed** The Gloriette was built to Hohenberg's designs on the crest of the hill in 1775; Fischer von Erlach had already planned a belvedere there; many columns, capitals and arches came from the unfinished Renaissance palace of Neugebäude, begun by Maximilian II in 1568; the date on it is written in the old printers' notation; in 1945 a bomb destroyed part of the east wing, and the whole was restored in 1994/95, when the central hall was glazed again; today it holds the Café Gloriette. Source: [Schloss Schönbrunn, «Gloriette»](https://www.schoenbrunn.at/en/about-schoenbrunn/gardens/tour-through-the-park/gloriette)

### Image candidates

- [Schoenbrunn (i.e., Schönbrunn)Park, Vienna, Austro-Hungary-LCCN2002708413](https://commons.wikimedia.org/wiki/File:Schoenbrunn_(i.e.,_Sch%C3%B6nbrunn)Park,_Vienna,_Austro-Hungary-LCCN2002708413.jpg) - used as `images/schoenbrunn-park-1890s.jpg`.
- [Wien, Schloss Schönbrunn, Neptunbrunnen -- 2018 -- 3242](https://commons.wikimedia.org/wiki/File:Wien,_Schloss_Sch%C3%B6nbrunn,_Neptunbrunnen_--_2018_--_3242.jpg) - used as `images/neptune-fountain-2018.jpg`.
- [Gloriette, Schoenbrunn Palace LCCN2014703211](https://commons.wikimedia.org/wiki/File:Gloriette,_Schoenbrunn_Palace_LCCN2014703211.tif) - used as `images/gloriette-c1915.jpg`.
- [Vienna. Palace of Schönbrun(n). Belvidere (i.e. Gloriette) LCCN91784400](https://commons.wikimedia.org/wiki/File:Vienna._Palace_of_Sch%C3%B6nbrun(n)._Belvidere_(i.e._Gloriette)_LCCN91784400.jpg) - not used: 1024 px wide, and the Gloriette is already shown in the photo of about 1915.

### Images

- `images/schoenbrunn-park-1890s.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Schoenbrunn_(i.e.,_Sch%C3%B6nbrunn)Park,_Vienna,_Austro-Hungary-LCCN2002708413.jpg), 1890-1900, Photoglob Co., Public domain
- `images/neptune-fountain-2018.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien,_Schloss_Sch%C3%B6nbrunn,_Neptunbrunnen_--_2018_--_3242.jpg), 2018, Dietmar Rabich, CC BY-SA 4.0
- `images/gloriette-c1915.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gloriette,_Schoenbrunn_Palace_LCCN2014703211.tif), c. 1915, Bain News Service, Public domain

## hofpavillon-hietzing

### Claims

Checked 10 December 2026.

- **confirmed** The Hofpavillon is run by the Wien Museum and open in season only: in 2026 from 2 May to 30 September, Friday to Sunday 10:00-13:00 and 14:00-17:00. Source: [Wien Tourismus, «Hofpavillon Hietzing»](https://www.wien.info/de/kunst-kultur/jugendstil/wagner-pavillon-364782)
- **confirmed** The U4 ride from Hietzing to Karlsplatz is scheduled at 12 min (4608 of 5945 timetabled trips; the rest 11 min), with six stations between: Schönbrunn, Meidling Hauptstraße, Längenfeldgasse, Margaretengürtel, Pilgramgasse, Kettenbrückengasse. Counted from the trips in the feed. Source: [Wiener Linien, GTFS timetable data, feed of 7 December 2026](https://www.wienerlinien.at/ogd_realtime/doku/ogd/gtfs/gtfs.zip)
- **confirmed** From 1 January 2027 a single ride in Vienna costs 3.30 EUR as a paper ticket and 3.10 EUR bought digitally. The front matter `next.price` is the paper fare, 3.30, and the {#practical} list says it applies from 1 January 2027. The Wiener Linien fare pages returned a bot check on 10 December 2026; the fare is from the VOR press release. Source: [Verkehrsverbund Ost-Region, «Tarifanpassung im Verkehrsverbund Ost-Region (VOR) ab 1. Jänner 2027», 23 October 2026](https://www.vor.at/unternehmen/presse/tarifanpassung-im-verkehrsverbund-ost-region-vor-ab-1-jaenner-2027)
- **unverified** The 2026 single fare (3.20 EUR paper, 3.00 EUR digital, per press reports): the Wiener Linien fare pages returned a bot check and were not read.
- **confirmed** The Hietzinger Tor is the park gate (OSM node 1871751969, barrier=gate) on the Hietzing side, by Hietzinger Hauptstraße. Source: [OpenStreetMap, node 1871751969](https://www.openstreetmap.org/node/1871751969)
- **confirmed** The Engelstor, a new entrance to the Schönbrunn park right by the Kennedybrücke, was opened on 25 August 2026; the walk from the Neptune Fountain leaves the park through it (OSM node 293169382, open with the park hours). Source: [Tiergarten Schönbrunn, «Engelstor feierlich eröffnet», 25 August 2026](https://www.zoovienna.at/de/news/engelstor-feierlich-eroffnet/)

History, checked 10 December 2026:

- **confirmed** The Hofpavillon was completed in 1899 by Otto Wagner as the station where the emperor, his guests and the court got on and off the Stadtbahn; its central room was the emperor's waiting room, with a desk. Source: [habsburger.net, «Otto Wagner Hofpavillon Hietzing»](https://www.habsburger.net/en/partner/locations/otto-wagner-hofpavillon-hietzing)
- **confirmed** Franz Joseph opened the first Stadtbahn lines in 1898; the court stop at Schönbrunn was Wagner's idea, and the emperor used it only twice, in 1899 to open the lower Wiental line and in 1902 to view the Danube Canal line. Source: [Wien Tourismus, «Otto Wagner Court Pavilion Hietzing»](https://www.wien.info/en/art-culture/art-nouveau/court-pavilion-hietzing-343740)
- **confirmed** Otto Wagner designed the Stadtbahn buildings down to the railings, lamps and lettering; three of the old Stadtbahn lines now run as U-Bahn, and the surviving station buildings, the Hofpavillon among them, were restored to their original form. Source: [Wien Tourismus, «Wagner und die Stadtbahn»](https://www.wien.info/de/kunst-kultur/jugendstil/wagner-stadtbahn-364786)

### Image candidates

- [Hietzing (Wien) - Hofpavillon (2)](https://commons.wikimedia.org/wiki/File:Hietzing_(Wien)_-_Hofpavillon_(2).JPG) - used as `images/hofpavillon-2018.jpg`.
- [Hofpavillion Hietzing 1899](https://commons.wikimedia.org/wiki/File:Hofpavillion_Hietzing_1899.jpg) - not used: 468 x 612 px, too small for the PDF; it shows the waiting room, which is not seen from outside.
- [Hofpavillon Hietzing renoviert 2](https://commons.wikimedia.org/wiki/File:Hofpavillon_Hietzing_renoviert_2.JPG) - not used: the 2018 photo shows the same front together with the railings and the road.

### Images

- `images/hofpavillon-2018.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hietzing_(Wien)_-_Hofpavillon_(2).JPG), 2018, C.Stadler/Bwag, CC BY-SA 4.0

## karlsplatz

### Claims

Checked 10 December 2026.

- **confirmed** The Karlskirche is open Monday to Saturday 9:00-18:00, Sundays and holidays 11:00-19:00; the visit is paid and the ticket covers the church, the church model, the panoramic terrace, the treasury and the organ; a ramp gives step-free access. Source: [Wien Tourismus, «St. Charles Church»](https://www.wien.info/en/locations/st.-charles-church)
- **confirmed** Of the two Otto Wagner pavilions on Karlsplatz, one opens in summer for the Wien Museum's Otto Wagner documentation (in 2026 from 2 May to 30 September, Friday to Sunday) and the other is part of a café. Source: [Wien Tourismus, «Wagner und die Stadtbahn»](https://www.wien.info/de/kunst-kultur/jugendstil/wagner-stadtbahn-364786)
- **confirmed** The Wien Museum on Karlsplatz has an accessible toilet, usable during the museum's opening hours and free for visitors without a ticket. Source: [Wien Tourismus, «Public restrooms in Vienna»](https://www.wien.info/en/travel-info/tourist-info/public-restrooms-in-vienna-1067220)

History, checked 10 December 2026:

- **confirmed** When plague raged in Vienna in 1713, Charles VI vowed to build a church to his name saint, the plague saint Charles Borromeo, if the epidemic ended; the foundation stone was laid in 1716 on a vineyard hill by the river Wien, half way between the Hofburg and the Favorita; after Johann Bernhard Fischer von Erlach's death his son Joseph Emanuel took over the work in 1723 and changed the plans in places, chiefly the drum of the dome and the interior; the church was consecrated on 28 October 1737. Source: [Karlskirche, «Geschichte»](https://www.karlskirche.at/geschichte/)
- **confirmed** The church combines a Greek-Roman temple portico, two giant columns (47 m) with reliefs of the life of Charles Borromeo, bell tower passages like Roman triumphal gates and a Baroque dome of 74 m; Johann Michael Rottmayr's dome fresco shows the saint praying for the end of the plague. Source: [Karlskirche, «Geschichte»](https://www.karlskirche.at/geschichte/)
- **confirmed** The Karlsplatz pavilion was put up in 1898 during the building of the Stadtbahn; Otto Wagner designed two identical entrance buildings; the U-Bahn junction planned in the late 1960s threatened them with demolition, so in 1977 they were taken down and put up again 1.5 m above their old level; the Wien Museum uses the west pavilion. Source: [habsburger.net, «Otto Wagner Pavillon Karlsplatz»](https://habsburger.net/en/partner/locations/otto-wagner-pavillon-karlsplatz)
- **confirmed** The Stadtbahn lines were built to link the main railway terminals and strengthen Vienna as the capital of the empire; U-Bahn building began in 1969 and the Stadtbahn lines were converted into U-Bahn lines. Source: [Wien Tourismus, «Otto Wagner Pavilion, Karlsplatz»](https://www.wien.info/en/art-culture/art-nouveau/wagners-stadtbahn-pavilions-364802)

### Image candidates

- [Wien. Karlskirche LCCN2017659112](https://commons.wikimedia.org/wiki/File:Wien._Karlskirche_LCCN2017659112.jpg) - used as `images/karlskirche-c1890.jpg`.
- [Karlskirche Wien 1](https://commons.wikimedia.org/wiki/File:Karlskirche_Wien_1.jpg) - used as `images/karlskirche-2019.jpg`.
- [Otto-Wagner-Pavillon Karlsplatz, Wien](https://commons.wikimedia.org/wiki/File:Otto-Wagner-Pavillon_Karlsplatz,_Wien.jpg) - used as `images/wagner-pavilion-2017.jpg`.
- [Bernardo Bellotto Wien Karlskirche](https://commons.wikimedia.org/wiki/File:Bernardo_Bellotto_Wien_Karlskirche.jpg) - not used: the file page names an auction house as source, and the provenance it lists runs through the Reich Chancellery; the painting's restitution status was not checked.
- [Franz Alt Blick auf die Karlskirche](https://commons.wikimedia.org/wiki/File:Franz_Alt_Blick_auf_die_Karlskirche.jpg) - not used: dated only «by 1914», so the caption could not give its year.
- [Wien. Karlsplatz mit Karlskirche LCCN2017659111](https://commons.wikimedia.org/wiki/File:Wien._Karlsplatz_mit_Karlskirche_LCCN2017659111.jpg) - not used: a wide view of the square in which the church is small; the photochrom of the church shows the facade the text describes.

### Images

- `images/karlskirche-c1890.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien._Karlskirche_LCCN2017659112.jpg), c. 1890, Photoglob Co., Public domain
- `images/karlskirche-2019.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Karlskirche_Wien_1.jpg), 2019, Dimitry Anikin, CC0
- `images/wagner-pavilion-2017.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Otto-Wagner-Pavillon_Karlsplatz,_Wien.jpg), 2017, HarkOlufs02, CC BY-SA 4.0

## schwarzenbergplatz

### Claims

Checked 10 December 2026.

- **confirmed** The Hochstrahlbrunnen (OSM way 12990452, amenity=fountain) and, south of it, the Heldendenkmal der Roten Armee (way 187078721, historic=memorial) stand on the Schwarzenbergplatz. Source: [OpenStreetMap, way 187078721](https://www.openstreetmap.org/way/187078721)
- **confirmed** The equestrian statue of Karl zu Schwarzenberg (OSM node 441390280, memorial=statue) stands at the north end of the square. Source: [OpenStreetMap, node 441390280](https://www.openstreetmap.org/node/441390280)

History, checked 10 December 2026:

- **confirmed** Karl Philipp zu Schwarzenberg (born in Vienna on 15 April 1771, died on 15 October 1820) was named commander-in-chief of the allied armies in 1813 and led them at Leipzig, the Battle of the Nations, in October 1813, where Napoleon was defeated; the allies then entered Paris. Source: [Fondation Napoléon, «Schwarzenberg, Karl Philip von»](https://www.napoleon.org/en/history-of-the-two-empires/biographies/schwarzenberg-karl-philip-von)
- **confirmed** The monument to Field Marshal Schwarzenberg on the square named after him dates from 1867 and is by Ernst Hähnel, one of the Ringstrasse monuments to Habsburg military heroes. Sources: [habsburger.net, «Habsburg heroes, heroines and sons of the Muses - monuments on the Ringstrasse»](https://www.habsburger.net/de/node/8164), [Wien Museum Online Sammlung, model of the Schwarzenberg equestrian statue by Ernst Julius Hähnel](https://sammlung.wienmuseum.at/en/object/662435-reduktion-des-reiterstandbilds-fuer-feldmarschall-karl-philipp-fuerst-schwarzenberg-am-schwarzenbergplatz/)
- **confirmed** The Hochstrahlbrunnen was built in 1873 for the completion of the First Vienna Spring Water Main, then a symbol of the end of typhoid and cholera; the builder of the water main, Antonio Gabrielli, proposed and paid for it; its jets count the days of a year, a week and a month, and 24 small jets the hours of a day; lighting was added in 1905-1906. Source: [ORF Wien, «Wiens markanteste Fontäne ist 140 Jahre»](https://wien.orf.at/v2/news/stories/2611519/)
- **confirmed** The fountain marks the opening of the first spring water main in the year of the 1873 World's Fair. Source: [Wien Tourismus, «High-Pressure Fountain at Schwarzenbergplatz»](https://www.wien.info/en/hochstrahlbrunnen-129066)
- **confirmed** Behind the fountain stands the memorial to the soldiers of the Soviet Army, put up by the Red Army in 1945 to commemorate the liberation of Vienna, often called the «Russendenkmal»; ORF names the architect Sergej Jakowiew and the sculptor Michail Intazarin as its designers. Source: [ORF Wien, «Wiens markanteste Fontäne ist 140 Jahre»](https://wien.orf.at/v2/news/stories/2611519/)
- **unverified** The exact unveiling day of the Schwarzenberg monument (20 October 1867) and of the Soviet memorial (August 1945): only Wikipedia and secondary sites give them. The text names the years only.

### Image candidates

- [Schwarzenberg Place, Vienna, Austro-Hungary-LCCN2002708407](https://commons.wikimedia.org/wiki/File:Schwarzenberg_Place,_Vienna,_Austro-Hungary-LCCN2002708407.jpg) - used as `images/schwarzenbergplatz-1890s.jpg`.
- [Wien - Schwarzenbergplatz - View SE on Hochstrahlbrunnen 1873 & Heldendenkmal der Roten Armee 1945](https://commons.wikimedia.org/wiki/File:Wien_-_Schwarzenbergplatz_-_View_SE_on_Hochstrahlbrunnen_1873_%26_Heldendenkmal_der_Roten_Armee_1945.jpg) - used as `images/schwarzenbergplatz-2010.jpg`.

### Images

- `images/schwarzenbergplatz-1890s.jpg` - [Library of Congress via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Schwarzenberg_Place,_Vienna,_Austro-Hungary-LCCN2002708407.jpg), 1890-1900, Photoglob Co., Public domain
- `images/schwarzenbergplatz-2010.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien_-_Schwarzenbergplatz_-_View_SE_on_Hochstrahlbrunnen_1873_%26_Heldendenkmal_der_Roten_Armee_1945.jpg), 2010, Txllxt TxllxT, CC BY-SA 4.0

## lower-belvedere

### Claims

Checked 10 December 2026.

- **confirmed** The Lower Belvedere (Rennweg 6) is open daily 10:00-18:00; a time-slot ticket is needed for the museum. Source: [Belvedere, «Visit»](https://www.belvedere.at/en/visit)
- **confirmed** The Privy Garden (Kammergarten) is reached with a valid ticket through the Lower Belvedere and the Marble Gallery, daily 10:00-18:00. Source: [Belvedere, «Gardens»](https://www.belvedere.at/en/discover/gardens)

History, checked 10 December 2026:

- **confirmed** Prince Eugene of Savoy (born in Paris on 18 October 1663, died in Vienna on 21 April 1736) fled France in 1683, joined Leopold I's army and fought at the Kahlenberg on 12 September 1683; he became imperial field marshal in 1693 and commander in chief in Hungary in 1697, when he won at Zenta on 11 September; he won at Peterwardein on 5 August 1716 and took Belgrade on 16 August 1717. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)
- **confirmed** Prince Eugene took part in the recapture of Buda in 1686. Source: [Wien Geschichte Wiki, «Eugen von Savoyen»](https://www.geschichtewiki.wien.gv.at/Eugen_von_Savoyen), opened on 10 December 2026 for the `vienna-imperial-center` research (`heldenplatz`); it returned HTTP 403 when rechecked for this guide.
- **confirmed** Prince Eugene bought a large plot on the Rennweg in 1697 and commissioned Johann Lukas von Hildebrandt to build a summer residence; terracing began in 1704. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)
- **corrected** The Lower Belvedere was built in 1712-1717, not 1714-1716 as the plan said: construction began in 1712 and it was completed in 1717. It was the prince's residence; the Privy Garden beside it, up to the Orangery, was for his use alone. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)
- **confirmed** On 17 April 1770 the marriage of Maria Antonia (Marie Antoinette) to the French Dauphin, the future Louis XVI, was celebrated at the Belvedere. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)
- **confirmed** In 1903 the Modern Gallery opened in the Lower Belvedere as a state museum; Klimt's «The Kiss» was bought for it in 1908; in 1945 bombs destroyed the Hall of Grotesques in the Lower Belvedere. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)
- **confirmed** Link to Budapest: the equestrian statue of Prince Eugene in front of the Royal Palace in Buda (`castle-hill`, stop `eugene-of-savoy`) was made by József Róna for the town of Zenta, where Eugene won in 1697; the town could not pay for it, and it was put up in Buda in 1900. Source: [MaNDA, «Equestrian statues in Budapest»](https://en.mandadb.hu/cikk/1215371/Equestrian_statues_in_Budapest)

### Image candidates

- [Unteres Belvedere Gartenseite Wien September 2016](https://commons.wikimedia.org/wiki/File:Unteres_Belvedere_Gartenseite_Wien_September_2016.jpg) - used as `images/lower-belvedere-2016.jpg`.
- [Salomon Kleiner 013](https://commons.wikimedia.org/wiki/File:Salomon_Kleiner_013.jpg) - not used: 500 px wide, and it shows the stables of the Lower Belvedere, not the palace.
- [Belvedere MET MM8532](https://commons.wikimedia.org/wiki/File:Belvedere_MET_MM8532.jpg) - not used: CC0, but it shows a picture cabinet inside, which the route does not enter.
- [Belvedere MET MM8533](https://commons.wikimedia.org/wiki/File:Belvedere_MET_MM8533.jpg) - not used: CC0, but it shows the picture gallery inside, which the route does not enter.

### Images

- `images/lower-belvedere-2016.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Unteres_Belvedere_Gartenseite_Wien_September_2016.jpg), 2016, Felix König, CC BY 3.0

## belvedere-gardens

### Claims

Checked 10 December 2026.

- **confirmed** The palace garden is free; it is open 7:00-17:30 from November to February, 7:00-19:00 in March, 6:30-20:00 in April and September, 6:30-21:00 from May to August, 6:30-19:00 in October. Source: [Belvedere, «Gardens»](https://www.belvedere.at/en/discover/gardens)
- **confirmed** The Alpine Garden next to it is paid and open from the end of March to the beginning of August; the Botanical Garden is free with its own hours. Source: [Belvedere, «Gardens»](https://www.belvedere.at/en/discover/gardens)

History, checked 10 December 2026:

- **confirmed** The works on the Baroque park were complete in 1718; they were planned by the French garden architect Dominique Girard, who had worked at Versailles. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)
- **confirmed** The garden is one of Europe's most significant historical gardens in the French style; a large pool in front of the Upper Belvedere's steps mirrors its facade; the cour d'honneur of the Lower Belvedere lies at the city end on the Rennweg; until 1726 a semicircular menagerie lay east of the Upper Belvedere, and a kitchen garden to the south, where the Botanical Garden is now. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)
- **corrected** The large pool that mirrors the Upper Belvedere's facade is not on the garden side: it lies south of the palace, on the Prinz-Eugen-Straße side (OSM way 5887597, a basin at 48.1903, 16.3811; the palace, way 5887599, is at 48.1915, 16.3809 and the Great Cascade at 48.1934), so it cannot be seen from the Great Cascade. The text places it there and the `observe` aside no longer points to it. Source: [OpenStreetMap, the basin south of the Upper Belvedere](https://www.openstreetmap.org/way/5887597)
- **confirmed** After Prince Eugene's death in 1736 his niece Princess Victoria inherited; Maria Theresa acquired the Belvedere estates in 1752. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)

### Image candidates

- [Bernardo Bellotto, gen. Canaletto, , Kunsthistorisches Museum Wien, Gemäldegalerie - Wien, vom Belvedere aus gesehen - GG 1669 - Kunsthistorisches Museum](https://commons.wikimedia.org/wiki/File:Bernardo_Bellotto,_gen._Canaletto,_,_Kunsthistorisches_Museum_Wien,_Gem%C3%A4ldegalerie_-_Wien,_vom_Belvedere_aus_gesehen_-_GG_1669_-_Kunsthistorisches_Museum.jpg) - used as `images/belvedere-bellotto-1758.jpg`.
- [Wien-vom Oberen Belvedere-110-2009-gje](https://commons.wikimedia.org/wiki/File:Wien-vom_Oberen_Belvedere-110-2009-gje.jpg) - used as `images/belvedere-view-2009.jpg`.
- [Vogelschau Schloss Belvedere](https://commons.wikimedia.org/wiki/File:Vogelschau_Schloss_Belvedere.jpeg) - used as `images/belvedere-kleiner-1731.jpg`.
- [Bernardo Bellotto, called Canaletto - Vienna Viewed from the Belvedere Palace - Google Art Project](https://commons.wikimedia.org/wiki/File:Bernardo_Bellotto,_called_Canaletto_-_Vienna_Viewed_from_the_Belvedere_Palace_-_Google_Art_Project.jpg) - not used: another copy of the same painting; the copy credited to the Kunsthistorisches Museum is used.

### Images

- `images/belvedere-bellotto-1758.jpg` - [Kunsthistorisches Museum Wien via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bernardo_Bellotto,_gen._Canaletto,_,_Kunsthistorisches_Museum_Wien,_Gem%C3%A4ldegalerie_-_Wien,_vom_Belvedere_aus_gesehen_-_GG_1669_-_Kunsthistorisches_Museum.jpg), 1758-1761, Bernardo Bellotto, Public domain
- `images/belvedere-view-2009.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wien-vom_Oberen_Belvedere-110-2009-gje.jpg), 2009, Gerd Eichmann, CC BY-SA 4.0
- `images/belvedere-kleiner-1731.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vogelschau_Schloss_Belvedere.jpeg), c. 1731, Salomon Kleiner, Public domain

## upper-belvedere

### Claims

Checked 10 December 2026.

- **confirmed** The Upper Belvedere (Prinz-Eugen-Straße 27) is open daily 9:00-18:00; a time-slot ticket is needed; all toilets are gender-neutral. Source: [Belvedere, «Visit»](https://www.belvedere.at/en/visit)

History, checked 10 December 2026:

- **corrected** The Upper Belvedere was built in 1717-1723, not 1720-1723 as the plan said: work began in 1717, when the Lower Belvedere was complete, and it was finished in 1723; Prince Eugene received the Ottoman ambassador Ibrahim Pasha there in 1719, and Carlo Carlone painted the ceiling of the Marble Hall from 1720. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)
- **confirmed** In 1776 Maria Theresa and Joseph II decided to move the imperial picture gallery from the Stallburg to the Upper Belvedere and open it to the public; it opened in 1777, one of the world's first public museums; the collections moved to the new Kunsthistorisches Museum from 1888. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)
- **confirmed** By decree of Franz Joseph in 1896 the Upper Belvedere became the residence of the heir to the throne, Franz Ferdinand, and was renovated by Emil von Förster. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)
- **confirmed** In 1945 bombs destroyed parts of the Marble Hall of the Upper Belvedere; the museum reopened there in 1953 after the repairs. Source: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture)
- **confirmed** On 15 May 1955 Leopold Figl signed the Austrian State Treaty for Austria at the Upper Belvedere; it did not take force that day, as the four powers and the Austrian Parliament still had to ratify it; after the signing the foreign ministers of Austria and the Allies stepped onto the balcony of the Belvedere. Sources: [Belvedere, «History and Architecture»](https://www.belvedere.at/en/belvedere/history-and-architecture), [Parlament Österreich, «Der Staatsvertrag und sein langer Weg durchs Parlament», 15 May 2025](https://www.parlament.gv.at/aktuelles/news/Der-Staatsvertrag-und-sein-langer-Weg-durchs-Parlament/)
- **confirmed** Figl ended his speech in the Belvedere with «Österreich ist frei!», shortly after the signing; the treaty restores «an independent and democratic Austria» and forbids union with Germany (Article 4). Source: [Bundeszentrale für politische Bildung, «Vor 65 Jahren: Österreich unterzeichnet Staatsvertrag»](https://www.bpb.de/kurz-knapp/hintergrund-aktuell/309806/vor-65-jahren-oesterreich-unterzeichnet-staatsvertrag/)
- **legend** Figl called «Österreich ist frei!» from the balcony of the Belvedere to the crowd. He said the words in the Marble Hall and said nothing on the balcony; the balcony version is a common memory, collected by the oral history archive of the University of Graz. Sources: [Falter, «Im Balkonstaat», 21 May 2019](https://www.falter.at/heureka/20190521/im-balkonstaat), [Bundeszentrale für politische Bildung, «Vor 65 Jahren: Österreich unterzeichnet Staatsvertrag»](https://www.bpb.de/kurz-knapp/hintergrund-aktuell/309806/vor-65-jahren-oesterreich-unterzeichnet-staatsvertrag/)

### Image candidates

- [Rudolf von Alt Das obere Belvedere 1872](https://commons.wikimedia.org/wiki/File:Rudolf_von_Alt_Das_obere_Belvedere_1872.jpg) - used as `images/upper-belvedere-alt-1872.jpg`.
- [Belvedere (Vienna) 20150828-1](https://commons.wikimedia.org/wiki/File:Belvedere_(Vienna)_20150828-1.jpg) - used as `images/upper-belvedere-2015.jpg`.
- [Oberes Belvedere Wien, Panorama](https://commons.wikimedia.org/wiki/File:Oberes_Belvedere_Wien,_Panorama.jpg) - not used: CC BY-SA 3.0 AT is not listed in `NOTICE.md`.
- [Oberes Belvedere, Wien 2013](https://commons.wikimedia.org/wiki/File:Oberes_Belvedere,_Wien_2013.JPG) - not used: CC BY-SA 3.0 AT is not listed in `NOTICE.md`.
- [Vienna. The Belvidere (i.e., Belvedere) LCCN91732200](https://commons.wikimedia.org/wiki/File:Vienna._The_Belvidere_(i.e.,_Belvedere)_LCCN91732200.jpg) - not used: it shows a corner of the palace at close range; the watercolour of 1872 shows the whole front.
- [2016-10 Wien (12)](https://commons.wikimedia.org/wiki/File:2016-10_Wien_(12).jpg) - not used: CC BY 4.0, but it shows only the middle of the garden front; the 2015 photo shows the whole front.

### Images

- `images/upper-belvedere-alt-1872.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rudolf_von_Alt_Das_obere_Belvedere_1872.jpg), 1872, Rudolf von Alt, Public domain
- `images/upper-belvedere-2015.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Belvedere_(Vienna)_20150828-1.jpg), 2015, Suicasmo, CC BY-SA 4.0

## practical

### Claims

Checked 10 December 2026.

- **confirmed** Start: Schönbrunn station on the U4. Ride: U4 from Hietzing to Karlsplatz. End: the tram stop Schloss Belvedere by the Upper Belvedere (tram D and line 71), or Quartier Belvedere south of the garden (trams D, O, 18, 1, 62, 71 and the S-Bahn halt Wien Quartier Belvedere). Source: [Wiener Linien, GTFS timetable data, feed of 7 December 2026](https://www.wienerlinien.at/ogd_realtime/doku/ogd/gtfs/gtfs.zip)
- **confirmed** Public toilets: the City of Vienna runs over 160, most of them free, all shown in the free ivie app; on this route there is one in the Schönbrunn park, one at the Schönbrunn ticket centre and one in the Wien Museum on Karlsplatz. Source: [Wien Tourismus, «Public restrooms in Vienna»](https://www.wien.info/en/travel-info/tourist-info/public-restrooms-in-vienna-1067220)
- **corrected** The walk from the Upper Belvedere to the Hauptbahnhof is about 1.1 km (1077 m on the foot router, 10 December 2026) and about 15 minutes, gently uphill (11 m in the 1 m terrain model), not 10 minutes as the plan estimated. Source: [FOSSGIS foot router, route from the Upper Belvedere terrace to Wien Hauptbahnhof](https://routing.openstreetmap.de/routed-foot/route/v1/driving/16.3808,48.1922;16.3779,48.185?overview=false)
