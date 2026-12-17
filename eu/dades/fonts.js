/* ==========================================================================
   ITURRIAK («Iturriak» atala, informacio.html orriaren amaieran)
   --------------------------------------------------------------------------
   Webguneko iturri guztien zerrenda. Orrian ordena berean agertzen dira;
   beraz, mantendu zerrenda «autor» eremuaren arabera alfabetikoki ordenatuta.
   Iturri bakoitza { … } bloke bat da, komaz bereizita. Eremuak:
     id        → identifikatzaile laburra, espaziorik eta azenturik gabe (adib.: "boe-codi-penal").
                 Beste orri batetik iturrira estekatzeko balio du: informacio.html#font-boe-codi-penal
                 Ez aldatu: berdina da hizkuntza guztietan.
     autor     → nork argitaratzen duen (erakunde publikoa, entitatea edo enpresa).
     titol     → dokumentuaren edo orriaren izenburua (estekaren testua da).
                 Izenburu ofizialak jatorrizko hizkuntzan uzten dira; behar
                 izanez gero, itzulpen bat gehitzen da parentesi artean.
     any       → argitalpen-urtea. Ez badakizu, utzi hutsik: "".
     url       → iturri ofizialerako esteka.
     consultat → taldeko norbaitek iturria ireki eta egiaztatu zuen data (UUUU-HH-EE).
     verificar → (aukerakoa) true = EGIAZTATU etiketa horia agertzen da.
   Lege bat lleis.js fitxategira edo datu bat xifres.js fitxategira gehitzen
   duzuenean, gehitu hemen haren iturria.
   Ez erabili komatxo bikoitzik (") testuen barruan: erabili « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.fonts = [
  {
    id: "aepd-canal-prioritari",
    autor: "Agencia Española de Protección de Datos (AEPD, Datuak Babesteko Espainiako Agentzia)",
    titol: "Canal prioritario: adostasunik gabe argitaratutako eduki sexual edo bortitza premiaz kentzea",
    any: "",
    url: "https://www.aepd.es/canalprioritario",
    consultat: "2026-12-15"
  },
  {
    id: "aepd-canal-prioritari-menors",
    autor: "Agencia Española de Protección de Datos (AEPD, Datuak Babesteko Espainiako Agentzia)",
    titol: "Canal prioritario: 14 eta 17 urte bitarteko adingabeentzako lehentasunezko kanala (egoitza elektronikoa)",
    any: "",
    url: "https://sedeaepd.gob.es/sede-electronica/canal-prioritario-menores",
    consultat: "2026-12-10"
  },
  {
    id: "aepd-faq-canal-prioritari",
    autor: "Agencia Española de Protección de Datos (AEPD, Datuak Babesteko Espainiako Agentzia)",
    titol: "Preguntas frecuentes 1502 y 1503: ¿En qué casos puedo acudir a este canal? ¿En qué casos no puedo acudir a este canal? (Canal prioritario nork erabil dezakeen azaltzen duten ohiko galderak)",
    any: "",
    url: "https://www.aepd.es/preguntas-frecuentes/15-canal-prioritario-para-contenidos-sensibles-en-internet/FAQ-1502-en-que-casos-puedo-acudir-a-este-canal",
    consultat: "2026-12-10"
  },
  {
    id: "bcn-sara",
    autor: "Ajuntament de Barcelona (Bartzelonako Udala)",
    titol: "Servei d'Atenció, Recuperació i Acollida (SARA; arreta, berreskuratze eta harrera zerbitzua)",
    any: "",
    url: "https://ajuntament.barcelona.cat/dones/ca/serveis-i-programes/servei-atencio-recuperacio-i-acollida",
    consultat: "2026-12-15"
  },
  {
    id: "bcn-triptic-serveis-2025",
    autor: "Ajuntament de Barcelona (Bartzelonako Udala)",
    titol: "Tríptic de serveis (udal-zerbitzuen liburuxka, 2025eko abendua)",
    any: "2025",
    url: "https://ajuntament.barcelona.cat/dones/sites/default/files/2025-12/2025_Triptic_serveis_cat_0.pdf",
    consultat: "2026-12-15"
  },
  {
    id: "boe-lo-1-1982",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley Orgánica 1/1982, de protección civil del derecho al honor, a la intimidad personal y familiar y a la propia imagen (ohorerako, norberaren eta familiaren intimitaterako eta norberaren irudirako eskubidearen babes zibila; testu bateratua)",
    any: "1982",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196",
    consultat: "2026-12-15"
  },
  {
    id: "boe-codi-penal",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley Orgánica 10/1995, del Código Penal (Zigor Kodea; testu bateratua, azken eguneratzea: 2026ko apirilaren 9a)",
    any: "1995",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444",
    consultat: "2026-12-15"
  },
  {
    id: "boe-llei-17-2020",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley 17/2020, de 22 de diciembre, de modificación de la Ley 5/2008, del derecho de las mujeres a erradicar la violencia machista (emakumeek indarkeria matxista desagerrarazteko duten eskubideari buruzko Kataluniako legearen aldaketa)",
    any: "2020",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-464",
    consultat: "2026-12-15"
  },
  {
    id: "boe-lo-10-2022",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley Orgánica 10/2022, de garantía integral de la libertad sexual (sexu-askatasunaren berme osoari buruzkoa; testu bateratua)",
    any: "2022",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-14630",
    consultat: "2026-12-15"
  },
  {
    id: "boe-rd-806-2026",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Real Decreto 806/2026 (Gorte Nagusiak desegitea eta hauteskundeak deitzea)",
    any: "2026",
    url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-20742",
    consultat: "2026-12-15"
  },
  {
    id: "boe-llei-1-1996",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley 1/1996, de 10 de enero, de asistencia jurídica gratuita (doako laguntza juridikoari buruzko legea; testu bateratua)",
    any: "1996",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-750",
    consultat: "2026-12-10"
  },
  {
    id: "boe-llei-4-2015",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley 4/2015, de 27 de abril, del Estatuto de la víctima del delito (Delituaren Biktimaren Estatutua; testu bateratua)",
    any: "2015",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-4606",
    consultat: "2026-12-10"
  },
  {
    id: "boe-lo-1-2004",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley Orgánica 1/2004, de 28 de diciembre, de Medidas de Protección Integral contra la Violencia de Género (genero-indarkeriaren aurkako babes osoko neurriak; testu bateratua)",
    any: "2004",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-21760",
    consultat: "2026-12-10"
  },
  {
    id: "boe-lecrim",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Real Decreto de 14 de septiembre de 1882 por el que se aprueba la Ley de Enjuiciamiento Criminal (Prozedura Kriminalaren Legea; testu bateratua)",
    any: "1882",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1882-6036",
    consultat: "2026-12-15"
  },
  {
    id: "boe-stc-44-2024",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Sentencia 44/2024 del Tribunal Constitucional (Konstituzio Auzitegiaren epaia, 17/2020 Kataluniako Legearen aurkako errekurtsoari buruzkoa; BOE 99. zk., 2024ko apirilaren 23koa)",
    any: "2024",
    url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-8187",
    consultat: "2026-12-15"
  },
  {
    id: "congres-121-000052",
    autor: "Congreso de los Diputados (Diputatuen Kongresua)",
    titol: "Proyecto de Ley Orgánica para la protección de las personas menores de edad en los entornos digitales (adingabeak ingurune digitaletan babesteko lege-proiektua; 121/000052 espedientea, iraungita)",
    any: "2025",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000052",
    consultat: "2026-12-15"
  },
  {
    id: "congres-121-000096",
    autor: "Congreso de los Diputados (Diputatuen Kongresua)",
    titol: "Proyecto de Ley Orgánica para el buen uso y la gobernanza de la inteligencia artificial (adimen artifizialaren erabilera egokiari eta gobernantzari buruzko lege-proiektua; 121/000096 espedientea, iraungita)",
    any: "2026",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000096",
    consultat: "2026-12-15"
  },
  {
    id: "congres-121-000103",
    autor: "Congreso de los Diputados (Diputatuen Kongresua)",
    titol: "1/1982 Lege Organikoa (ohorea, intimitatea eta norberaren irudia) aldatzeko lege-proiektua, 121/000103 espedientea, iraungita",
    any: "2026",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000103",
    consultat: "2026-12-15"
  },
  {
    id: "bocg-15-a-52-1",
    autor: "Congreso de los Diputados (Diputatuen Kongresua)",
    titol: "Boletín Oficial de las Cortes Generales, Congreso, serie A, núm. 52-1: Proyecto de Ley Orgánica para la protección de las personas menores de edad en los entornos digitales (lege-proiektuaren testua, aurkeztu zen bezala, proposatutako 173 bis artikuluarekin)",
    any: "2025",
    url: "https://www.congreso.es/public_oficiales/L15/CONG/BOCG/A/BOCG-15-A-52-1.PDF",
    consultat: "2026-12-15"
  },
  {
    id: "bocg-15-a-104-1",
    autor: "Congreso de los Diputados (Diputatuen Kongresua)",
    titol: "Boletín Oficial de las Cortes Generales, Congreso, serie A, núm. 104-1: Proyecto de Ley Orgánica de protección civil de los derechos al honor, a la intimidad personal y familiar y a la propia imagen (lege-proiektuaren testua, aurkeztu zen bezala)",
    any: "2026",
    url: "https://www.congreso.es/public_oficiales/L15/CONG/BOCG/A/BOCG-15-A-104-1.PDF",
    consultat: "2026-12-15"
  },
  {
    id: "bocg-15-d-610",
    autor: "Congreso de los Diputados (Diputatuen Kongresua)",
    titol: "Boletín Oficial de las Cortes Generales, Congreso, serie D, núm. 610, de 4 de noviembre de 2026 (Gorte Nagusiak desegin zirelako iraungitako ekimenak)",
    any: "2026",
    url: "https://www.congreso.es/public_oficiales/L15/CONG/BOCG/D/BOCG-15-D-610.PDF",
    consultat: "2026-12-15"
  },
  {
    id: "cgpj-almendralejo",
    autor: "Consejo General del Poder Judicial (CGPJ, Botere Judizialaren Kontseilu Nagusia)",
    titol: "Imponen la medida de libertad vigilada durante un año a los 15 menores acusados de manipular y difundir imágenes de menores desnudas en Badajoz (Badajozen adingabeen biluzi-irudiak manipulatzea eta zabaltzea leporatutako 15 adingabeei urtebeteko zaintzapeko askatasuna ezarri diete)",
    any: "2024",
    url: "https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/Imponen-la-medida-de-libertad-vigilada-durante-un-ano-a-los-15-menores-acusados-de-manipular-y-difundir-imagenes-de-menores-desnudas-en-Badajoz",
    consultat: "2026-12-15"
  },
  {
    id: "deeptrace-2019",
    autor: "Deeptrace (gaur egun Sensity)",
    titol: "The State of Deepfakes: Landscape, Threats, and Impact (lineako kopia; jatorrizko webgunea ez dago jada)",
    any: "2019",
    url: "https://axbom.com/content/files/2023/06/deepfake_report.pdf",
    consultat: "2026-12-10"
  },
  {
    id: "ce-faq-article-50",
    autor: "Europako Batzordea",
    titol: "Transparency obligations under Article 50 of the AI Act (ohiko galderak)",
    any: "",
    url: "https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act",
    consultat: "2026-12-10"
  },
  {
    id: "pe-omnibus-ia",
    autor: "Europako Parlamentua",
    titol: "AI Act: EP approves simplification measures and “nudifier” app ban (2026ko ekainaren 16ko prentsa-oharra, AAri buruzko Omnibusaren onarpenaz eta «biluzteko» aplikazioen debekuaz)",
    any: "2026",
    url: "https://www.europarl.europa.eu/news/en/press-room/20260611IPR45207/ai-act-ep-approves-simplification-measures-and-nudifier-app-ban",
    consultat: "2026-12-10",
    verificar: false
  },
  {
    id: "eprs-2025-children-deepfakes",
    autor: "Europako Parlamentua, Ikerketa Zerbitzua (EPRS)",
    titol: "Children and deepfakes",
    any: "2025",
    url: "https://www.europarl.europa.eu/RegData/etudes/BRIE/2025/775855/EPRS_BRI(2025)775855_EN.pdf",
    consultat: "2026-12-10"
  },
  {
    id: "eurlex-rgpd",
    autor: "Europar Batasuna (EUR-Lex)",
    titol: "(EB) 2016/679 Erregelamendua, Datuak Babesteko Erregelamendu Orokorra (DBEO)",
    any: "2016",
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
    consultat: "2026-12-15"
  },
  {
    id: "eurlex-dsa",
    autor: "Europar Batasuna (EUR-Lex)",
    titol: "(EB) 2022/2065 Erregelamendua, Zerbitzu Digitalei buruzkoa (DSA)",
    any: "2022",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj",
    consultat: "2026-12-15"
  },
  {
    id: "eurlex-directiva-2024-1385",
    autor: "Europar Batasuna (EUR-Lex)",
    titol: "(EB) 2024/1385 Zuzentaraua, emakumeen aurkako indarkeriari eta etxeko indarkeriari aurre egiteari buruzkoa",
    any: "2024",
    url: "https://eur-lex.europa.eu/eli/dir/2024/1385/oj",
    consultat: "2026-12-15"
  },
  {
    id: "eurlex-reglament-ia",
    autor: "Europar Batasuna (EUR-Lex)",
    titol: "(EB) 2024/1689 Erregelamendua, Adimen Artifizialari buruzkoa (AI Act)",
    any: "2024",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
    consultat: "2026-12-15"
  },
  {
    id: "eurlex-omnibus-ia",
    autor: "Europar Batasuna (EUR-Lex)",
    titol: "(EB) 2026/1744 Erregelamendua, 2026ko uztailaren 8koa (AAri buruzko Omnibus digitala), AAri buruzko Erregelamendua aldatzen duena (DO L, 2026ko uztailaren 24a)",
    any: "2026",
    url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
    consultat: "2026-12-15",
    verificar: false
  },
  {
    id: "esperanca-telefon",
    autor: "Fundació Ajuda i Esperança (Esperança en línia)",
    titol: "Telèfon de l'Esperança (Bartzelonako entzute-linea)",
    any: "",
    url: "https://esperancaenlinia.org/que-fem/telefon/",
    consultat: "2026-12-15"
  },
  {
    id: "esperanca-prevencio-suicidi",
    autor: "Fundació Ajuda i Esperança (Esperança en línia)",
    titol: "Telèfon de Prevenció del Suïcidi (Bartzelonako suizidioaren prebentziorako telefonoa)",
    any: "",
    url: "https://esperancaenlinia.org/que-fem/telefon-prevencio-suicidi/",
    consultat: "2026-12-15"
  },
  {
    id: "esperanca-xat-joves",
    autor: "Fundació Ajuda i Esperança (Esperança en línia)",
    titol: "Xat de Suport Emocional per a Adolescents i Joves (gazteentzako laguntza emozionaleko txata)",
    any: "",
    url: "https://esperancaenlinia.org/que-fem/xat-suport-emocional-joves/",
    consultat: "2026-12-15"
  },
  {
    id: "anar-memoria-2024",
    autor: "Fundación ANAR",
    titol: "Memoria ANAR 2024 (urteko txostena)",
    any: "2025",
    url: "https://www.anar.org/wp-content/uploads/dlm_uploads/2025/11/MEMORIA_ANAR_2024.pdf",
    consultat: "2026-12-10"
  },
  {
    id: "anar-familia",
    autor: "Fundación ANAR",
    titol: "Teléfono/Chat ANAR de la Familia y los Centros Escolares (familientzako eta ikastetxeentzako linea)",
    any: "",
    url: "https://www.anar.org/telefono-anar-familia-y-centros-escolares/",
    consultat: "2026-12-15"
  },
  {
    id: "anar-acoso-escolar",
    autor: "Fundación ANAR",
    titol: "Teléfono/Chat del Acoso Escolar (eskola-jazarpenaren aurkako telefonoa eta txata)",
    any: "",
    url: "https://www.anar.org/telefono-chat-del-acoso-escolar/",
    consultat: "2026-12-10"
  },
  {
    id: "anar-telefon-xat",
    autor: "Fundación ANAR",
    titol: "Teléfono/Chat ANAR (haur eta nerabeentzako telefonoa eta txata)",
    any: "",
    url: "https://www.anar.org/que-hacemos/telefono-chat-anar/",
    consultat: "2026-12-15"
  },
  {
    id: "anar-caracteristiques-linies",
    autor: "Fundación ANAR",
    titol: "Características de las líneas de ayuda (laguntza-lineen ezaugarriak)",
    any: "",
    url: "https://www.anar.org/caracteristicas-lineas-de-ayuda/",
    consultat: "2026-12-15"
  },
  {
    id: "fsyc-violencies-sexuals",
    autor: "Fundación Salud y Comunidad",
    titol: "Violències sexuals contra les dones: contacte (Consultori sobre violències sexuals: sexu-indarkeriei buruzko kontsultategia)",
    any: "",
    url: "https://www.violenciessexuals.org/contacte/",
    consultat: "2026-12-15"
  },
  {
    id: "gencat-112",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua)",
    titol: "112 Emergències (Kataluniako larrialdi-telefonoa)",
    any: "",
    url: "https://112.gencat.cat",
    consultat: "2026-12-15"
  },
  {
    id: "gencat-infancia-respon",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua)",
    titol: "totok.cat: Infància Respon, 116 111 (haur eta nerabeentzako linea)",
    any: "",
    url: "https://www.totok.cat/",
    consultat: "2026-12-15"
  },
  {
    id: "gencat-usav",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua), Departament d'Educació i Formació Professional",
    titol: "Unitat de Suport a l'Alumnat en situació de Violència (USAV; indarkeria-egoeran dauden ikasleei laguntzeko unitatea)",
    any: "2026",
    url: "https://xtec.gencat.cat/ca/alumnat/violencies/usav/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-treball-assetjament",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua), Departament d'Empresa i Treball",
    titol: "Discriminació, assetjament sexual i assetjament moral a la feina (diskriminazioa, sexu-jazarpena eta jazarpen morala lanean)",
    any: "",
    url: "https://treball.gencat.cat/ca/informacio/preguntes_i_respostes/discriminacio-assetjament-sexual/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-inspeccio-denunciar",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua), Departament d'Empresa i Treball",
    titol: "Inspecció de Treball: com denunciar (Lan Ikuskaritza: nola salatu)",
    any: "",
    url: "https://treball.gencat.cat/ca/ambits/inspeccio/atencio_ciutadana/denunciar/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-900-900-120",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua), Departament d'Igualtat i Feminisme",
    titol: "Línia d'atenció contra la violència masclista 900 900 120 (indarkeria matxistaren aurkako arreta-linea)",
    any: "",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/linia-datencio-contra-la-violencia-masclista-900-900-120-/",
    consultat: "2026-12-15"
  },
  {
    id: "gencat-sie-digital",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua), Departament d'Igualtat i Feminisme",
    titol: "SIE Digital: Servei d'Intervenció Especialitzada en Violències Masclistes Digitals (indarkeria matxista digitaletan espezializatutako esku-hartzeko zerbitzua)",
    any: "",
    url: "https://siedigital.gencat.cat/",
    consultat: "2026-12-15"
  },
  {
    id: "gencat-sie",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua), Departament d'Igualtat i Feminisme",
    titol: "Serveis d'intervenció especialitzada (SIE) (indarkeria matxistan espezializatutako esku-hartzeko zerbitzuak)",
    any: "",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/serveis-dintervencio-especialitzada-en-violencia-masclista-SIE-/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-xarxa-sai",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua), Departament d'Igualtat i Feminisme",
    titol: "Xarxa SAI LGBTI (LGBTI+ arretarako zerbitzuen Kataluniako sarea)",
    any: "2026",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/lgbti/xarxa-sai/",
    consultat: "2026-12-15"
  },
  {
    id: "mossos-violencies-digitals",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua), Mossos d'Esquadra",
    titol: "Violències masclistes digitals (Mossosen aholkuak, 601 00 11 22 WhatsApp zenbakiarekin eta delituen biktimentzako informazio-linearekin)",
    any: "",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-masclistes-digitals/",
    consultat: "2026-12-15"
  },
  {
    id: "mossos-violencies-sexuals",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua), Mossos d'Esquadra",
    titol: "Consells per evitar les violències sexuals entre la gent jove (gazteen arteko sexu-indarkeriari buruzko Mossosen aholkuak, laguntza-kontaktuekin)",
    any: "",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-sexuals/index.html",
    consultat: "2026-12-15"
  },
  {
    id: "portaljuridic-llei-5-2008",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua), Portal Jurídic de Catalunya",
    titol: "Llei 5/2008, del 24 d'abril, del dret de les dones a erradicar la violència masclista (5/2008 Legea, apirilaren 24koa, emakumeek indarkeria matxista desagerrarazteko duten eskubideari buruzkoa; testu bateratua)",
    any: "2008",
    url: "https://portaljuridic.gencat.cat/eli/es-ct/l/2008/04/24/5",
    consultat: "2026-12-15"
  },
  {
    id: "seujudicial-oavd",
    autor: "Generalitat de Catalunya (Kataluniako Gobernua), Seu judicial electrònica",
    titol: "Oficines d'atenció a les víctimes del delicte (Delituen Biktimei Arreta emateko Bulegoak)",
    any: "",
    url: "https://seujudicial.gencat.cat/ca/que-cal-fer-si/soc-victima-de/soc-victima-dun-delicte/oficines-datencio-a-les-victimes-del-delicte",
    consultat: "2026-12-15"
  },
  {
    id: "eige-2025-violencia-digital",
    autor: "Genero Berdintasunerako Europako Institutua (EIGE)",
    titol: "Digital violence shadows through every part of a woman's life",
    any: "2025",
    url: "https://eige.europa.eu/newsroom/director-corner/digital-violence-shadows-through-every-part-womans-life",
    consultat: "2026-12-10"
  },
  {
    id: "eige-2026-ciberviolencia",
    autor: "Genero Berdintasunerako Europako Institutua (EIGE)",
    titol: "Protecting women in the digital age: strengthening EU action against cyber violence",
    any: "2026",
    url: "https://eige.europa.eu/newsroom/news/protecting-women-digital-age-strengthening-eu-action-against-cyber-violence",
    consultat: "2026-12-10"
  },
  {
    id: "moncloa-informe-ia-2026",
    autor: "Gobierno de España (La Moncloa, Espainiako Gobernua)",
    titol: "Informe técnico sobre la posible responsabilidad penal derivada de la generación y difusión de contenidos sexuales y pornografía infantil mediante IA en redes sociales (sare sozialetan AA bidez eduki sexualak eta haurren sexu-abusuko materiala sortzeak eta zabaltzeak ekar dezakeen erantzukizun penalari buruzko txosten teknikoa)",
    any: "2026",
    url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/presidencia/Documents/2026/170226-informe-delitos-redes-sociales.pdf",
    consultat: "2026-12-15"
  },
  {
    id: "moncloa-nota-2026",
    autor: "Gobierno de España (La Moncloa, Espainiako Gobernua)",
    titol: "El Gobierno solicita a la Fiscalía que investigue posibles delitos de pornografía infantil y trato degradante contra menores en redes sociales (Gobernuak Fiskaltzari eskatu dio sare sozialetan adingabeen aurkako balizko haur-pornografia eta tratu iraingarriko delituak ikertzeko; prentsa-oharra, 2026ko otsailaren 17a)",
    any: "2026",
    url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/presidencia/paginas/2026/170226-fiscalia-delitos-pornografia-infantil-redes.aspx",
    consultat: "2026-12-15"
  },
  {
    id: "google-retirada-contingut-sexual",
    autor: "Google",
    titol: "Remove personal sexual content from Google Search (Google Bilaketaren laguntza)",
    any: "",
    url: "https://support.google.com/websearch/answer/16305143?hl=en",
    consultat: "2026-12-10"
  },
  {
    id: "graphika-2023",
    autor: "Graphika",
    titol: "A Revealing Picture",
    any: "2023",
    url: "https://graphika.com/reports/a-revealing-picture",
    consultat: "2026-12-10"
  },
  {
    id: "guardia-civil-denuncia",
    autor: "Guardia Zibila",
    titol: "De forma telemática: denuncia electrónica (salaketa elektronikoa)",
    any: "",
    url: "https://web.guardiacivil.es/es/tramites/denuncias/denuncia-electronica/",
    consultat: "2026-12-10"
  },
  {
    id: "icab-soj",
    autor: "Ilustre Colegio de la Abogacía de Barcelona (ICAB, Bartzelonako Abokatuen Elkargoa)",
    titol: "Servei d'Orientació Jurídica: punts SOJ (Orientazio Juridikoko Zerbitzuaren guneak)",
    any: "",
    url: "https://www.icab.cat/ca/serveis-al-ciutada/justicia-gratuita/servei-d-orientacio-juridica-punts-soj/index.html",
    consultat: "2026-12-15"
  },
  {
    id: "incibe-017",
    autor: "Instituto Nacional de Ciberseguridad (INCIBE)",
    titol: "017, Tu Ayuda en Ciberseguridad (zibersegurtasunean laguntzeko linea)",
    any: "",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad",
    consultat: "2026-12-15"
  },
  {
    id: "incibe-017-faq",
    autor: "Instituto Nacional de Ciberseguridad (INCIBE)",
    titol: "017, Tu Ayuda en Ciberseguridad: preguntas frecuentes (ohiko galderak)",
    any: "",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad/faq",
    consultat: "2026-12-15"
  },
  {
    id: "iwf-2025",
    autor: "Internet Watch Foundation (IWF)",
    titol: "Annual Data & Insights Report 2025 (laburpen exekutiboa)",
    any: "2026",
    url: "https://www.iwf.org.uk/annual-data-insights-report-2025/executive-summary/",
    consultat: "2026-12-15"
  },
  {
    id: "iwf-ia-2025",
    autor: "Internet Watch Foundation (IWF)",
    titol: "AI-Generated Child Sexual Abuse Material (Annual Data & Insights Report 2025; AA bidez sortutako haurren sexu-abusuko materiala)",
    any: "2026",
    url: "https://www.iwf.org.uk/annual-data-insights-report-2025/emerging-and-persistent-harms/ai-generated-child-sexual-abuse-material/",
    consultat: "2026-12-15"
  },
  {
    id: "iwf-noticia-2026",
    autor: "Internet Watch Foundation (IWF)",
    titol: "‘Dangerous’ AI child sexual abuse reaches record high as public backs clampdown on ‘uncensored’ tools (prentsa-oharra, 2026ko martxoaren 24a)",
    any: "2026",
    url: "https://www.iwf.org.uk/news-media/news/dangerous-ai-child-sexual-abuse-reaches-record-high-as-public-backs-clampdown-on-uncensored-tools/",
    consultat: "2026-12-15"
  },
  {
    id: "malesurvivor-forum",
    autor: "MaleSurvivor",
    titol: "MaleSurvivor support forum: terms (foroaren arauak)",
    any: "",
    url: "https://forum.malesurvivor.org/help/terms/",
    consultat: "2026-12-10"
  },
  {
    id: "igualdad-016",
    autor: "Ministerio de Igualdad (Espainiako Gobernua)",
    titol: "016: emakumeen aurkako indarkeria mota guztien biktimei arreta emateko zerbitzua",
    any: "",
    url: "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/",
    consultat: "2026-12-15"
  },
  {
    id: "sanidad-024",
    autor: "Ministerio de Sanidad (Espainiako Gobernua)",
    titol: "024. Línea de atención a la conducta suicida (suizidio-jokabidearen arreta-linea)",
    any: "",
    url: "https://www.sanidad.gob.es/ca/linea024/home.htm",
    consultat: "2026-12-15"
  },
  {
    id: "ncmec-take-it-down",
    autor: "National Center for Missing & Exploited Children (NCMEC)",
    titol: "Take It Down",
    any: "",
    url: "https://takeitdown.ncmec.org/",
    consultat: "2026-12-10"
  },
  {
    id: "pandoras-project",
    autor: "Pandora's Project (Pandora's Aquarium, Inc.)",
    titol: "Pandora's Aquarium: Community, How to join, Community guidelines and Terms of Service (komunitatea, nola sartu, komunitatearen arauak eta erabilera-baldintzak)",
    any: "",
    url: "https://pandys.org/community/",
    consultat: "2026-12-15"
  },
  {
    id: "policia-ovd",
    autor: "Polizia Nazionala",
    titol: "Oficina Virtual de Denuncias (salaketak jartzeko bulego birtuala)",
    any: "",
    url: "https://denuncias.policia.es/",
    consultat: "2026-12-10"
  },
  {
    id: "save-the-children-2025",
    autor: "Save the Children España",
    titol: "Redes que atrapan. La explotación sexual de la infancia y la adolescencia en entornos digitales (Harrapatzen duten sareak: haurren eta nerabeen sexu-esplotazioa ingurune digitaletan)",
    any: "2025",
    url: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    consultat: "2026-12-10",
    verificar: false
  },
  {
    id: "save-the-children-nota-2026",
    autor: "Save the Children España",
    titol: "Las denuncias por abusos sexuales digitales contra niños y niñas aumentan un 13% en dos años (haurren aurkako sexu-abusu digitalengatiko salaketak %13 igo dira bi urtean; prentsa-oharra, 2026ko urtarrilaren 29a)",
    any: "2026",
    url: "https://www.savethechildren.es/notasprensa/las-denuncias-por-abusos-sexuales-digitales-contra-ninos-y-ninas-aumentan-un-13-en-dos",
    consultat: "2026-12-15"
  },
  {
    id: "security-hero-2023",
    autor: "Security Hero",
    titol: "2023 State of Deepfakes",
    any: "2023",
    url: "https://www.securityhero.io/state-of-deepfakes/",
    consultat: "2026-12-15"
  },
  {
    id: "stopncii",
    autor: "StopNCII.org (SWGfL)",
    titol: "StopNCII.org",
    any: "",
    url: "https://stopncii.org/",
    consultat: "2026-12-10"
  },
  {
    id: "thorn-2025",
    autor: "Thorn",
    titol: "Deepfake Nudes & Young People",
    any: "2025",
    url: "https://info.thorn.org/hubfs/Research/Thorn_DeepfakeNudes&YoungPeople_Mar2025.pdf",
    consultat: "2026-12-10"
  },
  {
    id: "ub-igualtat",
    autor: "Universitat de Barcelona (UB), Unitat d'Igualtat (Berdintasun Unitatea)",
    titol: "Igualtat (Berdintasun Unitatearen orria: kontaktuak eta helbidea)",
    any: "",
    url: "https://web.ub.edu/ca/web/igualtat",
    consultat: "2026-12-15"
  },
  {
    id: "ub-igualtat-protocol",
    autor: "Universitat de Barcelona (UB), Unitat d'Igualtat (Berdintasun Unitatea)",
    titol: "Protocol (indarkeria matxisten eta LGTBIQ+fobikoen aurkako protokoloari buruzko orria)",
    any: "",
    url: "https://web.ub.edu/ca/web/igualtat/protocol",
    consultat: "2026-12-15"
  },
  {
    id: "ub-protocol-pdf",
    autor: "Universitat de Barcelona (UB), Unitat d'Igualtat (Berdintasun Unitatea)",
    titol: "Indarkeria matxisten eta LGTBIQ+fobikoen aurkako protokoloa (PDF; UBko Gobernu Kontseiluak 2025eko urriaren 21ean onartua)",
    any: "2025",
    url: "https://seu.ub.edu/seupro/documentPublic/download/819685",
    consultat: "2026-12-15"
  }
];
