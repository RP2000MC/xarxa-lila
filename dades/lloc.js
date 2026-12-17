/* ==========================================================================
   GENERAL SITE SETTINGS
   --------------------------------------------------------------------------
   Anyone can edit this file, no coding needed.
   Rules: only change the text between "quotes". Don't delete the commas at
   the end of the lines or the brackets { } [ ].
   Everything in [SQUARE BRACKETS] is a placeholder: it must be filled in or
   checked before the website is published.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.lloc = {
  nom: "Xarxa Lila",
  lema: "Support against sexual deepfakes",

  // Contact email shown in the footer (and where submitted resources arrive)
  correuContacte: "lilaxarxa@gmail.com",

  // Date of the last content review (YYYY-MM-DD). Change it every time you update the website.
  darreraActualitzacio: "2026-12-16",

  // University project (shown in the footer)
  projecte: "University project: Computer Science, University of Barcelona, academic year 2026-27",

  // Neutral website the “Quick exit” button (and the Esc key) takes you to.
  // It must be a website that doesn't draw attention: weather, news, cooking…
  sortidaRapidaUrl: "https://www.bbc.com/weather",

  // Numbers always shown in the strip at the very top (the details are in dades/contactes.js)
  numerosCapcalera: [
    { numero: "112", text: "Emergencies" },
    { numero: "016", text: "Gender-based violence" },
    { numero: "017", text: "Cybersecurity help" }
  ],

  // Moderated support forum or community (an existing one, not ours)
  forum: {
    nom: "Pandora's Aquarium (Pandora's Project)",
    url: "https://pandys.org/community/",
    descripcio: "A free online forum and chat where survivors of any kind of sexual violence, and the people who support them, talk to each other. It's run entirely by volunteers who are survivors themselves, it's in English, and it's for people aged 16 and over.",
    verificar: false
  },

  // University support service
  serveiUniversitat: {
    nom: "Unitat d'Igualtat de la Universitat de Barcelona (UB) · the University of Barcelona's Equality Unit",
    telefon: "934 031 382",
    correu: "igualtat@ub.edu",
    url: "https://web.ub.edu/ca/web/igualtat/protocol",
    descripcio: "If you study at the UB, the Equality Unit will listen to you confidentially and can activate the protocol against gender-based and LGBTIQ+-phobic violence (approved on 21-10-2025), which expressly includes digital violence. It can also help you ask for academic adjustments. Protocol phone number: 690 052 987; protocol email: protocol.igualtat@ub.edu. Address: c/ Balmes 7, 08007 Barcelona. There is also an online mailbox on the website. If the person responsible is not part of the UB, the Unit can still advise and support you, although the formal complaint procedure may not apply. Opening hours are not published on the website: call or email before going in person."
  },

  // “Share a resource” form. See README.md, section “Formulari → Gmail”.
  formulari: {
    // "apps-script"  → recommended: saves the file to Google Drive and sends you an email (accepts files)
    // "web3forms"    → simple alternative (the free plan does NOT accept files: only the text is sent)
    servei: "apps-script",
    urlAppsScript: "https://script.google.com/macros/s/AKfycbxqRR9yNOKePTJq-SwTS3IN9485nxdE54qMraWViDo9SeEZkAKJpfu66Rk9CBWkNk4h/exec",
    clauWeb3forms: "[CLAU_WEB3FORMS]",
    midaMaximaMB: 10
  },

  // The languages in the selector are set in js/i18n.js (XL_IDIOMES).
  _fi: true
};
