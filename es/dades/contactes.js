/* ==========================================================================
   TELÉFONOS Y SERVICIOS DE AYUDA
   --------------------------------------------------------------------------
   Cualquier persona puede editar este archivo, sin saber programar.
   Cada servicio es un bloque { … } separado por comas. Campos:
     id         → nombre corto interno, sin espacios ni acentos (no aparece en la web).
     nom        → nombre del servicio, tal como aparece en la web.
     numero     → número al que llamar, como texto ("112", "900 900 120"…).
                  Si el servicio no tiene teléfono para llamar, dejadlo vacío: "".
     descripcio → 1 o 2 frases: qué hace y para quién es. Admite **negrita**.
     horari     → horario y coste (gratuito, confidencial…).
     altres     → otros canales: WhatsApp, Telegram, correo, chat…
                  Enlaces: [texto](https://…) y correos: [correo](mailto:x@y).
     url        → web oficial del servicio (no una noticia).
     etiquetes  → en qué listas de la web aparece el servicio:
                    "emergencia"   → paso 1 de «Si te ha pasado a ti» (lo más urgente)
                    "victimes"     → lista completa de teléfonos para víctimas
                    "menors"       → servicios para menores de edad
                    "testimonis"   → «Si lo has recibido» (testigos)
                    "salut-mental" → apoyo emocional
     verificar  → true = aparece la etiqueta amarilla VERIFICAR. Cambiadlo a false
                  cuando alguien del equipo lo haya comprobado en la web oficial.
   EL ORDEN IMPORTA: los servicios aparecen en cada lista en el orden de este
   archivo. Los más importantes van primero.
   Datos comprobados por una segunda persona el 2026-12-10. Todo lo que va entre
   [CORCHETES] está pendiente de rellenar o de comprobar.
   No uséis comillas dobles (") dentro de los textos: usad « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.contactes = [
  {
    id: "112",
    nom: "112 · Emergencias",
    numero: "112",
    descripcio: "Si estás en peligro ahora mismo o alguien te amenaza, llama al 112. Sirve para cualquier emergencia.",
    horari: "Gratuito. 24 horas, 365 días.",
    altres: "También hay un servicio de videoconferencia en lengua de signos, 24 horas.",
    url: "https://112.gencat.cat",
    etiquetes: ["emergencia", "victimes"],
    verificar: false
  },
  {
    id: "016",
    nom: "016 · Atención a todas las formas de violencia contra las mujeres",
    numero: "016",
    descripcio: "Servicio del Ministerio de Igualdad: información, atención psicosocial y asesoramiento jurídico. También pueden llamar tu familia o tus amistades.",
    horari: "Gratuito y confidencial. 24 horas; asesoramiento jurídico todos los días de 8 a 22 h. Atención telefónica en 53 idiomas. En muchos móviles vendidos en España, las llamadas al 016 no quedan en el registro de llamadas: revisa el historial y bórrala si aparece.",
    altres: "WhatsApp 600 000 016 (solo mensajes) · [correo](mailto:016-online@igualdad.gob.es) · chat 24 h en la web · teléfono de texto (DTS) para personas sordas: 900 116 016",
    url: "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "900-900-120",
    nom: "900 900 120 · Línea de atención contra la violencia machista (Generalitat)",
    numero: "900 900 120",
    descripcio: "La atiende un equipo de psicólogas y abogadas: te escuchan, te orientan y, si hace falta, activan los servicios de emergencia. Puedes llamar tú, alguien de tu entorno o un profesional.",
    horari: "Gratuito y confidencial. 24 horas, 365 días. Atención en 124 idiomas.",
    altres: "[Correo](mailto:900900120@gencat.cat), con el mismo horario.",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/linia-datencio-contra-la-violencia-masclista-900-900-120-/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "sie-digital",
    nom: "SIE Digital · Servicio especializado en violencias machistas digitales (Generalitat)",
    numero: "670 70 70 90",
    descripcio: "**El servicio público catalán especializado en violencia machista en internet**, incluida la difusión de imágenes íntimas sin consentimiento y las imágenes falsas creadas con IA. Ofrece apoyo jurídico, psicológico y técnico a mujeres que viven en Cataluña, y también a su entorno y a profesionales.",
    horari: "Llamada confidencial. De lunes a jueves de 9 a 19 h y viernes de 9 a 15 h (no es 24 h).",
    altres: "[WhatsApp](https://wa.me/34670707090) · [Telegram @siedigital](https://t.me/siedigital) · [correo](mailto:atencio.siedigital.igualtat@gencat.cat) · chat y formulario seguro en la web · presencial con cita previa",
    url: "https://siedigital.gencat.cat/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "017-incibe",
    nom: "017 · Línea de ayuda en ciberseguridad (INCIBE)",
    numero: "017",
    descripcio: "Equipo técnico, psicosocial y legal que te orienta si se ha publicado contenido tuyo sin permiso o si te hacen chantaje. Atiende a personas adultas, menores, familias y docentes. No es un canal para denunciar.",
    horari: "Gratuito y confidencial. Todos los días de 8 a 23 h. No se graban las llamadas.",
    altres: "WhatsApp 900 116 117 (guárdalo antes en tus contactos) · Telegram @INCIBE017 · [formulario web](https://www.incibe.es/linea-de-ayuda-en-ciberseguridad/formulario017)",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad",
    etiquetes: ["emergencia", "victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "anar",
    nom: "Fundación ANAR · Teléfono y chat para niños, niñas y adolescentes",
    numero: "900 20 20 10",
    descripcio: "Si tienes menos de 18 años, aquí te escuchan y te ayudan, a cualquier hora y en toda España.",
    horari: "Gratuito y confidencial. 24 horas, todo el año.",
    altres: "Chat 24 h: [chatanar.es](https://chatanar.es) (elige «Menor de edad»)",
    url: "https://www.anar.org/",
    etiquetes: ["emergencia", "victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "024",
    nom: "024 · Línea de atención a la conducta suicida",
    numero: "024",
    descripcio: "Si tienes pensamientos de hacerte daño o de suicidio, o te preocupa alguien, llama al 024. Te atienden profesionales.",
    horari: "Gratuito y confidencial. 24 horas, 365 días, en toda España.",
    altres: "También chat en línea (con Cruz Roja) y videointerpretación en lengua de signos. Si tu vida corre peligro ahora mismo, llama al 112.",
    url: "https://www.sanidad.gob.es/ca/linea024/home.htm",
    etiquetes: ["emergencia", "victimes", "salut-mental"],
    verificar: false
  },
  {
    id: "infancia-respon",
    nom: "116 111 · Infància Respon (Generalitat)",
    numero: "116 111",
    descripcio: "Para niños, niñas y adolescentes que sufren violencia, acoso o ciberacoso, y para cualquier persona que conozca un caso.",
    horari: "Gratuito. 24 horas, 365 días.",
    altres: "WhatsApp 677 484 322 · chat en [totok.cat](https://www.totok.cat/)",
    url: "https://www.totok.cat/",
    etiquetes: ["victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "mossos-whatsapp",
    nom: "Mossos d'Esquadra (policía de Cataluña) · WhatsApp para violencia machista",
    numero: "",
    descripcio: "Información y asesoramiento policial sobre violencia machista, por ejemplo si tienes dudas antes de denunciar. **No sustituye al 112 ni a la denuncia.**",
    horari: "24 horas, 365 días. Atención no urgente.",
    altres: "WhatsApp **601 00 11 22** · [correo](mailto:mossos.atenciovictimes@gencat.cat) · Para denunciar: en cualquier comisaría, las 24 horas.",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-masclistes-digitals/",
    etiquetes: ["victimes", "testimonis"],
    verificar: false
  },
  {
    id: "oavd",
    nom: "Oficinas de Atención a la Víctima del Delito (OAVD, Generalitat)",
    numero: "900 12 18 84",
    descripcio: "Te informan de tus derechos y te acompañan antes, durante y después del proceso judicial: órdenes de protección, asistencia jurídica gratuita, ayudas y apoyo psicológico. También antes de denunciar.",
    horari: "Gratuito. De lunes a viernes, de 8 a 22 h.",
    altres: "El teléfono es la línea de información de la Generalitat para víctimas de delitos (Servei d'Informació i Orientació Telemàtica de Víctimes de Delictes) · [Correo](mailto:infovictimesdelicte.justicia@gencat.cat)",
    url: "https://seujudicial.gencat.cat/ca/que-cal-fer-si/soc-victima-de/soc-victima-dun-delicte/oficines-datencio-a-les-victimes-del-delicte",
    etiquetes: ["victimes"],
    verificar: false
  },
  {
    id: "sara-barcelona",
    nom: "SARA · Servicio de Atención, Recuperación y Acogida (Ayuntamiento de Barcelona)",
    numero: "900 922 357",
    descripcio: "Servicio municipal de Barcelona para mujeres, niñas, niños y adolescentes que sufren violencia machista: atención psicológica y social, asesoramiento legal y acompañamiento. Con este mismo número también puedes pedir cita en los PIAD (puntos de información para mujeres en cada distrito).",
    horari: "Gratuito, con cita previa (consulta el horario en la web). Urgencias sin cita: de lunes a viernes (no festivos), de 9 a 13 h, en la c/ Marie Curie 16.",
    altres: "De 12 a 17 años (SARA Jove): 932 915 959 o [correo](mailto:sara.jove@bcn.cat) · Fuera del horario del SARA: CUESB, 900 703 030 (gratuito)",
    url: "https://ajuntament.barcelona.cat/dones/ca/serveis-i-programes/servei-atencio-recuperacio-i-acollida",
    etiquetes: ["victimes", "menors"],
    verificar: false
  },
  {
    id: "anar-families",
    nom: "Fundación ANAR · Línea para personas adultas, familias y centros educativos",
    numero: "600 50 51 52",
    descripcio: "Para madres, padres, docentes y otras personas adultas que quieren ayudar a un niño, una niña o un adolescente.",
    horari: "Gratuito y confidencial. 24 horas, todos los días. Lo atienden psicólogos y psicólogas.",
    altres: "También por chat en [chatanar.es](https://chatanar.es) (elige «Adulto/a»)",
    url: "https://www.anar.org/telefono-anar-familia-y-centros-escolares/",
    etiquetes: ["menors", "testimonis"],
    verificar: false
  },
  {
    id: "prevencio-suicidi-bcn",
    nom: "Teléfono de Prevención del Suicidio de Barcelona",
    numero: "900 925 555",
    descripcio: "Para hablar si tienes pensamientos de suicidio o pasas por un momento muy difícil. Lo atiende voluntariado formado y supervisado por psicólogos.",
    horari: "Gratuito. 24 horas, 365 días.",
    altres: "",
    url: "https://esperancaenlinia.org/que-fem/telefon-prevencio-suicidi/",
    etiquetes: ["salut-mental", "victimes"],
    verificar: false
  },
  {
    id: "telefon-esperanca",
    nom: "Teléfono de la Esperanza de Barcelona (Fundació Ajuda i Esperança)",
    numero: "93 414 48 48",
    descripcio: "Línea de escucha para cuando te sientes desbordada, sola o en crisis. La atiende voluntariado formado, de forma anónima.",
    horari: "Gratuito, anónimo y confidencial. 24 horas, 365 días.",
    altres: "",
    url: "https://esperancaenlinia.org/que-fem/telefon/",
    etiquetes: ["salut-mental"],
    verificar: false
  },
  {
    id: "esperanca-joves",
    nom: "Chat de apoyo emocional para jóvenes por WhatsApp (Esperança en línia)",
    numero: "",
    descripcio: "Si tienes entre 14 y 25 años y prefieres escribir que llamar. Te responde voluntariado y, si hace falta, te orienta hacia servicios públicos. No hace falta registrarse ni descargar ninguna app.",
    horari: "Gratuito y confidencial. 24 horas, 365 días.",
    altres: "[WhatsApp 679 333 363](https://wa.me/34679333363)",
    url: "https://esperancaenlinia.org/que-fem/xat-suport-emocional-joves/",
    etiquetes: ["salut-mental", "menors"],
    verificar: false
  },
  {
    id: "noctambulas",
    nom: "Observatorio Noctámbul@s · Asesoramiento jurídico en violencias sexuales",
    numero: "608 871 237",
    descripcio: "Consultori sobre violències sexuals (consultorio sobre violencias sexuales): asesoramiento gratuito, anónimo y confidencial sobre violencias sexuales, también jurídico (Fundación Salud y Comunidad).",
    horari: "Gratuito, anónimo y confidencial. El horario puede cambiar: consúltalo en la web antes de llamar. [VERIFICAR: horario actual]",
    altres: "También por [WhatsApp](https://wa.me/34608871237) en el mismo número · [correo](mailto:violencies.sexuals@fsyc.org) · Fundación Salud y Comunidad: 93 380 47 12",
    url: "https://www.violenciessexuals.org/",
    etiquetes: ["victimes"],
    verificar: true
  }
];
