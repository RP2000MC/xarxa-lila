/* ==========================================================================
   INFOGRAFÍAS (galería de la sección «Si lo has recibido»)
   --------------------------------------------------------------------------
   Para añadir una:
     1. Guarda la imagen en la carpeta img/infografies/es/ (PNG, JPG o SVG;
        idealmente en formato vertical 4:5, p. ej. 800 × 1000 píxeles).
     2. Copia uno de los bloques { … } de aquí abajo, pégalo al final de la lista
        (con una coma entre bloques) y cambia sus textos.
   Campos:
     titol       → título corto
     imatge      → ruta de la imagen
     alt         → descripción de lo que se ve, para personas que no ven (¡obligatorio!)
     descripcio  → una frase (opcional)
     categoria   → "dades", "riscos" o "conscienciacio" (son códigos: no se
                   traducen; los filtros se crean solos)
     font, fontUrl, data → de dónde salen los datos y cuándo (obligatorio si hay cifras)
     aprovada    → true cuando dos personas del equipo la han revisado; false la oculta
     verificar   → true muestra la etiqueta «VERIFICAR» hasta que alguien compruebe los datos
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.categoriesInfografies = {
  dades: "Datos y cifras",
  riscos: "Riesgos",
  conscienciacio: "Concienciación"
};

DADES.infografies = [
  {
    titol: "¿Has recibido un deepfake sexual? No lo reenvíes",
    imatge: "img/infografies/es/no-ho-reenviis.svg",
    alt: "Infografía lila con cuatro pasos: 1, no lo reenvíes, ni para avisar; 2, denúncialo en la app; 3, páralo en el grupo pidiendo que lo borren; 4, da apoyo a la persona y dile que no es culpa suya.",
    descripcio: "Cuatro pasos para actuar como testigo activo.",
    categoria: "conscienciacio",
    font: "Xarxa Lila (elaboración propia)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "Guarda las pruebas antes de denunciar",
    imatge: "img/infografies/es/guarda-proves.svg",
    alt: "Infografía lila con cuatro pasos para guardar pruebas: haz capturas donde se vea la dirección, la fecha, la hora y el usuario; copia los enlaces completos; no borres conversaciones; no contactes con el agresor.",
    descripcio: "Lo primero que hay que hacer, antes de pedir que se borre.",
    categoria: "riscos",
    font: "Xarxa Lila (elaboración propia)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "¿Qué es un deepfake sexual?",
    imatge: "img/infografies/es/que-es-un-deepfake.svg",
    alt: "Infografía lila que explica en cuatro puntos qué es un deepfake sexual: una imagen falsa creada con IA a partir de una foto normal, sin consentimiento, que es violencia sexual digital y que nunca es culpa de la víctima.",
    descripcio: "Explicación en cuatro ideas para compartir en clase o en casa.",
    categoria: "conscienciacio",
    font: "Xarxa Lila (elaboración propia)",
    fontUrl: "",
    data: "2026",
    aprovada: true
  },
  {
    titol: "1 de cada 5 jóvenes en España",
    imatge: "img/infografies/es/un-de-cada-cinc.svg",
    alt: "Infografía lila que muestra que 1 de cada 5 jóvenes de 18 a 21 años de España dice que alguien difundió sin su consentimiento imágenes suyas desnudas falsas hechas con IA cuando era menor (Save the Children España, 2025).",
    descripcio: "Uno de cada cinco jóvenes de 18 a 21 años de España dice que, cuando era menor, alguien difundió sin su consentimiento imágenes suyas desnudas falsas hechas con IA. Nunca es culpa de la víctima.",
    categoria: "dades",
    font: "Save the Children España, «Redes que atrapan» (encuesta a 1.008 jóvenes; la muestra no es estadísticamente representativa)",
    fontUrl: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    data: "2025",
    aprovada: true,
    verificar: false
  }
];
