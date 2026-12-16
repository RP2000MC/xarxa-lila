/* ==========================================================================
   DATOS Y CIFRAS (sección «Datos y alcance», en informacio.html)
   --------------------------------------------------------------------------
   Cada dato es un bloque { … } separado por comas. Campos:
     xifra     → la cifra grande que se ve primero ("96 %", "1 de cada 8"…).
     text      → qué mide exactamente: a quién, dónde y cuándo. Admite **negrita**
                 y [texto](https://…) para enlaces.
     font      → quién lo publica y título del informe.
     any       → año de publicación.
     url       → enlace al informe original (no a una noticia).
     verificar → true = aparece la etiqueta amarilla VERIFICAR. Cambiadlo a false
                 cuando alguien del equipo lo haya comprobado en la fuente original.
   Solo ponemos cifras comprobadas por una segunda persona (2026-12-10).
   Si añadís una cifra nueva, poned siempre fuente, año y enlace.
   No uséis comillas dobles (") dentro de los textos: usad « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.xifres = [
  {
    xifra: "98 %",
    text: "de los deepfakes, aproximadamente, son material pornográfico, según la Comisión Europea. El Parlamento Europeo prevé que en 2025 se compartan unos **8 millones**, frente a los 500.000 de 2023 (es una proyección, no un recuento).",
    font: "Parlamento Europeo (EPRS), «Children and deepfakes»",
    any: "2025",
    url: "https://www.europarl.europa.eu/RegData/etudes/BRIE/2025/775855/EPRS_BRI(2025)775855_EN.pdf",
    verificar: false
  },
  {
    xifra: "99 %",
    text: "de las personas que aparecen en vídeos deepfake pornográficos son **mujeres**. El estudio analizó 95.820 vídeos deepfake en línea en 2023 y concluyó que el 98 % eran pornográficos. Es el informe de una empresa privada de ciberseguridad, sin revisión científica externa.",
    font: "Security Hero, «2023 State of Deepfakes»",
    any: "2023",
    url: "https://www.securityhero.io/state-of-deepfakes/",
    verificar: false
  },
  {
    xifra: "1 de cada 8",
    text: "jóvenes de 13 a 20 años de Estados Unidos (13 %) conoce personalmente a alguien a quien le han hecho desnudos falsos con IA, y **1 de cada 17** (6 %) dice que le ha pasado a él o a ella. El 84 % cree que estas imágenes hacen daño a la persona que aparece. Encuesta en línea a 1.200 jóvenes, hecha en otoño de 2024.",
    font: "Thorn, «Deepfake Nudes & Young People»",
    any: "2025",
    url: "https://info.thorn.org/hubfs/Research/Thorn_DeepfakeNudes&YoungPeople_Mar2025.pdf",
    verificar: false
  },
  {
    xifra: "1 de cada 5",
    text: "jóvenes de 18 a 21 años de España (20 %) dice que, cuando era menor, alguien difundió sin su consentimiento imágenes suyas desnudas falsas hechas con IA (cerca del 21 % de las chicas y el 18 % de los chicos). Encuesta en línea a 1.008 jóvenes hecha en primavera de 2025 sobre su adolescencia; la muestra no es estadísticamente representativa.",
    font: "Save the Children España, «Redes que atrapan»",
    any: "2025",
    url: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    verificar: false
  },
  {
    xifra: "70 %",
    text: "de las víctimas de delitos sexuales digitales contra menores denunciados en España son **niñas** (el 68,6 % según datos del Ministerio del Interior citados por Save the Children), y estas denuncias han aumentado un 13 % en dos años, de 954 en 2022 a 1.078 en 2024 (incluye todos los delitos sexuales digitales, no solo deepfakes). En un apartado sobre el uso de la IA en delitos contra menores, el informe añade que entre el 1 de enero de 2025 y el 12 de febrero de 2026 la línea 017 de INCIBE recibió 1.112 consultas; cerca del 40 % podrían ser delictivas e implican una grave afectación a la libertad sexual de los menores.",
    font: "Gobierno de España (La Moncloa), «Informe técnico sobre la posible responsabilidad penal derivada de la generación y difusión de contenidos sexuales y pornografía infantil mediante IA en redes sociales»",
    any: "2026",
    url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/presidencia/Documents/2026/170226-informe-delitos-redes-sociales.pdf",
    verificar: false
  },
  {
    xifra: "97 %",
    text: "de las imágenes de abuso sexual infantil generadas con IA que analizó la Internet Watch Foundation (Reino Unido) en 2025 mostraban a **niñas** (en las imágenes no hechas con IA, el 77 %). Ese año detectó 8.029 imágenes y vídeos realistas de abuso sexual infantil generados con IA, un 14 % más que el año anterior.",
    font: "Internet Watch Foundation (IWF), «Annual Data & Insights Report 2025»",
    any: "2026",
    url: "https://www.iwf.org.uk/annual-data-insights-report-2025/executive-summary/",
    verificar: false
  },
  {
    xifra: "1 de cada 12",
    text: "mujeres de la UE ha sufrido ciberacoso (cyberstalking: actos abusivos repetidos en internet por parte de la misma persona que causan miedo o angustia) desde los 15 años, según datos recogidos en ocho Estados miembros. Entre las mujeres de 18 a 24 años, el porcentaje sube hasta el 23 % ([EIGE, 2026](https://eige.europa.eu/newsroom/news/protecting-women-digital-age-strengthening-eu-action-against-cyber-violence)).",
    font: "Instituto Europeo de la Igualdad de Género (EIGE), «Digital violence shadows through every part of a woman's life»",
    any: "2025",
    url: "https://eige.europa.eu/newsroom/director-corner/digital-violence-shadows-through-every-part-womans-life",
    verificar: false
  },
  {
    xifra: "Más de 24 millones",
    text: "de visitantes únicos en un solo mes (septiembre de 2023) en 34 webs que crean imágenes íntimas falsas sin consentimiento. Mide visitas a estas webs, no el número de víctimas.",
    font: "Graphika, «A Revealing Picture»",
    any: "2023",
    url: "https://graphika.com/reports/a-revealing-picture",
    verificar: false
  },
  {
    xifra: "96 %",
    text: "de los 14.678 vídeos deepfake encontrados en internet en 2019 eran pornografía sin consentimiento, y en las 5 principales webs pornográficas de deepfakes el 100 % de las personas que aparecían eran **mujeres**. Es un dato antiguo, útil como contexto: muestra que desde el principio esta tecnología se ha usado sobre todo contra las mujeres.",
    font: "Deeptrace, «The State of Deepfakes: Landscape, Threats, and Impact» (copia en línea; la web original ya no existe)",
    any: "2019",
    url: "https://axbom.com/content/files/2023/06/deepfake_report.pdf",
    verificar: false
  }
];
