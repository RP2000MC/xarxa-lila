/* ==========================================================================
   CONFIGURACIÓ GENERAL DEL LLOC
   --------------------------------------------------------------------------
   Aquest fitxer el pot editar qualsevol persona, sense saber programar.
   Normes: canvia només el text que hi ha entre "cometes". No esborris les
   comes del final de línia ni les claus { } [ ].
   Tot el que va entre [CLAUDÀTORS] és un espai reservat: cal omplir-lo o
   verificar-lo abans de publicar la web.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.lloc = {
  nom: "Xarxa Lila",
  lema: "Suport davant els deepfakes sexuals",

  // Correu de contacte que surt al peu de pàgina (i on arriben els recursos enviats)
  correuContacte: "lilaxarxa@gmail.com",

  // Data de la darrera revisió del contingut (AAAA-MM-DD). Canvia-la cada cop que actualitzeu la web.
  darreraActualitzacio: "2026-12-16",

  // Projecte universitari (surt al peu)
  projecte: "Projecte universitari: Informàtica, Universitat de Barcelona, curs 2026-27",

  // Web neutra on porta el botó «Sortida ràpida» (i la tecla Esc).
  // Ha de ser una web que no cridi l'atenció: el temps, notícies, cuina…
  sortidaRapidaUrl: "https://www.meteo.cat/",

  // Números que surten sempre a la franja de dalt de tot (els detalls són a dades/contactes.js)
  numerosCapcalera: [
    { numero: "112", text: "Emergències" },
    { numero: "016", text: "Violència masclista" },
    { numero: "017", text: "Ajuda en ciberseguretat" }
  ],

  // Fòrum o comunitat de suport moderada (existent, no és nostra)
  forum: {
    nom: "Pandora's Aquarium (Pandora's Project, en anglès)",
    url: "https://pandys.org/community/",
    descripcio: "Un fòrum i un xat en línia gratuïts on supervivents de qualsevol tipus de violència sexual, i les persones que les acompanyen, parlen entre elles. El gestionen del tot persones voluntàries que també són supervivents, és en anglès i és per a persones de 16 anys o més.",
    verificar: false
  },

  // Servei de suport de la universitat
  serveiUniversitat: {
    nom: "Unitat d'Igualtat de la Universitat de Barcelona (UB)",
    telefon: "934 031 382",
    correu: "igualtat@ub.edu",
    url: "https://web.ub.edu/ca/web/igualtat/protocol",
    descripcio: "Si estudies a la UB, la Unitat d'Igualtat t'escolta de manera confidencial i pot activar el protocol contra les violències masclistes i LGTBIQ+fòbiques (aprovat el 21-10-2025), que inclou expressament la violència digital. També et pot ajudar a demanar adaptacions acadèmiques. Telèfon del protocol: 690 052 987; correu del protocol: protocol.igualtat@ub.edu. Adreça: c/ Balmes 7, 08007 Barcelona. Hi ha també una bústia en línia al web. Si la persona responsable no forma part de la UB, la Unitat et pot assessorar i acompanyar igualment, tot i que potser no s'hi podrà aplicar el procediment formal de queixa. L'horari d'atenció no està publicat al web: truca o escriu abans d'anar-hi en persona."
  },

  // Formulari «Comparteix un recurs». Vegeu README.md, apartat «Formulari → Gmail».
  formulari: {
    // "apps-script"  → recomanat: desa el fitxer a Google Drive i us envia un correu (accepta fitxers)
    // "web3forms"    → alternativa senzilla (el pla gratuït NO accepta fitxers: només s'envien els textos)
    servei: "apps-script",
    urlAppsScript: "https://script.google.com/macros/s/AKfycbxqRR9yNOKePTJq-SwTS3IN9485nxdE54qMraWViDo9SeEZkAKJpfu66Rk9CBWkNk4h/exec",
    clauWeb3forms: "[CLAU_WEB3FORMS]",
    midaMaximaMB: 10
  },

  // Els idiomes del selector es configuren a js/i18n.js (XL_IDIOMES).
  _fi: true
};
