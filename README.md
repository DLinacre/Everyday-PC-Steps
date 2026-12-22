# Everyday PC Steps

A static, mobile-first website of plain-English Windows 11 and local AI guides. There is no framework, build step or dependency: just HTML, CSS and one small JavaScript file.

Live address: https://everyday-pc-steps.vercel.app

## What is here

| Path | Contents |
|---|---|
| `index.html` | Homepage with guide search and category filters |
| `guides/` | Guide index and three guides |
| `about.html`, `privacy.html`, `disclosure.html` | Site information |
| `404.html` | Page-not-found |
| `styles.css`, `app.js` | Design, and homepage search and filters |
| `favicon.svg`, `og-image.png` | Icon and sharing image |
| `sitemap.xml`, `robots.txt` | For search engines |
| `tests/check-site.mjs` | Checks links, metadata and sitemap |

There are no accounts, forms, comments, analytics, adverts, affiliate links, cookies or payments.

## Run locally

From this folder, start a local server and open http://localhost:8000.

```bash
python3 -m http.server 8000   # on Windows: py -m http.server 8000
```

Links start with `/`, so opening the files straight from disk will not work properly.

## Test

```bash
node tests/check-site.mjs
```

This needs Node.js and nothing else. Run it before every push. It checks internal links and anchors, titles, descriptions, canonical and sharing tags, structured data, the sitemap and `robots.txt`. It does not check external links or how pages look, so also view changed pages in a phone-sized window.

## Deploy

The site belongs to the existing Vercel project `everyday-pc-steps` (Hobby plan): framework preset **Other**, root directory `.`, no install, build or output settings.

As of 22 December 2026 this repository is **not yet connected** to that project, so pushing here does not change the live site. See [VERCEL_DEPLOY.md](VERCEL_DEPLOY.md).

Files listed in `.vercelignore` (Markdown notes and `tests/`) stay on GitHub and are not published on the website.

## Content rules

- Cite official sources on every guide. Change the "Last checked" date only after actually re-checking.
- Say what was and was not tested. The current guides are source-checked, not tested on a physical PC.
- Do not add affiliate, advertising, analytics or payment code until the relevant accounts are approved and their current policies have been checked. Update the privacy and disclosure pages at the same time, and label commercial relationships clearly.
- **Vercel's Hobby plan is for personal, non-commercial use only** (Terms of Service, section 4, checked 22 December 2026). Before adding affiliate links or adverts, move to a paid plan or another host.
- Do not provide remote support or promise that a guide will fix every device.
- Only add a category filter once it has at least one guide.
- Videos should use original screen recordings and add genuinely useful explanation. Do not mass-produce near-identical AI voice or slideshow content.

## Adding a guide

1. Copy an existing folder under `guides/` and edit the page, including its title, description, canonical address, sharing tags and structured data.
2. Add a card to `index.html` and `guides/index.html`, add the address to `sitemap.xml`, and link it from related guides.
3. Update the "3 guides" count in `index.html`, note the change in [CHANGELOG.md](CHANGELOG.md) and run the test.
