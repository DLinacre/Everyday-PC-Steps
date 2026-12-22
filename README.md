# Everyday PC Steps — foundation

A static, mobile-first website foundation for plain-English Windows 11 and local AI guides.

## Current contents

- Responsive homepage with client-side guide search and category filters.
- Three source-linked guides: Windows startup apps, Windows storage, and Ollama on Windows.
- About, privacy and commercial disclosure pages.
- No accounts, forms, comments, analytics, ad pixels, affiliate links or payment processing.
- No framework or build step: static HTML, CSS and JavaScript.

## Run locally

Open `index.html` in a browser, or run a local static server from this directory:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Current Vercel deployment

- Project: `everyday-pc-steps` (existing Vercel Hobby project)
- URL: https://everyday-pc-steps.vercel.app
- Vercel reported the deployment state as `READY` on 22 December 2026.
- This first deployment was uploaded directly; it is not yet connected to GitHub.

## Next deployment step

Create a GitHub repository named `everyday-pc-steps`, push this directory to `main`, then connect it to the existing Vercel project. Do not create a duplicate Vercel project. Use the project root `/`, with no build command or output directory. Keep the project on the Hobby plan.

## Important before monetisation

Do not add affiliate, advertising, analytics or payment code until the relevant accounts are approved and their current policies have been checked. Label commercial relationships clearly. Do not provide remote support or promise that a guide will fix every device.

## Content maintenance

The software guides cite official sources and display the date checked. Re-check links, instructions and version-specific details before publishing updates. Each video should use original screen recordings and add genuinely useful explanation; do not mass-produce near-identical AI voice/slideshow content.
