/* ==========================================================================
   LAGUNTZA-TELEFONOAK ETA -ZERBITZUAK
   --------------------------------------------------------------------------
   Edonork edita dezake fitxategi hau, programatzen jakin gabe.
   Zerbitzu bakoitza { … } bloke bat da, eta komaz bereizten dira. Eremuak:
     id         → barneko izen laburra, hutsunerik eta azenturik gabe (ez da webgunean agertzen).
     nom        → zerbitzuaren izena, webgunean agertzen den bezala.
     numero     → deitzeko zenbakia, testu gisa ("112", "900 900 120"…).
                  Zerbitzuak deitzeko telefonorik ez badu, utzi hutsik: "".
     descripcio → esaldi 1 edo 2: zer egiten duen eta norentzat den. **Lodia** onartzen du.
     horari     → ordutegia eta kostua (doakoa, konfidentziala…).
     altres     → beste kanal batzuk: WhatsApp, Telegram, posta elektronikoa, txata…
                  Estekak: [testua](https://…) eta helbide elektronikoak: [posta elektronikoa](mailto:x@y).
     url        → zerbitzuaren webgune ofiziala (ez albiste bat).
     etiquetes  → webguneko zein zerrendatan agertzen den zerbitzua:
                    "emergencia"   → «Zuri gertatu bazaizu» orriko 1. urratsa (premiazkoena)
                    "victimes"     → biktimentzako telefonoen zerrenda osoa
                    "menors"       → adingabeentzako zerbitzuak
                    "testimonis"   → «Jaso baduzu» (lekukoak)
                    "salut-mental" → laguntza emozionala
     verificar  → true = EGIAZTATU etiketa horia agertzen da. Aldatu false-ra
                  taldeko norbaitek webgune ofizialean egiaztatu duenean.
   ORDENAK GARRANTZIA DU: zerbitzuak zerrenda bakoitzean fitxategi honetako
   ordenan agertzen dira. Garrantzitsuenak lehenengo doaz.
   Bigarren pertsona batek 2026ko abenduaren 10ean egiaztatutako datuak.
   [KAKO ZUZENAK] artean dagoen guztia bete edo egiaztatu egin behar da oraindik.
   Ez erabili komatxo bikoitzik (") testuen barruan: erabili « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.contactes = [
  {
    id: "112",
    nom: "112 · Larrialdiak",
    numero: "112",
    descripcio: "Arriskuan bazaude orain bertan edo norbaitek mehatxu egiten badizu, deitu 112 zenbakira. Edozein larrialdirako balio du.",
    horari: "Doakoa. 24 orduz, urteko 365 egunetan.",
    altres: "Zeinu-hizkuntzako bideokonferentzia-zerbitzu bat ere badago, 24 orduz.",
    url: "https://112.gencat.cat",
    etiquetes: ["emergencia", "victimes"],
    verificar: false
  },
  {
    id: "016",
    nom: "016 · Emakumeen aurkako indarkeria mota guztietarako arreta",
    numero: "016",
    descripcio: "Berdintasun Ministerioaren zerbitzua: informazioa, arreta psikosoziala eta aholkularitza juridikoa. Zure familiak edo lagunek ere dei dezakete.",
    horari: "Doakoa eta konfidentziala. 24 orduz; aholkularitza juridikoa egunero, 8etatik 22etara. Telefono bidezko arreta 53 hizkuntzatan. Espainian saltzen diren mugikor askotan, 016ra egindako deiak ez dira dei-erregistroan geratzen: begiratu historia eta ezabatu deia agertzen bada.",
    altres: "WhatsApp 600 000 016 (mezuak bakarrik) · [posta elektronikoa](mailto:016-online@igualdad.gob.es) · 24 orduko txata webgunean · testu-telefonoa (DTS) pertsona gorrentzat: 900 116 016",
    url: "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "900-900-120",
    nom: "900 900 120 · Indarkeria matxistaren aurkako arreta-linea (Generalitat, Kataluniako Gobernua)",
    numero: "900 900 120",
    descripcio: "Psikologoz eta abokatuz osatutako talde batek artatzen du: entzun egiten zaituzte, orientatu egiten zaituzte eta, behar izanez gero, larrialdi-zerbitzuak aktibatzen dituzte. Zuk zeuk dei dezakezu, edo zure inguruko norbaitek edo profesional batek.",
    horari: "Doakoa eta konfidentziala. 24 orduz, urteko 365 egunetan. Arreta 124 hizkuntzatan.",
    altres: "[Posta elektronikoa](mailto:900900120@gencat.cat), ordutegi berarekin.",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/linia-datencio-contra-la-violencia-masclista-900-900-120-/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "sie-digital",
    nom: "SIE Digital · Indarkeria matxista digitaletan espezializatutako zerbitzua (Generalitat, Kataluniako Gobernua)",
    numero: "670 70 70 90",
    descripcio: "**Interneteko indarkeria matxistan espezializatutako Kataluniako zerbitzu publikoa**, irudi intimoak adostasunik gabe zabaltzea eta AAz sortutako irudi faltsuak barne. Laguntza juridikoa, psikologikoa eta teknikoa eskaintzen die Katalunian bizi diren emakumeei, baita haien inguruko pertsonei eta profesionalei ere.",
    horari: "Dei konfidentziala. Astelehenetik ostegunera 9etatik 19etara, eta ostiraletan 9etatik 15etara (ez da 24 orduko zerbitzua).",
    altres: "[WhatsApp](https://wa.me/34670707090) · [Telegram @siedigital](https://t.me/siedigital) · [posta elektronikoa](mailto:atencio.siedigital.igualtat@gencat.cat) · txata eta formulario segurua webgunean · aurrez aurre, aurretiko hitzorduarekin",
    url: "https://siedigital.gencat.cat/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "017-incibe",
    nom: "017 · Ziber­segurtasunean laguntzeko linea (INCIBE)",
    numero: "017",
    descripcio: "Talde tekniko, psikosozial eta juridiko batek orientatzen zaitu, zure edukiren bat baimenik gabe argitaratu badute edo xantaia egiten badizute. Helduak, adingabeak, familiak eta irakasleak artatzen ditu. Ez da salaketak jartzeko kanal bat.",
    horari: "Doakoa eta konfidentziala. Egunero, 8etatik 23etara. Deiak ez dira grabatzen.",
    altres: "WhatsApp 900 116 117 (gorde lehenik zure kontaktuetan) · Telegram @INCIBE017 · [web-formularioa](https://www.incibe.es/linea-de-ayuda-en-ciberseguridad/formulario017)",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad",
    etiquetes: ["emergencia", "victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "anar",
    nom: "Fundación ANAR · Haur eta nerabeentzako telefonoa eta txata",
    numero: "900 20 20 10",
    descripcio: "18 urte baino gutxiago badituzu, hemen entzun eta lagundu egingo zaituzte, edozein ordutan eta Espainia osoan.",
    horari: "Doakoa eta konfidentziala. 24 orduz, urte osoan.",
    altres: "24 orduko txata: [chatanar.es](https://chatanar.es) (aukeratu «Menor de edad», adingabea)",
    url: "https://www.anar.org/",
    etiquetes: ["emergencia", "victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "024",
    nom: "024 · Suizidio-jokabidearen arreta-linea",
    numero: "024",
    descripcio: "Zure buruari min egiteko pentsamenduak edo suizidio-pentsamenduak badituzu, edo norbaitengatik kezkatuta bazaude, deitu 024 zenbakira. Profesionalek artatuko zaituzte.",
    horari: "Doakoa eta konfidentziala. 24 orduz, urteko 365 egunetan, Espainia osoan.",
    altres: "Lineako txata ere badago (Gurutze Gorriarekin), baita zeinu-hizkuntzako bideo-interpretazioa ere. Zure bizitza arriskuan badago orain bertan, deitu 112 zenbakira.",
    url: "https://www.sanidad.gob.es/ca/linea024/home.htm",
    etiquetes: ["emergencia", "victimes", "salut-mental"],
    verificar: false
  },
  {
    id: "infancia-respon",
    nom: "116 111 · Infància Respon (Generalitat, Kataluniako Gobernua)",
    numero: "116 111",
    descripcio: "Indarkeria, jazarpena edo ziberjazarpena jasaten duten haur eta nerabeentzat, eta kasuren bat ezagutzen duen edonorentzat.",
    horari: "Doakoa. 24 orduz, urteko 365 egunetan.",
    altres: "WhatsApp 677 484 322 · txata [totok.cat](https://www.totok.cat/) webgunean",
    url: "https://www.totok.cat/",
    etiquetes: ["victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "mossos-whatsapp",
    nom: "Mossos d'Esquadra (Kataluniako polizia) · Indarkeria matxistarako WhatsAppa",
    numero: "",
    descripcio: "Indarkeria matxistari buruzko polizia-informazioa eta -aholkularitza, adibidez salatu aurretik zalantzak badituzu. **Ez ditu ordezten 112 zenbakia eta salaketa.**",
    horari: "24 orduz, urteko 365 egunetan. Premiazkoa ez den arreta.",
    altres: "WhatsApp **601 00 11 22** · [posta elektronikoa](mailto:mossos.atenciovictimes@gencat.cat) · Salatzeko: edozein polizia-etxetan, 24 orduz.",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-masclistes-digitals/",
    etiquetes: ["victimes", "testimonis"],
    verificar: false
  },
  {
    id: "oavd",
    nom: "Delituen Biktimei Arreta emateko Bulegoak (OAVD, Generalitat, Kataluniako Gobernua)",
    numero: "900 12 18 84",
    descripcio: "Zure eskubideei buruzko informazioa ematen dizute, eta prozesu judizialaren aurretik, bitartean eta ondoren laguntzen zaituzte: babes-aginduak, doako laguntza juridikoa, diru-laguntzak eta laguntza psikologikoa. Salatu aurretik ere bai.",
    horari: "Doakoa. Astelehenetik ostiralera, 8etatik 22etara.",
    altres: "Telefonoa Generalitatearen delituen biktimentzako informazio-linea da (Servei d'Informació i Orientació Telemàtica de Víctimes de Delictes) · [Posta elektronikoa](mailto:infovictimesdelicte.justicia@gencat.cat)",
    url: "https://seujudicial.gencat.cat/ca/que-cal-fer-si/soc-victima-de/soc-victima-dun-delicte/oficines-datencio-a-les-victimes-del-delicte",
    etiquetes: ["victimes"],
    verificar: false
  },
  {
    id: "sara-barcelona",
    nom: "SARA · Arreta, Berreskuratze eta Harrera Zerbitzua (Bartzelonako Udala)",
    numero: "900 922 357",
    descripcio: "Bartzelonako udal-zerbitzua, indarkeria matxista jasaten duten emakume, haur eta nerabeentzat: arreta psikologikoa eta soziala, aholkularitza juridikoa eta akonpainamendua. Zenbaki berean, PIADetan hitzordua ere eska dezakezu (emakumeentzako informazio-guneak, barruti bakoitzean bat).",
    horari: "Doakoa, aurretiko hitzorduarekin (begiratu ordutegia webgunean). Premiazko kasuak hitzordurik gabe: astelehenetik ostiralera (jaiegunetan izan ezik), 9etatik 13etara, helbide honetan: c/ Marie Curie 16.",
    altres: "12 eta 17 urte bitartekoentzat (SARA Jove): 932 915 959 edo [posta elektronikoa](mailto:sara.jove@bcn.cat) · SARAren ordutegitik kanpo: CUESB, 900 703 030 (doakoa)",
    url: "https://ajuntament.barcelona.cat/dones/ca/serveis-i-programes/servei-atencio-recuperacio-i-acollida",
    etiquetes: ["victimes", "menors"],
    verificar: false
  },
  {
    id: "anar-families",
    nom: "Fundación ANAR · Helduentzako, familientzako eta ikastetxeentzako linea",
    numero: "600 50 51 52",
    descripcio: "Haur edo nerabe bati lagundu nahi dioten ama, aita, irakasle eta beste heldu batzuentzat.",
    horari: "Doakoa eta konfidentziala. 24 orduz, egunero. Psikologoek artatzen dute.",
    altres: "Txat bidez ere bai, [chatanar.es](https://chatanar.es) webgunean (aukeratu «Adulto/a», heldua)",
    url: "https://www.anar.org/telefono-anar-familia-y-centros-escolares/",
    etiquetes: ["menors", "testimonis"],
    verificar: false
  },
  {
    id: "prevencio-suicidi-bcn",
    nom: "Bartzelonako Suizidioaren Prebentziorako Telefonoa",
    numero: "900 925 555",
    descripcio: "Hitz egiteko, suizidio-pentsamenduak badituzu edo oso une zailean bazaude. Psikologoek prestatutako eta gainbegiratutako boluntarioek artatzen dute.",
    horari: "Doakoa. 24 orduz, urteko 365 egunetan.",
    altres: "",
    url: "https://esperancaenlinia.org/que-fem/telefon-prevencio-suicidi/",
    etiquetes: ["salut-mental", "victimes"],
    verificar: false
  },
  {
    id: "telefon-esperanca",
    nom: "Teléfono de la Esperanza de Barcelona (Fundació Ajuda i Esperança)",
    numero: "93 414 48 48",
    descripcio: "Entzute-linea, gainezka, bakarrik edo krisian sentitzen zarenerako. Prestatutako boluntarioek artatzen dute, modu anonimoan.",
    horari: "Doakoa, anonimoa eta konfidentziala. 24 orduz, urteko 365 egunetan.",
    altres: "",
    url: "https://esperancaenlinia.org/que-fem/telefon/",
    etiquetes: ["salut-mental"],
    verificar: false
  },
  {
    id: "esperanca-joves",
    nom: "Gazteentzako laguntza emozionaleko txata, WhatsApp bidez (Esperança en línia)",
    numero: "",
    descripcio: "14 eta 25 urte bitartean badituzu eta nahiago baduzu idatzi deitu baino. Boluntarioek erantzuten dizute eta, behar izanez gero, zerbitzu publikoetara bideratzen zaituzte. Ez duzu erregistratu beharrik, ezta aplikaziorik deskargatu beharrik ere.",
    horari: "Doakoa eta konfidentziala. 24 orduz, urteko 365 egunetan.",
    altres: "[WhatsApp 679 333 363](https://wa.me/34679333363)",
    url: "https://esperancaenlinia.org/que-fem/xat-suport-emocional-joves/",
    etiquetes: ["salut-mental", "menors"],
    verificar: false
  },
  {
    id: "noctambulas",
    nom: "Observatorio Noctámbul@s · Sexu-indarkeriei buruzko aholkularitza juridikoa",
    numero: "608 871 237",
    descripcio: "Consultori sobre violències sexuals (sexu-indarkeriei buruzko kontsultategia): sexu-indarkeriei buruzko doako aholkularitza anonimoa eta konfidentziala, baita juridikoa ere (Fundación Salud y Comunidad).",
    horari: "Doakoa, anonimoa eta konfidentziala. Ordutegia alda daiteke: begiratu webgunean deitu aurretik. [EGIAZTATU: egungo ordutegia]",
    altres: "[WhatsApp](https://wa.me/34608871237) bidez ere bai, zenbaki berean · [posta elektronikoa](mailto:violencies.sexuals@fsyc.org) · Fundación Salud y Comunidad: 93 380 47 12",
    url: "https://www.violenciessexuals.org/",
    etiquetes: ["victimes"],
    verificar: true
  }
];
