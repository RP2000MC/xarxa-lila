/* ==========================================================================
   INFOGRAPHICS (gallery in the section “If you received one”)
   --------------------------------------------------------------------------
   To add one:
     1. Save the image in the folder img/infografies/en/ (PNG, JPG or SVG;
        ideally in 4:5 portrait format, e.g. 800 × 1000 pixels).
     2. Copy one of the { … } blocks below, paste it at the end of the list
        (with a comma between blocks) and change its texts.
   Fields:
     titol       → short title
     imatge      → path to the image
     alt         → description of what is shown, for people who can’t see it (required!)
     descripcio  → one sentence (optional)
     categoria   → "dades", "riscos" or "conscienciacio" (the filters are created automatically)
     font, fontUrl, data → where the data comes from and when (required if there are figures)
     aprovada    → true when two people from the team have reviewed it; false hides it
     verificar   → true shows the “VERIFY” label until someone checks the data
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.categoriesInfografies = {
  dades: "Data and figures",
  riscos: "Risks",
  conscienciacio: "Awareness"
};

DADES.infografies = [
  {
    titol: "Received a sexual deepfake? Don’t forward it",
    imatge: "img/infografies/en/no-ho-reenviis.svg",
    alt: "Purple infographic with four steps: 1, don’t forward it, not even to warn someone; 2, report it in the app; 3, stop it in the group by asking people to delete it; 4, offer support and, if it’s someone you know, tell them it’s not their fault.",
    descripcio: "Four steps for acting as an active bystander.",
    categoria: "conscienciacio",
    font: "Xarxa Lila (our own work)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "Save evidence before reporting",
    imatge: "img/infografies/en/guarda-proves.svg",
    alt: "Purple infographic with four steps for saving evidence: take screenshots showing the URL, date, time and username; copy the full links; don’t delete any conversations; don’t contact whoever did it.",
    descripcio: "The first thing to do, before asking for it to be deleted.",
    categoria: "riscos",
    font: "Xarxa Lila (our own work)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "What is a sexual deepfake?",
    imatge: "img/infografies/en/que-es-un-deepfake.svg",
    alt: "Purple infographic explaining in four points what a sexual deepfake is: a fake image created with AI from an ordinary photo, without consent, which is digital sexual violence and is never the victim’s fault.",
    descripcio: "An explanation in four ideas to share at school or at home.",
    categoria: "conscienciacio",
    font: "Xarxa Lila (our own work)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "1 in 5 young people in Spain",
    imatge: "img/infografies/en/un-de-cada-cinc.svg",
    alt: "Purple infographic showing that 1 in 5 young people aged 18 to 21 in Spain say someone shared AI-made fake nude images of them without consent when they were minors (Save the Children España, 2025).",
    descripcio: "One in five young people aged 18 to 21 in Spain say that, when they were under 18, someone shared fake nude images of them made with AI without their consent. It is never the victim’s fault.",
    categoria: "dades",
    font: "Save the Children España, “Redes que atrapan” (survey of 1,008 young people; the sample is not statistically representative)",
    fontUrl: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    data: "2025",
    aprovada: true,
    verificar: false
  }
];
