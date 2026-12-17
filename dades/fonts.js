/* ==========================================================================
   SOURCES (section “Sources”, at the end of informacio.html)
   --------------------------------------------------------------------------
   Full list of the website’s sources. They appear on the page in this same
   order, so keep the list sorted alphabetically by “autor”.
   Each source is a { … } block, separated by commas. Fields:
     id        → short identifier, no spaces or accents (e.g. "boe-codi-penal").
                 It is used to link to it from another page: informacio.html#font-boe-codi-penal
     autor     → who publishes it (public body, organisation or company).
                 Official bodies keep their name in the original language.
     titol     → title of the document or page (it is the link text). Official
                 titles stay in their original language; a short English
                 explanation can go in brackets after them.
     any       → year of publication. If unknown, leave it empty: "".
     url       → link to the official source.
     consultat → date on which someone on the team opened and checked it (YYYY-MM-DD).
     verificar → (optional) true = the yellow VERIFY label appears.
   When you add a law to lleis.js or a figure to xifres.js, add its source here.
   Don't use straight double quotes (") inside the texts: use “ ” instead.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.fonts = [
  {
    id: "aepd-canal-prioritari",
    autor: "Agencia Española de Protección de Datos (AEPD, Spanish Data Protection Agency)",
    titol: "Canal prioritario: urgent removal of sexual or violent content published without consent",
    any: "",
    url: "https://www.aepd.es/canalprioritario",
    consultat: "2026-12-15"
  },
  {
    id: "aepd-canal-prioritari-menors",
    autor: "Agencia Española de Protección de Datos (AEPD, Spanish Data Protection Agency)",
    titol: "Canal prioritario menores: priority channel for minors aged 14 to 17 (online office)",
    any: "",
    url: "https://sedeaepd.gob.es/sede-electronica/canal-prioritario-menores",
    consultat: "2026-12-10"
  },
  {
    id: "aepd-faq-canal-prioritari",
    autor: "Agencia Española de Protección de Datos (AEPD, Spanish Data Protection Agency)",
    titol: "Preguntas frecuentes 1502 y 1503: ¿En qué casos puedo acudir a este canal? ¿En qué casos no puedo acudir a este canal? (FAQ on who can use the Canal prioritario)",
    any: "",
    url: "https://www.aepd.es/preguntas-frecuentes/15-canal-prioritario-para-contenidos-sensibles-en-internet/FAQ-1502-en-que-casos-puedo-acudir-a-este-canal",
    consultat: "2026-12-10"
  },
  {
    id: "bcn-sara",
    autor: "Ajuntament de Barcelona (Barcelona City Council)",
    titol: "Servei d'Atenció, Recuperació i Acollida (SARA; support, recovery and shelter service)",
    any: "",
    url: "https://ajuntament.barcelona.cat/dones/ca/serveis-i-programes/servei-atencio-recuperacio-i-acollida",
    consultat: "2026-12-15"
  },
  {
    id: "bcn-triptic-serveis-2025",
    autor: "Ajuntament de Barcelona (Barcelona City Council)",
    titol: "Tríptic de serveis (municipal services leaflet, December 2025)",
    any: "2025",
    url: "https://ajuntament.barcelona.cat/dones/sites/default/files/2025-12/2025_Triptic_serveis_cat_0.pdf",
    consultat: "2026-12-15"
  },
  {
    id: "boe-lo-1-1982",
    autor: "Boletín Oficial del Estado (BOE, Spain’s Official State Gazette)",
    titol: "Ley Orgánica 1/1982, de protección civil del derecho al honor, a la intimidad personal y familiar y a la propia imagen (civil protection of the right to honour, privacy and one’s own image; consolidated text)",
    any: "1982",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196",
    consultat: "2026-12-15"
  },
  {
    id: "boe-codi-penal",
    autor: "Boletín Oficial del Estado (BOE, Spain’s Official State Gazette)",
    titol: "Ley Orgánica 10/1995, del Código Penal (Spanish Criminal Code; consolidated text, last updated 9 April 2026)",
    any: "1995",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444",
    consultat: "2026-12-15"
  },
  {
    id: "boe-llei-17-2020",
    autor: "Boletín Oficial del Estado (BOE, Spain’s Official State Gazette)",
    titol: "Ley 17/2020, de 22 de diciembre, de modificación de la Ley 5/2008, del derecho de las mujeres a erradicar la violencia machista (amendment to the Catalan law on women’s right to eradicate gender-based violence)",
    any: "2020",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-464",
    consultat: "2026-12-15"
  },
  {
    id: "boe-lo-10-2022",
    autor: "Boletín Oficial del Estado (BOE, Spain’s Official State Gazette)",
    titol: "Ley Orgánica 10/2022, de garantía integral de la libertad sexual (comprehensive guarantee of sexual freedom; consolidated text)",
    any: "2022",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-14630",
    consultat: "2026-12-15"
  },
  {
    id: "boe-rd-806-2026",
    autor: "Boletín Oficial del Estado (BOE, Spain’s Official State Gazette)",
    titol: "Real Decreto 806/2026 (dissolution of the Cortes Generales, the Spanish Parliament, and calling of elections)",
    any: "2026",
    url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-20742",
    consultat: "2026-12-15"
  },
  {
    id: "boe-llei-1-1996",
    autor: "Boletín Oficial del Estado (BOE, Spain’s Official State Gazette)",
    titol: "Ley 1/1996, de 10 de enero, de asistencia jurídica gratuita (free legal aid act; consolidated text)",
    any: "1996",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-750",
    consultat: "2026-12-10"
  },
  {
    id: "boe-llei-4-2015",
    autor: "Boletín Oficial del Estado (BOE, Spain’s Official State Gazette)",
    titol: "Ley 4/2015, de 27 de abril, del Estatuto de la víctima del delito (Victims’ Statute Act; consolidated text)",
    any: "2015",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-4606",
    consultat: "2026-12-10"
  },
  {
    id: "boe-lo-1-2004",
    autor: "Boletín Oficial del Estado (BOE, Spain’s Official State Gazette)",
    titol: "Ley Orgánica 1/2004, de 28 de diciembre, de Medidas de Protección Integral contra la Violencia de Género (comprehensive protection against gender-based violence; consolidated text)",
    any: "2004",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-21760",
    consultat: "2026-12-10"
  },
  {
    id: "boe-lecrim",
    autor: "Boletín Oficial del Estado (BOE, Spain’s Official State Gazette)",
    titol: "Real Decreto de 14 de septiembre de 1882 por el que se aprueba la Ley de Enjuiciamiento Criminal (Criminal Procedure Act; consolidated text)",
    any: "1882",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1882-6036",
    consultat: "2026-12-15"
  },
  {
    id: "boe-stc-44-2024",
    autor: "Boletín Oficial del Estado (BOE, Spain’s Official State Gazette)",
    titol: "Sentencia 44/2024 del Tribunal Constitucional (Constitutional Court ruling on the appeal against Catalan Llei 17/2020; BOE no. 99, 23 April 2024)",
    any: "2024",
    url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-8187",
    consultat: "2026-12-15"
  },
  {
    id: "congres-121-000052",
    autor: "Congreso de los Diputados (Spanish Congress of Deputies)",
    titol: "Proyecto de Ley Orgánica para la protección de las personas menores de edad en los entornos digitales (bill on protecting minors in digital environments; file 121/000052, lapsed)",
    any: "2025",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000052",
    consultat: "2026-12-15"
  },
  {
    id: "congres-121-000096",
    autor: "Congreso de los Diputados (Spanish Congress of Deputies)",
    titol: "Proyecto de Ley Orgánica para el buen uso y la gobernanza de la inteligencia artificial (bill on the proper use and governance of artificial intelligence; file 121/000096, lapsed)",
    any: "2026",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000096",
    consultat: "2026-12-15"
  },
  {
    id: "congres-121-000103",
    autor: "Congreso de los Diputados (Spanish Congress of Deputies)",
    titol: "Bill to reform Ley Orgánica 1/1982 (honour, privacy and one’s own image), file 121/000103, lapsed",
    any: "2026",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000103",
    consultat: "2026-12-15"
  },
  {
    id: "bocg-15-a-52-1",
    autor: "Congreso de los Diputados (Spanish Congress of Deputies)",
    titol: "Boletín Oficial de las Cortes Generales, Congreso, serie A, núm. 52-1: Proyecto de Ley Orgánica para la protección de las personas menores de edad en los entornos digitales (bill text as introduced, with the proposed art. 173 bis)",
    any: "2025",
    url: "https://www.congreso.es/public_oficiales/L15/CONG/BOCG/A/BOCG-15-A-52-1.PDF",
    consultat: "2026-12-15"
  },
  {
    id: "bocg-15-a-104-1",
    autor: "Congreso de los Diputados (Spanish Congress of Deputies)",
    titol: "Boletín Oficial de las Cortes Generales, Congreso, serie A, núm. 104-1: Proyecto de Ley Orgánica de protección civil de los derechos al honor, a la intimidad personal y familiar y a la propia imagen (bill text as introduced)",
    any: "2026",
    url: "https://www.congreso.es/public_oficiales/L15/CONG/BOCG/A/BOCG-15-A-104-1.PDF",
    consultat: "2026-12-15"
  },
  {
    id: "bocg-15-d-610",
    autor: "Congreso de los Diputados (Spanish Congress of Deputies)",
    titol: "Boletín Oficial de las Cortes Generales, Congreso, serie D, núm. 610, de 4 de noviembre de 2026 (initiatives that lapsed when Parliament was dissolved)",
    any: "2026",
    url: "https://www.congreso.es/public_oficiales/L15/CONG/BOCG/D/BOCG-15-D-610.PDF",
    consultat: "2026-12-15"
  },
  {
    id: "cgpj-almendralejo",
    autor: "Consejo General del Poder Judicial (CGPJ, Spain’s General Council of the Judiciary)",
    titol: "Imponen la medida de libertad vigilada durante un año a los 15 menores acusados de manipular y difundir imágenes de menores desnudas en Badajoz (one year of supervised probation for the 15 minors accused of manipulating and sharing nude images of minors in Badajoz)",
    any: "2024",
    url: "https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/Imponen-la-medida-de-libertad-vigilada-durante-un-ano-a-los-15-menores-acusados-de-manipular-y-difundir-imagenes-de-menores-desnudas-en-Badajoz",
    consultat: "2026-12-15"
  },
  {
    id: "deeptrace-2019",
    autor: "Deeptrace (now Sensity)",
    titol: "The State of Deepfakes: Landscape, Threats, and Impact (online copy; the original website no longer exists)",
    any: "2019",
    url: "https://axbom.com/content/files/2023/06/deepfake_report.pdf",
    consultat: "2026-12-10"
  },
  {
    id: "ce-faq-article-50",
    autor: "European Commission",
    titol: "Transparency obligations under Article 50 of the AI Act (frequently asked questions)",
    any: "",
    url: "https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act",
    consultat: "2026-12-10"
  },
  {
    id: "eige-2025-violencia-digital",
    autor: "European Institute for Gender Equality (EIGE)",
    titol: "Digital violence shadows through every part of a woman’s life",
    any: "2025",
    url: "https://eige.europa.eu/newsroom/director-corner/digital-violence-shadows-through-every-part-womans-life",
    consultat: "2026-12-10"
  },
  {
    id: "eige-2026-ciberviolencia",
    autor: "European Institute for Gender Equality (EIGE)",
    titol: "Protecting women in the digital age: strengthening EU action against cyber violence",
    any: "2026",
    url: "https://eige.europa.eu/newsroom/news/protecting-women-digital-age-strengthening-eu-action-against-cyber-violence",
    consultat: "2026-12-10"
  },
  {
    id: "pe-omnibus-ia",
    autor: "European Parliament",
    titol: "AI Act: EP approves simplification measures and “nudifier” app ban (press release, 16 June 2026)",
    any: "2026",
    url: "https://www.europarl.europa.eu/news/en/press-room/20260611IPR45207/ai-act-ep-approves-simplification-measures-and-nudifier-app-ban",
    consultat: "2026-12-10",
    verificar: false
  },
  {
    id: "eprs-2025-children-deepfakes",
    autor: "European Parliament, European Parliamentary Research Service (EPRS)",
    titol: "Children and deepfakes",
    any: "2025",
    url: "https://www.europarl.europa.eu/RegData/etudes/BRIE/2025/775855/EPRS_BRI(2025)775855_EN.pdf",
    consultat: "2026-12-10"
  },
  {
    id: "eurlex-rgpd",
    autor: "European Union (EUR-Lex)",
    titol: "Regulation (EU) 2016/679, General Data Protection Regulation (GDPR)",
    any: "2016",
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
    consultat: "2026-12-15"
  },
  {
    id: "eurlex-dsa",
    autor: "European Union (EUR-Lex)",
    titol: "Regulation (EU) 2022/2065, Digital Services Act (DSA)",
    any: "2022",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj",
    consultat: "2026-12-15"
  },
  {
    id: "eurlex-directiva-2024-1385",
    autor: "European Union (EUR-Lex)",
    titol: "Directive (EU) 2024/1385 on combating violence against women and domestic violence",
    any: "2024",
    url: "https://eur-lex.europa.eu/eli/dir/2024/1385/oj",
    consultat: "2026-12-15"
  },
  {
    id: "eurlex-reglament-ia",
    autor: "European Union (EUR-Lex)",
    titol: "Regulation (EU) 2024/1689, Artificial Intelligence Act (AI Act)",
    any: "2024",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
    consultat: "2026-12-15"
  },
  {
    id: "eurlex-omnibus-ia",
    autor: "European Union (EUR-Lex)",
    titol: "Regulation (EU) 2026/1744 of 8 July 2026 (Digital Omnibus on AI), amending the AI Act (OJ L, 24 July 2026)",
    any: "2026",
    url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
    consultat: "2026-12-15",
    verificar: false
  },
  {
    id: "esperanca-telefon",
    autor: "Fundació Ajuda i Esperança (Esperança en línia)",
    titol: "Telèfon de l'Esperança (Barcelona listening line)",
    any: "",
    url: "https://esperancaenlinia.org/que-fem/telefon/",
    consultat: "2026-12-15"
  },
  {
    id: "esperanca-prevencio-suicidi",
    autor: "Fundació Ajuda i Esperança (Esperança en línia)",
    titol: "Telèfon de Prevenció del Suïcidi (Barcelona suicide prevention line)",
    any: "",
    url: "https://esperancaenlinia.org/que-fem/telefon-prevencio-suicidi/",
    consultat: "2026-12-15"
  },
  {
    id: "esperanca-xat-joves",
    autor: "Fundació Ajuda i Esperança (Esperança en línia)",
    titol: "Xat de Suport Emocional per a Adolescents i Joves (WhatsApp emotional support for young people)",
    any: "",
    url: "https://esperancaenlinia.org/que-fem/xat-suport-emocional-joves/",
    consultat: "2026-12-15"
  },
  {
    id: "fsyc-violencies-sexuals",
    autor: "Fundació Salut i Comunitat",
    titol: "Violències sexuals contra les dones: contacte (Consultori sobre violències sexuals: sexual violence advice line)",
    any: "",
    url: "https://www.violenciessexuals.org/contacte/",
    consultat: "2026-12-15"
  },
  {
    id: "anar-memoria-2024",
    autor: "Fundación ANAR",
    titol: "Memoria ANAR 2024 (2024 annual report)",
    any: "2025",
    url: "https://www.anar.org/wp-content/uploads/dlm_uploads/2025/11/MEMORIA_ANAR_2024.pdf",
    consultat: "2026-12-10"
  },
  {
    id: "anar-familia",
    autor: "Fundación ANAR",
    titol: "Teléfono/Chat ANAR de la Familia y los Centros Escolares (line for families and schools)",
    any: "",
    url: "https://www.anar.org/telefono-anar-familia-y-centros-escolares/",
    consultat: "2026-12-15"
  },
  {
    id: "anar-acoso-escolar",
    autor: "Fundación ANAR",
    titol: "Teléfono/Chat del Acoso Escolar (school bullying helpline)",
    any: "",
    url: "https://www.anar.org/telefono-chat-del-acoso-escolar/",
    consultat: "2026-12-10"
  },
  {
    id: "anar-telefon-xat",
    autor: "Fundación ANAR",
    titol: "Teléfono/Chat ANAR (helpline and chat for children and teenagers)",
    any: "",
    url: "https://www.anar.org/que-hacemos/telefono-chat-anar/",
    consultat: "2026-12-15"
  },
  {
    id: "anar-caracteristiques-linies",
    autor: "Fundación ANAR",
    titol: "Características de las líneas de ayuda (features of the helplines)",
    any: "",
    url: "https://www.anar.org/caracteristicas-lineas-de-ayuda/",
    consultat: "2026-12-15"
  },
  {
    id: "gencat-112",
    autor: "Generalitat de Catalunya (Catalan Government)",
    titol: "112 Emergències (Catalonia’s emergency number)",
    any: "",
    url: "https://112.gencat.cat",
    consultat: "2026-12-15"
  },
  {
    id: "gencat-infancia-respon",
    autor: "Generalitat de Catalunya (Catalan Government)",
    titol: "totok.cat: Infància Respon, 116 111 (helpline for children and teenagers)",
    any: "",
    url: "https://www.totok.cat/",
    consultat: "2026-12-15"
  },
  {
    id: "gencat-usav",
    autor: "Generalitat de Catalunya (Catalan Government), Departament d’Educació i Formació Professional",
    titol: "Unitat de Suport a l'Alumnat en situació de Violència (USAV; support unit for students facing violence)",
    any: "2026",
    url: "https://xtec.gencat.cat/ca/alumnat/violencies/usav/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-treball-assetjament",
    autor: "Generalitat de Catalunya (Catalan Government), Departament d’Empresa i Treball",
    titol: "Discriminació, assetjament sexual i assetjament moral a la feina (discrimination, sexual harassment and bullying at work)",
    any: "",
    url: "https://treball.gencat.cat/ca/informacio/preguntes_i_respostes/discriminacio-assetjament-sexual/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-inspeccio-denunciar",
    autor: "Generalitat de Catalunya (Catalan Government), Departament d’Empresa i Treball",
    titol: "Inspecció de Treball: com denunciar (Labour Inspectorate: how to report)",
    any: "",
    url: "https://treball.gencat.cat/ca/ambits/inspeccio/atencio_ciutadana/denunciar/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-900-900-120",
    autor: "Generalitat de Catalunya (Catalan Government), Departament d’Igualtat i Feminisme",
    titol: "Línia d’atenció contra la violència masclista 900 900 120 (helpline against gender-based violence)",
    any: "",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/linia-datencio-contra-la-violencia-masclista-900-900-120-/",
    consultat: "2026-12-15"
  },
  {
    id: "gencat-sie-digital",
    autor: "Generalitat de Catalunya (Catalan Government), Departament d’Igualtat i Feminisme",
    titol: "SIE Digital: Servei d’Intervenció Especialitzada en Violències Masclistes Digitals (specialised service for digital gender-based violence)",
    any: "",
    url: "https://siedigital.gencat.cat/",
    consultat: "2026-12-15"
  },
  {
    id: "gencat-sie",
    autor: "Generalitat de Catalunya (Catalan Government), Departament d’Igualtat i Feminisme",
    titol: "Serveis d'intervenció especialitzada (SIE) (specialist services for gender-based violence)",
    any: "",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/serveis-dintervencio-especialitzada-en-violencia-masclista-SIE-/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-xarxa-sai",
    autor: "Generalitat de Catalunya (Catalan Government), Departament d’Igualtat i Feminisme",
    titol: "Xarxa SAI LGBTI (Catalan network of LGBTI+ support services)",
    any: "2026",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/lgbti/xarxa-sai/",
    consultat: "2026-12-15"
  },
  {
    id: "mossos-violencies-digitals",
    autor: "Generalitat de Catalunya (Catalan Government), Mossos d’Esquadra",
    titol: "Violències masclistes digitals (Mossos safety advice, with the WhatsApp line 601 00 11 22 and the crime-victim information line)",
    any: "",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-masclistes-digitals/",
    consultat: "2026-12-15"
  },
  {
    id: "mossos-violencies-sexuals",
    autor: "Generalitat de Catalunya (Catalan Government), Mossos d’Esquadra",
    titol: "Consells per evitar les violències sexuals entre la gent jove (Mossos advice on sexual violence among young people, with support contacts)",
    any: "",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-sexuals/index.html",
    consultat: "2026-12-15"
  },
  {
    id: "portaljuridic-llei-5-2008",
    autor: "Generalitat de Catalunya (Catalan Government), Portal Jurídic de Catalunya",
    titol: "Llei 5/2008, del 24 d’abril, del dret de les dones a erradicar la violència masclista (Catalan law on women’s right to eradicate gender-based violence; consolidated text)",
    any: "2008",
    url: "https://portaljuridic.gencat.cat/eli/es-ct/l/2008/04/24/5",
    consultat: "2026-12-15"
  },
  {
    id: "seujudicial-oavd",
    autor: "Generalitat de Catalunya (Catalan Government), Seu judicial electrònica",
    titol: "Oficines d'atenció a les víctimes del delicte (crime victim support offices)",
    any: "",
    url: "https://seujudicial.gencat.cat/ca/que-cal-fer-si/soc-victima-de/soc-victima-dun-delicte/oficines-datencio-a-les-victimes-del-delicte",
    consultat: "2026-12-15"
  },
  {
    id: "moncloa-informe-ia-2026",
    autor: "Gobierno de España (La Moncloa, Government of Spain)",
    titol: "Informe técnico sobre la posible responsabilidad penal derivada de la generación y difusión de contenidos sexuales y pornografía infantil mediante IA en redes sociales (technical report on possible criminal liability for generating and sharing sexual content and child sexual abuse material with AI on social media)",
    any: "2026",
    url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/presidencia/Documents/2026/170226-informe-delitos-redes-sociales.pdf",
    consultat: "2026-12-15"
  },
  {
    id: "moncloa-nota-2026",
    autor: "Gobierno de España (La Moncloa, Government of Spain)",
    titol: "El Gobierno solicita a la Fiscalía que investigue posibles delitos de pornografía infantil y trato degradante contra menores en redes sociales (press release presenting the report, 17 February 2026)",
    any: "2026",
    url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/presidencia/paginas/2026/170226-fiscalia-delitos-pornografia-infantil-redes.aspx",
    consultat: "2026-12-15"
  },
  {
    id: "google-retirada-contingut-sexual",
    autor: "Google",
    titol: "Remove personal sexual content from Google Search (Google Search Help)",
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
    autor: "Guardia Civil",
    titol: "De forma telemática: denuncia electrónica (online reports)",
    any: "",
    url: "https://web.guardiacivil.es/es/tramites/denuncias/denuncia-electronica/",
    consultat: "2026-12-10"
  },
  {
    id: "icab-soj",
    autor: "Il·lustre Col·legi de l’Advocacia de Barcelona (ICAB, Barcelona Bar Association)",
    titol: "Servei d'Orientació Jurídica: punts SOJ (legal guidance service points)",
    any: "",
    url: "https://www.icab.cat/ca/serveis-al-ciutada/justicia-gratuita/servei-d-orientacio-juridica-punts-soj/index.html",
    consultat: "2026-12-15"
  },
  {
    id: "incibe-017",
    autor: "Instituto Nacional de Ciberseguridad (INCIBE, Spain’s National Cybersecurity Institute)",
    titol: "017, Tu Ayuda en Ciberseguridad (cybersecurity helpline)",
    any: "",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad",
    consultat: "2026-12-15"
  },
  {
    id: "incibe-017-faq",
    autor: "Instituto Nacional de Ciberseguridad (INCIBE, Spain’s National Cybersecurity Institute)",
    titol: "017, Tu Ayuda en Ciberseguridad: preguntas frecuentes (FAQ)",
    any: "",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad/faq",
    consultat: "2026-12-15"
  },
  {
    id: "iwf-2025",
    autor: "Internet Watch Foundation (IWF)",
    titol: "Annual Data & Insights Report 2025 (executive summary)",
    any: "2026",
    url: "https://www.iwf.org.uk/annual-data-insights-report-2025/executive-summary/",
    consultat: "2026-12-15"
  },
  {
    id: "iwf-ia-2025",
    autor: "Internet Watch Foundation (IWF)",
    titol: "AI-Generated Child Sexual Abuse Material (Annual Data & Insights Report 2025)",
    any: "2026",
    url: "https://www.iwf.org.uk/annual-data-insights-report-2025/emerging-and-persistent-harms/ai-generated-child-sexual-abuse-material/",
    consultat: "2026-12-15"
  },
  {
    id: "iwf-noticia-2026",
    autor: "Internet Watch Foundation (IWF)",
    titol: "‘Dangerous’ AI child sexual abuse reaches record high as public backs clampdown on ‘uncensored’ tools (news release, 24 March 2026)",
    any: "2026",
    url: "https://www.iwf.org.uk/news-media/news/dangerous-ai-child-sexual-abuse-reaches-record-high-as-public-backs-clampdown-on-uncensored-tools/",
    consultat: "2026-12-15"
  },
  {
    id: "malesurvivor-forum",
    autor: "MaleSurvivor",
    titol: "MaleSurvivor support forum: terms",
    any: "",
    url: "https://forum.malesurvivor.org/help/terms/",
    consultat: "2026-12-10"
  },
  {
    id: "igualdad-016",
    autor: "Ministerio de Igualdad (Spanish Ministry of Equality)",
    titol: "016: service for victims of all forms of violence against women",
    any: "",
    url: "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/",
    consultat: "2026-12-15"
  },
  {
    id: "sanidad-024",
    autor: "Ministerio de Sanidad (Spanish Ministry of Health)",
    titol: "024. Línea de atención a la conducta suicida (suicidal behaviour helpline)",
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
    titol: "Pandora's Aquarium: Community, How to join, Community guidelines and Terms of Service",
    any: "",
    url: "https://pandys.org/community/",
    consultat: "2026-12-15"
  },
  {
    id: "policia-ovd",
    autor: "Policía Nacional (Spanish National Police)",
    titol: "Oficina Virtual de Denuncias (online report office)",
    any: "",
    url: "https://denuncias.policia.es/",
    consultat: "2026-12-10"
  },
  {
    id: "save-the-children-2025",
    autor: "Save the Children España",
    titol: "Redes que atrapan. La explotación sexual de la infancia y la adolescencia en entornos digitales (Networks that trap: sexual exploitation of children and teenagers in digital environments)",
    any: "2025",
    url: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    consultat: "2026-12-10",
    verificar: false
  },
  {
    id: "save-the-children-nota-2026",
    autor: "Save the Children España",
    titol: "Las denuncias por abusos sexuales digitales contra niños y niñas aumentan un 13% en dos años (press release, 29 January 2026)",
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
    autor: "Universitat de Barcelona (UB), Unitat d’Igualtat",
    titol: "Igualtat (Equality Unit home page: contacts and address)",
    any: "",
    url: "https://web.ub.edu/ca/web/igualtat",
    consultat: "2026-12-15"
  },
  {
    id: "ub-igualtat-protocol",
    autor: "Universitat de Barcelona (UB), Unitat d’Igualtat",
    titol: "Protocol (Equality Unit page on the protocol against gender-based and LGBTIQ+-phobic violence)",
    any: "",
    url: "https://web.ub.edu/ca/web/igualtat/protocol",
    consultat: "2026-12-15"
  },
  {
    id: "ub-protocol-pdf",
    autor: "Universitat de Barcelona (UB), Unitat d’Igualtat",
    titol: "Protocol against gender-based and LGBTIQ+-phobic violence (PDF; approved by the UB Governing Council on 21 October 2025)",
    any: "2025",
    url: "https://seu.ub.edu/seupro/documentPublic/download/819685",
    consultat: "2026-12-15"
  }
];
