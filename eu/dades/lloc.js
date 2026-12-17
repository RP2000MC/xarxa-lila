/* ==========================================================================
   GUNEAREN KONFIGURAZIO OROKORRA
   --------------------------------------------------------------------------
   Edonork edita dezake fitxategi hau, programatzen jakin gabe.
   Arauak: aldatu "komatxo" artean dagoen testua soilik. Ez ezabatu lerro
   amaierako komak, ez { } giltzak, ez [ ] kakoak.
   [KAKO ZUZENAK] artean dagoen guztia leku-marka bat da: webgunea
   argitaratu aurretik bete edo egiaztatu egin behar da.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.lloc = {
  nom: "Xarxa Lila",
  lema: "Laguntza deepfake sexualen aurrean",

  // Orri-oinean agertzen den kontaktu-helbide elektronikoa (eta bidalitako baliabideak iristen diren helbidea)
  correuContacte: "lilaxarxa@gmail.com",

  // Edukiaren azken berrikuspenaren data (UUUU-HH-EE). Aldatu webgunea eguneratzen duzuen bakoitzean.
  darreraActualitzacio: "2026-12-16",

  // Unibertsitateko proiektua (orri-oinean agertzen da)
  projecte: "Unibertsitateko proiektua: Informatika, Bartzelonako Unibertsitatea, 2026-27 ikasturtea",

  // «Irteera azkarra» botoiak (eta Esc teklak) eramaten duen webgune neutroa.
  // Arreta deitzen ez duen webgune bat izan behar du: eguraldia, albisteak, sukaldaritza…
  sortidaRapidaUrl: "https://www.euskalmet.euskadi.eus/hasiera/",

  // Goi-goiko marran beti agertzen diren zenbakiak (xehetasunak dades/contactes.js fitxategian daude)
  numerosCapcalera: [
    { numero: "112", text: "Larrialdiak" },
    { numero: "016", text: "Indarkeria matxista" },
    { numero: "017", text: "Ziber­segurtasunean laguntza" }
  ],

  // Foro edo laguntza-komunitate moderatua (lehendik dagoena, ez da gurea)
  forum: {
    nom: "Pandora's Aquarium (Pandora's Project, ingelesez)",
    url: "https://pandys.org/community/",
    descripcio: "Doako lineako foro eta txat bat da. Bertan, edozein sexu-indarkeria motaren biziraulek eta haiei laguntzen dieten pertsonek elkarrekin hitz egiten dute. Biziraule diren boluntarioek kudeatzen dute osorik, ingelesez dago eta 16 urtetik gorakoentzat da.",
    verificar: false
  },

  // Unibertsitateko laguntza-zerbitzua
  serveiUniversitat: {
    nom: "Universitat de Barcelonako (UB) Berdintasun Unitatea",
    telefon: "934 031 382",
    correu: "igualtat@ub.edu",
    url: "https://web.ub.edu/ca/web/igualtat/protocol",
    descripcio: "UBn ikasten baduzu, Berdintasun Unitateak modu konfidentzialean entzungo zaitu, eta indarkeria matxisten eta LGTBIQ+fobikoen aurkako protokoloa aktiba dezake (2025eko urriaren 21ean onartua). Protokolo horrek berariaz hartzen du barne indarkeria digitala. Egokitzapen akademikoak eskatzen ere lagun zaitzake. Protokoloaren telefonoa: 690 052 987; protokoloaren helbide elektronikoa: protocol.igualtat@ub.edu. Helbidea: c/ Balmes 7, 08007 Bartzelona. Lineako postontzi bat ere badago webgunean. Erantzule den pertsona UBkoa ez bada ere, Unitateak aholkatu eta akonpainatu egin zaitzake, nahiz eta agian kexa-prozedura formala ezin aplikatu. Arreta-ordutegia ez dago webgunean argitaratuta: deitu edo idatzi aurrez aurre joan aurretik."
  },

  // «Partekatu baliabide bat» formularioa. Ikusi README.md, «Formulari → Gmail» atala.
  formulari: {
    // "apps-script"  → gomendatua: fitxategia Google Driven gordetzen du eta mezu elektroniko bat bidaltzen dizue (fitxategiak onartzen ditu)
    // "web3forms"    → aukera sinplea (doako planak EZ ditu fitxategiak onartzen: testuak bakarrik bidaltzen dira)
    servei: "apps-script",
    urlAppsScript: "https://script.google.com/macros/s/AKfycbxqRR9yNOKePTJq-SwTS3IN9485nxdE54qMraWViDo9SeEZkAKJpfu66Rk9CBWkNk4h/exec",
    clauWeb3forms: "[CLAU_WEB3FORMS]",
    midaMaximaMB: 10
  },

  // Hautatzailearen hizkuntzak js/i18n.js fitxategian konfiguratzen dira (XL_IDIOMES).
  _fi: true
};
