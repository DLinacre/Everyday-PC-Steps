# Changelog

## 22 December 2026

### Fixed

- Search and category filters did nothing visible: cards marked as hidden stayed on screen.
- Searches such as "windows storage" or "powershell" found nothing. Every typed word is now matched, in any order.
- The background glow repeated below the footer on short pages.
- On 320px-wide screens the header wrapped and the search hint was cut off.
- `favicon.svg` was linked but not among the supplied files. It is recreated from the site's "E" mark.

### Guides (checked against official sources; not tested on a physical PC)

- Startup apps: added startup impact, the Startup folder method and how to undo it, and how to check the change worked.
- Storage: added a back-up note, the previous-Windows warning, Cleanup recommendations, Storage Sense defaults including OneDrive, emptying the Recycle Bin, and checking the result.
- Ollama: added the minimum Windows version, disk space and driver versions, that no administrator rights or account are needed, a note on cloud models, uninstall steps and an example model size.
- "Updated" now reads "Last checked".

### Added

- Guide index, 404 page and related-guide links.
- Canonical and sharing tags, structured data, sharing image and sitemap.
- Visible keyboard focus, a label for the search box, an announced result count and print styles.
- `tests/check-site.mjs` and `.vercelignore`.

### Changed

- The privacy page describes the current site and names Vercel as the host.
- The about page explains how guides are checked.
- Some small text is slightly larger, and some grey text is lighter for contrast.

### Initial import

- Site files as supplied, arranged into their folders.
