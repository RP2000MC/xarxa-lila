/* ==========================================================================
   DATUAK ETA ZIFRAK («Datuak eta hedadura» atala, informacio.html orrian)
   --------------------------------------------------------------------------
   Datu bakoitza { … } bloke bat da, eta komaz bereizten dira. Eremuak:
     xifra     → lehenik ikusten den zifra handia ("%96", "8tik 1"…).
     text      → zer neurtzen duen zehazki: nori, non eta noiz. **Lodia**
                 eta [testua](https://…) estekak onartzen ditu.
     font      → nork argitaratzen duen eta txostenaren izenburua.
     any       → argitalpen-urtea.
     url       → jatorrizko txostenaren esteka (ez albiste batena).
     verificar → true = EGIAZTATU etiketa horia agertzen da. Aldatu false-ra
                 taldeko norbaitek jatorrizko iturrian egiaztatu duenean.
   Bigarren pertsona batek egiaztatutako zifrak bakarrik jartzen ditugu (2026ko abenduaren 10a).
   Zifra berri bat gehitzen baduzue, jarri beti iturria, urtea eta esteka.
   Euskarazko testuak zifra errepikatzen du, esaldi osoa izan dadin.
   Ez erabili komatxo bikoitzik (") testuen barruan: erabili « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.xifres = [
  {
    xifra: "%98",
    text: "Deepfake-en %98 inguru material pornografikoa da, Europako Batzordearen arabera. Europako Parlamentuaren aurreikuspenez, 2025ean **8 milioi** inguru partekatuko dira, 2023ko 500.000en aldean (proiekzio bat da, ez zenbaketa bat).",
    font: "Europako Parlamentua (EPRS), «Children and deepfakes»",
    any: "2025",
    url: "https://www.europarl.europa.eu/RegData/etudes/BRIE/2025/775855/EPRS_BRI(2025)775855_EN.pdf",
    verificar: false
  },
  {
    xifra: "%99",
    text: "Deepfake bideo pornografikoetan agertzen diren pertsonen %99 **emakumeak** dira. Azterlanak 2023an linean zeuden 95.820 deepfake bideo aztertu zituen, eta ondorioztatu zuen haien %98 pornografikoak zirela. Zibersegurtasuneko enpresa pribatu baten txostena da, kanpoko berrikuspen zientifikorik gabe.",
    font: "Security Hero, «2023 State of Deepfakes»",
    any: "2023",
    url: "https://www.securityhero.io/state-of-deepfakes/",
    verificar: false
  },
  {
    xifra: "8tik 1",
    text: "Estatu Batuetako 13 eta 20 urte bitarteko 8 gaztetik 1ek (%13) pertsonalki ezagutzen du AAz biluzi faltsuak egin dizkioten norbait, eta **17tik 1ek** (%6) dio berari gertatu zaiola. Gazteen %84k uste du irudi horiek kalte egiten diotela agertzen den pertsonari. Lineako inkesta da, 1.200 gazteri egina, 2024ko udazkenean.",
    font: "Thorn, «Deepfake Nudes & Young People»",
    any: "2025",
    url: "https://info.thorn.org/hubfs/Research/Thorn_DeepfakeNudes&YoungPeople_Mar2025.pdf",
    verificar: false
  },
  {
    xifra: "5etik 1",
    text: "Espainiako 18 eta 21 urte bitarteko 5 gaztetik 1ek (%20) dio norbaitek bere adostasunik gabe zabaldu zituela bera biluzik agertzen zen irudi faltsuak, AAz eginak, adingabea zenean (nesken %21 inguruk eta mutilen %18k). Lineako inkesta da: 1.008 gazteri egin zitzaien 2025eko udaberrian, beren nerabezaroari buruz. Lagina ez da estatistikoki adierazgarria.",
    font: "Save the Children España, «Redes que atrapan»",
    any: "2025",
    url: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    verificar: false
  },
  {
    xifra: "%70",
    text: "Espainian salatutako adingabeen aurkako sexu-delitu digitalen biktimen %70 **neskak** dira (%68,6, Save the Children-ek aipatutako Barne Ministerioaren datuen arabera), eta salaketa horiek %13 igo dira bi urtean, 2022ko 954tik 2024ko 1.078ra (sexu-delitu digital guztiak hartzen ditu barne, ez deepfake-ak bakarrik). Adingabeen aurkako delituetan AA erabiltzeari buruzko atal batean, txostenak gehitzen du 2025eko urtarrilaren 1etik 2026ko otsailaren 12ra bitartean INCIBEren 017 lineak 1.112 kontsulta jaso zituela; horien %40 inguru delitu izan litezke, eta adingabeen sexu-askatasunari larriki eragiten diote.",
    font: "Espainiako Gobernua (La Moncloa), «Informe técnico sobre la posible responsabilidad penal derivada de la generación y difusión de contenidos sexuales y pornografía infantil mediante IA en redes sociales»",
    any: "2026",
    url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/presidencia/Documents/2026/170226-informe-delitos-redes-sociales.pdf",
    verificar: false
  },
  {
    xifra: "%97",
    text: "Internet Watch Foundation-ek (Erresuma Batua) 2025ean AAz sortutako haurren sexu-abusuko irudiak aztertu zituen. Haien %97an **neskatoak** agertzen ziren (AAz egin gabeko irudietan, %77an). Urte hartan AAz sortutako haurren sexu-abusuko 8.029 irudi eta bideo errealista atzeman zituen, aurreko urtean baino %14 gehiago.",
    font: "Internet Watch Foundation (IWF), «Annual Data & Insights Report 2025»",
    any: "2026",
    url: "https://www.iwf.org.uk/annual-data-insights-report-2025/executive-summary/",
    verificar: false
  },
  {
    xifra: "12tik 1",
    text: "EBko 12 emakumetik 1ek jasan du ziberjazarpena (cyberstalking: pertsona berak interneten behin eta berriz egindako ekintza abusiboak, beldurra edo larritasuna eragiten dutenak) 15 urte bete zituenetik, zortzi estatu kidetan bildutako datuen arabera. 18 eta 24 urte bitarteko emakumeen artean, ehunekoa %23ra igotzen da ([EIGE, 2026](https://eige.europa.eu/newsroom/news/protecting-women-digital-age-strengthening-eu-action-against-cyber-violence)).",
    font: "Genero Berdintasunerako Europako Institutua (EIGE), «Digital violence shadows through every part of a woman's life»",
    any: "2025",
    url: "https://eige.europa.eu/newsroom/director-corner/digital-violence-shadows-through-every-part-womans-life",
    verificar: false
  },
  {
    xifra: "24 milioi baino gehiago",
    text: "Adostasunik gabe irudi intimo faltsuak sortzen dituzten 34 webguneek 24 milioi bisitari bakar baino gehiago izan zituzten hilabete bakar batean (2023ko irailean). Datu honek webgune horietako bisitak neurtzen ditu, ez biktimen kopurua.",
    font: "Graphika, «A Revealing Picture»",
    any: "2023",
    url: "https://graphika.com/reports/a-revealing-picture",
    verificar: false
  },
  {
    xifra: "%96",
    text: "2019an interneten aurkitutako 14.678 deepfake bideoen %96 adostasunik gabeko pornografia zen, eta deepfake-en 5 webgune pornografiko nagusietan agertzen ziren pertsonen %100 **emakumeak** ziren. Datu zaharra da, testuinguru gisa erabilgarria: erakusten du hasieratik teknologia hau batez ere emakumeen aurka erabili dela.",
    font: "Deeptrace, «The State of Deepfakes: Landscape, Threats, and Impact» (lineako kopia; jatorrizko webgunea jada ez dago)",
    any: "2019",
    url: "https://axbom.com/content/files/2023/06/deepfake_report.pdf",
    verificar: false
  }
];
