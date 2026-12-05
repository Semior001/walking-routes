# Guide components

A guide is a page bundle under `content/guides/<dir>/`. The directory name is the guide slug and the PDF name. Create one with `hugo new content guides/<dir>`.

```
content/guides/<dir>/
  index.md        guide text and front matter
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
cover: images/cover.jpg          # optional; must be listed in images.yaml
route:                           # optional; from research, never invented
  distance_km: 4.5               # not allowed with map.json, which gives the computed distance
  duration: "3-4 часа"
pdf:
  format: A5                     # optional; A4 or A5, default from hugo.toml params.pdf.format
stops:
  - id: nyugati                  # = heading id in the body
    name_local: "Nyugati pályaudvar"
    dates: "1846 / 1877"
    coords: [47.5106, 19.0565]   # optional; needed on every stop for task map and the route map
    next: { mode: tram, line: "2", minutes: 10 }  # optional; how to reach the next stop
image_exempt: [mcdonalds]        # optional; stops without a suitable licensed image
```

Required: `title`, `description`, `city`, `country`, `stops`. The build fails when a required field is missing, a stop id has no heading or is listed twice, or `image_exempt` names an unknown stop.

### Segment to the next stop

`next` on a stop says how to reach the next stop. Without it the segment is a walk.

```yaml
next: { mode: none }                       # the next stop is told from the same spot
next: { mode: walk, minutes: 15 }          # walk; minutes override the pace estimate, e.g. uphill
next: { mode: tram, line: "2", minutes: 10 }
```

- `mode`: `walk`, `none`, `tram`, `metro`, `bus` or `funicular`.
- `minutes`: a positive integer. Required for transit, optional for `walk`, not allowed for `none`.
- `line`: optional, transit only.

The build fails on `next` on the last stop, a `next` that is empty or not a map, an unknown or missing `mode`, transit without `minutes`, `minutes` that is not a positive integer, and `minutes` or `line` where the mode does not allow them. Transit minutes and walk overrides come from research; note the source in `factcheck.md`.

Without `minutes`, a walk leg takes `meters / 75` minutes (4.5 km/h) from `map.json`, rounded up, at least 1. A walk of 0 meters between stops at the same spot shows no time. The walk total in the route list is the sum of the walk leg minutes, so the numbers on the page add up. Without `map.json` and without `minutes`, a walk leg shows `пешком` with no time, and the route list shows no totals.

After a change to `coords` or `next`, rerun `task map`, or the build fails on a stale `map.json`. See "Route maps" in the README.

## Stop headings

A stop is a level-2 heading with an explicit id that matches a `stops` entry:

```markdown
## Западный вокзал {#nyugati}
```

The heading gets the stop number from the `stops` order. The `name_local` and `dates` go into a paragraph after it:

```html
<h2 id="nyugati"><span class="stop-number">1.</span> Западный вокзал</h2>
<p class="stop-subtitle">Nyugati pályaudvar · 1846 / 1877</p>
```

From stop 2 on, a line after the subtitle gives the leg from the previous stop, except after `mode: none`:

```html
<p class="stop-leg">от предыдущей точки: 12 мин пешком</p>
```

Other headings keep their ids and get no number.

## Images

An image is plain Markdown in its own paragraph:

```markdown
![](images/nyugati-1877.jpg)
```

Caption, alt text and attribution come from `images.yaml`. The Markdown alt text is ignored. The build fails when the file is missing or not listed. The web page gets a `srcset` up to 1600px wide with lazy loading. The print page gets one image of at most 1600px, never upscaled.

## Links

Plain Markdown links. External links get `rel="noopener"`. Links stay clickable in the PDF.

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
```

Required: `file`, `section`, `archive`, `source_url`, `license`, `attribution`, `caption`, `alt`. `section` must be a heading id, and every entry except the cover must be used in the text. Allowed licenses: Public domain, CC0, CC BY, CC BY-SA, with an optional version (1.0 to 4.0, 2.5) and port (`CC BY-SA 3.0 DE`). When a guide has images, every stop needs at least one image or an `image_exempt` entry.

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
