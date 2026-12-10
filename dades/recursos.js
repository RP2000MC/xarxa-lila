/* ==========================================================================
   RESOURCES (useful links, grouped by category)
   --------------------------------------------------------------------------
   Anyone can edit this file, no coding needed.
   Each resource is a block { … } separated by commas. Fields:
     id         → short internal name, no spaces or accents (not shown on the website).
     categoria  → which section of the website it appears in. It must be EXACTLY one of these:
                    "retirada-plataformes" → reporting it to social networks and apps
                    "retirada-cercadors"   → removing it from Google and Bing results
                    "bloqueig"             → blocking it from spreading and urgent removal
                    "denuncia-policia"     → how and where to report it to the police
                    "salut-mental"         → psychological support
                    "ajuda-legal"          → legal advice
                    "organitzacions"       → organisations and support services
                    "comunitat"            → peer support communities
                    "escola-feina"         → protocols at school, university or work
                    "educacio"             → materials for schools and families
     nom        → name of the resource (it is the link text).
     url        → official website of the resource (not a news article).
     descripcio → what it is and how to use it, in one or two sentences.
     notes      → practical tip (optional).
                  descripcio and notes allow **bold** and [text](https://…).
     verificar  → true = the yellow VERIFY label is shown. Change it to false
                  once someone on the team has checked it on the official website.
   Within each category, resources appear in the order of this file.
   Data checked by a second person on 2026-12-10. Everything in
   [SQUARE BRACKETS] is still to be filled in or checked.
   App menu names may change depending on the language and the version.
   Don't use straight double quotes (") inside the texts: use “ ” instead.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.recursos = [

  /* ---------- 1. Reporting it to the platforms ---------- */
  {
    id: "meta-ncii",
    categoria: "retirada-plataformes",
    nom: "Instagram and Facebook (Meta)",
    url: "https://www.meta.com/help/policies/1437976901029950/",
    descripcio: "On the post, tap the three dots (…) > **Report** and follow the steps, saying that it is an intimate image shared without your permission. Meta's rules also ban intimate deepfakes.",
    notes: "Meta's specialised form and its page about deepfakes only work in the US. From here, use the Report option in the app and also [StopNCII](https://stopncii.org/).",
    verificar: false
  },
  {
    id: "instagram-suplantacio",
    categoria: "retirada-plataformes",
    nom: "Instagram and Threads: a profile pretending to be you",
    url: "https://help.instagram.com/contact/636276399721841",
    descripcio: "Form to report an account that is pretending to be you (or your daughter or son). You need to give the username of the fake profile.",
    notes: "Take a screenshot of the profile before you report it: it is evidence.",
    verificar: false
  },
  {
    id: "facebook-suplantacio",
    categoria: "retirada-plataformes",
    nom: "Facebook: a profile pretending to be you",
    url: "https://www.facebook.com/help/174210519303259",
    descripcio: "Go to the fake profile, tap Options (…) below the cover photo > **Report profile** and follow the steps. If you don't have a Facebook account, the same page links to a form.",
    notes: "You can also report it from Messenger.",
    verificar: false
  },
  {
    id: "tiktok",
    categoria: "retirada-plataformes",
    nom: "TikTok",
    url: "https://www.tiktok.com/support/faq_detail?id=7636676986282449428",
    descripcio: "In the app, press and hold the post (or tap Share) > **Report**, choose the reason and send it. On a computer: three dots (…) > Report.",
    notes: "TikTok's web form for sexual deepfakes is for US residents. From here, report it in the app and also use StopNCII or Take It Down.",
    verificar: false
  },
  {
    id: "x-twitter",
    categoria: "retirada-plataformes",
    nom: "X (Twitter)",
    url: "https://help.x.com/en/rules-and-policies/intimate-media",
    descripcio: "On the post: **Report** > “Private or non-consensual content” > the option for sharing a sexual or intimate photo or video of you or someone else without permission. X's policy includes images made with AI.",
    notes: "Anyone can report it, not only the victim. If you are a witness, you can report it too.",
    verificar: false
  },
  {
    id: "telegram",
    categoria: "retirada-plataformes",
    nom: "Telegram",
    url: "https://telegram.org/faq",
    descripcio: "Press and hold the message (on Android, tap it; on a computer, right-click) > **Report** and choose the reason. You can also write to [abuse@telegram.org](mailto:abuse@telegram.org) with the link to the channel or group (t.me/…).",
    notes: "Telegram is unlikely to act on private chats. In the European Union there is also a [form for illegal content](https://telegram.org/dsa-report): explain clearly why it is illegal.",
    verificar: false
  },
  {
    id: "whatsapp",
    categoria: "retirada-plataformes",
    nom: "WhatsApp",
    url: "https://faq.whatsapp.com/1142481766359885/?cms_platform=android&locale=en_US",
    descripcio: "Open the chat > More > **Report**, or tap the contact or group info and scroll down to Report. WhatsApp receives the latest messages from the chat and nobody knows you reported it.",
    notes: "Blocking doesn't delete what has already been sent. The Canal Prioritario of the Spanish Data Protection Agency (AEPD) doesn't act on private messages: in that case, the way forward is a police report.",
    verificar: false
  },
  {
    id: "snapchat",
    categoria: "retirada-plataformes",
    nom: "Snapchat",
    url: "https://help.snapchat.com/hc/en-us/articles/7012399221652-How-do-I-report-abuse-illegal-content-or-other-violations-on-Snapchat",
    descripcio: "Press and hold the Snap, chat or profile > **Report**. There is also a [web form](https://help.snapchat.com/hc/requests/new?co=true&tf_23701027754644=cf_report_violation_nudity_sexual_content_leak&ticket_form_id=17471023300884) where you can say that someone is sharing intimate images of you without permission.",
    notes: "For illegal content in the EU: Report > “Illegal content (DSA or OSA)”.",
    verificar: false
  },
  {
    id: "youtube",
    categoria: "retirada-plataformes",
    nom: "YouTube",
    url: "https://support.google.com/youtube/contact/privacy_complaint",
    descripcio: "If there is a video that shows you, real or altered with AI, fill in the privacy complaint form and say clearly where you appear.",
    notes: "Usually the person affected has to ask (or their father, mother, guardian or a legal representative). YouTube may give the uploader time to delete it.",
    verificar: false
  },
  {
    id: "reddit",
    categoria: "retirada-plataformes",
    nom: "Reddit",
    url: "https://support.reddithelp.com/hc/en-us/articles/360043513951-What-should-I-do-if-someone-has-shared-or-threatened-to-share-intimate-images-of-me-or-somebody-I-know",
    descripcio: "Three dots (…) on the post or comment > **Report** > “Non-Consensual Intimate Media”. Reddit's rules also ban sexual deepfakes.",
    notes: "Reddit uses StopNCII's hashes.",
    verificar: false
  },
  {
    id: "discord",
    categoria: "retirada-plataformes",
    nom: "Discord",
    url: "https://discord.com/report",
    descripcio: "Report it from the app or with this web form. Discord's rules include sexual deepfakes made with AI.",
    notes: "Don't assume you can report it without an account: it depends on each country's law.",
    verificar: false
  },
  {
    id: "webs-adults",
    categoria: "retirada-plataformes",
    nom: "Adult websites",
    url: "https://stopncii.org/partners/industry-partners/",
    descripcio: "Several adult websites (for example OnlyFans, Pornhub, RedGIFs, xHamster or xVideos) take part in StopNCII, and some also in Take It Down: if you use these tools, the image can be blocked there too.",
    notes: "If the website doesn't take part, look for its content removal link. [VERIFY: removal forms for each website]",
    verificar: true
  },

  /* ---------- 2. Search engines ---------- */
  {
    id: "google-cerca",
    categoria: "retirada-cercadors",
    nom: "Google: remove personal sexual content from Search",
    url: "https://support.google.com/websearch/contact/content_removal_form",
    descripcio: "You can ask Google to stop showing sexual images of you, including fake ones. For fake content, it must identify you, falsely show you nude or in a sexual situation, and have been shared without your consent. [More information](https://support.google.com/websearch/answer/16305143).",
    notes: "This only removes it from Google's results: the website where it is still has it. You can ask yourself, or someone representing you can.",
    verificar: false
  },
  {
    id: "google-imatges",
    categoria: "retirada-cercadors",
    nom: "Google Images: remove it from the image itself",
    url: "https://support.google.com/websearch/answer/16854698",
    descripcio: "Open the image in Google Images > More (top right) > **Remove result** > say that it is a sexual image of you and whether it is real or fake and made with AI. You can add more images and turn on protection against duplicates and future searches.",
    notes: "You need to sign in with a Google account. If you were under 18 in the image, Google takes you to a different form.",
    verificar: false
  },
  {
    id: "google-resultats-sobre-tu",
    categoria: "retirada-cercadors",
    nom: "Google: “Results about you”",
    url: "https://myactivity.google.com/results-about-you",
    descripcio: "Here you can follow the status of your removal requests, in the requests section.",
    notes: "Write down the date of each request and keep the reply emails.",
    verificar: false
  },
  {
    id: "bing",
    categoria: "retirada-cercadors",
    nom: "Bing (Microsoft): Report a Concern",
    url: "https://www.microsoft.com/digitalsafety/report-a-concern",
    descripcio: "In Microsoft's form, choose the service “Bing Search” and paste the link to the content. Microsoft's policy applies equally to real and synthetic images.",
    notes: "The person affected or someone representing them can ask. If you were under 18 in the image, use Take It Down.",
    verificar: false
  },

  /* ---------- 3. Blocking and urgent removal ---------- */
  {
    id: "stopncii",
    categoria: "bloqueig",
    nom: "StopNCII.org",
    url: "https://stopncii.org/",
    descripcio: "It creates a digital fingerprint (hash) of the image on your phone or computer: **the image never leaves your device**. Participating platforms (including Facebook, Instagram, Threads, TikTok, Reddit, Snap, X, Bluesky, Microsoft/Bing, OnlyFans and Pornhub) block it if someone tries to upload it. It covers fake or synthetic nude images. It is for images in which you were **18 or over**, and you need to have the image.",
    notes: "Write down the case number and the PIN: if you lose them, they cannot be recovered. It doesn't work in encrypted messaging, and cropped or edited versions need their own fingerprint. [List of platforms](https://stopncii.org/partners/industry-partners/).",
    verificar: false
  },
  {
    id: "take-it-down",
    categoria: "bloqueig",
    nom: "Take It Down (NCMEC)",
    url: "https://takeitdown.ncmec.org/",
    descripcio: "For nude, semi-nude or sexual images from when you were **under 18**, real or made with AI, whatever your age now and wherever you live. It works like StopNCII: the image never leaves your device.",
    notes: "Don't download the image or ask anyone to send it to you in order to use this. [Participating platforms](https://takeitdown.ncmec.org/participants/).",
    verificar: false
  },
  {
    id: "aepd-canal-prioritari",
    categoria: "bloqueig",
    nom: "AEPD: Canal Prioritario (urgent removal channel)",
    url: "https://www.aepd.es/canalprioritario",
    descripcio: "To ask the Agencia Española de Protección de Datos (AEPD, the Spanish Data Protection Agency) for the **urgent removal** of sexual or violent photos, videos or audio published online without consent. The person affected or **anyone who knows about it** can ask. You need to explain what happened and give the links (URLs) to the content or to the profile spreading it. It is submitted with this [form on the e-office](https://sedeaepd.gob.es/sede-electronica/procedures/claims/buzon-guiado/Q600) or on paper at a registry office.",
    notes: "It doesn't work for content that only circulates on WhatsApp, Telegram, email or private messages on social networks. According to the AEPD, you cannot use it if you don't have Spanish nationality or are not in Spain [VERIFY: whether both conditions must be met or one is enough]. It is separate from a police report, and it has no fixed deadline.",
    verificar: false
  },
  {
    id: "aepd-canal-menors",
    categoria: "bloqueig",
    nom: "AEPD: Canal Prioritario for minors (ages 14 to 17)",
    url: "https://sedeaepd.gob.es/sede-electronica/canal-prioritario-menores",
    descripcio: "If you are between 14 and 17, you can directly ask for the removal of a sexual image of you or of someone else. **No digital certificate needed**: just an email address and a description of what is happening.",
    notes: "It doesn't cover private messages either (WhatsApp, Telegram or private messages on social networks). You don't need to attach the image: it is enough to describe where it is and, if you have them, add the links.",
    verificar: false
  },

  /* ---------- 4. Reporting it to the police ---------- */
  {
    id: "mossos-denuncia",
    categoria: "denuncia-policia",
    nom: "Mossos d'Esquadra (the Catalan police): how to report",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/atencio-personalitzada-i-com-denunciar/",
    descripcio: "You can report it at **any Mossos police station, 24 hours a day**. Afterwards, the Grup d'Atenció a la Víctima (GAV, the victim support unit) follows up the case. If you have questions before going, write to the WhatsApp 601 00 11 22 (24 h). If you are in danger, call 112.",
    notes: "For now, these offences cannot be reported online: you need to go in person. Ask for a copy of the report and write down its number.",
    verificar: false
  },
  {
    id: "mossos-violencia-digital",
    categoria: "denuncia-policia",
    nom: "Mossos d'Esquadra (the Catalan police): digital gender-based violence",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-masclistes-digitals/",
    descripcio: "Information from the Mossos about gender-based violence online: how to keep evidence and where to report it.",
    notes: "If you are a victim of gender-based violence, you have the right to a free lawyer at the police station.",
    verificar: false
  },
  {
    id: "policia-nacional",
    categoria: "denuncia-policia",
    nom: "Policía Nacional (Spanish national police, outside Catalonia)",
    url: "https://www.policia.es/_es/denuncias.php",
    descripcio: "In Catalonia, the main police force is the Mossos. If you are in another autonomous community (region of Spain), you can report it at any Policía Nacional station. Sexual offences must be reported in person, not online. Emergencies: 091 or 112.",
    notes: "",
    verificar: true
  },
  {
    id: "guardia-civil",
    categoria: "denuncia-policia",
    nom: "Guardia Civil (Spanish police force, outside Catalonia)",
    url: "[URL_PENDING]",
    descripcio: "In places covered by the Guardia Civil, you need to go in person to report it. Their online reporting only works for some specific procedures (such as petty theft or lost documents). Emergencies: 062 or 112.",
    notes: "",
    verificar: true
  },

  /* ---------- 5. Psychological support ---------- */
  {
    id: "sie-digital-suport",
    categoria: "salut-mental",
    nom: "SIE Digital (Generalitat, the Catalan government)",
    url: "https://siedigital.gencat.cat/",
    descripcio: "Psychological, legal and technical support specialising in digital gender-based violence, including fake images made with AI. Phone and WhatsApp 670 70 70 90, Telegram, chat or email.",
    notes: "Monday to Thursday from 9:00 to 19:00 and Friday from 9:00 to 15:00.",
    verificar: false
  },
  {
    id: "024-suport",
    categoria: "salut-mental",
    nom: "024 · Suicide prevention helpline",
    url: "https://www.sanidad.gob.es/ca/linea024/home.htm",
    descripcio: "If you are having thoughts of hurting yourself or of suicide, or you are worried about someone. Free, confidential, 24 hours. Also by chat.",
    notes: "If your life is in danger right now, call 112.",
    verificar: false
  },
  {
    id: "siad",
    categoria: "salut-mental",
    nom: "SIAD · Serveis d'Informació i Atenció a les Dones, information and support services for women (Catalonia)",
    url: "https://igualtat.gencat.cat",
    descripcio: "Free services run by your town council or county council: they listen to you, tell you about your rights and offer psychological and legal guidance. If you live outside the city of Barcelona, they are often the first point of contact.",
    notes: "To find the nearest one, use the map of the SIAD network linked on the home page of the Igualtat (Equality) website.",
    verificar: false
  },
  {
    id: "piad-barcelona",
    categoria: "salut-mental",
    nom: "PIAD · Punts d'Informació i Atenció a les Dones, information and support points for women (Barcelona)",
    url: "https://ajuntament.barcelona.cat/dones/",
    descripcio: "In every district of Barcelona: free psychological and legal advice for women over 16.",
    notes: "Book an appointment on 900 922 357 (free), Monday to Friday from 9:00 to 19:00, or by email with the PIAD in your district.",
    verificar: false
  },
  {
    id: "prevencio-suicidi-bcn-suport",
    categoria: "salut-mental",
    nom: "Telèfon de Prevenció del Suïcidi de Barcelona (Barcelona suicide prevention line)",
    url: "https://www.barcelona.cat/infobarcelona/en/tema/health-and-safety/el-telefon-de-prevencio-del-suicidi-ha-ates-mes-de-24-000-trucades-en-els-darrers-5-anys_1549596.html",
    descripcio: "900 925 555: free, 24 hours, every day. Answered by trained volunteers supervised by psychologists.",
    notes: "",
    verificar: false
  },
  {
    id: "bloom-chayn",
    categoria: "salut-mental",
    nom: "Bloom (Chayn): course “Image-based abuse and rebuilding ourselves”",
    url: "https://bloom.chayn.co/es/courses/image-based-abuse-and-rebuilding-ourselves",
    descripcio: "Free video course in Spanish, with a trauma-informed approach, to help you recover from intimate image abuse. You can take it anonymously and at your own pace.",
    notes: "It is a self-guided course, not a forum or therapy.",
    verificar: false
  },
  {
    id: "telefon-esperanca-suport",
    categoria: "salut-mental",
    nom: "Telèfon de l'Esperança (Barcelona listening line)",
    url: "[VERIFY: official website]",
    descripcio: "An anonymous listening line for moments of emotional crisis, loneliness or anxiety: 93 414 48 48.",
    notes: "[VERIFY: number and opening hours]",
    verificar: true
  },
  {
    id: "copc",
    categoria: "salut-mental",
    nom: "Col·legi Oficial de Psicologia de Catalunya (COPC, the Official College of Psychologists of Catalonia)",
    url: "https://www.copc.cat/",
    descripcio: "If you are looking for a private psychologist, check that they are registered with the College. The College has a solidarity psychological care programme (Psicoxarxa Solidària) for people on low incomes, through social organisations.",
    notes: "If you can't pay for therapy, the public services (SIE Digital, SIAD, PIAD, SARA) also offer psychological support.",
    verificar: true
  },

  /* ---------- 6. Legal advice ---------- */
  {
    id: "oavd-legal",
    categoria: "ajuda-legal",
    nom: "Oficines d'Atenció a la Víctima del Delicte (OAVD, Crime Victim Support Offices)",
    url: "https://seujudicial.gencat.cat/ca/que-cal-fer-si/soc-victima-de/soc-victima-dun-delicte/oficines-datencio-a-les-victimes-del-delicte",
    descripcio: "Free public service of the Generalitat (the Catalan government): it tells you about your rights, also before you report it, and supports you through the court process (protection orders, free legal aid, financial help, psychological support).",
    notes: "Free phone 900 12 18 84, Monday to Friday from 8:00 to 22:00.",
    verificar: false
  },
  {
    id: "icab-soj",
    categoria: "ajuda-legal",
    nom: "Col·legi de l'Advocacia de Barcelona (ICAB, the Barcelona Bar Association): legal guidance and free legal aid",
    url: "https://www.icab.es/ca/serveis-al-ciutada/justicia-gratuita/soj-on-line/index.html",
    descripcio: "The Servei d'Orientació Jurídica (SOJ, legal guidance service) advises you in person or online. If you are a victim of gender-based or sexual violence, you have the right to **free legal aid** whatever your income, including from the moment you report it.",
    notes: "Ask whether your specific case qualifies. ICAB phone: 934 961 880. [VERIFY: whether SOJ guidance is free, and its opening hours]",
    verificar: false
  },
  {
    id: "linies-assessorament",
    categoria: "ajuda-legal",
    nom: "016 and 900 900 120: legal advice by phone",
    url: "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/",
    descripcio: "The **016** gives legal advice every day from 8:00 to 22:00. The Generalitat's **900 900 120** (24 h) is answered by psychologists and lawyers and gives initial legal advice.",
    notes: "Both are free and confidential.",
    verificar: false
  },
  {
    id: "noctambulas-legal",
    categoria: "ajuda-legal",
    nom: "Observatori Noctàmbul@s: legal advice on sexual violence",
    url: "https://mossos.gencat.cat/ca/temes/dones/Violencia-sexual/directori-recursos-violencies-sexuals/index.html",
    descripcio: "Free, anonymous and confidential legal advice on sexual violence, by phone and WhatsApp on 608 871 237 (every day, from 9:00 to 13:00 and from 16:00 to 20:00). The link goes to the Mossos directory where this service is listed.",
    notes: "[VERIFY: that the service is still active, whether it handles cases of digital violence, and its own website, violenciessexuals.org]",
    verificar: true
  },

  /* ---------- 7. Organisations ---------- */
  {
    id: "sie-digital-org",
    categoria: "organitzacions",
    nom: "SIE Digital (Generalitat de Catalunya, the Catalan government)",
    url: "https://siedigital.gencat.cat/",
    descripcio: "The Catalan public service specialising in digital gender-based violence: intimate images shared without consent, sextortion, fake images made with AI. It also supports the people around you and professionals.",
    notes: "Phone and WhatsApp 670 70 70 90.",
    verificar: false
  },
  {
    id: "igualtat-gencat",
    categoria: "organitzacions",
    nom: "Departament d'Igualtat i Feminismes (Catalan Department of Equality and Feminisms)",
    url: "https://igualtat.gencat.cat",
    descripcio: "Portal for Catalan public services against gender-based violence: the 900 900 120 line, the SIE, the SIAD and the map to find the nearest service.",
    notes: "",
    verificar: false
  },
  {
    id: "sie-xarxa",
    categoria: "organitzacions",
    nom: "SIE network · Serveis d'Intervenció Especialitzada, specialist services for gender-based violence",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/serveis-dintervencio-especialitzada-en-violencia-masclista-SIE-/",
    descripcio: "Public services that support you in your recovery after gender-based violence, with psychological, social and legal support, all over Catalonia.",
    notes: "To start, call 900 900 120 or contact the SIAD in your town.",
    verificar: true
  },
  {
    id: "sara-org",
    categoria: "organitzacions",
    nom: "SARA (Barcelona City Council)",
    url: "https://ajuntament.barcelona.cat/dones/ca/serveis-i-programes/servei-atencio-recuperacio-i-acollida",
    descripcio: "Psychological and social support, legal advice and accompaniment for women, children and teenagers in Barcelona experiencing gender-based violence. Appointments on 900 922 357 (free).",
    notes: "If you are 12 to 17: 932 915 959 or sara.jove@bcn.cat.",
    verificar: false
  },
  {
    id: "anar-org",
    categoria: "organitzacions",
    nom: "Fundación ANAR",
    url: "https://www.anar.org/",
    descripcio: "Help for children and teenagers by phone (900 20 20 10) and chat, at any time, free and confidential.",
    notes: "",
    verificar: false
  },
  {
    id: "pantallasamigas-cai",
    categoria: "organitzacions",
    nom: "PantallasAmigas: Centro de Ayuda en Internet (Internet Help Centre)",
    url: "https://www.pantallasamigas.net/centro-de-ayuda-en-internet-cai-lineas-de-ayuda/",
    descripcio: "An educational organisation working on the digital wellbeing of children and teenagers. It answers questions about cyberbullying, online gender-based violence, sexting and sextortion by WhatsApp (+34 688 713 772) and web form.",
    notes: "Mainly for under-18s and the people around them.",
    verificar: false
  },
  {
    id: "xarxa-sai-lgbti",
    categoria: "organitzacions",
    nom: "Xarxa SAI LGBTI+, the Catalan network of LGBTI+ support services (Generalitat)",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/lgbti/xarxa-sai/",
    descripcio: "Support points all over Catalonia (including at universities) for people experiencing LGBTI-phobic discrimination or violence: information, legal advice and psychological support.",
    notes: "Find the nearest point on the map on the website. Barcelona information point: 93 516 64 24.",
    verificar: true
  },
  {
    id: "mossos-directori",
    categoria: "organitzacions",
    nom: "Directory of sexual violence services (Mossos d'Esquadra, the Catalan police)",
    url: "https://mossos.gencat.cat/ca/temes/dones/Violencia-sexual/directori-recursos-violencies-sexuals/index.html",
    descripcio: "Official list of support services for victims of sexual violence in Catalonia.",
    notes: "It was last updated in 2022: check each service's details on its own website.",
    verificar: false
  },
  {
    id: "revenge-porn-helpline",
    categoria: "organitzacions",
    nom: "Revenge Porn Helpline (United Kingdom)",
    url: "https://www.revengepornhelpline.org.uk/how-can-we-help/if-we-can-t-help-who-can/help-for-victims-outside-the-uk",
    descripcio: "The leading UK service for intimate image abuse. It only helps people in the UK, but it has [guides on deepfakes](https://www.revengepornhelpline.org.uk/information-and-advice/need-help-and-advice/deepfakes-edited-or-altered-sexual-images/) and, for Spain, it refers people to INCIBE.",
    notes: "From here, the equivalent resource is INCIBE's 017.",
    verificar: false
  },

  /* ---------- 8. Support communities ---------- */
  {
    id: "pandoras-aquarium",
    categoria: "comunitat",
    nom: "Pandora's Aquarium",
    url: "https://www.pandys.org/",
    descripcio: "Free peer support forum and chat for survivors of sexual violence and the people supporting them. It is not specific to image-based abuse.",
    notes: "It is run by Pandora's Project (US), with volunteer staff since 1999, and moderated by a diverse group of survivors (not professionals). Before joining, read its rules and never post images there.",
    verificar: true
  },
  {
    id: "comunitat-propera",
    categoria: "comunitat",
    nom: "Support groups near you",
    url: "https://siedigital.gencat.cat/",
    descripcio: "We haven't found any moderated online community, in Catalan or Spanish, specifically for victims of deepfakes. Ask SIE Digital or the SIAD in your town whether there are support groups near you.",
    notes: "Avoid unmoderated groups: they can do you more harm than good.",
    verificar: true
  },

  /* ---------- 9. School, university and work ---------- */
  {
    id: "ub-protocol",
    categoria: "escola-feina",
    nom: "University of Barcelona: protocol against gender-based and LGBTIQ+-phobic violence",
    url: "https://web.ub.edu/ca/web/igualtat/protocol",
    descripcio: "Protocol approved on 21 October 2025, which expressly includes digital violence. The Unitat d'Igualtat (Equality Unit) listens to you confidentially (934 031 382, igualtat@ub.edu) and there is a protocol phone number: 690 052 987.",
    notes: "There is also an [online mailbox](https://web.ub.edu/ca/web/igualtat/bustia-de-violencies-masclistes-i-lgbtiq-fobiques). If you are a student, you can ask for academic adjustments.",
    verificar: false
  },
  {
    id: "usav-educacio",
    categoria: "escola-feina",
    nom: "USAV · Unitat de Suport a l'Alumnat en situació de Violència, support unit for students facing violence (Catalan Department of Education)",
    url: "[URL_PENDING]",
    descripcio: "A Department of Education unit for students experiencing violence. Very useful if the images are circulating at secondary school.",
    notes: "[VERIFY: phone 900 900 098 and email]",
    verificar: true
  },
  {
    id: "anar-assetjament-escolar",
    categoria: "escola-feina",
    nom: "School bullying helpline (ANAR · Spanish Ministry of Education)",
    url: "https://www.anar.org/",
    descripcio: "Line 900 018 018, run by Fundación ANAR on behalf of the Ministry of Education. Useful if the images are circulating at school.",
    notes: "[VERIFY: opening hours and conditions]",
    verificar: true
  },
  {
    id: "feina-pendent",
    categoria: "escola-feina",
    nom: "At work [PENDING]",
    url: "[URL_PENDING]",
    descripcio: "[VERIFY: resource for the workplace (company protocol against sexual harassment, who to contact). We haven't checked it yet.]",
    notes: "",
    verificar: true
  },

  /* ---------- 10. Educational material ---------- */
  {
    id: "incibe-cas-ia",
    categoria: "educacio",
    nom: "INCIBE: what to do if sexualised images made with AI are shared (real case)",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad/casos-reales/difusion-en-tiktok-de-imagenes-sexualizadas-con-ia-de-una-menor",
    descripcio: "Real case (June 2026) of a minor, with the recommended steps in order: report it to the police, keep evidence without changing it, don't interact with whoever is spreading it, report it to the platform, ask the AEPD to remove it and call 017.",
    notes: "In Spanish. Useful for families and schools.",
    verificar: false
  },
  {
    id: "incibe-foto-descontrolada",
    categoria: "educacio",
    nom: "INCIBE: what to do when a photo has got out of control",
    url: "https://www.incibe.es/menores/blog/como-actuar-cuando-una-foto-se-ha-descontrolado",
    descripcio: "Article for teenagers and families about what to do when an intimate photo is circulating out of control.",
    notes: "In Spanish. It is from 2020 and talks about sexting, not about images made with AI.",
    verificar: false
  },
  {
    id: "pantallasamigas",
    categoria: "educacio",
    nom: "PantallasAmigas",
    url: "https://www.pantallasamigas.net/",
    descripcio: "An initiative that since 2004 has promoted safe and healthy internet use among children and teenagers, with materials on cyberbullying, sextortion and online gender-based violence.",
    notes: "In Spanish.",
    verificar: false
  },
  {
    id: "save-the-children",
    categoria: "educacio",
    nom: "Save the Children: report “Redes que atrapan” (Networks that trap, 2025)",
    url: "https://www.savethechildren.es/",
    descripcio: "Survey of 1,008 young people aged 18 to 21: **1 in 5** say that, when they were under 18, someone used AI to create fake nude images of them that were shared without consent. Useful for opening up the topic in class or at home.",
    notes: "Search for the report by name on the Save the Children website.",
    verificar: false
  },
  {
    id: "guia-alia-mossos",
    categoria: "educacio",
    nom: "Guide “Violències masclistes digitals: quines són i què hi podem fer?” (Digital gender-based violence: what is it and what can we do?)",
    url: "https://dsp.interior.gencat.cat/handle/20.500.14007/3392",
    descripcio: "Guide in Catalan by the Alia association with the Mossos d'Esquadra (Generalitat, December 2020).",
    notes: "",
    verificar: true
  },
  {
    id: "fembloc-docs",
    categoria: "educacio",
    nom: "FemBloc: documentation on digital gender-based violence",
    url: "https://docs.fembloc.cat",
    descripcio: "Materials from the FemBloc pilot project (2022), led by Alia, Donestech, Calala and the University of Barcelona.",
    notes: "FemBloc's helpline no longer works: for direct support, contact SIE Digital.",
    verificar: false
  }
];
