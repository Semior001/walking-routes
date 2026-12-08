# Fact-check

Editorial note: this guide has no manuscript. The route and the practical facts were checked against official pages on 8 December 2026. The history is researched in later passes; every claim of the text will come from this file with a status.

Each section below covers one heading of `index.md`, keyed by its heading id, in text order: the stops, then `practical`.
Claims list the checked statements with a status: `confirmed`, `corrected`, `legend`, `disputed` or `unverified`.
Every linked source was opened on the check date given with it. Wikipedia was used only to find sources and is never cited.

The guide is evergreen: it names no date of a trip. Practical facts that change (hours, closures, transport) carry their check date here and in the `practical` section of the text.

Route:

A short evening walk through the Palotanegyed, from the New York Palace on Erzsébet körút to Corvin köz. Every stop is seen from the outside, so the route works after museum hours. Museum interiors are optional daytime additions and are not in the visit times.

Changes from the plan's stop hypothesis, and why:

- Order of the Palotanegyed squares. The hypothesis went `pollack-mihaly-ter` -> `mikszath-kalman-ter` -> `wenckheim-palace` -> `lorinc-pap-ter`. The OSM positions below put the Wenckheim Palace (47.4894, 19.0647) south-west of Mikszáth Kálmán tér (47.4899, 19.0665) and Lőrinc pap tér (47.4902, 19.0684) further east. The hypothesis order walks east to Mikszáth tér, back west to the palace and east again. The guide order is `pollack-mihaly-ter` -> `wenckheim-palace` -> `mikszath-kalman-ter` -> `lorinc-pap-ter`: south from the Pollack Mihály tér palaces to the library, then east through the two squares towards the Grand Boulevard.
- `gutenberg-otthon` is kept: OSM places the Gutenberg-otthon at Gutenberg tér 4, south of Blaha Lujza tér on the way to Bródy Sándor utca, so it costs no detour.
- `brody-sandor-utca` is placed at Bródy Sándor utca 8, the former House of Representatives, now the Italian Cultural Institute. The Hungarian Radio building is across the same street and is told from the same stop. The Italian Cultural Institute is not a separate stop: it is the building of this stop.
- Not added: Ráday utca (south of Kálvin tér, outside the Palotanegyed and off the line of the walk) and a separate Reviczky utca stop (Reviczky utca runs past the Wenckheim Palace, so it is seen on the leg from `pollack-mihaly-ter`).
- `corvin-negyed` is placed at the Corvin mozi in Corvin köz. The Kilián barracks stand across Üllői út and are seen from the same spot.
- The Corvin Áruház is told at `blaha-lujza-ter`, where it stands; it is not its own stop.

Visit times (`visit`, minutes): `new-york-palace` 10 (the façade and a look into the café), `blaha-lujza-ter` 10, `gutenberg-otthon` 5, `brody-sandor-utca` 10 (two buildings), `national-museum` 10 (the façade and the Arany monument, seen from Múzeum körút), `pollack-mihaly-ter` 10 (three palaces and the "why here" answer), `wenckheim-palace` 5, `mikszath-kalman-ter` 5, `lorinc-pap-ter` 5, `corvin-negyed` 5. Sum: 75 minutes, before walks. These are editorial estimates, not measured; with the walks the computed total is about 2 hours (see the segments below).

No stop has a `price`: every stop is seen from the outside, and the optional museums are not in the route total.

Stop coordinates come from OpenStreetMap objects found with Nominatim on 8 December 2026, rounded to 4 decimals:

- `new-york-palace` - way 259011268 (New York-palota, Erzsébet körút 9-11) - 47.4986, 19.0707
- `blaha-lujza-ter` - relation 18790970 (Blaha Lujza tér, highway=pedestrian); the M2 station node 6503462456 is at 47.4968, 19.0698 and the Corvin Áruház is way 261801166 at 47.4959, 19.0692 - 47.4965, 19.0702
- `gutenberg-otthon` - relation 3438703 (Gutenberg-otthon, Gutenberg tér 4) - 47.4931, 19.0700
- `brody-sandor-utca` - way 144657695 (Olasz Kultúrintézet, Bródy Sándor utca 8); Bródy Sándor utca 5 is node 1221349426 at 47.4924, 19.0645 - 47.4925, 19.0626
- `national-museum` - relation 12963 (Magyar Nemzeti Múzeum, Múzeum körút 14-16); the stop is not the building centroid but a point on Múzeum körút in front of the façade, outside the fence of the Museum Garden (relation 3418489, open 5:30-21:00), so the route works after the garden closes - 47.4912, 19.0615
- `pollack-mihaly-ter` - way 293332845 (Pollack Mihály tér, highway=pedestrian); the Festetics palota is way 105951080 (No. 3), the Esterházy-palota way 106080686 (No. 8), the Károlyi-palota way 106080682 (No. 10) - 47.4915, 19.0640
- `wenckheim-palace` - way 254044422 (Wenckheim-palota, Ötpacsirta utca) - 47.4894, 19.0647
- `mikszath-kalman-ter` - relation 18802516 (Mikszáth Kálmán tér, highway=pedestrian) - 47.4899, 19.0665
- `lorinc-pap-ter` - relation 20113906 (Lőrinc pap tér, place=square); the Jézus Szíve templom is way 191191238 (Mária utca 25) at 47.4905, 19.0685 - 47.4902, 19.0684
- `corvin-negyed` - way 26734077 (Corvin mozi, Corvin köz 1); the Kilián laktanya is relation 3508792 (Üllői út 45-51) at 47.4849, 19.0720 - 47.4862, 19.0714

Segments between stops (front matter `next`), checked on 8 December 2026:

- Every leg is a walk. Walk meters and paths come from `map.json` (`task map` run on a temp copy of this bundle, FOSSGIS foot router on OSM data, 8 December 2026); walk minutes add the climb per Naismith's rule (`ceil(m/75 + up/10)`), with `up` from the Open-Meteo elevation data. No stop has a walk minutes override.
- Walk legs in `map.json`: `new-york-palace` -> `blaha-lujza-ter` 263 m, `blaha-lujza-ter` -> `gutenberg-otthon` 506 m, `gutenberg-otthon` -> `brody-sandor-utca` 575 m, `brody-sandor-utca` -> `national-museum` 184 m, `national-museum` -> `pollack-mihaly-ter` 345 m, `pollack-mihaly-ter` -> `wenckheim-palace` 244 m, `wenckheim-palace` -> `mikszath-kalman-ter` 148 m, `mikszath-kalman-ter` -> `lorinc-pap-ter` 168 m, `lorinc-pap-ter` -> `corvin-negyed` 704 m. Total 3137 m.
- The paths follow real pedestrian ways: Erzsébet körút and Blaha Lujza tér, Gutenberg tér and Bródy Sándor utca, Múzeum körút in front of the museum and back along Bródy Sándor utca to Pollack Mihály tér, Reviczky utca, the Palotanegyed squares, Mária utca and József körút to Corvin köz. No walk leg enters the Museum Garden (checked against the OSM polygon of relation 3418489 in the unit test). The `national-museum` leg is 345 m for 191 m in a straight line: the garden fence leaves no shortcut, so the path goes back north along Múzeum körút and round the garden by Bródy Sándor utca; the foot router finds this shorter than the way round by Múzeum utca. The `lorinc-pap-ter` leg crosses József körút at a crossing, so it is 704 m for 499 m in a straight line.
- Climb overrides: `map.json` shows 17 m of descent on `new-york-palace` -> `blaha-lujza-ter` and 14 m of climb on `blaha-lujza-ter` -> `gutenberg-otthon`. Both legs are on the flat Pest plain along the Grand Boulevard; the figures are noise of the surface model (buildings along the street). `next.down: 0` on the first leg and `next.up: 0` on the second override them; the other direction is already 0 m in `map.json`. Every other leg has 0 m of climb and descent in `map.json`.
- Distance: 3.1 km, slightly above the planned 2-3 km. The extra comes from the two detours above, which are the real walking paths; no stop was dropped for it.
- Total time: 75 min of visits plus 46 min of walking is 121 min. Rounded to 15 min it is 120 min, shown as about 2 hours; the rounded total fits the planned 90-120 min, so the visit times stay as they are.

### Context

The national and city story told in the introduction and the timeline. These claims belong to no stop heading, so they sit here. Checked 8 December 2026.

- **confirmed** Until 1848 the Diet of the estates met in Pozsony (Bratislava). On 11 April 1848 the king closed there, in the Primate's palace, «az utolsó országgyűlést, mely még csak az ő elemeiből áll» - the last Diet made up of the nobility only; the laws sanctioned that day were read in a joint session. Law IV of 1848 made the Diet meet every year, «lehetőleg a téli hónapokra», in Pest (the law writes both «Pest» and «Buda-Pest»). Source: [Szilágyi Sándor (ed.), «A magyar nemzet története», vol. IX, ch. IV «Az új alkotmány»](https://mek.oszk.hu/00800/00893/html/doc/c400535.htm), a history of the 1890s on MEK (OSZK).
- **confirmed** 15 March 1848 in Pest: in the morning Petőfi, Vasvári, Jókai and Bulyovszky reworked the Twelve Points; they were read in the Pilvax café; about 2000 people went to the Landerer and Heckenast printing house, which printed the Twelve Points and the Nemzeti dal without the censor's stamp; about 3 p.m. a rally was held in front of the National Museum in heavy rain, with speeches by Petőfi, Vasvári and Irinyi; then the crowd crossed to Buda to free Táncsics. Source: [Index, Somkuti Bálint, «Tények és tévhitek 1848. március 15-ről», 15 March 2021](https://index.hu/techtud/2021/03/15/tenyek-tevhitek-1848-marcius-15/)
- **confirmed** The 1867 Compromise (Ausgleich, kiegyezés) was negotiated by Count Beust for Austria and by Count Gyula Andrássy and Ferenc Deák for Hungary; it created the dual monarchy of Austria-Hungary; the army, foreign affairs and finance were common, and the kingdom governed its own domestic affairs «under its revived constitution». Source: [EBSCO Research Starters, «Austrian Ausgleich»](https://ebsco.com/research-starters/politics-and-government/austrian-ausgleich)
- **confirmed** Budapest was created on 17 November 1873 by uniting Pest, Buda and Óbuda: «1873. november 17-én megszületett az ország új fővárosa: Budapest». Source: [We Love Budapest, Fürdős Zsanett, 17 November 2022](https://welovebudapest.com/cikk/2022/11/17/budapest-hogyan-jott-letre-budapest/). The same date and the 1872 law are confirmed from the Budapest City Archives journal in the `millennium-budapest` factcheck.
- **confirmed** The Fővárosi Közmunkák Tanácsa (Board of Public Works) was set up by the government in 1870. Source: [We Love Budapest, Fürdős Zsanett, 9 July 2025](https://welovebudapest.com/cikk/2025/07/09/fovarosi-kozmunkak-tanacsa-andrassy-ut-nagykorut-budapest/)
- **corrected** The Grand Boulevard (Nagykörút): plans were sought in an international competition in 1871 and the Board of Public Works drew up the final plan in 1872; the first boulevard houses were built on József körút in 1872-1873; the boulevard was opened on the Pest side only in 1896, and its building-up took ten more years. The plan's "1871-1896" is the span from competition to opening, not the construction. The source says «opened in 1896 on the Pest side»; the Nagykörút lies wholly in Pest, so the text says only that it was opened in 1896. Source: [Tóth Enikő, «The historicist architecture of the Grand Boulevard in Budapest and its urbanistic significance», Architektúra & Urbanizmus 58 (2024) 3-4](https://architektura-urbanizmus.sk/2025/03/19/the-historicist-architecture-of-the-grand-boulevard-in-budapest-and-its-urbanistic-significance/)
- **unverified** The bounds of the Reform Era (sources give 1825-1848 or 1830-1848) and Pest's role as its intellectual centre: only search snippets were seen, no study was opened. The text says "в первой половине XIX века" and gives no bounds.

The timeline stands in the last stop, `corvin-negyed`, after the closing paragraph. Each item comes from a `confirmed` or `corrected` claim of this file: the Context block above or the stop sections below.

### Images

Every image was checked on 8 December 2026 on its own Wikimedia Commons file page, read through the Commons `imageinfo`/`extmetadata` API: license, author or donor, date and description. Fortepan photos were checked through their Commons copies, which carry the Fortepan ID, donor, year and license; so `source_url` is the Commons file page and `download_url` the Commons original, and `archive` and `attribution` still name Fortepan and the donor. Photos from the Budapest City Archives (BFL) carry the attribution the archive asks for, `Fortepan / Budapest Főváros Levéltára`, and the date of their archive description (`A felvétel 1871-1882 között készült`), not the placeholder year 1900 that Commons shows for them. A license is the one the Commons page states. Commons answered HTTP 429 to repeated downloads of originals on the check date, so for 13 files `download_url` is the Commons 1920 px thumbnail (960 px for `images/mikszath-ter-2021.jpg`, whose original is 1227 px wide) instead of the original; the build publishes at most 1600 px. Each downloaded file was checked visually against its description. Hungaricana, OSZK and Europeana were not needed: every stop has a licensed image on Commons. No stop is in `image_exempt`.

Licenses outside the `NOTICE.md` table (CC0, CC BY 2.0, CC BY-SA 2.0, CC BY-SA 2.5) were not used, so `NOTICE.md` is unchanged. The guide holds 30 images, the upper end of the plan's 20-30.

The cover is `images/festetics-palace-c1897.jpg`: the Festetics palace stands for the first plot of the quarter (see `pollack-mihaly-ter`), and its landscape format leaves room for the long title on the A5 cover; the squarer museum photos overflowed the cover page.

The then-and-now pairs are `compare` galleries, the older image first: the National Theatre in 1956 and its demolition in 1965 (`blaha-lujza-ter`); the Corvin Áruház with its 1926 façade in 1964 and under the aluminium cladding in 2014 (`blaha-lujza-ter`); the old House of Representatives in 1871-1882 and the Parliament on the Danube in 2015 (`brody-sandor-utca`); the Festetics palace in 1895-1899 and beside the burnt-out Radio in 1956 (`pollack-mihaly-ter`); the Corvin mozi in 1940 and after the 1956 fighting (`corvin-negyed`).

## new-york-palace

Дворец «Нью-Йорк»

### Claims

- **confirmed** The New York Café is at Erzsébet körút 9-11, 1073 Budapest - [New York Café](https://www.newyorkcafe.hu/en/), opened 8 December 2026.
- **confirmed** Café hours, checked 8 December 2026: Monday-Wednesday 7:00-24:00, Thursday-Sunday 7:00-1:00; one part of the page omits Sunday, so the hours are rechecked before publishing - [New York Café](https://www.newyorkcafe.hu/en/).
- **confirmed** Walk-ins are taken 7:00-18:00; after 18:00 booking is recommended, online only; there is no compulsory dress code - [New York Café](https://www.newyorkcafe.hu/en/), opened 8 December 2026.
- **unverified** Whether a visitor may step in to look at the hall without ordering: the page welcomes guests "even if only for a coffee" and allows photography, but states no policy for non-guests.
- **confirmed** The palace was built for the New York Life Insurance Company, an American insurer, and is named after it; Alajos Hauszmann designed it with Flóris Korb and Kálmán Giergl; it is a four-storey neo-Renaissance building with eclectic, baroque and Art Nouveau motifs. Sources: [We Love Budapest, 4 March 2022](https://welovebudapest.com/cikk/2022/03/04/hotelek-es-szallasok-new-york-te-kavehaz-te-felvilagnyi-varos-az-anantara-new-york-palace-a-szazadfordulo-hangulataval-es-modern-luxussal-var) (sponsored article), [We Love Budapest, Bartha Dorka, 9 June 2020](https://welovebudapest.com/en/article/2020/06/09/the-glittering-history-of-the-world-s-most-beautiful-coffeehouse-budapest-s-new-york-cafe-1)
- **confirmed** The café opened in 1894. Building years differ: 1891-1894 in [Tóth Enikő, Architektúra & Urbanizmus 2024](https://architektura-urbanizmus.sk/2025/03/19/the-historicist-architecture-of-the-grand-boulevard-in-budapest-and-its-urbanistic-significance/), 1891-95 in [We Love Budapest, 9 June 2020](https://welovebudapest.com/en/article/2020/06/09/the-glittering-history-of-the-world-s-most-beautiful-coffeehouse-budapest-s-new-york-cafe-1). The text gives only the opening year, 1894.
- **confirmed** Writers who sat in the café include Dezső Kosztolányi, Ferenc Molnár, Sándor Márai and Jenő Heltai; the painter Pál Szinyei Merse was a regular. Source: [We Love Budapest, 9 June 2020](https://welovebudapest.com/en/article/2020/06/09/the-glittering-history-of-the-world-s-most-beautiful-coffeehouse-budapest-s-new-york-cafe-1)
- **legend** Ferenc Molnár and friends threw the café's key into the Danube so that it would never close. The source itself says «some believe that it never happened, or that it happened later with different participants». Source: [We Love Budapest, 9 June 2020](https://welovebudapest.com/en/article/2020/06/09/the-glittering-history-of-the-world-s-most-beautiful-coffeehouse-budapest-s-new-york-cafe-1)
- **confirmed** The café closed in 1947; a sports shop and the IBUSZ travel agency moved into its rooms; in the 1950s it reopened as the Hungária café. After 1989 the Boscolo group bought the building; the hotel and the restored café opened in 2006. Source: [We Love Budapest, 9 June 2020](https://welovebudapest.com/en/article/2020/06/09/the-glittering-history-of-the-world-s-most-beautiful-coffeehouse-budapest-s-new-york-cafe-1)
- **confirmed** The café closed for a long time in 1990; the Anantara group has run the hotel since 2020. Source: [We Love Budapest, 4 March 2022](https://welovebudapest.com/cikk/2022/03/04/hotelek-es-szallasok-new-york-te-kavehaz-te-felvilagnyi-varos-az-anantara-new-york-palace-a-szazadfordulo-hangulataval-es-modern-luxussal-var) (sponsored article)
- **unverified** That the Nyugat journal had its editorial office in the café: only a search snippet said so; no opened page confirms it. The text does not say it.

### Image candidates

- [Erzsébet (Lenin) körút 11., New York palota. Fortepan 15280](https://commons.wikimedia.org/wiki/File:Erzs%C3%A9bet_(Lenin)_k%C3%B6r%C3%BAt_11.,_New_York_palota._Fortepan_15280.jpg) - used as `images/new-york-palace-1956.jpg`.
- [New York Palace épülete. - Erzsébetváros, Erzsébet körút 9-11](https://commons.wikimedia.org/wiki/File:New_York_Palace_%C3%A9p%C3%BClete._-_Erzs%C3%A9betv%C3%A1ros,_Erzs%C3%A9bet_k%C3%B6r%C3%BAt_9-11.JPG) - used as `images/new-york-palace-2016.jpg`.
- [Budapest VII. Erzsébet (Lenin) körút 11., New York palota. -Fortepan 102947](https://commons.wikimedia.org/wiki/File:Budapest_VII._Erzs%C3%A9bet_(Lenin)_k%C3%B6r%C3%BAt_11.,_New_York_palota._-Fortepan_102947.jpg) - not used: one historical view is enough; the 1956 photo shows the palace damaged in the fighting.
- [Erzsébet körút 9-11, 2013 Budapest (94) (13229418873)](https://commons.wikimedia.org/wiki/File:Erzs%C3%A9bet_k%C3%B6r%C3%BAt_9-11,_2013_Budapest_(94)_(13229418873).jpg) - not used: CC BY-SA 2.0 is not listed in `NOTICE.md`, and the 2016 photo shows the façade whole.

### Images

- `images/new-york-palace-1956.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Erzs%C3%A9bet_(Lenin)_k%C3%B6r%C3%BAt_11.,_New_York_palota._Fortepan_15280.jpg), 1956, Pesti Srác, CC BY-SA 3.0
- `images/new-york-palace-2016.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:New_York_Palace_%C3%A9p%C3%BClete._-_Erzs%C3%A9betv%C3%A1ros,_Erzs%C3%A9bet_k%C3%B6r%C3%BAt_9-11.JPG), 2016, Globetrotter19, CC BY-SA 3.0

## blaha-lujza-ter

Площадь Луизы Блахи

### Claims

- **confirmed** Blaha Lujza tér is a station of metro line M2, between Astoria and Keleti pályaudvar - [UrbanRail.Net: Budapest M2](https://urbanrail.net/eu/hu/budapest/budapest-line2.htm), opened 8 December 2026.
- **confirmed** BKK names Blaha Lujza tér among the main hubs of the night network - [BKK: night transport](https://bkk.hu/en/travel-information/night-transport/), opened 8 December 2026.
- **confirmed** The Corvin Áruház building stands at Blaha Lujza tér 1-2 - [OpenStreetMap way 261801166](https://www.openstreetmap.org/way/261801166), opened 8 December 2026.
- **confirmed** The square had no name until 1920; on the proposal of its chairman Géza Polónyi, the Board of Public Works named it after Lujza Blaha, then 70; the name was published in the Fővárosi Közlöny on 23 January 1920 and the signs went up in March, on her name day. Locals long kept calling the square EMKE, after the EMKE café opened here in 1894; EMKE is the Erdélyi Magyar Közművelődési Egyesület, founded in Transylvania in 1885. Source: [We Love Budapest, Wágner Gábor, 20 January 2020](https://welovebudapest.com/cikk/2020/01/20/ki-kicsoda-epp-100-evvel-ezelott-kapta-a-nevet-a-blaha-lujza-ter-na-de-ki-volt-emke/)
- **confirmed** Lujza Blaha became a member of the Népszínház in 1875; the press and her contemporaries called her «a Nemzet Csalogánya» (the nation's nightingale), but who first gave her the name cannot be reconstructed; she died on 18 January 1926 and her coffin was carried from the foyer of the National Theatre, then on this square, to the Kerepesi cemetery. Source: [Telex, Ághassi Attila, 20 January 2026](https://telex.hu/eszkombajn/2026/01/20/blaha-lujza-szaz-evvel-ezelotti-temetese)
- **confirmed** The Népszínház (People's Theatre) on the square was built in 1874-1875; it was the National Theatre from 1908 to 1964 and was demolished in 1965 for the metro. Source: [Tóth Enikő, Architektúra & Urbanizmus 2024](https://architektura-urbanizmus.sk/2025/03/19/the-historicist-architecture-of-the-grand-boulevard-in-budapest-and-its-urbanistic-significance/)
- **confirmed** The National Theatre moved here in 1908, after the fire authority closed its old house by the Astoria; it was meant to stay until a new theatre was built, which never happened. The demolition began with a blast on 15 March 1965; the largest blast was on 28 March and the last wall remains went on 23 April. Source: [Origo, Vági Barbara, 16 March 2025](https://www.origo.hu/kultura/2025/03/hatvan-eve-eppen-marcius-15-en-robbantottak-fel-a-nemzeti-szinhazat)
- **disputed** Why the theatre was demolished. The official reason was that the metro works needed the site; experts and newspapers called the metro a pretext, since it could have been built without the demolition, and many suspected that the word "nemzeti" irritated the leadership, above all the cultural chief György Aczél. The same article dates the decision both to 1964 and to four years before 1965. The text gives both views and no year of the decision. Source: [Origo, 16 March 2025](https://www.origo.hu/kultura/2025/03/hatvan-eve-eppen-marcius-15-en-robbantottak-fel-a-nemzeti-szinhazat)
- **confirmed** The Corvin Áruház opened in 1926; Zoltán Reiss designed its façade; it had Hungary's first escalator. Sources: [We Love Budapest, Fürdős Zsanett, 9 June 2023](https://welovebudapest.com/cikk/2023/06/09/latnivalok-es-kultura-corvin-aruhaz-tortenete), [We Love Budapest, 19 October 2023](https://welovebudapest.com/cikk/2023/10/19/latnivalok-es-kultura-corvin-aruhaz-corvin-palace-megnyitott-blaha-lujza-ter/)
- **confirmed** The aluminium cladding went on during the metro-era rebuilding of the square, because stone cladding would have cost too much; it was put on in 1967 and hid the façade for about 50 years. Sources: [We Love Budapest, 9 June 2023](https://welovebudapest.com/cikk/2023/06/09/latnivalok-es-kultura-corvin-aruhaz-tortenete), [Telex, Molnár Réka, 8 March 2021](https://telex.hu/kult/2021/03/08/corvin-lekerult-a-lepel-homlokzat). Search snippets also gave 1966; no opened page says 1966, so the text says "в конце 1960-х".
- **confirmed** The cladding was taken off; in February 2021 the façade was still under a tarpaulin, and its restoration began that month. The building reopened in October 2023 as Corvin Palace, with shops on the lower floors; offices and an art gallery were still being finished. Sources: [Telex, 8 March 2021](https://telex.hu/kult/2021/03/08/corvin-lekerult-a-lepel-homlokzat), [We Love Budapest, 19 October 2023](https://welovebudapest.com/cikk/2023/10/19/latnivalok-es-kultura-corvin-aruhaz-corvin-palace-megnyitott-blaha-lujza-ter/)

### Image candidates

- [Blaha Lujza tér, Nemzeti Színház (1956) Fortepan 13708](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Nemzeti_Sz%C3%ADnh%C3%A1z_(1956)_Fortepan_13708.jpg) - used as `images/national-theatre-1956.jpg`.
- [Blaha Lujza tér, a Nemzeti Színház bontása. Fortepan 7035](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_a_Nemzeti_Sz%C3%ADnh%C3%A1z_bont%C3%A1sa._Fortepan_7035.jpg) - used as `images/national-theatre-demolition-1965.jpg`.
- [Blaha Lujza tér, Corvin Áruház. Fortepan 100853](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Corvin_%C3%81ruh%C3%A1z._Fortepan_100853.jpg) - used as `images/corvin-store-1964.jpg`.
- [CorvinAruhaz](https://commons.wikimedia.org/wiki/File:CorvinAruhaz.JPG) - used as `images/corvin-store-2014.jpg`.
- [Budapest, Blaha Lujza tér, Corvin Áruház, 7](https://commons.wikimedia.org/wiki/File:Budapest,_Blaha_Lujza_t%C3%A9r,_Corvin_%C3%81ruh%C3%A1z,_7.jpg) - used as `images/corvin-store-2023.jpg`.
- [Blaha Lujza tér, Nemzeti Színház. Fortepan 936](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Nemzeti_Sz%C3%ADnh%C3%A1z._Fortepan_936.jpg) - not used: shows only the theatre's corner entrance.
- [Blaha Lujza tér, Nemzeti Színház. Fortepan 24](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Nemzeti_Sz%C3%ADnh%C3%A1z._Fortepan_24.jpg) - not used: dated only "before 23 April 1965", so it cannot be ordered against the 1965 demolition photo.
- [Budapest VIII., Blaha Lujza tér, a Nemzeti Színház bontása](https://commons.wikimedia.org/wiki/File:Budapest_VIII.,_Blaha_Lujza_t%C3%A9r,_a_Nemzeti_Sz%C3%ADnh%C3%A1z_bont%C3%A1sa.jpg) - not used: 1049 px wide, unknown author; Fortepan 7035 shows the demolition larger.
- [Blaha Lujza tér, Corvin Áruház (Budapesti Nagyáruház). Fortepan 91460](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Corvin_%C3%81ruh%C3%A1z_(Budapesti_Nagy%C3%A1ruh%C3%A1z)._Fortepan_91460.jpg) - not used: the 1964 photo shows the same uncovered façade with the Corvin sign.
- [Blaha Lujza tér, Corvin Áruház (Budapesti Nagyáruház). Fortepan 937](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Corvin_%C3%81ruh%C3%A1z_(Budapesti_Nagy%C3%A1ruh%C3%A1z)._Fortepan_937.jpg) - not used: same 1951 view as Fortepan 91460.
- [Blaha Lujza tér, Corvin Áruház. Fortepan 10889](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Corvin_%C3%81ruh%C3%A1z._Fortepan_10889.jpg) - not used: a close-up of sale stalls; the cladding shows only at the top edge.
- [Blaha Lujza tér, Corvin Áruház. Fortepan 10950](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Corvin_%C3%81ruh%C3%A1z._Fortepan_10950.jpg) - not used: a car and sale stalls fill the frame; the cladding shows only at the top edge.
- [Blaha Lujza tér, Corvin Áruház. Fortepan 10883](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Corvin_%C3%81ruh%C3%A1z._Fortepan_10883.jpg) - not used: a crowd at the sale stalls, no façade.
- [Blaha Lujza tér, Corvin Áruház. Fortepan 89714](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Corvin_%C3%81ruh%C3%A1z._Fortepan_89714.jpg) - not used: shop windows and stalls, no façade.
- [Blaha Lujza tér, Corvin Áruház. Fortepan 89877](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Corvin_%C3%81ruh%C3%A1z._Fortepan_89877.jpg) - not used: a passer-by at the shop windows, no façade.
- [Corvin Áruház at Blaha Lujza tér at night, Budapest (2026)](https://commons.wikimedia.org/wiki/File:Corvin_%C3%81ruh%C3%A1z_at_Blaha_Lujza_t%C3%A9r_at_night,_Budapest_(2026).jpg) - not used: one present-day photo is enough; the 2023 daylight photo shows the restored façade more clearly.

### Images

- `images/national-theatre-1956.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Nemzeti_Sz%C3%ADnh%C3%A1z_(1956)_Fortepan_13708.jpg), 1956, Nagy József, CC BY-SA 3.0
- `images/national-theatre-demolition-1965.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_a_Nemzeti_Sz%C3%ADnh%C3%A1z_bont%C3%A1sa._Fortepan_7035.jpg), 1965, Gesztesi Albert, CC BY-SA 3.0
- `images/corvin-store-1964.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blaha_Lujza_t%C3%A9r,_Corvin_%C3%81ruh%C3%A1z._Fortepan_100853.jpg), 1964, Dobóczi Zsolt, CC BY-SA 3.0
- `images/corvin-store-2014.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CorvinAruhaz.JPG), 2014, Illustratedjc, CC BY-SA 3.0
- `images/corvin-store-2023.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Budapest,_Blaha_Lujza_t%C3%A9r,_Corvin_%C3%81ruh%C3%A1z,_7.jpg), 2023, Random photos 1989, CC BY-SA 4.0

## gutenberg-otthon

Дом Гутенберга

### Claims

- **confirmed** The Gutenberg-otthon is at Gutenberg tér 4, VIII district - [OpenStreetMap relation 3438703](https://www.openstreetmap.org/relation/3438703), opened 8 December 2026.
- **confirmed** The house was built for the Budapest printers' and type-founders' association (Budapesti Könyvnyomdászok és Betűöntők Közös Egylete, founded 1876); the brothers József and László Vágó won its design competition; Flóris Korb, Samu Pecz and Ödön Lechner advised the association; it opened in 1907. Source: [We Love Budapest, Wágner Gábor, 17 April 2024](https://welovebudapest.com/cikk/2024/04/17/latnivalok-es-kultura-nyomdaszok-az-orvosok-ellen-es-a-labszobrokat-gyujto-lovag-pasa-a-gutenberg-ter-tortenete/)
- **confirmed** It held 38 rented flats on four floors, the association's offices, a lecture and reading hall, a library, a café and restaurant, a courtyard theatre, a dance hall on the top floor and a bowling alley in the basement. It survived the wars, the siege and nationalisation; 1970s works removed its sculptures, the Kernstok frescoes and the original lifts. The square has been named after Gutenberg since 1946. Source: [We Love Budapest, 17 April 2024](https://welovebudapest.com/cikk/2024/04/17/latnivalok-es-kultura-nyomdaszok-az-orvosok-ellen-es-a-labszobrokat-gyujto-lovag-pasa-a-gutenberg-ter-tortenete/)

### Image candidates

- [Vágó testvérek Gutenberg Otthon](https://commons.wikimedia.org/wiki/File:V%C3%A1g%C3%B3_testv%C3%A9rek_Gutenberg_Otthon.jpg) - used as `images/gutenberg-otthon-1908.jpg`.
- [Gutenberg-otthon, szecessziós díszítés, 2018 Józsefváros](https://commons.wikimedia.org/wiki/File:Gutenberg-otthon,_szecesszi%C3%B3s_d%C3%ADsz%C3%ADt%C3%A9s,_2018_J%C3%B3zsefv%C3%A1ros.jpg) - used as `images/gutenberg-otthon-2018.jpg`.
- [The Gutenberg Otthon, designed by József and László Vágó, and built in 1906](https://commons.wikimedia.org/wiki/File:The_Gutenberg_Otthon,_designed_by_J%C3%B3zsef_and_L%C3%A1szl%C3%B3_V%C3%A1g%C3%B3,_and_built_in_1906.jpg) - not used: the same 1908 photo from A Ház, uploaded under CC BY-SA 3.0; the public domain copy is used, and the title's 1906 conflicts with the 1907 opening in the claims.
- [Gutenberg-otthon 01](https://commons.wikimedia.org/wiki/File:Gutenberg-otthon_01.jpg) - not used: 640 x 480 px.
- [Budapest - Gutenberg-otthon (38452032702)](https://commons.wikimedia.org/wiki/File:Budapest_-_Gutenberg-otthon_(38452032702).jpg) - not used: CC BY 2.0 is not listed in `NOTICE.md`.

### Images

- `images/gutenberg-otthon-1908.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:V%C3%A1g%C3%B3_testv%C3%A9rek_Gutenberg_Otthon.jpg), 1908, Public domain
- `images/gutenberg-otthon-2018.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gutenberg-otthon,_szecesszi%C3%B3s_d%C3%ADsz%C3%ADt%C3%A9s,_2018_J%C3%B3zsefv%C3%A1ros.jpg), 2018, Globetrotter19, CC BY-SA 3.0

## brody-sandor-utca

Улица Броди Шандора: старый парламент

### Claims

- **confirmed** The Italian Cultural Institute is at Bródy Sándor utca 8, 1088 Budapest - [Istituto Italiano di Cultura Budapest](https://iicbudapest.esteri.it/en/), opened 8 December 2026.
- **unverified** Opening hours and visitor access of the building outside events: the institute's page gives neither, so the stop is seen from the street.
- **confirmed** In 1861 the Diet decided to build only a temporary House of Representatives; it was begun in 1865 to Miklós Ybl's design in Főherceg Sándor utca (today Bródy Sándor utca). Source: [Telex, Péli-Koroknai Gergely, 3 April 2022](https://telex.hu/eszkombajn/2022/04/03/parlament-orszaghaz-orszaggyules-tervezes-steindl-imre)
- **confirmed** The building was put up in 1865 for the Chamber of Deputies, and the Hungarian parliament sat there until 1902. Source: [Istituto Italiano di Cultura Budapest: la sede](https://iicbudapest.esteri.it/en/chi-siamo/la-sede/)
- **confirmed** The neo-Renaissance building was finished in five months in 1865; the first session was delayed by damp walls and poor acoustics. Source: [We Love Budapest, Fürdős Zsanett, 17 August 2021](https://welovebudapest.com/en/article/2021/08/17/sights-culture-hidden-budapest-the-secrets-of-brody-sandor-utca-oldest-street-in-the-palace-quarter/)
- **unverified** Franz Joseph set the short deadline on purpose, hoping the building would fail: only the We Love Budapest article of 17 August 2021 says so, and no other opened source confirms it. The text tells it as that magazine's claim and adds that nothing else confirms it; it does not state it as fact.
- **confirmed** 1902 move: the House of Representatives moved to the new Parliament on the Danube and held its first session there on 8 October 1902; its architect Imre Steindl had died on 31 August 1902. Sources: [Országgyűlés: Az Országház tér-idő (timeline), entry of 8 October 1902](https://www.parlament.hu/web/orszaghaz/ter-ido), opened 8 December 2026; [Origo, Etédi Alexa, 8 October 2026](https://www.origo.hu/eletmod/2026/10/orszaghaz-titkok-legendak)
- **confirmed** For the millennium of 1896 the Diet wanted a commemorative session in the new building, and the building schedule was changed for it; but only the main entrance, the grand staircase and the dome hall were ready, so the planned ceremonial session was not held there. Sources: [Országgyűlés: tér-idő, entry of 5 May 1894](https://www.parlament.hu/web/orszaghaz/ter-ido); [Budapest City Archives, Garami Erika, «Levéltári egyperces 2025/35. Az Országház épülete», 7 October 2025](https://bparchiv.hu/leveltari-egyperces-2025-35-az-orszaghaz-epulete/)
- **confirmed** Later uses: in the early 1900s exhibitions and fairs; in 1919, under the Hungarian Soviet Republic, the military council met here; from 1920 a cinema; for some years the statistics office. By a deed of gift of 3 February 1942 the building became Italian state property; the Italian Cultural Institute moved in and was inaugurated here on 23 June 1943. Source: [Istituto Italiano di Cultura Budapest: la sede](https://iicbudapest.esteri.it/en/chi-siamo/la-sede/)
- **unverified** The debates held in the building (for example on the Compromise laws of 1867): no opened source names them. The text says only that the House of Representatives of the dual monarchy sat here from 1867 to 1902.
- **confirmed** The radio's "studio palace", designed by Gedeon Gerlóczy, was built in Sándor főherceg utca (today Bródy Sándor utca) and inaugurated on 25 October 1928; regular broadcasting had begun in 1925 from a building on Rákóczi út. In 1969 an office block was inserted between the Esterházy and Károlyi palaces on Pollack Mihály tér. The article's lead says «Hamarosan elbontják a Magyar Rádió korábbi épületeit» (the former Radio buildings will soon be demolished); it is later than the December 2023 report under `pollack-mihaly-ter` that the permits were withdrawn, and the text gives both, in that order, with no outcome. Source: [Telex, Patakfalvi Dóra, 6 October 2024](https://telex.hu/foto/2024/10/06/magyar-radio-tortenete-radiomusor-fortepan)
- **confirmed** 23 October 1956: the crowd reached the radio building about 6 p.m. and wanted the students' sixteen points read on air; the first shots were fired about 9 p.m.; by dawn the building was in the attackers' hands, and the demands were not broadcast from it; the following days' programmes went out from a studio in the Parliament. Sources: [Telex, 6 October 2024](https://telex.hu/foto/2024/10/06/magyar-radio-tortenete-radiomusor-fortepan), [Eduline, Gál Luca, 22 October 2024](https://eduline.hu/campus-life/20241022_1956os-forradalom-oktober-23-esemenyei)
- **unverified** Who fired the first shot at the radio: Eduline says the ÁVH fired into the crowd; Telex names no shooter; a search snippet spoke of circumstances unclear to this day. The text says the shooting began about 9 p.m. and does not name who fired first.

### Image candidates

- [Bródy Sándor (Főherceg Sándor) utca 8., a régi Képviselőház épülete (ma Olasz Kultúrintézet) előtérben a Fortepan - Budapest Főváros Levéltára. Levéltári jelzet- HU.BFL.XV.19.d.1.05.006 Fortepan 82060](https://commons.wikimedia.org/wiki/File:Br%C3%B3dy_S%C3%A1ndor_(F%C5%91herceg_S%C3%A1ndor)_utca_8.,_a_r%C3%A9gi_K%C3%A9pvisel%C5%91h%C3%A1z_%C3%A9p%C3%BClete_(ma_Olasz_Kult%C3%BArint%C3%A9zet)_el%C5%91t%C3%A9rben_a_Fortepan_-_Budapest_F%C5%91v%C3%A1ros_Lev%C3%A9lt%C3%A1ra._Lev%C3%A9lt%C3%A1ri_jelzet-_HU.BFL.XV.19.d.1.05.006_Fortepan_82060.jpg) - used as `images/house-of-representatives-c1875.jpg`.
- [HUN-2015-Budapest-Hungarian Parliament (Budapest) 2015-02](https://commons.wikimedia.org/wiki/File:HUN-2015-Budapest-Hungarian_Parliament_(Budapest)_2015-02.jpg) - used as `images/parliament-2015.jpg`.
- [Former House of Representatives (Miklos Ybl, 1867), 2016 Palotanegyed](https://commons.wikimedia.org/wiki/File:Former_House_of_Representatives_(Miklos_Ybl,_1867),_2016_Palotanegyed.jpg) - used as `images/italian-institute-2016.jpg`.
- [Bródy Sándor utca 8., a régi Képviselőház épülete (ma Olasz Kultúrintézet). - Budapest, Fortepan 82535](https://commons.wikimedia.org/wiki/File:Br%C3%B3dy_S%C3%A1ndor_utca_8.,_a_r%C3%A9gi_K%C3%A9pvisel%C5%91h%C3%A1z_%C3%A9p%C3%BClete_(ma_Olasz_Kult%C3%BArint%C3%A9zet)._-_Budapest,_Fortepan_82535.jpg) - not used: dated only "before 1897"; the 1871-1882 view is used.
- [Múzeumkert, a Belvederei Apollo szobor. Háttérben a Bródy Sándor (Főherceg Sándor) utcában a Képviselőház épülete (ma Olasz Kultúrintézet). A felvétel 1894-ben készült. Fortepan 93401](https://commons.wikimedia.org/wiki/File:M%C3%BAzeumkert,_a_Belvederei_Apollo_szobor._H%C3%A1tt%C3%A9rben_a_Br%C3%B3dy_S%C3%A1ndor_(F%C5%91herceg_S%C3%A1ndor)_utc%C3%A1ban_a_K%C3%A9pvisel%C5%91h%C3%A1z_%C3%A9p%C3%BClete_(ma_Olasz_Kult%C3%BArint%C3%A9zet)._A_felv%C3%A9tel_1894-ben_k%C3%A9sz%C3%BClt._Fortepan_93401.jpg) - not used: the house is only in the background behind a statue.
- [Sándor utcai képviselőház](https://commons.wikimedia.org/wiki/File:S%C3%A1ndor_utcai_k%C3%A9pvisel%C5%91h%C3%A1z.jpg) - not used: 448 px wide.
- [Bródy Sándor utca 5-7., Magyar Rádió. Fortepan 24571](https://commons.wikimedia.org/wiki/File:Br%C3%B3dy_S%C3%A1ndor_utca_5-7.,_Magyar_R%C3%A1di%C3%B3._Fortepan_24571.jpg) - not used: the 1956 Radio ruin is shown at `pollack-mihaly-ter`, next to the Festetics palace.
- [Hungarian Parliament Building 2023-9](https://commons.wikimedia.org/wiki/File:Hungarian_Parliament_Building_2023-9.jpg) - not used: CC0 is not listed in `NOTICE.md`; the 2015 photo is used.

### Images

- `images/house-of-representatives-c1875.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Br%C3%B3dy_S%C3%A1ndor_(F%C5%91herceg_S%C3%A1ndor)_utca_8.,_a_r%C3%A9gi_K%C3%A9pvisel%C5%91h%C3%A1z_%C3%A9p%C3%BClete_(ma_Olasz_Kult%C3%BArint%C3%A9zet)_el%C5%91t%C3%A9rben_a_Fortepan_-_Budapest_F%C5%91v%C3%A1ros_Lev%C3%A9lt%C3%A1ra._Lev%C3%A9lt%C3%A1ri_jelzet-_HU.BFL.XV.19.d.1.05.006_Fortepan_82060.jpg), 1871-1882, Public domain
- `images/parliament-2015.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:HUN-2015-Budapest-Hungarian_Parliament_(Budapest)_2015-02.jpg), 2015, Godot13, CC BY-SA 4.0
- `images/italian-institute-2016.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Former_House_of_Representatives_(Miklos_Ybl,_1867),_2016_Palotanegyed.jpg), 2016, Globetrotter19, CC BY-SA 3.0

## national-museum

Национальный музей

### Claims

- **confirmed** The Hungarian National Museum is at Múzeum körút 14-16, 1088 Budapest - [MNM: visitor information](https://mnm.hu/en/visitor-information), opened 8 December 2026.
- **confirmed** Museum hours, checked 8 December 2026: Tuesday-Sunday 10:00-18:00, closed on Monday; the ticket office closes at 17:00, the exhibitions from 17:30 - [MNM: visitor information](https://mnm.hu/en/visitor-information).
- **confirmed** The Museum Garden is open every day 5:30-21:00, checked 8 December 2026 - [MNM: opening hours](https://mnm.hu/en/node/645).
- **confirmed** On 25 November 1802 Count Ferenc Széchényi decided to donate his collections; the Diet provided for the museum by Act VIII of 1808; Mihály Pollack designed the building, built in 1837-1847; the pediment sculpture by Rafael Monti shows Pannonia with allegorical figures. Source: [MNM: Founding of the museum](https://mnm.hu/en/about-museum)
- **confirmed** On 15 March 1848 the square in front of the museum became one of the revolution's best-remembered sites. Source: [MNM: Founding of the museum](https://mnm.hu/en/about-museum)
- **legend** Petőfi recited the Nemzeti dal on the museum steps. He recited it four times that day - in the Pilvax, to students at the university, on Egyetem tér and at the Landerer printing house - but not on the steps; at the museum rally he made a speech. The story spread from Imre Vahot's memoirs of the 1880s. The historian Tamás Katona said in 2008 that the plaque on the steps lacks one word: «nem». Sources: [Index, Somkuti Bálint, 15 March 2021](https://index.hu/techtud/2021/03/15/tenyek-tevhitek-1848-marcius-15/), [Index, interview with Katona Tamás, 14 March 2008](https://index.hu/kultur/klassz/katona0314)
- **confirmed** The upper house met in the museum's ceremonial hall during the first representative Diet of 1848; the House of Representatives met in the museum in 1861 and 1865-1866; the upper house sat in the museum from 1867 until 1902. Source: [MNM: Founding of the museum](https://mnm.hu/en/about-museum)
- **corrected** 1902 move: the upper house left the museum later in 1902, after the House of Representatives had moved, not in 1896. The museum gives 1867-1902 for the upper house in its hall. On 8 October 1902, when the House of Representatives first sat in the new Parliament, the upper house «még régi helyén, a Nemzeti Múzeumban ülésezett» (Múlt-kor). The Parliament's timeline dates its upper house chamber 22 December 1902, but that entry describes the room, not a session. The Budapest City Archives say the planned 1896 ceremonial session in the new building was not held, as only the dome hall and the staircase were ready. The Italian Cultural Institute's «until 1896» is therefore corrected to 1902. The day of the upper house's last session in the museum was not found on an opened page: Körmöczi Katalin's study in Folia historica 23/1 (Hungaricana) returned 403, and the 22 December 1902 first session in the new building was seen only in a search summary. No opened source says where the upper house sat after it left the museum. The text says only that the upper house sat in the museum from 1867 to 1902 and left it in 1902, later than the House of Representatives; it names no day and does not say that the upper house moved to the Parliament on the Danube. Sources: [MNM: Founding of the museum](https://mnm.hu/en/about-museum); [Múlt-kor: «A képviselőház megtartja első ülését az új Országházban»](https://mult-kor.hu/cikk.php?id=18565), opened 8 December 2026; [Országgyűlés: tér-idő](https://www.parlament.hu/web/orszaghaz/ter-ido); [Budapest City Archives, 7 October 2025](https://bparchiv.hu/leveltari-egyperces-2025-35-az-orszaghaz-epulete/); the corrected claim: [Istituto Italiano di Cultura Budapest: la sede](https://iicbudapest.esteri.it/en/chi-siamo/la-sede/)
- **confirmed** The Arany János group in front of the main staircase is by Alajos Stróbl, unveiled in 1893; Albert Schickedanz designed the pedestal; Arany stands between Miklós Toldi and Piroska Rozgonyi from the Toldi trilogy, with a turul on a lyre below. It was restored in 2017-2018 and put back on 31 January 2018. Source: [MNM press release, 31 January 2018](https://mnm.hu/sites/default/files/pr_file/sajtoanyag_20180131_megujult_az_aranyszobor.docx)
- **confirmed** Lajos Kossuth died in Turin on 20 March 1894; his body lay in state in the National Museum; at the funeral on 1 April 1894 the start was delayed half an hour to clear the flowers from the museum steps; he was buried in the Kerepesi cemetery. Source: [We Love Budapest, Rácz Sarolta, 6 January 2025](https://welovebudapest.com/cikk/2025/01/06/budapest-kossuth-lajos-temetese-zavargas/)
- **unverified** Other statues in the Museum Garden and other lyings-in-state at the museum: the MNM garden page returned 404. The text names only the Arany group and Kossuth.

### Image candidates

- [Múzeum körút, Magyar Nemzeti Múzeum, 1879 körül - Budapest, Fortepan 82108](https://commons.wikimedia.org/wiki/File:M%C3%BAzeum_k%C3%B6r%C3%BAt,_Magyar_Nemzeti_M%C3%BAzeum,_1879_k%C3%B6r%C3%BCl_-_Budapest,_Fortepan_82108.jpg) - used as `images/national-museum-c1879.jpg`.
- [Múzeum körút, Magyar Nemzeti Múzeum Kossuth Lajos felravatalozásakor, 1894. április 1-én készült. Fortepan 82031](https://commons.wikimedia.org/wiki/File:M%C3%BAzeum_k%C3%B6r%C3%BAt,_Magyar_Nemzeti_M%C3%BAzeum_Kossuth_Lajos_felravataloz%C3%A1sakor,_1894._%C3%A1prilis_1-%C3%A9n_k%C3%A9sz%C3%BClt._Fortepan_82031.jpg) - used as `images/national-museum-kossuth-1894.jpg`.
- [Arany János szobor (Múzeumkert)](https://commons.wikimedia.org/wiki/File:Arany_J%C3%A1nos_szobor_(M%C3%BAzeumkert).jpg) - used as `images/arany-monument-2022.jpg`.
- [Múzeum körút a Nemzeti Múzeum előtt, 1894. április 1-én. Fortepan 82050](https://commons.wikimedia.org/wiki/File:M%C3%BAzeum_k%C3%B6r%C3%BAt_a_Nemzeti_M%C3%BAzeum_el%C5%91tt,_1894._%C3%A1prilis_1-%C3%A9n._Fortepan_82050.jpg) - not used: same day as Fortepan 82031, which shows the museum.
- [Budapest, Magyar Nemzeti Múzeum. - Fortepan 82309](https://commons.wikimedia.org/wiki/File:Budapest,_Magyar_Nemzeti_M%C3%BAzeum._-_Fortepan_82309.jpg) - not used: the c. 1879 Klösz view of the same façade is used.
- [Múzeum körút, Nemzeti Múzeum, szovjet páncélosok a Múzeumkertben. Fortepan 24585](https://commons.wikimedia.org/wiki/File:M%C3%BAzeum_k%C3%B6r%C3%BAt,_Nemzeti_M%C3%BAzeum,_szovjet_p%C3%A1nc%C3%A9losok_a_M%C3%BAzeumkertben._Fortepan_24585.jpg) - not used: the text does not tell 1956 at the museum.

### Images

- `images/national-museum-c1879.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:M%C3%BAzeum_k%C3%B6r%C3%BAt,_Magyar_Nemzeti_M%C3%BAzeum,_1879_k%C3%B6r%C3%BCl_-_Budapest,_Fortepan_82108.jpg), c. 1879, Klösz György, Public domain
- `images/national-museum-kossuth-1894.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:M%C3%BAzeum_k%C3%B6r%C3%BAt,_Magyar_Nemzeti_M%C3%BAzeum_Kossuth_Lajos_felravataloz%C3%A1sakor,_1894._%C3%A1prilis_1-%C3%A9n_k%C3%A9sz%C3%BClt._Fortepan_82031.jpg), 1894, Public domain
- `images/arany-monument-2022.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Arany_J%C3%A1nos_szobor_(M%C3%BAzeumkert).jpg), 2022, Sir Morosus, CC BY-SA 4.0

## pollack-mihaly-ter

Площадь Михая Поллака

### Claims

- **confirmed** The Festetics palace stands at Pollack Mihály tér 3, the Esterházy palace at No. 8 and the Károlyi palace at No. 10 - [OpenStreetMap way 105951080](https://www.openstreetmap.org/way/105951080), [way 106080686](https://www.openstreetmap.org/way/106080686), [way 106080682](https://www.openstreetmap.org/way/106080682), opened 8 December 2026.
- **confirmed** The quarter is bounded by Múzeum körút, Rákóczi út, the Nagykörút and Üllői út; it was called «Mágnásfertály» or «Palotanegyed» after the aristocrats who moved in, and it grew fast after the National Museum, the National Riding Hall and the old House of Representatives were built - [We Love Budapest: secrets of the Palotanegyed](https://welovebudapest.com/toplista/2014/10/30/a-palotanegyed-titkai-bebarangoltuk-jozsefvaros-fouri-palotait/), opened 8 December 2026. Journalism; the claims below come from academic work.
- **confirmed** Why here: town palaces served a seasonal stay. Aristocratic families spent part of the year, mostly the autumn and winter months, in town; social life then centred on the ball season; the men also handled business and politics there. Most town palaces of the period were built between 1860 and 1890, and the first area where they clustered from the Compromise on was the magnate or palace quarter in the streets round the National Museum. Source: [Óhidy Viktor, «Főúri lakáskultúra Magyarországon a dualizmus időszakában», PhD dissertation, ELTE, 2007, pp. 22, 37-38](https://doktori.btk.elte.hu/hist/ohidy/dissz_ohidy.pdf)
- **confirmed** Why here: the Diet in Pest. The Diet of 1861 brought the magnates from their country houses into Pest («A nagyurak elhagyták vidéki kastélyaikat, s bejöttek a fókuszba politikát hallani és csinálni», Mikszáth, quoted there). The 1861 Diet and the constitutional era after the Compromise led other magnates to move in; most of those who built here after Festetics and Károlyi - Imre Degenfeld, Pál Esterházy, János Zichy - were figures of the new political life and built behind the museum because the political centre was here. Pál Esterházy, elected a deputy in 1869, bought his plot to be close to the political centre. Source: [Dubniczky Zsolt, «A pesti mágnásnegyed kialakulása», PhD dissertation, ELTE, 2012, pp. 61, 94, 123](https://doktori.btk.elte.hu/hist/dubniczkyzsolt/diss.pdf)
- **confirmed** Why here: large free plots. In the early 1860s the old Inner City was built up, with small plots and narrow streets, and Lipótváros was largely built up too; only behind the National Museum, close to the centre, lay plots large enough for a palace, and the aristocracy did not have to pull down existing big houses to build. In 1838 Palatine Joseph refused to cut plot 944 behind the museum into ten house plots, so that houses worthy of the museum would stand round it; in 1863 the city engineers cited his order when they split the next plot into five large parts instead of seven. Source: [Dubniczky 2012, pp. 62-64](https://doktori.btk.elte.hu/hist/dubniczkyzsolt/diss.pdf)
- **confirmed** Why here: the museum and its neighbours as a focal point. After the 1838 flood the Palatine had Ötpacsirta utca widened behind the museum: that widening is today's Pollack Mihály tér. When the National Riding Hall was finished behind the museum in 1858, its builder Count Antal Szapáry urged the magnates to build round it. Dubniczky calls the National Museum the starter and later driver of the changes in the townscape here. Source: [Dubniczky 2012, pp. 65, 94, 243](https://doktori.btk.elte.hu/hist/dubniczkyzsolt/diss.pdf)
- **corrected** Why here: the Grand Boulevard was not a reason. The quarter's first plot purchase, by György Festetics, is dated 14 February 1862, and his palace was finished in 1865, years before the boulevard competition of 1871 (see the Context block). The plan's hypothesis is dropped. Sources: [Dubniczky 2012, pp. 94-96](https://doktori.btk.elte.hu/hist/dubniczkyzsolt/diss.pdf), [Tóth Enikő, Architektúra & Urbanizmus 2024](https://architektura-urbanizmus.sk/2025/03/19/the-historicist-architecture-of-the-grand-boulevard-in-budapest-and-its-urbanistic-significance/)
- **confirmed** Count György Festetics bought the corner plot of Főherceg Sándor utca and Ötpacsirta utca on 14 February 1862 (Dubniczky calls the date the symbolic birth of the quarter); Miklós Ybl designed the palace; it was finished in 1865 and declared fit to live in from 1 June 1865. Count Lajos Károlyi bought the other corner plot ten days later, on 24 February 1862; Ybl designed his palace too; Lajos died in 1863 and his son Alajos, a diplomat, finished it; it was declared fit to use at the turn of 1870-1871. Source: [Dubniczky 2012, pp. 94-98](https://doktori.btk.elte.hu/hist/dubniczkyzsolt/diss.pdf)
- **corrected** The Esterházy palace was designed by Antal Baumgarten, not by Ybl: Count Pál Esterházy asked for the building permit in February 1871, and the palace was finished in 1873; critics said its bulk broke the harmony of Ybl's row. In 1874 Ötpacsirta utca was renamed Esterházy utca after it. Telex calls both the Esterházy and the Károlyi palace Ybl's work; the archival study is followed. Sources: [Dubniczky 2012, pp. 122-125](https://doktori.btk.elte.hu/hist/dubniczkyzsolt/diss.pdf), the corrected claim: [Telex, 6 October 2024](https://telex.hu/foto/2024/10/06/magyar-radio-tortenete-radiomusor-fortepan)
- **confirmed** The Festetics family kept its palace until Tasziló Festetics died in 1933; later the state bought it; for a long time it housed scientific and educational institutions and fell into disrepair; it was damaged in 1956; in 2001 the government gave it to the Andrássy Gyula German-language University, and its restoration was finished in 2003. Source: [We Love Budapest, Nagy Zsófia, 20 February 2023](https://welovebudapest.com/cikk/2023/02/20/latnivalok-es-kultura-budapest-pollack-mihaly-ter-festetics-palota-tortenete/)
- **confirmed** After 1945: the Hungarian Radio used the Esterházy and Károlyi palaces. The Esterházy palace held the Radio Cabaret, concerts, the Marble Hall, offices and technical departments; the Károlyi palace held the Radio Museum, the archive, the advertising office and IT. In 1969 the Radio put an office block between the two palaces; a bunker studio was built under it in 1952. Sources: [444, Haszán Zoltán, 13 December 2013](https://444.hu/2013/12/13/romettermet-csinalnanak-a-radio-regi-epuletebol), [Telex, 6 October 2024](https://telex.hu/foto/2024/10/06/magyar-radio-tortenete-radiomusor-fortepan)
- **confirmed** After 1945: the communist regime drew up plans to demolish the district wholesale, which were not carried out; most buildings survived, but the period left the quarter dilapidated and shabby, and after 1989 Józsefváros had a name as the poorest Pest district. Source: [XpatLoop, Mark Higgie, 14 April 2021](https://xpatloop.com/channels/2021/03/the-rebirth-of-budapest-magnates-quarter.html). Journalism; the text gives it as the quarter's general decline, with no figures.
- **confirmed** Under a 2021 government decision the Pázmány Péter Catholic University is to receive the former Radio buildings on Pollack Mihály tér, including the Esterházy and the Károlyi palace; demolition permits for nine buildings were granted and then withdrawn by December 2023. Source: [Telex, Szántó-Nagy Bálint, 12 December 2023](https://telex.hu/belfold/2023/12/12/kozmeghallgatas-pazmany-peter-egyetem-campus-jozsefvaros-civilek-piko-andras). The plan is still moving: in October 2024 Telex again wrote that the buildings would soon be demolished (see `brody-sandor-utca`). The text gives the withdrawn permits, then the later report, and names no outcome.
- Why here, editorial note: no source lists four reasons. The four are the guide's grouping of the confirmed "Why here" claims above (Óhidy, Dubniczky), so the text says the sources point to several reasons and the guide picks out four.
- **unverified** In 1946 the president's office and Zoltán Tildy's family moved into «the Esterházy palace, Esterházy utca 40» and the family was moved out on 16 August 1948 ([Albert Zoltán Máté, Veritas évkönyv 2024, p. 361](https://real.mtak.hu/250357/1/AlbertZM_VERITAS_2024.pdf)). The address does not match Pollack Mihály tér 8 for certain: Esterházy utca also covered today's Puskin utca. The text does not say it.
- **unverified** That the aristocracy left the quarter because the Diet moved to the Danube in 1902: no opened source makes the link. The sources show only that palaces later passed to public bodies: the Wenckheim palace was bought by the city in 1927, between the wars; the Festetics palace by the state at a date the source does not give, after 1933. The text says "later" and gives no cause.

### Image candidates

- [Pollack Mihály tér 3., Festetics-palota. Balra a Bródy Sándor utca. - Budapest, Fortepan 83305](https://commons.wikimedia.org/wiki/File:Pollack_Mih%C3%A1ly_t%C3%A9r_3.,_Festetics-palota._Balra_a_Br%C3%B3dy_S%C3%A1ndor_utca._-_Budapest,_Fortepan_83305.jpg) - used as `images/festetics-palace-c1897.jpg`.
- [Bródy Sándor utca a Puskin utca irányából nézve, a romos épület (5-7.) a Magyar Rádió épülete, jobbra a Festetics palota. Fortepan 24451](https://commons.wikimedia.org/wiki/File:Br%C3%B3dy_S%C3%A1ndor_utca_a_Puskin_utca_ir%C3%A1ny%C3%A1b%C3%B3l_n%C3%A9zve,_a_romos_%C3%A9p%C3%BClet_(5-7.)_a_Magyar_R%C3%A1di%C3%B3_%C3%A9p%C3%BClete,_jobbra_a_Festetics_palota._Fortepan_24451.jpg) - used as `images/radio-festetics-1956.jpg`.
- [Pollack Mihály tér 10. (Eszterházy utca 40.) Károlyi-palota. A felvétel 1881 előtt készült. - Fortepan 82061](https://commons.wikimedia.org/wiki/File:Pollack_Mih%C3%A1ly_t%C3%A9r_10._(Eszterh%C3%A1zy_utca_40.)_K%C3%A1rolyi-palota._A_felv%C3%A9tel_1881_el%C5%91tt_k%C3%A9sz%C3%BClt._-_Fortepan_82061.jpg) - used as `images/karolyi-palace-pre1881.jpg`.
- [Budapest, Pollack Mihály tér 8. (Eszterházy utca 30.), Esterházy-palota, 1880-1890 között. - Fortepan 82087](https://commons.wikimedia.org/wiki/File:Budapest,_Pollack_Mih%C3%A1ly_t%C3%A9r_8._(Eszterh%C3%A1zy_utca_30.),_Esterh%C3%A1zy-palota,_1880-1890_k%C3%B6z%C3%B6tt._-_Fortepan_82087.jpg) - used as `images/esterhazy-palace-c1885.jpg`.
- [Buapest, Pollack Mihály tér 3. (Eszterházy utca 26.) Festetics-palota. Balra a Bródy Sándor (Főherceg Sándor) utca. - Fortepan 82066](https://commons.wikimedia.org/wiki/File:Buapest,_Pollack_Mih%C3%A1ly_t%C3%A9r_3._(Eszterh%C3%A1zy_utca_26.)_Festetics-palota._Balra_a_Br%C3%B3dy_S%C3%A1ndor_(F%C5%91herceg_S%C3%A1ndor)_utca._-_Fortepan_82066.jpg) - not used: the 1895-1899 view of the same corner is used.
- [Károlyi Alajos palotája a Pollack Mihály tér (Eszterházy utca) és a Múzeum utca sarkán. A felvétel 1894-ben készült. Fortepan 93407](https://commons.wikimedia.org/wiki/File:K%C3%A1rolyi_Alajos_palot%C3%A1ja_a_Pollack_Mih%C3%A1ly_t%C3%A9r_(Eszterh%C3%A1zy_utca)_%C3%A9s_a_M%C3%BAzeum_utca_sark%C3%A1n._A_felv%C3%A9tel_1894-ben_k%C3%A9sz%C3%BClt._Fortepan_93407.jpg) - not used: the pre-1881 view of the Károlyi palace is used.
- [The Károlyi Palota, Pollack Mihály tér, in 1881](https://commons.wikimedia.org/wiki/File:The_K%C3%A1rolyi_Palota,_Pollack_Mih%C3%A1ly_t%C3%A9r,_in_1881.jpg) - dropped: a 19th-century Klösz photo uploaded under CC BY-SA 4.0; the Fortepan copy is public domain.
- [Katonai járművek a Pollack Mihály téren egy emeleti lakás ablakából nézve, 1956. Fortepan 24582](https://commons.wikimedia.org/wiki/File:Katonai_j%C3%A1rm%C5%B1vek_a_Pollack_Mih%C3%A1ly_t%C3%A9ren_egy_emeleti_lak%C3%A1s_ablak%C3%A1b%C3%B3l_n%C3%A9zve,_1956._Fortepan_24582.jpg) - not used: the 1956 photo with the Radio ruin shows the damage next to the palace.
- [Pollack Mihály tér 10. Épül a Magyar Rádió székháza. Fortepan 56231](https://commons.wikimedia.org/wiki/File:Pollack_Mih%C3%A1ly_t%C3%A9r_10._%C3%89p%C3%BCl_a_Magyar_R%C3%A1di%C3%B3_sz%C3%A9kh%C3%A1za._Fortepan_56231.jpg) - not used: its Fortepan year 1967 does not match the 1969 office block of the claims.
- [Esterhazy Mansion, Pollack Square, 2016 Budapest](https://commons.wikimedia.org/wiki/File:Esterhazy_Mansion,_Pollack_Square,_2016_Budapest.jpg) - not used: the guide stays at 30 images; the historical view of the palace is used.

### Images

- `images/festetics-palace-c1897.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pollack_Mih%C3%A1ly_t%C3%A9r_3.,_Festetics-palota._Balra_a_Br%C3%B3dy_S%C3%A1ndor_utca._-_Budapest,_Fortepan_83305.jpg), 1895-1899, Public domain
- `images/radio-festetics-1956.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Br%C3%B3dy_S%C3%A1ndor_utca_a_Puskin_utca_ir%C3%A1ny%C3%A1b%C3%B3l_n%C3%A9zve,_a_romos_%C3%A9p%C3%BClet_(5-7.)_a_Magyar_R%C3%A1di%C3%B3_%C3%A9p%C3%BClete,_jobbra_a_Festetics_palota._Fortepan_24451.jpg), 1956, Nagy Gyula, CC BY-SA 3.0
- `images/karolyi-palace-pre1881.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pollack_Mih%C3%A1ly_t%C3%A9r_10._(Eszterh%C3%A1zy_utca_40.)_K%C3%A1rolyi-palota._A_felv%C3%A9tel_1881_el%C5%91tt_k%C3%A9sz%C3%BClt._-_Fortepan_82061.jpg), before 1881, Public domain
- `images/esterhazy-palace-c1885.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Budapest,_Pollack_Mih%C3%A1ly_t%C3%A9r_8._(Eszterh%C3%A1zy_utca_30.),_Esterh%C3%A1zy-palota,_1880-1890_k%C3%B6z%C3%B6tt._-_Fortepan_82087.jpg), 1880-1890, Public domain

## wenckheim-palace

Дворец Венкхейма

### Claims

- **confirmed** The Central Library of the Metropolitan Ervin Szabó Library is at Reviczky utca 1, 1088 Budapest; hours checked 8 December 2026: Monday-Friday 10:00-20:00, Saturday 10:00-16:00, closed on Sunday - [FSZEK: Central Library opening hours](https://fszek.hu/en/Entities/55/open).
- **confirmed** The library has run guided walks of the palace rooms in English, with pre-registration, including areas normally closed to the public - [FSZEK: Library in the Palace](https://fszek.hu/en/News/0801konyvtar-a-palotaban), opened 8 December 2026. The page is from 2022.
- **unverified** The current schedule of the palace walks, and whether they still run; the text tells them in the past tense and points to the library's site.
- **confirmed** Count Frigyes Wenckheim, a deputy and later a member of the upper house, bought the corner plot on 8 March 1881 and the next plot on 22 October 1883; Artúr Meinig, born in Saxony and settled in Hungary in 1883, designed the palace; the work took three years and the occupancy permit was issued on 17 May 1889. The plot narrows to a trapezium; Meinig put the main front at the corner, facing the square and Kálvin tér. Source: [Dubniczky 2012, pp. 157-160](https://doktori.btk.elte.hu/hist/dubniczkyzsolt/diss.pdf)
- **confirmed** The palace is mainly neo-Baroque with neo-Renaissance elements; the family kept it for about fifteen years after the owner's death; in 1927 the city bought it for the Municipal Library; the conversion took four years and the library opened in 1931; a reconstruction to Péter Hegedűs's plans began in 1998 and the complex was handed over on 12 September 2001. Source: [FSZEK: History of the palace](https://fszek.hu/en/kozponti/0801palota-tortenete), opened 8 December 2026.

### Image candidates

- [Szabó Ervin tér (ekkor névtelen), Wenckheim-palota. A felvétel 1894-ben készült. Fortepan 93404](https://commons.wikimedia.org/wiki/File:Szab%C3%B3_Ervin_t%C3%A9r_(ekkor_n%C3%A9vtelen),_Wenckheim-palota._A_felv%C3%A9tel_1894-ben_k%C3%A9sz%C3%BClt._Fortepan_93404.jpg) - used as `images/wenckheim-palace-1894.jpg`.
- [Budapest Wenckheim Palota](https://commons.wikimedia.org/wiki/File:Budapest_Wenckheim_Palota.jpg) - used as `images/wenckheim-palace-2012.jpg`.
- [Budapest VIII. Reviczky utca és Baross utca sarok, Wenckheim-palota (ma a Fővárosi Szabó Ervin Könyvtár). - Fortepan 82668](https://commons.wikimedia.org/wiki/File:Budapest_VIII._Reviczky_utca_%C3%A9s_Baross_utca_sarok,_Wenckheim-palota_(ma_a_F%C5%91v%C3%A1rosi_Szab%C3%B3_Ervin_K%C3%B6nyvt%C3%A1r)._-_Fortepan_82668.jpg) - not used: the older 1894 view is used.
- [Metropolitan Ervin Szabó Library (Wenckheim Palace), Budapest (33594809230)](https://commons.wikimedia.org/wiki/File:Metropolitan_Ervin_Szab%C3%B3_Library_(Wenckheim_Palace),_Budapest_(33594809230).jpg) - not used: CC BY 2.0 is not listed in `NOTICE.md`.
- [Wenckheim Palace, IMG 0168 - Hungary, Pest](https://commons.wikimedia.org/wiki/File:Wenckheim_Palace,_IMG_0168_-_Hungary,_Pest.jpg) - not used: CC BY-SA 2.5 is not listed in `NOTICE.md`.

### Images

- `images/wenckheim-palace-1894.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Szab%C3%B3_Ervin_t%C3%A9r_(ekkor_n%C3%A9vtelen),_Wenckheim-palota._A_felv%C3%A9tel_1894-ben_k%C3%A9sz%C3%BClt._Fortepan_93404.jpg), 1894, Kiss László, Public domain
- `images/wenckheim-palace-2012.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Budapest_Wenckheim_Palota.jpg), 2012, KovacsDaniel, CC BY-SA 3.0

## mikszath-kalman-ter

Площадь Кальмана Миксата

### Claims

- **confirmed** Mikszáth Kálmán tér is a pedestrian square in the Palotanegyed - [OpenStreetMap relation 18802516](https://www.openstreetmap.org/relation/18802516), opened 8 December 2026.
- **unverified** The cafés on the square and their evening hours: no official page was opened; the text names none.
- **confirmed** The square was not planned: after the 1838 flood the area was rebuilt in the later 19th century, and residents took over the space between the houses. It was first named in 1900, after the poet Gyula Reviczky, and renamed after Kálmán Mikszáth when he died in 1910; Mikszáth lived on the square in his last years. Cars were banned from it about the turn of the millennium. Source: [We Love Budapest, Wágner Gábor, 30 April 2023](https://welovebudapest.com/cikk/2023/04/30/latnivalok-es-kultura-szerzetes-noverek-irinyi-janos-gyufagyara-es-a-mediterran-milio-a-mikszath-ter/)
- **confirmed** János Irinyi founded Hungary's first match factory here in 1839; the Sacré Coeur nuns' Sophianum girls' school was in a house on the square from 1917 to 1948, and the nuns hid persecuted people during the siege. Source: [We Love Budapest, 30 April 2023](https://welovebudapest.com/cikk/2023/04/30/latnivalok-es-kultura-szerzetes-noverek-irinyi-janos-gyufagyara-es-a-mediterran-milio-a-mikszath-ter/)
- **unverified** The year of the Mikszáth statue by András Kocsis (made for the 50th anniversary of his death; a search snippet gave 1961) and the exact years Mikszáth lived at No. 1: the opened article gives neither clearly. The text names the statue and no year.

### Image candidates

- [Mikszáth Kálmán tér. Középen a díszkúton az Olvasó lány című szobor Kovács Ferenc 1954-ben készült alkotása. Fortepan 101150](https://commons.wikimedia.org/wiki/File:Miksz%C3%A1th_K%C3%A1lm%C3%A1n_t%C3%A9r._K%C3%B6z%C3%A9pen_a_d%C3%ADszk%C3%BAton_az_Olvas%C3%B3_l%C3%A1ny_c%C3%ADm%C5%B1_szobor_Kov%C3%A1cs_Ferenc_1954-ben_k%C3%A9sz%C3%BClt_alkot%C3%A1sa._Fortepan_101150.jpg) - used as `images/mikszath-ter-1961.jpg`.
- [Mikszáth Kálmán tér](https://commons.wikimedia.org/wiki/File:Miksz%C3%A1th_K%C3%A1lm%C3%A1n_t%C3%A9r.jpg) - used as `images/mikszath-ter-2021.jpg`.
- [Mikszáth Kálmán tér 4, 2018 Józsefváros](https://commons.wikimedia.org/wiki/File:Miksz%C3%A1th_K%C3%A1lm%C3%A1n_t%C3%A9r_4,_2018_J%C3%B3zsefv%C3%A1ros.jpg) - not used: it centres on the Mikszáth statue, which the text leaves out.

### Images

- `images/mikszath-ter-1961.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Miksz%C3%A1th_K%C3%A1lm%C3%A1n_t%C3%A9r._K%C3%B6z%C3%A9pen_a_d%C3%ADszk%C3%BAton_az_Olvas%C3%B3_l%C3%A1ny_c%C3%ADm%C5%B1_szobor_Kov%C3%A1cs_Ferenc_1954-ben_k%C3%A9sz%C3%BClt_alkot%C3%A1sa._Fortepan_101150.jpg), 1961, Zsivkov Anita - Koós Árpád, CC BY-SA 3.0
- `images/mikszath-ter-2021.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Miksz%C3%A1th_K%C3%A1lm%C3%A1n_t%C3%A9r.jpg), 2021, Backofbourke99, CC BY-SA 4.0

## lorinc-pap-ter

Площадь Лёринца Папа

### Claims

- **confirmed** The Jesuit Jézus Szíve church is at Mária utca 25, 1085 Budapest - [Jezsuita Jézus Szíve templom](https://jezusszive.jezsuita.hu/), opened 8 December 2026.
- **unverified** Opening hours of the church outside Masses: the parish page gives Advent Mass times and adoration from 12:00, but no general opening hours, so the stop is seen from the outside.
- **confirmed** József Kauser designed the church; the Jesuit house built together with it was finished in 1888-1890 and the church was consecrated on 27 April 1909; it is the central church of the Hungarian Jesuits; it suffered only minor damage in the Second World War; from 1950 to 1986 it served as a parish church, and the order got it back in 1989. Source: [Jezsuita Jézus Szíve templom: Történet](https://jezusszive.jezsuita.hu/bekoszonto/tortenet), opened 8 December 2026.
- **confirmed** Lőrinc pap tér lies outside the narrow magnates' quarter behind the museum, but aristocrats lived here too: the palace of Countess Lívia Zichy stood on the square. Source: [Dubniczky 2012, p. 10](https://doktori.btk.elte.hu/hist/dubniczkyzsolt/diss.pdf)
- **confirmed** The Zichy palace on Lőrinc pap tér is now a hotel and one of the district's restorations. Source: [XpatLoop, 14 April 2021](https://xpatloop.com/channels/2021/03/the-rebirth-of-budapest-magnates-quarter.html)
- **confirmed** In 2010 an EU-funded programme was to renew the district's buildings and public spaces by summer 2011, with decorative lighting on several palace façades. Source: [Pénzcentrum, 4 May 2010](https://www.penzcentrum.hu/otthon/20100504/milliardok-a-jozsefvarosi-palotakra-1023379). Whether the lighting was installed and still works is not checked; the evening note in the text says only what is seen on site.
- **unverified** The origin of the square's name (Lőrinc pap of the 1514 peasant war) and the date of the naming: no source was opened.

### Image candidates

- [Lőrinc pap tér - Mária utca sarok, Jézus Szíve templom. Fortepan 101130](https://commons.wikimedia.org/wiki/File:L%C5%91rinc_pap_t%C3%A9r_-_M%C3%A1ria_utca_sarok,_J%C3%A9zus_Sz%C3%ADve_templom._Fortepan_101130.jpg) - used as `images/jesuit-church-1910.jpg`.
- [Jezsuita épületegyüttes. Jézus Szíve templom és rendház. - Budapest VIII., Mária utca](https://commons.wikimedia.org/wiki/File:Jezsuita_%C3%A9p%C3%BCletegy%C3%BCttes._J%C3%A9zus_Sz%C3%ADve_templom_%C3%A9s_rendh%C3%A1z._-_Budapest_VIII.,_M%C3%A1ria_utca.JPG) - used as `images/jesuit-church-2015.jpg`.
- [Lőrinc pap tér - Mária utca sarok, Jézus Szíve templom. 1890 után. - Budapest, Fortepan 82441](https://commons.wikimedia.org/wiki/File:L%C5%91rinc_pap_t%C3%A9r_-_M%C3%A1ria_utca_sarok,_J%C3%A9zus_Sz%C3%ADve_templom._1890_ut%C3%A1n._-_Budapest,_Fortepan_82441.jpg) - not used: dated only "after 1890"; the 1910 view is used.
- [Zichy Palace3](https://commons.wikimedia.org/wiki/File:Zichy_Palace3.jpg) - dropped: 278 px wide, no date, and its description names Count Nándor Zichy as the builder, which the claims do not confirm.

### Images

- `images/jesuit-church-1910.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:L%C5%91rinc_pap_t%C3%A9r_-_M%C3%A1ria_utca_sarok,_J%C3%A9zus_Sz%C3%ADve_templom._Fortepan_101130.jpg), 1910, Kiss László, Public domain
- `images/jesuit-church-2015.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jezsuita_%C3%A9p%C3%BCletegy%C3%BCttes._J%C3%A9zus_Sz%C3%ADve_templom_%C3%A9s_rendh%C3%A1z._-_Budapest_VIII.,_M%C3%A1ria_utca.JPG), 2015, Globetrotter19, CC BY-SA 3.0

## corvin-negyed

Корвин-негед

### Claims

- **confirmed** The Corvin cinema opened on 21 November 1922; Emil Bauer designed it; it reopened after the 1956 damage on 12 September 1957 and as a six-screen multiplex in 1995 - [Corvin mozi: 100 years](https://corvinmozi.hu/100-eves-corvin-mozi-tortenete), opened 8 December 2026.
- **confirmed** Corvin-negyed is a station of metro line M3, between Kálvin tér and Semmelweis Klinikák - [UrbanRail.Net: Budapest M3](https://urbanrail.net/eu/hu/budapest/budapest-line3.htm), opened 8 December 2026.
- **confirmed** Bauer designed the cinema and the flats round it as one ensemble: the houses enclose the free-standing cinema in a horseshoe. The founders chose the name for the tradition of King Matthias Corvinus. The cinema came through the 1944-45 siege with little damage and reopened in 1947. Source: [Corvin mozi: 100 years](https://corvinmozi.hu/100-eves-corvin-mozi-tortenete)
- **confirmed** In 1956 the cinema and its surroundings were a central site of the fighting: the narrow passages made a strong position for the insurgent groups, the «corvinisták»; the cinema took heavy hits and stood empty until it was rebuilt; on 31 October the National Guard was formed in the Kilián barracks. Source: [Corvin mozi: 100 years](https://corvinmozi.hu/100-eves-corvin-mozi-tortenete)
- **confirmed** Colonel Pál Maléter first sent army tanks against the Corvin köz fighters to restore order at the Kilián barracks, then declared a ceasefire, took over the barracks and soon became Imre Nagy's defence minister; he was later executed. The Soviet second attack began at dawn on 4 November, and Corvin köz and the Kilián barracks were among the sites of the fighting. Source: [Telex, Kolozsi Ádám, 23 October 2020](https://telex.hu/techtud/2020/10/23/csapataink-harcban-allnak)
- **confirmed** The Corvin-Szigony programme (Corvin Sétány) began in 2003, after the city and the district agreed in 2002 to fund it together; it was conceived and run by Rév8, owned 60% by the district and 40% by the city; about 2700 new flats were planned. Source: [Index, Munk Veronika, 6 August 2010](https://index.hu/belfold/budapest/2010/08/06/magdolna-negyed)
- **confirmed** The first demolitions began in autumn 2005; the developer was Futureal; the Nokia office building, finished at the start of 2017, was one of the last parts. Source: [We Love Budapest, Bartha Dorka, 7 April 2020](https://welovebudapest.com/en/article/2020/04/07/budapest-s-brave-new-world-how-the-corvin-quarter-came-to-be-1)
- **unverified** When the Corvin köz fighting began (23 or 24 October 1956) and how many died there: only encyclopaedic summaries were seen. The text gives no start day.
- **unverified** How many residents the Corvin programme moved and how the regeneration is judged: no balanced source was opened beyond the two articles above. The text says the old houses were pulled down and new blocks built, and gives no judgement.

### Image candidates

- [Corvin (Kisfaludy) köz 1., Corvin mozi. A bejáratnál középen Simor Erzsi színésznő. Fortepan 10462](https://commons.wikimedia.org/wiki/File:Corvin_(Kisfaludy)_k%C3%B6z_1.,_Corvin_mozi._A_bej%C3%A1ratn%C3%A1l_k%C3%B6z%C3%A9pen_Simor_Erzsi_sz%C3%ADn%C3%A9szn%C5%91._Fortepan_10462.jpg) - used as `images/corvin-cinema-1940.jpg`.
- [Corvin (Kisfaludy) köz, Corvin mozi. Fortepan 24782](https://commons.wikimedia.org/wiki/File:Corvin_(Kisfaludy)_k%C3%B6z,_Corvin_mozi._Fortepan_24782.jpg) - used as `images/corvin-cinema-1956.jpg`.
- [Corvin köz, Üllői út, József körút kereszteződés, ISZU-152 rohamlöveg (1956) Fortepan 6412](https://commons.wikimedia.org/wiki/File:Corvin_k%C3%B6z,_%C3%9Cll%C5%91i_%C3%BAt,_J%C3%B3zsef_k%C3%B6r%C3%BAt_keresztez%C5%91d%C3%A9s,_ISZU-152_rohaml%C3%B6veg_(1956)_Fortepan_6412.jpg) - used as `images/corvin-isu152-1956.jpg`.
- [CorvinMozi](https://commons.wikimedia.org/wiki/File:CorvinMozi.JPG) - used as `images/corvin-cinema-2014.jpg`.
- [Corvin sétány 2018.07.04](https://commons.wikimedia.org/wiki/File:Corvin_s%C3%A9t%C3%A1ny_2018.07.04.jpg) - used as `images/corvin-setany-2018.jpg`.
- [Corvin (Kisfaludy) köz, Corvin mozi. Fortepan 74544](https://commons.wikimedia.org/wiki/File:Corvin_(Kisfaludy)_k%C3%B6z,_Corvin_mozi._Fortepan_74544.jpg) - not used: a 1967 view; the 1940, 1956 and 2014 views tell the story.
- [Corvin (Kisfaludy) köz a József körút felől a Corvin mozi felé nézve. Fortepan 76417](https://commons.wikimedia.org/wiki/File:Corvin_(Kisfaludy)_k%C3%B6z_a_J%C3%B3zsef_k%C3%B6r%C3%BAt_fel%C5%91l_a_Corvin_mozi_fel%C3%A9_n%C3%A9zve._Fortepan_76417.jpg) - not used: a 1990 view; the 2014 photo shows the cinema today.
- [Budapest, Corvin sétány, 2](https://commons.wikimedia.org/wiki/File:Budapest,_Corvin_s%C3%A9t%C3%A1ny,_2.jpg) - not used: CC0 is not listed in `NOTICE.md`; the 2018 photo is used.

### Images

- `images/corvin-cinema-1940.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Corvin_(Kisfaludy)_k%C3%B6z_1.,_Corvin_mozi._A_bej%C3%A1ratn%C3%A1l_k%C3%B6z%C3%A9pen_Simor_Erzsi_sz%C3%ADn%C3%A9szn%C5%91._Fortepan_10462.jpg), 1940, Public domain
- `images/corvin-cinema-1956.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Corvin_(Kisfaludy)_k%C3%B6z,_Corvin_mozi._Fortepan_24782.jpg), 1956, Nagy Gyula, CC BY-SA 3.0
- `images/corvin-isu152-1956.jpg` - [Fortepan via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Corvin_k%C3%B6z,_%C3%9Cll%C5%91i_%C3%BAt,_J%C3%B3zsef_k%C3%B6r%C3%BAt_keresztez%C5%91d%C3%A9s,_ISZU-152_rohaml%C3%B6veg_(1956)_Fortepan_6412.jpg), 1956, CC BY-SA 3.0
- `images/corvin-cinema-2014.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CorvinMozi.JPG), 2014, Illustratedjc, CC BY-SA 3.0
- `images/corvin-setany-2018.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Corvin_s%C3%A9t%C3%A1ny_2018.07.04.jpg), 2018, Vauia Rex, CC BY-SA 4.0

## practical

Практическая информация

### Claims

- **confirmed** Trams run all night on the Grand Boulevard - [BKK: travel options](https://bkk.hu/en/visiting-budapest/travel-options/), opened 8 December 2026.
- **confirmed** Tram 6 runs 24/7 - [BKK: night transport](https://bkk.hu/en/travel-information/night-transport/), opened 8 December 2026.
- **confirmed** Trams 4 and 6 run on the Grand Boulevard between their south Buda termini and Harminckettesek tere, with Blaha Lujza tér on the line; BKK recommends the M3 between Nyugati pályaudvar and Corvin-negyed during works - [BKK: changes to trams 4 and 6, July 2024](https://bkk.hu/hirek/2024/07/valtozik-a-4-es-es-a-6-os-villamosok-kozlekedese-julius-13-atol-szombattol.12924/), opened 8 December 2026. A works notice, not a timetable.
- **unverified** Tram stop names at both ends of the walk (Blaha Lujza tér and Corvin-negyed on trams 4 and 6): no current BKK timetable page was opened. The text says only that trams run along the Grand Boulevard, through Blaha Lujza tér, and names no tram stop at Corvin-negyed.
- **unverified** Public toilets on the route: none was confirmed from an official page. The New York Café and the National Museum (inside, during its hours) have toilets for their guests; not checked on a source.

The text of `practical` gives hours only in its list dated 8 December 2026. Its evening note rests on the route segments above: the `national-museum` stop is on Múzeum körút and its legs go by Múzeum körút and Bródy Sándor utca, outside the fence, so the walk does not need the Museum Garden after it closes. The façade lighting is told as planned in 2010 (`lorinc-pap-ter`), not as working.
