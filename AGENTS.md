# AGENTS.md · Pamango Fair Life

Operating guide for anyone, human or AI agent, working on this website. Read it in full before making changes.

## Overview

This is the website of **Pamango Fair Life**, a Spanish non-profit working in The Gambia since 2020 on water, health and the Pamango Early Learning Center. The home page has one goal: visitors should understand what the organisation does and **donate or get involved**. Every change is judged against that goal.

**Languages**

- **Website: Spanish.** All visible copy, `alt` text, interface messages and legal pages.
- **Repository: English.** Commit messages, branch names, PR titles and descriptions, code comments and new documentation, including new entries in [PROYECTO.md](PROYECTO.md). Existing Spanish text (earlier PROYECTO.md entries, identifiers such as `--pizarra` or `cargarAnalitica`, file names) stays as it is unless a translation is requested.

**Project state lives in [PROYECTO.md](PROYECTO.md), not here.** Hosting limitations, items pending from the organisation and agreed next steps are recorded there; read it before starting a task. Add a dated entry for every significant change: what was requested, what was done, what was verified and what is still pending. This file holds only rules and conventions.

## Hard rules

1. **Never invent data.** No figures, dates, names, amounts or registration details. Mark anything missing on the page with `<mark class="pendiente">Pendiente: …</mark>` (shown as yellow stripes) and record it in PROYECTO.md. Valid sources are the organisation itself, its Instagram posts and what the user confirms.
2. **Photos of people:** do not add new photos of people, especially minors or patients, without the user's confirmation that the organisation has permission to publish them.
3. **No credentials in the repository** (FTP, Meta tokens, SMTP). They belong in server configuration or repository secrets, never in code or in chat.
4. **Privacy first.** Google Tag Manager only loads after the visitor accepts (`cargarAnalitica` in `site.js`), with Consent Mode v2 and everything denied by default. Do not add third-party scripts (widgets, embeds, pixels) without updating the privacy policy and routing them through the cookie banner.
5. **No commits, pushes or uploads unless the user asks.** Merging into `main` deploys automatically (see [Workflow](#workflow)).

## Commands

Requires PHP 7.4+ (local setup: Laragon at `C:/laragon/bin/php/7.4.11/`) and Node.js.

| Task | Command |
| --- | --- |
| Serve locally at `http://localhost:8080/` | `C:/laragon/bin/php/7.4.11/php.exe -S 127.0.0.1:8080 -t .` (or the `web` config in `.claude/launch.json`) |
| Build the `/new` package into `dist/new/` | `node scripts/empaquetar-new.js` (add `CON_PHP=1` to include `voluntariado.php`) |
| Preview the package at `http://localhost:8081/new/` | `paquete-new` config in `.claude/launch.json` |
| Regenerate `.webp` files, `aula-4-720`, `compartir.jpg` and icons | `C:/laragon/bin/php/7.4.11/php.exe scripts/generar-imagenes.php` |
| Check the live `/new` deployment | `node scripts/comprobar-despliegue.js` |

To see the cookie banner as a new visitor, delete `localStorage['pfl-cookies']`. After changing CSS or JS, hard-reload to bypass the cache.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | The home page and the only content page. Contains the modals (donate, tax relief, volunteering, legal). |
| `politica.html`, `aviso-legal.html`, `cookies.html` | Legal texts inside `#texto-legal`. They open in a modal from the home page and work as standalone pages without JS. |
| `404.html` | Error page with absolute paths (`/…`); the packager rewrites them to `/new/…`. |
| `.htaccess` | 404 handling, headers, compression and caching. |
| `robots.txt`, `sitemap.xml` | Only for the root of the final site. |
| `favicon.ico`, `apple-touch-icon.png`, `site.webmanifest`, `images/iconos/` | Icons. |
| `assets/css/site.css` | All CSS. Design tokens at the top. |
| `assets/js/site.js` | All JS, no dependencies: stacked modals, mobile menu, calculator, copy IBAN, legal modals, cookies and the form. |
| `voluntariado.php` | Sends the volunteering form with `mail()`. Needs PHP on the server, so the packager leaves it out unless `CON_PHP=1`. |
| `images/2026/` | Photos from the 2026 expedition. The `-520`, `-720`, `-800`, `-280` and `-cuadrada` variants are derivatives for `srcset` and the footer strip. Every `.jpg` has a `.webp` served through `<picture>`. |
| `images/compartir.jpg` | 1200×630 Open Graph image. |
| `images/logo-240.png`, `logo-440.png` | Logo (header/footer and «Quiénes somos»). |
| `scripts/generar-imagenes.php` | Image and icon generator (see [Commands](#commands)). |
| `scripts/empaquetar-new.js` | Builds `dist/new/` with only the files the site uses, plus `noindex`. |
| `scripts/comprobar-despliegue.js` | Verifies that `/new` serves the version just uploaded (`<meta name="version">`) and the basics: pages, 404, `.webp` content type and hidden private files. |
| `.github/workflows/desplegar-new.yml` | Automatic FTP deployment of `/new`. |
| `.claude/launch.json` | Local servers: `web` (port 8080) and `paquete-new` (port 8081, serves `dist/`). |
| `dist/` | Generated output. Not versioned. |

**Legacy files from the 2021 site, no longer used:** `assets/css/main.css`, `fontawesome-all.min.css`, everything in `assets/js/` except `site.js`, `assets/sass/`, `assets/webfonts/`, `images/fulls`, `images/thumbs`, `images/gambia`, `bg*.jpg`, `avatar.jpg`, `.htacces`, `README.txt` and `LICENSE.txt` (Strata template). Do not link to them. Ask for confirmation before deleting them.

## Workflow

- Branch off `main`, using short English names (`fix-cookie-banner`). Open a PR into `main`.
- Commit messages and PRs in English (see [Commits](#commits)).
- **Merging into `main` deploys `/new` automatically** (`.github/workflows/desplegar-new.yml`; details in its comments).
- **Never deploy the production site (root)** without an explicit decision by the user.
- Do not upload server-side code (`.php`) unless the user confirms the hosting runs it.

### Commits

Messages follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>(<optional scope>): <description>

[optional body]

[optional footer(s)]
```

- **Types:** `feat` (new feature or content), `fix` (bug fix), `docs` (documentation only, including PROYECTO.md and AGENTS.md), `style` (formatting with no behaviour change), `refactor`, `perf`, `build` (packager and image scripts), `ci` (workflows), `chore` (maintenance, removing unused files).
- **Scope** (optional) names the area touched: `home`, `donate`, `volunteer`, `legal`, `cookies`, `images`, `deploy`.
- **Description:** imperative mood, lowercase start, no trailing period, at most about 72 characters. Example: `fix(cookies): keep the donate button visible above the banner`.
- **Body:** explains *why*, when it is not obvious. Wrap at 72 characters.
- **Breaking changes:** add `!` after the type or scope and a `BREAKING CHANGE:` footer (for example, changing URLs or removing a page).

**Commit in coherent steps, not all at once.** Never put every changed file into a single commit. Split the work into logical phases, each one a self-contained commit that leaves the site working:

- One concern per commit: a feature, a fix, a refactor or a docs update. Do not mix unrelated changes.
- Typical order: preparation (`refactor`, assets, `build`) → the change itself (`feat`/`fix`) → documentation (`docs`, including the PROYECTO.md entry).
- Generated assets (`.webp`, resized images) go in the same commit as the change that needs them, or in their own `chore(images)` commit just before it.
- Stage files explicitly (`git add <path>`), not with `git add -A` or `git add .`, and review `git diff --staged` before each commit.
- If a commit message needs "and" to describe two unrelated things, split it.

## Design system

The visual identity comes from photos of the Early Learning Center. Keep it; do not replace it with a generic style.

- **Colours** (tokens in `:root`): `--pizarra #12302C` (text and dark backgrounds), `--pizarra-2 #1C443E` (footer), `--uniforme #E8701A` (primary action), `--uniforme-oscuro #B4520B` (orange text on light backgrounds, AA), `--pupitre #2FBF9E`, `--pupitre-claro #E3F6F0`, `--mango #F5B428`, `--escudo #C2381F`, `--gris #4A5E5A`. Warm background of «Quiénes somos»: `#FFF6E2`.
- **Typography:** Zilla Slab for headings and pull quotes, Atkinson Hyperlegible for body text. 1.25 scale on an 18 px base (`--t-sm` … `--t-xxl`). No all-caps labels.
- **Signature element:** the numbered *diario de obra* (five construction steps). Numbering is used only here, because it is a real sequence.
- **Riverbanks:** colour blocks meet along an irregular wavy edge, like the Gambia River (SVG mask in `::before`/`::after`; three different strokes).
- **Motion:** only in response to user actions (opening modals, the menu). Respect `prefers-reduced-motion`.
- **Copy:** warm, direct voice; clear verbs; buttons that say what they do («Haz un donativo», «Copiar IBAN»). Sentence case.

**Images:** optimise with PowerShell and `System.Drawing` (max 1400 px, JPEG quality 72–74; use `[double]` for scale factors to avoid 0×0 output). Then run `scripts/generar-imagenes.php` to create the `.webp` and wrap the photo in `<picture>`.

## Definition of done

Check every item before considering a change finished:

- [ ] Mobile 375 px, tablet 1024 px and desktop 1366 px, **with no horizontal scroll**.
- [ ] On mobile, «Haz un donativo» is visible without scrolling, even with the cookie banner open.
- [ ] Touch targets of at least 44 px, visible keyboard focus, AA contrast.
- [ ] Modals: Escape and clicking outside close **only the topmost one** (stack in `site.js`).
- [ ] Images have `width`/`height`, a descriptive Spanish `alt` and `loading="lazy"` (except above the fold). Large photos shown small get a reduced version and `srcset`.
- [ ] No console errors.
- [ ] If the change affects what is deployed: package it and check `http://localhost:8081/new/`.
- [ ] A dated entry in PROYECTO.md.
