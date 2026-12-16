/* ==========================================================================
   HELPLINES AND SUPPORT SERVICES
   --------------------------------------------------------------------------
   Anyone can edit this file, no coding needed.
   Each service is a block { … } separated by commas. Fields:
     id         → short internal name, no spaces or accents (not shown on the website).
     nom        → name of the service, as shown on the website.
     numero     → number to call, as text ("112", "900 900 120"…).
                  If the service has no phone number to call, leave it empty: "".
     descripcio → 1 or 2 sentences: what it does and who it is for. Allows **bold**.
     horari     → opening hours and cost (free, confidential…).
     altres     → other channels: WhatsApp, Telegram, email, chat…
                  Links: [text](https://…) and emails: [email](mailto:x@y).
     url        → official website of the service (not a news article).
     etiquetes  → which lists on the website the service appears in:
                    "emergencia"   → step 1 of “If it happened to you” (the most urgent)
                    "victimes"     → full list of helplines for victims
                    "menors"       → services for under-18s
                    "testimonis"   → “If you received one” (witnesses)
                    "salut-mental" → emotional support
     verificar  → true = the yellow VERIFY label is shown. Change it to false
                  once someone on the team has checked it on the official website.
   THE ORDER MATTERS: services appear in each list in the order of this
   file. The most important ones go first.
   Data checked by a second person on 2026-12-10. Everything in
   [SQUARE BRACKETS] is still to be filled in or checked.
   Don't use straight double quotes (") inside the texts: use “ ” instead.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.contactes = [
  {
    id: "112",
    nom: "112 · Emergencies",
    numero: "112",
    descripcio: "If you are in danger right now or someone is threatening you, call 112. It is for any kind of emergency.",
    horari: "Free. 24 hours a day, 365 days a year.",
    altres: "There is also a video call service in sign language, 24 hours a day.",
    url: "https://112.gencat.cat",
    etiquetes: ["emergencia", "victimes"],
    verificar: false
  },
  {
    id: "016",
    nom: "016 · Support for all forms of violence against women",
    numero: "016",
    descripcio: "Service of the Ministerio de Igualdad (Spanish Ministry of Equality): information, psychosocial support and legal advice. Your family or friends can call too.",
    horari: "Free and confidential. 24 hours; legal advice every day from 8:00 to 22:00. Phone support in 53 languages. On many smartphones sold in Spain, calls to 016 are not saved in the call log: check your call history and delete the call if it appears.",
    altres: "WhatsApp 600 000 016 (messages only) · [email](mailto:016-online@igualdad.gob.es) · 24-hour chat on the website · text phone (DTS) for Deaf people: 900 116 016",
    url: "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "900-900-120",
    nom: "900 900 120 · Gender-based violence helpline (Generalitat, the Catalan government)",
    numero: "900 900 120",
    descripcio: "Answered by a team of psychologists and lawyers: they listen to you, guide you and, if needed, activate the emergency services. You can call yourself, or someone close to you or a professional can call.",
    horari: "Free and confidential. 24 hours a day, 365 days a year. Support in 124 languages.",
    altres: "[Email](mailto:900900120@gencat.cat), with the same hours.",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/linia-datencio-contra-la-violencia-masclista-900-900-120-/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "sie-digital",
    nom: "SIE Digital · Specialist service for digital gender-based violence (Generalitat, the Catalan government)",
    numero: "670 70 70 90",
    descripcio: "**The Catalan public service specialising in gender-based violence online**, including intimate images shared without consent and fake images created with AI. It offers legal, psychological and technical support to women living in Catalonia, and also to the people around them and to professionals.",
    horari: "Confidential call. Monday to Thursday from 9:00 to 19:00 and Friday from 9:00 to 15:00 (not 24 hours).",
    altres: "[WhatsApp](https://wa.me/34670707090) · [Telegram @siedigital](https://t.me/siedigital) · [email](mailto:atencio.siedigital.igualtat@gencat.cat) · chat and secure form on the website · in person by appointment",
    url: "https://siedigital.gencat.cat/",
    etiquetes: ["emergencia", "victimes", "testimonis"],
    verificar: false
  },
  {
    id: "017-incibe",
    nom: "017 · Cybersecurity helpline (INCIBE, the Spanish National Cybersecurity Institute)",
    numero: "017",
    descripcio: "A technical, psychosocial and legal team that guides you if content of you has been published without your permission or if someone is blackmailing you. It helps adults, minors, families and teachers. It is not a channel for reporting a crime.",
    horari: "Free and confidential. Every day from 8:00 to 23:00. Calls are not recorded.",
    altres: "WhatsApp 900 116 117 (save it to your contacts first) · Telegram @INCIBE017 · [web form](https://www.incibe.es/linea-de-ayuda-en-ciberseguridad/formulario017)",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad",
    etiquetes: ["emergencia", "victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "anar",
    nom: "Fundación ANAR · Phone and chat for children and teenagers",
    numero: "900 20 20 10",
    descripcio: "If you are under 18, they will listen to you and help you here, at any time and anywhere in Spain.",
    horari: "Free and confidential. 24 hours a day, all year round.",
    altres: "24-hour chat: [chatanar.es](https://chatanar.es) (choose “Menor de edad”, under 18)",
    url: "https://www.anar.org/",
    etiquetes: ["emergencia", "victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "024",
    nom: "024 · Suicide prevention helpline",
    numero: "024",
    descripcio: "If you are having thoughts of hurting yourself or of suicide, or you are worried about someone, call 024. Professionals will answer.",
    horari: "Free and confidential. 24 hours a day, 365 days a year, across Spain.",
    altres: "Also online chat (with the Red Cross) and video interpreting in sign language. If your life is in danger right now, call 112.",
    url: "https://www.sanidad.gob.es/ca/linea024/home.htm",
    etiquetes: ["emergencia", "victimes", "salut-mental"],
    verificar: false
  },
  {
    id: "infancia-respon",
    nom: "116 111 · Infància Respon, the Catalan children's helpline (Generalitat)",
    numero: "116 111",
    descripcio: "For children and teenagers experiencing violence, bullying or cyberbullying, and for anyone who knows of a case.",
    horari: "Free. 24 hours a day, 365 days a year.",
    altres: "WhatsApp 677 484 322 · chat at [totok.cat](https://www.totok.cat/)",
    url: "https://www.totok.cat/",
    etiquetes: ["victimes", "menors", "testimonis"],
    verificar: false
  },
  {
    id: "mossos-whatsapp",
    nom: "Mossos d'Esquadra (the Catalan police) · WhatsApp for gender-based violence",
    numero: "",
    descripcio: "Police information and advice on gender-based violence, for example if you have questions before reporting it. **It does not replace 112 or making a police report.**",
    horari: "24 hours a day, 365 days a year. Non-urgent support.",
    altres: "WhatsApp **601 00 11 22** · [email](mailto:mossos.atenciovictimes@gencat.cat) · To report it: at any police station, 24 hours a day.",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-masclistes-digitals/",
    etiquetes: ["victimes", "testimonis"],
    verificar: false
  },
  {
    id: "oavd",
    nom: "Oficines d'Atenció a la Víctima del Delicte (OAVD) · Crime Victim Support Offices (Generalitat, the Catalan government)",
    numero: "900 12 18 84",
    descripcio: "They tell you about your rights and support you before, during and after the court process: protection orders, free legal aid, financial help and psychological support. Also before you report it.",
    horari: "Free. Monday to Friday, from 8:00 to 22:00.",
    altres: "The phone number is the Generalitat’s information line for crime victims (Servei d'Informació i Orientació Telemàtica de Víctimes de Delictes) · [Email](mailto:infovictimesdelicte.justicia@gencat.cat)",
    url: "https://seujudicial.gencat.cat/ca/que-cal-fer-si/soc-victima-de/soc-victima-dun-delicte/oficines-datencio-a-les-victimes-del-delicte",
    etiquetes: ["victimes"],
    verificar: false
  },
  {
    id: "sara-barcelona",
    nom: "SARA · Servei d'Atenció, Recuperació i Acollida, the support, recovery and shelter service (Barcelona City Council)",
    numero: "900 922 357",
    descripcio: "Barcelona city service for women, children and teenagers experiencing gender-based violence: psychological and social support, legal advice and accompaniment. With this same number you can also book an appointment at the PIAD (information points for women in each district).",
    horari: "Free, by appointment (check the opening hours on the website). Urgent cases without an appointment: Monday to Friday (not public holidays), from 9:00 to 13:00, at c/ Marie Curie 16.",
    altres: "Ages 12 to 17 (SARA Jove): 932 915 959 or [email](mailto:sara.jove@bcn.cat) · Outside SARA's opening hours: CUESB, 900 703 030 (free)",
    url: "https://ajuntament.barcelona.cat/dones/ca/serveis-i-programes/servei-atencio-recuperacio-i-acollida",
    etiquetes: ["victimes", "menors"],
    verificar: false
  },
  {
    id: "anar-families",
    nom: "Fundación ANAR · Line for adults, families and schools",
    numero: "600 50 51 52",
    descripcio: "For mothers, fathers, teachers and other adults who want to help a child or teenager.",
    horari: "Free and confidential. 24 hours a day, every day. Answered by psychologists.",
    altres: "Also by chat at [chatanar.es](https://chatanar.es) (choose “Adulto/a”, adult)",
    url: "https://www.anar.org/telefono-anar-familia-y-centros-escolares/",
    etiquetes: ["menors", "testimonis"],
    verificar: false
  },
  {
    id: "prevencio-suicidi-bcn",
    nom: "Telèfon de Prevenció del Suïcidi de Barcelona (Barcelona suicide prevention line)",
    numero: "900 925 555",
    descripcio: "To talk if you are having thoughts of suicide or going through a very hard time. Answered by trained volunteers supervised by psychologists.",
    horari: "Free. 24 hours a day, 365 days a year.",
    altres: "",
    url: "https://esperancaenlinia.org/que-fem/telefon-prevencio-suicidi/",
    etiquetes: ["salut-mental", "victimes"],
    verificar: false
  },
  {
    id: "telefon-esperanca",
    nom: "Telèfon de l'Esperança (Fundació Ajuda i Esperança, Barcelona)",
    numero: "93 414 48 48",
    descripcio: "A listening line for when you feel overwhelmed, alone or in crisis. Answered anonymously by trained volunteers.",
    horari: "Free, anonymous and confidential. 24 hours a day, 365 days a year.",
    altres: "",
    url: "https://esperancaenlinia.org/que-fem/telefon/",
    etiquetes: ["salut-mental"],
    verificar: false
  },
  {
    id: "esperanca-joves",
    nom: "Xat de Suport Emocional per a Adolescents i Joves · WhatsApp emotional support for young people (Esperança en línia)",
    numero: "",
    descripcio: "If you are 14 to 25 and would rather write than call. Volunteers answer and, if needed, refer you to public services. No need to register or download an app.",
    horari: "Free and confidential. 24 hours a day, 365 days a year.",
    altres: "[WhatsApp 679 333 363](https://wa.me/34679333363)",
    url: "https://esperancaenlinia.org/que-fem/xat-suport-emocional-joves/",
    etiquetes: ["salut-mental", "menors"],
    verificar: false
  },
  {
    id: "noctambulas",
    nom: "Observatori Noctàmbul@s · Legal advice on sexual violence",
    numero: "608 871 237",
    descripcio: "Consultori sobre violències sexuals (sexual violence advice line): free, anonymous and confidential advice on sexual violence, including legal advice (Fundació Salut i Comunitat).",
    horari: "Free, anonymous and confidential. Opening hours may change: check them on the website before you call. [VERIFY: current opening hours]",
    altres: "Also by [WhatsApp](https://wa.me/34608871237) on the same number · [email](mailto:violencies.sexuals@fsyc.org) · Fundació Salut i Comunitat: 93 380 47 12",
    url: "https://www.violenciessexuals.org/",
    etiquetes: ["victimes"],
    verificar: true
  }
];
