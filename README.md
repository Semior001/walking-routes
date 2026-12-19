# Illustrated historical walks

A static site and PDF pipeline for illustrated historical walking guides. Guides are written in Russian and translated into English. The site is built with Hugo, and each guide also gets a PDF per language rendered by Chromium through Playwright. The guides so far are walks through Budapest, Bratislava and Vienna.

## Requirements

- Hugo 0.171.0. `Taskfile.yml` pins it in `HUGO_VERSION`; CI uses the `withdeploy` edition.
- [Task](https://taskfile.dev) 3.
- Node 26 (see `.nvmrc`) and npm.
- ImageMagick (`magick`), only for `task images`.

Install the npm packages and Playwright's Chromium:

```sh
task setup
```

`task setup` fails when the installed Hugo version differs from the pin.

## Development

| Command | What it does |
| --- | --- |
| `task dev` | `hugo server` with live reload. No PDFs. |
| `task build` | Builds the site into `public/`, then renders a PDF per guide. |
| `task pdf` | Renders the PDFs again from an existing `public/`. |
| `task check` | Validates the PDFs, checks links in `public/`, runs unit and browser tests. Needs `task build` first. |
| `task review-pdf` | Writes PNGs of selected PDF pages and web screenshots to `.review/`. Needs `task build` first. |
| `task images` | Downloads missing guide images. Needs the network. |
| `task map` | Writes `map.json` for every guide with stop coordinates. Needs the network. |
| `task publish` | Builds the site, runs `task check`, then copies `public/` to the repository root. |
| `task clean` | Removes `public/`, `resources/_gen/`, `test-results/` and `.review/`. The published copy in the root stays. |

The usual loop is `task dev` while writing, then `task build && task check` before a commit. The print layout is a normal page at `/<lang>/guides/<dir>/print.html`, so `task dev` shows it too.

Draft guides are left out of every build unless `DRAFTS` is set:

- `task dev DRAFTS=1` serves the site with draft guides.
- `task build DRAFTS=1` builds the site and the PDFs with draft guides. Run `task check` after it to validate them.
- `task publish` refuses to run with `DRAFTS` set, so a draft never reaches the published root.

## Authoring a guide

A guide is a page bundle under `content/guides/<dir>/`. The directory name is the slug. The PDF of each language is `<dir>-<lang>.pdf`. Guides are found from the build manifest, so a new guide needs no template, script or config change.

```sh
hugo new content guides/<dir>
```

This creates a draft bundle from `archetypes/guides/`:

```
content/guides/<dir>/
  index.md        front matter and guide text, Russian
  index.en.md     English translation, optional
  factcheck.md    fact-check notes, never published
  images.yaml     image manifest, never published
  images/         original images; only resized copies are published
  map.json        route map from `task map`, optional, never published
```

`hugo new content` does not create `images/`. Create it when you add the first image.

Fill in `description`, `city`, `country` and `color` before you run `task dev DRAFTS=1`. The build rejects empty required fields, also in drafts. Remove `draft: true` from `index.md` and `index.en.md` together when the guide is ready. A draft `index.md` with a published `index.en.md` fails the build.

- **Front matter.** `title`, `description`, `city`, `country`, `color` and `stops` are required. `color` is the guide colour as `#rrggbb`, used for the cover, the number discs, the route line, the asides and the map. Each stop `id` must match a level-2 heading id in the body (`## Западный вокзал {#nyugati}`). `pdf.format` is `A4` or `A5`; the default is `A5` from `hugo.toml`. `currency` is `HUF` (the default) or `EUR` and applies to every price.
- **`next`.** A stop's `next` says how to reach the next stop: walk (the default), `none`, or transit with its minutes. Transit modes are `tram`, `metro`, `bus`, `funicular` and `taxi`; `taxi` takes no `line`.
- **`images.yaml`.** One entry per file in `images/`, with source, license, attribution, caption and alt text.
- **`factcheck.md`.** One `## <id>` section per stop and per timeline section. Each checked claim has a status: `confirmed`, `corrected`, `legend`, `disputed` or `unverified`, with a source.
- **Components.** Images are plain Markdown images. Shortcodes: `aside`, `gallery`, `timeline`, `sources`, `pagebreak`.

### English translation

The English text is `index.en.md` in the same bundle. It shares `images/`, `images.yaml` and `map.json` with the Russian page.

- **Front matter.** `index.md` holds all route data: `color`, `cover`, `coords`, `next`, `price`, `visit`, `pdf` and the rest. `index.en.md` sets only `title`, `subtitle`, `description`, `city`, `country` and `draft`, and per stop only `id` and `dates`. `title`, `description`, `city` and `country` are required. A `subtitle` or stop `dates` that `index.md` sets must be translated too.
- **Stops.** `index.en.md` lists the same stop ids in the same order as `index.md`.
- **Headings.** Each `h2` keeps the Russian heading id: `## Nyugati Railway Station {#nyugati}`. `factcheck.md` and the stop sections are keyed by it.
- **Captions.** Each `images.yaml` entry gets an `en:` block with `caption` and `alt`. Source, license and attribution stay shared.
- **UI strings.** `i18n/ru.yaml` and `i18n/en.yaml` hold the same keys.

`factcheck.md` stays Russian. A guide without `index.en.md` builds in Russian only; its language switch goes to the English home page.

[docs/components.md](docs/components.md) is the full reference for front matter, components, `images.yaml` and `factcheck.md`.

The build validates every guide and fails with the file and the problem, for example:

- a required front matter field is missing, `color` is not `#rrggbb`, a stop has no heading, or a stop id is listed twice;
- in a stop, an image sits inside a paragraph, list, quote, `timeline` or `sources` instead of on its own line, in a `gallery` or in an `aside`; or a level-2 heading sits inside an `aside`;
- `factcheck.md` is missing;
- an image is missing, not listed in `images.yaml`, not used in the text, has an unknown `section`, or has a license that is not allowed;
- a stop has no image and is not in `image_exempt` (only when the guide has images), or `image_exempt` names an unknown stop;
- `index.en.md` sets a field that only `index.md` may set, its stop ids differ from `index.md`, an image has no `en:` caption or alt, or the bundle has no `index.md`;
- an `aside` type is unknown, or a `compare` gallery does not have exactly 2 images;
- a `diagram` file is missing, not listed in `images.yaml`, not an SVG, or has a `<script>`, a `<style>`, a `<foreignObject>`, an `on*` handler, an `href` other than a `#fragment` link or a `url()` other than `url(#fragment)`;
- a stop's `next` is invalid: on the last stop, empty, an unknown mode, transit without `minutes`, `minutes` or `line` where the mode forbids them, `price` on a mode that is not transit, or `up` or `down` on a mode that is not walk or without `map.json` (see docs/components.md);
- a stop's `visit`, a `next.up` or `next.down` is not a non-negative integer, `currency` is not `HUF` or `EUR`, or a `price` or `next.price` breaks the currency rule: HUF is a non-negative integer divisible by 10, EUR is a non-negative number with at most 2 decimals (see docs/components.md);
- `map.json` is stale (also when a walk leg has no `up` or `down`), or `route.distance_km` or `route.duration` is set together with `map.json`.

## Images

Use only images that are free to republish in print and online:

- Allowed licenses: Public domain, CC0, CC BY, CC BY-SA, with an optional version (`CC BY-SA 3.0`, `CC BY 2.5`) and port (`CC BY-SA 3.0 DE`). The build rejects any other value.
- Each license value used in an `images.yaml` needs a row with the same label in `NOTICE.md`. A new version or port, such as `CC BY-SA 3.0 AT`, gets its own row; a unit test checks this.
- Prefer authentic archive photographs and period artworks. Fortepan and Wikimedia Commons are the main sources for the Budapest guides.
- Record the archive page in `source_url` and the credit line the archive asks for in `attribution`. Use an empty `creator` or `date` when it is not known. Never guess.
- A caption describes only what the image shows. Do not claim that an old photo shows a place as it is today.
- When no suitable licensed image exists for a stop, add the stop id to `image_exempt`.

Every figure shows its attribution and license under the caption. The PDF also ends with a list of all images ("Иллюстрации" / "Illustrations").

Images are committed to the repository. `task images` downloads every `images.yaml` entry whose file is missing, from its `download_url`. It checks that the file is a JPEG or PNG and caps the long side at 2000 px. Existing files are skipped. The build itself never uses the network.

## Route maps

`task map` runs `scripts/fetch-map.mjs`. For every guide whose stops all have `coords`, it writes `content/guides/<dir>/map.json`:

- the walking path and meters of each walk leg, from an OSM foot router;
- the climb and descent (`up`, `down`, metres) of each walk leg, from an elevation API;
- a light basemap (river, streets, parks) from Overpass;
- the stop coordinates and leg modes, projected into a fixed SVG viewBox.

A guide with fewer than 2 stops or a stop without `coords` is skipped. If such a guide already has `map.json`, the run fails, because that file can no longer be rebuilt. The run also fails on a router, elevation or Overpass error, including an Overpass timeout reported with HTTP 200, and on an elevation answer with a missing height.

`map.json` is committed, like the images, and never published. Hugo draws the map as an inline SVG and computes walk times, the total distance, the climb and the total time from it. A guide without `map.json` builds without a map.

Run `task map` after a change to the stops, their `coords` or a `next` mode. The build compares `map.json` with the front matter and fails with `map.json is stale ... run task map` on any difference. A guide with `map.json` must not set `route.distance_km` or `route.duration`.

Endpoints are set with environment variables:

| Variable | Default |
| --- | --- |
| `MAP_ROUTER_URL` | `https://routing.openstreetmap.de/routed-foot`, an OSRM-compatible foot router |
| `MAP_OVERPASS_URL` | `https://overpass-api.de/api/interpreter` |
| `MAP_ELEVATION_URL` | `https://api.open-meteo.com/v1/elevation`, an Open-Meteo-compatible elevation API |

The basemap layers are limited to 150 KB per guide; the script fails above it.

When the map box is wider or taller than 5 km, the street layer leaves out foot-only ways (`footway`, `path`, `steps`), so a wide map shows no park or garden paths.

## PDF generation

`task build` runs `hugo` and then `scripts/generate-pdfs.mjs`:

1. Hugo writes `public/build-manifest.json` with the language, print page URL, PDF path, page format and colour of every guide in every language.
2. The script serves `public/` locally under the subpath `/sub/`, as the pages server does, and opens each print page in headless Chromium with print media. A root-relative URL then fails the build.
3. It fails the build on a console error, a failed or external request, or a broken image.
4. It writes `public/<lang>/guides/<dir>/<dir>-<lang>.pdf` with an outline and tagged content.

`task check` then runs `scripts/validate-pdfs.mjs`. It checks page size, header and footer, outline, internal links and embedded fonts.

The PDF has a cover page in the guide colour, without margins, header or footer, a clickable table of contents, the guide title in the header and `N / M` in the footer. After the table of contents comes the route page: the map (when the guide has `map.json`) and the route list with the time and climb of each leg, the walk and transit totals, the climb and descent, the total time and the price. Each stop starts on a new page with a colour bar and its number in a disc.

Limits:

- The table of contents has no page numbers. Chromium does not support `target-counter()`, so entries are links only.
- Supported page formats are A4 and A5.
- `task review-pdf` does not render the route page or the web map; check them by hand after a map or route change.

## Deployment

Gitea is the origin. CI builds the site and commits it to the repository root: `index.html`, `build-manifest.json`, `css/`, `fonts/`, `ru/`, `en/` and `guides/`. `PUBLISHED` in `Taskfile.yml` lists these entries. Do not edit them by hand; `task publish` replaces them.

The site is served in two places:

- A Gitea pages server serves the root of `main` at http://semior.pages.gitea.semior.dev/routes/ and the root of every other branch at `http://semior.pages.gitea.semior.dev/routes/@<branch>/`. Branch previews exist only here.
- GitHub Pages serves `main` at `https://semior001.github.io/walking-routes/`. Gitea push-mirrors the repository to GitHub. GitHub Pages has one deployment per repository, so it has no branch previews.

The build has no base URL. Hugo writes every URL in the HTML relative to the page (`relativeURLs`), and the font URLs in the CSS are relative to the stylesheet. So the same build works at `/routes/`, at `/routes/@<branch>/` and at `/walking-routes/` on GitHub Pages.

### URLs

- `/` is a language picker. A script follows the first browser language that has a page, else `en/`. Without JS it shows two links.
- `ru/` and `en/` are the home pages. A guide is at `<lang>/guides/<dir>/`, its PDF at `<lang>/guides/<dir>/<dir>-<lang>.pdf`.
- Each page header links to the same page in the other language, or to the other home page when the page has no translation.
- The old URLs `guides/` and `guides/<dir>/` redirect to `ru/guides/` and `ru/guides/<dir>/` through Hugo `aliases`. The old PDF URLs `guides/<dir>/<dir>.pdf` are gone.

### GitHub Pages

`.github/workflows/pages.yml` deploys the committed root. It does not build: Gitea CI already built and checked it. It copies only the `PUBLISHED` entries, read from `Taskfile.yml`, into `_site/`, and fails when an entry is missing. Sources such as `content/` stay off GitHub Pages.

The workflow runs on manual dispatch and on a push to `main` that changes a `PUBLISHED` entry. The `paths` filter repeats `PUBLISHED`, because YAML cannot read the Taskfile; a unit test keeps them equal. A source push does not change these paths, so it does not deploy a stale site. The mirrored `chore: publish site` commit does.

Gitea runs `.github/workflows/` only when `.gitea/workflows/` does not exist. Keep `.gitea/workflows/`, or Gitea runs `pages.yml` too.

### Gitea CI

`.gitea/workflows/build.yml` runs on a push to any branch and on manual dispatch. It runs on the `go` runner label, whose image (`homelab/runner-images`) has Hugo, Task and Playwright's Chromium baked in, and runs `task publish`. When you bump `HUGO_VERSION` or `@playwright/test`, bump the image's `HUGO_VERSION` or `PLAYWRIGHT_VERSION` first: the wrong Hugo fails `task setup`, and the wrong Playwright downloads Chromium on every run. On a push it commits the changed site as `chore: publish site` and pushes it to the same branch with the workflow token, so that token needs write access to the repository. PDFs and resized images are byte-identical across builds, so a push that does not change the site commits nothing. If the publish commit starts a run, that run commits nothing. The push has a lease on the commit that started the run. If the branch moved during the run, the push is rejected and the step passes; the run for the newer push publishes. If the branch was deleted during the run, for example on merge, the push is rejected as well, so the branch does not come back.

After you push a branch, CI can add a publish commit to it. Pull before you push again.

Every merge style (merge commit, squash, rebase) is safe. The merge starts CI on `main`, and `task publish` replaces the published root with a fresh build, also when the merge mixed two published copies.

When you rebase a branch on `origin/main` and the published files conflict, skip the publish commit and let CI rebuild:

```sh
git rebase origin/main
# at each stop on a `chore: publish site` commit with conflicts:
git rebase --skip
# when the rebase is done:
git push --force-with-lease
```

A publish commit changes only the published files, so skipping it loses no source change. Do not take one side with `git checkout --ours`: it fails on a file that `main` deleted, and an empty commit stops the rebase. You do not need to run `task publish` locally.

The Gitea pages server serves the whole repository root, not only the built site. Sources such as `content/` with `factcheck.md` and the original images are reachable through it as well.

## License

The code and the guide text are under the MIT license, see [LICENSE](LICENSE). Images, fonts and map data have their own licenses, see [NOTICE.md](NOTICE.md).
