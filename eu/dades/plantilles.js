/* ==========================================================================
   MEZU-TXANTILOIAK («Jaso baduzu» atala)
   --------------------------------------------------------------------------
   grup: "grup-xat"  → talde batean zabaltzea geldiarazteko
         "victima"   → kaltetutako pertsonarekin hitz egiteko
         "adult"     → heldu bati edo ikastetxeari abisatzeko
   (grup-en balioak kodeak dira: ez dira itzultzen)
   «quan»: noiz erabili azaltzen duen esaldi laburra (aukerakoa).
   [KAKO ZUZENAK] arteko hitzak aldatu egin behar dira bidali aurretik.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.plantilles = [
  {
    grup: "grup-xat",
    titol: "Taldean geldiarazteko",
    quan: "Bidali agertu den talde berera. Ez aipatu irudia duen mezua, eta ez erantzun hari.",
    text: "Mesedez, ez birbidali irudi hau. Deepfake bat da: pertsona erreal baten irudi intimo faltsu bat, haren adostasunik gabe egina. Partekatzeak kalte egiten dio, eta delitua izan daiteke. Ezabatu eta salatu aplikazioan. Eskerrik asko."
  },
  {
    grup: "grup-xat",
    titol: "Bertsio laburra",
    quan: "Taldea azkar doanean eta berehala moztu behar denean.",
    text: "Geldi dezagun hemen. Ez birbidali eta ez iruzkindu: baimenik eman ez duen norbaiten irudi intimo faltsu bat da. Ezaba eta sala dezagun."
  },
  {
    grup: "grup-xat",
    titol: "Taldea kudeatzen duen pertsonari",
    quan: "Pribatuan, mezuak ezabatu edo jendea kanporatu dezakeenari.",
    text: "Kaixo. [TALDEAREN IZENA] taldean pertsona baten irudi intimo faltsu bat partekatu dute. Mezua ezabatu eta bidali duena kanporatu dezakezu? Eta taldeari gogorarazi irudia ezin dela birbidali? Nik dagoeneko salatu dut aplikazioan."
  },
  {
    grup: "grup-xat",
    titol: "Norbaitek «txantxa bat besterik ez da» erantzuten badu",
    quan: "Eztabaidetan sartu gabe erantzuteko.",
    text: "Ez da txantxa bat: pertsona erreal bat da, eta honek eguna, ikasturtea edo lana hondatu diezaioke. Zuri halakorik egitea gustatuko ez balitzaizu, ez partekatu."
  },
  {
    grup: "victima",
    titol: "Kontu handiz abisatzeko",
    quan: "Ez dakiela uste baduzu eta harekin konfiantza nahikoa baduzu. Pentsatu hobe ote den harengandik hurbilago dagoen norbaitek egitea.",
    text: "Kaixo, [IZENA]. Kontu handiz abisatu nahi nizun: zure irudi faltsu bat zabaltzen ari dela ikusi dut (non: [NON]). Ez dut partekatu, eta ez dut partekatuko. Badakit ez dela zure errua. Nahi baduzu, non eta noiz ikusi dudan esango dizut, salatu ahal izan dezazun, eta behar duzun guztian lagunduko dizut."
  },
  {
    grup: "victima",
    titol: "Laguntza emateko",
    quan: "Dagoeneko jakinaren gainean badago. Ez eskatu xehetasunik, ezta ezer erakusteko ere.",
    text: "Hemen nauzu. Egin dizutena indarkeria da, eta ez da zure errua. Ez duzu orain erantzun beharrik. Nahi duzunean, salatzen edo laguntza bilatzen lagunduko dizut. 016 telefonoa doakoa da, eta ez da fakturan agertzen."
  },
  {
    grup: "adult",
    titol: "Irakasle bati edo konfiantzako heldu bati abisatzeko",
    quan: "Adingabeak tartean daudenean, edo institutuan, unibertsitatean edo lanean gertatzen denean.",
    text: "Kaixo, [IZENA]. Zerbait garrantzitsua kontatu behar dizut: ikaskide baten irudi intimo faltsuak zabaltzen ari dira, AAz eginak (non: [TALDEA EDO SAREA]). Nik ez ditut gorde, ezta birbidali ere. Nire ustez, ikastetxearen protokoloa aktibatu behar da, eta poliziari abisatu. Non eta noiz ikusi ditudan azal diezazuket."
  }
];
