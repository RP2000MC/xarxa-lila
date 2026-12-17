# Xarxa Lila: notes for Claude

A live support website for victims of sexual deepfakes (fake intimate images made with AI) and for people who receive one. It is a university project (Informàtica, design thinking) and focuses on Catalonia and Spain.

- **Live site:** https://rp2000mc.github.io/xarxa-lila/ (GitHub Pages, served from the root of `main`).
- **Repo:** https://github.com/RP2000MC/xarxa-lila (public).
- **Owner:** Roc. Talk to him in Catalan unless he writes in another language.

Read `README.md` first. It explains the folders, how to edit the data files, the form setup and the review process. This file only adds the rules that matter when Claude edits the site.

## How the site is built

- Static HTML, CSS and JavaScript. There is no build step and nothing to install.
- **Languages:** English at the root, Spanish in `es/`, Catalan in `ca/`, Basque in `eu/`.
  - Every language has the same 5 pages: `index`, `victimes`, `testimonis`, `informacio`, `comparteix`. Keep the file names identical, because the language switcher depends on it.
  - Each language has its own `dades/` folder.
- **Content:** almost all text lives in the `dades/*.js` files of each language (`window.DADES = {...}`). `js/pinta.js` renders it into elements with `data-pinta`.
- **Interface strings** for the shared scripts are in `js/i18n.js`, together with the language list (`XL_IDIOMES`).
- **Shared parts:** `js/comu.js` injects the header, the top strip of helplines, the language switcher, the quick exit (button and Esc key, plus a quick-exit button inside the privacy dialog), the privacy dialog and the footer. Links between pages of the site (and #links) open with `location.replace`, so a whole visit is one entry in the Back history and the quick exit removes it.
- **404.html** (repo root) is self-contained: inline CSS/JS, helplines 112/016/017 and the quick-exit URL are hard-coded there. Update them by hand if those facts change.
- **Recursos blocks** accept an optional `data-excloure="id1,id2"` to leave out entries shown elsewhere on the page.
- **Styles:** `css/estil.css` (editorial design: paper background, ink text, violet `#4b2170`, amber accent). The fonts are bundled in `fonts/` and the CSS uses them as "XL Serif" and "XL Sans" (licence in `fonts/OFL.txt`).
- **PDFs:** `js/fulleto-pdf.js` writes them by hand (Helvetica, WinAnsi encoding). Characters outside WinAnsi are transliterated (ș→s, ł→l); only emoji and other alphabets become "?". Downloads are always named `document-YYYY-MM-DD.pdf`, so the file name reveals nothing.
- **Form:** the "Share a resource" form posts to Google Apps Script (`apps-script/Codi.gs`). The settings are in each `dades/lloc.js`.

## Rules (do not break these)

1. **When a fact changes, change it in all four languages:** `dades/`, `es/dades/`, `ca/dades/`, `eu/dades/`. Facts include phone numbers, links, laws and opening hours.
2. **Never invent statistics, laws, phone numbers or services.** Every figure needs a source and a date in `fonts.js`. If something can't be confirmed, mark it `verificar: true` (the VERIFY badge), or write `[VERIFY: …]` in the text.
3. **Laws show their review date and the official link.** Each law's `estat` starts with its status (In force, Lapsed…) and ends with "Reviewed on YYYY-MM-DD." in each language, and `url` points to the official text (BOE, DOGC/Portal Jurídic, EUR-Lex). The "VERIFY AGAINST CURRENT LAW" label appears only on a law with `verificar: true`: set it when a law changes or can't be confirmed. The general disclaimer in the footer stays.
4. **Placeholders are written `[IN BRACKETS]` and the site highlights them.** Only the owner can fill these:
   - group name
   - Apps Script URL
   - Web3Forms key

   Don't make them up. (The contact email, lilaxarxa@gmail.com, and the course and university are filled in.)
5. **Privacy:** no analytics, no cookies, no third-party trackers, no external fonts or CDNs. Keep the quick exit button and the Esc key working on every page.
6. **Accessibility and phones:** WCAG AA contrast, tap targets of at least 44px on phones, no sideways scrolling at 320px.
7. **Tone:** warm, plain and empowering; never blame the victim. Short sentences.
8. **Inside data strings:** use typographic quotes (« » or “ ”), never a bare `"`. After editing a data file, check that it still loads. Run this from the repo folder:

   ```bash
   node -e "global.window=global;require('./dades/faq.js');console.log(Object.keys(DADES))"
   ```

## Try it locally

Run `python -m http.server 8830` in this folder and open http://localhost:8830. Opening `index.html` directly also works.

After changing anything, check the page in English, Spanish, Catalan and Basque, at phone width and at desktop width. Make sure no `data-pinta` block is empty and the browser console shows no errors.

## Publishing

- Pushing to `main` updates the live site in about one minute.
- Ask Roc before pushing to `main`, because it changes a public site.
- For bigger changes, work on a branch and push that branch. GitHub Pages only serves `main`.
- **Commit identity:** `Roc <339130218+RP2000MC@users.noreply.github.com>`. Never use a personal email, because the repo is public.

## Status (2026-12-16)

- The redesign and the second research pass are live.
- All 15 laws, the phone numbers and the FAQ statistics were checked against official sources on 2026-12-15.
- Bare phone numbers and web addresses in data text are linked automatically by `enLinia` in `js/pinta.js` (9-digit Spanish numbers; 112, 016, 017, 024, 062, 091, 088, 092 and 116 XXX when they stand alone). A number in a "WhatsApp …" clause is not linked as a call, unless the text says "phone and WhatsApp".
- **Nothing is marked `verificar: true` any more (2026-12-17).** What could not be confirmed was taken out instead: the Alia–Mossos guide, the Psicoxarxa sentence in the COPC resource and the VERIFY tag on the Noctàmbul@s hours. The Pandora's Aquarium forum was removed and then put back the same day at the group's request (forum box, lloc.forum, resource and source), with `verificar: false`.
- **Audit fixes (2026-12-16):** form hardening in `apps-script/Codi.gs` (daily caps, mail-quota check, files stored as `.revisar` without preview and without the sender's file name, sheet formula guard, error codes), quick exit inside the privacy dialog, no Back-history trail, neutral PDF names, 404 page, community resources shown, forum VERIFY badge, steps open from home-page links. (The forum stays; its VERIFY badge was dropped on 2026-12-17.) Codi.gs was pasted into the Apps Script editor and deployed as Version 2 on 2026-12-17 (same /exec URL); tested from the live form. Known gap: Drive still recognises PNG/JPG content and shows a thumbnail despite the `.revisar` name (the email then adds the ATENCIÓ line).
- Still open from the audit: a privacy notice (GDPR) for the form, resources outside Catalonia (Basque Country above all), male victims, families and schools.
- **Basque (`eu/`):** translated, and its facts brought up to the 2026-12-15 review on 2026-12-16 (checked against `es/dades/` field by field). A native Basque speaker has not read it yet: worth a read before relying on its wording.
- A printable A4 flyer with a QR code to the Catalan homepage exists outside this repo, in Roc's OneDrive.
