/* ==========================================================================
   TELÈFONS I SERVEIS D'AJUDA
   --------------------------------------------------------------------------
   Aquest fitxer el pot editar qualsevol persona, sense saber programar.
   Cada servei és un bloc { … } separat per comes. Camps:
     id         → nom curt intern, sense espais ni accents (no surt a la web).
     nom        → nom del servei, tal com surt a la web.
     numero     → número per trucar, com a text ("112", "900 900 120"…).
                  Si el servei no té telèfon per trucar, deixeu-ho buit: "".
     descripcio → 1 o 2 frases: què fa i per a qui és. Admet **negreta**.
     horari     → horari i cost (gratuït, confidencial…).
     altres     → altres canals: WhatsApp, Telegram, correu, xat…
                  Enllaços: [text](https://…) i correus: [correu](mailto:x@y).
     url        → web oficial del servei (no una notícia).
     etiquetes  → a quines llistes de la web surt el servei:
                    "emergencia"   → pas 1 de «Si t'ha passat a tu» (el més urgent)
                    "victimes"     → llista completa de telèfons per a víctimes
                    "menors"       → serveis per a menors d'edat
                    "testimonis"   → «Si t'ho han enviat» (testimonis)
                    "salut-mental" → suport emocional
     verificar  → true = surt l'etiqueta groga VERIFICAR. Canvieu-ho a false
                  quan algú de l'equip ho hagi comprovat a la web oficial.
   L'ORDRE IMPORTA: els serveis surten a cada llista en l'ordre d'aquest
   fitxer. Els més importants van primer.
   Dades comprovades per una segona persona el 2026-12-10. Tot el que va entre
   [CLAUDÀTORS] és pendent d'omplir o de comprovar.
   No feu servir cometes dobles (") dins dels textos: feu servir « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.contactes = [
  {
    id: "112",
    nom: "112 · Emergències",
    numero: "112",
    descripcio: "Si estàs en perill ara mateix o algú t'amenaça, truca al 112. Serveix per a qualsevol emergència.",
    horari: "Gratuït. 24 hores, 365 dies.",
    altres: "També hi ha un servei de videoconferència en llengua de signes, 24 hores.",
    url: "https://112.gencat.cat",
    etiquetes: ["emergencia", "victimes"],
    verificar: false
  },
  {
    id: "016",
    nom: "016 · Atenció a totes les formes de violència contra les dones",
    numero: "016",
    descripcio: "Servei del Ministeri d'Igualtat: informació, atenció psicosocial i assessorament jurídic. També hi poden trucar la teva família o les teves amistats.",
    horari: "Gratuït i confidencial. 24 hores; assessorament jurídic cada dia de 8 a 22 h. Atenció telefònica en 53 idiomes. En molts mòbils venuts a Espanya, les trucades al 016 no queden al registre de trucades: revisa l'historial i esborra-la si hi apareix.",
    altres: "WhatsApp 600 000 016 (només missatges) · [correu](mailto:016-online@igualdad.gob.es) · xat 24 h al web · telèfon de text (DTS) per a persones sordes: 900 116 016",
    url: "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "900-900-120",
    nom: "900 900 120 · Línia d'atenció contra la violència masclista (Generalitat)",
    numero: "900 900 120",
    descripcio: "L'atén un equip de psicòlogues i advocades: t'escolten, t'orienten i, si cal, activen els serveis d'emergència. Hi pots trucar tu, algú del teu entorn o un professional.",
    horari: "Gratuït i confidencial. 24 hores, 365 dies. Atenció en 124 idiomes.",
    altres: "[Correu](mailto:900900120@gencat.cat), amb el mateix horari.",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/linia-datencio-contra-la-violencia-masclista-900-900-120-/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "sie-digital",
    nom: "SIE Digital · Servei especialitzat en violències masclistes digitals (Generalitat)",
    numero: "670 70 70 90",
    descripcio: "**El servei públic català especialitzat en violència masclista a internet**, inclosa la difusió d'imatges íntimes sense consentiment i les imatges falses creades amb IA. Ofereix suport jurídic, psicològic i tècnic a dones que viuen a Catalunya, i també al seu entorn i a professionals.",
    horari: "Trucada confidencial. De dilluns a dijous de 9 a 19 h i divendres de 9 a 15 h (no és 24 h).",
    altres: "[WhatsApp](https://wa.me/34670707090) · [Telegram @siedigital](https://t.me/siedigital) · [correu](mailto:atencio.siedigital.igualtat@gencat.cat) · xat i formulari segur al web · presencial amb cita prèvia",
    url: "https://siedigital.gencat.cat/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "017-incibe",
    nom: "017 · Línia d'ajuda en ciberseguretat (INCIBE)",
    numero: "017",
    descripcio: "Equip tècnic, psicosocial i legal que t'orienta si s'ha publicat contingut teu sense permís o si et fan xantatge. Atén persones adultes, menors, famílies i docents. No és un canal per denunciar.",
    horari: "Gratuït i confidencial. Cada dia de 8 a 23 h. No es graven les trucades.",
    altres: "WhatsApp 900 116 117 (desa'l primer als contactes) · Telegram @INCIBE017 · [formulari web](https://www.incibe.es/linea-de-ayuda-en-ciberseguridad/formulario017)",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad",
    etiquetes: ["emergencia", "victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "anar",
    nom: "Fundació ANAR · Telèfon i xat per a infants i adolescents",
    numero: "900 20 20 10",
    descripcio: "Si tens menys de 18 anys, aquí t'escolten i t'ajuden, a qualsevol hora i a tot l'Estat.",
    horari: "Gratuït i confidencial. 24 hores, tot l'any.",
    altres: "Xat 24 h: [chatanar.es](https://chatanar.es) (tria «Menor de edad»)",
    url: "https://www.anar.org/",
    etiquetes: ["emergencia", "victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "024",
    nom: "024 · Línia d'atenció a la conducta suïcida",
    numero: "024",
    descripcio: "Si tens pensaments de fer-te mal o de suïcidi, o et preocupa algú, truca al 024. T'hi atenen professionals.",
    horari: "Gratuït i confidencial. 24 hores, 365 dies, a tot l'Estat.",
    altres: "També xat en línia (amb Creu Roja) i videointerpretació en llengua de signes. Si la teva vida corre perill ara mateix, truca al 112.",
    url: "https://www.sanidad.gob.es/ca/linea024/home.htm",
    etiquetes: ["emergencia", "victimes", "salut-mental"],
    verificar: false
  },
  {
    id: "infancia-respon",
    nom: "116 111 · Infància Respon (Generalitat)",
    numero: "116 111",
    descripcio: "Per a infants i adolescents que pateixen violència, assetjament o ciberassetjament, i per a qualsevol persona que conegui un cas.",
    horari: "Gratuït. 24 hores, 365 dies.",
    altres: "WhatsApp 677 484 322 · xat a [totok.cat](https://www.totok.cat/)",
    url: "https://www.totok.cat/",
    etiquetes: ["victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "mossos-whatsapp",
    nom: "Mossos d'Esquadra · WhatsApp per a violència masclista",
    numero: "",
    descripcio: "Informació i assessorament policial per a violència masclista, per exemple si tens dubtes abans de denunciar. **No substitueix el 112 ni la denúncia.**",
    horari: "24 hores, 365 dies. Atenció no urgent.",
    altres: "WhatsApp **601 00 11 22** · [correu](mailto:mossos.atenciovictimes@gencat.cat) · Per denunciar: a qualsevol comissaria, les 24 hores.",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-masclistes-digitals/",
    etiquetes: ["victimes", "testimonis"],
    verificar: false
  },
  {
    id: "oavd",
    nom: "Oficines d'Atenció a la Víctima del Delicte (OAVD, Generalitat)",
    numero: "900 12 18 84",
    descripcio: "T'informen dels teus drets i t'acompanyen abans, durant i després del procés judicial: ordres de protecció, assistència jurídica gratuïta, ajuts i suport psicològic. També abans de denunciar.",
    horari: "Gratuït. De dilluns a divendres, de 8 a 22 h.",
    altres: "El telèfon és la línia d'informació de la Generalitat per a víctimes de delictes (Servei d'Informació i Orientació Telemàtica de Víctimes de Delictes) · [Correu](mailto:infovictimesdelicte.justicia@gencat.cat)",
    url: "https://seujudicial.gencat.cat/ca/que-cal-fer-si/soc-victima-de/soc-victima-dun-delicte/oficines-datencio-a-les-victimes-del-delicte",
    etiquetes: ["victimes"],
    verificar: false
  },
  {
    id: "sara-barcelona",
    nom: "SARA · Servei d'Atenció, Recuperació i Acollida (Ajuntament de Barcelona)",
    numero: "900 922 357",
    descripcio: "Servei municipal de Barcelona per a dones, infants i adolescents que pateixen violència masclista: atenció psicològica i social, assessorament legal i acompanyament. Amb aquest mateix número també pots demanar cita als PIAD (punts d'informació per a dones a cada districte).",
    horari: "Gratuït, amb cita prèvia (consulta l'horari al web). Urgències sense cita: de dilluns a divendres (no festius), de 9 a 13 h, al c/ Marie Curie 16.",
    altres: "De 12 a 17 anys (SARA Jove): 932 915 959 o [correu](mailto:sara.jove@bcn.cat) · Fora de l'horari del SARA: CUESB, 900 703 030 (gratuït)",
    url: "https://ajuntament.barcelona.cat/dones/ca/serveis-i-programes/servei-atencio-recuperacio-i-acollida",
    etiquetes: ["victimes", "menors"],
    verificar: false
  },
  {
    id: "anar-families",
    nom: "Fundació ANAR · Línia per a persones adultes, famílies i escoles",
    numero: "600 50 51 52",
    descripcio: "Per a mares, pares, docents i altres persones adultes que volen ajudar un infant o un adolescent.",
    horari: "Gratuït i confidencial. 24 hores, cada dia. L'atenen psicòlegs i psicòlogues.",
    altres: "També per xat a [chatanar.es](https://chatanar.es) (tria «Adulto/a»)",
    url: "https://www.anar.org/telefono-anar-familia-y-centros-escolares/",
    etiquetes: ["menors", "testimonis"],
    verificar: false
  },
  {
    id: "prevencio-suicidi-bcn",
    nom: "Telèfon de Prevenció del Suïcidi de Barcelona",
    numero: "900 925 555",
    descripcio: "Per parlar si tens pensaments de suïcidi o passes un moment molt difícil. L'atén voluntariat format i supervisat per psicòlegs.",
    horari: "Gratuït. 24 hores, 365 dies.",
    altres: "",
    url: "https://esperancaenlinia.org/que-fem/telefon-prevencio-suicidi/",
    etiquetes: ["salut-mental", "victimes"],
    verificar: false
  },
  {
    id: "telefon-esperanca",
    nom: "Telèfon de l'Esperança (Fundació Ajuda i Esperança, Barcelona)",
    numero: "93 414 48 48",
    descripcio: "Línia d'escolta per quan et sents desbordada, sola o en crisi. L'atén voluntariat format, de manera anònima.",
    horari: "Gratuït, anònim i confidencial. 24 hores, 365 dies.",
    altres: "",
    url: "https://esperancaenlinia.org/que-fem/telefon/",
    etiquetes: ["salut-mental"],
    verificar: false
  },
  {
    id: "esperanca-joves",
    nom: "Xat de Suport Emocional per a Adolescents i Joves per WhatsApp (Esperança en línia)",
    numero: "",
    descripcio: "Si tens entre 14 i 25 anys i prefereixes escriure que trucar. Et respon voluntariat i, si cal, t'orienta cap a serveis públics. No cal registrar-se ni descarregar cap aplicació.",
    horari: "Gratuït i confidencial. 24 hores, 365 dies.",
    altres: "[WhatsApp 679 333 363](https://wa.me/34679333363)",
    url: "https://esperancaenlinia.org/que-fem/xat-suport-emocional-joves/",
    etiquetes: ["salut-mental", "menors"],
    verificar: false
  },
  {
    id: "noctambulas",
    nom: "Observatori Noctàmbul@s · Assessorament jurídic en violències sexuals",
    numero: "608 871 237",
    descripcio: "Consultori sobre violències sexuals: assessorament gratuït, anònim i confidencial sobre violències sexuals, també jurídic (Fundació Salut i Comunitat).",
    horari: "Gratuït, anònim i confidencial. L'horari pot canviar: consulta'l al web abans de trucar. [VERIFICAR: horari actual]",
    altres: "També per [WhatsApp](https://wa.me/34608871237) al mateix número · [correu](mailto:violencies.sexuals@fsyc.org) · Fundació Salut i Comunitat: 93 380 47 12",
    url: "https://www.violenciessexuals.org/",
    etiquetes: ["victimes"],
    verificar: true
  }
];
