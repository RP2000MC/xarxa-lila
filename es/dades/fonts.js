/* ==========================================================================
   FUENTES (sección «Fuentes», al final de informacio.html)
   --------------------------------------------------------------------------
   Lista completa de fuentes de la web. Aparecen en la página en este mismo
   orden, así que mantenedla ordenada alfabéticamente por «autor».
   Cada fuente es un bloque { … } separado por comas. Campos:
     id        → identificador corto, sin espacios ni acentos (ej.: "boe-codi-penal").
                 Sirve para enlazarla desde otra página: informacio.html#font-boe-codi-penal
                 No lo cambiéis: es igual en todos los idiomas.
     autor     → quién la publica (organismo, entidad o empresa).
     titol     → título del documento o de la página (es el texto del enlace).
                 Los títulos oficiales se dejan en su idioma original; si hace
                 falta, se añade una traducción entre paréntesis.
     any       → año de publicación. Si no se sabe, dejadlo vacío: "".
     url       → enlace a la fuente oficial.
     consultat → fecha en la que alguien del equipo la abrió y la comprobó (AAAA-MM-DD).
     verificar → (opcional) true = aparece la etiqueta amarilla VERIFICAR.
   Cuando añadáis una ley a lleis.js o una cifra a xifres.js, añadid aquí la fuente.
   No uséis comillas dobles (") dentro de los textos: usad « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.fonts = [
  {
    id: "aepd-canal-prioritari",
    autor: "Agencia Española de Protección de Datos (AEPD)",
    titol: "Canal prioritario: retirada urgente de contenido sexual o violento publicado sin consentimiento",
    any: "",
    url: "https://www.aepd.es/canalprioritario",
    consultat: "2026-12-10"
  },
  {
    id: "aepd-canal-prioritari-menors",
    autor: "Agencia Española de Protección de Datos (AEPD)",
    titol: "Canal prioritario para menores de 14 a 17 años (sede electrónica)",
    any: "",
    url: "https://sedeaepd.gob.es/sede-electronica/canal-prioritario-menores",
    consultat: "2026-12-10"
  },
  {
    id: "aepd-faq-canal-prioritari",
    autor: "Agencia Española de Protección de Datos (AEPD)",
    titol: "Preguntas frecuentes 1502 y 1503: ¿En qué casos puedo acudir a este canal? ¿En qué casos no puedo acudir a este canal?",
    any: "",
    url: "https://www.aepd.es/preguntas-frecuentes/15-canal-prioritario-para-contenidos-sensibles-en-internet/FAQ-1502-en-que-casos-puedo-acudir-a-este-canal",
    consultat: "2026-12-10"
  },
  {
    id: "boe-lo-1-1982",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley Orgánica 1/1982, de protección civil del derecho al honor, a la intimidad personal y familiar y a la propia imagen (texto consolidado)",
    any: "1982",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196",
    consultat: "2026-12-10"
  },
  {
    id: "boe-codi-penal",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley Orgánica 10/1995, del Código Penal (texto consolidado, última actualización 9 de abril de 2026)",
    any: "1995",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444",
    consultat: "2026-12-10"
  },
  {
    id: "boe-llei-17-2020",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley 17/2020, de 22 de diciembre, de modificación de la Ley 5/2008, del derecho de las mujeres a erradicar la violencia machista",
    any: "2020",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-464",
    consultat: "2026-12-10"
  },
  {
    id: "boe-lo-10-2022",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley Orgánica 10/2022, de garantía integral de la libertad sexual (texto consolidado)",
    any: "2022",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-14630",
    consultat: "2026-12-10"
  },
  {
    id: "boe-rd-806-2026",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Real Decreto 806/2026 (disolución de las Cortes Generales y convocatoria de elecciones)",
    any: "2026",
    url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-20742",
    consultat: "2026-12-10"
  },
  {
    id: "boe-llei-1-1996",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley 1/1996, de 10 de enero, de asistencia jurídica gratuita (texto consolidado)",
    any: "1996",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-750",
    consultat: "2026-12-10"
  },
  {
    id: "boe-llei-4-2015",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley 4/2015, de 27 de abril, del Estatuto de la víctima del delito (texto consolidado)",
    any: "2015",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-4606",
    consultat: "2026-12-10"
  },
  {
    id: "boe-lo-1-2004",
    autor: "Boletín Oficial del Estado (BOE)",
    titol: "Ley Orgánica 1/2004, de 28 de diciembre, de Medidas de Protección Integral contra la Violencia de Género (texto consolidado)",
    any: "2004",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-21760",
    consultat: "2026-12-10"
  },
  {
    id: "ce-faq-article-50",
    autor: "Comisión Europea",
    titol: "Transparency obligations under Article 50 of the AI Act (preguntas frecuentes)",
    any: "",
    url: "https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act",
    consultat: "2026-12-10"
  },
  {
    id: "congres-121-000052",
    autor: "Congreso de los Diputados",
    titol: "Proyecto de Ley Orgánica de protección de las personas menores de edad en los entornos digitales (expediente 121/000052, caducado)",
    any: "2025",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000052",
    consultat: "2026-12-10"
  },
  {
    id: "congres-121-000096",
    autor: "Congreso de los Diputados",
    titol: "Proyecto de Ley Orgánica para el buen uso y la gobernanza de la inteligencia artificial (expediente 121/000096, caducado)",
    any: "2026",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000096",
    consultat: "2026-12-10"
  },
  {
    id: "congres-121-000103",
    autor: "Congreso de los Diputados",
    titol: "Proyecto de reforma de la Ley Orgánica 1/1982 (honor, intimidad y propia imagen), expediente 121/000103, caducado",
    any: "2026",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000103",
    consultat: "2026-12-10"
  },
  {
    id: "cgpj-almendralejo",
    autor: "Consejo General del Poder Judicial (CGPJ)",
    titol: "Imponen la medida de libertad vigilada durante un año a los 15 menores acusados de manipular y difundir imágenes de menores desnudas en Badajoz",
    any: "2024",
    url: "https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/Imponen-la-medida-de-libertad-vigilada-durante-un-ano-a-los-15-menores-acusados-de-manipular-y-difundir-imagenes-de-menores-desnudas-en-Badajoz",
    consultat: "2026-12-10"
  },
  {
    id: "deeptrace-2019",
    autor: "Deeptrace (ahora Sensity)",
    titol: "The State of Deepfakes: Landscape, Threats, and Impact (copia en línea; la web original ya no existe)",
    any: "2019",
    url: "https://axbom.com/content/files/2023/06/deepfake_report.pdf",
    consultat: "2026-12-10"
  },
  {
    id: "esperanca-telefon",
    autor: "Fundació Ajuda i Esperança (Esperança en línia)",
    titol: "Telèfon de l'Esperança (línea de escucha de Barcelona)",
    any: "",
    url: "https://esperancaenlinia.org/que-fem/telefon/",
    consultat: "2026-12-10"
  },
  {
    id: "esperanca-prevencio-suicidi",
    autor: "Fundació Ajuda i Esperança (Esperança en línia)",
    titol: "Telèfon de Prevenció del Suïcidi (Teléfono de Prevención del Suicidio de Barcelona)",
    any: "",
    url: "https://esperancaenlinia.org/que-fem/telefon-prevencio-suicidi/",
    consultat: "2026-12-10"
  },
  {
    id: "esperanca-xat-joves",
    autor: "Fundació Ajuda i Esperança (Esperança en línia)",
    titol: "Xat de Suport Emocional per a Adolescents i Joves (chat de apoyo emocional para jóvenes)",
    any: "",
    url: "https://esperancaenlinia.org/que-fem/xat-suport-emocional-joves/",
    consultat: "2026-12-10"
  },
  {
    id: "anar-memoria-2024",
    autor: "Fundación ANAR",
    titol: "Memoria ANAR 2024",
    any: "2025",
    url: "https://www.anar.org/wp-content/uploads/dlm_uploads/2025/11/MEMORIA_ANAR_2024.pdf",
    consultat: "2026-12-10"
  },
  {
    id: "anar-familia",
    autor: "Fundación ANAR",
    titol: "Teléfono/Chat ANAR de la Familia y los Centros Escolares",
    any: "",
    url: "https://www.anar.org/telefono-anar-familia-y-centros-escolares/",
    consultat: "2026-12-10"
  },
  {
    id: "anar-acoso-escolar",
    autor: "Fundación ANAR",
    titol: "Teléfono/Chat del Acoso Escolar",
    any: "",
    url: "https://www.anar.org/telefono-chat-del-acoso-escolar/",
    consultat: "2026-12-10"
  },
  {
    id: "fsyc-violencies-sexuals",
    autor: "Fundación Salud y Comunidad",
    titol: "Violències sexuals contra les dones: contacte (servicio de asesoramiento jurídico sobre violencias sexuales)",
    any: "",
    url: "https://www.violenciessexuals.org/contacte/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-usav",
    autor: "Generalitat de Catalunya, Departament d'Educació i Formació Professional",
    titol: "Unitat de Suport a l'Alumnat en situació de Violència (USAV; unidad de apoyo al alumnado en situación de violencia)",
    any: "2026",
    url: "https://xtec.gencat.cat/ca/alumnat/violencies/usav/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-treball-assetjament",
    autor: "Generalitat de Catalunya, Departament d'Empresa i Treball",
    titol: "Discriminació, assetjament sexual i assetjament moral a la feina (discriminación, acoso sexual y acoso moral en el trabajo)",
    any: "",
    url: "https://treball.gencat.cat/ca/informacio/preguntes_i_respostes/discriminacio-assetjament-sexual/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-inspeccio-denunciar",
    autor: "Generalitat de Catalunya, Departament d'Empresa i Treball",
    titol: "Inspecció de Treball: com denunciar (Inspección de Trabajo: cómo denunciar)",
    any: "",
    url: "https://treball.gencat.cat/ca/ambits/inspeccio/atencio_ciutadana/denunciar/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-900-900-120",
    autor: "Generalitat de Catalunya, Departament d'Igualtat i Feminisme",
    titol: "Línia d'atenció contra la violència masclista 900 900 120 (Línea de atención contra la violencia machista)",
    any: "",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/linia-datencio-contra-la-violencia-masclista-900-900-120-/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-sie-digital",
    autor: "Generalitat de Catalunya, Departament d'Igualtat i Feminisme",
    titol: "SIE Digital: Servei d'Intervenció Especialitzada en Violències Masclistes Digitals (Servicio de Intervención Especializada en Violencias Machistas Digitales)",
    any: "",
    url: "https://siedigital.gencat.cat/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-sie",
    autor: "Generalitat de Catalunya, Departament d'Igualtat i Feminisme",
    titol: "Serveis d'intervenció especialitzada (SIE) (servicios de intervención especializada en violencia machista)",
    any: "",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/serveis-dintervencio-especialitzada-en-violencia-masclista-SIE-/",
    consultat: "2026-12-10"
  },
  {
    id: "gencat-xarxa-sai",
    autor: "Generalitat de Catalunya, Departament d'Igualtat i Feminisme",
    titol: "Xarxa SAI LGBTI (red catalana de servicios de atención LGBTI+)",
    any: "2026",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/lgbti/xarxa-sai/",
    consultat: "2026-12-10"
  },
  {
    id: "portaljuridic-llei-5-2008",
    autor: "Generalitat de Catalunya, Portal Jurídic de Catalunya",
    titol: "Llei 5/2008, del 24 d'abril, del dret de les dones a erradicar la violència masclista (Ley 5/2008, de 24 de abril, del derecho de las mujeres a erradicar la violencia machista; texto consolidado)",
    any: "2008",
    url: "https://portaljuridic.gencat.cat/eli/es-ct/l/2008/04/24/5",
    consultat: "2026-12-10"
  },
  {
    id: "moncloa-informe-ia-2026",
    autor: "Gobierno de España (La Moncloa)",
    titol: "Informe técnico sobre la posible responsabilidad penal derivada de la generación y difusión de contenidos sexuales y pornografía infantil mediante IA en redes sociales",
    any: "2026",
    url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/presidencia/Documents/2026/170226-informe-delitos-redes-sociales.pdf",
    consultat: "2026-12-10"
  },
  {
    id: "google-retirada-contingut-sexual",
    autor: "Google",
    titol: "Remove personal sexual content from Google Search (ayuda de la Búsqueda de Google)",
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
    titol: "De forma telemática: denuncia electrónica",
    any: "",
    url: "https://web.guardiacivil.es/es/tramites/denuncias/denuncia-electronica/",
    consultat: "2026-12-10"
  },
  {
    id: "icab-soj",
    autor: "Ilustre Colegio de la Abogacía de Barcelona (ICAB)",
    titol: "Servei d'Orientació Jurídica: punts SOJ (puntos del Servicio de Orientación Jurídica)",
    any: "",
    url: "https://www.icab.cat/ca/serveis-al-ciutada/justicia-gratuita/servei-d-orientacio-juridica-punts-soj/index.html",
    consultat: "2026-12-10"
  },
  {
    id: "eige-2025-violencia-digital",
    autor: "Instituto Europeo de la Igualdad de Género (EIGE)",
    titol: "Digital violence shadows through every part of a woman's life",
    any: "2025",
    url: "https://eige.europa.eu/newsroom/director-corner/digital-violence-shadows-through-every-part-womans-life",
    consultat: "2026-12-10"
  },
  {
    id: "eige-2026-ciberviolencia",
    autor: "Instituto Europeo de la Igualdad de Género (EIGE)",
    titol: "Protecting women in the digital age: strengthening EU action against cyber violence",
    any: "2026",
    url: "https://eige.europa.eu/newsroom/news/protecting-women-digital-age-strengthening-eu-action-against-cyber-violence",
    consultat: "2026-12-10"
  },
  {
    id: "incibe-017",
    autor: "Instituto Nacional de Ciberseguridad (INCIBE)",
    titol: "017, Tu Ayuda en Ciberseguridad",
    any: "",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad",
    consultat: "2026-12-10"
  },
  {
    id: "iwf-2025",
    autor: "Internet Watch Foundation (IWF)",
    titol: "Annual Data & Insights Report 2025 (resumen ejecutivo)",
    any: "2026",
    url: "https://www.iwf.org.uk/annual-data-insights-report-2025/executive-summary/",
    consultat: "2026-12-10"
  },
  {
    id: "malesurvivor-forum",
    autor: "MaleSurvivor",
    titol: "MaleSurvivor support forum: terms (normas del foro)",
    any: "",
    url: "https://forum.malesurvivor.org/help/terms/",
    consultat: "2026-12-10"
  },
  {
    id: "igualdad-016",
    autor: "Ministerio de Igualdad (Gobierno de España)",
    titol: "016: servicio de atención a las víctimas de todas las formas de violencia contra las mujeres",
    any: "",
    url: "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/",
    consultat: "2026-12-10"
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
    titol: "Pandora's Aquarium: Community, How to join and Terms of Service (comunidad, cómo unirse y normas)",
    any: "",
    url: "https://pandys.org/community/",
    consultat: "2026-12-10"
  },
  {
    id: "pe-omnibus-ia",
    autor: "Parlamento Europeo",
    titol: "AI Act: EP approves simplification measures and “nudifier” app ban (nota de prensa del 16 de junio de 2026 sobre la aprobación del Ómnibus de IA y la prohibición de las aplicaciones para «desnudar»)",
    any: "2026",
    url: "https://www.europarl.europa.eu/news/en/press-room/20260611IPR45207/ai-act-ep-approves-simplification-measures-and-nudifier-app-ban",
    consultat: "2026-12-10",
    verificar: false
  },
  {
    id: "eprs-2025-children-deepfakes",
    autor: "Parlamento Europeo, Servicio de Estudios (EPRS)",
    titol: "Children and deepfakes",
    any: "2025",
    url: "https://www.europarl.europa.eu/RegData/etudes/BRIE/2025/775855/EPRS_BRI(2025)775855_EN.pdf",
    consultat: "2026-12-10"
  },
  {
    id: "policia-ovd",
    autor: "Policía Nacional",
    titol: "Oficina Virtual de Denuncias",
    any: "",
    url: "https://denuncias.policia.es/",
    consultat: "2026-12-10"
  },
  {
    id: "save-the-children-2025",
    autor: "Save the Children España",
    titol: "Redes que atrapan. La explotación sexual de la infancia y la adolescencia en entornos digitales",
    any: "2025",
    url: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    consultat: "2026-12-10",
    verificar: false
  },
  {
    id: "security-hero-2023",
    autor: "Security Hero",
    titol: "2023 State of Deepfakes",
    any: "2023",
    url: "https://www.securityhero.io/state-of-deepfakes/",
    consultat: "2026-12-10"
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
    id: "eurlex-rgpd",
    autor: "Unión Europea (EUR-Lex)",
    titol: "Reglamento (UE) 2016/679, general de protección de datos (RGPD)",
    any: "2016",
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
    consultat: "2026-12-10"
  },
  {
    id: "eurlex-dsa",
    autor: "Unión Europea (EUR-Lex)",
    titol: "Reglamento (UE) 2022/2065, de servicios digitales (DSA)",
    any: "2022",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj",
    consultat: "2026-12-10"
  },
  {
    id: "eurlex-directiva-2024-1385",
    autor: "Unión Europea (EUR-Lex)",
    titol: "Directiva (UE) 2024/1385, sobre la lucha contra la violencia contra las mujeres y la violencia doméstica",
    any: "2024",
    url: "https://eur-lex.europa.eu/eli/dir/2024/1385/oj",
    consultat: "2026-12-10"
  },
  {
    id: "eurlex-reglament-ia",
    autor: "Unión Europea (EUR-Lex)",
    titol: "Reglamento (UE) 2024/1689, de inteligencia artificial (AI Act)",
    any: "2024",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
    consultat: "2026-12-10"
  },
  {
    id: "eurlex-omnibus-ia",
    autor: "Unión Europea (EUR-Lex)",
    titol: "Reglamento (UE) 2026/1744, de 8 de julio de 2026 (Ómnibus digital sobre IA), que modifica el Reglamento de IA (DO L, 24 de julio de 2026)",
    any: "2026",
    url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng",
    consultat: "2026-12-10",
    verificar: false
  }
];
