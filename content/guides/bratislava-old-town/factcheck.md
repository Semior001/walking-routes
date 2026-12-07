# Fact-check

Editorial note: this guide has no manuscript. The route, the practical facts and the coordinates below were checked on 7 December 2026. The historical claims of each stop were checked on 7 December 2026: every linked source was opened, and Source links lists whether it resolves and what it supports. Wikipedia was used only to find sources and is never the source of a claim; pages that failed to open (paywall, 403) are not cited. Each stop has one claim starting with "Связь с Будапештом" for its link to Budapest. Historical claims are in Russian, as the text is written from them; notes on corrections and disputes are in English.

Text check, 7 December 2026: the Russian text of `index.md` is written from the claims below only. Disputed claims are hedged in the text as their notes say, corrected claims follow the correction, and `unverified` claims are left out (the Jesuit church, the Holocaust memorial, the exact Čumil date, Beschorner, the Népszínház, the 1811 fire's cause, the cities on the zero-kilometre marker, the industrial history of the embankment). These links were reopened for the text and still support their claims: the cathedral's Veža and Korunovácia pages, TASR on Most SNP, on the coronations and on the Blue Church, Hunektár on the Primate's Palace, Fondation Napoléon, the UKB building history PDF (text extracted with pdf.js), SND history, Panorama.sk on Štúr Square, FWF on Engerau, MMB on Michael's Tower, Slovakia.travel on the coronation route, Structurae on the Reduta, Visit Bratislava on the Old Town Hall and Čumil, and IMM on its building. New details the text uses are added as claims in their sections.

Image check, 7 December 2026: images were searched on Wikimedia Commons, including the Fortepan photos mirrored there; the other archives of the plan were not searched. Each license was read from the Commons file page (extmetadata) or, for Fortepan photos, is Fortepan's CC BY-SA 3.0, kept even where a Commons mirror marks the photo public domain. Every downloaded file was checked visually against its caption. Stereo pairs (two frames side by side) were not used, because `task images` does not crop. Each stop lists its candidates under Image candidates and the files used under Images.

Each section below covers one `h2` of `index.md`, keyed by its heading id, in text order.
Claims list the checked statements with a status: `confirmed`, `corrected`, `legend`, `disputed` or `unverified`.

Route changes from the plan's hypothesis, decided on 7 December 2026:

- `city-walls` is merged into `cathedral`: the surviving walls run along the cathedral's west and north side, a separate stop a few metres away adds a heading and no walk.
- `university-library` moves before `michaels-gate` and `franciscan-church` after it. The library (Michalská 1 / Ventúrska) is between the cathedral and the gate, and the Franciscan square is east of the gate on the way to the Main Square. The hypothesis order (Franciscan church, gate, library, Main Square) walked the Michalská-Ventúrska axis twice.
- `primatial-palace` stays as an outside stop: the palace rooms open as a museum only on some days of the week, but the square, the facade and the courtyard are open. It has no `price`.
- The cathedral comes after the castle as planned.
- `blue-church` stays last; the walk sees its facade, as the interior opens only around the services.
- No stop was dropped.

Visit minutes and ticket prices:

- `castle` - `visit: 45` for the courtyards, terraces and the view; no `price`: the grounds are free and the museum is optional.
- `cathedral` - `visit: 30`; no `price`: the nave is free; the treasury and choir are paid extras, not on the route.
- `michaels-gate` - `visit: 30` and `price: 6` for the tower climb (adult ticket, EUR 6).
- `main-square` - `visit: 20`; no `price`: the Old Town Hall and its tower are optional.
- Other stops - outside visits of 5-10 minutes, free.
- All `visit` values are estimates: no official page gives a visit length.

Stop coordinates come from OpenStreetMap objects found with Nominatim on 7 December 2026, rounded to 4 decimals:

- `einsteinova` - node 1450703140 (bus stop Einsteinova, platform A, operators DPB, Slovak Lines, Blaguss Slovakia) - 48.1316, 17.1004
- `castle` - relation 22180338 (Bratislavský hrad, historic=castle) - 48.1426, 17.1005
- `cathedral` - relation 16609274 (Katedrála svätého Martina, Rudnayovo námestie) - 48.1420, 17.1049
- `university-library` - relation 6997583 (Univerzitná knižnica v Bratislave, Ventúrska) - 48.1442, 17.1052
- `michaels-gate` - way 39391573 (Michalská veža, Michalská 24) - 48.1451, 17.1068
- `franciscan-church` - way 38539540 (Kostol Zvestovania Pána, Františkánske námestie) - 48.1449, 17.1083
- `main-square` - relation 3433929 (Hlavné námestie, pedestrian area) - 48.1435, 17.1082
- `primatial-palace` - relation 189440 (Primaciálny palác, Primaciálne námestie 2) - 48.1437, 17.1096
- `theatre` - way 34571529 (Slovenské národné divadlo, historical building, Gorkého 2, on Hviezdoslavovo námestie) - 48.1424, 17.1102
- `danube-embankment` - way 198363273 (Rázusovo nábrežie) - 48.1399, 17.1095
- `blue-church` - way 39962221 (Kostol svätej Alžbety, Bezručova 2) - 48.1434, 17.1167

Segments between stops (front matter `next`):

- `einsteinova` -> `castle` - `mode: taxi`, `minutes: 10`, no `price` (a taxi fare is an estimate, not a ticket). OSRM car routing (router.project-osrm.org, 7 December 2026) gives 3.96 km and 6.3 minutes without traffic from the bus stop to the castle; 10 minutes adds the wait and the traffic over the bridge.
- All other legs are walked. Walk meters and paths come from `map.json` (`task map` run on 7 December 2026 on a temp dir with only this bundle, FOSSGIS foot router on OSM data); walk minutes add the climb per Naismith's rule (`ceil(m/75 + up/10)`), with `up` from the Open-Meteo elevation data. No leg has a minutes, `up` or `down` override.
- `castle` -> `cathedral` - 700 m, 0 m up, 49 m down in `map.json`: the real descent from the castle grounds to the cathedral. Sampled every 25 m along the same router path on 7 December 2026, EU-DEM 25 m gives 203 m at the castle, 158 m at the cathedral, 48 m down and 3 m up; SRTM 30 m gives 71 m down and 12 m up, noisier on the slope - [OpenTopoData eudem25m](https://www.opentopodata.org/datasets/eudem/), [OpenTopoData srtm30m](https://www.opentopodata.org/datasets/srtm/). The `map.json` value agrees with the finer EU-DEM grid, so it stays.
- The Old Town legs from `cathedral` to `blue-church` have 0 m up and 0 m down in `map.json`, so no flat leg needs an override. EU-DEM 25 m along `cathedral` -> `university-library` varies by 6 m and along `danube-embankment` -> `blue-church` by 9 m, below the 10 m hysteresis of `fetch-map.mjs`.

## einsteinova

### Claims

- **confirmed** Einsteinova is a bus stop in Petržalka at the corner of Einsteinova and Viedenská cesta; FlixBus lists "Bratislava (Einsteinova)" (Einsteinova/Viedenská cesta, 851 01 Bratislava) as a stop of the Bratislava-Budapest line - [FlixBus: Bratislava-Budapest](https://global.flixbus.com/bus-routes/bus-bratislava-budapest)
- **confirmed** In OSM the stop (platform A) is served by city lines 80, 88, 92, 192, 901 and N95; operators DPB, Slovak Lines and Blaguss Slovakia - [OSM node 1450703140](https://www.openstreetmap.org/node/1450703140)
- **unverified** The exact platform the Budapest coaches use. FlixBus says the ticket holds the current stop address; the guide uses platform A at the Viedenská cesta corner.
- **confirmed** `next: { mode: taxi, minutes: 10 }` - 3.96 km by car, 6.3 minutes without traffic - [OSRM route](https://router.project-osrm.org/route/v1/driving/17.1004,48.1316;17.1005,48.1426?overview=false)
- **confirmed** Немецкое название Петржалки - Engerau; от поселения Engerau и выросла позднейшая Петржалка - [slovensko.sk: Bratislava-Petržalka](https://www.slovensko.sk/sk/lokality/_d01be762-e56a-490b-bb0c-953926227d4a), [TASR: Ulicami Bratislavy - Petržalka](https://www.teraz.sk/publicistika/ulicami-bratislavy-podcast-petrzalka/904688-clanok.html)
- **corrected** Петржалка (тогда Engerau) вошла в Чехословакию 14 августа 1919 года; окончательно её отнёс к ЧСР Трианонский договор в июне 1920 года - [RSI (STVR): The largest housing estate in Central Europe](https://enrsi.stvr.sk/articles/topical-issue/322147/the-largest-housing-estate-in-central-europe-began-construction-50-years-ago), [slovensko.sk: Bratislava-Petržalka](https://www.slovensko.sk/sk/lokality/_d01be762-e56a-490b-bb0c-953926227d4a). Corrected: the brief's "1919/1920" is both - occupied and made part of the ČSR in August 1919, confirmed by the Trianon treaty in June 1920.
- **confirmed** В ноябре 1938 года Петржалка вместе с Девином была присоединена к нацистской Германии и снова стала Engerau - [slovensko.sk: Bratislava](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842), [TASR: Pred 50 rokmi sa začala výstavba](https://www.teraz.sk/bratislavsky-kraj/pred-50-rokmi-sa-zacala-vystavba-panel/704996-clanok.html), [Szita: Das Arbeitslager von Engerau 1944/45 (erinnern.at)](https://www.erinnern.at/themen/e_bibliothek/seminarbibliotheken-zentrale-seminare/abbild-und-reflexion/392_Szita%20Das%20Arbeitslager%20von%20Engerau.pdf/@@download/file/392_Szita%20Das%20Arbeitslager%20von%20Engerau.pdf)
- **confirmed** С декабря 1944 по конец марта 1945 года в Энгерау был трудовой лагерь для венгерских евреев: более 2000 человек рыли укрепления; около 400 погибли; при эвакуации 29 марта 1945 года охрана убила 102 человек в лазаретах, других - в пути на Бад-Дойч-Альтенбург - [FWF: Engerau project](https://www.fwf.ac.at/en/research-radar/10.55776/D3784), [Szita (erinnern.at)](https://www.erinnern.at/themen/e_bibliothek/seminarbibliotheken-zentrale-seminare/abbild-und-reflexion/392_Szita%20Das%20Arbeitslager%20von%20Engerau.pdf/@@download/file/392_Szita%20Das%20Arbeitslager%20von%20Engerau.pdf). Death tolls differ by source: FWF "approximate 400", other sources about 500 (not opened); the guide should say "сотни" or "около 400".
- **disputed** Петржалка стала частью Братиславы в 1946 году - [slovensko.sk: Bratislava-Petržalka](https://www.slovensko.sk/sk/lokality/_d01be762-e56a-490b-bb0c-953926227d4a), [TASR: Pred 50 rokmi](https://www.teraz.sk/bratislavsky-kraj/pred-50-rokmi-sa-zacala-vystavba-panel/704996-clanok.html). Disagreement: the Petržalka page and TASR give 1946 ("v roku 1946 sa oficiálne stala mestskou časťou Bratislavy"); the Bratislava city page on slovensko.sk and the TASR podcast give 1945. Safe text: "сразу после войны, официально в 1946 году".
- **confirmed** Панельный район начали строить 2 апреля 1973 года (закладной камень на Námestie hraničiarov); первый дом сдан 3 августа 1977 года; в 1985 году здесь было 34 000 квартир на 100 000 жителей; по переписи 2021 года - 114 000 жителей - [TASR: Pred 50 rokmi sa začala výstavba](https://www.teraz.sk/bratislavsky-kraj/pred-50-rokmi-sa-zacala-vystavba-panel/704996-clanok.html)
- **confirmed** Петржалка - крупнейший панельный жилой район Словакии и Центральной Европы - [RSI (STVR)](https://enrsi.stvr.sk/articles/topical-issue/322147/the-largest-housing-estate-in-central-europe-began-construction-50-years-ago), [TASR: Pred 50 rokmi](https://www.teraz.sk/bratislavsky-kraj/pred-50-rokmi-sa-zacala-vystavba-panel/704996-clanok.html). The slovensko.sk pages go further ("najväčším panelovým sídliskom na svete", "according to experts") - not used: a superlative without a source of its own.
- **confirmed** Связь с Будапештом: узники лагеря Энгерау - около 2000 еврейских мужчин, в большинстве из Будапешта; в конце ноября 1944 года нилашистское правительство выдало их команде Эйхмана, и после четырёх дней в вагонах они прибыли в Энгерау - [Szita (erinnern.at)](https://www.erinnern.at/themen/e_bibliothek/seminarbibliotheken-zentrale-seminare/abbild-und-reflexion/392_Szita%20Das%20Arbeitslager%20von%20Engerau.pdf/@@download/file/392_Szita%20Das%20Arbeitslager%20von%20Engerau.pdf)
- **unverified** The view of the castle across the Danube from Einsteinova: not a sourced claim; it is the author's own observation and needs no source.

### Source links

- slovensko.sk, Bratislava-Petržalka municipal page - resolves; supports Engerau as the origin of Petržalka, Trianon June 1920, autumn 1938 annexation to the Reich, 1946 joining Bratislava; does not mention the Engerau camp or 1919.
- slovensko.sk, Bratislava city page - resolves; supports November 1938 annexation of Petržalka and Devín; gives 1945 (not 1946) for joining Bratislava.
- TASR, Ulicami Bratislavy - Petržalka - resolves; supports the name Engerau; gives 1945 for joining Bratislava.
- TASR, Pred 50 rokmi sa začala výstavba panelového sídliska - resolves; supports 2 April 1973, 3 August 1977, 34,000 flats / 100,000 residents in 1985, 114,000 in 2021, largest in Central Europe, 1938 annexation, 1946.
- RSI (STVR), The largest housing estate in Central Europe began construction 50 years ago - resolves; supports 14 August 1919, largest housing estate in Slovakia and Central Europe.
- FWF research radar D3784 (Engerau) - resolves; supports December 1944 - March 1945, over 2000 Hungarian Jews, about 400 dead, evacuation killings, 5 trials 1945-1954, 21 defendants, 9 death sentences.
- Szita, "Das Arbeitslager von Engerau 1944/45" (Unsere Heimat 64/3, 1993, PDF on erinnern.at) - resolves (PDF, text extracted locally); supports 2000 men mostly from Budapest, handed to Eichmann's command end of November 1944, 102 killed on 29 March 1945, march to Bad Deutsch-Altenburg, 1938 annexation and renaming Engerau.

### Image candidates

- [Памятник Петёфи в Петржалке, 1970-е](https://commons.wikimedia.org/wiki/File:Pozsony_Petofi_szobor_Ligetfaluban.jpg) - CC BY-SA 3.0, matches the district but not used: the text does not mention the statue.
- Commons and the Fortepan photos mirrored on Commons hold no licensed image of the Engerau camp, the Einsteinova stop or the 1970s panel housing construction. The stop is in `image_exempt`.

## castle

### Claims

- **confirmed** `visit: 45`, no `price`: the castle grounds and gardens are free; only the museum is paid - [Visit Bratislava: Bratislava Castle](https://www.visitbratislava.com/places/bratislava-castle/)
- **unverified** `visit: 45` - an estimate for the courtyards, terraces and view; no official visit length.
- **confirmed** На месте замка в последние века до н. э. было кельтское укреплённое поселение (оппидум); кельты чеканили здесь монеты с надписями BIATEC и NONNOS - [Visit Bratislava: Bratislava Castle](https://www.visitbratislava.com/places/bratislava-castle/), [slovensko.sk: Bratislava](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842), [Medieval Heritage: Bratislava royal castle](https://medievalheritage.eu/en/main-page/heritage/slovakia/bratislava-royal-castle)
- **confirmed** Здесь проходила римская граница по Дунаю: римские военные посты стояли на замковом холме и в Девине, а лагерь Герулата - в нынешних Русовцах - [slovensko.sk: Bratislava](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842), [Medieval Heritage](https://medievalheritage.eu/en/main-page/heritage/slovakia/bratislava-royal-castle)
- **confirmed** В IX веке на холме было великоморавское городище с базиликой; её фундаменты показаны у замка - [Visit Bratislava: Bratislava Castle](https://www.visitbratislava.com/places/bratislava-castle/), [Slovakia Travel: Bratislava Castle](https://slovakia.travel/en/bratislava-castle), [Medieval Heritage](https://medievalheritage.eu/en/main-page/heritage/slovakia/bratislava-royal-castle)
- **confirmed** Первое письменное упоминание - 907 год, Brezalauspurc (Зальцбургские анналы), в связи с битвой в июле 907 года - [slovensko.sk: Bratislava](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842), [Medieval Heritage](https://medievalheritage.eu/en/main-page/heritage/slovakia/bratislava-royal-castle). Spelling varies by source (Brezlauspurch, Pressalauspruch); the identification of Brezalauspurc with Bratislava is accepted but debated in the literature (not checked further).
- **confirmed** Сигизмунд Люксембургский перестроил замок в готический четырёхугольный дворец: работы начаты в 1420-х годах (около 1421-1423) и шли до 1430-х - [Medieval Heritage](https://medievalheritage.eu/en/main-page/heritage/slovakia/bratislava-royal-castle), [Slovakia Travel](https://slovakia.travel/en/bratislava-castle), [slovensko.sk: Bratislava](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842). Medieval Heritage gives 1421-1437, Slovakia Travel "started in 1423".
- **confirmed** После Мохача (1526) и потери Буды османами (1541) Пресбург стал столицей Венгерского королевства: сейм объявил его временной столицей ещё в 1536 году; здесь заседали сеймы до 1848 года - [slovensko.sk: Bratislava](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842), [habsburger.net: Pressburg - capital in exile](https://www.habsburger.net/en/chapter/pressburg-capital-exile)
- **disputed** Святая корона Венгрии хранилась в угловой (юго-западной) башне замка с 1608 по 1784 год под охраной коронной стражи - [National Archives of Hungary via Google Arts & Culture](https://artsandculture.google.com/asset/sample-of-coronation-or-offertory-coins/ugFuxLlh_gOGIw), [slovensko.sk: Bratislava](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842), [Visit Bratislava: Bratislava Castle](https://www.visitbratislava.com/places/bratislava-castle/). Disagreement: the National Archives give 1608-1784; Visit Bratislava says "for over two centuries", which implies an earlier start (1552 is quoted on some sites, not opened); slovensko.sk says only "until the reign of Joseph II"; Medieval Heritage says "until 1790", which is wrong (the crown left for Vienna in 1784). Safe text: "почти два века, до 1784 года".
- **confirmed** При Марии Терезии, после 1760 года, замок перестроили в барочную резиденцию для её зятя Альберта Саксен-Тешенского, королевского наместника Венгрии - [Visit Bratislava: Bratislava Castle](https://www.visitbratislava.com/places/bratislava-castle/), [Medieval Heritage](https://medievalheritage.eu/en/main-page/heritage/slovakia/bratislava-royal-castle), [habsburger.net](https://www.habsburger.net/en/chapter/pressburg-capital-exile)
- **confirmed** 28 мая 1811 года пожар уничтожил главный дворец, соседний Терезианум и более 70 домов вокруг; руины стояли без ремонта около полутора веков - [TASR: Historický kalendár 28. máj](https://www.teraz.sk/historicky-kalendar/28-maj), [slovensko.sk: Bratislava](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842). The cause (soldiers garrisoned in the castle) is only in sources not opened (Spectator, SME behind a paywall redirect) - leave it out or say "по неосторожности солдат гарнизона" only after a check.
- **disputed** Замок восстановили в 1950-1960-х годах, работы закончены в 1968 году; проект - Альфред Пиффл, затем с 1958 года работы вёл Душан Мартинчек - [Slovakia Travel](https://slovakia.travel/en/bratislava-castle), [Medieval Heritage](https://medievalheritage.eu/en/main-page/heritage/slovakia/bratislava-royal-castle), [ALFA (STU): Dušan Martinček](https://alfa.stuba.sk/dusan-martincek-the-architect-of-the-castle/), [slovensko.sk: Bratislava](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842). Disagreement on the start: Medieval Heritage 1956-1968; search results also give 1953 and 1957 (not from opened pages). The end year 1968 is from Slovakia Travel. Safe text: "в 1950-1960-х, закончено в 1968 году". Visit Bratislava says the present look comes from a reconstruction "finished in 2011" - the later renovation, not the 1960s one.
- **confirmed** 3 сентября 1992 года в Рыцарском зале замка председатель Словацкого национального совета Иван Гашпарович и премьер Владимир Мечьяр подписали Конституцию Словакии, принятую 1 сентября 1992 года - [TASR: Pred 28 rokmi schválili poslanci SNR ústavu](https://www.teraz.sk/slovensko/pred-28-rokmi-schvalili-poslanci-sloven/490069-clanok.html). Some SITA articles call the 3 September act an initialing ("parafovanie"), not a signing (not opened).
- **corrected** Связь с Будапештом: в 1784 году Иосиф II перевёл Наместнический совет и Венгерскую палату из Пожони в Будайскую крепость; корону же в апреле 1784 года увезли не в Буду, а в Вену, и в Буду она прибыла только в феврале 1790 года - [Budavár (ABTK): A Capital City again](https://budavar.abtk.hu/en/the-history-of-the-site/the-history-of-buda-castle-after-1686.html?start=5), [Budavár (ABTK): The Liturgical Centre of the Nation](https://budavar.abtk.hu/en/the-history-of-the-site/the-history-of-buda-castle-after-1686.html?start=7), [Daily News Hungary: Holy Crown returned 230 years ago](https://dailynewshungary.com/anniversary-hungarian-holy-crown-returned-to-its-homeland-230-years-ago/), [habsburger.net](https://www.habsburger.net/en/chapter/pressburg-capital-exile). Corrected: the brief's "the crown moved to Buda 1784" is wrong; Vienna 1784, Buda 1790. The Buda arrival day differs (21 February in Daily News Hungary, 24 February in Budavár), so the text gives only the month. slovensko.sk dates the Lieutenancy Council's move to Buda 1781; the Budavár page gives 1784 - use 1784.
- **confirmed** Bratislava Castle grounds open 8:00-22:00; Museum of History open daily except Tuesday 10:00-18:00, last entry 17:00; Baroque garden in December 9:00-16:00; no December exceptions listed - [SNM: Opening hours](https://www.snm.sk/en/visit/opening-hours), [Visit Bratislava: Bratislava Castle](https://www.visitbratislava.com/places/bratislava-castle/)
- **confirmed** Museum of History adult ticket EUR 14, including the Treasury and the exhibition in the Northern Walls - [SNM: Admission fees](https://www.snm.sk/en/visit/admission-fees)

### Source links

- Visit Bratislava, Bratislava Castle - resolves; supports the Celtic settlement, the Great Moravian centre, crown jewels kept "for over two centuries", the Baroque residence for Albert of Saxe-Teschen; does not give 1811, 907 or Sigismund.
- Slovakia Travel, Bratislava Castle - resolves; supports the Great Moravian basilica, 907, Sigismund's Gothic castle from 1423, Maria Theresa's last alterations, the May 1811 fire, reconstruction finished 1968.
- slovensko.sk, Bratislava city page - resolves; supports Biatec/Nonnos coins, Roman stations on the castle hill and Gerulata, July 907 and Brezlauspurch, Sigismund's modernisation, the 1536 law, Diets until 1848, crown jewels kept until Joseph II, the late-May 1811 fire (palace, Tereziánum, 70 houses), the 1960s reconstruction, February 1919 name, 1939 seat of the Slovak State, 1 January 1993; gives 1781 for the Lieutenancy Council move.
- Medieval Heritage, Bratislava royal castle - resolves; supports Celts and Romans, 907 Pressalauspruch, Sigismund 1421-1437, capital after 1541, Maria Theresa after 1760, the 1811 fire, reconstruction 1956-1968; its "regalia until 1790" is wrong.
- habsburger.net, Pressburg - capital in exile - resolves; supports 1526, Buda lost in 1541, Pressburg as seat of offices and coronations, Albert of Saxe-Teschen, Joseph II returning the capital to Ofen (no year).
- National Archives of Hungary via Google Arts & Culture - resolves; supports the crown kept in the corner tower of Pressburg castle 1608-1784.
- TASR, Historický kalendár 28. máj - resolves; supports the 1811 castle fire, main palace, Tereziánum, over 70 houses.
- ALFA (STU), Dušan Martinček - the architect of the castle - resolves; supports the first phase in the 1950s-1960s, Martinček leading the works 1958-1976 after Piffl.
- TASR, Pred 28 rokmi schválili poslanci SNR ústavu - resolves; supports adoption on 1 September 1992 and signing on 3 September 1992 in the Knights' Hall by Gašparovič and Mečiar.
- Budavár (ABTK), A Capital City again - resolves; supports the 1784 move of the Lieutenancy Council and Royal Chamber from Pozsony to Buda castle.
- Budavár (ABTK), The Liturgical Centre of the Nation - resolves; supports Joseph II taking the crown to Vienna and its arrival in Buda on 24 February 1790; does not say where it was kept before.
- Daily News Hungary, Holy Crown returned 230 years ago - resolves; supports the crown kept in Bratislava, taken to Vienna in April 1784, arrival in Buda on 21 February (1790).

### Timeline claims

The claims for the `timeline` of the guide, from all stops, in date order. Each item repeats a stop claim and its source.

- **кельты** - на замковом холме кельтский оппидум, монеты BIATEC - [Visit Bratislava: Bratislava Castle](https://www.visitbratislava.com/places/bratislava-castle/)
- **907** - первое упоминание, Brezalauspurc, битва в июле 907 года - [Medieval Heritage](https://medievalheritage.eu/en/main-page/heritage/slovakia/bratislava-royal-castle)
- **1291** - городские права; собор встроен в городскую стену - [History Hit: St Martin's Cathedral](https://www.historyhit.com/locations/st-martins-cathedral/)
- **1297** - освящён францисканский костёл, старейшее сохранившееся сакральное здание Старого города - https://www.visitbratislava.com/wp-content/uploads/2024/04/DL_frantiskani_EN_sept2023.pdf
- **1452** - освящён готический собор Святого Мартина - https://dom.fara.sk/sk/katedrala/z-historie-katedraly
- **1536** - сейм объявил Пресбург временной столицей Венгерского королевства - [slovensko.sk](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842)
- **1563** - 8 сентября в соборе Святого Мартина коронован Максимилиан II, первый из пресбургских коронаций - https://dom.fara.sk/sk/katedrala/zo-zaujimavosti-katedraly/korunovacia
- **1572** - на Главной площади поставлен фонтан Максимилиана - https://sita.sk/bratislava-zacala-s-opravou-maximilianovej-fontany-na-hlavnom-namesti/
- **1741** - 25 июня коронована Мария Терезия, единственная правящая королева - https://www.teraz.sk/magazin/historia-od-korunovacie-karola-iii-z/635072-clanok.html
- **1758** - барочная перестройка Михайловской башни, её нынешний облик - https://mmb.sk/lokality/michalska-veza
- **1781** - закончен Примасовский дворец архитектора Мельхиора Хефеле - https://panorama.sk/en/guide/historical-attractions-of-old-bratislava/420
- **1784** - Иосиф II перевёл центральные ведомства из Пожони в Буду, корону увезли в Вену - [Budavár (ABTK)](https://budavar.abtk.hu/en/the-history-of-the-site/the-history-of-buda-castle-after-1686.html?start=5), [Daily News Hungary](https://dailynewshungary.com/anniversary-hungarian-holy-crown-returned-to-its-homeland-230-years-ago/)
- **1802** - Венгерский сейм переезжает во дворец Венгерской палаты (сегодня Университетская библиотека) - https://www.infolib.sk/files/infolib_of/SSK/UKB_dejiny_budov.pdf
- **1805** - 26 декабря в Пресбурге подписан мир между Францией и Австрией - https://www.napoleon.org/histoire-des-2-empires/articles/le-traite-de-paix-de-presbourg-26-decembre-1805/
- **1811** - 28 мая пожар уничтожил дворец Братиславского замка - [TASR: Historický kalendár 28. máj](https://www.teraz.sk/historicky-kalendar/28-maj)
- **1830** - 28 сентября последняя коронация в Пресбурге, Фердинанд V - https://www.teraz.sk/magazin/historia-od-korunovacie-karola-iii-z/635072-clanok.html
- **1848** - сейм принимает законы об отмене крепостного права; следующие сессии - в Пеште - https://net.jogtar.hu/ezer-ev-torveny?docid=84800004.TV
- **1886** - 22 сентября открыт Городской театр Фельнера и Гельмера - https://andreas-praefcke.de/carthalia/europe/sk_bratislava_narodnedivadlo.htm
- **1897** - открыт памятник Марии Терезии работы Фадруса (уничтожен в 1921) - https://panorama.sk/en/guide/bratislava-stur-square-story/201
- **1903** - город купил Примасовский дворец; найдены шпалеры из Мортлейка - https://gmb.sk/en/detail/english-tapestries
- **1913** - 11 октября освящён Голубой костёл Лехнера - https://www.teraz.sk/magazin/bratislavsky-modry-kostolik-vysvatil/746504-clanok.html
- **1919** - город вошёл в Чехословакию и получил имя Братислава; the day of the official name is disputed (February per slovensko.sk, March per Noviny.sk, OME-Lexikon and Tiroler Tageszeitung, see `danube-embankment`), so the timeline gives only the year - [slovensko.sk](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842), [Noviny.sk](https://www.noviny.sk/zaujimavosti/426126-nazov-hlavneho-mesta-bratislava-oslavuje-100-rokov-viete-ako-vznikol)
- **1939** - 14 марта сейм провозгласил независимость Словакии; Братислава - столица Словацкого государства - [slovensko.sk](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842)
- **1968** - закончено восстановление замка - [Slovakia Travel](https://slovakia.travel/en/bratislava-castle)
- **1972** - 26 августа открыт мост СНП; ради него снесена большая часть Подградья - [TASR: Most SNP](https://www.teraz.sk/slovensko/historia-bratislavsky-most-snp-sluz/277163-clanok.html)
- **1992** - 3 сентября в Рыцарском зале замка подписана Конституция Словакии - [TASR](https://www.teraz.sk/slovensko/pred-28-rokmi-schvalili-poslanci-sloven/490069-clanok.html)
- **1993** - 1 января Братислава стала столицей независимой Словакии - [slovensko.sk](https://www.slovensko.sk/sk/lokality/_a9a73232-f853-4d69-9b13-189650e28842)

### Image candidates

- [Сгоревший замок, гравюра Рохбока, 1864](https://commons.wikimedia.org/wiki/File:Bratislava_Castle,_mid-1800s.jpg) - used as `images/castle-1864.jpg`: the ruin after the 1811 fire.
- [Руины замка, восточная сторона, 1947](https://fortepan.hu/en/photos/?id=94073) - used as `images/castle-1947.jpg`. Metadata read from the Commons mirror (https://commons.wikimedia.org/wiki/File:Csehszlov%C3%A1kia,_Pozsony,_a_v%C3%A1r_keleti_oldala._Fortepan_94073.jpg).
- [Замок на реконструкции, южная сторона, 1961](https://fortepan.hu/en/photos/?id=32676) - used as `images/castle-1961.jpg`. The Commons mirror is named "Fortepan 23489", an older Fortepan id; its source link and the downloaded file are Fortepan 32676, checked visually.
- [Пожар замка 1811 года](https://commons.wikimedia.org/wiki/File:Bratislava_Castle_destroyed_by_fire,_1811.jpg) - matches but not used: small (945 px) and the 1864 engraving shows the same ruin.
- [Вид Пресбурга, Мериан, 1638](https://commons.wikimedia.org/wiki/File:Merian_-_View_of_Pozsony.jpg) - matches but not used: three images are enough for the stop.

### Images

- `images/castle-1864.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bratislava_Castle,_mid-1800s.jpg), 1864, Ludwig Rohbock, Public domain
- `images/castle-1947.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=94073), 1947, Romák Éva, CC BY-SA 3.0
- `images/castle-1961.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=32676), 1961, Gyöngyi, CC BY-SA 3.0

## cathedral

### Claims

- **confirmed** The main nave and the Chapel of St Anne are free; the sacristy, treasury, Canons' Chapel and choir are paid - [Visit Bratislava: St Martin's Cathedral](https://www.visitbratislava.com/places/st-martins-cathedral/)
- **unverified** `visit: 30` - an estimate; no official visit length.
- **confirmed** Новый готический храм освящён в 1452 году во имя Спасителя и святого Мартина; ему предшествовал романский костёл, построенный после 1273 года - [Dóm sv. Martina: Z histórie katedrály](https://dom.fara.sk/sk/katedrala/z-historie-katedraly), [History Hit: St Martin's Cathedral](https://www.historyhit.com/locations/st-martins-cathedral/)
- **confirmed** Храм был частью городских укреплений: после городских прав 1291 года его встроили в стену, башня служила оборонительной; самый длинный уцелевший участок стены идёт вдоль собора - [Visit Bratislava: St Martin's Cathedral](https://www.visitbratislava.com/places/st-martins-cathedral/), [History Hit: St Martin's Cathedral](https://www.historyhit.com/locations/st-martins-cathedral/), [Visit Bratislava: City walls](https://www.visitbratislava.com/sights-attractions/bratislava-city-walls-medieval-fortifications/)
- **confirmed** Каменные стены, ров и ворота окружали город с XIII века; во второй половине XVIII века по распоряжению Марии Терезии большую часть стен снесли - [Visit Bratislava: City walls](https://www.visitbratislava.com/sights-attractions/bratislava-city-walls-medieval-fortifications/)
- **confirmed** Коронационный храм Венгрии с 1563 по 1830 год; первым здесь короновали Максимилиана II 8 сентября 1563 года, последним - Фердинанда V 28 сентября 1830 года - [Dóm sv. Martina: Korunovácia](https://dom.fara.sk/sk/katedrala/zo-zaujimavosti-katedraly/korunovacia), [TASR](https://www.teraz.sk/magazin/historia-od-korunovacie-karola-iii-z/635072-clanok.html)
- **disputed** Число коронаций: сайт собора и Visit Bratislava - 11 королей и 8 королевских супруг; TASR и History Hit - 10 королей, одна правящая королева (Мария Терезия) и 7 супруг. The difference is whether Maria Theresa is counted among the "kings" and one consort more or less (19 vs 18 coronations); the text should say "одиннадцать монархов и семь-восемь королев-супруг" or avoid the number - [Dóm sv. Martina: Korunovácia](https://dom.fara.sk/sk/katedrala/zo-zaujimavosti-katedraly/korunovacia), [Visit Bratislava: royal coronations](https://www.visitbratislava.com/news/follow-the-footsteps-of-royal-coronations/), [TASR](https://www.teraz.sk/magazin/historia-od-korunovacie-karola-iii-z/635072-clanok.html), [History Hit: St Martin's Cathedral](https://www.historyhit.com/locations/st-martins-cathedral/)
- **confirmed** Мария Терезия - единственная правящая королева, коронованная в Братиславе, 25 июня 1741 года - [TASR](https://www.teraz.sk/magazin/historia-od-korunovacie-karola-iii-z/635072-clanok.html), [Dóm sv. Martina: Korunovácia](https://dom.fara.sk/sk/katedrala/zo-zaujimavosti-katedraly/korunovacia)
- **corrected** Позолоченная копия венгерской короны на шпиле на высоте 85 м: высота 164 см, лежит на подушке 50 × 120 см, вес 300 кг; первую корону поставили после того, как в 1760 году молния повредила башню, нынешнюю подняли в 1846 году (не в 1847, как пишут часто), снимали на реставрацию в 1905 и 2010 годах. The weight is not settled: the cathedral site and History Hit give 300 kg, while the Slovak Wikipedia and Slovak Spectator give 150 kg (Spectator could not be opened) - [Dóm sv. Martina: Veža](https://dom.fara.sk/sk/katedrala/zo-zaujimavosti-katedraly/veza), [History Hit: St Martin's Cathedral](https://www.historyhit.com/locations/st-martins-cathedral/)
- **confirmed** Неоготическая перестройка 1835-1846 годов заменила барочные фасады; архитектор Йозеф Липперт убрал из интерьера ренессансные и барочные элементы - [Dóm sv. Martina: Z histórie katedrály](https://dom.fara.sk/sk/katedrala/z-historie-katedraly)
- **confirmed** Город назывался по-немецки Pressburg, по-венгерски Pozsony, по-словацки Prešporok; имя Братислава официально введено в 1919 году (день спорен, см. `danube-embankment`); в 1910 году немцы (41,9 %) лишь немного опережали венгров (40,5 %) - [habsburger.net: Budapest and Pressburg](https://ww1.habsburger.net/en/chapters/metropolis-melting-pot-iii-budapest-and-pressburgbratislava), [OME-Lexikon: Pressburg/Bratislava](https://ome-lexikon.uni-oldenburg.de/en/places/pressburg-bratislava). OME-Lexikon gives 16 March 1919; the day is disputed, see `danube-embankment`
- **confirmed** Мост СНП: снос большой части Подградья ради моста шёл в 1967-1969 годах, мост открыт 26 августа 1972 года; длина 430,8 м, один пилон 84,6 м; архитекторы Йозеф Лацко, Ладислав Кушнир, Иван Сламень - [TASR: Most SNP](https://www.teraz.sk/slovensko/historia-bratislavsky-most-snp-sluz/277163-clanok.html), [Web umenia (SNG)](https://www.webumenia.sk/dielo/SVK:SNG.G_14119)
- **confirmed** Вместе с Подградьем снесли крупнейшую неологскую синагогу на Рыбной площади (1893-1895, мавританский стиль, архитектор Дежё Мильх) рядом с собором; снесена в 1969 году, ортодоксальная синагога - в 1961 году - [TASR: Most SNP](https://www.teraz.sk/slovensko/historia-bratislavsky-most-snp-sluz/277163-clanok.html), [Web umenia (SNG)](https://www.webumenia.sk/dielo/SVK:SNG.G_14119), [TU Wien thesis (Palyová 2017)](https://repositum.tuwien.at/handle/20.500.12708/5267?mode=full), [OME-Lexikon: Pressburg/Bratislava](https://ome-lexikon.uni-oldenburg.de/en/places/pressburg-bratislava)
- **confirmed** В 1942 году около двух третей евреев Братиславы отправили в лагеря смерти; 29 сентября 1944 года арестованных перевезли в Середь, на следующий день 1860 человек депортировали в Освенцим - [Yad Vashem: Bratislava, deportations](https://wwv.yadvashem.org/YV/en/exhibitions/communities/bratislava/deportations.asp)
- **confirmed** Мемориал Хатам Софера: раввин Моше Шрайбер (1762-1839), главный раввин Пресбурга с 1806 года; кладбище уничтожено в 1943-1944 годах при строительстве тоннеля, уцелел раввинский участок с 22 могилами; мемориал Мартина Квасницы открыт в июле 2002 года - [Slovak Jewish Heritage: Chatam Sofer Memorial](https://www.slovak-jewish-heritage.org/route-sites/bratislava-chatam-sofer-memorial/), [TASR: Židovská komunita](https://www.teraz.sk/publicistika/ulicami-bratislavy-zidovska-komunita/914582-clanok.html)
- **unverified** Памятник жертвам Холокоста (1996, Милан Лукач) на месте неологской синагоги. Only aggregator pages (Waymarking, Memorial Museums search snippet) state it; the memorialmuseums.org page returned 404. Not used.
- **confirmed** Связь с Будапештом: после 1830 года коронации в Пресбурге прекратились; Франц Иосиф и Елизавета коронованы в церкви Матьяша в Буде 8 июня 1867 года, Карл IV - там же 30 декабря 1916 года - [Matthias Church: History](https://matyas-templom.hu/en/history-of-the-church/), [Dóm sv. Martina: Korunovácia](https://dom.fara.sk/sk/katedrala/zo-zaujimavosti-katedraly/korunovacia)
- **confirmed** St Martin's Cathedral: Monday to Sunday 9:00-11:30 and 13:00-18:00; Saturday with a baptism 9:00-11:30 and 13:45-18:00; tourist visits stop during mass, baptisms, weddings and concerts; no separate winter hours - [Visit Bratislava: St Martin's Cathedral](https://www.visitbratislava.com/places/st-martins-cathedral/)
- **unverified** Cathedral hours from the cathedral's own site: no page of the cathedral was found; the hours come from the city tourist board.

### Source links

- Dóm sv. Martina: Z histórie katedrály - resolves; supports the Romanesque church after 1273, consecration in 1452 to the Saviour and St Martin, the 1760 fire, the 1835-1846 neo-Gothic rebuild and Lippert; does not mention the walls or the bridge.
- Dóm sv. Martina: Korunovácia - resolves; supports 11 kings and 8 consorts, Maximilian II on 8 September, Ferdinand V as the last, Maria Theresa on 25 June 1741; does not mention knighting or the coronation hill.
- Dóm sv. Martina: Veža - resolves; supports the crown at 85 m, 300 kg, 164 cm, cushion 50 x 120 cm, crowns of 1760 and 1846, restorations in 1905 and 2010.
- TASR (Od korunovácie Karola III.) - resolves; supports 1563-1830, 10 kings, one reigning queen and 7 consorts, Maximilian 8 September 1563, Ferdinand V 28 September 1830, Maria Theresa 25 June 1741 as the only reigning queen.
- Visit Bratislava: St Martin's Cathedral - resolves; supports "almost three centuries" of coronations, the gilded crown replica, and that the cathedral formed part of the city walls; no dates.
- Visit Bratislava: royal coronations - resolves; supports 1563-1830 and 11 kings and 8 consorts.
- Visit Bratislava: City walls - resolves; supports walls from the 13th century, demolition by Maria Theresa in the late 18th century, the long section beside the cathedral.
- History Hit: St Martin's Cathedral - resolves; supports 1452, integration into the walls after 1291, 10 kings + 1 queen + 7 consorts, a 300 kg crown replica, the synagogue removed for the New Bridge.
- habsburger.net (Budapest and Pressburg) - resolves; supports Pozsony/Prešporek, the name Bratislava from 1919, the 1901 and 1910 language shares.
- OME-Lexikon (Uni Oldenburg): Pressburg/Bratislava - resolves; supports 16 March 1919, 1910 census figures, coronations 1563-1830, Orthodox and Neolog synagogues demolished in 1961 and 1969.
- TASR: Most SNP - resolves; supports demolition 1967-1969, opening 26 August 1972, the Neolog synagogue on Rybné námestie (1893), architects, 430.8 m and 84.6 m; gives no separate demolition year.
- Web umenia (SNG G 14119) - resolves; supports the Neolog synagogue of 1893 by Dezső Milch, demolitions from 1967, 430.8 m and 84.6 m, opening in 1972.
- TU Wien thesis (Palyová 2017) - resolves; supports 1893-1895, Dionys Milch, location next to the cathedral, demolition in 1969.
- Yad Vashem: Bratislava, deportations - resolves (wwv. mirror; www. returns 403); supports two thirds of Bratislava Jews deported in 1942, 29-30 September 1944 Sereď and 1,860 to Auschwitz.
- Slovak Jewish Heritage: Chatam Sofer Memorial - resolves; supports 1762-1839, chief rabbi from 1806, destruction 1943-1944, 22 graves, redevelopment 2000-2002, Martin Kvasnica.
- TASR: Židovská komunita - resolves; supports 1806-1839, the memorial opened in July 2002, the synagogue on Rybné námestie gave way to Most SNP.
- Matthias Church: History - resolves; supports the coronations of 8 June 1867 and 30 December 1916.

### Image candidates

- [Коронация Марии Терезии, XVIII век](https://commons.wikimedia.org/wiki/File:M%C3%A1ria_Ter%C3%A9zia_koron%C3%A1z%C3%A1sa_a_Szent_M%C3%A1rton_sz%C3%A9kesegyh%C3%A1zban_(2).jpg) - used as `images/coronation-1741.jpg`.
- [Рыбная площадь: собор и синагога, 1960](https://fortepan.hu/en/photos/?id=75011) - used as `images/fish-square-1960.jpg`: the synagogue nine years before its demolition. The Fortepan title says "lebontott" (demolished), the state at the time of cataloguing, not of the photo.
- [Вид с замка на Рыбную площадь и синагогу, около 1900](https://fortepan.hu/en/photos/?id=96079) - matches but not used: a stereo pair, two frames side by side.
- [Коронация Марии Терезии, Херц, около 1741](https://commons.wikimedia.org/wiki/File:Maria_Theresa-coronation-1741-Pressburg-Hertz.jpg) - matches but not used: the painting shows the rite in more detail.

### Images

- `images/coronation-1741.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:M%C3%A1ria_Ter%C3%A9zia_koron%C3%A1z%C3%A1sa_a_Szent_M%C3%A1rton_sz%C3%A9kesegyh%C3%A1zban_(2).jpg), 18th century, unidentified painter, Public domain
- `images/fish-square-1960.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=75011), 1960, Romák Éva, CC BY-SA 3.0

## university-library

### Claims

- **confirmed** The Univerzitná knižnica building stands at Ventúrska / Michalská, between the cathedral and Michael's Gate - [OSM relation 6997583](https://www.openstreetmap.org/relation/6997583)
- **confirmed** Дворец Венгерской палаты (Michalská 1) построен в 1751-1753 годах по проекту Джованни Баттисты Мартинелли для Венгерской королевской палаты (казначейства), на месте домов, которые палата снимала с 1531 года; палата работала здесь до упразднения в 1782 году - [UKB: Z dejín budov (Infolib)](https://www.infolib.sk/files/infolib_of/SSK/UKB_dejiny_budov.pdf)
- **confirmed** С 1802 по 1848 год во дворце заседал Венгерский сейм: верхняя палата - в переднем крыле на Михальской, нижняя - в заднем крыле с окнами на Кларисскую - [UKB: Z dejín budov (Infolib)](https://www.infolib.sk/files/infolib_of/SSK/UKB_dejiny_budov.pdf)
- **confirmed** Сейм 15-18 марта 1848 года принял законы об отмене крепостного права и о независимом венгерском правительстве; это было последнее заседание сейма в этом здании; здесь выступали Лайош Кошут и Людовит Штур - [UKB: Z dejín budov (Infolib)](https://www.infolib.sk/files/infolib_of/SSK/UKB_dejiny_budov.pdf), [Encyclopedia of 1848 Revolutions: April Laws](https://people.ohio.edu/chastain/ac/aprilaw.htm)
- **confirmed** Король Фердинанд V подписал (утвердил) эти законы в Пресбурге 11 апреля 1848 года, в Примасовском дворце - перекрёстная ссылка на `primatial-palace`. The Hall of Mirrors as the exact room is stated only by the Bratislava guide sites and the SME calendar (paywalled); the opened sources say "in the palace" - [Hunektár: Primate's Palace](https://hunektar.sk/en/records/az-erseki-palota-primasi-palota), [Encyclopedia of 1848 Revolutions: April Laws](https://people.ohio.edu/chastain/ac/aprilaw.htm)
- **confirmed** На фасаде дворца несколько мемориальных досок и произведений искусства в память о заседаниях сейма; законы марта 1848 года сейм принял под влиянием революций в Европе - [UKB: Z dejín budov (Infolib)](https://www.infolib.sk/files/infolib_of/SSK/UKB_dejiny_budov.pdf)
- **confirmed** Библиотека (основана в 1919 году) получила дворец в 1951 году; после реконструкции 1953-1955 годов он открыт для читателей в октябре 1955 года; дирекция занимает бывший зал нижней палаты - [UKB: Z dejín budov (Infolib)](https://www.infolib.sk/files/infolib_of/SSK/UKB_dejiny_budov.pdf), [UKB: História](https://www.ulib.sk/sk/o-kniznici/historia/historia.html)
- **confirmed** Связь с Будапештом: закон IV 1848 года перенёс ежегодные сессии сейма в Пешт ("Pesten tartandván üléseit"), а закон V назначил следующее собрание в Пеште - [Jogtár: 1848. évi IV. tc.](https://net.jogtar.hu/ezer-ev-torveny?docid=84800004.TV), [Jogtár: 1848. évi V. tc.](https://net.jogtar.hu/ezer-ev-torveny?docid=84800005.TV)

### Source links

- UKB: Z dejín budov (Infolib PDF, "Univerzitná knižnica v Bratislave - dejiny budov") - resolves; supports Martinelli, 1751-1753, the Chamber's houses from 1531, the Chamber until 1782, the Diet 1802-1848 and the chamber layout, the March 1848 acts (abolition of serfdom, independent ministry) as the last session, Kossuth and Štúr, library allocation 1951 and opening in October 1955.
- UKB: História - resolves; supports the founding in 1919 only.
- Encyclopedia of 1848 Revolutions (Ohio University): April Laws - resolves; supports approval by the king at Pressburg on 11 April and the emancipation of serfs.
- Hunektár: Primate's Palace - resolves; supports Ferdinand V signing the April Laws in the palace on 11 April 1848; names the Hall of Mirrors only for the 1805 peace.
- Jogtár: 1848. évi IV. törvénycikk - resolves; supports annual Diet sessions in Pest.
- Jogtár: 1848. évi V. törvénycikk - resolves; supports the next Diet to be held in Pest.

### Image candidates

- [Фронтон дворца Венгерской палаты](https://commons.wikimedia.org/wiki/File:Braslava_Michalsk%C3%A1_ulica_Univerzitn%C3%A1_kni%C5%BEnica.jpg) - used as `images/chamber-gable.jpg`: 18th-century sculpture, photo released into the public domain by its author.
- [Памятная доска о сейме, 2026](https://commons.wikimedia.org/wiki/File:Bratislava,_Michalska_1,_plaque_to_Hungarian_Diet.jpg) - CC0, matches but not used: CC0 would need a new license row in NOTICE.md for one photo.
- Commons has no licensed image of a Diet session in the building.

### Images

- `images/chamber-gable.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Braslava_Michalsk%C3%A1_ulica_Univerzitn%C3%A1_kni%C5%BEnica.jpg), 2009, Peter Zelizňák, Public domain

## michaels-gate

### Claims

- **confirmed** `price: 6` - Michael's Tower general admission EUR 6, reduced EUR 4; tickets are sold at the Red Crayfish Pharmacy - [MMB: Michael's Tower](https://mmb.sk/en/locations/michael-s-tower), [MMB: Tickets](https://mmb.sk/en/tickets)
- **confirmed** The tower is the last preserved city gate; restored in 2021-2023 to its Baroque appearance of 1758; the visit ends at a 360° viewpoint - [MMB: Michael's Tower](https://mmb.sk/en/locations/michael-s-tower)
- **unverified** `visit: 30` - an estimate for the climb and the view; no official visit length.
- **confirmed** Михайловская башня - единственные сохранившиеся из четырёх городских ворот (Михайловские, Лаврентьевские, Рыбацкие, Видрицкие) и лучше всего сохранившаяся часть средневековых укреплений - [MMB: Michalská veža](https://mmb.sk/lokality/michalska-veza), [Visit Bratislava: Michael's Gate](https://www.visitbratislava.com/places/michaels-gate/), [Visit Bratislava: City walls](https://www.visitbratislava.com/sights-attractions/bratislava-city-walls-medieval-fortifications/)
- **corrected** Дата постройки: не "около 1300 года" как точная дата, а XIV век (стены и ворота - конец XIII - начало XIV века); Visit Bratislava пишет "более 700 лет". Use "в XIV веке" - [Visit Bratislava: Michael's Tower](https://new.visitbratislava.com/sights-attractions/michaels-tower/), [Structurae: Michael's Gate](https://structurae.net/en/structures/michael-s-gate), [Visit Bratislava: Michael's Gate](https://www.visitbratislava.com/places/michaels-gate/)
- **confirmed** Четырёхгранную башню XIV века надстроили восьмигранником в 1511-1517 годах; нынешний облик - после барочной перестройки 1758 года, тогда на шпиль поставили медную статую архангела Михаила с драконом - [GoOut: Michalská veža](https://goout.net/cs/michalska-veza/szsttbr/), [MMB: Michalská veža](https://mmb.sk/lokality/michalska-veza)
- **confirmed** Высота башни 51 м, луковичный медный купол - [Visit Bratislava: Michael's Tower](https://new.visitbratislava.com/sights-attractions/michaels-tower/)
- **corrected** Оружейная экспозиция МГБ - устаревшее описание: после реконструкции 2021-2023 годов экспозиция посвящена архитектуре и истории самой башни и её реставрации, наверху круговая смотровая площадка. Old pages (new.visitbratislava.com, GoOut) still describe weapons and fortifications - [MMB: Michalská veža](https://mmb.sk/lokality/michalska-veza), [Visit Bratislava: Michael's Gate](https://www.visitbratislava.com/places/michaels-gate/)
- **confirmed** Под воротами - знак "нулевого километра" с расстояниями до столиц Европы и мира - [Visit Bratislava: Michael's Tower](https://new.visitbratislava.com/sights-attractions/michaels-tower/)
- **confirmed** Перед воротами сохранились остатки внешних укреплений (барбакан) и мостик - [Visit Bratislava: Michael's Gate](https://www.visitbratislava.com/places/michaels-gate/)
- **unverified** Связь с Будапештом: Будапешт на табличке нулевого километра. No opened source lists the cities on the marker (the count of 29 capitals is only on welcometobratislava.eu, which returned 500).
- **confirmed** Michael's Tower: Monday 10:00-18:00, Tuesday closed, Wednesday to Sunday 10:00-18:00, last entry 30 minutes before closing - [MMB: Michael's Tower](https://mmb.sk/en/locations/michael-s-tower)

### Source links

- MMB: Michalská veža - resolves; supports the last preserved gate, the 2021-2023 reconstruction keeping the Baroque form of 1758, an exhibition on the tower's architecture, history and renovation, the 360° view.
- Visit Bratislava: Michael's Gate - resolves; supports the only one of four gates, "more than 700 years", the Baroque façade and the St Michael statue after restoration, the barbican remains and small bridge; no weapons exhibition, no zero kilometre.
- Visit Bratislava: Michael's Tower (new.visitbratislava.com) - resolves; supports 14th-century origin, 51 m, onion copper roof, the zero-kilometre marker; its "weaponry and fortifications" exhibition is out of date.
- Visit Bratislava: City walls - resolves; supports Michael's Gate as the only standing town gate and the other gate names.
- Structurae: Michael's Gate - resolves; supports completion in the 14th century; no height.
- GoOut: Michalská veža - resolves; supports the 14th-century tower, the octagon of 1511-1517, the Baroque form of 1758, the copper statue by P. Eller; its exhibition text is pre-2023.

### Image candidates

- [Михальская улица и Михайловская башня, 1903](https://fortepan.hu/en/photos/?id=86767) - used as `images/michaels-gate-1903.jpg`.

### Images

- `images/michaels-gate-1903.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=86767), 1903, Erdélyi Mór cége, CC BY-SA 3.0

## franciscan-church

### Claims

- **confirmed** The church (Kostol Zvestovania Pána) stands on Františkánske námestie, east of Michael's Gate on the way to the Main Square - [OSM way 38539540](https://www.openstreetmap.org/way/38539540)
- **confirmed** Костёл Благовещения - старейшее сохранившееся сакральное здание исторического центра; построен по воле короля Ласло IV Куна в память о победе над Пршемыслом Отакаром II на Моравском поле, торжественно освящён в 1297 году - [Visit Bratislava: Franciscan Church (brochure, EN)](https://www.visitbratislava.com/wp-content/uploads/2024/04/DL_frantiskani_EN_sept2023.pdf)
- **confirmed** Освящение 1297 года прошло в присутствии короля Андраша III - [Explore Carpathia: Franciscan Church](https://www.explorecarpathia.eu/en/slovakia/pozsony-bratislava/franciscan-church-of-the-annunciation)
- **confirmed** Готическая капелла святого Иоанна Евангелиста пристроена в XIV веке (Explore Carpathia - около 1380 года) на месте старой капеллы, упомянутой уже в 1296 году; шестигранная башня 1410-1420 годов заменена неоготической копией (реконструкция 1896 года) - [Visit Bratislava: Franciscan Church (brochure, EN)](https://www.visitbratislava.com/wp-content/uploads/2024/04/DL_frantiskani_EN_sept2023.pdf), [Explore Carpathia: Franciscan Church](https://www.explorecarpathia.eu/en/slovakia/pozsony-bratislava/franciscan-church-of-the-annunciation)
- **confirmed** Здесь проходила часть коронационного обряда: новый король посвящал избранных дворян в рыцари Золотой шпоры (1563-1830) - [Visit Bratislava: Franciscan Church (brochure, EN)](https://www.visitbratislava.com/wp-content/uploads/2024/04/DL_frantiskani_EN_sept2023.pdf), [Explore Carpathia: Franciscan Church](https://www.explorecarpathia.eu/en/slovakia/pozsony-bratislava/franciscan-church-of-the-annunciation)
- **confirmed** Связь с Будапештом: после Мохача в 1526 году в соседнем францисканском монастыре королём Венгрии избрали Фердинанда I Габсбурга; после захвата Буды турками центральное управление Венгрии переехало в Пресбург, с 1536 года столицу габсбургской Венгрии - [Visit Bratislava: Franciscan Church (brochure, EN)](https://www.visitbratislava.com/wp-content/uploads/2024/04/DL_frantiskani_EN_sept2023.pdf), [OME-Lexikon: Pressburg/Bratislava](https://ome-lexikon.uni-oldenburg.de/en/places/pressburg-bratislava)

### Source links

- Visit Bratislava: Franciscan Church brochure (EN, VIII/2023) - resolves (PDF, text extracted with pdf.js); supports the oldest preserved sacral building of the centre, consecration in 1297, Ladislaus IV and the Marchfeld, the Golden Spur knighting, the 14th-century chapel on a site mentioned in 1296, the tower of 1410-1420 and the neo-Gothic copy, the 1896 reconstruction, the election of Ferdinand I in the monastery in 1526; does not name Andrew III.
- Explore Carpathia: Franciscan Church - resolves; supports consecration in 1297 in the presence of Andrew III, László IV ordering it in 1290, the chapel of St John from 1380, Golden Spur knighting 1563-1830; does not say "oldest".
- OME-Lexikon (Uni Oldenburg): Pressburg/Bratislava - resolves; supports Pressburg as capital of Habsburg Hungary from 1536 and the central administration moving there after the Turks took Ofen (Buda).

### Image candidates

- [Францисканский костёл, интерьер, 2005](https://commons.wikimedia.org/wiki/File:PozsonyFerences1FotoThalerTamas.jpg) - used as `images/franciscan-church-2005.jpg`. The Commons page does not say which part of the church it shows; the caption names only the vaults and the altar.
- No historical image of the church was found on Commons.

### Images

- `images/franciscan-church-2005.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:PozsonyFerences1FotoThalerTamas.jpg), 2005, Thaler Tamás, CC BY-SA 3.0

## main-square

### Claims

- **confirmed** The Old Town Hall ticket (EUR 8 general, EUR 4 reduced) covers the tower, the city history exhibition and the Apponyi Palace; the guide sets no `price` because the museum is optional - [MMB: Old Town Hall](https://mmb.sk/en/locations/old-town-hall), [MMB: Tickets](https://mmb.sk/en/tickets)
- **unverified** `visit: 20` - an estimate for the square and the market; no official visit length.
- **confirmed** Старая ратуша - не одно здание, а несколько средневековых домов, соединённых за века вокруг аркадных дворов; это одно из старейших светских зданий Братиславы - [Visit Bratislava: Old Town Hall](https://www.visitbratislava.com/places/old-town-hall/), [MMB: Old Town Hall](https://mmb.sk/en/locations/old-town-hall)
- **confirmed** Самая старая часть - дом фойта (richtár) Якуба, у которого сохранилась оборонительная башня - [Visit Bratislava: Old Town Hall](https://www.visitbratislava.com/places/old-town-hall/)
- **unverified** Первое упоминание дома Якуба в 1370 году и ратуша в нём с 1434 года. Found only in German Wikipedia and an Archaeologia Historica article (digilib.phil.muni.cz) that returned a CAPTCHA; no opened source states it.
- **confirmed** В стене башни, рядом с готическим окном, замуровано пушечное ядро - память об обстреле города войсками Наполеона в 1809 году - [Panorama.sk: Historical attractions of old Bratislava](https://panorama.sk/en/guide/historical-attractions-of-old-bratislava/420), [Visit Bratislava: Old Town Hall](https://www.visitbratislava.com/places/old-town-hall/)
- **confirmed** Городской музей Братиславы основан в 1868 году и работает непрерывно с тех пор; ратуша - один из его объектов - [Panorama.sk: Bratislava City Museum](https://panorama.sk/en/guide/bratislava-city-museum/457), [Bratislava: City Museum](https://bratislava.sk/en/culture-and-communities/the-citys-cultural-organisations/city-museum)
- **confirmed** Фонтан Максимилиана (фонтан Роланда) поставлен в 1572 году в память о коронации Максимилиана II венгерским королём в Пресбурге; во время коронационных торжеств пожар повредил много городских домов, и фонтан должен был стать возмещением от императора - [SITA: oprava Maximiliánovej fontány](https://sita.sk/bratislava-zacala-s-opravou-maximilianovej-fontany-na-hlavnom-namesti/), [Visit Bratislava: Coronations in the past](https://www.visitbratislava.com/coronation/coronations-in-the-past/)
- **confirmed** Это старейший фонтан Братиславы; горожане зовут рыцаря Роландом, но фигура, скорее всего, изображает самого Максимилиана - [Visit Bratislava: Maximilian's Fountain](https://www.visitbratislava.com/places/maximilians-fountain-rollands-fountain/), [Bratislavské noviny, 1 July 2019](https://www.bratislavskenoviny.sk/samosprava/55426-dobra-sprava-roland-uz-je-spat-fontane-vratili-vzhlad-zo-16-storocia)
- **disputed** Фонтан сделал каменотёс Лутрингер из Дойч-Альтенбурга. Panorama.sk names "Ondrej Luttringer from Deutsch Altenburg, who completed it in 1572"; the name is spelled Lutringer / Luttringer / Luthringer and the first name Andreas or Ondrej in other sources (Wikipedia, travel sites); the Slovak Spectator article (paywalled) and the IMM photo record (redirect loop) could not be opened. Use the surname only - [Panorama.sk: Historical attractions of old Bratislava](https://panorama.sk/en/guide/historical-attractions-of-old-bratislava/420)
- **confirmed** В 1794 году заменили верхнюю чашу, а фигурки мальчиков - на элемент с дельфинами; реставрация 2018-2019 годов вернула фонтану вид 1572 года - [SITA: oprava Maximiliánovej fontány](https://sita.sk/bratislava-zacala-s-opravou-maximilianovej-fontany-na-hlavnom-namesti/), [Bratislavské noviny, 1 July 2019](https://www.bratislavskenoviny.sk/samosprava/55426-dobra-sprava-roland-uz-je-spat-fontane-vratili-vzhlad-zo-16-storocia)
- **legend** Рыцарь на фонтане раз в год, в полночь на Новый год, поворачивается и кланяется - [Visit Bratislava: Maximilian's Fountain](https://www.visitbratislava.com/places/maximilians-fountain-rollands-fountain/)
- **confirmed** Лев на фонтане - копия, оригинал хранит Городской музей - [Visit Bratislava: Maximilian's Fountain](https://www.visitbratislava.com/places/maximilians-fountain-rollands-fountain/)
- **confirmed** Бронзовый Чумил («зевака») на углу Панской и Рыбарской браны выглядывает из люка; работа скульптора Виктора Гулика, поставлен в конце 1990-х к обновлению пешеходной зоны Старого города - [Visit Bratislava: Čumil](https://www.visitbratislava.com/places/cumil-statue/)
- **unverified** Точная дата открытия Чумила - 26 июля 1997, на празднике обновлённой пешеходной зоны. Stated by Wikipedia and by search snippets of the Slovak Spectator (paywalled, HTTP 402) and dev.visitbratislava.com (did not resolve); no opened page states the day. The guide can say "в 1997 году" only with this caveat, or "в конце 1990-х".
- **unverified** Иезуитский костёл построен в 1636-1638 годах для немецких лютеран, без башни по условию разрешения, и отнят у них в 1672 году. Every page found is Wikipedia or a Wikipedia copy (ar-tour.com cites Wikipedia); visitbratislava.com and lonelyplanet.com pages did not load or did not cover it.
- **unverified** Традиция рождественского рынка на площади (история, с какого года). Not searched; no history source opened.
- **confirmed** Связь с Будапештом: после того как турки взяли Буду в 1541 году, Пресбург стал безопасной столицей для учреждений страны и местом коронаций; Иосиф II вернул столицу в Буду - [Habsburger.net: Pressburg, capital in exile](https://www.habsburger.net/en/chapter/pressburg-capital-exile)
- **confirmed** С 1563 по 1830 год Пресбург был городом коронаций: коронацию перенесли сюда, потому что Секешфехервар был под властью турок. The number of coronations is disputed, see `cathedral` - [Visit Bratislava: Coronations in the past](https://www.visitbratislava.com/coronation/coronations-in-the-past/)
- **confirmed** Old Town Hall: Monday closed, Tuesday to Sunday 10:00-18:00, last entry 30 minutes before closing - [MMB: Old Town Hall](https://mmb.sk/en/locations/old-town-hall)

### Source links

- Visit Bratislava: Old Town Hall - resolves; supports the joined medieval houses, Mayor Jacob's house with its tower, the cannonball next to the Gothic window and Napoleon's bombardment; gives no year.
- MMB: Old Town Hall - resolves; supports "one of the oldest secular buildings" and the joining of buildings over seven centuries; no dates.
- Panorama.sk: Historical attractions of old Bratislava - resolves; supports the 1809 cannonball, Ondrej Luttringer of Deutsch Altenburg and 1572, the 1563 coronation and fire; also used for the Primate's Palace (1778-1781, Hefele) and the theatre (1884-1886, Fellner and Helmer).
- Panorama.sk: Bratislava City Museum - resolves; supports "established in 1868".
- Bratislava: City Museum - resolves; supports "operating continuously since 1868"; does not say the museum sits in the town hall.
- SITA: oprava Maximiliánovej fontány - resolves; supports 1572, Maximilian II's coronation, the fire, the compensation, the 1794 change and the restoration to the 1572 look; does not name the stonemason.
- Visit Bratislava: Maximilian's Fountain - resolves; supports oldest fountain, Roland name, the figure probably Maximilian, the New Year legend and the lion copy; no year or stonemason.
- Bratislavské noviny, 1 July 2019 - resolves; supports 1572, the 1794 dolphin change and the 2018-2019 restoration led by Vladimír Višváder.
- Visit Bratislava: Čumil - resolves; supports Viktor Hulík and "installed in the late 1990s"; no exact date.
- Habsburger.net: Pressburg, capital in exile - resolves; supports the fall of Buda in 1541, Pressburg as seat of institutions and coronations, Joseph II returning the capital to Ofen; no year for the return.
- Visit Bratislava: Coronations in the past - resolves; supports 1563-1830, Székesfehérvár under the Ottomans, the fountain of 1572 as Maximilian's gift.
- Not used (opened, failed): Atlas Obscura (403), Slovak Spectator (402 paywall), Lonely Planet (403), muzeumbratislava.sk (410), digilib.phil.muni.cz (CAPTCHA), gyujtemeny.imm.hu (redirect loop), explorecarpathia.eu (index page only), dev.visitbratislava.com (DNS failure).

### Image candidates

- [Главная площадь, акварель Рудольфа фон Альта, 1843](https://commons.wikimedia.org/wiki/File:Rudolf_von_Alt_-_Der_Hauptplatz_in_Pressburg_-_1843.jpeg) - used as `images/main-square-1843.jpg`.
- [Старая ратуша, 1958](https://fortepan.hu/en/photos/?id=12765) - used as `images/old-town-hall-1958.jpg`. The Commons mirror is named "Fortepan 7765"; its source link and the downloaded file are Fortepan 12765, checked visually (Fortepan 7765 today is an unrelated photo).
- [Двор Старой ратуши, 1958 и 1973](https://commons.wikimedia.org/wiki/File:Pozsony_1958,_az_%C3%93v%C3%A1rosh%C3%A1za_udvara._Fortepan_7760.jpg) - matches but not used: two images are enough.

### Images

- `images/main-square-1843.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rudolf_von_Alt_-_Der_Hauptplatz_in_Pressburg_-_1843.jpeg), 1843, Rudolf von Alt, Public domain
- `images/old-town-hall-1958.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=12765), 1958, Gyöngyi, CC BY-SA 3.0

## primatial-palace

### Claims

- **confirmed** The palace rooms open as a museum only on some days of the week, by a schedule the city publishes week by week; the courtyard is open for passage. The stop is an outside visit and has no `price` - [Bratislava: Primaciálny palác](https://bratislava.sk/mesto-bratislava/transparentne-mesto/majetok-mesta/primacialny-palac/navstivte-nas), [Bratislava: Primate's Palace (EN)](https://bratislava.sk/en/city-of-bratislava/transparent-city/city-property/primates-palace/visit-us)
- **confirmed** Дворец построен в 1778-1781 годах по проекту Мельхиора Хефеле для кардинала Йозефа Баттяни - [Panorama.sk: Historical attractions of old Bratislava](https://panorama.sk/en/guide/historical-attractions-of-old-bratislava/420), [Bratislava Guide: Primatial Palace](https://www.bratislavaguide.com/archive/primatial-palace-bratislavas-city-hall)
- **confirmed** Это была зимняя резиденция Баттяни, архиепископа Эстергомского; дворец - один из лучших образцов классицизма в Словакии - [Bratislava: History of the palace](https://bratislava.sk/en/ity-of-bratislava/transparent-city/city-property/primates-palace/discover-the-history-of-the-palace), [Visit Bratislava: Primatial Palace](https://www.visitbratislava.com/places/primatial-palace/)
- **confirmed** Над фасадом - герб Баттяни с княжеской шапкой и кардинальской шляпой; он весит около 150 кг и около метра в поперечнике - [Bratislava: History of the palace](https://bratislava.sk/en/ity-of-bratislava/transparent-city/city-property/primates-palace/discover-the-history-of-the-palace), [Bratislava Guide: Primatial Palace](https://www.bratislavaguide.com/archive/primatial-palace-bratislavas-city-hall)
- **confirmed** В Зеркальном зале после Аустерлица подписан Пресбургский мир между Францией и Австрией - [Visit Bratislava: Primatial Palace](https://www.visitbratislava.com/places/primatial-palace/), [Bratislava: History of the palace](https://bratislava.sk/en/ity-of-bratislava/transparent-city/city-property/primates-palace/discover-the-history-of-the-palace)
- **corrected** Мир подписан 26 декабря 1805 года не императорами, а уполномоченными: Талейраном за Францию, князем Иоганном Лихтенштейном и графом Игнацем Дьюлаи за Австрию. Corrected: Frommer's and Bratislava Guide say Napoleon and Francis signed it; the treaty text ends "Fait et signé à Presbourg le 26 décembre 1805" with the signatures of Talleyrand, Jean Prince de Liechtenstein and Ignaz Comte de Gyulai - [Fondation Napoléon: Le traité de paix de Presbourg](https://www.napoleon.org/histoire-des-2-empires/articles/le-traite-de-paix-de-presbourg-26-decembre-1805/)
- **confirmed** Город купил дворец у церкви в августе 1903 года - [GMB: English Tapestries](https://gmb.sk/en/detail/english-tapestries)
- **confirmed** При реставрации 1903 года за обоями в прихожей Зеркального зала нашли серию из шести неизвестных шпалер о Геро и Леандре, сотканных в королевской мастерской в Мортлейке под Лондоном - [GMB: English Tapestries](https://gmb.sk/en/detail/english-tapestries), [Visit Bratislava: Primatial Palace](https://www.visitbratislava.com/places/primatial-palace/), [Bratislava: Primate's Palace](https://bratislava.sk/en/city-of-bratislava/transparent-city/city-property/primates-palace)
- **disputed** Время создания шпалер. GMB says "woven in the 1730s"; Bratislava Guide says 17th century; Philip de Maecht and Franz Cleyn, named by GMB itself, worked at Mortlake in the 17th century, so "1730s" is likely a typo for 1630s. The guide should say "XVII век" - [GMB: English Tapestries](https://gmb.sk/en/detail/english-tapestries), [Bratislava Guide: Primatial Palace](https://www.bratislavaguide.com/archive/primatial-palace-bratislavas-city-hall)
- **confirmed** Сегодня дворец - резиденция примара (мэра) Братиславы; в Зеркальном зале заседает городское собрание - [Bratislava: History of the palace](https://bratislava.sk/en/ity-of-bratislava/transparent-city/city-property/primates-palace/discover-the-history-of-the-palace), [Bratislava Guide: Primatial Palace](https://www.bratislavaguide.com/archive/primatial-palace-bratislavas-city-hall)
- **confirmed** Во дворе - фонтан со святым Георгием, побеждающим дракона - [Visit Bratislava: Primatial Palace](https://www.visitbratislava.com/places/primatial-palace/)
- **confirmed** Король Фердинанд V подписал Апрельские законы во дворце 11 апреля 1848 года, в присутствии королевы Марии Анны, эрцгерцога Франца Карла и его сына Франца Иосифа. The Hungarian heritage register (Hunektár) states the palace; it does not name the room: only Bratislava Guide says the Mirror Hall, so the text must not name the hall for 1848. Ohio University and the MTAK paper confirm the date and Pressburg - [Hunektár: Primate's Palace](https://hunektar.sk/en/records/az-erseki-palota-primasi-palota), [Ohio University: April Laws](https://people.ohio.edu/chastain/ac/aprilaw.htm), [Képes: The April Laws of 1848](https://real.mtak.hu/218203), [Bratislava Guide: Primatial Palace](https://www.bratislavaguide.com/archive/primatial-palace-bratislavas-city-hall)
- **confirmed** Связь с Будапештом: апрельские законы, утверждённые в Пресбурге, позволили избрать национальное собрание, которое собралось в Пеште летом 1848 года - [Ohio University: April Laws](https://people.ohio.edu/chastain/ac/aprilaw.htm)

### Source links

- Panorama.sk: Historical attractions of old Bratislava - resolves; supports 1778-1781, Cardinal Jozef Batthyány, Melchior Hefele, the 1805 peace in the Hall of Mirrors.
- Bratislava Guide: Primatial Palace - resolves; supports Hefele, the coat of arms and hat on the tympanum, the Mortlake tapestries found in 1903, the 1848 abolition of serfdom in the Mirror Hall, the mayor's office; wrongly says Napoleon and Francis I signed the peace.
- Bratislava: History of the palace - resolves; supports Batthyány of Esztergom, the winter residence, the 150 kg coat of arms with the cardinal's hat, the Mirror Hall, the 1805 peace, the 1903 rediscovery, the mayor's seat; no construction dates.
- Bratislava: Primate's Palace - resolves; supports the English tapestries rediscovered in 1903.
- Visit Bratislava: Primatial Palace - resolves; supports Esztergom archbishops, Classicism, the mayor, the Hall of Mirrors and the peace after Austerlitz, six Mortlake tapestries, the St George fountain.
- GMB: English Tapestries - resolves; supports the city purchase in August 1903, six tapestries behind wallpaper in the anteroom, Mortlake, Hero and Leander; says "1730s".
- Fondation Napoléon: Le traité de paix de Presbourg - resolves (with trailing slash; without it the connection timed out); supports 26 December 1805 and the three signatories.
- Hunektár: Primate's Palace - resolves; supports Ferdinand V signing the April Laws in the palace on 11 April 1848 with Maria Anna, Franz Karl and Franz Joseph present; names the Hall of Mirrors only for 1805.
- Ohio University: April Laws - resolves; supports approval by the king at Pressburg on 11 April 1848 and the national assembly elected in Pest in summer 1848; does not name the palace.
- Képes: The April Laws of 1848 (real.mtak.hu) - resolves; supports sanction by Ferdinand V on 11 April 1848; no place.
- Not used: Frommer's - resolves; says Napoleon and Francis I signed (wrong). Britannica, Museums Victoria, booksite.ru - 403.

### Image candidates

- [Памятная доска о Пресбургском мире](https://commons.wikimedia.org/wiki/File:Primacialny_palac03.jpg) - used as `images/peace-plaque-2008.jpg`. The Commons title names the palace; the photo shows the 1805 plaque, which names Talleyrand and Liechtenstein as signatories, as the text does.
- [Сцены Пресбургского мира, Бержере, 1822](https://commons.wikimedia.org/wiki/File:Peace_of_Pressburg_in_1805_(by_P.-N._Bergeret,_1822).png) - dropped after the visual check: small reliefs of several 1805 scenes, the signing panel is not clearly labelled.
- [Аллегория мира, Аппиани, 1808](https://commons.wikimedia.org/wiki/File:Allegory_of_peace_in_Pressburg.jpg) - matches but not used: an allegory, not the place.

### Images

- `images/peace-plaque-2008.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Primacialny_palac03.jpg), 2008, Lure, CC BY-SA 3.0

## theatre

### Claims

- **confirmed** The historical building of the Slovak National Theatre stands at Gorkého 2, at the east end of Hviezdoslavovo námestie - [OSM way 34571529](https://www.openstreetmap.org/way/34571529)
- **confirmed** Площадь возникла как первый городской променад после сноса городских стен (снесены по приказу Марии Терезии в 1775-1778 годах): засыпали ров, и площадь называли также Променадной - [TASR: Ulicami Bratislavy](https://www.teraz.sk/publicistika/ulicami-bratislavy-podcast-nazvy-ulice/906792-clanok.html), [Web umenia: Námestie Radetzkého](https://www.webumenia.sk/en/dielo/SVK:GMB.C_1862)
- **confirmed** Пешеходный променад заложен в начале 1780-х годов при бургомистре Йозефе Стеттнере и вёл от театра до Рыбной площади; прежде на месте рва росли камыши и жили лягушки (по поздней литературе); одно из старых имён - площадь Радецкого - [Web umenia: Námestie Radetzkého](https://www.webumenia.sk/en/dielo/SVK:GMB.C_1862)
- **unverified** Год переименования в честь П. О. Гвездослава и год памятника поэту. No opened source gives them; Wikipedia lists former names (Séta tér, Radetzky tér, Kossuth Lajos tér) without dates.
- **confirmed** Театр уже стоял здесь в 1776 году, построенный по заказу графа Дьёрдя (Юрая) Чаки - [SND: History](https://snd.sk/en/node/45)
- **confirmed** Нынешнее здание построено по проекту венских архитекторов Фердинанда Фельнера и Германа Гельмера и открыто 22 сентября 1886 года как Городской театр (Városi Színház, Königlich Freistädtisches Theater, Stadttheater) - [SND: History](https://snd.sk/en/node/45), [Carthalia: Bratislava SND](https://andreas-praefcke.de/carthalia/europe/sk_bratislava_narodnedivadlo.htm), [Panorama.sk](https://panorama.sk/en/guide/historical-attractions-of-old-bratislava/420)
- **confirmed** Сначала здесь играли гастрольные немецкие и венгерские труппы; с 1920 года здание занимает Словацкий национальный театр - [SND: History](https://snd.sk/en/node/45)
- **unverified** Открытие спектаклем «Банк бан» Эркеля. Search snippet from a Historický časopis PDF (sav.sk) only; the PDF could not be read.
- **confirmed** Фонтан Ганимеда перед театром - работа уроженца Пресбурга Виктора Тильгнера, 1888 год (надпись «городу Пожонь 1888»), заказан Первой пресбургской сберегательной кассой - [Hungarian heritage register (hunektar.sk)](https://hunektar.sk/en/records/ganymedes-szokokut)
- **unverified** Бронзу фонтана отлила будапештская фирма Beschorner. Only in a search summary; no opened page states it.
- **confirmed** Позолоченные коронки в мостовой отмечают путь коронационных процессий через город - [Slovakia.travel: The coronation route](https://slovakia.travel/en/the-coronation-route-bratislava)
- **confirmed** Связь с Будапештом: та же венская мастерская Fellner & Helmer построила будапештский театр Вигсинхаз, открытый 1 мая 1896 года на Большом бульваре - [We Love Budapest: Vígszínház 125](https://welovebudapest.com/en/article/2021/05/26/sights-culture-budapest-s-vigszinhaz-celebrates-125-years-of-drama-on-and-off-stage/), [Mandadb: Ganymedes-kút](https://en.mandadb.hu/tetel/634894/Ganumedeszkut)
- **unverified** Fellner & Helmer также построили будапештский Népszínház (1875). Found only in Hungarian Wikipedia and a Carthalia search snippet; not opened.

### Source links

- TASR: Ulicami Bratislavy - resolves; supports the first promenade after the walls fell, the filled moat, the name Promenádne námestie, walls demolished 1775-1778 on Maria Theresa's order.
- Web umenia: Námestie Radetzkého (GMB C 1862) - resolves; supports the promenade of the early 1780s under Jozef Stettner, theatre to Rybné námestie, reeds and frogs, the Radetzky Platz name.
- SND: History - resolves; supports the 1776 theatre of Count Csáky, Fellner and Helmer, 1886, German and Hungarian companies, SND since 1920.
- Carthalia: Bratislava SND - resolves; supports the names Városi Színház / Königlich Freistädtisches Theater / Mestské divadlo / Stadttheater, Fellner & Helmer, opened 22 September 1886.
- Panorama.sk - resolves; supports 1884-1886 and the Viennese architects Fellner and Helmer.
- hunektar.sk (Ganymedes-szökőkút) - resolves; supports Tilgner, 1888 inscription, First Savings Bank of Pozsony, 40,000 crowns.
- Mandadb: Ganymedes-kút - resolves; supports Tilgner's fountain and Fellner és Helmer as the theatre's architects.
- Slovakia.travel: The coronation route - resolves; supports gilded crowns in the pavement along the route.
- We Love Budapest: Vígszínház 125 - resolves; supports Fellner & Helmer and the opening on 1 May 1896.
- Not used: visitbratislava.com Hviezdoslavovo square page (timed out), Slovak Spectator (paywall), sav.sk PDF (unreadable).

### Image candidates

- [Городской театр, гравюра Добровольского, 1929](https://commons.wikimedia.org/wiki/File:Jaroslav_Dobrovolsk%C3%BD_Mestsk%C3%A9_divadlo_Bratislava_SVK_SNG.G_5085.jpg) - used as `images/theatre-1929.jpg`. Slovak National Gallery, G 5085 (https://www.webumenia.sk/dielo/SVK:SNG.G_5085), marked Public Domain there; the artist died in 1942.
- [Променад и Городской театр, около 1900](https://fortepan.hu/en/photos/?id=96107) - matches but not used: a stereo pair.
- [Афиша открытия театра, 1886](https://commons.wikimedia.org/wiki/File:PLakat-_Er%C3%B6ffnung_des_Stadttheaters_in_Pre%C3%9Fburg.jpg) - matches but not used: one image is enough for a short stop.

### Images

- `images/theatre-1929.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jaroslav_Dobrovolsk%C3%BD_Mestsk%C3%A9_divadlo_Bratislava_SVK_SNG.G_5085.jpg), 1929, Jaroslav Dobrovolský, Public domain

## danube-embankment

### Claims

- **confirmed** Rázusovo nábrežie runs along the Danube south of Hviezdoslavovo námestie - [OSM way 198363273](https://www.openstreetmap.org/way/198363273)
- **confirmed** Коронационный холм насыпали из земли, привезённой из всех комитатов Венгрии; первый - в 1773 году, позже новый, по проекту Ф. Хиллебрандта, у нынешней площади Штура - [Panorama.sk: Štúr Square story](https://panorama.sk/en/guide/bratislava-stur-square-story/201)
- **confirmed** Когда коронации переехали в Буду, холм разобрали в 1870 году; после 2000 года его восстановили - [Panorama.sk: Štúr Square story](https://panorama.sk/en/guide/bratislava-stur-square-story/201)
- **confirmed** Площадь Штура до 1939 года называлась Коронационной; там проходил заключительный обряд коронации - [Slovakia.travel: The coronation route](https://slovakia.travel/en/the-coronation-route-bratislava)
- **corrected** На холме новый король не приносил присягу с мечом, а в конце коронационного дня взмахивал мечом на четыре стороны света. Corrected: the plan's "swore the oath with a sword" mixes two acts; the source describes only the sword strokes; where the oath was sworn is unverified - [Slovakia.travel: The coronation route](https://slovakia.travel/en/the-coronation-route-bratislava)
- **confirmed** Памятник Марии Терезии работы Яноша Фадруса открыт 16 мая 1897 года в присутствии Франца Иосифа и уничтожен в 1921 году - [Panorama.sk: Štúr Square story](https://panorama.sk/en/guide/bratislava-stur-square-story/201)
- **confirmed** Памятник Людовиту Штуру поставлен в 1972 году (скульпторы Тибор Бартфай и Й. Салай) - [Panorama.sk: Štúr Square story](https://panorama.sk/en/guide/bratislava-stur-square-story/201)
- **confirmed** Первым постоянным мостом через Дунай стал мост Франца Иосифа (с 1891 года); до него был наплавной мост на лодках; немцы взорвали его в конце войны, его преемник - нынешний Старый мост, вновь открытый в 2016 году - [TASR: Ulicami Bratislavy - mosty](https://www.teraz.sk/publicistika/ulicami-bratislavy-podcast-mosty/902535-clanok.html)
- **disputed** День открытия моста: 30 декабря 1890 (geocaching, print-shop pages) или 1 января 1891 (TASR in search, turistika.cz). TASR's opened article says only "od roku 1891". The guide should say 1890-1891 or "с 1891 года". - [TASR: Ulicami Bratislavy - mosty](https://www.teraz.sk/publicistika/ulicami-bratislavy-podcast-mosty/902535-clanok.html)
- **disputed** Город официально назван Братиславой в марте 1919 года; день разнится: 6, 16 или 27 марта. TASR/Noviny says the name first appeared on invitations of 4-5 February 1919 and the ministry set it "more than a month later"; Tiroler Tageszeitung says the decree took effect on publication on 27 March 1919 - [Noviny.sk: 100 rokov názvu](https://www.noviny.sk/zaujimavosti/426126-nazov-hlavneho-mesta-bratislava-oslavuje-100-rokov-viete-ako-vznikol), [Tiroler Tageszeitung](https://www.tt.com/artikel/15477385/vor-hundert-jahren-wurde-pressburg-zu-bratislava)
- **confirmed** Редуту строили в 1913-1919 годах (Первая мировая задержала работы) по проекту будапештских архитекторов Деже Якаба и Марцелла Комора; сегодня это зал Словацкой филармонии - [Structurae: Reduta](https://structurae.net/de/bauwerke/reduta)
- **confirmed** Связь с Будапештом: Редуту спроектировали будапештские архитекторы Комор и Якаб - [Structurae: Reduta](https://structurae.net/de/bauwerke/reduta)
- **unverified** Регулирование Дуная и заводы XIX века (Dynamit Nobel, Kablo, Stollwerck). Not researched; no source opened.

### Source links

- Panorama.sk: Štúr Square story - resolves; supports the 1773 mound, Hillebrandt's later one, soil from all districts, Fadrusz, 16 May 1897, Francis Joseph, destroyed 1921, Štúr monument 1972.
- Slovakia.travel: The coronation route - resolves; supports the "coronation monticule" and the sword waved to the four cardinal points; no oath.
- TASR: Ulicami Bratislavy - mosty - resolves; supports the boat bridge, the Franz Joseph Bridge as first official crossing from 1891, its demolition by the Germans, Starý most reopened 2016.
- Noviny.sk: 100 rokov názvu - resolves; supports 4-5 February 1919 invitations and the official name set more than a month later.
- Tiroler Tageszeitung - resolves; supports 27 March 1919 by decree.
- Structurae: Reduta - resolves; supports 1913-1919, Jakab and Komor of Budapest, Slovak Philharmonic.
- Not used: hmdb.org (403).

### Image candidates

- [Пресбург с Дуная, фотохром, 1890-е](https://commons.wikimedia.org/wiki/File:Pressburg,_Austro-Hungary-LCCN2002710888.jpg) - used as `images/pressburg-c1895.jpg` and as the cover. Library of Congress, LCCN 2002710888, no known restrictions.
- [Открытие памятника Марии Терезии, 1897](https://commons.wikimedia.org/wiki/File:Kl%C3%B6sz_Gy%C3%B6rgy_M%C3%A1ria_Ter%C3%A9zia_szobra_leleplez%C3%A9s_el%C5%91tt_1897-21.jpg) - used as `images/maria-theresa-monument-1897.jpg`. Klösz György, published in Vasárnapi Ujság 1897/21.
- [Коронационный холм и памятник, около 1900](https://fortepan.hu/en/photos/?id=96106) - matches but not used: a stereo pair.
- [Берег Дуная напротив замка, 1903](https://fortepan.hu/en/photos/?id=86765) - matches but not used: the photochrom shows the same view in colour.

### Images

- `images/pressburg-c1895.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pressburg,_Austro-Hungary-LCCN2002710888.jpg), 1890-1900, Photochrom Print Collection, Public domain
- `images/maria-theresa-monument-1897.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kl%C3%B6sz_Gy%C3%B6rgy_M%C3%A1ria_Ter%C3%A9zia_szobra_leleplez%C3%A9s_el%C5%91tt_1897-21.jpg), 1897, Klösz György, Public domain

## blue-church

### Claims

- **confirmed** The church can be visited Monday to Saturday 7:00-7:30 and 17:30-19:00, Sunday 7:30-12:00 and 17:30-19:00 - [Modrý kostol](https://modrykostol.fara.sk/)
- **confirmed** Weddings are held on selected Saturday afternoons - [Modrý kostol](https://modrykostol.fara.sk/)
- **confirmed** История церкви начинается в 1906 году, когда Эдён (Эдмунд) Лехнер начал проект католической королевской гимназии, к которой должна была примыкать церковь; гимназия стоит на улице Грёсслингова - [TASR: Modrý kostolík](https://www.teraz.sk/magazin/bratislavsky-modry-kostolik-vysvatil/746504-clanok.html)
- **confirmed** Первый камень заложен 23 августа 1909 года, церковь освящена 11 октября 1913 года - [TASR: Modrý kostolík](https://www.teraz.sk/magazin/bratislavsky-modry-kostolik-vysvatil/746504-clanok.html), [Farnosť sv. Alžbety](https://modrykostol.fara.sk/farnost/)
- **confirmed** Снаружи и внутри церковь в светло-голубых тонах, стены облицованы голубой майоликой; Лехнер - мастер венгерского сецессиона - [TASR: Modrý kostolík](https://www.teraz.sk/magazin/bratislavsky-modry-kostolik-vysvatil/746504-clanok.html)
- **confirmed** Костёл посвящён святой Елизавете Венгерской, дочери короля Андраша II; к однонефному зданию примыкает овальная башня, крыша из голубой глазурованной черепицы; гимназию на Грёсслинговой проектировал тот же Лехнер - [TASR: Modrý kostolík](https://www.teraz.sk/magazin/bratislavsky-modry-kostolik-vysvatil/746504-clanok.html)
- **confirmed** Приход святой Елизаветы основан 1 июля 1934 года - [Farnosť sv. Alžbety](https://modrykostol.fara.sk/farnost/)
- **disputed** Святая Елизавета Венгерская родилась в 1207 году, по одной традиции - в Пресбургском замке, по другой - в Шарошпатаке. Den Store Danske names both; Deutsche Biographie (NDB) and EBSCO give Sárospatak; Britannica ("probably born in Pressburg") returned 403 - [Den Store Danske: Elisabeth af Thüringen](https://lex.dk/Elisabeth_af_Th%C3%BCringen), [Deutsche Biographie](https://www.deutsche-biographie.de/118529927.html), [EBSCO Research Starters](https://www.ebsco.com/research-starters/biography/saint-elizabeth-hungary)
- **confirmed** Связь с Будапештом: Лехнер (с Дюлой Партошем) построил Музей прикладного искусства в Будапеште, 1893-1896; Франц Иосиф открыл здание 25 октября 1896 года - [IMM: History of the Building](https://www.imm.hu/en/contents/20,History+of+the+Building)
- **confirmed** Лехнер вместе с Шандором Баумгартеном построил и будапештскую Почтовую сберегательную кассу на улице Холд - [We Love Budapest: Postatakarékpénztár](http://welovebudapest.com/cikk/2021/03/08/latnivalok-es-kultura-tunderorszag-a-hold-utcaban-a-szecesszios-postatakarekpenztar)

### Source links

- TASR: Modrý kostolík - resolves; supports 1906, Lechner, the gymnasium on Grösslingová, 23 August 1909, 11 October 1913, blue colours and majolica; does not say Elizabeth was born in Bratislava.
- Farnosť sv. Alžbety (modrykostol.fara.sk/farnost) - resolves; supports consecration 11 October 1913 and the parish of 1 July 1934.
- Den Store Danske - resolves; supports 7 July 1207 and the two claimed birthplaces.
- Deutsche Biographie - resolves; supports Sárospatak, 1207.
- EBSCO Research Starters - resolves; supports Sárospatak, 1207, without noting a dispute.
- IMM: History of the Building - resolves; supports Lechner and Pártos, 1893-1896, opening on 25 October 1896.
- We Love Budapest: Postatakarékpénztár - resolves; supports Lechner and Baumgarten and completion within a year; gives no year.
- Not used: Britannica (403), King's College page (timed out), hungaricana.hu (403), proteo.hu PDF (unreadable), imm.hu Lechner PDF (too large).

### Image candidates

- [Голубой костёл, 2012](https://commons.wikimedia.org/wiki/File:Blue-Church-Bratislava-2012.jpg) - used as `images/blue-church-2012.jpg`. Downloaded as the 1920 px Commons thumbnail: the original URL answered HTTP 429 three times.
- [Голубой костёл, 2006](https://commons.wikimedia.org/wiki/File:Pozsony_K%C3%A9k_templom.jpg) - public domain, matches but not used: 640 px.
- No licensed photo from the years of construction (1909-1913) was found on Commons.

### Images

- `images/blue-church-2012.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blue-Church-Bratislava-2012.jpg), 2012, Acediscovery, CC BY 4.0
