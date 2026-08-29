# Namnak Proposal Builder — Project Documentation

## 1. What this project is

This is a **client-side, single-page proposal editor and deck generator**, written in vanilla HTML/CSS/JavaScript with no build tooling, no framework, and no backend. It lets an ad-sales person (at the Persian media site **Namnak**, نمناک) fill in a form with pricing, statistics, and copy, and instantly see a live-rendered, print-ready **14-page commercial proposal ("پروپوزال")** for advertisers — offered in **four visual styles** at once. The finished deck can be exported as a PDF (via browser print or high-fidelity image capture) or as individual PNG pages.

The repository also contains a **white-labeled clone** of the same tool for a second client, "Setareh" (ستاره), reusing ~95% of the code.

There is no server component. All data lives in the browser (`localStorage`, or an injected `window.storage` adapter) and can be exported/imported as a JSON backup file.

## 2. Tech stack

- **No framework, no bundler, no package manager.** Plain ES5/ES6-ish JavaScript loaded as ordered `<script>` tags, plain CSS, plain HTML.
- **Fonts:** Google Fonts (Vazirmatn, Lalezar) loaded from CDN.
- **PDF/image export:** [`html2canvas`](https://html2canvas.hertzen.com/) 1.4.1, loaded from `cdnjs.cloudflare.com` (falls back to the browser's native `window.print()` if it fails to load).
- **Persistence:** `localStorage` under the key `tezt-cloud-proposal-v1`, with a pluggable `window.storage.get/set` hook for host-embedding (e.g. an editor shell/iframe) to override storage.
- **Language/locale:** Persian (`fa`), right-to-left (`dir="rtl"`), with automatic conversion of Latin digits to Persian digits (`toFa`) for display.

## 3. Entry points

| File | Purpose |
|---|---|
| `tezt-cloud.html` | Main app — the "Namnak" branded proposal editor. |
| `setareh.html` | Clone of the above, re-skinned/re-labeled for the "Setareh" client via an inline DOM-patching `<script>` block and `setareh.css` overrides. |
| `tezt-cloud.html.bak-*` | Three timestamped/purpose-named backup copies of the main HTML (encoding fix, question-text fix, style-restore). Not referenced by any code — manual save points left in the working directory. |

Both HTML entry points share the same `assets/` folder.

## 4. Directory structure

```
proposal/
├── tezt-cloud.html              Main "Namnak" app shell (14 page slots × 4 style tabs + admin panel)
├── setareh.html                 "Setareh" white-label clone of the above
├── tezt-cloud.html.bak-*        Manual backups (unused by the app)
├── proposal-database.example.json   Sample/reference export of the full data model (a saved backup file)
├── qr-negareno-222342.png       Unused image asset in the project root
├── assets/
│   ├── css/
│   │   ├── tezt-cloud.css       Full stylesheet for all 4 visual variants (~1,020 lines)
│   │   └── setareh.css          Thin override layer (colors only) applied on top of tezt-cloud.css (~370 lines)
│   └── js/
│       ├── config.js            THEMES + DEFAULTS data model + Persian-digit helpers (Namnak content)
│       ├── config-setareh.js    Same shape as config.js, with Setareh copy/branding + a 5th purple theme
│       ├── utils.js             Small shared helpers (hexA, escapeHtml, localizeDigitsIn, toEnDigits, fmtTotal)
│       ├── app.js               Application controller: state, rendering pipeline, all event bindings, persistence, export (~980 lines)
│       └── pages/
│           ├── cover-page.js        Cover page — DOM template + render function ("dark"/"wide" variants)
│           ├── stats-page.js        Audience stats page (age/gender donut, city bars)
│           ├── site-page.js         Site authority/traffic page (DR/DA gauges, device split, categories)
│           ├── about-page.js        About page
│           ├── services-page.js     Services list page
│           ├── reportage-page.js    Sponsored-article pricing page
│           ├── linkintro-page.js    Backlink/Promax intro page
│           ├── backlinks-page.js    Backlink pricing table page
│           ├── adplaces-page.js     Ad-placement showcase page (external image link)
│           ├── banners-page.js      Banner + native-ad pricing tables (2 pages)
│           ├── contact-page.js      Contact info page (email/telegram/phone/eitaa, optional icon uploads)
│           ├── push-page.js         Push-notification pricing page
│           ├── packages-page.js     Bundled bundles/packages page
│           ├── classic-pages.js     Full re-implementation of ALL 14 pages as innerHTML strings, "classic" white variant
│           └── formal-pages.js      Full re-implementation of ALL 14 pages as innerHTML strings, "formal" white variant
```

`fifth-pages.js` referenced in CSS class names (`.fifth-page`, `.fifth-cover` in `setareh.css`) does **not** exist as a file and is **not** included by either HTML entry point — it is dead/orphaned styling left over from a removed 5th layout variant.

## 5. Data model

Everything the app renders comes from a single in-memory object, `cfg` (see `assets/js/config.js`), seeded from a `DEFAULTS` constant and deep-cloned. Its top-level shape:

```js
{
  theme: "brass",                 // one of THEMES keys: brass | navy | charcoal | ivory (+ "star" in setareh)
  accent: null,                   // optional custom accent color, overrides theme accent
  rateCardVersion: "...",         // version string used to auto-migrate stale pricing on load
  pageOrder: [ "cover", "about", ... ],   // 13 page keys in display order ("banners" implies 2 physical pages)
  pageEnabled: { cover: true, ... },      // per-page visibility toggle
  cover: {...}, stats: {...}, site: {...}, about: {...}, services: {...},
  reportage: {...}, linkIntro: {...}, backlinks: {...}, adPlaces: {...},
  banners: {...}, contact: {...}, push: {...}, packages: {...}
}
```

Each page section carries its own copy (`eyebrow`, `title`, body text, arrays of rows/items), plus per-page presentation flags (`showFrame`, `showFooter`) and printed footer strings (`fl` = footer-left label, `fr` = footer-right "Page X of Y" text, computed/patched at render time).

`proposal-database.example.json` is a sample of a full exported backup in this exact shape (`schema: "namnak-proposal-backup-v1"`), useful as a reference/fixture rather than something the app reads automatically.

## 6. Rendering architecture

The app renders **every page in four different visual styles simultaneously**, driven by one shared `cfg` object:

| Tab id | Style | How it's built |
|---|---|---|
| `show` | Dark, portrait ("main") | Single DOM template per page (built once in `pages/*.js` as `coverEl`, `statsEl`, …), values injected via `querySelector` + `textContent`/`innerHTML` on `data-*` attributes. |
| `show2` | Dark, wide/landscape | **Same DOM nodes as `show`**, just moved into different "slot" wrappers and displayed at a different aspect ratio — no separate markup. |
| `show3` | White "classic" landscape | Fully separate markup, built entirely as template-literal HTML strings in `classic-pages.js` (`renderClassicAll()`), stored in `classicEls{}`. |
| `show4` | White "formal" landscape | Same idea, separate markup in `formal-pages.js` (`renderFormalAll()`), stored in `formalEls{}`. |
| `admin` | Editor + single-page live preview | Reuses the `show3` ("classic") nodes as the live preview pane, next to the edit form. |

`renderAll()` in `app.js` is the single re-render entry point: it re-renders all 14×2 template-based pages, all 14 classic pages, and all 14 formal pages, then walks the whole rendered subtree to convert digits to Persian (`localizeDigitsIn`) and recomputes footer page numbers (`applyPageNumbers`). It is called on every form input, theme change, tab switch, and app init.

`mount()`/`fit()` handle moving the correct DOM nodes into the currently visible tab's slots and scaling them (via CSS `transform: scale()`) to fit the viewport, based on a fixed design canvas of `480×679` (portrait) or `679×480` (landscape).

## 7. Admin panel (editor)

The `admin` tab exposes one form section per page (`#coverCtrls`, `#aboutCtrls`, …), each bound to `cfg` via small `bind*` helper functions in `app.js` (`bindC`, `bindA`, `bindS`, …) that wire `input`/`change` listeners to mutate `cfg` and trigger a scoped re-render + debounced save. Repeatable structures (age/city/category bars, service groups, backlink/banner rows, package bundles) are edited either through dynamically built repeater rows (`buildRepList`) or through pipe-delimited (`|`) multi-line textareas that are parsed/serialized (`parseBacklinkRows`, `parsePackages`, etc.).

Additional admin features:
- **Page order & visibility editor** — drag-and-drop reordering, per-page enable/disable (with a guard requiring at least one page enabled), "reset to default order" button.
- **Theme picker** — swatches for each entry in `THEMES`; picking one clears any custom accent color.
- **Custom accent color** — a color input overriding the active theme's accent everywhere via CSS custom properties.
- **Logo upload** — drag/drop or file picker, stored as a base64 data URL directly in `cfg.cover.logo` (and thus in `localStorage`).
- **Contact icon uploads** — same base64 pattern for email/telegram/phone/eitaa icons.

## 8. Persistence

- `save()` debounces (250 ms) writes of `JSON.stringify(cfg)` to storage, via `setStored()`, and backs up the previous value first (`backupStored()` → `KEY + "-backup"` in `localStorage`).
- `load()` reads and deep-merges saved data over `DEFAULTS` (so new fields introduced by later versions of the app fill in safely), then runs a long, hand-written chain of **one-off migration `if` statements** (see §10) to fix up stale content and re-synchronize footer "page X of Y" strings whenever the page count or order has changed historically.
- A pluggable storage layer (`window.storage.get/set`) lets a host page/iframe inject its own persistence (e.g. cloud sync) without code changes; it falls back to `localStorage`.

## 9. Export / print

- **PDF (native path):** `printNodes()` clones the currently active variant's DOM nodes into a hidden `#printArea`, sets `@page` size (A4 portrait/landscape) via an injected `<style>`, and calls `window.print()` after a fixed delay.
- **PDF (visual path, default when `html2canvas` is available):** `printVisualNodes()` rasterizes each page node to a canvas at 3× scale via `html2canvas`, embeds the result as an `<img>`, and prints that — this guarantees pixel-perfect visual fidelity (gradients, custom fonts, SVG donuts/gauges) at the cost of being fully async and image-based. Falls back to the native path on failure.
- **Clickable links overlay:** `addPrintLinkLayer()` adds an invisible, absolutely positioned link layer on top of the rasterized image so the exported PDF keeps working email/telegram/phone/ad-place links despite the page being a flattened image.
- **Single PNG export:** `html2canvas` capture of the current admin-preview page, downloaded directly.
- **JSON backup/restore:** full `cfg` export/import as a timestamped `.json` file, with schema versioning (`schema`, `app`, `storageKey` fields) and defensive merging on import.

## 10. Notable implementation details / technical debt

- **Hand-written page-count migration ladder.** `load()` in `app.js` (lines ~898–977) contains ~80 sequential `if (cfg.X.fr === "صفحه N از M") cfg.X.fr = DEFAULTS.X.fr;` statements — one per historical total-page-count the deck has ever had (3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13). This exists because footer "Page X of Y" text is stored as data instead of being fully derived at render time (it partially is — see `applyPageNumbers()` — but stale stored strings still need patching). Every time a page is added/removed this list has grown.
- **Two large, mostly-duplicated HTML shells.** `tezt-cloud.html` and `setareh.html` are ~60 KB / 623–624 lines each. `setareh.html` differs only in branding text, one extra CSS file, and an inline DOM-relabeling script — the page skeleton (all 14×4 slot markup, the entire admin form) is copy-pasted.
- **Two full copies of every "classic"/"formal" page template.** `classic-pages.js` and `formal-pages.js` each independently reimplement all 14 pages' markup as string templates, parallel to the DOM-template versions in `pages/*.js` used by the `show`/`show2` tabs — three markup implementations of the same page exist per page.
- **No modules, no namespacing.** All ~24 script files share the global scope (implicit globals: `cfg`, `THEMES`, `DEFAULTS`, `coverEl`, `statsEl`, …, every `render*` function). Load order in the `<script>` tags is significant and load-bearing.
- **Cache-busting is manual.** Every `<script src="...?v=contact-remove-qr-logo-78">` query string is hand-incremented and hand-named per HTML file; the two HTML files' version tags can (and do) drift out of sync from each other.
- **Orphaned code.** `fifth-pages.js`'s CSS hooks exist in `setareh.css` but the JS file and its 5th tab/variant are gone from both HTML shells.
- **Full-tree re-render on every keystroke.** `renderAll()` re-renders all 4 visual variants of all 14 pages on every single form `input` event (only the debounced `save()` — not rendering — is throttled), then walks the entire rendered output with a `TreeWalker` to re-localize digits.
- **No automated tests, linting, or build/minify step** anywhere in the repository.
- **No hosting/deploy configuration** found (no `package.json`, no CI, no server) — this is presumably opened directly as a local file or hosted as a static folder by something outside this repo.

## 11. Multi-brand ("white-label") pattern

`setareh.html` demonstrates the project's approach to supporting a second client:
1. Copy the entire HTML shell.
2. Swap `config.js` → `config-setareh.js` (same `THEMES`/`DEFAULTS` shape, different copy/branding, one added theme `star`).
3. Add `setareh.css` as a color-only override layer on `body.setareh-proposal`.
4. Add an inline `<script>` block that walks the DOM after load and rewrites all hardcoded Namnak-branded UI strings (tab labels, admin field labels, page captions) to Setareh equivalents.

This keeps the CSS reasonably DRY (override layer, not a duplicate stylesheet) but fully duplicates the HTML shell and relies on a fragile, selector-based text-patching script to relabel the UI chrome.
