HUGO_VERSION := 0.171.0
BASE_URL ?= /

.PHONY: setup dev build pdf check images review-pdf clean

setup:
	@have=$$(hugo version 2>/dev/null | sed -E 's/^hugo v([0-9.]+).*/\1/'); \
	if [ "$$have" != "$(HUGO_VERSION)" ]; then \
		echo "hugo $(HUGO_VERSION) is required, found: $${have:-none}" >&2; exit 1; \
	fi
	npm ci
	npx playwright install chromium

dev:
	hugo server

build:
	hugo --gc --minify --cleanDestinationDir --baseURL "$(BASE_URL)"
	$(MAKE) pdf

pdf:
	node scripts/generate-pdfs.mjs

check:
	node scripts/validate-pdfs.mjs
	node scripts/check-site.mjs
	node --test tests/unit
	npx playwright test

images:
	node scripts/fetch-images.mjs

review-pdf:
	node scripts/render-pdf-pages.mjs

clean:
	rm -rf public resources/_gen test-results .review
