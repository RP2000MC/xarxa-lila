/* ==========================================================================
   RECURSOS (enlaces útiles, agrupados por categoría)
   --------------------------------------------------------------------------
   Cualquier persona puede editar este archivo, sin saber programar.
   Cada recurso es un bloque { … } separado por comas. Campos:
     id         → nombre corto interno, sin espacios ni acentos (no aparece en la web).
     categoria  → en qué sección de la web aparece. Tiene que ser EXACTAMENTE una de estas:
                    "retirada-plataformes" → denunciarlo en redes sociales y apps
                    "retirada-cercadors"   → quitarlo de los resultados de Google y Bing
                    "bloqueig"             → bloquear su difusión y retirada urgente
                    "denuncia-policia"     → cómo y dónde denunciarlo a la policía
                    "salut-mental"         → apoyo psicológico
                    "ajuda-legal"          → asesoramiento jurídico
                    "organitzacions"       → entidades y servicios de apoyo
                    "comunitat"            → comunidades de apoyo entre iguales
                    "escola-feina"         → protocolos en el colegio o instituto, la universidad o el trabajo
                    "educacio"             → materiales para centros educativos y familias
     nom        → nombre del recurso (es el texto del enlace).
     url        → web oficial del recurso (no una noticia).
     descripcio → qué es y cómo se usa, en una o dos frases.
     notes      → consejo práctico (opcional).
                  descripcio y notes admiten **negrita** y [texto](https://…).
     verificar  → true = aparece la etiqueta amarilla VERIFICAR. Cambiadlo a false
                  cuando alguien del equipo lo haya comprobado en la web oficial.
   Dentro de cada categoría, los recursos aparecen en el orden de este archivo.
   Datos comprobados por una segunda persona el 2026-12-10. Todo lo que va entre
   [CORCHETES] está pendiente de rellenar o de comprobar.
   Los nombres de los menús de las apps pueden cambiar según el idioma y la versión.
   No uséis comillas dobles (") dentro de los textos: usad « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.recursos = [

  /* ---------- 1. Denunciarlo en las plataformas ---------- */
  {
    id: "meta-ncii",
    categoria: "retirada-plataformes",
    nom: "Instagram y Facebook (Meta)",
    url: "https://www.meta.com/help/policies/1437976901029950/",
    descripcio: "En la publicación, toca los tres puntos (…) > **Denunciar** y sigue los pasos indicando que es una imagen íntima compartida sin tu permiso. Las normas de Meta también prohíben los deepfakes íntimos.",
    notes: "El formulario especializado de Meta y su página sobre deepfakes solo funcionan en EE. UU. Desde aquí, usa la opción Denunciar de la app y, además, [StopNCII](https://stopncii.org/).",
    verificar: false
  },
  {
    id: "instagram-suplantacio",
    categoria: "retirada-plataformes",
    nom: "Instagram y Threads: perfil que se hace pasar por ti",
    url: "https://help.instagram.com/contact/636276399721841",
    descripcio: "Formulario para denunciar una cuenta que se hace pasar por ti (o por tu hija o tu hijo). Tienes que indicar el nombre de usuario del perfil falso.",
    notes: "Haz una captura del perfil antes de denunciarlo: es una prueba.",
    verificar: false
  },
  {
    id: "facebook-suplantacio",
    categoria: "retirada-plataformes",
    nom: "Facebook: perfil que se hace pasar por ti",
    url: "https://www.facebook.com/help/174210519303259",
    descripcio: "Entra en el perfil falso, toca Opciones (…) debajo de la foto de portada > **Denunciar el perfil** y sigue los pasos. Si no tienes cuenta de Facebook, la misma página enlaza a un formulario.",
    notes: "También puedes denunciarlo desde Messenger.",
    verificar: false
  },
  {
    id: "tiktok",
    categoria: "retirada-plataformes",
    nom: "TikTok",
    url: "https://www.tiktok.com/support/faq_detail?id=7636676986282449428",
    descripcio: "En la app, mantén pulsada la publicación (o toca Compartir) > **Denunciar**, elige el motivo y envíalo. Desde el ordenador: tres puntos (…) > Denunciar.",
    notes: "El formulario web de TikTok para deepfakes sexuales es para residentes en EE. UU. Desde aquí, denúncialo en la app y usa también StopNCII o Take It Down.",
    verificar: false
  },
  {
    id: "x-twitter",
    categoria: "retirada-plataformes",
    nom: "X (Twitter)",
    url: "https://help.x.com/en/rules-and-policies/intimate-media",
    descripcio: "En la publicación: **Denunciar** > «Contenido privado o no consentido» > la opción de compartir una foto o un vídeo sexual o íntimo tuyo o de otra persona sin permiso. La política de X incluye las imágenes hechas con IA.",
    notes: "Cualquier persona puede denunciarlo, no solo la víctima. Si eres testigo, también puedes hacerlo tú.",
    verificar: false
  },
  {
    id: "telegram",
    categoria: "retirada-plataformes",
    nom: "Telegram",
    url: "https://telegram.org/faq",
    descripcio: "Mantén pulsado el mensaje (en Android, tócalo; en el ordenador, clic derecho) > **Denunciar** y elige el motivo. También puedes escribir a [abuse@telegram.org](mailto:abuse@telegram.org) con el enlace del canal o del grupo (t.me/…).",
    notes: "Es poco probable que Telegram actúe sobre chats privados. En la Unión Europea también hay un [formulario para contenido ilegal](https://telegram.org/dsa-report): explica bien por qué lo es.",
    verificar: false
  },
  {
    id: "whatsapp",
    categoria: "retirada-plataformes",
    nom: "WhatsApp",
    url: "https://faq.whatsapp.com/1142481766359885/?cms_platform=android&locale=en_US",
    descripcio: "Abre el chat > Más > **Denunciar**, o toca la información del contacto o del grupo y baja hasta Denunciar. WhatsApp recibe los últimos mensajes del chat y nadie sabe que lo has denunciado.",
    notes: "Bloquear no borra lo que ya se ha enviado. El Canal Prioritario de la AEPD no actúa sobre mensajes privados: en ese caso, la vía es la denuncia a la policía.",
    verificar: false
  },
  {
    id: "snapchat",
    categoria: "retirada-plataformes",
    nom: "Snapchat",
    url: "https://help.snapchat.com/hc/en-us/articles/7012399221652-How-do-I-report-abuse-illegal-content-or-other-violations-on-Snapchat",
    descripcio: "Mantén pulsado el Snap, el chat o el perfil > **Denunciar**. También hay un [formulario web](https://help.snapchat.com/hc/requests/new?co=true&tf_23701027754644=cf_report_violation_nudity_sexual_content_leak&ticket_form_id=17471023300884) donde puedes indicar que alguien comparte imágenes íntimas tuyas sin permiso.",
    notes: "Para contenido ilegal en la UE: Denunciar > «Contenido ilegal (DSA u OSA)».",
    verificar: false
  },
  {
    id: "youtube",
    categoria: "retirada-plataformes",
    nom: "YouTube",
    url: "https://support.google.com/youtube/contact/privacy_complaint",
    descripcio: "Si hay un vídeo en el que sales tú, real o alterado con IA, rellena el formulario de queja de privacidad e indica claramente dónde apareces.",
    notes: "Normalmente tiene que pedirlo la persona afectada (o el padre, la madre, la persona tutora o un representante legal). YouTube puede dar tiempo a quien lo ha subido para que lo borre.",
    verificar: false
  },
  {
    id: "reddit",
    categoria: "retirada-plataformes",
    nom: "Reddit",
    url: "https://support.reddithelp.com/hc/en-us/articles/360043513951-What-should-I-do-if-someone-has-shared-or-threatened-to-share-intimate-images-of-me-or-somebody-I-know",
    descripcio: "Tres puntos (…) de la publicación o del comentario > **Denunciar** > «Non-Consensual Intimate Media». Las normas de Reddit también prohíben los deepfakes sexuales.",
    notes: "Reddit usa las huellas digitales de StopNCII.",
    verificar: false
  },
  {
    id: "discord",
    categoria: "retirada-plataformes",
    nom: "Discord",
    url: "https://discord.com/report",
    descripcio: "Denúncialo desde la app o con este formulario web. Las normas de Discord incluyen los deepfakes sexuales hechos con IA.",
    notes: "No des por hecho que puedes denunciarlo sin cuenta: depende de la ley de cada país.",
    verificar: false
  },
  {
    id: "webs-adults",
    categoria: "retirada-plataformes",
    nom: "Webs para personas adultas",
    url: "https://stopncii.org/partners/industry-partners/",
    descripcio: "Varias webs para adultos (por ejemplo OnlyFans, Pornhub, RedGIFs, xHamster o xVideos) participan en StopNCII, y algunas también en Take It Down: si usas estas herramientas, la imagen también se puede bloquear allí.",
    notes: "Si la web no participa, busca en ella el enlace de retirada de contenido. [VERIFICAR: formularios de retirada de cada web]",
    verificar: true
  },

  /* ---------- 2. Buscadores ---------- */
  {
    id: "google-cerca",
    categoria: "retirada-cercadors",
    nom: "Google: retirar contenido sexual personal de la Búsqueda",
    url: "https://support.google.com/websearch/contact/content_removal_form",
    descripcio: "Puedes pedir que Google deje de mostrar imágenes sexuales tuyas, también las falsas. Para contenido falso, tienen que poder identificarte, tiene que mostrarte falsamente desnuda o en una situación sexual y tiene que haberse difundido sin tu consentimiento. [Más información](https://support.google.com/websearch/answer/16305143).",
    notes: "Solo lo quita de los resultados de Google: la web donde está lo sigue teniendo. Puedes pedirlo tú o alguien que te represente.",
    verificar: false
  },
  {
    id: "google-imatges",
    categoria: "retirada-cercadors",
    nom: "Google Imágenes: retirarla desde la propia imagen",
    url: "https://support.google.com/websearch/answer/16854698",
    descripcio: "Abre la imagen en Google Imágenes > Más (arriba a la derecha) > **Eliminar resultado** > indica que es una imagen sexual tuya y si es real o falsa hecha con IA. Puedes añadir más imágenes y activar la protección contra duplicados y búsquedas futuras.",
    notes: "Tienes que iniciar sesión con una cuenta de Google. Si en la imagen eras menor de edad, Google te lleva a un formulario diferente.",
    verificar: false
  },
  {
    id: "google-resultats-sobre-tu",
    categoria: "retirada-cercadors",
    nom: "Google: «Resultados sobre ti»",
    url: "https://myactivity.google.com/results-about-you",
    descripcio: "Aquí puedes seguir el estado de tus solicitudes de retirada, en el apartado de solicitudes.",
    notes: "Apunta la fecha de cada solicitud y guarda los correos de respuesta.",
    verificar: false
  },
  {
    id: "bing",
    categoria: "retirada-cercadors",
    nom: "Bing (Microsoft): Report a Concern",
    url: "https://www.microsoft.com/digitalsafety/report-a-concern",
    descripcio: "En el formulario de Microsoft, elige el servicio «Bing Search» y pega el enlace del contenido. La política de Microsoft se aplica igual a imágenes reales y sintéticas.",
    notes: "Puede pedirlo la persona afectada o quien la represente. Si en la imagen eras menor de edad, usa Take It Down.",
    verificar: false
  },

  /* ---------- 3. Bloqueo y retirada urgente ---------- */
  {
    id: "stopncii",
    categoria: "bloqueig",
    nom: "StopNCII.org",
    url: "https://stopncii.org/",
    descripcio: "Crea en tu móvil u ordenador una huella digital (hash) de la imagen: **la imagen no sale de tu dispositivo**. Las plataformas participantes (entre otras Facebook, Instagram, Threads, TikTok, Reddit, Snap, X, Bluesky, Microsoft/Bing, OnlyFans y Pornhub) la bloquean si alguien intenta subirla. Incluye las imágenes de desnudo falsas o sintéticas. Es para imágenes en las que tenías **18 años o más**, y necesitas tener la imagen.",
    notes: "Apunta el número de caso y el PIN: si los pierdes, no se pueden recuperar. No funciona en mensajería cifrada, y las versiones recortadas o editadas necesitan su propia huella. [Lista de plataformas](https://stopncii.org/partners/industry-partners/).",
    verificar: false
  },
  {
    id: "take-it-down",
    categoria: "bloqueig",
    nom: "Take It Down (NCMEC)",
    url: "https://takeitdown.ncmec.org/",
    descripcio: "Para imágenes de desnudo, semidesnudo o sexuales de cuando tenías **menos de 18 años**, reales o hechas con IA, tengas la edad que tengas ahora y vivas donde vivas. Funciona como StopNCII: la imagen no sale de tu dispositivo.",
    notes: "No descargues la imagen ni pidas a nadie que te la envíe para usar esta herramienta. [Plataformas participantes](https://takeitdown.ncmec.org/participants/).",
    verificar: false
  },
  {
    id: "aepd-canal-prioritari",
    categoria: "bloqueig",
    nom: "AEPD: Canal Prioritario",
    url: "https://www.aepd.es/canalprioritario",
    descripcio: "Para pedir a la Agencia Española de Protección de Datos la **retirada urgente** de fotos, vídeos o audios sexuales o violentos publicados en internet sin consentimiento. Puede pedirlo la persona afectada o **cualquier persona que lo sepa**. Hay que explicar qué ha pasado y dar los enlaces (URL) del contenido o del perfil que lo difunde. Se presenta con este [formulario de la sede electrónica](https://sedeaepd.gob.es/sede-electronica/procedures/claims/buzon-guiado/Q600) o en papel en una oficina de registro.",
    notes: "No sirve para contenido que solo circula por WhatsApp, Telegram, correo o mensajes privados de redes sociales. Según la AEPD, no se puede recurrir a él si no tienes la nacionalidad española o no estás en España [VERIFICAR: si hay que cumplir las dos condiciones o basta con una]. Es independiente de la denuncia a la policía, y no tiene un plazo fijo.",
    verificar: false
  },
  {
    id: "aepd-canal-menors",
    categoria: "bloqueig",
    nom: "AEPD: Canal Prioritario para menores (de 14 a 17 años)",
    url: "https://sedeaepd.gob.es/sede-electronica/canal-prioritario-menores",
    descripcio: "Si tienes entre 14 y 17 años, puedes pedir directamente la retirada de una imagen sexual tuya o de otra persona. **No hace falta certificado digital**: solo un correo electrónico y una descripción de lo que pasa.",
    notes: "Tampoco cubre mensajes privados (WhatsApp, Telegram o mensajes privados de redes sociales). No hace falta adjuntar la imagen: basta con describir dónde está y, si los tienes, poner sus enlaces.",
    verificar: false
  },

  /* ---------- 4. Denuncia a la policía ---------- */
  {
    id: "mossos-denuncia",
    categoria: "denuncia-policia",
    nom: "Mossos d'Esquadra (policía de Cataluña): cómo denunciar",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/atencio-personalitzada-i-com-denunciar/",
    descripcio: "Puedes denunciar en **cualquier comisaría de los Mossos, las 24 horas**. Después, el Grupo de Atención a la Víctima (GAV) hace el seguimiento del caso. Si tienes dudas antes de ir, escribe al WhatsApp 601 00 11 22 (24 h). Si estás en peligro, llama al 112.",
    notes: "Por ahora, estos hechos no se pueden denunciar por internet: hay que ir en persona. Pide una copia de la denuncia y apunta su número.",
    verificar: false
  },
  {
    id: "mossos-violencia-digital",
    categoria: "denuncia-policia",
    nom: "Mossos d'Esquadra: violencias machistas digitales",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-masclistes-digitals/",
    descripcio: "Información de los Mossos sobre la violencia machista en internet: cómo guardar pruebas y dónde denunciarlo.",
    notes: "Si eres víctima de violencia machista, en la comisaría tienes derecho a un abogado o abogada gratuitos.",
    verificar: false
  },
  {
    id: "policia-nacional",
    categoria: "denuncia-policia",
    nom: "Policía Nacional (fuera de Cataluña)",
    url: "https://www.policia.es/_es/denuncias.php",
    descripcio: "En Cataluña, la policía de referencia son los Mossos. Si estás en otra comunidad autónoma, puedes denunciarlo en cualquier comisaría de la Policía Nacional. Los hechos de carácter sexual se tienen que denunciar en persona, no por internet. Emergencias: 091 o 112.",
    notes: "",
    verificar: true
  },
  {
    id: "guardia-civil",
    categoria: "denuncia-policia",
    nom: "Guardia Civil (fuera de Cataluña)",
    url: "[URL_PENDIENTE]",
    descripcio: "En lugares donde actúa la Guardia Civil, para denunciarlo hay que ir en persona. Su denuncia por internet solo sirve para algunos trámites concretos (como hurtos o pérdida de documentos). Emergencias: 062 o 112.",
    notes: "",
    verificar: true
  },

  /* ---------- 5. Apoyo psicológico ---------- */
  {
    id: "sie-digital-suport",
    categoria: "salut-mental",
    nom: "SIE Digital (Generalitat)",
    url: "https://siedigital.gencat.cat/",
    descripcio: "Apoyo psicológico, jurídico y técnico especializado en violencia machista digital, también para imágenes falsas hechas con IA. Teléfono y WhatsApp 670 70 70 90, Telegram, chat o correo.",
    notes: "De lunes a jueves de 9 a 19 h y viernes de 9 a 15 h.",
    verificar: false
  },
  {
    id: "024-suport",
    categoria: "salut-mental",
    nom: "024 · Línea de atención a la conducta suicida",
    url: "https://www.sanidad.gob.es/ca/linea024/home.htm",
    descripcio: "Si tienes pensamientos de hacerte daño o de suicidio, o te preocupa alguien. Gratuito, confidencial, 24 horas. También por chat.",
    notes: "Si tu vida corre peligro ahora mismo, llama al 112.",
    verificar: false
  },
  {
    id: "siad",
    categoria: "salut-mental",
    nom: "SIAD · Servicios de Información y Atención a las Mujeres (Cataluña)",
    url: "https://igualtat.gencat.cat",
    descripcio: "Servicios gratuitos de tu ayuntamiento o consejo comarcal: te escuchan, te informan de tus derechos y te ofrecen orientación psicológica y jurídica. Si vives fuera de la ciudad de Barcelona, a menudo son la primera puerta de entrada.",
    notes: "Para encontrar el más cercano, usa el mapa de la red SIAD enlazado en la portada de la web de Igualtat.",
    verificar: false
  },
  {
    id: "piad-barcelona",
    categoria: "salut-mental",
    nom: "PIAD · Puntos de Información y Atención a las Mujeres (Barcelona)",
    url: "https://ajuntament.barcelona.cat/dones/",
    descripcio: "En cada distrito de Barcelona: asesoramiento psicológico y jurídico gratuito para mujeres de más de 16 años.",
    notes: "Cita previa en el 900 922 357 (gratuito), de lunes a viernes de 9 a 19 h, o por correo al PIAD de tu distrito.",
    verificar: false
  },
  {
    id: "prevencio-suicidi-bcn-suport",
    categoria: "salut-mental",
    nom: "Teléfono de Prevención del Suicidio de Barcelona",
    url: "https://www.barcelona.cat/infobarcelona/en/tema/health-and-safety/el-telefon-de-prevencio-del-suicidi-ha-ates-mes-de-24-000-trucades-en-els-darrers-5-anys_1549596.html",
    descripcio: "900 925 555: gratuito, 24 horas, todos los días. Lo atiende voluntariado formado y supervisado por psicólogos.",
    notes: "",
    verificar: false
  },
  {
    id: "bloom-chayn",
    categoria: "salut-mental",
    nom: "Bloom (Chayn): curso «Abuso basado en imágenes y reconstruirnos»",
    url: "https://bloom.chayn.co/es/courses/image-based-abuse-and-rebuilding-ourselves",
    descripcio: "Curso en vídeo gratuito, en castellano, con un enfoque sensible al trauma, para recuperarse del abuso con imágenes íntimas. Puedes hacerlo de forma anónima y a tu ritmo.",
    notes: "Es un curso para hacer por tu cuenta, no un foro ni una terapia.",
    verificar: false
  },
  {
    id: "telefon-esperanca-suport",
    categoria: "salut-mental",
    nom: "Teléfono de la Esperanza (Barcelona)",
    url: "[VERIFICAR: web oficial]",
    descripcio: "Línea de escucha anónima para momentos de crisis emocional, soledad o angustia: 93 414 48 48.",
    notes: "[VERIFICAR: número y horario]",
    verificar: true
  },
  {
    id: "copc",
    categoria: "salut-mental",
    nom: "Colegio Oficial de Psicología de Cataluña (COPC)",
    url: "https://www.copc.cat/",
    descripcio: "Si buscas una psicóloga privada, comprueba que esté colegiada. El Colegio tiene un programa de atención psicológica solidaria (Psicoxarxa Solidària) para personas con pocos ingresos, a través de entidades sociales.",
    notes: "Si no puedes pagar una terapia, los servicios públicos (SIE Digital, SIAD, PIAD, SARA) también ofrecen atención psicológica.",
    verificar: true
  },

  /* ---------- 6. Asesoramiento legal ---------- */
  {
    id: "oavd-legal",
    categoria: "ajuda-legal",
    nom: "Oficinas de Atención a la Víctima del Delito (OAVD)",
    url: "https://seujudicial.gencat.cat/ca/que-cal-fer-si/soc-victima-de/soc-victima-dun-delicte/oficines-datencio-a-les-victimes-del-delicte",
    descripcio: "Servicio público y gratuito de la Generalitat: te informa de tus derechos, también antes de denunciar, y te acompaña en el proceso judicial (órdenes de protección, asistencia jurídica gratuita, ayudas, apoyo psicológico).",
    notes: "Teléfono gratuito 900 12 18 84, de lunes a viernes de 8 a 22 h.",
    verificar: false
  },
  {
    id: "icab-soj",
    categoria: "ajuda-legal",
    nom: "Colegio de la Abogacía de Barcelona (ICAB): orientación jurídica y justicia gratuita",
    url: "https://www.icab.es/ca/serveis-al-ciutada/justicia-gratuita/soj-on-line/index.html",
    descripcio: "El Servicio de Orientación Jurídica (SOJ) te orienta, presencialmente o en línea. Si eres víctima de violencia machista o sexual, tienes derecho a **asistencia jurídica gratuita** sea cual sea tu sueldo, también desde el momento de la denuncia.",
    notes: "Pregunta si tu caso concreto entra. Teléfono del ICAB: 934 961 880. [VERIFICAR: si la orientación del SOJ es gratuita y el horario]",
    verificar: false
  },
  {
    id: "linies-assessorament",
    categoria: "ajuda-legal",
    nom: "016 y 900 900 120: asesoramiento jurídico por teléfono",
    url: "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/",
    descripcio: "El **016** ofrece asesoramiento jurídico todos los días de 8 a 22 h. El **900 900 120** de la Generalitat (24 h) lo atienden psicólogas y abogadas y hace un primer asesoramiento jurídico.",
    notes: "Los dos son gratuitos y confidenciales.",
    verificar: false
  },
  {
    id: "noctambulas-legal",
    categoria: "ajuda-legal",
    nom: "Observatorio Noctámbul@s: asesoramiento jurídico en violencias sexuales",
    url: "https://mossos.gencat.cat/ca/temes/dones/Violencia-sexual/directori-recursos-violencies-sexuals/index.html",
    descripcio: "Asesoramiento jurídico gratuito, anónimo y confidencial sobre violencias sexuales, por teléfono y WhatsApp en el 608 871 237 (todos los días, de 9 a 13 h y de 16 a 20 h). El enlace lleva al directorio de los Mossos donde aparece este servicio.",
    notes: "[VERIFICAR: que el servicio sigue activo, si atiende casos de violencia digital y la web propia, violenciessexuals.org]",
    verificar: true
  },

  /* ---------- 7. Organizaciones ---------- */
  {
    id: "sie-digital-org",
    categoria: "organitzacions",
    nom: "SIE Digital (Generalitat de Catalunya)",
    url: "https://siedigital.gencat.cat/",
    descripcio: "El servicio público catalán especializado en violencia machista digital: imágenes íntimas difundidas sin consentimiento, sextorsión, imágenes falsas hechas con IA. También atiende al entorno y a profesionales.",
    notes: "Teléfono y WhatsApp 670 70 70 90.",
    verificar: false
  },
  {
    id: "igualtat-gencat",
    categoria: "organitzacions",
    nom: "Departament d'Igualtat i Feminismes (Departamento de Igualdad y Feminismos, Generalitat)",
    url: "https://igualtat.gencat.cat",
    descripcio: "Portal de los servicios públicos catalanes contra la violencia machista: la línea 900 900 120, los SIE, los SIAD y el mapa para encontrar el servicio más cercano.",
    notes: "",
    verificar: false
  },
  {
    id: "sie-xarxa",
    categoria: "organitzacions",
    nom: "Red de SIE · Servicios de Intervención Especializada en violencia machista",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/serveis-dintervencio-especialitzada-en-violencia-masclista-SIE-/",
    descripcio: "Servicios públicos que te acompañan en la recuperación después de la violencia machista, con apoyo psicológico, social y jurídico, en toda Cataluña.",
    notes: "Para empezar, llama al 900 900 120 o dirígete al SIAD de tu municipio.",
    verificar: true
  },
  {
    id: "sara-org",
    categoria: "organitzacions",
    nom: "SARA (Ayuntamiento de Barcelona)",
    url: "https://ajuntament.barcelona.cat/dones/ca/serveis-i-programes/servei-atencio-recuperacio-i-acollida",
    descripcio: "Atención psicológica y social, asesoramiento legal y acompañamiento para mujeres, niñas, niños y adolescentes de Barcelona que sufren violencia machista. Cita previa en el 900 922 357 (gratuito).",
    notes: "Si tienes de 12 a 17 años: 932 915 959 o sara.jove@bcn.cat.",
    verificar: false
  },
  {
    id: "anar-org",
    categoria: "organitzacions",
    nom: "Fundación ANAR",
    url: "https://www.anar.org/",
    descripcio: "Ayuda a niños, niñas y adolescentes por teléfono (900 20 20 10) y chat, a cualquier hora y de forma gratuita y confidencial.",
    notes: "",
    verificar: false
  },
  {
    id: "pantallasamigas-cai",
    categoria: "organitzacions",
    nom: "PantallasAmigas: Centro de Ayuda en Internet",
    url: "https://www.pantallasamigas.net/centro-de-ayuda-en-internet-cai-lineas-de-ayuda/",
    descripcio: "Entidad educativa sobre bienestar digital de niños, niñas y adolescentes. Atiende consultas sobre ciberacoso, violencia de género en línea, sexting y sextorsión por WhatsApp (+34 688 713 772) y formulario web.",
    notes: "Pensado sobre todo para menores de edad y su entorno.",
    verificar: false
  },
  {
    id: "xarxa-sai-lgbti",
    categoria: "organitzacions",
    nom: "Red SAI LGBTI+ (Generalitat)",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/lgbti/xarxa-sai/",
    descripcio: "Puntos de atención en toda Cataluña (también en las universidades) para personas que sufren discriminación o violencia LGBTI-fóbica: información, asesoramiento jurídico y apoyo psicológico.",
    notes: "Busca el punto más cercano en el mapa de la web. Punto de información de Barcelona: 93 516 64 24.",
    verificar: true
  },
  {
    id: "mossos-directori",
    categoria: "organitzacions",
    nom: "Directorio de recursos sobre violencias sexuales (Mossos d'Esquadra)",
    url: "https://mossos.gencat.cat/ca/temes/dones/Violencia-sexual/directori-recursos-violencies-sexuals/index.html",
    descripcio: "Lista oficial de servicios de atención a víctimas de violencias sexuales en Cataluña.",
    notes: "Se actualizó en 2022: comprueba los datos de cada servicio en su web.",
    verificar: false
  },
  {
    id: "revenge-porn-helpline",
    categoria: "organitzacions",
    nom: "Revenge Porn Helpline (Reino Unido)",
    url: "https://www.revengepornhelpline.org.uk/how-can-we-help/if-we-can-t-help-who-can/help-for-victims-outside-the-uk",
    descripcio: "Servicio británico de referencia en abuso con imágenes íntimas. Solo atiende a personas del Reino Unido, pero tiene [guías sobre deepfakes](https://www.revengepornhelpline.org.uk/information-and-advice/need-help-and-advice/deepfakes-edited-or-altered-sexual-images/) (en inglés) y, para España, remite a INCIBE.",
    notes: "Desde aquí, el recurso equivalente es el 017 de INCIBE.",
    verificar: false
  },

  /* ---------- 8. Comunidades de apoyo ---------- */
  {
    id: "pandoras-aquarium",
    categoria: "comunitat",
    nom: "Pandora's Aquarium (en inglés)",
    url: "https://www.pandys.org/",
    descripcio: "Foro y chat gratuitos de apoyo entre iguales para supervivientes de violencia sexual y las personas que las acompañan. No es específico del abuso con imágenes.",
    notes: "La gestiona Pandora's Project (EE. UU.), con personal voluntario desde 1999, y la modera un grupo diverso de supervivientes (no profesionales). Antes de entrar, lee sus normas y no publiques nunca imágenes.",
    verificar: true
  },
  {
    id: "comunitat-propera",
    categoria: "comunitat",
    nom: "Grupos de apoyo cerca de ti",
    url: "https://siedigital.gencat.cat/",
    descripcio: "No hemos encontrado ninguna comunidad en línea moderada, en catalán o castellano, específica para víctimas de deepfakes. Pregunta en el SIE Digital o en el SIAD de tu municipio si hay grupos de apoyo cerca de ti.",
    notes: "Evita los grupos sin moderación: pueden hacerte más daño que bien.",
    verificar: true
  },

  /* ---------- 9. Colegio, universidad y trabajo ---------- */
  {
    id: "ub-protocol",
    categoria: "escola-feina",
    nom: "Universitat de Barcelona: protocolo contra las violencias machistas y LGTBIQ+fóbicas",
    url: "https://web.ub.edu/ca/web/igualtat/protocol",
    descripcio: "Protocolo aprobado el 21 de octubre de 2025, que incluye expresamente la violencia digital. La Unidad de Igualdad te escucha de forma confidencial (934 031 382, igualtat@ub.edu) y hay un teléfono del protocolo: 690 052 987.",
    notes: "También hay un [buzón en línea](https://web.ub.edu/ca/web/igualtat/bustia-de-violencies-masclistes-i-lgbtiq-fobiques). Si eres estudiante, puedes pedir adaptaciones académicas.",
    verificar: false
  },
  {
    id: "usav-educacio",
    categoria: "escola-feina",
    nom: "USAV · Unidad de Apoyo al Alumnado en situación de Violencia (Departament d'Educació)",
    url: "[URL_PENDIENTE]",
    descripcio: "Unidad del Departament d'Educació (Departamento de Educación de la Generalitat) para alumnos que sufren violencia. Muy útil si las imágenes circulan por el instituto.",
    notes: "[VERIFICAR: teléfono 900 900 098 y correo]",
    verificar: true
  },
  {
    id: "anar-assetjament-escolar",
    categoria: "escola-feina",
    nom: "Teléfono contra el acoso escolar (ANAR · Ministerio de Educación)",
    url: "https://www.anar.org/",
    descripcio: "Línea 900 018 018, que la Fundación ANAR gestiona por encargo del Ministerio de Educación. Útil si las imágenes circulan en el colegio o el instituto.",
    notes: "[VERIFICAR: horario y condiciones]",
    verificar: true
  },
  {
    id: "feina-pendent",
    categoria: "escola-feina",
    nom: "En el trabajo [PENDIENTE]",
    url: "[URL_PENDIENTE]",
    descripcio: "[VERIFICAR: recurso para el ámbito laboral (protocolo contra el acoso sexual en la empresa, a quién dirigirse). Todavía no lo hemos comprobado.]",
    notes: "",
    verificar: true
  },

  /* ---------- 10. Material educativo ---------- */
  {
    id: "incibe-cas-ia",
    categoria: "educacio",
    nom: "INCIBE: qué hacer si se difunden imágenes sexualizadas hechas con IA (caso real)",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad/casos-reales/difusion-en-tiktok-de-imagenes-sexualizadas-con-ia-de-una-menor",
    descripcio: "Caso real (junio de 2026) de una menor con los pasos recomendados, en orden: denunciar a la policía, guardar pruebas sin modificarlas, no interactuar con quien lo difunde, denunciarlo en la plataforma, pedir su retirada a la AEPD y llamar al 017.",
    notes: "Útil para familias y centros educativos.",
    verificar: false
  },
  {
    id: "incibe-foto-descontrolada",
    categoria: "educacio",
    nom: "INCIBE: cómo actuar cuando una foto se ha descontrolado",
    url: "https://www.incibe.es/menores/blog/como-actuar-cuando-una-foto-se-ha-descontrolado",
    descripcio: "Artículo para adolescentes y familias sobre qué hacer cuando una foto íntima circula sin control.",
    notes: "Es de 2020 y habla de sexting, no de imágenes hechas con IA.",
    verificar: false
  },
  {
    id: "pantallasamigas",
    categoria: "educacio",
    nom: "PantallasAmigas",
    url: "https://www.pantallasamigas.net/",
    descripcio: "Iniciativa que desde 2004 promueve un uso seguro y saludable de internet entre niños, niñas y adolescentes, con materiales sobre ciberacoso, sextorsión y violencia de género en línea.",
    notes: "",
    verificar: false
  },
  {
    id: "save-the-children",
    categoria: "educacio",
    nom: "Save the Children: informe «Redes que atrapan» (2025)",
    url: "https://www.savethechildren.es/",
    descripcio: "Encuesta a 1.008 jóvenes de 18 a 21 años: **1 de cada 5** dice que, cuando era menor, le crearon con IA imágenes de desnudo falsas que se difundieron sin consentimiento. Útil para sacar el tema en clase o en casa.",
    notes: "Busca el informe por su nombre en la web de Save the Children.",
    verificar: false
  },
  {
    id: "guia-alia-mossos",
    categoria: "educacio",
    nom: "Guía «Violències masclistes digitals: quines són i què hi podem fer?» (Violencias machistas digitales: cuáles son y qué podemos hacer)",
    url: "https://dsp.interior.gencat.cat/handle/20.500.14007/3392",
    descripcio: "Guía en catalán de la asociación Alia con los Mossos d'Esquadra (Generalitat, diciembre de 2020).",
    notes: "",
    verificar: true
  },
  {
    id: "fembloc-docs",
    categoria: "educacio",
    nom: "FemBloc: documentación sobre violencias machistas digitales",
    url: "https://docs.fembloc.cat",
    descripcio: "Materiales del proyecto piloto FemBloc (2022), impulsado por Alia, Donestech, Calala y la Universitat de Barcelona.",
    notes: "La línea de atención de FemBloc ya no funciona: para atención directa, dirígete al SIE Digital.",
    verificar: false
  }
];
