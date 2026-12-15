/* ==========================================================================
   INFOGRAFIAK («Jaso baduzu» ataleko galeria)
   --------------------------------------------------------------------------
   Bat gehitzeko:
     1. Gorde irudia img/infografies/eu/ karpetan (PNG, JPG edo SVG;
        ahal dela 4:5 formatu bertikalean, adib. 800 × 1000 pixel).
     2. Kopiatu beheko { … } blokeetako bat, itsatsi zerrendaren amaieran
        (blokeen artean koma bat jarrita) eta aldatu haren testuak.
   Eremuak:
     titol       → izenburu laburra
     imatge      → irudiaren bidea
     alt         → ikusten denaren deskribapena, ikusten ez duten pertsonentzat (derrigorrezkoa!)
     descripcio  → esaldi bat (aukerakoa)
     categoria   → "dades", "riscos" edo "conscienciacio" (kodeak dira: ez dira
                   itzultzen; iragazkiak berez sortzen dira)
     font, fontUrl, data → datuak nondik datozen eta noizkoak diren (derrigorrezkoa zifrak badaude)
     aprovada    → true, taldeko bi pertsonak berrikusi dutenean; false-k ezkutatu egiten du
     verificar   → true-k «EGIAZTATU» etiketa erakusten du, norbaitek datuak egiaztatu arte
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.categoriesInfografies = {
  dades: "Datuak eta zifrak",
  riscos: "Arriskuak",
  conscienciacio: "Sentsibilizazioa"
};

DADES.infografies = [
  {
    titol: "Deepfake sexual bat jaso duzu? Ez birbidali",
    imatge: "img/infografies/eu/no-ho-reenviis.svg",
    alt: "Infografia lila, lau urratsekin: 1, ez birbidali, ezta abisatzeko ere; 2, salatu aplikazioan; 3, geldiarazi taldean, ezabatzeko eskatuz; 4, eman laguntza pertsonari eta esaiozu ez dela haren errua.",
    descripcio: "Lau urrats, lekuko aktibo gisa jarduteko.",
    categoria: "conscienciacio",
    font: "Xarxa Lila (geuk egina)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "Gorde frogak, salatu aurretik",
    imatge: "img/infografies/eu/guarda-proves.svg",
    alt: "Infografia lila, frogak gordetzeko lau urratsekin: atera pantaila-argazkiak, helbidea, data, ordua eta erabiltzailea ikusten direla; kopiatu esteka osoak; ez ezabatu elkarrizketarik; ez jarri harremanetan erasotzailearekin.",
    descripcio: "Egin behar den lehen gauza, ezabatzeko eskatu aurretik.",
    categoria: "riscos",
    font: "Xarxa Lila (geuk egina)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "Zer da deepfake sexual bat?",
    imatge: "img/infografies/eu/que-es-un-deepfake.svg",
    alt: "Infografia lila, deepfake sexual bat zer den lau puntutan azaltzen duena: argazki arrunt batetik AAz sortutako irudi faltsua da; adostasunik gabe egiten da; sexu-indarkeria digitala da; eta inoiz ez da biktimaren errua.",
    descripcio: "Azalpena lau ideiatan, ikasgelan edo etxean partekatzeko.",
    categoria: "conscienciacio",
    font: "Xarxa Lila (geuk egina)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "Espainiako 5 gaztetik 1",
    imatge: "img/infografies/eu/un-de-cada-cinc.svg",
    alt: "Infografia lila. Erakusten du Espainiako 18 eta 21 urte bitarteko 5 gaztetik 1ek hau diola: adingabea zenean, norbaitek AAz egindako haren biluzi faltsuak zabaldu zituen, haren adostasunik gabe (Save the Children España, 2025).",
    descripcio: "Espainiako 18 eta 21 urte bitarteko bost gaztetik batek hau dio: adingabea zenean, norbaitek AAz egindako haren biluzi faltsuak zabaldu zituen, haren adostasunik gabe. Inoiz ez da biktimaren errua.",
    categoria: "dades",
    font: "Save the Children España, «Redes que atrapan» (1.008 gazteri egindako inkesta; lagina ez da estatistikoki adierazgarria)",
    fontUrl: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    data: "2025",
    aprovada: true,
    verificar: false
  }
];
