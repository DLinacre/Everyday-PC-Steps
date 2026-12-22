# Changelog

## 22 December 2026 (quality pass)

### Added

- Guides: "Windows 10 support has ended: what to do now", "Check your PC's memory, processor and graphics card" and "Run your first AI model with Ollama".
- A search check (`tests/check-search.mjs`), a weekly check of outside links, and GitHub workflows that run the site checks on every push.
- A Windows test of the Ollama guides' commands on a cloud test machine.

### Fixed

- Searches such as "c drive full", "slow computer" or "offline ai" found nothing. Words people type in questions are now ignored, and words match from their start, so "ai" no longer matches inside other words.
- A search hidden by a category filter now says so and offers to search all guides.
- Windows contrast themes: the focused search box, the selected filter and the main button are now visible.
- The "/" shortcut was removed: a single-key shortcut with no way to turn it off fails WCAG 2.1.4.
- Small header, footer, breadcrumb, card and related-guide links are now at least 24 pixels tall.
- The homepage logo link's spoken name now matches its visible text.

### Changed

- The Ollama install guide adds the download size, how to find your NVIDIA driver version, that Ollama starts at sign-in, and that uninstalling also removes downloaded models unless you untick the box.
- The privacy page sets out what the host receives, why, where it goes and your right to complain. It still needs the operator's name and contact details.
- "Windows 11" became "Windows" where it now covers Windows 10 too.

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
