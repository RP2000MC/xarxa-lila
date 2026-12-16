/* ==========================================================================
   DADES I XIFRES (secció «Dades i abast», a informacio.html)
   --------------------------------------------------------------------------
   Cada dada és un bloc { … } separat per comes. Camps:
     xifra     → la xifra grossa que es veu primer ("96 %", "1 de cada 8"…).
     text      → què mesura exactament: a qui, on i quan. Admet **negreta**
                 i [text](https://…) per a enllaços.
     font      → qui ho publica i títol de l'informe.
     any       → any de publicació.
     url       → enllaç a l'informe original (no a una notícia).
     verificar → true = surt l'etiqueta groga VERIFICAR. Canvieu-ho a false
                 quan algú de l'equip ho hagi comprovat a la font original.
   Només hi posem xifres comprovades per una segona persona (2026-12-10).
   Si afegiu una xifra nova, poseu-hi sempre font, any i enllaç.
   No feu servir cometes dobles (") dins dels textos: feu servir « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.xifres = [
  {
    xifra: "98 %",
    text: "dels deepfakes, aproximadament, són material pornogràfic, segons la Comissió Europea. El Parlament Europeu preveu que el 2025 se'n comparteixin uns **8 milions**, davant dels 500.000 del 2023 (és una projecció, no un recompte).",
    font: "Parlament Europeu (EPRS), «Children and deepfakes»",
    any: "2025",
    url: "https://www.europarl.europa.eu/RegData/etudes/BRIE/2025/775855/EPRS_BRI(2025)775855_EN.pdf",
    verificar: false
  },
  {
    xifra: "99 %",
    text: "de les persones que surten en vídeos deepfake pornogràfics són **dones**. L'estudi va analitzar 95.820 vídeos deepfake en línia el 2023 i va concloure que el 98 % eren pornogràfics. És l'informe d'una empresa privada de ciberseguretat, sense revisió científica externa.",
    font: "Security Hero, «2023 State of Deepfakes»",
    any: "2023",
    url: "https://www.securityhero.io/state-of-deepfakes/",
    verificar: false
  },
  {
    xifra: "1 de cada 8",
    text: "joves de 13 a 20 anys dels Estats Units (13 %) coneix personalment algú a qui han fet nus falsos amb IA, i **1 de cada 17** (6 %) diu que li ha passat. El 84 % creu que aquestes imatges fan mal a la persona que hi surt. Enquesta en línia a 1.200 joves, feta la tardor del 2024.",
    font: "Thorn, «Deepfake Nudes & Young People»",
    any: "2025",
    url: "https://info.thorn.org/hubfs/Research/Thorn_DeepfakeNudes&YoungPeople_Mar2025.pdf",
    verificar: false
  },
  {
    xifra: "1 de cada 5",
    text: "joves de 18 a 21 anys d'Espanya (20 %) diu que, quan era menor, algú va difondre sense el seu consentiment imatges seves de nu falses fetes amb IA (prop del 21 % de les noies i el 18 % dels nois). Enquesta en línia a 1.008 joves feta la primavera del 2025 sobre la seva adolescència; la mostra no és estadísticament representativa.",
    font: "Save the Children Espanya, «Redes que atrapan»",
    any: "2025",
    url: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    verificar: false
  },
  {
    xifra: "70 %",
    text: "de les víctimes de delictes sexuals digitals contra menors denunciats a Espanya són **nenes** (el 68,6 % segons dades del Ministeri de l'Interior citades per Save the Children), i aquestes denúncies han augmentat un 13 % en dos anys, de 954 el 2022 a 1.078 el 2024 (inclou tots els delictes sexuals digitals, no només deepfakes). En un apartat sobre l'ús de la IA en delictes contra menors, l'informe afegeix que entre l'1 de gener de 2025 i el 12 de febrer de 2026 la línia 017 d'INCIBE va rebre 1.112 consultes; prop del 40 % podrien ser delictives i impliquen una afectació greu de la llibertat sexual dels menors.",
    font: "Govern d'Espanya (La Moncloa), «Informe técnico sobre la posible responsabilidad penal derivada de la generación y difusión de contenidos sexuales y pornografía infantil mediante IA en redes sociales»",
    any: "2026",
    url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/presidencia/Documents/2026/170226-informe-delitos-redes-sociales.pdf",
    verificar: false
  },
  {
    xifra: "97 %",
    text: "de les imatges d'abús sexual infantil generades amb IA que va analitzar la Internet Watch Foundation (Regne Unit) el 2025 mostraven **nenes** (en les imatges no fetes amb IA, el 77 %). Aquell any en va detectar 8.029 imatges i vídeos realistes d'abús sexual infantil generats amb IA, un 14 % més que l'any anterior.",
    font: "Internet Watch Foundation (IWF), «Annual Data & Insights Report 2025»",
    any: "2026",
    url: "https://www.iwf.org.uk/annual-data-insights-report-2025/executive-summary/",
    verificar: false
  },
  {
    xifra: "1 de cada 12",
    text: "dones de la UE ha patit ciberassetjament (cyberstalking: actes abusius repetits a internet per part de la mateixa persona que causen por o angoixa) des dels 15 anys, segons dades recollides a vuit estats membres. Entre les dones de 18 a 24 anys, el percentatge puja fins al 23 % ([EIGE, 2026](https://eige.europa.eu/newsroom/news/protecting-women-digital-age-strengthening-eu-action-against-cyber-violence)).",
    font: "Institut Europeu de la Igualtat de Gènere (EIGE), «Digital violence shadows through every part of a woman's life»",
    any: "2025",
    url: "https://eige.europa.eu/newsroom/director-corner/digital-violence-shadows-through-every-part-womans-life",
    verificar: false
  },
  {
    xifra: "Més de 24 milions",
    text: "de visitants únics en un sol mes (setembre del 2023) a 34 webs que creen imatges íntimes falses sense consentiment. Mesura visites a aquestes webs, no el nombre de víctimes.",
    font: "Graphika, «A Revealing Picture»",
    any: "2023",
    url: "https://graphika.com/reports/a-revealing-picture",
    verificar: false
  },
  {
    xifra: "96 %",
    text: "dels 14.678 vídeos deepfake trobats a internet el 2019 eren pornografia sense consentiment, i a les 5 principals webs pornogràfiques de deepfakes el 100 % de les persones que hi sortien eren **dones**. És una dada antiga, útil com a context: mostra que des del principi aquesta tecnologia s'ha fet servir sobretot contra les dones.",
    font: "Deeptrace, «The State of Deepfakes: Landscape, Threats, and Impact» (còpia en línia; el web original ja no existeix)",
    any: "2019",
    url: "https://axbom.com/content/files/2023/06/deepfake_report.pdf",
    verificar: false
  }
];
