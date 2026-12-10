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
    titol: "[INFOGRAFIA AMB DADES VERIFICADES]",
    imatge: "img/infografies/dada-pendent.svg",
    alt: "Espai reservat: aquí hi anirà una infografia amb dades estadístiques verificades.",
    descripcio: "[Substituïu-la per una infografia real amb font i data.]",
    categoria: "dades",
    font: "[FONT]",
    fontUrl: "",
    data: "[DATA]",
    aprovada: true,
    verificar: true
  }
];
