/* ==========================================================================
   CONFIGURACIÓN GENERAL DEL SITIO
   --------------------------------------------------------------------------
   Cualquier persona puede editar este archivo, sin saber programar.
   Normas: cambia solo el texto que está entre "comillas". No borres las
   comas del final de línea ni las llaves { } ni los corchetes [ ].
   Todo lo que va entre [CORCHETES] es un espacio reservado: hay que
   rellenarlo o verificarlo antes de publicar la web.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.lloc = {
  nom: "Xarxa Lila",
  lema: "Apoyo frente a los deepfakes sexuales",

  // Correo de contacto que aparece en el pie de página (y adonde llegan los recursos enviados)
  correuContacte: "lilaxarxa@gmail.com",

  // Fecha de la última revisión del contenido (AAAA-MM-DD). Cámbiala cada vez que actualicéis la web.
  darreraActualitzacio: "2026-12-16",

  // Proyecto universitario (aparece en el pie)
  projecte: "Proyecto universitario: Informática, Universidad de Barcelona, curso 2026-27",

  // Web neutra a la que lleva el botón «Salida rápida» (y la tecla Esc).
  // Tiene que ser una web que no llame la atención: el tiempo, noticias, cocina…
  sortidaRapidaUrl: "https://www.aemet.es/es/portada",

  // Números que aparecen siempre en la franja de arriba del todo (los detalles están en dades/contactes.js)
  numerosCapcalera: [
    { numero: "112", text: "Emergencias" },
    { numero: "016", text: "Violencia machista" },
    { numero: "017", text: "Ayuda en ciberseguridad" }
  ],

  // Foro o comunidad de apoyo moderada (ya existente, no es nuestra)
  forum: {
    nom: "Pandora's Aquarium (Pandora's Project, en inglés)",
    url: "https://pandys.org/community/",
    descripcio: "Un foro y un chat en línea gratuitos donde supervivientes de cualquier tipo de violencia sexual, y las personas que las acompañan, hablan entre ellas. Lo gestionan por completo personas voluntarias que también son supervivientes, está en inglés y es para mayores de 16 años.",
    verificar: false
  },

  // Servicio de apoyo de la universidad
  serveiUniversitat: {
    nom: "Unidad de Igualdad de la Universitat de Barcelona (UB)",
    telefon: "934 031 382",
    correu: "igualtat@ub.edu",
    url: "https://web.ub.edu/ca/web/igualtat/protocol",
    descripcio: "Si estudias en la UB, la Unidad de Igualdad te escucha de forma confidencial y puede activar el protocolo contra las violencias machistas y LGTBIQ+fóbicas (aprobado el 21-10-2025), que incluye expresamente la violencia digital. También puede ayudarte a pedir adaptaciones académicas. Teléfono del protocolo: 690 052 987; correo del protocolo: protocol.igualtat@ub.edu. Dirección: c/ Balmes 7, 08007 Barcelona. También hay un buzón en línea en la web. Si la persona responsable no forma parte de la UB, la Unidad te puede asesorar y acompañar igualmente, aunque quizá no se pueda aplicar el procedimiento formal de queja. El horario de atención no está publicado en la web: llama o escribe antes de ir en persona."
  },

  // Formulario «Comparte un recurso». Ved README.md, apartado «Formulari → Gmail».
  formulari: {
    // "apps-script"  → recomendado: guarda el archivo en Google Drive y os envía un correo (acepta archivos)
    // "web3forms"    → alternativa sencilla (el plan gratuito NO acepta archivos: solo se envían los textos)
    servei: "apps-script",
    urlAppsScript: "https://script.google.com/macros/s/AKfycbxqRR9yNOKePTJq-SwTS3IN9485nxdE54qMraWViDo9SeEZkAKJpfu66Rk9CBWkNk4h/exec",
    clauWeb3forms: "[CLAU_WEB3FORMS]",
    midaMaximaMB: 10
  },

  // Los idiomas del selector se configuran en js/i18n.js (XL_IDIOMES).
  _fi: true
};
