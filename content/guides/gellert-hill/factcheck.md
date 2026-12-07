# Fact-check

Editorial note: this guide has no manuscript. The text is written from the claims below, and every claim was checked against the linked sources on 5 December 2026, the day before the walk on Sunday, 6 December 2026.

Each section below covers one stop of `index.md`, keyed by its heading id.
Claims list the checked statements of the text with a status: `confirmed`, `corrected`, `legend`, `disputed` or `unverified`.
Every linked source was opened during the check (December 2026). Source links lists the main sources of each stop and whether they resolve and support the text.
Image candidates are the archive photos found for the stop, each with its outcome: used, not used or dropped, and why.
Images lists every file in `images.yaml` for the section. Fortepan metadata (donor, photographer, description, year) was read from the Fortepan search API that fortepan.hu itself uses; the license is the site-wide CC BY-SA 3.0 stated on fortepan.hu. A date comes from the archive description when it gives one, otherwise from the archive year. No stop is in `image_exempt`. Each downloaded file was checked visually against its description on 5 December 2026; two candidates were dropped and replaced (see `market-hall` and `saint-gellert`).

Opening status for Sunday, 6 December 2026, read from the official pages on 5 December 2026. 6 December is not a public holiday in Hungary ([Wikipedia: Public holidays in Hungary](https://en.wikipedia.org/wiki/Public_holidays_in_Hungary)), so the regular Sunday hours apply:

- Great Market Hall - open 10:00-16:00. The plan assumed a Sunday closure; the operator's page shows Sunday hours, so the guide must not say it is closed. Many stalls may still be closed on a Sunday (not on the official page, so not stated as fact).
- Cave Church - closed to sightseers on Sundays; Sunday masses at 11:00, 17:00 and 20:00. The plan said "visitors only between masses"; the church's own page says no sightseeing on Sunday at all.
- Gellért Baths - closed since 1 October 2025 for renovation, reopening planned in 2028.
- Citadella - park open 8:00-22:00 (November to March), free; exhibition «A Szabadság Bástyája» open on Sunday 10:00-18:00, last entry 16:40, adult ticket 4,900 HUF.

Stop coordinates come from OpenStreetMap objects found with Nominatim, rounded to 4 decimals:

- `customs-house` - way 25043411 (Budapesti Corvinus Egyetem, Fővám tér 8) - 47.4863, 19.0581
- `market-hall` - way 24323859 (Központi Vásárcsarnok) - 47.4866, 19.0590
- `liberty-bridge` - way 197315957 (Szabadság híd, bridge outline) - 47.4857, 19.0549
- `gellert-baths` - way 46769969 (Szent Gellért Gyógyfürdő és Uszoda) - 47.4838, 19.0510
- `cave-church` - node 9114091196 (Magyarok Nagyasszonya Sziklatemplom, cave entrance) - 47.4849, 19.0522
- `citadella` - way 829110605 (Citadella, historic=fort) - 47.4870, 19.0463
- `citadella-exhibition` - relation 20421437 (A Szabadság Bástyája, tourism=museum, the western rondella), Nominatim on 7 December 2026 - 47.4870, 19.0450
- `liberty-statue` - node 1488974596 (Szabadság-szobor) - 47.4867, 19.0480
- `saint-gellert` - node 1488905310 (Szent Gellért, historic=memorial, Szent Gellért lépcső) - 47.4896, 19.0455

Front matter dates that differ from the plan: `customs-house` is 1870-1874, not 1871-1874 (work began on 4 July 1870, handover 1 May 1874); `liberty-bridge` is 1894-1896 / 1945 / 1946 as planned. `route.distance_km` and `route.duration` are not set: the distance is computed from `map.json`.

Segments between stops (front matter `next`), checked on 5 December 2026 and again on 7 December 2026. Walk meters and paths come from `map.json` (`task map`, FOSSGIS foot router on OSM data); walk minutes add the climb per Naismith's rule (`ceil(m/75 + up/10)`), with `up` from the Open-Meteo elevation data. No stop has a walk minutes override; climb overrides are listed below. All legs are walked.

- `cave-church` -> `citadella` - no time override; `next.up: 100` overrides the climb. The router path is 773 m with 89 m of climb in `map.json`, from the 90 m surface model, which puts the start at about 135 m, above the cave entrance. Sampled every 25 m along the same router path on 7 December 2026, the finer models give 100 m of climb in EU-DEM 25 m (123 m at the entrance, 223 m at the fort) and 107 m in SRTM 30 m (117 m to 224 m), both with no descent - [OpenTopoData eudem25m](https://www.opentopodata.org/datasets/eudem/), [OpenTopoData srtm30m](https://www.opentopodata.org/datasets/srtm/). The guide uses the EU-DEM value, the finer grid; no survey height of the entrance was found (OSM has `ele` 235 only for the summit, node 963923001, west of the fort). With 100 m the computed time is 21 min. The earlier override was 20 min, from a guide to the Cave Church: "The stepped path beside the church reaches the summit in 15 to 20 minutes" (its own estimate) - [Hungary Unlocked](https://hungaryunlocked.com/gellert-hill-cave-church/). The computed time is within 3 minutes of it, so the time override was removed on 7 December 2026.
- `liberty-statue` -> `saint-gellert` - computed time (601 m, no climb): the leg goes downhill on stairs.
- `gellert-baths` -> `cave-church` - computed time (147 m): a short rise from the street to the cave entrance.
- `liberty-bridge` -> `gellert-baths` - `map.json` shows 40 m of climb and 12 m of descent on a flat riverbank leg. It is a bump in the surface model (the hotel and the foot of the hill), not a real climb. `next.up: 0` and `next.down: 0` override it, so the leg takes the flat pace of 6 min.
- `market-hall` -> `liberty-bridge` - `map.json` shows 22 m of descent on a flat walk through Pest to the bridgehead, noise of the surface model. `next.down: 0` overrides it.

## customs-house

Главная таможня

### Claims

- **confirmed** Здание построено по проекту Миклоша Ибля в стиле неоренессанса; работы начаты летом 1870 года (4 июля), здание сдано 1 мая 1874 года - [Wikipedia HU](https://hu.wikipedia.org/wiki/Fővámház), [We Love Budapest](https://welovebudapest.com/cikk/2024/05/10/latnivalok-es-kultura-fovamhaz-fovam-ter-ybl-miklos-corvinus-egyetem-epulete/)
- **confirmed** Это была главная таможня: в здании работали таможенные службы и финансовая дирекция Пешта; таможней оно оставалось до Второй мировой войны - [Wikipedia HU](https://hu.wikipedia.org/wiki/Fővámház)
- **confirmed** Внутрь здания заходили железнодорожные вагоны: путь около 146 м через первый этаж и поворотный круг Ganz; из Дуная в подвал вели четыре туннеля со шлюзами, замурованные в 1941 году - [Wikipedia HU](https://hu.wikipedia.org/wiki/Fővámház)
- **confirmed** В конце войны здание стало опорным пунктом, горело три недели, уцелели в основном внешние стены; восстановление началось в 1946-1947 годах - [Wikipedia HU](https://hu.wikipedia.org/wiki/Fővámház)
- **confirmed** С 1950/51 учебного года здесь экономический университет (в социалистические годы - имени Карла Маркса), сегодня главный корпус Университета Корвина - [Wikipedia HU](https://hu.wikipedia.org/wiki/Fővámház), [Eduline](https://eduline.hu/campus-life/20190916_Corvinus-tortenet)
- **confirmed** В народе здание насмешливо называли «sóhivatal» (соляная контора) - намёк на бюрократию и на соляной рынок, который раньше был на площади - [We Love Budapest](https://welovebudapest.com/cikk/2024/05/10/latnivalok-es-kultura-fovamhaz-fovam-ter-ybl-miklos-corvinus-egyetem-epulete/)

### Source links

- Wikipedia HU (Fővámház) - resolves; supports Ybl, 1870-1874, the customs offices, the rail track, the Danube tunnels, the war damage and the university.
- Eduline (Corvinus history) - resolves; supports Ybl, 1874, very serious war damage (December 1944 to February 1945) and the university move in 1950/51; does not say which walls survived.
- We Love Budapest (Fővámház, 2024) - resolves; supports 4 July 1870, 1 May 1874 and the nickname «sóhivatal».

### Image candidates

- [Главная таможня со стороны набережной, около 1874](https://fortepan.hu/en/photos/?id=82074) - used as `images/customs-house-c1874.jpg`.
- [Парадный двор таможни, около 1874](https://fortepan.hu/en/photos/?id=82079) - used as `images/customs-house-courtyard-c1874.jpg`: the courtyard is today the university's aula.
- [Таможня с горы Геллерт, около 1878](https://fortepan.hu/en/photos/?id=82082) - matches but not used: the building is small in a city panorama.
- [Площадь Фёвам, 1904](https://fortepan.hu/en/photos/?id=52702) - matches but not used: two images per stop are enough.

### Images

- `images/customs-house-c1874.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82074), c. 1874, Klösz György, CC BY-SA 3.0
- `images/customs-house-courtyard-c1874.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82079), c. 1874, Klösz György, CC BY-SA 3.0

## market-hall

Центральный рынок

### Claims

- **confirmed** Конкурс 1892 года, девять проектов, победил Шамуэль Печ; строительство с 1894 года, около двух лет - [Nagycsarnok (история)](https://piaconline.hu/nagycsarnok/a-nagycsarnok-tortenete), [Wikipedia HU](https://hu.wikipedia.org/wiki/Központi_Vásárcsarnok)
- **confirmed** 30 июня 1896 года пожар повредил почти готовую крышу; открытие перенесли, рынок открыт 15 февраля 1897 года, речь произнёс премьер-министр Деже Банфи - [Nagycsarnok (история)](https://piaconline.hu/nagycsarnok/a-nagycsarnok-tortenete), [Daily News Hungary](https://dailynewshungary.com/15th-of-february-the-opening-of-the-great-market-hall)
- **confirmed** Цветная черепица крыши и керамика фасада - завода Жолнаи в Пече - [Nagycsarnok (история)](https://piaconline.hu/nagycsarnok/a-nagycsarnok-tortenete), [Wikipedia HU](https://hu.wikipedia.org/wiki/Központi_Vásárcsarnok)
- **confirmed** Главный неф 150 м длиной и 28 м высотой; у рынка была своя железнодорожная ветка и подземный ход к набережной; ветка работала до 1965 года - [Wikipedia HU](https://hu.wikipedia.org/wiki/Központi_Vásárcsarnok)
- **confirmed** Пострадал во Второй мировой войне; закрыт в 1991 году как аварийный; премия FIABCI Prix d'Excellence 1999 года - [Nagycsarnok (история)](https://piaconline.hu/nagycsarnok/a-nagycsarnok-tortenete), [Wikipedia HU](https://hu.wikipedia.org/wiki/Központi_Vásárcsarnok), [Wikipedia EN](https://en.wikipedia.org/wiki/Great_Market_Hall_(Budapest))
- **disputed** Конец реставрации: piaconline.hu - 1994, Wikipedia EN - повторное открытие в 1997 году. The text says "в середине 1990-х" and names both years - [Nagycsarnok (история)](https://piaconline.hu/nagycsarnok/a-nagycsarnok-tortenete), [Wikipedia EN](https://en.wikipedia.org/wiki/Great_Market_Hall_(Budapest))
- **confirmed** Среди известных посетителей - Франц Иосиф, Вильгельм II и Маргарет Тэтчер - [Wikipedia HU](https://hu.wikipedia.org/wiki/Központi_Vásárcsarnok)
- **confirmed** Часы работы: пн-пт 6:00-18:00, сб 6:00-16:00, вс 10:00-16:00; в официальные праздники закрыто. 6 декабря 2026 года, воскресенье, рынок открыт с 10 до 16 - [Nagycsarnok](https://piaconline.hu/nagycsarnok), [Nyitvatartás](https://piaconline.hu/nyitvatartas), [Wikipedia: Public holidays in Hungary](https://en.wikipedia.org/wiki/Public_holidays_in_Hungary)
- **unverified** В воскресенье часть прилавков и ресторан на галерее закрыты. Only a travel blog (hungaryunlocked.com) says so; the operator's page does not. The text may say "часть лавок может не работать" only as advice, not as fact.

### Source links

- piaconline.hu (Nagycsarnok, Nyitvatartás) - resolve; the operator's pages; support the hours including Sunday 10:00-16:00.
- Daily News Hungary (15 February) - resolves; supports the opening on 15 February 1897 and Pecz Samu.
- piaconline.hu (A Nagycsarnok története) - resolves; supports the competition, the fire, the opening, Zsolnay and 1991-1994; does not mention FIABCI or Thatcher.
- Wikipedia EN (Great Market Hall) - resolves; gives the re-opening as 1997, not 1994; the end of the restoration is marked disputed.

### Image candidates

- [Площадь Фёвам и рынок, 1904](https://fortepan.hu/en/photos/?id=277700) - used as `images/market-hall-1904.jpg`.
- [Осенняя ярмарка в зале рынка, 1936](https://fortepan.hu/en/photos/?id=304970) - dropped after the visual check: a close-up of one fruit stall with visitors, the hall itself is barely visible.
- [Главный неф рынка, 1970](https://fortepan.hu/en/photos/?id=25932) - used as `images/market-hall-1970.jpg`: the nave seen from the gallery, with the roof trusses; replaces 304970.
- [Рыбный прилавок, 1940](https://fortepan.hu/en/photos/?id=134635) - matches but not used: a close-up of one counter shows less of the hall.
- [Аркада у главного входа, 1967](https://fortepan.hu/en/photos/?id=196161) - matches but not used: two images per stop are enough.

### Images

- `images/market-hall-1904.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=277700), 1904, Deutsche Fotothek / Brück und Sohn, CC BY-SA 3.0
- `images/market-hall-1970.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=25932), 1970, Ferencvárosi Helytörténeti Gyűjtemény, CC BY-SA 3.0

## liberty-bridge

Мост Свободы

### Claims

- **confirmed** Проект Яноша Фекетехази, строительство 1894-1896 годов, к тысячелетию Венгрии; на вершинах опор - бронзовые птицы турул - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság_híd), [Wikipedia EN](https://en.wikipedia.org/wiki/Liberty_Bridge_(Budapest))
- **confirmed** Открыт 4 октября 1896 года в присутствии Франца Иосифа и назван в его честь - мост Франца Иосифа - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság_híd), [We Love Budapest](https://welovebudapest.com/cikk/2023/09/25/hajdanan-kekben-is-pompazott-mert-nem-volt-zold-festek-a-szabadsag-hid-tortenete/)
- **confirmed** Последнюю, серебряную заклёпку на пештской опоре император вставил сам - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság_híd), [Wikipedia EN](https://en.wikipedia.org/wiki/Liberty_Bridge_(Budapest))
- **disputed** Судьба серебряной заклёпки: по одной версии, проверка в 1960-х годах показала, что её украли; по другой, она пропала в 1956 году. Ни один источник не приводит документа - [We Love Budapest](https://welovebudapest.com/cikk/2023/09/25/hajdanan-kekben-is-pompazott-mert-nem-volt-zold-festek-a-szabadsag-hid-tortenete/), [Best of Budapest](https://bestofbudapest.com/en/news/liberty-bridge-short-but-mysterious.html)
- **confirmed** 16 января 1945 года отступавшие немецкие войска взорвали среднюю часть моста; понтонный мост снесло льдом в январе 1946 года - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság_híd), [We Love Budapest](https://welovebudapest.com/cikk/2023/09/25/hajdanan-kekben-is-pompazott-mert-nem-volt-zold-festek-a-szabadsag-hid-tortenete/)
- **confirmed** Первый восстановленный постоянный мост Будапешта; открыт 20 августа 1946 года под именем мост Свободы - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság_híd), [Wikipedia EN](https://en.wikipedia.org/wiki/Liberty_Bridge_(Budapest)), [Fortepan 285871](https://fortepan.hu/en/photos/?id=285871)
- **confirmed** После войны мост покрасили в серо-голубой цвет, потому что другой краски не было; зелёный цвет вернули в 1980-х - [We Love Budapest](https://welovebudapest.com/cikk/2023/09/25/hajdanan-kekben-is-pompazott-mert-nem-volt-zold-festek-a-szabadsag-hid-tortenete/)
- **confirmed** Реконструкция 2007-2009 годов; с 2016 года летом мост по выходным отдают пешеходам («Szabihíd») - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság_híd)

### Source links

- Wikipedia HU (Szabadság híd) - resolves; supports the designer, the dates, the rivet, 1945, 1946 and 2007-2009.
- We Love Budapest (2023) - resolves; supports 4 October 1896, the rivet theft found in the 1960s, the blue paint.
- Best of Budapest - resolves; says the rivet disappeared in 1956; the source of the dispute.
- A museum archive page (mnl.gov.hu) in the search results gives the renaming as 20 August 1945; Wikipedia HU and Fortepan 285871 give 1946. The text keeps 1946.

### Image candidates

- [Строительство моста, 1896](https://fortepan.hu/en/photos/?id=204236) - used as `images/liberty-bridge-1896.jpg`.
- [Разрушенный мост, 1945](https://fortepan.hu/en/photos/?id=155561) - used as `images/liberty-bridge-1945.jpg`.
- [Открытие моста Свободы 20 августа 1946 года](https://fortepan.hu/en/photos/?id=285871) - used as `images/liberty-bridge-1946.jpg`.
- [Мост и гора Геллерт с пештской набережной, 1897](https://fortepan.hu/en/photos/?id=204235) - matches but not used: the stop already has three images.
- [Восстановление моста у будайской опоры, 1946](https://fortepan.hu/en/photos/?id=52106) - matches but not used: the opening day photo tells the same story.

### Images

- `images/liberty-bridge-1896.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=204236), 1896, Plohn József, CC BY-SA 3.0
- `images/liberty-bridge-1945.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=155561), 1945, Fortepan, CC BY-SA 3.0
- `images/liberty-bridge-1946.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=285871), 1946-08-20, Gara család, CC BY-SA 3.0

## gellert-baths

Купальня Геллерт

### Claims

- **confirmed** Горячие источники у подножия горы использовали издавна: в XIII веке Андраш II основал здесь госпиталь и купальню, при османах здесь была баня, её описал Эвлия Челеби; позднее - «Грязевая купальня» (Sáros fürdő) - [Wikipedia HU](https://hu.wikipedia.org/wiki/Gellért_gyógyfürdő)
- **confirmed** Купальня и отель построены в 1912-1918 годах по проекту Артура Шебештьена, Армина Хегедюша и Изидора Штерка, поздний модерн (сецессион) - [Wikipedia HU](https://hu.wikipedia.org/wiki/Gellért_gyógyfürdő), [Wikipedia EN: Hotel Gellért](https://en.wikipedia.org/wiki/Hotel_Gell%C3%A9rt)
- **confirmed** Отель, построенный вместе с купальней, открыт 26 сентября 1918 года, в конце войны; отдельной даты открытия купальни источники не дают - [Wikipedia EN: Hotel Gellért](https://en.wikipedia.org/wiki/Hotel_Gell%C3%A9rt)
- **confirmed** Волновой бассейн построен в 1926-1927 годах - [Wikipedia HU](https://hu.wikipedia.org/wiki/Gellért_gyógyfürdő)
- **confirmed** В 1945 году здание сильно пострадало; крыло со стороны Дуная восстановили только в 1961 году - [Wikipedia HU](https://hu.wikipedia.org/wiki/Gellért_gyógyfürdő)
- **confirmed** Купальня закрыта с 1 октября 2025 года на реконструкцию вместе с соседним отелем; открытие планируется в 2028 году. 6 декабря 2026 года она закрыта - [gellertfurdo.hu](https://www.gellertfurdo.hu/), [444](https://444.hu/2025/09/25/ot-nap-mulva-2028-ig-bezar-a-gellert-furdo)
- **unverified** Сроки стройки: 444 писал, что работы в купальне начнутся осенью 2026 года после одобрения кредита. No source opened on 5 December 2026 says whether the works have started; the text says only "закрыта на реконструкцию".

### Source links

- gellertfurdo.hu - resolves; the operator's notice: closed from 1 October 2025, reopening expected in 2028.
- 444.hu (25 September 2025) - resolves; supports the closure, the reason and 2028.
- Wikipedia HU (Gellért gyógyfürdő) - resolves; supports the history, the architects and the war damage; gives no opening day.
- Wikipedia EN (Hotel Gellért) - resolves; supports the hotel opening on 26 September 1918 and the three architects.

### Image candidates

- [Гора Геллерт и «Грязевая купальня», 1894](https://fortepan.hu/en/photos/?id=82453) - used as `images/saros-furdo-1894.jpg`: the site before the present building, with the Citadella above.
- [Волновой бассейн, 1928](https://fortepan.hu/en/photos/?id=136014) - used as `images/gellert-baths-1928.jpg`.
- [Купальня Геллерт, 1930](https://fortepan.hu/en/photos/?id=41586) - matches but not used: the wave pool photo is clearer.
- [Вестибюль купальни, 1936](https://fortepan.hu/en/photos/?id=150943) - matches but not used: two images per stop are enough.

### Images

- `images/saros-furdo-1894.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82453), 1894, Klösz György, CC BY-SA 3.0
- `images/gellert-baths-1928.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=136014), 1928, Fortepan/Album020, CC BY-SA 3.0

## cave-church

Пещерная церковь

### Claims

- **legend** Пещеру называют пещерой святого Ивана: по преданию, здесь жил отшельник, лечивший больных тёплой водой источника у подножия горы. Contemporary records of the hermit are not known - [Wikipedia EN: Gellért Hill Cave](https://en.wikipedia.org/wiki/Gell%C3%A9rt_Hill_Cave)
- **confirmed** Идея церкви в пещере возникла в 1924 году у венгерских паломников, побывавших в Лурде; проект Кальмана Лукса - [Wikipedia HU](https://hu.wikipedia.org/wiki/Magyarok_Nagyasszonya-sziklatemplom), [Sziklatemplom: látnivalók](https://sziklatemplom.hu/latnivalok/)
- **confirmed** Освящена в 1926 году - [Wikipedia EN: Gellért Hill Cave](https://en.wikipedia.org/wiki/Gell%C3%A9rt_Hill_Cave)
- **confirmed** 14 мая 1934 года сюда пришли монахи-паулины, тогда же пристроен неороманский монастырь - [Wikipedia HU](https://hu.wikipedia.org/wiki/Magyarok_Nagyasszonya-sziklatemplom)
- **confirmed** В 1950 году орден запрещён; в пасхальный понедельник 1951 года монахов арестовали; настоятеля Ференца Везера приговорили к смерти - [Wikipedia HU](https://hu.wikipedia.org/wiki/Magyarok_Nagyasszonya-sziklatemplom), [Wikipedia EN: Gellért Hill Cave](https://en.wikipedia.org/wiki/Gell%C3%A9rt_Hill_Cave)
- **disputed** Когда замуровали вход: Wikipedia EN связывает это с 1951 годом, Wikipedia HU называет 1960 год и начало 1960-х, сайт церкви - 1960-е годы; бетонная стена толщиной 1,5-2 м. The text says "в 1960-е годы", following the church's own page - [Sziklatemplom: látnivalók](https://sziklatemplom.hu/latnivalok/), [Wikipedia HU](https://hu.wikipedia.org/wiki/Magyarok_Nagyasszonya-sziklatemplom), [Wikipedia EN: Gellért Hill Cave](https://en.wikipedia.org/wiki/Gell%C3%A9rt_Hill_Cave)
- **confirmed** Церковь вновь открыта 27 августа 1989 года - [Wikipedia HU](https://hu.wikipedia.org/wiki/Magyarok_Nagyasszonya-sziklatemplom), [Wikipedia EN: Gellért Hill Cave](https://en.wikipedia.org/wiki/Gell%C3%A9rt_Hill_Cave)
- **confirmed** Резьбу во внутреннем зале десять лет делал резчик Бела Ференц, уроженец Трансильвании из Калифорнии, и подарил её ордену; в наружной пещере - статуя Лурдской Богоматери - [Sziklatemplom: látnivalók](https://sziklatemplom.hu/latnivalok/)
- **confirmed** Для туристов открыто пн-сб 9:30-19:30, не во время мессы в 17:00, по билету. В воскресенье осмотр закрыт; воскресные мессы в 11:00, 17:00 и 20:00. 6 декабря 2026 года войти можно только на мессу - [Sziklatemplom: látnivalók](https://sziklatemplom.hu/latnivalok/), [Sziklatemplom: szertartások](https://sziklatemplom.hu/szertartasok/)
- **confirmed** `price: 1400` - билет для осмотра 1400 Ft, checked 7 December 2026 - [Sziklatemplom: látnivalók](https://sziklatemplom.hu/latnivalok/)
- **unverified** `visit: 15` - an estimate for the outer and inner cave; the church gives no visit length.

### Source links

- sziklatemplom.hu (home, látnivalók, szertartások) - resolve; the church's own pages; support the hours, the Sunday closure, the mass times, 1950, the 1960s wall, 1989 and the carvings. The Advent rorate mass at 6:00 replaces only the weekday 8:30 mass.
- Wikipedia HU (Magyarok Nagyasszonya-sziklatemplom) - resolves; supports 1924, Lux Kálmán, 1934, 1951 and 27 August 1989; does not explain the name Iván-barlang.
- Wikipedia EN (Gellért Hill Cave) - resolves; supports 1926, the hermit legend, 1951 and 1989.

### Image candidates

- [Пещерная церковь с площади Святого Геллерта, 1937](https://fortepan.hu/en/photos/?id=18298) - used as `images/cave-church-1937.jpg`.
- [Замурованная пещерная церковь, 1969](https://fortepan.hu/en/photos/?id=252528) - used as `images/cave-church-1969.jpg`: the walled-up entrance seen from the Gellért Hotel.
- [Вход в пещерную церковь, 1946](https://fortepan.hu/en/photos/?id=78835) - matches but not used: two images per stop are enough.
- [Площадь Святого Геллерта, 1966](https://fortepan.hu/en/photos/?id=292583) - matches (the walled-up church) but not used: 252528 shows the wall more closely.

### Images

- `images/cave-church-1937.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=18298), 1937, Saly Noémi, CC BY-SA 3.0
- `images/cave-church-1969.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=252528), 1969, Domonkos Endre, CC BY-SA 3.0

## citadella

Цитадель

### Claims

- **confirmed** До крепости на вершине стояла обсерватория (1813-1815); в 1849 году её разрушил ответный австрийский огонь по венгерской батарее - [Wikipedia HU](https://hu.wikipedia.org/wiki/Citadella_(Budapest))
- **confirmed** Крепость построена после подавления революции 1848-1849 годов, в 1851-1854 годах, по проекту Эммануэля Цитты; в июне 1854 года вошёл австрийский гарнизон; места для 60 орудий - [Wikipedia EN](https://en.wikipedia.org/wiki/Citadella), [Wikipedia HU](https://hu.wikipedia.org/wiki/Citadella_(Budapest))
- **confirmed** После соглашения 1867 года крепость потеряла военный смысл; город получил её по закону 1894 года; гарнизон ушёл в конце 1890-х годов, ворота символически повредили - [Wikipedia EN](https://en.wikipedia.org/wiki/Citadella), [Wikipedia HU](https://hu.wikipedia.org/wiki/Citadella_(Budapest))
- **disputed** Год ухода гарнизона и символического пролома: Wikipedia EN - 1897, Wikipedia HU - 1899 (передача городу в конце октября 1897 года). The text says "в конце 1890-х" - [Wikipedia EN](https://en.wikipedia.org/wiki/Citadella), [Wikipedia HU](https://hu.wikipedia.org/wiki/Citadella_(Budapest))
- **confirmed** Во время осады 1944-1945 годов здесь была немецкая и венгерская зенитная позиция; с 1961 года - отель и ресторан; с 2014 года закрыта - [Wikipedia HU](https://hu.wikipedia.org/wiki/Citadella_(Budapest))
- **confirmed** После реконструкции открыта 5 апреля 2026 года; внутренний парк и прогулка по стенам бесплатны; в западной круглой башне (рондели) открылась платная выставка - [Wikipedia HU](https://hu.wikipedia.org/wiki/Citadella_(Budapest)), [Wikipedia EN](https://en.wikipedia.org/wiki/Citadella), [Telex](https://telex.hu/belfold/2026/04/05/citadella-felujitas-gellerthegy-atadas)
- **confirmed** Парк с ноября по март открыт 8:00-22:00; парк, стены и статуя Свободы - бесплатно - [Citadella](https://citadella.hu/), [Citadella: park](https://citadella.hu/hu/park)
- **unverified** `visit: 15` - an estimate for a walk along the walls; the site gives no visit length.

### Source links

- citadella.hu (home, park) - resolve; the site's own pages; support the park hours and the free areas; no notice for December 2026.
- Wikipedia HU (Citadella) - resolves; supports the observatory, Zitta, the 1894 law, WWII, 1961 and 5 April 2026; gives 1856 as full completion.
- Wikipedia EN (Citadella) - resolves; supports 1851-1854, sixty cannons, 1897 and 5 April 2026.
- Telex (5 April 2026) - resolves; supports the handover on 5 April 2026 and the free park.
- Infostart and Time Out gave earlier planned dates (28 March 2026, Easter Sunday); the text uses 5 April 2026.

### Image candidates

- [Цитадель, 1903](https://fortepan.hu/en/photos/?id=277644) - used as `images/citadella-1903.jpg`.
- [Цитадель с юго-запада, 1918](https://fortepan.hu/en/photos/?id=21259) - matches but not used: the 1903 photo is earlier, one image is enough here because `gellert-baths` already shows the Citadella in 1894.
- [Цитадель и статуя Свободы, 1953](https://fortepan.hu/en/photos/?id=51898) - matches but not used: it belongs to `liberty-statue`, which has its own images.

### Images

- `images/citadella-1903.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=277644), 1903, Deutsche Fotothek / Brück und Sohn, CC BY-SA 3.0

## citadella-exhibition

Выставка «Бастион свободы»

Added stop: the exhibition was visited on the walk. Its text moved here from `citadella`. Checked 7 December 2026.

### Claims

- **confirmed** Выставка «A Szabadság Bástyája» открылась вместе с обновлённой Цитаделью (5 апреля 2026 года) - [Wikipedia HU](https://hu.wikipedia.org/wiki/Citadella_(Budapest)), [Telex](https://telex.hu/belfold/2026/04/05/citadella-felujitas-gellerthegy-atadas)
- **confirmed** Занимает западный рондель, около 1700 м² - [Economx](https://www.economx.hu/belfold/2026/03/16/citadella-nyitas-budapest-kiallitas-825498/); двухэтажная круглая башня, стены очищены от штукатурки до камня - [Telex](https://telex.hu/belfold/2026/04/05/citadella-felujitas-gellerthegy-atadas)
- **confirmed** Замысел - за часовую прогулку рассказать историю Венгрии через самые славные, героические и драматичные моменты; залы с проекциями и кинематографическими эффектами; от Эмеше и Турула, кровного договора и обретения родины до Геллерта, Нандорфехервара, Мохача и турок; отдельный зал Трианона с копией стола; комната допросов ÁVH; зал бывшего панорамного ресторана, где рассказ доходит до Ракоци - [Telex](https://telex.hu/belfold/2026/04/05/citadella-felujitas-gellerthegy-atadas)
- **confirmed** Историки Янош Б. Сабо, Роберт Херманн и Пал Хатош назвали выставку зрелищной, но полной фактических ошибок («látványos, ám tárgyi tévedésekkel teli») - [Wikipedia HU](https://hu.wikipedia.org/wiki/Citadella_(Budapest)), citing Válasz Online (26 May 2026)
- **confirmed** Выставка открыта 10:00-18:00 (в пятницу 12:00-20:00), последний вход в 16:40 (в пятницу 18:40); билеты на время, время на билете - начало 20-минутного окна для входа - [Citadella: jegyinformáció](https://citadella.hu/hu/jegyinformacio)
- **confirmed** `price: 4900` - взрослый билет 4900 Ft - [Citadella: jegyinformáció](https://citadella.hu/hu/jegyinformacio)
- **confirmed** С билетом можно подняться на полукруглую крышу-террасу ронделя; по пути - стеклянный мост; во внутреннем дворе башни небольшой бассейн - [Telex](https://telex.hu/belfold/2026/04/05/citadella-felujitas-gellerthegy-atadas)
- **unverified** `visit: 60` - Telex describes the exhibition as a one-hour walk; the official page gives no visit length.

### Source links

- citadella.hu (jegyinformacio) - resolves; supports the hours, the timed tickets and the prices; does not describe the content.
- Telex (5 April 2026) - resolves; supports the rooms, the one-hour walk, the restaurant room and the roof terrace; gives the ticket as 4,000 HUF, the current official price is 4,900 HUF.
- Economx (16 March 2026) - resolves; supports the western rondella and about 1,700 m².
- Wikipedia HU (Citadella) - resolves; supports the western bastion and the historians' criticism; the Válasz Online article it cites was not opened.

### Image candidates

- Wikimedia Commons category "Bastion of Hungarian Freedom 2026" - photos by Elekes Andor from the opening day, 5 April 2026, CC BY 4.0. None shows the inside of the exhibition, and the camera positions do not show which photo has the western rondella, so the caption says only "the renewed Citadella". Used (16); the others show the park, the views and the crowd.
- Fortepan photos of the Citadella (7596, 50727, 100469) - not used: it is not clear which bastion they show.

### Images

- `images/citadella-2026.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bastion_of_Hungarian_Freedom_2026_(16).jpg), 5 April 2026, Elekes Andor, CC BY 4.0; checked visually on 7 December 2026

## liberty-statue

Статуя Свободы

### Claims

- **confirmed** Скульптор Жигмонд Кишфалуди Штробл; открыта 4 апреля 1947 года как памятник освобождения (Felszabadulási emlékmű) - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság-szobor_(Budapest))
- **confirmed** Фигура 14 м, с постаментом около 40 м; по сторонам факелоносец и драконоборец; фигура советского солдата впереди - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság-szobor_(Budapest))
- **confirmed** В 1956 году фигуру советского солдата свалили, в 1958 году поставили новую; в 1992 году её увезли в Мементо-парк - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság-szobor_(Budapest)), [Wikipedia HU: Citadella](https://hu.wikipedia.org/wiki/Citadella_(Budapest)), [Fortepan 39864](https://fortepan.hu/en/photos/?id=39864)
- **confirmed** Новая надпись (1993) посвящена всем, кто отдал жизнь за независимость, свободу и благополучие Венгрии - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság-szobor_(Budapest))
- **legend** Статуя будто бы сделана для памятника Иштвану Хорти, сыну регента, погибшему в 1942 году; на деле заказ на памятник Хорти был, но не выполнен, эскизы не похожи, сам скульптор эту историю опровергал - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság-szobor_(Budapest))
- **confirmed** Реставрация 2023-2024 годов; летом 2025 года на постаменте появился крест, что вызвало споры, в том числе возражения наследников скульптора - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szabadság-szobor_(Budapest)), [Wikipedia HU: Citadella](https://hu.wikipedia.org/wiki/Citadella_(Budapest))
- **confirmed** Статуя стоит в бесплатной части территории Цитадели - [Citadella: jegyinformáció](https://citadella.hu/hu/jegyinformacio)

### Source links

- Wikipedia HU (Szabadság-szobor) - resolves; supports the sculptor, 1947, the side figures, 1956, 1992, the 1993 inscription and the Horthy legend; gives the Soviet figure as 4 m and 6 m in different places, so the text gives no height for it.

### Image candidates

- [Памятник освобождения, 1947](https://fortepan.hu/en/photos/?id=204327) - used as `images/liberty-statue-1947.jpg`.
- [Распиливание сваленной фигуры советского солдата, 1956](https://fortepan.hu/en/photos/?id=146970) - used as `images/liberty-statue-1956.jpg`.
- [Свержение фигуры советского солдата, 1956](https://fortepan.hu/en/photos/?id=39864) - matches but not used: 146970 shows the fallen figure more clearly; kept as a source link.
- [Драконоборец, 1955](https://fortepan.hu/en/photos/?id=7584) - matches but not used: two images per stop are enough.

### Images

- `images/liberty-statue-1947.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=204327), 1947, Somlói Miklós dr., CC BY-SA 3.0
- `images/liberty-statue-1956.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=146970), 1956, Klausz Ádám, CC BY-SA 3.0

## saint-gellert

Памятник святому Геллерту

### Claims

- **confirmed** Геллерт (Герард) родом из Венеции; в 1015 году попал в Венгрию, король Иштван поручил ему воспитание принца Имре; с 1030 года первый епископ Чанада - [Wikipedia HU](https://hu.wikipedia.org/wiki/Gellért_püspök)
- **confirmed** Погиб в 1046 году во время языческого восстания Ваты; в 1083 году канонизирован вместе с Иштваном и Имре; гора названа его именем - [Wikipedia HU](https://hu.wikipedia.org/wiki/Gellért_püspök), [Wikipedia EN](https://en.wikipedia.org/wiki/Gerard_of_Csanád)
- **disputed** Дата гибели: 24 сентября - традиционный день памяти (установлен в 1091 году); современные исследования называют 29 августа 1046 года. The text gives only the year - [Wikipedia HU](https://hu.wikipedia.org/wiki/Gellért_püspök), [Wikipedia EN](https://en.wikipedia.org/wiki/Gerard_of_Csanád)
- **legend** Как он погиб: по одной версии, его сбросили с горы (тогда Келенхедь) в двухколёсной повозке, а внизу добили; по другой - забили камнями и пронзили копьём; рассказ о бочке с гвоздями - поздняя неподтверждённая версия - [Wikipedia HU](https://hu.wikipedia.org/wiki/Gellért_püspök), [Wikipedia EN](https://en.wikipedia.org/wiki/Gerard_of_Csanád)
- **confirmed** Памятник 1904 года: бронзовая фигура святого (7 м) работы Дьюлы Янковича, каменная фигура обращённого язычника работы Аладара Гардоша, полукруглая колоннада по проекту Имре Франчека; ниже - водопад; лестница 1901-1902 годов - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szent_Gellért-szobor)
- **confirmed** Памятник стоит над будайским концом моста Елизаветы, на месте, где, по преданию, погиб Геллерт - [Wikipedia HU](https://hu.wikipedia.org/wiki/Szent_Gellért-szobor)

### Source links

- Wikipedia HU (Gellért püspök) - resolves; supports Venice, 1015, Imre, Csanád, 1046, the cart account, 29 August and 1083; does not mention the barrel.
- Wikipedia EN (Gerard of Csanád) - resolves; gives both death accounts and calls the spiked barrel "unverified".
- Wikipedia HU (Szent Gellért-szobor) - resolves; supports the sculptors, the architect, 1904, 7 m and the stairs.

### Image candidates

- [Памятник святому Геллерту и лестница, 1905](https://fortepan.hu/en/photos/?id=277752) - used as `images/saint-gellert-1905.jpg`.
- [Статуя святого Геллерта, 1907](https://fortepan.hu/en/photos/?id=15049) - dropped after the visual check: the negative is scratched and fogged.
- [Статуя святого Геллерта, 1935](https://fortepan.hu/en/photos/?id=230856) - used as `images/saint-gellert-1935.jpg`: a close view of the statue with the stone figure of the converted pagan at its foot; replaces 15049.
- [Мост Елизаветы и памятник, 1905](https://fortepan.hu/en/photos/?id=210953) - matches but not used: two images per stop are enough.
- Miniature of Gellért's martyrdom in the Chronicon Pictum - not found on Wikimedia Commons (searched the Chronicon Pictum category and the Képes krónika page files); not used.

### Images

- `images/saint-gellert-1905.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=277752), 1905, Deutsche Fotothek / Brück und Sohn, CC BY-SA 3.0
- `images/saint-gellert-1935.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=230856), 1935, Gara család, CC BY-SA 3.0
