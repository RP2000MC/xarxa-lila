/* ==========================================================================
   INFOGRAFIES (galeria de la secció «Si l'has rebut»)
   --------------------------------------------------------------------------
   Per afegir-ne una:
     1. Desa la imatge a la carpeta img/infografies/ (PNG, JPG o SVG; idealment
        en format vertical 4:5, p. ex. 800 × 1000 píxels).
     2. Copia un dels blocs { … } d'aquí sota, enganxa'l al final de la llista
        (amb una coma entre blocs) i canvia'n els textos.
   Camps:
     titol       → títol curt
     imatge      → ruta de la imatge
     alt         → descripció del que es veu, per a persones que no hi veuen (obligatori!)
     descripcio  → una frase (opcional)
     categoria   → "dades", "riscos" o "conscienciacio" (els filtres es creen sols)
     font, fontUrl, data → d'on surten les dades i quan (obligatori si hi ha xifres)
     aprovada    → true quan dues persones de l'equip l'han revisada; false l'amaga
     verificar   → true mostra l'etiqueta «VERIFICAR» fins que algú en comprovi les dades
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.categoriesInfografies = {
  dades: "Dades i xifres",
  riscos: "Riscos",
  conscienciacio: "Conscienciació"
};

DADES.infografies = [
  {
    titol: "Has rebut un deepfake sexual? No el reenviïs",
    imatge: "img/infografies/no-ho-reenviis.svg",
    alt: "Infografia lila amb quatre passos: 1, no el reenviïs, ni per avisar; 2, denuncia'l a l'app; 3, atura-ho al grup demanant que l'esborrin; 4, dona suport a la persona i digues-li que no és culpa seva.",
    descripcio: "Quatre passos per actuar com a testimoni actiu.",
    categoria: "conscienciacio",
    font: "Xarxa Lila (elaboració pròpia)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "Guarda les proves abans de denunciar",
    imatge: "img/infografies/guarda-proves.svg",
    alt: "Infografia lila amb quatre passos per guardar proves: fes captures on es vegi l'adreça, la data, l'hora i l'usuari; copia els enllaços complets; no esborris converses; no contactis amb l'agressor.",
    descripcio: "El primer que cal fer, abans de demanar que s'esborri.",
    categoria: "riscos",
    font: "Xarxa Lila (elaboració pròpia)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "Què és un deepfake sexual?",
    imatge: "img/infografies/que-es-un-deepfake.svg",
    alt: "Infografia lila que explica en quatre punts què és un deepfake sexual: una imatge falsa creada amb IA a partir d'una foto normal, sense consentiment, que és violència sexual digital i que mai és culpa de la víctima.",
    descripcio: "Explicació en quatre idees per compartir a classe o a casa.",
    categoria: "conscienciacio",
    font: "Xarxa Lila (elaboració pròpia)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "1 de cada 5 joves a Espanya",
    imatge: "img/infografies/un-de-cada-cinc.svg",
    alt: "Infografia lila que mostra que 1 de cada 5 joves de 18 a 21 anys d'Espanya diu que algú va difondre sense el seu consentiment imatges seves de nu falses fetes amb IA quan era menor (Save the Children Espanya, 2025).",
    descripcio: "Un de cada cinc joves de 18 a 21 anys d'Espanya diu que, quan era menor, algú va difondre sense el seu consentiment imatges seves de nu falses fetes amb IA. Mai és culpa de la víctima.",
    categoria: "dades",
    font: "Save the Children Espanya, «Redes que atrapan» (enquesta a 1.008 joves; la mostra no és estadísticament representativa)",
    fontUrl: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    data: "2025",
    aprovada: true,
    verificar: false
  }
];
