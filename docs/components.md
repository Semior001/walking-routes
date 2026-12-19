# Guide components

A guide is a page bundle under `content/guides/<dir>/`. The directory name is the guide slug. The PDF of each language is `<dir>-<lang>.pdf`. Create one with `hugo new content guides/<dir>`.

```
content/guides/<dir>/
  index.md        guide text and front matter, Russian
  index.en.md     English translation, optional
  factcheck.md    fact-check notes, never published
  images.yaml     image manifest, never published
  images/*.jpg    original photos; only resized copies are published
  map.json        route map from task map, optional, never published
```

## Front matter

```yaml
title: "Будапешт - историческая прогулка"
subtitle: "От Нюгати до Рыбацкого бастиона"
description: "..."
city: Будапешт
country: Венгрия
color: "#e0703a"                 # guide colour: cover, number discs, route line, asides, map route
cover: images/cover.jpg          # optional; must be listed in images.yaml
aliases: ["../../guides/<dir>/"] # optional; old URL, relative to ru/guides/
currency: EUR                    # optional; HUF (default) or EUR, for every price of the guide
route:                           # optional; from research, never invented
  distance_km: 4.5               # not allowed with map.json, which gives the computed distance
  duration: "3-4 часа"           # not allowed with map.json, which gives the computed total time
pdf:
  format: A5                     # optional; A4 or A5, default from hugo.toml params.pdf.format
stops:
  - id: nyugati                  # = heading id in the body
    name_local: "Nyugati pályaudvar"
    dates: "1846 / 1877"
    coords: [47.5106, 19.0565]   # optional; needed on every stop for task map and the route map
    visit: 60                    # optional; minutes at the stop, default 5
    price: 4900                  # optional; adult ticket in the guide currency, only in front matter, never in the text
    next: { mode: tram, line: "2", minutes: 10 }  # optional; how to reach the next stop
image_exempt: [mcdonalds]        # optional; stops without a suitable licensed image
```

Required: `title`, `description`, `city`, `country`, `color`, `stops`. The build fails when a required field is missing, `color` is not `#rrggbb`, a stop id has no heading or is listed twice, `visit` is not a non-negative integer, `price` breaks the currency rule below, or `image_exempt` names an unknown stop.

`currency` sets the unit of every `price` and `next.price`. A HUF price is a non-negative integer divisible by 10. An EUR price is a non-negative number with at most 2 decimals (`2.50`, `0.29`). The build fails on another currency or an EUR price that breaks its rule. EUR amounts are added in cents, so totals are exact. They show as `около 12,50 евро` / `about €12.50`; whole euros show without decimals (`билет 10 евро`).

### Translation

`index.en.md` holds only translated text. Every other field comes from `index.md`, so a price or a coordinate has one source and `map.json` is checked against one front matter.

```yaml
title: "Budapest: Gellért Hill"
subtitle: "From the Great Market Hall to the Citadella"
description: "..."
city: Budapest
country: Hungary
stops:
  - id: customs-house            # same ids, same order as index.md
    dates: "1870-1874"
```

- Page fields: `title`, `subtitle`, `description`, `city`, `country`. Required: `title`, `description`, `city`, `country`, and `subtitle` when `index.md` sets it.
- Stop fields: `id` and `dates`. `dates` is required on a stop whose `index.md` entry sets it.

The build fails when `index.en.md` sets any other field, when its stop ids differ from `index.md`, or when the bundle has no `index.md`. `factcheck.md` stays Russian; the checks that read it run on the Russian page only.

### Segment to the next stop

`next` on a stop says how to reach the next stop. Without it the segment is a walk.

```yaml
next: { mode: none }                       # the next stop is told from the same spot
next: { mode: walk, minutes: 15 }          # walk; minutes override the pace estimate, e.g. uphill
next: { mode: walk, up: 0, down: 0 }       # walk; up and down override the map.json climb in meters
next: { mode: tram, line: "2", minutes: 10 }
next: { mode: bus, line: "16", minutes: 8, price: 450 }  # price: the fare in the guide currency
```

- `mode`: `walk`, `none`, `tram`, `metro`, `bus`, `funicular` or `taxi`. `taxi` is transit without a `line`; set no `price` on it, because a taxi fare is an estimate, not a ticket.
- `minutes`: a positive integer. Required for transit, optional for `walk`, not allowed for `none`.
- `line`: optional, transit only, not allowed for `taxi`.
- `price`: optional, transit only; the fare in the guide currency, with the same rule as a stop `price`.
- `up`, `down`: optional, walk only, with `map.json`; the climb and descent in meters, a non-negative integer. Each replaces its `map.json` value in the leg text, the leg time and the route totals. The elevation data is a surface model, so buildings and bridges can show as a climb on a flat leg.

The build fails on `next` on the last stop, a `next` that is empty or not a map, an unknown or missing `mode`, transit without `minutes`, `minutes` that is not a positive integer, `minutes` or `line` where the mode does not allow them, a `price` that breaks the currency rule or is set on a mode that is not transit, and an `up` or `down` that is not a non-negative integer, is set on a mode that is not walk, or is set without `map.json`. Transit minutes, fares, ticket prices and walk overrides come from research; note the source and check date in `factcheck.md`.

Without `minutes`, a walk leg takes `meters / 75 + up / 10` minutes from `map.json` (4.5 km/h plus a minute per 10 m of climb, Naismith's rule), rounded up, at least 1. A climb of 10 m or more is added to the leg text: `12 мин пешком, подъём 60 м`. A walk of 0 meters between stops at the same spot shows no time. The walk total in the route list is the sum of the walk leg minutes, so the numbers on the page add up. Without `map.json` and without `minutes`, a walk leg shows `пешком` with no time, and the route list shows only the price.

### Route totals

The guide facts and the route list show the distance, the climb and descent of the walk legs (`подъём 60 м, спуск 40 м`; a part of 0 is left out), the total time and the price. The home cards show the distance and the total time only.

- The total time is the walk and transit minutes plus `visit` of every stop (5 without it), rounded to the nearest 15 minutes, at least 15: `около 1 ч 30 мин`, `около 2 ч`, `около 45 мин`.
- The price is the sum of the stop `price` and `next.price` values: `около 6300 форинтов`.
- A climb and descent of 0 and a price of 0 are hidden; a descent alone shows as `спуск 40 м`.
- The distance, climb and total time need `map.json`. Without it, `route.distance_km` and `route.duration` show instead, and the price still shows.

After a change to `coords` or `next`, rerun `task map`, or the build fails on a stale `map.json`. See "Route maps" in the README.

## Stop headings

A stop is a level-2 heading with an explicit id that matches a `stops` entry:

```markdown
## Западный вокзал {#nyugati}
```

The heading gets the stop number from the `stops` order. The dot after the number is hidden on screen but stays in the text and in the PDF outline. The `name_local` and `dates` go into a paragraph after it:

```html
<h2 id="nyugati"><span class="stop-number">1<span class="visually-hidden">.</span></span> Западный вокзал</h2>
<p class="stop-subtitle">Nyugati pályaudvar · 1846 / 1877</p>
```

From stop 2 on, a line after the subtitle gives the leg from the previous stop, except after `mode: none`:

```html
<p class="stop-leg">от предыдущей точки: 12 мин пешком</p>
```

A stop with `visit` or `price` gets one more line. The visit time is written like the total time:

```html
<p class="stop-meta">около 1 ч 30 мин, билет 4900 форинтов</p>
```

Other headings keep their ids and get no number.

In `index.en.md` every level-2 heading keeps the id of the Russian heading, because `factcheck.md`, the stop list and `images.yaml` `section` are keyed by it:

```markdown
## Nyugati Railway Station {#nyugati}
```

## Images

An image is plain Markdown in its own paragraph:

```markdown
![](images/nyugati-1877.jpg)
```

On the web page the images of a stop move to a column beside its text. In a stop, an image must stand on its own line, in a `gallery` or in an `aside`; an image inside a paragraph, list, quote, `timeline` or `sources` fails the build. A level-2 heading inside an `aside` fails the build too.

Caption, alt text and attribution come from `images.yaml`. The Markdown alt text is ignored. The build fails when the file is missing or not listed. The web page gets a `srcset` up to 1600px wide with lazy loading. The print page gets one image of at most 1600px, never upscaled.

## diagram

An SVG of the bundle, inlined in the page, so its text uses the page fonts. An SVG in an `<img>` cannot use them and falls back to a system font in the PDF. Use it for a hand-drawn plan or scheme, not for a photo.

```markdown
{{< diagram "images/heroes-square.svg" >}}
```

The SVG is a figure with class `diagram`, never `figure`, so it stays in the stop text at full width instead of moving to the photo column. Caption, alt text (`role="img"` and `aria-label` on the `svg`) and attribution come from `images.yaml`, like an image. Text in the SVG takes the page fonts through the classes `diagram-label` (body font) and `diagram-number` (display font, bold); every character must be in the bundled font subsets. Do not carry meaning by colour alone.

The build fails when the file is missing, is not listed in `images.yaml`, is not an SVG, or has a `<script>`, a `<style>`, a `<foreignObject>`, an `on*` event handler attribute, an `href` other than a `#fragment` link, or a `url()` other than `url(#fragment)`. Style the SVG with the `diagram-*` classes and presentation attributes such as `fill`: a `<style>` element would style the whole page.

## Links

Plain Markdown links. External links get `rel="noopener"`. External and `#fragment` links stay clickable in the PDF. A relative link to another page, such as another guide (`[Castle Hill](../castle-hill/)`), prints as plain text, because in the PDF it would point to the local render server.

## aside

A side note. `type` is one of `observe`, `context`, `legend`, `practical`. Use `legend` for traditional legends and unverified anecdotes. Any other type fails the build.

```markdown
{{< aside type="observe" >}}
Посмотрите на **чугунные колонны** над перроном.
{{< /aside >}}
```

## gallery

Two or more images in one row; on a phone narrower than 30em they stack. In a row, images keep their aspect ratio and are scaled to the same height, so a portrait next to a landscape gets a narrow column. With `class="compare"` it is a before/after pair and needs exactly 2 images, or the build fails.

```markdown
{{< gallery class="compare" >}}
![](images/bridge-1945.jpg)

![](images/bridge-1949.jpg)
{{< /gallery >}}
```

## timeline

A Markdown list of dated items.

```markdown
{{< timeline >}}
- **896** - обретение родины
- **1000** - коронация Иштвана
{{< /timeline >}}
```

## sources

The source list of a stop. In print each external link is followed by its short URL.

```markdown
{{< sources >}}
- [Hungarian Heritage](https://example.org/nyugati)
{{< /sources >}}
```

## pagebreak

Forces a page break in the PDF. Renders nothing on the web. Every level-2 heading in the body already starts a new page, so use it only inside a section.

```markdown
{{< pagebreak >}}
```

## images.yaml

One entry per file under `images/`. Unlisted files fail the build.

```yaml
- file: images/nyugati-construction-1876.jpg
  section: nyugati               # stop id or section anchor
  subject: "..."
  date: "1876"                   # "c. 1900" allowed; empty if unknown
  creator: "..."                 # photographer or donor; empty if unknown
  archive: Fortepan
  source_url: https://fortepan.hu/en/photos/?id=230624
  download_url: https://...      # used only by task images
  license: CC BY-SA 3.0
  attribution: "Fortepan / <donor>"
  caption: "..."                 # Russian
  alt: "..."                     # Russian
  en:                            # required when the bundle has index.en.md
    caption: "..."
    alt: "..."
```

Required: `file`, `section`, `archive`, `source_url`, `license`, `attribution`, `caption`, `alt`, and `en.caption` and `en.alt` when the bundle has `index.en.md`. English pages read the caption and alt from `en:`; the other fields are shared. `section` must be a heading id, and every entry except the cover must be used in the text: an image as `![](<file>)`, an SVG diagram as `{{< diagram "<file>" >}}`. An SVG drawn for the project has no `download_url` (`task images` skips a file that exists), uses `license: CC BY 4.0`, and names the project as `archive` and `attribution`. Allowed licenses: Public domain, CC0, CC BY, CC BY-SA, with an optional version (1.0 to 4.0, 2.5) and port (`CC BY-SA 3.0 DE`). Each license value needs a row with the same label in `NOTICE.md`; a new version or port, such as `CC BY-SA 3.0 AT`, gets its own row, and a unit test checks this. A Wikimedia Commons `download_url` is the original file or a thumbnail at a standard width (`960px`, `1920px`): Commons answers other thumbnail widths with HTTP 400. When a guide has images, every stop needs at least one image or an `image_exempt` entry.

## factcheck.md

An editorial note at the top, then one `## <id>` section per stop and per timeline section:

```markdown
## nyugati

Западный вокзал

### Claims

- **confirmed** Вокзал открыт в 1877 году - [source](https://...)
- **legend** Эйфель лично руководил стройкой - [source](https://...)

### Source links

- MÁV - resolves; supports the dates in the text.

### Image candidates

- [Строительство вокзала](https://fortepan.hu/en/photos/?id=230624) - used as `images/nyugati-construction.jpg`.

### Images

- `images/nyugati-construction.jpg` - [Fortepan](https://fortepan.hu/en/photos/?id=230624), 1875-1877, CC BY-SA 3.0
```

Status is one of `confirmed`, `corrected`, `legend`, `disputed`, `unverified`. Every claim except an `unverified` one links a source. Source links records whether each manuscript source resolves and supports the text. Image candidates records each archive link with its outcome: used, not used or dropped, and why. The Castle Hill content test reads the claim lines, the candidate links and the `corrected` blocks. A corrected paragraph keeps the original manuscript text in a fenced `corrected` block:

````markdown
```corrected
<original manuscript paragraph>
```
````
