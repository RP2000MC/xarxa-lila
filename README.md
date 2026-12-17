# Xarxa Lila: a support hub for victims of deepfake nudes

University project. A static website (HTML, CSS and JavaScript, no build step) in **English, Spanish, Catalan and Basque** for:

- **victims** of deepfake nudes (fake intimate images made with AI),
- **people who received one** of someone else (bystanders),
- **anyone who wants to understand** the issue,
- and **anyone who wants to share a resource** (the team peer-reviews it before publishing).

No cookies, analytics, external fonts or trackers. The police-report pamphlets are generated as PDFs **inside the browser**: nothing is sent or stored.

---

## 1. Folder structure

```
xarxa-lila-web/
├── index.html, victimes.html, testimonis.html, informacio.html, comparteix.html   ← ENGLISH (default)
├── dades/                ← English content (editable data files)
├── es/                   ← SPANISH: the same 5 pages + es/dades/
├── ca/                   ← CATALAN: the same 5 pages + ca/dades/
├── eu/                   ← BASQUE (euskara): the same 5 pages + eu/dades/
├── css/estil.css         All styles (colours at the top of the file)
├── fonts/                XL Serif / XL Sans (Source Serif 4 / Source Sans 3, renamed; licence in fonts/OFL.txt)
├── js/
│   ├── i18n.js           Interface text in en/es/ca/eu + the list of languages for the switcher
│   ├── comu.js           Header, footer, language switcher, quick exit (button + Esc), privacy dialog
│   ├── pinta.js          Renders the data files into the page
│   ├── fulleto-pdf.js    Builds the PDFs in the browser (no libraries)
│   └── comparteix.js     Validation and sending of the "Share a resource" form
├── img/
│   ├── logo.svg
│   └── infografies/      Gallery images (Catalan at the top level, en/, es/ and eu/ subfolders)
├── apps-script/Codi.gs   Google Apps Script code (form → Google Drive + Gmail)
└── .nojekyll             Tells GitHub Pages to serve the files as they are
```

Page file names are the same in every language (they were written in Catalan first): `victimes` = victims, `testimonis` = bystanders, `informacio` = information, `comparteix` = share. Keep them identical across languages: the language switcher relies on it.

## 2. Try it on your computer

- **Quick:** double-click `index.html`. It works without a server (the data files are `.js`, not `.json`, precisely so they can be opened directly).
- **Like the real site:** in the project folder run `python -m http.server 8000` and open <http://localhost:8000>.

## 3. Editing the content (no coding needed)

Everything that changes often is in the `dades/` folder of each language (`dades/`, `es/dades/`, `ca/dades/`, `eu/dades/`). Each file explains at the top how to edit it. **When you change a fact (a phone number, a link, a law), change it in all four languages.**

| File | What's in it |
|---|---|
| `lloc.js` | Name, contact email, last-updated date, numbers in the top strip, forum, university service, form settings, quick-exit website |
| `contactes.js` | Emergency and support phone numbers and services |
| `recursos.js` | Platform reporting links, search-engine removal, StopNCII/Take It Down/AEPD, police, organisations, mental health, legal help… |
| `faq.js` | Frequently asked questions for each section |
| `lleis.js` | Legal framework (Spain, Catalonia, EU) |
| `xifres.js` | Data and statistics, always with source and date |
| `fonts.js` | Full list of sources |
| `mites.js`, `glossari.js` | Myths vs facts, glossary |
| `plantilles.js` | Messages to copy (group chats, the victim, an adult) |
| `infografies.js` | Infographics gallery |
| `fulletons.js` | Texts and "what to bring" list of the PDFs |

**Golden rules for editing:**

1. Only change what is between `"quotes"`. Don't delete commas `,` or brackets `{ } [ ]`.
2. If you need quotation marks inside a text, use typographic ones (“ ” « ») instead of `"`.
3. Long texts support a minimal format: `**bold**`, `[link text](https://address.com)` (also internal links like `[steps](victimes.html#pas-3)`), lines starting with `- ` become a list, and a blank line starts a new paragraph.
4. After saving, open the page and check it. If a section is empty or shows "Error reading the data", a comma or quote is probably missing: open the browser console (F12) to see the line.
5. Update `darreraActualitzacio` in `lloc.js` (all languages) whenever you update the content.

### Placeholders and things to verify

- Anything in `[SQUARE BRACKETS]` is a **placeholder**. On the site it is highlighted in yellow so you don't miss it. Fill it in before publishing.
- Items with `verificar: true` show a yellow **VERIFY** badge. Once someone has checked them against the official source, change it to `verificar: false`.
- Each law shows its status and review date (`estat` ends with "Reviewed on YYYY-MM-DD.") and a link to the official text. The **VERIFY AGAINST CURRENT LAW** label appears only on a law with `verificar: true`.
- The facts (phone numbers, links, laws, statistics) were researched on 2026-12-10 and each one was double-checked by a second, independent check. The 15 laws, the phone numbers and the FAQ statistics were checked again against official sources on 2026-12-15. On 2026-12-17 the items that could not be confirmed were taken out instead of being kept with the badge (the Pandora's Aquarium forum stays, at the group's request), so no item is marked `verificar: true` now.

To list the remaining placeholders, run this in the project folder:

```bash
grep -rn "\[[A-ZÀ-Ú_ ]\{3,\}" --include=*.html --include=*.js .
```

### Adding an infographic (or an approved resource)

1. Save the image in `img/infografies/` (portrait works best, 800 × 1000 px). If it has text, make one version per language (`img/infografies/en/`, `img/infografies/es/`).
2. In each language's `dades/infografies.js`, copy a `{ … }` block, paste it at the end of the list (with a comma between blocks) and fill it in. **`alt` (a description for blind users) is mandatory.**
3. If it contains data, `font`, `fontUrl` and `data` are mandatory. Never add a figure without a source.

Approved resources sent through the form are added the same way, to the matching data file.

## 4. "Share a resource" form → your Gmail

The form **needs no server**. Two options; choose one in `dades/lloc.js` → `formulari.servei` (in all four languages).

### Option A (recommended): Google Apps Script

Accepts files: saves them in a **private** Google Drive folder, emails you, and can log every submission in a spreadsheet for peer review.

> **Important: every time you change `Codi.gs`, deploy it again.** Paste the new code into the Apps Script editor, save, then **Deploy → Manage deployments → pencil (edit) → Version: New version → Deploy**. The URL stays the same, so the `lloc.js` files don't change. Until you do this, the website keeps using the old code.

1. Sign in to the project's Gmail (`lilaxarxa@gmail.com`).
2. In Google Drive, create a folder, e.g. "Xarxa Lila · Received resources". **Don't share it publicly.** Open it and copy the ID from the address: `https://drive.google.com/drive/folders/`**`THIS_PART`**.
3. (Optional) Create a spreadsheet "Xarxa Lila · Review" and copy its ID: `https://docs.google.com/spreadsheets/d/`**`THIS_PART`**`/edit`.
4. Go to <https://script.google.com> → **New project**. Delete what's there and paste the whole content of `apps-script/Codi.gs`.
5. At the top of the code, fill in `CONFIG`: `CORREU_DESTI` (destination email), `CARPETA_DRIVE_ID` and, if you created it, `FULL_CALCUL_ID`. Save.
6. In the function drop-down choose **`provaConfiguracio`** and click **Run**. Google will ask for permissions:
   - "Review permissions" → choose the project account.
   - If you see "Google hasn't verified this app": **Advanced → Go to … (unsafe)**. This is normal: the app is your own.
   - You should receive a test email.
7. **Deploy → New deployment** → gear icon → **Web app**.
   - Description: "Xarxa Lila form".
   - Execute as: **Me**.
   - Who has access: **Anyone**. This is needed so the public website can send data to it; nobody can see the folder or the email.
   - **Deploy**, then copy the **Web app URL** (it ends in `/exec`).
8. Paste it into `formulari.urlAppsScript` in `dades/lloc.js`, `es/dades/lloc.js`, `ca/dades/lloc.js` and `eu/dades/lloc.js`, and keep `servei: "apps-script"`.
9. Test it: send a test resource (any PDF) and check that the email arrives and the file is in the folder (its name ends in `.revisar` and Drive shows no preview).

**How received files are stored:**
- Files are saved **without a preview**, so nobody sees an image by accident: Drive shows no thumbnail. The name has only the date, the time, the resource type and the real extension, plus `.revisar` at the end, e.g. `2026-12-16 1530 - document.pdf.revisar`. The sender's original file name is not kept (it could identify them).
- **To check a file:** read the description in the email first. If it looks like a real resource, download the file and remove `.revisar` from the end of its name; then it opens normally. If it could be an intimate image or a deepfake, **delete it without opening it** (from Drive and from the bin).
- If Drive ever recognises the file type anyway (so it could show a preview), the email ends with a warning: then don't preview it in Drive either.
- The order is always: save the file → add a row to the spreadsheet → send the email. If anything fails before the email is sent, the file goes to the Drive bin and the row's "Estat" column says so, so no file sits in the folder without anyone knowing.

**Limits** (in `CONFIG`, all submissions together): 30 per hour (`MAXIM_PER_HORA`), 40 per day (`MAX_DIA`) and 150 MB of files per day (`MAX_MB_DIA`). A free Gmail account can send about 100 emails a day from Apps Script; if the daily email quota is used up, the submission is refused before anything is saved. When a limit is reached, the submission is refused and the website shows an error message.

When something fails, the script answers with a short code instead of a sentence: `{ok: false, codi: "dades" | "mida" | "tipus" | "limit" | "error"}` (missing or invalid data, file too big, file type not allowed, a limit reached, anything else). The website shows its own message in each language.

**Form safety:**
- A hidden honeypot field, and submissions made in under 3 seconds are discarded (bots).
- Only PDF, PNG or JPG up to 10 MB, checked by the file's first bytes (not its name), both on the website and in Apps Script. Images are only accepted as infographics.
- Text that starts with `=`, `+`, `-` or `@` is saved in the spreadsheet as plain text, never as a formula.
- A very visible warning: never upload intimate images or deepfakes. If one ever arrives: **don't open or forward it**, delete it from Drive and from the bin, and if a minor appears in it, report it to the police.

### Option B: Web3Forms (simpler, no files)

1. At <https://web3forms.com>, enter the project's Gmail and you'll receive an *access key*.
2. In `dades/lloc.js` (all languages): `servei: "web3forms"` and paste the key into `clauWeb3forms`.
3. The free plan **doesn't send files**: only the text (with the link) arrives. If someone attaches a file, the site tells them to send a link instead.

(Formspree works in a similar way, but file uploads are paid.)

### Peer review

Nothing that arrives is published automatically. Suggested procedure:
1. Someone logs the submission in the review spreadsheet (or it's already there if you use `FULL_CALCUL_ID`).
2. Two people review it separately: reliable source, up-to-date information, respectful tone towards victims, no instructions for making deepfakes and no tool names.
3. If both agree, it is added to the right data file (in all four languages) and the date is updated.

## 5. Publishing it online

The site needs no server: any free static hosting works.

- **GitHub Pages:** push this folder to a public repository → *Settings → Pages → Deploy from a branch → `main` / root*. It will be at `https://<user>.github.io/<repository>/`. Every change you push goes live by itself within a minute or two.
- **Netlify:** connect the GitHub repository (every change goes live automatically), or drag the folder onto <https://app.netlify.com/drop> (a one-off upload, no automatic updates).

All links are relative, so the site works at the root of a domain or inside a subfolder (`/<repository>/`). A step-by-step guide is in `../PUBLICAR LA WEB.md`.

**Before publishing, check:**
- [ ] No `[PLACEHOLDER]` is left (see the `grep` command above).
- [ ] Every **VERIFY** badge has been reviewed.
- [ ] The "Quick exit" button and the Esc key go to the neutral website.
- [ ] The form reaches Gmail and the file reaches Drive.
- [ ] Both PDFs download correctly on a phone and on a computer, in every language.

## 6. Languages

- English is at the root, Spanish in `es/`, Catalan in `ca/`, Basque in `eu/`. The EN · ES · CA · EU switcher in the top strip (and in the footer) takes you to the same page in the other language.
- Interface text written by the scripts (header, footer, quick exit, privacy dialog, buttons, PDF texts, form messages) is in `js/i18n.js`.
- **To add a language** (e.g. French):
  1. Copy the `es/` folder as `fr/` and translate the 5 pages and `fr/dades/`. Set `<html lang="fr" data-arrel="../">`.
  2. In `js/i18n.js`, copy the `en` block as `fr`, translate it, and add `{ codi: "fr", nom: "Français", carpeta: "fr/" }` to `XL_IDIOMES`.

## 7. Privacy, safety and accessibility

- **Quick exit:** a fixed corner button and the **Esc** key on every page. It blanks the page and calls `location.replace()` to a neutral website (`sortidaRapidaUrl` in `dades/lloc.js`), so Back doesn't return to it. If a dialog is open, the first Esc closes it and the second one exits.
- **No trace:** no cookies, `localStorage`, analytics, Google Fonts or third-party scripts. Ticked-off steps and the pamphlet forms only live in the page's memory and disappear when it is closed. `<meta name="referrer" content="no-referrer">` keeps linked websites from knowing where the visit came from.
- **Accessibility (target WCAG 2.1 AA):** checked contrast, keyboard navigation with visible focus, a "Skip to content" link, labels on every field, alt text on images, font size that respects the browser setting, mobile-first layout, and `prefers-reduced-motion` support.

## 8. Disclaimer

University project. Not a substitute for professional legal, medical or psychological advice. All data, phone numbers and law articles must be verified before publishing and reviewed regularly.
