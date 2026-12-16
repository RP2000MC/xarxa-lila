/* ==========================================================================
   RECURSOS (enllaços útils, agrupats per categoria)
   --------------------------------------------------------------------------
   Aquest fitxer el pot editar qualsevol persona, sense saber programar.
   Cada recurs és un bloc { … } separat per comes. Camps:
     id         → nom curt intern, sense espais ni accents (no surt a la web).
     categoria  → a quina secció de la web surt. Ha de ser EXACTAMENT una d'aquestes:
                    "retirada-plataformes" → denunciar-ho a xarxes socials i apps
                    "retirada-cercadors"   → treure-ho dels resultats de Google i Bing
                    "bloqueig"             → bloquejar-ne la difusió i retirada urgent
                    "denuncia-policia"     → com i on denunciar-ho a la policia
                    "salut-mental"         → suport psicològic
                    "ajuda-legal"          → assessorament jurídic
                    "organitzacions"       → entitats i serveis de suport
                    "comunitat"            → comunitats de suport entre iguals
                    "escola-feina"         → protocols a l'escola, la universitat o la feina
                    "educacio"             → materials per a escoles i famílies
     nom        → nom del recurs (és el text de l'enllaç).
     url        → web oficial del recurs (no una notícia).
     descripcio → què és i com es fa servir, en una o dues frases.
     notes      → consell pràctic (opcional).
                  descripcio i notes admeten **negreta** i [text](https://…).
     verificar  → true = surt l'etiqueta groga VERIFICAR. Canvieu-ho a false
                  quan algú de l'equip ho hagi comprovat a la web oficial.
   Dins de cada categoria, els recursos surten en l'ordre d'aquest fitxer.
   Dades comprovades per una segona persona el 2026-12-10. Tot el que va entre
   [CLAUDÀTORS] és pendent d'omplir o de comprovar.
   Els noms dels menús de les apps poden canviar segons l'idioma i la versió.
   No feu servir cometes dobles (") dins dels textos: feu servir « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.recursos = [

  /* ---------- 1. Denunciar-ho a les plataformes ---------- */
  {
    id: "meta-ncii",
    categoria: "retirada-plataformes",
    nom: "Instagram i Facebook (Meta)",
    url: "https://www.meta.com/help/policies/1437976901029950/",
    descripcio: "A la publicació, toca els tres punts (…) > **Denunciar** i segueix els passos indicant que és una imatge íntima compartida sense el teu permís. Les normes de Meta també prohibeixen els deepfakes íntims.",
    notes: "El formulari especialitzat de Meta i la seva pàgina sobre deepfakes només funcionen als EUA. Des d'aquí, fes servir l'opció Denunciar de l'app i, a més, [StopNCII](https://stopncii.org/).",
    verificar: false
  },
  {
    id: "instagram-suplantacio",
    categoria: "retirada-plataformes",
    nom: "Instagram i Threads: perfil que es fa passar per tu",
    url: "https://help.instagram.com/contact/636276399721841",
    descripcio: "Formulari per denunciar un compte que es fa passar per tu (o per la teva filla o el teu fill). Hi has d'indicar el nom d'usuari del perfil fals.",
    notes: "Fes una captura del perfil abans de denunciar-lo: és una prova.",
    verificar: false
  },
  {
    id: "facebook-suplantacio",
    categoria: "retirada-plataformes",
    nom: "Facebook: perfil que es fa passar per tu",
    url: "https://www.facebook.com/help/174210519303259",
    descripcio: "Entra al perfil fals, toca Opcions (…) sota la foto de portada > **Denunciar el perfil** i segueix els passos. Si no tens compte de Facebook, la mateixa pàgina enllaça un formulari.",
    notes: "També ho pots denunciar des de Messenger.",
    verificar: false
  },
  {
    id: "tiktok",
    categoria: "retirada-plataformes",
    nom: "TikTok",
    url: "https://www.tiktok.com/support/faq_detail?id=7636676986282449428",
    descripcio: "A l'app, mantén premuda la publicació (o toca Compartir) > **Denunciar**, tria el motiu i envia-ho. Des de l'ordinador: tres punts (…) > Denunciar.",
    notes: "El formulari web de TikTok per a deepfakes sexuals és per a residents als EUA. Des d'aquí, denuncia-ho a l'app i fes servir també StopNCII o Take It Down.",
    verificar: false
  },
  {
    id: "x-twitter",
    categoria: "retirada-plataformes",
    nom: "X (Twitter)",
    url: "https://help.x.com/en/rules-and-policies/intimate-media",
    descripcio: "A la publicació: **Denunciar** > «Contingut privat o no consentit» > l'opció de compartir una foto o un vídeo sexual o íntim teu o d'una altra persona sense permís. La política de X inclou les imatges fetes amb IA.",
    notes: "Qualsevol persona ho pot denunciar, no només la víctima. Si ets testimoni, també ho pots fer tu.",
    verificar: false
  },
  {
    id: "telegram",
    categoria: "retirada-plataformes",
    nom: "Telegram",
    url: "https://telegram.org/faq",
    descripcio: "Mantén premut el missatge (a Android, toca'l; a l'ordinador, clic dret) > **Denunciar** i tria el motiu. També pots escriure a [abuse@telegram.org](mailto:abuse@telegram.org) amb l'enllaç del canal o del grup (t.me/…).",
    notes: "És poc probable que Telegram actuï sobre xats privats. A la Unió Europea també hi ha un [formulari per a contingut il·legal](https://telegram.org/dsa-report): explica-hi bé per què ho és.",
    verificar: false
  },
  {
    id: "whatsapp",
    categoria: "retirada-plataformes",
    nom: "WhatsApp",
    url: "https://faq.whatsapp.com/1142481766359885/?cms_platform=android&locale=en_US",
    descripcio: "Obre el xat > Més > **Denunciar**, o toca la informació del contacte o del grup i baixa fins a Denunciar. WhatsApp rep els últims missatges del xat i ningú no sap que l'has denunciat.",
    notes: "Bloquejar no esborra el que ja s'ha enviat. El Canal Prioritari de l'AEPD no actua sobre missatges privats: en aquest cas, la via és la denúncia a la policia.",
    verificar: false
  },
  {
    id: "snapchat",
    categoria: "retirada-plataformes",
    nom: "Snapchat",
    url: "https://help.snapchat.com/hc/en-us/articles/7012399221652-How-do-I-report-abuse-illegal-content-or-other-violations-on-Snapchat",
    descripcio: "Mantén premut el Snap, el xat o el perfil > **Denunciar**. També hi ha un [formulari web](https://help.snapchat.com/hc/requests/new?co=true&tf_23701027754644=cf_report_violation_nudity_sexual_content_leak&ticket_form_id=17471023300884) on pots indicar que algú comparteix imatges íntimes teves sense permís.",
    notes: "Per a contingut il·legal a la UE: Denunciar > «Contingut il·legal (DSA o OSA)».",
    verificar: false
  },
  {
    id: "youtube",
    categoria: "retirada-plataformes",
    nom: "YouTube",
    url: "https://support.google.com/youtube/contact/privacy_complaint",
    descripcio: "Si hi ha un vídeo on surts tu, real o alterat amb IA, omple el formulari de queixa de privadesa i indica clarament on apareixes.",
    notes: "Normalment ho ha de demanar la persona afectada (o el pare, la mare, la persona tutora o un representant legal). YouTube pot donar temps a qui l'ha penjat perquè l'esborri.",
    verificar: false
  },
  {
    id: "reddit",
    categoria: "retirada-plataformes",
    nom: "Reddit",
    url: "https://support.reddithelp.com/hc/en-us/articles/360043513951-What-should-I-do-if-someone-has-shared-or-threatened-to-share-intimate-images-of-me-or-somebody-I-know",
    descripcio: "Tres punts (…) de la publicació o del comentari > **Denunciar** > «Non-Consensual Intimate Media». Les normes de Reddit també prohibeixen els deepfakes sexuals.",
    notes: "Reddit fa servir les empremtes de StopNCII.",
    verificar: false
  },
  {
    id: "discord",
    categoria: "retirada-plataformes",
    nom: "Discord",
    url: "https://discord.com/report",
    descripcio: "Denuncia-ho des de l'app o amb aquest formulari web. Les normes de Discord inclouen els deepfakes sexuals fets amb IA.",
    notes: "No donis per fet que ho pots denunciar sense compte: depèn de la llei de cada país.",
    verificar: false
  },
  {
    id: "webs-adults",
    categoria: "retirada-plataformes",
    nom: "Webs per a persones adultes",
    url: "https://stopncii.org/partners/industry-partners/",
    descripcio: "Diverses webs per a adults (per exemple OnlyFans, Pornhub, RedGIFs, xHamster o xVideos) participen a StopNCII, i algunes també a Take It Down: si fas servir aquestes eines, la imatge es pot bloquejar també allà.",
    notes: "Si la web no és a la llista de StopNCII, busca-hi un enllaç que es digui «Content removal», «Report abuse» o «DMCA», normalment al final de la pàgina. Explica que no hi vas donar el consentiment i, si és el cas, que la imatge és falsa o feta amb IA.",
    verificar: false
  },

  /* ---------- 2. Cercadors ---------- */
  {
    id: "google-cerca",
    categoria: "retirada-cercadors",
    nom: "Google: retirar contingut sexual personal de la Cerca",
    url: "https://support.google.com/websearch/contact/content_removal_form",
    descripcio: "Pots demanar que Google deixi de mostrar imatges sexuals teves, també les falses. Per a contingut fals, cal que se t'identifiqui, que et mostri falsament nua o en una situació sexual i que s'hagi difós sense el teu consentiment. [Més informació](https://support.google.com/websearch/answer/16305143).",
    notes: "Només ho treu dels resultats de Google: la web on és continua tenint-ho. Ho pots demanar tu o algú que et representi.",
    verificar: false
  },
  {
    id: "google-imatges",
    categoria: "retirada-cercadors",
    nom: "Google Imatges: retirar-la des de la mateixa imatge",
    url: "https://support.google.com/websearch/answer/16854698",
    descripcio: "Obre la imatge a Google Imatges > Més (a dalt a la dreta) > **Suprimeix el resultat** > indica que és una imatge sexual teva i si és real o falsa feta amb IA. Pots afegir-hi més imatges i activar la protecció contra duplicats i cerques futures.",
    notes: "Cal iniciar la sessió amb un compte de Google. Si a la imatge eres menor d'edat, Google et porta a un formulari diferent.",
    verificar: false
  },
  {
    id: "google-resultats-sobre-tu",
    categoria: "retirada-cercadors",
    nom: "Google: «Resultats sobre tu»",
    url: "https://myactivity.google.com/results-about-you",
    descripcio: "Aquí pots seguir l'estat de les teves sol·licituds de retirada, a l'apartat de sol·licituds.",
    notes: "Apunta la data de cada sol·licitud i guarda els correus de resposta.",
    verificar: false
  },
  {
    id: "bing",
    categoria: "retirada-cercadors",
    nom: "Bing (Microsoft): Report a Concern",
    url: "https://www.microsoft.com/digitalsafety/report-a-concern",
    descripcio: "Al formulari de Microsoft, tria el servei «Bing Search» i enganxa l'enllaç del contingut. La política de Microsoft s'aplica igual a imatges reals i sintètiques.",
    notes: "Ho pot demanar la persona afectada o qui la representi. Si a la imatge eres menor d'edat, fes servir Take It Down.",
    verificar: false
  },

  /* ---------- 3. Bloqueig i retirada urgent ---------- */
  {
    id: "stopncii",
    categoria: "bloqueig",
    nom: "StopNCII.org",
    url: "https://stopncii.org/",
    descripcio: "Crea al teu mòbil o ordinador una empremta digital (hash) de la imatge: **la imatge no surt del teu dispositiu**. Les plataformes participants (entre d'altres Facebook, Instagram, Threads, TikTok, Reddit, Snap, X, Bluesky, Microsoft/Bing, OnlyFans i Pornhub) la bloquegen si algú la intenta pujar. Inclou les imatges de nu falses o sintètiques. És per a imatges en què tenies **18 anys o més**, i cal que tinguis la imatge.",
    notes: "Apunta el número de cas i el PIN: si els perds, no es poden recuperar. No funciona en missatgeria xifrada, i les versions retallades o editades necessiten la seva pròpia empremta. [Llista de plataformes](https://stopncii.org/partners/industry-partners/).",
    verificar: false
  },
  {
    id: "take-it-down",
    categoria: "bloqueig",
    nom: "Take It Down (NCMEC)",
    url: "https://takeitdown.ncmec.org/",
    descripcio: "Per a imatges de nu, semi-nu o sexuals de quan tenies **menys de 18 anys**, reals o fetes amb IA, tinguis l'edat que tinguis ara i visquis on visquis. Funciona com StopNCII: la imatge no surt del teu dispositiu.",
    notes: "No descarreguis la imatge ni demanis a ningú que te l'enviï per fer-ho servir. [Plataformes participants](https://takeitdown.ncmec.org/participants/).",
    verificar: false
  },
  {
    id: "aepd-canal-prioritari",
    categoria: "bloqueig",
    nom: "AEPD: Canal Prioritari",
    url: "https://www.aepd.es/canalprioritario",
    descripcio: "Per demanar a l'Agència Espanyola de Protecció de Dades la **retirada urgent** de fotos, vídeos o àudios sexuals o violents publicats a internet sense consentiment. Ho pot demanar la persona afectada o **qualsevol persona que ho sàpiga**. Cal explicar què ha passat i donar els enllaços (URL) del contingut o del perfil que el difon. Es presenta amb aquest [formulari de la seu electrònica](https://sedeaepd.gob.es/sede-electronica/procedures/claims/buzon-guiado/Q600) o imprès en una oficina de registre.",
    notes: "No serveix per a contingut que només circula per WhatsApp, Telegram, correu o missatges privats de xarxes socials, tot i que l'AEPD pot obrir igualment un procediment contra qui l'ha difós. La persona que hi surt ha de tenir la nacionalitat espanyola o ser a Espanya (n'hi ha prou amb una de les dues). És independent de la denúncia a la policia, i no té un termini fix.",
    verificar: false
  },
  {
    id: "aepd-canal-menors",
    categoria: "bloqueig",
    nom: "AEPD: Canal Prioritari per a menors (14 a 17 anys)",
    url: "https://sedeaepd.gob.es/sede-electronica/canal-prioritario-menores",
    descripcio: "Si tens entre 14 i 17 anys, pots demanar directament la retirada d'una imatge sexual teva o d'una altra persona. **No cal certificat digital**: només un correu electrònic i una descripció del que passa.",
    notes: "Tampoc no cobreix missatges privats (WhatsApp, Telegram o missatges privats de xarxes socials). No cal adjuntar-hi la imatge: n'hi ha prou amb descriure on és i, si en tens, posar-ne els enllaços.",
    verificar: false
  },

  /* ---------- 4. Denúncia a la policia ---------- */
  {
    id: "mossos-denuncia",
    categoria: "denuncia-policia",
    nom: "Mossos d'Esquadra: com denunciar",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/atencio-personalitzada-i-com-denunciar/",
    descripcio: "Pots denunciar a **qualsevol comissaria dels Mossos, les 24 hores**. Després, el Grup d'Atenció a la Víctima (GAV) fa el seguiment del cas. Si tens dubtes abans d'anar-hi, escriu al WhatsApp 601 00 11 22 (24 h). En perill, truca al 112.",
    notes: "Ara com ara, aquests fets no es poden denunciar per internet: cal anar-hi en persona. Demana una còpia de la denúncia i apunta'n el número.",
    verificar: false
  },
  {
    id: "mossos-violencia-digital",
    categoria: "denuncia-policia",
    nom: "Mossos d'Esquadra: violències masclistes digitals",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-masclistes-digitals/",
    descripcio: "Informació dels Mossos sobre la violència masclista a internet: com guardar proves i on denunciar-ho.",
    notes: "Si ets víctima de violència masclista, a la comissaria tens dret a un advocat o advocada gratuïts.",
    verificar: false
  },
  {
    id: "policia-nacional",
    categoria: "denuncia-policia",
    nom: "Policía Nacional (fora de Catalunya)",
    url: "https://denuncias.policia.es/",
    descripcio: "A Catalunya, la policia de referència són els Mossos. Si ets en una altra comunitat autònoma, pots denunciar-ho a qualsevol comissaria de la Policía Nacional. La seva oficina de denúncies per internet no accepta fets de violència sexual o de gènere ni denúncies de menors de 18 anys, així que hi has d'anar en persona. Emergències: 091 o 112.",
    notes: "",
    verificar: false
  },
  {
    id: "guardia-civil",
    categoria: "denuncia-policia",
    nom: "Guardia Civil (fora de Catalunya)",
    url: "https://web.guardiacivil.es/es/tramites/denuncias/denuncia-electronica/",
    descripcio: "En llocs on actua la Guardia Civil, per denunciar-ho has d'anar en persona a un quarter de la Guardia Civil o a una comissaria: els delictes de caràcter sexual, les denúncies de menors de 18 anys i els casos en què se sap qui ho ha fet no es poden denunciar per internet. Emergències: 062 o 112.",
    notes: "Si tens dubtes, truca a la seva Oficina d'Informació i Atenció al Ciutadà: 900 101 062.",
    verificar: false
  },

  /* ---------- 5. Suport psicològic ---------- */
  {
    id: "sie-digital-suport",
    categoria: "salut-mental",
    nom: "SIE Digital (Generalitat)",
    url: "https://siedigital.gencat.cat/",
    descripcio: "Suport psicològic, jurídic i tècnic especialitzat en violència masclista digital, també per a imatges falses fetes amb IA. Telèfon i WhatsApp 670 70 70 90, Telegram, xat o correu.",
    notes: "De dilluns a dijous de 9 a 19 h i divendres de 9 a 15 h.",
    verificar: false
  },
  {
    id: "024-suport",
    categoria: "salut-mental",
    nom: "024 · Línia d'atenció a la conducta suïcida",
    url: "https://www.sanidad.gob.es/ca/linea024/home.htm",
    descripcio: "Si tens pensaments de fer-te mal o de suïcidi, o et preocupa algú. Gratuït, confidencial, 24 hores. També per xat.",
    notes: "Si la teva vida corre perill ara mateix, truca al 112.",
    verificar: false
  },
  {
    id: "siad",
    categoria: "salut-mental",
    nom: "SIAD · Serveis d'Informació i Atenció a les Dones (Catalunya)",
    url: "https://igualtat.gencat.cat",
    descripcio: "Serveis gratuïts del teu ajuntament o consell comarcal: t'escolten, t'informen dels teus drets i t'ofereixen orientació psicològica i jurídica. Si vius fora de Barcelona ciutat, sovint són la primera porta d'entrada.",
    notes: "Per trobar el més proper, fes servir el mapa de la xarxa SIAD enllaçat a la portada del web d'Igualtat.",
    verificar: false
  },
  {
    id: "piad-barcelona",
    categoria: "salut-mental",
    nom: "PIAD · Punts d'Informació i Atenció a les Dones (Barcelona)",
    url: "https://ajuntament.barcelona.cat/dones/",
    descripcio: "A cada districte de Barcelona: assessorament psicològic i jurídic gratuït per a dones de més de 16 anys.",
    notes: "Cita prèvia al 900 922 357 (gratuït), de dilluns a divendres de 9 a 19 h, o per correu al PIAD del teu districte.",
    verificar: false
  },
  {
    id: "prevencio-suicidi-bcn-suport",
    categoria: "salut-mental",
    nom: "Telèfon de Prevenció del Suïcidi de Barcelona",
    url: "https://esperancaenlinia.org/que-fem/telefon-prevencio-suicidi/",
    descripcio: "900 925 555: gratuït, 24 hores, cada dia. L'atén voluntariat format i supervisat per psicòlegs.",
    notes: "",
    verificar: false
  },
  {
    id: "bloom-chayn",
    categoria: "salut-mental",
    nom: "Bloom (Chayn): curs «Abús basat en imatges i reconstruir-nos»",
    url: "https://bloom.chayn.co/es/courses/image-based-abuse-and-rebuilding-ourselves",
    descripcio: "Curs en vídeo gratuït, en castellà, amb un enfocament sensible al trauma, per recuperar-se de l'abús amb imatges íntimes. El pots fer de manera anònima i al teu ritme.",
    notes: "És un curs per fer pel teu compte, no un fòrum ni una teràpia.",
    verificar: false
  },
  {
    id: "telefon-esperanca-suport",
    categoria: "salut-mental",
    nom: "Telèfon de l'Esperança (Fundació Ajuda i Esperança, Barcelona)",
    url: "https://esperancaenlinia.org/que-fem/telefon/",
    descripcio: "Línia d'escolta anònima per a moments de crisi emocional, soledat o angoixa: 93 414 48 48.",
    notes: "Gratuït, anònim i confidencial, 24 hores, 365 dies. Si tens entre 14 i 25 anys, també tenen un xat per WhatsApp: 679 333 363.",
    verificar: false
  },
  {
    id: "copc",
    categoria: "salut-mental",
    nom: "Col·legi Oficial de Psicologia de Catalunya (COPC)",
    url: "https://www.copc.cat/",
    descripcio: "Si busques una psicòloga privada, comprova que estigui col·legiada. El Col·legi té un programa d'atenció psicològica solidària (Psicoxarxa Solidària) per a persones amb pocs ingressos, a través d'entitats socials.",
    notes: "Si no pots pagar una teràpia, els serveis públics (SIE Digital, SIAD, PIAD, SARA) també ofereixen atenció psicològica.",
    verificar: true
  },

  /* ---------- 6. Assessorament legal ---------- */
  {
    id: "oavd-legal",
    categoria: "ajuda-legal",
    nom: "Oficines d'Atenció a la Víctima del Delicte (OAVD)",
    url: "https://seujudicial.gencat.cat/ca/que-cal-fer-si/soc-victima-de/soc-victima-dun-delicte/oficines-datencio-a-les-victimes-del-delicte",
    descripcio: "Servei públic i gratuït de la Generalitat: t'informa dels teus drets, també abans de denunciar, i t'acompanya en el procés judicial (ordres de protecció, assistència jurídica gratuïta, ajuts, suport psicològic).",
    notes: "Telèfon gratuït 900 12 18 84, de dilluns a divendres de 8 a 22 h.",
    verificar: false
  },
  {
    id: "icab-soj",
    categoria: "ajuda-legal",
    nom: "Col·legi de l'Advocacia de Barcelona (ICAB): orientació jurídica i justícia gratuïta",
    url: "https://www.icab.cat/ca/serveis-al-ciutada/justicia-gratuita/servei-d-orientacio-juridica-punts-soj/index.html",
    descripcio: "El Servei d'Orientació Jurídica (SOJ) és gratuït i presencial: un advocat o una advocada et dona una primera orientació i t'explica les teves opcions. A Barcelona: Ciutat de la Justícia (L'Hospitalet de Llobregat), 93 422 15 45, de dilluns a divendres de 9 a 14 h. Si ho ha fet la teva parella o exparella, o si ets dona o menor i els fets es tracten com un delicte sexual, tens dret a **assistència jurídica gratuïta** sigui quin sigui el teu sou; en els altres casos depèn dels teus ingressos.",
    notes: "No facis servir el formulari del SOJ en línia si és violència masclista: el Col·legi demana que vagis en persona a un punt SOJ. Hi ha altres punts SOJ a la província, cadascun amb el seu horari. Telèfon de l'ICAB: 934 961 880.",
    verificar: false
  },
  {
    id: "linies-assessorament",
    categoria: "ajuda-legal",
    nom: "016 i 900 900 120: assessorament jurídic per telèfon",
    url: "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/",
    descripcio: "El **016** fa assessorament jurídic cada dia de 8 a 22 h. El **900 900 120** de la Generalitat (24 h) l'atenen psicòlogues i advocades i fa un primer assessorament jurídic.",
    notes: "Tots dos són gratuïts i confidencials.",
    verificar: false
  },
  {
    id: "noctambulas-legal",
    categoria: "ajuda-legal",
    nom: "Observatori Noctàmbul@s: assessorament jurídic en violències sexuals",
    url: "https://www.violenciessexuals.org/",
    descripcio: "Assessorament jurídic gratuït, anònim i confidencial sobre violències sexuals, per telèfon o WhatsApp al 608 871 237 o per [correu](mailto:violencies.sexuals@fsyc.org). Et donen assessorament jurídic i informació. El web també explica on i com denunciar. Consideren violència sexual publicar o difondre imatges íntimes sense permís.",
    notes: "El gestiona la Fundació Salut i Comunitat. Consulta l'horari actual al seu web abans de trucar. [VERIFICAR: horari]",
    verificar: true
  },

  /* ---------- 7. Organitzacions ---------- */
  {
    id: "sie-digital-org",
    categoria: "organitzacions",
    nom: "SIE Digital (Generalitat de Catalunya)",
    url: "https://siedigital.gencat.cat/",
    descripcio: "El servei públic català especialitzat en violència masclista digital: imatges íntimes difoses sense consentiment, sextorsió, imatges falses fetes amb IA. Atén també l'entorn i professionals.",
    notes: "Telèfon i WhatsApp 670 70 70 90.",
    verificar: false
  },
  {
    id: "igualtat-gencat",
    categoria: "organitzacions",
    nom: "Departament d'Igualtat i Feminismes (Generalitat)",
    url: "https://igualtat.gencat.cat",
    descripcio: "Portal dels serveis públics catalans contra la violència masclista: la línia 900 900 120, els SIE, els SIAD i el mapa per trobar el servei més proper.",
    notes: "",
    verificar: false
  },
  {
    id: "sie-xarxa",
    categoria: "organitzacions",
    nom: "Xarxa de SIE · Serveis d'Intervenció Especialitzada en violència masclista",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/serveis-dintervencio-especialitzada-en-violencia-masclista-SIE-/",
    descripcio: "Serveis públics i gratuïts arreu de Catalunya que t'acompanyen en la recuperació després de la violència masclista, també la que es dona a internet o a la feina: suport psicològic, social i jurídic. També poden atendre els teus fills i filles i les persones del teu entorn.",
    notes: "Fes servir el directori de recursos del web per trobar el SIE més proper.",
    verificar: false
  },
  {
    id: "sara-org",
    categoria: "organitzacions",
    nom: "SARA (Ajuntament de Barcelona)",
    url: "https://ajuntament.barcelona.cat/dones/ca/serveis-i-programes/servei-atencio-recuperacio-i-acollida",
    descripcio: "Atenció psicològica i social, assessorament legal i acompanyament per a dones, infants i adolescents de Barcelona que pateixen violència masclista. Cita prèvia al 900 922 357 (gratuït).",
    notes: "Si tens de 12 a 17 anys: 932 915 959 o sara.jove@bcn.cat.",
    verificar: false
  },
  {
    id: "anar-org",
    categoria: "organitzacions",
    nom: "Fundació ANAR",
    url: "https://www.anar.org/",
    descripcio: "Ajuda a infants i adolescents per telèfon (900 20 20 10) i xat, a qualsevol hora i de manera gratuïta i confidencial.",
    notes: "",
    verificar: false
  },
  {
    id: "pantallasamigas-cai",
    categoria: "organitzacions",
    nom: "PantallasAmigas: Centre d'Ajuda a Internet",
    url: "https://www.pantallasamigas.net/centro-de-ayuda-en-internet-cai-lineas-de-ayuda/",
    descripcio: "Entitat educativa sobre benestar digital d'infants i adolescents. Atén consultes sobre ciberassetjament, violència de gènere en línia, sexting i sextorsió per WhatsApp (+34 688 713 772) i formulari web.",
    notes: "Pensat sobretot per a menors d'edat i el seu entorn.",
    verificar: false
  },
  {
    id: "xarxa-sai-lgbti",
    categoria: "organitzacions",
    nom: "Xarxa SAI LGBTI+ (Generalitat)",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/lgbti/xarxa-sai/",
    descripcio: "Xarxa pública catalana de punts d'atenció per a qualsevol persona que pateixi discriminació o violència per la seva orientació sexual, identitat de gènere o expressió de gènere. Si estudies o treballes en una universitat, potser té el seu propi punt per a la seva comunitat.",
    notes: "Busca el punt més proper a la llista del web. Barcelona: 93 516 64 24 o [correu](mailto:arealgbti.igualtat@gencat.cat) (pots demanar cita prèvia).",
    verificar: false
  },
  {
    id: "mossos-directori",
    categoria: "organitzacions",
    nom: "Directori de recursos sobre violències sexuals (Mossos d'Esquadra)",
    url: "https://mossos.gencat.cat/ca/temes/dones/Violencia-sexual/directori-recursos-violencies-sexuals/index.html",
    descripcio: "Llista oficial de serveis d'atenció a víctimes de violències sexuals a Catalunya.",
    notes: "Es va actualitzar el 2022: comprova les dades de cada servei a la seva web.",
    verificar: false
  },
  {
    id: "revenge-porn-helpline",
    categoria: "organitzacions",
    nom: "Revenge Porn Helpline (Regne Unit)",
    url: "https://www.revengepornhelpline.org.uk/how-can-we-help/if-we-can-t-help-who-can/help-for-victims-outside-the-uk",
    descripcio: "Servei britànic de referència en abús amb imatges íntimes. Només atén persones del Regne Unit, però té [guies sobre deepfakes](https://www.revengepornhelpline.org.uk/information-and-advice/need-help-and-advice/deepfakes-edited-or-altered-sexual-images/) (en anglès) i, per a Espanya, remet a INCIBE.",
    notes: "Des d'aquí, el recurs equivalent és el 017 d'INCIBE.",
    verificar: false
  },

  /* ---------- 8. Comunitats de suport ---------- */
  {
    id: "pandoras-aquarium",
    categoria: "comunitat",
    nom: "Pandora's Aquarium (en anglès)",
    url: "https://pandys.org/community/",
    descripcio: "Fòrum i xat gratuïts de suport entre iguals per a supervivents de qualsevol tipus de violència sexual i les persones que les acompanyen, en anglès. No és específic de l'abús amb imatges, però hi trobaràs gent que ho entén.",
    notes: "El gestiona Pandora's Project des de 1999, i el modera un grup de supervivents voluntàries. Has de tenir 16 anys o més (amb 16 o 17, amb permís de la teva mare, pare o tutor). T'hi registres amb un nom d'usuari (no cal el teu nom real) i un correu que pots fer visible només per a l'equip de moderació. Una persona moderadora aprova el teu compte en les 24 hores següents a la confirmació del correu (tens tres dies per fer clic a l'enllaç), normalment abans. Si hi vas per acompanyar algú, t'hi registres com a «Secondary Survivor» i pots fer servir els fòrums públics i la secció Healing Together. Després d'una setmana, deu missatges i haver llegit les normes del xat, pots demanar accés al xat. Les normes demanen no compartir la teva adreça, el teu telèfon ni el teu nom complet, no compartir mai les dades d'altres persones del fòrum i no penjar fotos ni el nom complet de la persona que t'ha agredit. Per la teva pròpia seguretat, no hi pengis mai les imatges, noms ni enllaços al contingut.",
    verificar: true
  },
  {
    id: "malesurvivor",
    categoria: "comunitat",
    nom: "MaleSurvivor: fòrum de suport per a homes (en anglès)",
    url: "https://forum.malesurvivor.org/",
    descripcio: "Fòrum moderat de suport entre iguals per a homes que han sobreviscut a abusos sexuals, amb un espai a part per a familiars i amistats. L'accés bàsic és gratuït.",
    notes: "Només per a persones de 18 anys o més. Cal registrar-se, i l'equip aprova els comptes nous. No és específic de l'abús amb imatges.",
    verificar: false
  },
  {
    id: "comunitat-propera",
    categoria: "comunitat",
    nom: "Grups de suport a prop teu",
    url: "https://siedigital.gencat.cat/contacte/",
    descripcio: "No hem trobat cap comunitat en línia moderada, en català o castellà, específica per a persones que han patit deepfakes sexuals o altres abusos amb imatges, ni cap llista oficial de grups de suport. Si vols compartir la teva experiència amb altres persones, pregunta al SIE Digital (670 70 70 90), al SIE de la teva zona o al SIAD del teu municipi si coneixen algun grup a prop teu.",
    notes: "Evita els grups sense moderació: et poden fer més mal que bé.",
    verificar: false
  },

  /* ---------- 9. Escola, universitat i feina ---------- */
  {
    id: "ub-protocol",
    categoria: "escola-feina",
    nom: "Universitat de Barcelona: protocol contra les violències masclistes i LGTBIQ+fòbiques",
    url: "https://web.ub.edu/ca/web/igualtat/protocol",
    descripcio: "Protocol aprovat el 21 d'octubre de 2025, que inclou expressament la violència digital. La Unitat d'Igualtat t'escolta de manera confidencial (934 031 382, igualtat@ub.edu) i hi ha un telèfon del protocol: 690 052 987.",
    notes: "També hi ha una [bústia en línia](https://web.ub.edu/ca/web/igualtat/bustia-de-violencies-masclistes-i-lgbtiq-fobiques). Si ets estudiant, pots demanar adaptacions acadèmiques.",
    verificar: false
  },
  {
    id: "usav-educacio",
    categoria: "escola-feina",
    nom: "USAV · Unitat de Suport a l'Alumnat en situació de Violència (Departament d'Educació)",
    url: "https://xtec.gencat.cat/ca/alumnat/violencies/usav/",
    descripcio: "Equip del Departament d'Educació, amb professionals de psicologia, pedagogia i dret, per a alumnes que pateixen violència, dins o fora del centre. També contacta amb el centre perquè activi els protocols. Molt útil si les imatges circulen per l'institut.",
    notes: "Telèfon 900 923 098 o [correu](mailto:usav.educacio@gencat.cat). De dilluns a divendres de 8 a 18 h durant el curs (de 8 a 15 h a l'agost i els dies no lectius).",
    verificar: false
  },
  {
    id: "anar-assetjament-escolar",
    categoria: "escola-feina",
    nom: "Telèfon contra l'assetjament escolar (ANAR · Ministeri d'Educació)",
    url: "https://www.anar.org/telefono-chat-del-acoso-escolar/",
    descripcio: "Línia 900 018 018, que la Fundació ANAR gestiona per encàrrec del Ministeri d'Educació. Útil si les imatges circulen a l'escola o l'institut.",
    notes: "Gratuït, confidencial i anònim. 24 hores, tots els dies de l'any. Per a qualsevol persona que pateixi o vegi assetjament o maltractament al centre educatiu.",
    verificar: false
  },
  {
    id: "feina-pendent",
    categoria: "escola-feina",
    nom: "A la feina: assetjament sexual laboral (Generalitat, Departament d'Empresa i Treball)",
    url: "https://treball.gencat.cat/ca/informacio/preguntes_i_respostes/discriminacio-assetjament-sexual/",
    descripcio: "Si circula a la feina, pots comunicar-ho al superior jeràrquic de qui t'assetja, denunciar-ho a la Inspecció de Treball, que pot sancionar l'empresa si no actua, o anar als tribunals; el SOJ et dona una primera orientació jurídica gratuïta. La Inspecció no revela la teva identitat a l'empresa (la denúncia no pot ser anònima). El SIE Digital i els SIE també et poden acompanyar.",
    notes: "Per denunciar-ho a la Inspecció: [com presentar la denúncia](https://treball.gencat.cat/ca/ambits/inspeccio/atencio_ciutadana/denunciar/). Si t'acomiaden per haver-ho denunciat, tens 20 dies hàbils per impugnar l'acomiadament.",
    verificar: false
  },

  /* ---------- 10. Material educatiu ---------- */
  {
    id: "incibe-cas-ia",
    categoria: "educacio",
    nom: "INCIBE: què fer si es difonen imatges sexualitzades fetes amb IA (cas real)",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad/casos-reales/difusion-en-tiktok-de-imagenes-sexualizadas-con-ia-de-una-menor",
    descripcio: "Cas real (juny de 2026) d'una menor amb els passos recomanats, en ordre: denunciar a la policia, guardar proves sense modificar-les, no interactuar amb qui ho difon, denunciar-ho a la plataforma, demanar-ne la retirada a l'AEPD i trucar al 017.",
    notes: "En castellà. Útil per a famílies i centres educatius.",
    verificar: false
  },
  {
    id: "incibe-foto-descontrolada",
    categoria: "educacio",
    nom: "INCIBE: com actuar quan una foto s'ha descontrolat",
    url: "https://www.incibe.es/menores/blog/como-actuar-cuando-una-foto-se-ha-descontrolado",
    descripcio: "Article per a adolescents i famílies sobre què fer quan una foto íntima circula sense control.",
    notes: "És del 2020 i parla de sexting, no d'imatges fetes amb IA.",
    verificar: false
  },
  {
    id: "pantallasamigas",
    categoria: "educacio",
    nom: "PantallasAmigas",
    url: "https://www.pantallasamigas.net/",
    descripcio: "Iniciativa que des del 2004 promou un ús segur i saludable d'internet entre infants i adolescents, amb materials sobre ciberassetjament, sextorsió i violència de gènere en línia.",
    notes: "En castellà.",
    verificar: false
  },
  {
    id: "save-the-children",
    categoria: "educacio",
    nom: "Save the Children: informe «Redes que atrapan» (2025)",
    url: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    descripcio: "Enquesta a 1.008 joves de 18 a 21 anys: **1 de cada 5** diu que, quan era menor, li van crear amb IA imatges de nu falses que es van difondre sense consentiment. Útil per obrir el tema a classe o a casa.",
    notes: "En castellà (PDF).",
    verificar: false
  },
  {
    id: "guia-alia-mossos",
    categoria: "educacio",
    nom: "Guia «Violències masclistes digitals: quines són i què hi podem fer?»",
    url: "https://dsp.interior.gencat.cat/handle/20.500.14007/3392",
    descripcio: "Guia en català de l'associació Alia amb els Mossos d'Esquadra (Generalitat, desembre de 2020).",
    notes: "",
    verificar: true
  },
  {
    id: "fembloc-docs",
    categoria: "educacio",
    nom: "FemBloc: documentació sobre violències masclistes digitals",
    url: "https://docs.fembloc.cat",
    descripcio: "Materials del projecte pilot FemBloc (2022), impulsat per Alia, Donestech, Calala i la Universitat de Barcelona.",
    notes: "La línia d'atenció de FemBloc ja no funciona: per a atenció directa, adreça't al SIE Digital.",
    verificar: false
  }
];
