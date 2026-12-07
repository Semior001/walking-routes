# Fact-check

Editorial note from the manuscript, kept verbatim:

> Текст извлечён из исправленной версии PDF. Архивные ссылки — кандидаты: перед использованием сверить описание, дату, автора, права и соответствие изображения. Не считать текст полностью фактчекнутым.

Each section below covers one stop or timeline section of `index.md`, keyed by its heading id.
Claims list the checked statements of the text with a status: `confirmed`, `corrected`, `legend`, `disputed` or `unverified`.
Every linked source was opened during the check (December 2026). Source links lists the manuscript's own "Источники текста" links and whether they resolve and support the text.
Image candidates are the manuscript links, each with the outcome of the image pass: used, not used or dropped, and why.
Images lists every file in `images.yaml` for the section. Fortepan metadata (donor, photographer, description, year) was read from the Fortepan search API that fortepan.hu itself uses; the license is the site-wide CC BY-SA 3.0 stated on fortepan.hu. Wikimedia Commons metadata (author, date, license) was read from the `imageinfo`/`extmetadata` API. A date comes from the archive description when it gives one, otherwise from the archive year. No stop is in `image_exempt`.

No narrative paragraph needed a factual correction, so there are no `corrected` blocks yet. An independent review pass re-checked the disputed and unverified claims, the front matter dates and the coordinates; it found no factual error in `index.md` and upgraded several claims with newly opened sources. Two legend paragraphs (Chain Bridge lions, Szép Ilonka) are wrapped in `aside type="legend"`; the other legends and disputed points already carry an inline qualifier in the manuscript text.

Stop coordinates in the front matter come from OpenStreetMap objects (Nominatim and Overpass), rounded to 4 decimals. `route.distance_km` and `route.duration` are omitted: the manuscript gives neither. The distance is computed from `map.json`.

Segments between stops (front matter `next`), checked on 5 December 2026. Walk meters and paths come from `map.json` (`task map`, FOSSGIS foot router on OSM data); walk minutes add the climb per Naismith's rule (`ceil(m/75 + up/10)`), no stop has a walk minutes override; climb overrides are listed below.

- `mcdonalds` -> `chain-bridge` - `map.json` shows 30 m of climb and 40 m of descent on a flat walk through Pest. It is noise of the surface model (buildings along the street), not a real climb. `next.up: 0` and `next.down: 0` override it, so the leg takes the flat pace of 30 min and adds nothing to the route climb.
- `palace-empires` -> `history-museum` (12 m up) and `history-museum` -> `eugene-of-savoy` (17 m down) - **unverified**: the legs are about 110 m long on the palace terraces, and the values follow a 15 m step between two cells of the surface model, not a measured height.

- `chain-bridge` -> `disz-ter` - bus 16, 10 min. The text says to look at the lions and portals "при проезде в Буду", so the bridge is crossed by bus; bus 16 crosses the Chain Bridge and stops at Dísz tér. In the published BKK timetable Dísz tér -> Széchenyi István tér (the Pest end of the bridge) takes 10 minutes (Saturday 5 December 2026: 18:48 -> 18:58) - [Transit: BKK bus 16](https://transitapp.com/en/region/budapest/bkk/bus-16). Only the downhill direction is listed there; the uphill trip is taken as the same. Waiting time is not included.
- `palace-medieval` -> `palace-empires`, `matthias-church` -> `sisi` - `none`: the next stop is told at the same building.
- `batthyany-ter` -> `parliament` - `none`: the Parliament is told from Batthyány tér across the river.
- `chain-bridge` -> `disz-ter` fare: `price: 500`, the BKK single ticket (vonaljegy) at 500 Ft - [BKK: jegy- és bérletárak](https://bkk.hu/jegyek-es-berletek/arak/), checked 7 December 2026.
- The Buda Castle Funicular was considered for the climb and not used: its upper station is at Szent György tér, past Sándor Palace and the Turul, so the stops would be walked out of order - [BKV: Buda Castle Funicular](https://www.bkv.hu/en/content/buda_castle_funicular).

## nyugati

Западный вокзал

### Claims

- **confirmed** Вокзал стоит на месте станции, открытой 15 июля 1846 года; оттуда шла первая венгерская железная дорога Пешт - Вац - [MÁV](https://megallo.mavcsoport.hu/anno/budapesti-vasutallomasok-tortenete), [Wikipedia HU](https://hu.wikipedia.org/wiki/Budapest-Nyugati_pályaudvar)
- **confirmed** Новый вокзал открыт 28 октября 1877 года - [Wikipedia HU](https://hu.wikipedia.org/wiki/Budapest-Nyugati_pályaudvar)
- **confirmed** Проект Огюста де Серра, генподрядчик - фирма Эйфеля; сам Эйфель не автор проекта - [MÁV](https://megallo.mavcsoport.hu/anno/budapesti-vasutallomasok-tortenete), [Wikipedia HU](https://hu.wikipedia.org/wiki/Budapest-Nyugati_pályaudvar)
- **confirmed** Королевский зал ожидания (покои для короля и королевы) - [MÁV](https://megallo.mavcsoport.hu/anno/budapesti-vasutallomasok-tortenete)
- **confirmed** Название Nyugati с 1891 года, в связи с огосударствлением прежней компании (Osztrák-Magyar Államvaspálya Társaság) - [Wikipedia HU](https://hu.wikipedia.org/wiki/Budapest-Nyugati_pályaudvar)

### Source links

- MÁV - resolves; supports 1846, de Serres, Eiffel and the royal rooms; does not give 28 October 1877 or the 1891 name.

### Image candidates

- [Строительство вокзала, 1875–1877](https://fortepan.hu/en/photos/?id=230624) - used as `images/nyugati-construction.jpg`. Fortepan catalogues it under 1900, its description dates it 1875-1877; the date follows the description.
- [Вокзал и Большой бульвар, около 1900](https://fortepan.hu/en/photos/?id=82462) - used as `images/nyugati-c1893.jpg`. The Fortepan description dates it c. 1893, not c. 1900.

### Images

- `images/nyugati-construction.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=230624), 1875-1877, F. Dózsa Katalin, CC BY-SA 3.0
- `images/nyugati-c1893.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82462), c. 1893, Klösz György, CC BY-SA 3.0

## mcdonalds

Макдоналдс на вокзале

### Claims

- **confirmed** Первый венгерский McDonald's открыт в 1988 году на улице Régi posta - [Daily News Hungary](https://dailynewshungary.com/hungarys-renewed-first-mcdonalds-in-budapest-downtown-reopened/)
- **confirmed** Ресторан у Нюгати работает с 1990 года, обновлён и вновь открыт в августе 2024 года - [Daily News Hungary](https://dailynewshungary.com/beautiful-budapest-mcdonalds-renewed-reopened/), [Wikipedia HU](https://hu.wikipedia.org/wiki/Budapest-Nyugati_pályaudvar)
- **confirmed** 1956: восстание подавлено советскими войсками; «гуляшный социализм» - более мягкий курс с элементами рынка и потребления - [Wikipedia: Goulash Communism](https://en.wikipedia.org/wiki/Goulash_Communism)
- **confirmed** На месте ресторана всегда было заведение общепита: вокзальный ресторан для пассажиров первого и второго класса, при социализме - Utasellátó; в 1990 году открыт второй McDonald's страны с сохранением исторических элементов; при обновлении 2024 года работали с реставраторами - [We Love Budapest](https://welovebudapest.com/cikk/2024/08/15/gasztro-mcdonalds-meki-nyugati-ter-palyaudvar-ujranyitas-felujitas/)
- **unverified** Пивной зал как часть истории этого помещения. No opened source mentions a beer hall; the McDonald's exhibition pages that may cover it return HTTP 403 to automated clients.

### Source links

- McDonald's Hungary (nyugati-epulet) - returns HTTP 403 to automated clients (bot protection), so it could not be checked. Not dead for browsers as far as known.

### Image candidates

- [Архивная выставка о ресторане, 1990–2024](https://www.mcdonalds.com/hu/hu-hu/nyugati-kiallitas/1990-2024.html) - not used: a page of the McDonald's website with no free license (and HTTP 403 to automated clients). Replaced by Fortepan 9139 and 109209, which Fortepan labels "Nyugati pályaudvar, étterem"; Fortepan does not say whether this is the same hall as today's restaurant, so the captions do not claim it.

### Images

- `images/mcdonalds-1949.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=9139), 1949, UVATERV, CC BY-SA 3.0
- `images/mcdonalds-1959.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=109209), 1959, Bauer Sándor, CC BY-SA 3.0

## chain-bridge

Цепной мост

### Claims

- **confirmed** Строительство началось в 1839 году (первая свая - 28 июля 1840 года) - [Wikipedia HU](https://hu.wikipedia.org/wiki/Széchenyi_lánchíd)
- **confirmed** Проект Уильяма Тирни Кларка, работами руководил Адам Кларк, не родственник - [Wikipedia EN](https://en.wikipedia.org/wiki/Széchenyi_Chain_Bridge)
- **confirmed** Мостовой сбор платили все, включая дворян - [Wikipedia HU](https://hu.wikipedia.org/wiki/Széchenyi_lánchíd)
- **confirmed** Открыт 20 ноября 1849 года; взорван отступавшими немцами 18 января 1945 года; восстановлен и открыт 20 ноября 1949 года - [Wikipedia HU](https://hu.wikipedia.org/wiki/Széchenyi_lánchíd), [PestBuda](https://pestbuda.hu/en/cikk/20210123_a_bridge_of_legends_mythbusting_the_stories_about_chain_bridge)
- **confirmed** Усиление конструкции в начале XX века (1913-1915 по PestBuda, 1914-1915 по Wikipedia HU) - [PestBuda](https://pestbuda.hu/en/cikk/20210123_a_bridge_of_legends_mythbusting_the_stories_about_chain_bridge), [Wikipedia HU](https://hu.wikipedia.org/wiki/Széchenyi_lánchíd)
- **legend** Скульптор Маршалко забыл языки львам и бросился в реку; на деле языки есть, а скульптор жил ещё в 1870-х - [PestBuda](https://pestbuda.hu/en/cikk/20210123_a_bridge_of_legends_mythbusting_the_stories_about_chain_bridge), [Wikipedia HU](https://hu.wikipedia.org/wiki/Széchenyi_lánchíd). Marked with `aside type="legend"`.

### Source links

- Budapest Info (chain-bridge) - returned HTTP 502 Bad Gateway on every attempt; dead or down at check time. The claims are covered by the Wikipedia HU article above.
- PestBuda (legends) - resolves; supports the lions legend, the 1913-1915 rebuild and the 1945 destruction.

### Image candidates

- [Мост около 1900 года](https://fortepan.hu/en/photos/?id=82273) - matches (the bridge from the Pest lower quay, c. 1880) but not used: the compare pair 82430 / 186685 shows the bridge and the palace from Széchenyi tér before and after 1945.
- [Разрушенные мост и дворец, 1945](https://fortepan.hu/en/photos/?id=30257) - dropped: Fortepan 30257 is a 1924 group photo of women in a pastry shop kitchen, not the bridge. Replaced by Fortepan 186685 (the destroyed bridge and palace, 1945).

### Images

- `images/chain-bridge-c1898.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82430), c. 1898, Klösz György, CC BY-SA 3.0
- `images/chain-bridge-1945.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=186685), 1945, creator unknown, CC BY-SA 3.0
- `images/szechenyi-1848.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barabas,_Miklos_-_Count_Istv%C3%A1n_Sz%C3%A9chenyi_(1848).jpg), 1848, Miklós Barabás, Public domain

## disz-ter

Парадная площадь

### Claims

- **confirmed** Название связано с военными церемониями XVIII века (Paradeplatz с 1728 года) - [HUN-REN Budavár](https://budavar.abtk.hu/hu/utcak-terek-epuletek/disz-ter/disz-ter.html)
- **confirmed** Военные и государственные учреждения на площади (главная гауптвахта, Гонвед-командование, МИД) - [HUN-REN Budavár](https://budavar.abtk.hu/hu/utcak-terek-epuletek/disz-ter/disz-ter.html)
- **confirmed** Рядом с площадью когда-то находились крепостные ворота: южный край площади лежал на линии дороги между восточными (Szent János или Vízi) и западными (Zsidó) воротами города; позднее углы площади называют по направлению к воротам Fehérvári и Vízi (Ferenc József) - [HUN-REN Budavár](https://budavar.abtk.hu/hu/utcak-terek-epuletek/disz-ter/disz-ter.html)
- **confirmed** 15 марта 1848 года: требования свободы печати, равенства перед законом, ответственного правительства; король сначала утвердил реформы; помощь России - [Wikipedia: Revolution of 1848](https://en.wikipedia.org/wiki/Hungarian_Revolution_of_1848), [Университет Сегеда](https://www.juris.u-szeged.hu/oktatas/the-education-of/brief-history-of-hungary)
- **confirmed** 21 мая 1849 года взятие Будайской крепости; памятник Гонведу работы Дьёрдя Залы, 1893 год - [HUN-REN Budavár: Honvéd memorial](https://budavar.abtk.hu/en/streets-squares-buildings/parade-square/disz-ter-hungarian-soldiers-memorial.html)
- **confirmed** Капитуляция в августе 1849 года (венгерское государство до 13 августа 1849) - [Wikipedia: Revolution of 1848](https://en.wikipedia.org/wiki/Hungarian_Revolution_of_1848)
- **confirmed** 15 марта - государственный праздник - [Университет Сегеда](https://www.juris.u-szeged.hu/oktatas/the-education-of/brief-history-of-hungary)

### Source links

- HUN-REN Budavár (Dísz tér) - resolves; supports the name and the institutions; does not name Zala or give 1893.
- University of Szeged (brief history) - resolves; supports 15 March and the Russian intervention.

### Image candidates

- [Памятник гонведам и улица Тарнок, 1966](https://fortepan.hu/en/photos/?id=280712) - used as `images/disz-ter-1966.jpg`.

### Images

- `images/disz-ter-c1896.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82355), c. 1896, Klösz György, CC BY-SA 3.0
- `images/disz-ter-1966.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=280712), 1966, Fábián József, CC BY-SA 3.0

## sandor-palace

Дворец Шандора

### Claims

- **confirmed** Построен в 1806 году для графа Винце Шандора; архитектор спорен - Иоганн Аман или Михай Поллак - [Sándor-palota](https://www.sandorpalota.hu/en/node/130)
- **confirmed** Мориц Шандор - «дьявольский всадник» - [Sándor-palota](https://www.sandorpalota.hu/en/node/130)
- **confirmed** С 1867 года резиденция премьер-министра (аренду оформил Андраши) - [Sándor-palota](https://www.sandorpalota.hu/en/node/130), [Wikipedia EN](https://en.wikipedia.org/wiki/Sándor_Palace)
- **confirmed** Общие внешняя политика, военное ведомство и финансы общих дел при раздельных правительствах - [Wikipedia: Compromise of 1867](https://en.wikipedia.org/wiki/Austro-Hungarian_Compromise_of_1867)
- **confirmed** Разрушен во Второй мировой войне; восстановлен в 2002 году; с 2003 года резиденция президента - [Sándor-palota](https://www.sandorpalota.hu/en/node/130), [Wikipedia EN](https://en.wikipedia.org/wiki/Sándor_Palace)

### Source links

- Sándor-palota (node/130) - resolves; supports 1806, the architects, Móric Sándor, 1867 and the 2002 renovation.

### Image candidates

- [Дворец на заднем плане памятника, 1903](https://fortepan.hu/en/photos/?id=277658) - used in eugene-of-savoy as `images/eugene-1903.jpg`: the palace is only in the background there, so this stop uses Fortepan 82336 and 82641.

### Images

- `images/sandor-palace-c1894.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82336), c. 1894, Klösz György, CC BY-SA 3.0
- `images/sandor-palace-mirror-hall.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82641), after 1890, Klösz György, CC BY-SA 3.0

## turul

Турул — птица из предания

### Claims

- **confirmed** Бронзовая скульптура Дьюлы Доната с мечом в когтях, начало XX века - [PestBuda](https://www.pestbuda.hu/en/cikk/20210226_restoration_of_turul_statue_begins_in_buda_castle)
- **disputed** Год установки: 1905 по PestBuda и Felvidék.ma (и в front matter), 1903 по подписи к фото в Wikipedia EN. The text says only «в начале XX века» - [PestBuda](https://www.pestbuda.hu/en/cikk/20210226_restoration_of_turul_statue_begins_in_buda_castle), [Felvidék.ma](https://felvidek.ma/2021/12/02/helyere-kerult-a-megujult-turul-szobor-a-budai-varban), [Wikipedia: Turul](https://en.wikipedia.org/wiki/Turul)
- **confirmed** Птица - вид сокола, точный вид не определён (часть авторов - балобан) - [Wikipedia: Turul](https://en.wikipedia.org/wiki/Turul)
- **legend** Сон Эмеше и рождение Альмоша - хроникальная традиция (Аноним). The text presents it as a chronicle story - [Wikipedia: Turul](https://en.wikipedia.org/wiki/Turul)
- **confirmed** Арпад, сын Альмоша, вождь переселения; династия Арпадов до 1301 года - [Wikipedia: Árpád dynasty](https://en.wikipedia.org/wiki/Árpád_dynasty)
- **confirmed** Венгерский язык уральский; следы тюркских контактов - [Wikipedia: Hungarian language](https://en.wikipedia.org/wiki/Hungarian_language)
- **confirmed** Использование турула политическими движениями XX века: Turul Szövetség (с 1919 года), символика ревизионизма после Трианона, нацистские партии и Скрещённые стрелы - [e-flux, KissPál 2014](https://www.e-flux.com/journal/56/60354/the-rise-of-a-fallen-feather-the-symbolism-of-the-turul-bird-in-contemporary-hungary/)
- **unverified** Новая популярность турула в эпоху национального романтизма XIX века. The opened sources show only turul figures of the 1896 millennium (Liberty Bridge) and do not discuss the 19th-century revival - [Wikipedia: Turul](https://en.wikipedia.org/wiki/Turul)

### Source links

- PestBuda (Turul restoration) - resolves; supports Donáth, 1905, bronze, the sword.
- University of Oldenburg OME-Lexikon (countries/hungary) - returns HTTP 500 on every attempt; dead at check time. The Uralic language and Árpád claims are covered by the Wikipedia sources above.

### Image candidates

None in the manuscript.

### Images

- `images/turul-1938.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=266300), 1938, Vízkelety László, CC BY-SA 3.0
- `images/turul-1932.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=84737), 1932, Lajtai László, CC BY-SA 3.0

## palace-medieval

Королевский дворец. Начало

### Claims

- **confirmed** Монгольское нашествие 1241-1242 годов, войска Батыя, поражение Белы IV при Мохи и бегство короля - [Wikipedia: Battle of Mohi](https://en.wikipedia.org/wiki/Battle_of_Mohi), [Университет Сегеда](https://www.juris.u-szeged.hu/oktatas/the-education-of/brief-history-of-hungary)
- **confirmed** Укреплённая Буда на холме возникла после нашествия, при Беле IV - [HUN-REN Budavár: history to 1541](https://budavar.abtk.hu/en/the-history-of-the-site/the-history-of-buda-to-1541.html), [HUN-REN Budavár: Royal Palace](https://budavar.abtk.hu/en/art-monuments/the-royal-palace-of-buda.html)
- **confirmed** Даты и место самых ранних построек дворца точно не установлены - [HUN-REN Budavár: Royal Palace](https://budavar.abtk.hu/en/art-monuments/the-royal-palace-of-buda.html)
- **confirmed** Сигизмунд значительно расширил дворец; он также император Священной Римской империи (с 1433) - [Wikipedia: Buda Castle](https://en.wikipedia.org/wiki/Buda_Castle), [Wikipedia: Sigismund](https://en.wikipedia.org/wiki/Sigismund,_Holy_Roman_Emperor)
- **confirmed** Матьяш (1458-1490), Беатриса Неаполитанская, итальянские мастера и гуманисты, Bibliotheca Corvina - [Wikipedia: Buda Castle](https://en.wikipedia.org/wiki/Buda_Castle), [Wikipedia: Matthias Corvinus](https://en.wikipedia.org/wiki/Matthias_Corvinus)

### Source links

- HUN-REN Budavár (Royal Palace) - resolves; page 1 of 4 supports the uncertain dating of the first palace and post-Mongol construction.
- Hungarian National Gallery (about the museum) - resolves; supports that the gallery is in the Royal Palace (since 1975).

### Image candidates

- [Дворец со стороны Дуная, около 1865](https://fortepan.hu/en/photos/?id=77647) - used as `images/palace-c1865.jpg`. It shows the palace before the Ybl and Hauszmann extension, not the medieval palace, so the caption names only the place and the year.

### Images

- `images/buda-1493.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Buda_1493.jpg), 1493, Michel Wolgemut, Wilhelm Pleydenwurff, Public domain
- `images/palace-c1865.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=77647), c. 1865, Simon Gyula, CC BY-SA 3.0

## palace-empires

Королевский дворец. Империи

### Claims

- **confirmed** 1526: Сулейман разбил венгров при Мохаче, Лайош II погиб; два короля после битвы; 1541: османы заняли Буду; раздел страны на три части - [Wikipedia: Battle of Mohács](https://en.wikipedia.org/wiki/Battle_of_Mohács)
- **confirmed** 1686: город отвоёван, средневековый дворец разрушен; барочный дворец при Марии Терезии (закладка 1749) - [Wikipedia: Buda Castle](https://en.wikipedia.org/wiki/Buda_Castle)
- **confirmed** Расширение по проектам Ибля и Хаусмана (1875-1912); Хорти жил во дворце в 1920-1944 - [Wikipedia: Buda Castle](https://en.wikipedia.org/wiki/Buda_Castle)
- **confirmed** Разрушения 1944-1945, послевоенная реконструкция с новым куполом (1961); сегодня Национальная галерея, Исторический музей Будапешта, библиотека Сечени - [Wikipedia: Buda Castle](https://en.wikipedia.org/wiki/Buda_Castle), [Национальная галерея](https://en.mng.hu/about-the-museum/)
- **confirmed** Программа Хаусмана начата в 2019 году - [Nemzeti Hauszmann Program](https://nemzetihauszmannprogram.hu/en/)

### Source links

- Visit Hungary (Buda Castle) - resolves, but the text is rendered by JavaScript and could not be read, so it supports nothing checkable.
- Nemzeti Hauszmann Program - resolves; supports the 2019 start.

### Image candidates

- [Дворец и Табан, 1902](https://fortepan.hu/en/photos/?id=27733) - matches (the palace and the Tabán, 1902) but not used: the stop already has three images (compare pair 82582 / 30891 and the throne room).
- [Тронный зал, около 1900](https://fortepan.hu/en/photos/?id=82445) - used as `images/palace-throne-room.jpg`. The Fortepan description dates it after 1890.
- [Разрушенный купол дворца, 1945](https://fortepan.hu/en/photos/?id=30891) - used as `images/palace-1945.jpg`, the second half of a compare pair with Fortepan 82582 (1905).

### Images

- `images/palace-1905.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82582), 1905, Klösz György, CC BY-SA 3.0
- `images/palace-1945.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=30891), 1945, Military Museum of Southern New England, CC BY-SA 3.0
- `images/palace-throne-room.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82445), after 1890, Klösz György, CC BY-SA 3.0

## history-museum

Исторический музей Будапешта

Added stop, not in the manuscript: the museum was visited on the walk. Checked 7 December 2026.

### Claims

- **confirmed** Музей в южном крыле дворца, корпус «E» (Szent György tér 2, Budavári palota E épület); главный вход со Львиного двора (Oroszlános udvar) - [BTM Vármúzeum](https://varmuzeum.hu/latogatas/)
- **confirmed** Музей основан в 1907 году как столичный (Fővárosi Múzeum); в 1967 году отдел Вармузеум и дирекция переехали в восстановленный дворец, где открылась постоянная выставка остатков средневекового дворца - [Wikipedia HU](https://hu.wikipedia.org/wiki/Budapesti_Történeti_Múzeum)
- **confirmed** После войны под слоем земли нашли уцелевшие части дворца Сигизмунда и Матьяша; готический зал и капелла построены при Сигизмунде в начале XV века; находки в Историческом музее, корпус «E» - [Wikipedia: Medieval Royal Palace](https://en.wikipedia.org/wiki/Medieval_Royal_Palace_(Buda_Castle)), [Wikipedia: Buda Castle](https://en.wikipedia.org/wiki/Buda_Castle)
- **confirmed** В подвальных этажах - королевская капелла и три готических зала XV века с нервюрными сводами - [History Hit](https://www.historyhit.com/locations/budapest-history-museum/)
- **confirmed** Статуи найдены неожиданно в феврале 1974 года - [museum.hu](https://museum.hu/exhibition/11432/Gothic_sculptures_from_the_royal_palace_of_Buda); статуи придворных, оруженосцев и святых, на первом этаже - [History Hit](https://www.historyhit.com/locations/budapest-history-museum/)
- **confirmed** Раскопками 1967-1979 годов руководил Ласло Золнаи, они дали позднеготические статуи Будайского замка - [Wikipedia: Buda Castle](https://en.wikipedia.org/wiki/Buda_Castle); связь статуй с эпохой Сигизмунда - по описаниям снимков 1974 года в Fortepan ([139025](https://fortepan.hu/en/photos/?id=139025), [139027](https://fortepan.hu/en/photos/?id=139027)). museum.hu says only "the Royal Court of the Middle Ages", so the text says the statues "связывают" with Sigismund rather than dating them.
- **confirmed** Постоянная выставка «Будапешт — свет и тень»: тысяча лет истории города, от Аквинкума до объединения и XX века - [museum.hu](https://www.museum.hu/exhibition/13614/Budapest_-_Light_and_Shadow_-_1000_Years_in_the__History_of_Budapest)
- **confirmed** `price: 3800` - полный входной билет «Teljesárú belépőjegy: 3.800 Ft», действует на все постоянные и временные выставки - [BTM Vármúzeum: jegyinformációk](https://varmuzeum.hu/jegyinformaciok/)
- **unverified** `visit: 90` - an estimate for the basement halls, the statues and one floor of the permanent exhibition; the museum gives no visit length.

### Source links

- BTM Vármúzeum (látogatás) - resolves; supports the building, the address and the entrance; also gives hours 10:00-18:00.
- museum.hu (Gothic sculptures) - resolves; supports February 1974 and the find in a cellar between the town and the palace; gives no king.
- Wikipedia (Medieval Royal Palace) - resolves; supports the surviving palace parts, the Gothic hall and the chapel.

### Image candidates

- None in the manuscript. Fortepan search for "Budapesti Történeti Múzeum" and the 1974 excavation; used 198389 and 139025. 139027 (Zolnay showing the fragments indoors) was not used: two images are enough for the section.

### Images

- `images/history-museum-1967.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=198389), 1967, Szalay Zoltán, CC BY-SA 3.0
- `images/history-museum-1974.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=139025), 1974, Szalay Zoltán, CC BY-SA 3.0

## eugene-of-savoy

Евгений Савойский

### Claims

- **confirmed** Евгений Савойский (1663-1736) родился в Париже, служил Габсбургам с 1683 года; Зента 1697, Карловицкий мир 1699 - [Wikipedia EN](https://en.wikipedia.org/wiki/Prince_Eugene_of_Savoy)
- **confirmed** Восстание Ракоци с 1703 года - [Wikipedia: Rákóczi's War](https://en.wikipedia.org/wiki/Rákóczi%27s_War_of_Independence)
- **confirmed** Памятник Йожефа Роны делали для Зенты, город не смог заплатить; статую купили и в 1900 году поставили перед дворцом - [MaNDA](https://en.mandadb.hu/cikk/1215371/Equestrian_statues_in_Budapest)
- **confirmed** На этом месте планировали памятник Францу Иосифу: Хаусман купил статую в 1900 году как временное решение до готовности задуманного конного памятника королю. Two secondary sources agree, no institutional source found; the listicle also says the statue was found in Zala's workshop, which conflicts with MaNDA (Róna's studio) - [Wikipedia: József Róna](https://en.wikipedia.org/wiki/J%C3%B3zsef_R%C3%B3na), [We Love Budapest](https://welovebudapest.com/toplista/2013/09/23/7-szobor-eloelettel/)

### Source links

- MaNDA (equestrian statues) - resolves; supports Zenta, the payment problem and 1900; says Franz Joseph bought the statue.
- vanderkrogt.net (hubp053) - could not be opened from the check environment (TLS error over https, DNS filter over http); not verified, not known to be dead.

### Image candidates

- [Конный памятник перед дворцом, 1903](https://fortepan.hu/en/photos/?id=277658) - used as `images/eugene-1903.jpg`.

### Images

- `images/eugene-1903.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=277658), 1903, Deutsche Fotothek / Brück und Sohn, CC BY-SA 3.0
- `images/eugene-kupetzky.png` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Johann_Kupetzky_-_Prinz_Eugen_von_Savoyen_-_Belvedere.png), 18th century, Johann Kupetzky, Public domain

## matthias-fountain

Фонтан короля Матьяша

### Claims

- **confirmed** Фонтан Алайоша Штробля, завершён в 1904 году; король-охотник наверху, охотники, три собаки, убитый олень - [PestBuda](https://pestbuda.hu/cikk/20200409_bukovszki_peter_megszepul_matyas_kutja_a_budai_varban), [Web Gallery of Art](https://www.wga.hu/html/s/strobl/4fountai.html)
- **confirmed** Илонка с ручным оленёнком справа; фигура с соколом слева - Галеотто Марцио (PestBuda: «állítólag», то есть по традиционной атрибуции; Wikipedia EN и Web Gallery of Art называют его без оговорок, других толкований не найдено) - [Wikipedia: Matthias Fountain](https://en.wikipedia.org/wiki/Matthias_Fountain), [Web Gallery of Art](https://www.wga.hu/html/s/strobl/4fountai.html), [PestBuda](https://pestbuda.hu/cikk/20200409_bukovszki_peter_megszepul_matyas_kutja_a_budai_varban)
- **confirmed** Отец Янош Хуньяди, победа под Белградом 1456; Матьяш король в 1458 году в 14 лет; Корвин от ворона на гербе; Чёрная армия; Вена в 1485 году; высокие налоги - [Wikipedia: Matthias Corvinus](https://en.wikipedia.org/wiki/Matthias_Corvinus)
- **legend** Справедливый король, странствующий инкогнито; «умер король Матьяш - ушла справедливость». The text presents it as folk memory - [Wikipedia: Matthias Corvinus](https://en.wikipedia.org/wiki/Matthias_Corvinus)
- **legend** Сюжет о прекрасной Илонке - поэма Вёрёшмарти XIX века - [Web Gallery of Art](https://www.wga.hu/html/s/strobl/4fountai.html), [PestBuda](https://pestbuda.hu/cikk/20200409_bukovszki_peter_megszepul_matyas_kutja_a_budai_varban). Marked with `aside type="legend"`.

### Source links

- PestBuda (Mátyás kútja) - resolves; supports Stróbl, 1904, the figures and Vörösmarty.
- Web Gallery of Art - resolves; supports the figures, Ilonka on the right and Vörösmarty.

### Image candidates

None in the manuscript.

### Images

- `images/matthias-fountain-1920.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=52969), 1920, Vargha Zsuzsa, CC BY-SA 3.0
- `images/matthias-fountain-galeotto.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=159855), 1935, Breuer Pál, CC BY-SA 3.0

## tarnok-utca

Старый город и улица Тарнок

### Claims

- **confirmed** Средневековая Буда многоязычна: немцы - большинство при основании, венгры, итальянцы, евреи; отдельные приходы для немцев и венгров - [HUN-REN Budavár: history to 1541](https://budavar.abtk.hu/en/the-history-of-the-site/the-history-of-buda-to-1541.html)
- **confirmed** Tárnok utca 14: расписной фасад начала XVI века найден под штукатуркой после разрушений 1944-1945 годов; средневековые лавки на первом этаже - [HUN-REN Budavár: Tárnok 14](https://budavar.abtk.hu/en/streets-squares-buildings/tarnok-street/tarnok-street-14.html)
- **confirmed** Пещеры и погреба под холмом, хозяйственное использование, госпиталь и убежища во Второй мировой войне - [HUN-REN Budavár: cave and cellar system](https://budavar.abtk.hu/en/streets-squares-buildings/cave-and-cellar-system.html)

### Source links

- HUN-REN Budavár (Tárnok 14) - resolves; supports the painted facade.
- HUN-REN Budavár (Tárnok street) - resolves, but it is only an index of building pages and does not itself support the text; the history and cave pages above do.

### Image candidates

- [Улица со стороны Dísz tér, 1971](https://fortepan.hu/en/photos/?id=253009) - used as `images/tarnok-utca-1971.jpg`.

### Images

- `images/tarnok-utca-1971.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=253009), 1971, Domonkos Endre, CC BY-SA 3.0

## hadik

Андраш Хадик

### Claims

- **confirmed** Андраш Хадик (1710-1790); рейд на Берлин в октябре 1757 года с контрибуцией - [Wikipedia HU](https://hu.wikipedia.org/wiki/Hadik_Andr%C3%A1s_%28hadv%C3%A9z%C3%A9r%29), [PestBuda](https://pestbuda.hu/en/cikk/20220428_the_equestrian_statue_of_andras_hadik_was_unveiled_in_the_buda_castle_85_years_ago)
- **confirmed** Памятник Дьёрдя Ваштага-младшего открыт 29 апреля 1937 года на углу Úri utca и Szentháromság utca - [PestBuda](https://pestbuda.hu/en/cikk/20220428_the_equestrian_statue_of_andras_hadik_was_unveiled_in_the_buda_castle_85_years_ago)
- **confirmed** Студенческий обычай трогать бронзового коня на удачу (PestBuda: выпускники Технического университета; Eduline: удача на экзаменах) - [PestBuda](https://pestbuda.hu/en/cikk/20220428_the_equestrian_statue_of_andras_hadik_was_unveiled_in_the_buda_castle_85_years_ago), [Eduline](https://eduline.hu/felsooktatas/20110820_legenda_egyetem_campus)

### Source links

- PestBuda (Hadik statue) - resolves; supports the statue, the sculptor, 1937, the raid and the student custom.

### Image candidates

None in the manuscript.

### Images

- `images/hadik-1952.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=32771), 1952, creator unknown, CC BY-SA 3.0
- `images/hadik-weikert.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Weikert_Count_Andr%C3%A1s_Hadik_de_Futak.jpg), 1777, Georg Weikert, Public domain

## holy-trinity-square

Площадь Святой Троицы

### Claims

- **confirmed** Первая колонна после чумы 1691 года (1700-1706), позднее перенесена; нынешний памятник 1710-1713 годов - [HUN-REN Budavár](https://budavar.abtk.hu/en/streets-squares-buildings/holy-trinity-square/holy-trinity-square.html)
- **confirmed** Похожая колонна Святой Троицы на Грабене в Вене - [Wikipedia: Plague Column, Vienna](https://en.wikipedia.org/wiki/Plague_Column,_Vienna)
- **confirmed** Старая ратуша Буды и статуя Паллады Афины, защитницы города - [HUN-REN Budavár](https://budavar.abtk.hu/en/streets-squares-buildings/holy-trinity-square/holy-trinity-square.html)

### Source links

- HUN-REN Budavár (Holy Trinity Square) - resolves; supports the column dates and Pallas Athene.

### Image candidates

- [Площадь и церковь, 1896](https://fortepan.hu/en/photos/?id=82578) - used as `images/holy-trinity-1896.jpg`.

### Images

- `images/holy-trinity-1896.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82578), 1896, Klösz György, CC BY-SA 3.0

## matthias-church

Церковь Матьяша

### Claims

- **confirmed** Официально церковь Успения (Nagyboldogasszony); построена после монгольского нашествия, при Беле IV (1255-1269) - [Официальный аудиогид](https://audioguide.matyas-templom.hu/audioguide-enmatyasen/), [Wikipedia HU](https://hu.wikipedia.org/wiki/Mátyás-templom)
- **confirmed** Башня Матьяша (1470), обе свадьбы Матьяша; имя башни позднее перешло на всю церковь - [Официальный аудиогид](https://audioguide.matyas-templom.hu/audioguide-enmatyasen/), [HUN-REN Budavár](https://budavar.abtk.hu/en/streets-squares-buildings/holy-trinity-square/matthias-church.html)
- **confirmed** С 1541 года мечеть; богослужение после 1686 года - [Wikipedia HU](https://hu.wikipedia.org/wiki/Mátyás-templom), [HUN-REN Budavár](https://budavar.abtk.hu/en/streets-squares-buildings/holy-trinity-square/matthias-church.html)
- **confirmed** 8 июня 1867 года коронация Франца Иосифа и Елизаветы; коронационная месса Листа - [Wikipedia: Compromise of 1867](https://en.wikipedia.org/wiki/Austro-Hungarian_Compromise_of_1867), [Wikipedia HU](https://hu.wikipedia.org/wiki/Mátyás-templom)
- **confirmed** Реконструкция Шулека (1874-1896), черепица Жолнаи (пирогранит) - [Wikipedia HU](https://hu.wikipedia.org/wiki/Mátyás-templom), [Официальный аудиогид](https://audioguide.matyas-templom.hu/audioguide-enmatyasen/)
- **confirmed** 30 декабря 1916 года коронация Карла IV и Циты - [Wikipedia HU](https://hu.wikipedia.org/wiki/Mátyás-templom), [HUN-REN Budavár](https://budavar.abtk.hu/en/streets-squares-buildings/holy-trinity-square/matthias-church.html)
- **confirmed** Гробница Белы III и его жены (Анна Антиохийская, она же Агнесса; найдены в Секешфехерваре в 1848 году, перенесены в 1898 году) - [Wikipedia HU](https://hu.wikipedia.org/wiki/Mátyás-templom), [HUN-REN Budavár](https://budavar.abtk.hu/en/streets-squares-buildings/holy-trinity-square/matthias-church.html)
- **confirmed** `price: 3400` - взрослый билет в церковь «3.400 Ft» (без аудиогида), checked 7 December 2026; the observe note invites the reader inside - [Mátyás-templom: jegyvásárlás](https://matyas-templom.hu/jegyvasarlas/)
- **unverified** `visit: 30` - an estimate for a walk through the nave; the church gives no visit length.

### Source links

- Official audio guide - resolves; supports the official name, the Matthias tower, the weddings, Liszt, Schulek and the Zsolnay pyrogranite.
- HUN-REN Budavár (Matthias Church) - resolves; supports 1470, the weddings, the mosque, 1867, 1916 and the Béla III tomb.

### Image candidates

- [Неф и алтарь, после 1890](https://fortepan.hu/en/photos/?id=82546) - used as `images/matthias-church-nave.jpg`. The Fortepan description dates it c. 1896.
- [Церковь и старый город, 1934](https://fortepan.hu/en/photos/?id=232213) - used as `images/matthias-church-1934.jpg`.

### Images

- `images/matthias-church-1934.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=232213), 1934, Bor Dezső, CC BY-SA 3.0
- `images/matthias-church-nave.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82546), c. 1896, Klösz György, CC BY-SA 3.0

## sisi

Сиси и рождение Австро-Венгрии

### Claims

- **confirmed** Брак с Францем Иосифом в 1854 году в 16 лет; учила венгерский - [Wikipedia EN](https://en.wikipedia.org/wiki/Empress_Elisabeth_of_Austria)
- **confirmed** Окружала себя венгерскими придворными: с 1863 года учила венгерский и выбирала венгерских придворных дам; чтица Ида Ференци, фрейлины Мария Фештетич и Ирма Стараи - [Wikipedia: Ida Ferenczy](https://en.wikipedia.org/wiki/Ida_Ferenczy)
- **confirmed** Компромисс 1867 года - заслуга Деака; поражение Австрии в войне с Пруссией 1866 года - [Wikipedia: Compromise of 1867](https://en.wikipedia.org/wiki/Austro-Hungarian_Compromise_of_1867)
- **confirmed** Коронация 1867 года; Гёдёллё - коронационный подарок - [Wikipedia EN](https://en.wikipedia.org/wiki/Empress_Elisabeth_of_Austria)
- **confirmed** Рудольф погиб в Майерлинге в 1889 году; Елизавета убита в Женеве в 1898 году итальянским анархистом - [Wikipedia EN](https://en.wikipedia.org/wiki/Empress_Elisabeth_of_Austria)
- **confirmed** В её честь названы мост Эржебет, Эржебетварош и бульвар Erzsébet körút - [Wikipedia EN](https://en.wikipedia.org/wiki/Empress_Elisabeth_of_Austria), [Wikipedia HU: Erzsébet körút](https://hu.wikipedia.org/wiki/Erzsébet_körút)

### Source links

- Official audio guide - resolves; supports the 1867 coronation and the name Sisi.
- University of Szeged (brief history) - resolves; supports the 1867 Compromise and coronation.

### Image candidates

- [Картина коронации в зале дворца, архивное фото](https://fortepan.hu/en/photos/?id=83519) - used as `images/sisi-coronation-painting.jpg`. It shows Eduard von Engerth's painting of the coronation of Franz Joseph (1872) in the palace reception hall, photographed 1895-1899.

### Images

- `images/sisi-1867.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Erzsebet_kiralyne_photo_1867.jpg), 1867, Emil Rabending, Public domain
- `images/sisi-winterhalter.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Franz_Xaver_Winterhalter_(1805_Menzenschwand_%E2%80%93_1873_Frankfurt_am_Main)_-_Kaiserin_Elisabeth_-_5631_-_Belvedere.jpg), c. 1865-1873, Franz Xaver Winterhalter, Public domain
- `images/sisi-coronation-painting.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=83519), 1895-1899, Klösz György, CC BY-SA 3.0

## fishermans-bastion

Рыбацкий бастион

### Claims

- **confirmed** Проект Фридьеша Шулека, неороманский стиль, смотровые террасы на месте участка стены - [Fisherman's Bastion](https://fishermansbastion.com/history), [Wikipedia HU](https://hu.wikipedia.org/wiki/Halászbástya)
- **disputed** Годы строительства «1895–1902» в front matter: Wikipedia HU даёт 1895-1902, но пишет, что стройка началась в 1899 году и комплекс сдан 9 октября 1905 года; аудиогид даёт окончание в 1905 году. The text says only «на рубеже XIX и XX веков» - [Wikipedia HU](https://hu.wikipedia.org/wiki/Halászbástya), [Официальный аудиогид](https://audioguide.matyas-templom.hu/audioguide-enmatyasen/)
- **legend** Название от гильдии рыбаков, оборонявших участок стены; Wikipedia HU считает вероятнее происхождение от квартала Halászváros. The text already calls it a common version, not a fact - [Fisherman's Bastion](https://fishermansbastion.com/history), [Wikipedia HU](https://hu.wikipedia.org/wiki/Halászbástya)
- **confirmed** Семь башен - семь венгерских племён; связь с празднованием тысячелетия 1896 года - [Wikipedia HU](https://hu.wikipedia.org/wiki/Halászbástya), [Fisherman's Bastion](https://fishermansbastion.com/history)
- **confirmed** Объект ЮНЕСКО «Budapest, including the Banks of the Danube, the Buda Castle Quarter and Andrássy Avenue» (1987) - [UNESCO](https://whc.unesco.org/en/list/400/)
- **confirmed** No `price`: the upper towers and terraces cost 1700 Ft by day, but the lower terraces are free and the text asks only for the towers, arches and the view of Pest, so no ticket is needed - [Fisherman's Bastion: prices](https://fishermansbastion.com/fishermans-bastion-prices), checked 7 December 2026.
- **unverified** `visit: 15` - an estimate for a walk along the lower terraces.

### Source links

- fishermansbastion.com (history) - resolves for browsers; returns HTTP 406 to non-browser user agents. Supports Schulek, the style, the seven towers and the fishermen version.
- Official audio guide - resolves; supports Schulek and gives completion in 1905.

### Image candidates

- [Бастион и лестница Шулека, около 1900](https://fortepan.hu/en/photos/?id=82646) - used as `images/fishermans-bastion-1906.jpg`.
- [Лестница и иезуитский колледж, 1907](https://fortepan.hu/en/photos/?id=82650) - used as `images/fishermans-bastion-stairs.jpg`. The Fortepan description dates it after 1906.

### Images

- `images/fishermans-bastion-1906.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82646), 1906, Klösz György, CC BY-SA 3.0
- `images/fishermans-bastion-stairs.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82650), after 1906, Klösz György, CC BY-SA 3.0

## saint-stephen

Первый король Венгрии

### Claims

- **confirmed** Отец - князь Геза; коронация 25 декабря 1000 или 1 января 1001 года - [Wikipedia EN](https://en.wikipedia.org/wiki/Stephen_I_of_Hungary)
- **confirmed** Епархии, монастыри, комитаты; подавление сопротивления (Коппань, Дьюла, Айтонь) - [Wikipedia EN](https://en.wikipedia.org/wiki/Stephen_I_of_Hungary)
- **confirmed** Канонизация в 1083 году; 20 августа - государственный праздник - [Wikipedia EN](https://en.wikipedia.org/wiki/Stephen_I_of_Hungary)
- **confirmed** Десница хранится в базилике Святого Иштвана - [Wikipedia: St. Stephen's Basilica](https://en.wikipedia.org/wiki/St._Stephen%27s_Basilica)
- **confirmed** Священная корона в парламенте с 2000 года; в нынешнем виде, вероятно, конца XII века, то есть не корона Иштвана - [Wikipedia: Holy Crown](https://en.wikipedia.org/wiki/Holy_Crown_of_Hungary)
- **confirmed** Памятник Алайоша Штробля, 1906 год - [Официальный аудиогид](https://audioguide.matyas-templom.hu/audioguide-enmatyasen/), [MaNDA](https://en.mandadb.hu/cikk/1215371/Equestrian_statues_in_Budapest)

### Source links

- Official audio guide - resolves; supports Stróbl and 1906.
- University of Szeged (brief history) - resolves; supports the coronation in 1000 and the adoption of Christianity.

### Image candidates

- [Памятник на фоне бастиона](https://fortepan.hu/en/photos/?id=303644) - used as `images/saint-stephen-1938.jpg`.

### Images

- `images/saint-stephen-1938.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=303644), 1938, Inkey Tibor, CC BY-SA 3.0
- `images/saint-stephen-chronicle.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Saint_Stephen_on_his_throne.jpg), c. 1360, Márk Kálti, Public domain

## batthyany-ter

Площадь Баттьяни

### Claims

- **confirmed** Визиварош: ремесленники и торговля; нынешняя Batthyány tér веками была гражданским центром квартала (таможня-тридцатина, меняла, почта, постоялые дворы, торговые склады, ярмарки); у Дуная селились ремесленники, которым была нужна река - [Holló Sz. A., Acta Papensia 2008](https://real.mtak.hu/197692/1/AP_2008_3-4_115-149_Hollo.pdf)
- **unverified** Риск наводнений для Визивароша. The opened article on the 1838 flood says most of hilly Buda stayed above the water and does not name Víziváros - [We Love Budapest: 1838 flood](https://welovebudapest.com/en/article/2018/03/13/budapest-s-tragic-1838-flood-still-marks-the-city-180-years-later/)
- **confirmed** Лайош Баттьяни (1807-1849), глава первого ответственного правительства - [Национальный институт наследия](https://intezet.nori.gov.hu/kiadvanyaink/batthyany-mauzoleum)
- **confirmed** Отставка в 1848 году, арест в январе 1849 года - [Wikipedia EN](https://en.wikipedia.org/wiki/Lajos_Batthy%C3%A1ny)
- **confirmed** Казнён в Пеште 6 октября 1849 года, в день казни 13 арадских мучеников; 6 октября - день траура - [Национальный институт наследия](https://intezet.nori.gov.hu/kiadvanyaink/batthyany-mauzoleum), [Wikipedia HU: Aradi vértanúk](https://hu.wikipedia.org/wiki/Aradi_vértanúk)
- **confirmed** Церковь Святой Анны: закладка 26 июля 1740 года, фасад и башни к 1758, купол 1762; восьмиугольный центральный зал, уникальный для Будапешта - [PestBuda](https://pestbuda.hu/en/cikk/20210724_the_sanctuary_of_the_st_anne_s_church_in_batthyany_square_was_built_275_years_ago)

### Source links

- Nemzeti Örökség Intézete (Batthyány mausoleum) - resolves; supports 1807-1849, the government and the execution.
- PestBuda (St Anne's church) - resolves; supports 1740, the 1760s, two towers and the octagonal plan.

### Image candidates

None in the manuscript.

### Images

- `images/batthyany-ter-1930.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=24124), 1930, Somlai Tibor, CC BY-SA 3.0
- `images/batthyany-barabas.jpg` - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barabas-batthyany.jpg), 1840s, Miklós Barabás, Public domain

## parliament

Парламент с другого берега

### Claims

- **confirmed** Проект Имре Штейндля (в конкурсе 1883 года четыре равные премии, выбран его проект); неоготика, сходство с Вестминстером - [Sisa 2019](https://real.mtak.hu/108107/), [Wikipedia EN](https://en.wikipedia.org/wiki/Hungarian_Parliament_Building)
- **confirmed** Строительство с 1885 года, работы до 1904 года; Штейндль умер 31 августа 1902 года - [Wikipedia EN](https://en.wikipedia.org/wiki/Hungarian_Parliament_Building), [Wikipedia HU: Steindl Imre](https://hu.wikipedia.org/wiki/Steindl_Imre), [Hungarian Parliament Tours](https://hungarianparliament.com/history/)
- **confirmed** Длина 268 м, 691 помещение, высота 96 м как отсылка к 896 году - [Wikipedia EN](https://en.wikipedia.org/wiki/Hungarian_Parliament_Building), [Hungarian Parliament Tours](https://hungarianparliament.com/history/)
- **legend** Одинаковая высота парламента и базилики как символ равенства светской и духовной власти. The text already calls it a symbolic explanation - [Wikipedia: St. Stephen's Basilica](https://en.wikipedia.org/wiki/St._Stephen%27s_Basilica)
- **confirmed** Два крыла для двух палат; сейчас парламент однопалатный - [Hungarian Parliament Tours](https://hungarianparliament.com/history/), [Wikipedia EN](https://en.wikipedia.org/wiki/Hungarian_Parliament_Building)
- **confirmed** Корона, скипетр, держава и меч в парламенте с 2000 года; корона у американцев после войны, возвращена 6 января 1978 года - [Wikipedia: Holy Crown](https://en.wikipedia.org/wiki/Holy_Crown_of_Hungary)
- **confirmed** Трианон 1920: потеря около двух третей территории королевства без Хорватии-Славонии (288 000 -> 93 000 км²) - [Университет Сегеда](https://www.juris.u-szeged.hu/oktatas/the-education-of/brief-history-of-hungary)

### Source links

- hungarianparliament.com (history) - resolves for browsers; returns HTTP 406 to non-browser user agents. Supports Steindl, 1885, 268 m, 96 m and the two chambers; gives the build period as 1885-1902.
- REAL MTAK 108107 - resolves; József Sisa, "The Hungarian Parliament - Construction, Decoration, Ideology" (2019), an academic study of the building.

### Image candidates

- [Вид с набережной Буды, около 1896](https://fortepan.hu/en/photos/?id=82634) - used as `images/parliament-c1896.jpg`.
- [Парламент и пароход Esztergom, около 1900](https://fortepan.hu/en/photos/?id=82631) - used as `images/parliament-c1900.jpg`.

### Images

- `images/parliament-c1896.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82634), c. 1896, Klösz György, CC BY-SA 3.0
- `images/parliament-c1900.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=82631), c. 1900, Klösz György, CC BY-SA 3.0

## timeline-kingdom

От племён до королевства

### Claims

- **confirmed** Обретение родины под началом Арпада (по Университету Сегеда 895-907); 896 - традиционная дата - [Университет Сегеда](https://www.juris.u-szeged.hu/oktatas/the-education-of/brief-history-of-hungary), [Wikipedia: Árpád dynasty](https://en.wikipedia.org/wiki/Árpád_dynasty)
- **confirmed** 1000-1001 коронация Иштвана - [Wikipedia: Stephen I](https://en.wikipedia.org/wiki/Stephen_I_of_Hungary)
- **confirmed** 1241-1242 монгольское нашествие; 1458-1490 Матьяш; 1526 Мохач; 1541 Буда - [Университет Сегеда](https://www.juris.u-szeged.hu/oktatas/the-education-of/brief-history-of-hungary)
- **confirmed** 1686 отвоевание Буды; 1699 Карловицкий мир - [Wikipedia: Buda Castle](https://en.wikipedia.org/wiki/Buda_Castle), [Wikipedia: Prince Eugene](https://en.wikipedia.org/wiki/Prince_Eugene_of_Savoy)
- **confirmed** 1703-1711 восстание Ракоци, Сатмарский мир с уступками - [Wikipedia: Rákóczi's War](https://en.wikipedia.org/wiki/Rákóczi%27s_War_of_Independence)

### Source links

- University of Szeged (brief history) - resolves; supports the dates above; gives the conquest as 895-907 and does not name 1686 or Karlowitz.

### Image candidates

None in the manuscript.

### Images

None: timeline sections carry no images.

## timeline-modern

От империи до наших дней

### Claims

- **confirmed** 1848-1849 революция, подавлена при помощи России; 1867 компромисс - [Университет Сегеда](https://www.juris.u-szeged.hu/oktatas/the-education-of/brief-history-of-hungary)
- **confirmed** 1873 объединение Буды, Пешта и Обуды (17 ноября); 1896 тысячелетие - [Wikipedia: Budapest](https://en.wikipedia.org/wiki/Budapest), [Университет Сегеда](https://www.juris.u-szeged.hu/oktatas/the-education-of/brief-history-of-hungary)
- **confirmed** 1918 распад монархии; 1920 Трианон - [Университет Сегеда](https://www.juris.u-szeged.hu/oktatas/the-education-of/brief-history-of-hungary)
- **confirmed** 1944-1945 осада Будапешта, все мосты взорваны немцами - [Wikipedia: Budapest](https://en.wikipedia.org/wiki/Budapest)
- **confirmed** 1956 восстание подавлено советскими войсками; 23 октября 1989 года провозглашена республика - [Wikipedia: Goulash Communism](https://en.wikipedia.org/wiki/Goulash_Communism), [Wikipedia: Hungary](https://en.wikipedia.org/wiki/Hungary)
- **confirmed** 2004 вступление в ЕС; 2007 Шенгенская зона - [Wikipedia: Hungary](https://en.wikipedia.org/wiki/Hungary). Note: the University of Szeged page gives Schengen as 2008; the text keeps 2007, which Wikipedia supports.

### Source links

- University of Szeged (brief history) - resolves; supports 1848, 1867, 1896, 1918, Trianon, 1956, 1989 and 2004; its Schengen year 2008 differs from the text's 2007.

### Image candidates

None in the manuscript.

### Images

None: timeline sections carry no images.
