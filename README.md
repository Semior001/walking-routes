# Illustrated historical walks

A static site and PDF pipeline for illustrated historical walking guides. Guides are written in Russian. The site is built with Hugo, and each guide also gets a PDF rendered by Chromium through Playwright. The first guide is a walk through Budapest.

## Requirements

- Hugo 0.171.0. The Makefile pins it in `HUGO_VERSION`; CI uses the `withdeploy` edition.
- Node 26 (see `.nvmrc`) and npm.
- ImageMagick (`magick`), only for `make images`.

Install the npm packages and Playwright's Chromium:

```sh
make setup
```

`make setup` fails when the installed Hugo version differs from the pin.

## Development

| Command | What it does |
| --- | --- |
| `make dev` | `hugo server` with live reload. No PDFs. |
| `make build` | Builds the site into `public/`, then renders a PDF per guide. |
| `make pdf` | Renders the PDFs again from an existing `public/`. |
| `make check` | Validates the PDFs, checks links in `public/`, runs unit and browser tests. Needs `make build` first. |
| `make review-pdf` | Writes PNGs of selected PDF pages and web screenshots to `.review/`. Needs `make build` first. |
| `make images` | Downloads missing guide images. Needs the network. |
| `make clean` | Removes `public/`, `resources/_gen/`, `test-results/` and `.review/`. |

The usual loop is `make dev` while writing, then `make build && make check` before a commit. The print layout is a normal page at `/guides/<dir>/print.html`, so `make dev` shows it too. Use `hugo server -D` to see draft guides.

`make build` takes a base URL: `make build BASE_URL=/budapest-routes/`. The default is `/`.

## Authoring a guide

A guide is a page bundle under `content/guides/<dir>/`. The directory name is the slug and the PDF file name. Guides are found from the build manifest, so a new guide needs no template, script or config change.

```sh
hugo new content guides/<dir>
```

This creates a draft bundle from `archetypes/guides/`:

```
content/guides/<dir>/
  index.md        front matter and guide text
  factcheck.md    fact-check notes, never published
  images.yaml     image manifest, never published
  images/         original images; only resized copies are published
```

`hugo new content` does not create `images/`. Create it when you add the first image.

Fill in `description`, `city` and `country` before you run `hugo server -D`. The build rejects empty required fields, also in drafts. Remove `draft: true` from `index.md` when the guide is ready.

- **Front matter.** `title`, `description`, `city`, `country` and `stops` are required. Each stop `id` must match a level-2 heading id in the body (`## Западный вокзал {#nyugati}`). `pdf.format` is `A4` or `A5`; the default is `A5` from `hugo.toml`.
- **`images.yaml`.** One entry per file in `images/`, with source, license, attribution, caption and alt text.
- **`factcheck.md`.** One `## <id>` section per stop and per timeline section. Each checked claim has a status: `confirmed`, `corrected`, `legend`, `disputed` or `unverified`, with a source.
- **Components.** Images are plain Markdown images. Shortcodes: `aside`, `gallery`, `timeline`, `sources`, `pagebreak`.

[docs/components.md](docs/components.md) is the full reference for front matter, components, `images.yaml` and `factcheck.md`.

The build validates every guide and fails with the file and the problem, for example:

- a required front matter field is missing, a stop has no heading, or a stop id is listed twice;
- `factcheck.md` is missing;
- an image is missing, not listed in `images.yaml`, not used in the text, has an unknown `section`, or has a license that is not allowed;
- a stop has no image and is not in `image_exempt` (only when the guide has images), or `image_exempt` names an unknown stop;
- an `aside` type is unknown, or a `compare` gallery does not have exactly 2 images.

## Images

Use only images that are free to republish in print and online:

- Allowed licenses: Public domain, CC0, CC BY, CC BY-SA, with an optional version (`CC BY-SA 3.0`, `CC BY 2.5`) and port (`CC BY-SA 3.0 DE`). The build rejects any other value.
- Prefer authentic archive photographs and period artworks. Fortepan and Wikimedia Commons are the main sources for the Budapest guide.
- Record the archive page in `source_url` and the credit line the archive asks for in `attribution`. Use an empty `creator` or `date` when it is not known. Never guess.
- A caption describes only what the image shows. Do not claim that an old photo shows a place as it is today.
- When no suitable licensed image exists for a stop, add the stop id to `image_exempt`.

Every figure shows its attribution and license under the caption. The PDF also ends with an "Иллюстрации" list of all images.

Images are committed to the repository. `make images` downloads every `images.yaml` entry whose file is missing, from its `download_url`. It checks that the file is a JPEG or PNG and caps the long side at 2000 px. Existing files are skipped. The build itself never uses the network.

## PDF generation

`make build` runs `hugo` and then `scripts/generate-pdfs.mjs`:

1. Hugo writes `public/build-manifest.json` with the print page URL, PDF path and page format of every guide.
2. The script serves `public/` locally and opens each print page in headless Chromium with print media.
3. It fails the build on a console error, a failed or external request, or a broken image.
4. It writes `public/guides/<dir>/<dir>.pdf` with an outline and tagged content.

`make check` then runs `scripts/validate-pdfs.mjs`. It checks page size, header and footer, outline, internal links and embedded fonts.

The PDF has a cover without header or footer, a clickable table of contents, the guide title in the header and `N / M` in the footer. Each stop starts on a new page.

Limits:

- The table of contents has no page numbers. Chromium does not support `target-counter()`, so entries are links only.
- The site and PDF text are Russian only: `hugo.toml` sets `locale = "ru"` and `i18n/` has only `ru.yaml`.
- Supported page formats are A4 and A5.

## Deployment

`.github/workflows/build.yml` runs on pushes to `main`, on pull requests and on manual dispatch. It installs the pinned Hugo, runs `make build` and `make check`, and uploads `public/` as a Pages artifact. On a push to `main` it deploys to GitHub Pages.

To enable Pages, open the repository settings, go to Pages and set the source to "GitHub Actions". Until then the `configure-pages` step fails without failing the build job, and the site is built with base URL `/`. The `deploy` job on `main` fails until Pages is enabled. The base URL comes from `configure-pages`, so a repository rename needs no change.
