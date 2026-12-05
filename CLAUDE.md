# Project conventions

Hugo site plus Node scripts that render one PDF per guide. No Go code. See `README.md` for commands and `docs/components.md` for the authoring reference.

## Layout

- `content/guides/<dir>/` - one page bundle per guide: `index.md`, `factcheck.md`, `images.yaml`, `images/`. The directory name is the slug and the PDF name.
- `layouts/` uses the Hugo 0.146+ structure: `baseof.html`, `home.html`, `section.html`, `page.html`, `page.print.html`, `_partials/`, `_shortcodes/`, `_markup/`.
- `_partials/guide/` holds guide logic shared by the web and print outputs (validation, image lookup, stop numbering, PDF format).
- The print output (`print.html`) is the PDF source. Output-specific templates use the `.print.html` suffix instead of checking the output format in one template.
- `scripts/` - Node scripts run by the Makefile. Each takes its input dir as an optional first argument (`public/`, or `content/guides` for `fetch-images.mjs`), so tests can run it on a temp tree. `render-pdf-pages.mjs` also takes an output dir.
- `tests/unit/` - `node --test`; Hugo behavior is tested by building fixture sites under `tests/fixtures/` against the real layouts. `tests/e2e/` - Playwright.

## Rules

- Validate guide input in Hugo templates (`_partials/guide/validate.html`, shortcodes) with `errorf`, so `hugo` fails on a bad bundle. Node scripts check only built output.
- The build never uses the network. Images are committed; only `make images` downloads. PDF generation fails on any external request.
- Guides are discovered from `public/build-manifest.json` (`layouts/home.manifest.json`). Scripts and tests never hardcode a guide slug, except tests for the fixture site and the Budapest content test.
- `images.yaml` is the only source of captions, alt text and attribution. Every image file must be listed, and only allowed licenses pass.
- Originals are never published: `content/guides/_index.md` sets `publishResources: false`; templates publish resized copies only.
- Hugo `--minify` drops attribute quotes. Tests read elements and attributes by parsing HTML (parse5 via `tests/lib/html.mjs`, or the DOM), not regex. Exception: unit tests on the non-minified fixture build may match a markup snippet as text when the exact output is what they check.
- Every new behavior or fixed bug gets a test. Run `make build && make check` before calling work done.
- The Playwright `site` project exists only when `public/build-manifest.json` exists. Without a build, `npx playwright test` runs only the `fixture` project.
- Print and layout regressions are tested with computed-style and geometry checks in Chromium print emulation, not pixel diffs. After a CSS change, `make review-pdf` is the visual check.

## Text

- Code, comments, docs and commit messages use a plain hyphen, never an em or en dash.
- Exemption: guide content (`index.md`, captions, `i18n/ru.yaml`) is Russian and keeps its typography as written: em dashes, guillemets.
