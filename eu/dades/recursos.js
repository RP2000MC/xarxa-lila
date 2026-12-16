/* ==========================================================================
   BALIABIDEAK (esteka erabilgarriak, kategoriaka multzokatuta)
   --------------------------------------------------------------------------
   Edonork edita dezake fitxategi hau, programatzen jakin gabe.
   Baliabide bakoitza { … } bloke bat da, eta komaz bereizten dira. Eremuak:
     id         → barneko izen laburra, hutsunerik eta azenturik gabe (ez da webean agertzen).
     categoria  → webeko zein ataletan agertzen den. Hauetako bat izan behar du, ZEHAZKI:
                    "retirada-plataformes" → sare sozialetan eta aplikazioetan salatzea
                    "retirada-cercadors"   → Googleren eta Bingen emaitzetatik kentzea
                    "bloqueig"             → zabaltzea blokeatzea eta presazko kentzea
                    "denuncia-policia"     → nola eta non salatu poliziari
                    "salut-mental"         → laguntza psikologikoa
                    "ajuda-legal"          → aholkularitza juridikoa
                    "organitzacions"       → laguntza-erakundeak eta -zerbitzuak
                    "comunitat"            → berdinen arteko laguntza-komunitateak
                    "escola-feina"         → protokoloak eskolan edo institutuan, unibertsitatean edo lanean
                    "educacio"             → ikastetxeentzako eta familientzako materialak
     nom        → baliabidearen izena (estekaren testua da).
     url        → baliabidearen webgune ofiziala (ez albiste bat).
     descripcio → zer den eta nola erabiltzen den, esaldi batean edo bitan.
     notes      → aholku praktikoa (aukerakoa).
                  descripcio eta notes eremuetan **lodia** eta [testua](https://…) erabil daitezke.
     verificar  → true = EGIAZTATU etiketa horia agertzen da. Aldatu false-ra
                  taldeko norbaitek webgune ofizialean egiaztatu duenean.
   Kategoria bakoitzaren barruan, baliabideak fitxategi honetako ordenan agertzen dira.
   Bigarren pertsona batek 2026ko abenduaren 10ean egiaztatu ditu datuak. [KAKO ZUZENAK]
   artean dagoen guztia betetzeko edo egiaztatzeko dago oraindik.
   Aplikazioetako menuen izenak alda daitezke hizkuntzaren eta bertsioaren arabera.
   Ez erabili komatxo bikoitzik (") testuen barruan: erabili « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.recursos = [

  /* ---------- 1. Plataformetan salatzea ---------- */
  {
    id: "meta-ncii",
    categoria: "retirada-plataformes",
    nom: "Instagram eta Facebook (Meta)",
    url: "https://www.meta.com/help/policies/1437976901029950/",
    descripcio: "Argitalpenean, sakatu hiru puntuak (…) > **Salatu** («Denunciar») eta jarraitu urratsei. Adierazi zure baimenik gabe partekatutako irudi intimo bat dela. Metaren arauek deepfake intimoak ere debekatzen dituzte.",
    notes: "Metaren formulario espezializatuak eta deepfake-ei buruzko orriak AEBetan bakarrik funtzionatzen dute. Hemendik, erabili aplikazioko Salatu aukera eta, gainera, [StopNCII](https://stopncii.org/).",
    verificar: false
  },
  {
    id: "instagram-suplantacio",
    categoria: "retirada-plataformes",
    nom: "Instagram eta Threads: zure nortasuna ordezten duen profila",
    url: "https://help.instagram.com/contact/636276399721841",
    descripcio: "Zure nortasuna (edo zure alabarena edo semearena) ordezten duen kontu bat salatzeko formularioa. Profil faltsuaren erabiltzaile-izena adierazi behar duzu.",
    notes: "Atera profilaren pantaila-argazki bat salatu aurretik: froga bat da.",
    verificar: false
  },
  {
    id: "facebook-suplantacio",
    categoria: "retirada-plataformes",
    nom: "Facebook: zure nortasuna ordezten duen profila",
    url: "https://www.facebook.com/help/174210519303259",
    descripcio: "Sartu profil faltsuan, sakatu Aukerak (…) azaleko argazkiaren azpian > **Salatu profila** («Denunciar el perfil») eta jarraitu urratsei. Facebooken konturik ez baduzu, orri berak formulario baterako esteka du.",
    notes: "Messengerretik ere salatu dezakezu.",
    verificar: false
  },
  {
    id: "tiktok",
    categoria: "retirada-plataformes",
    nom: "TikTok",
    url: "https://www.tiktok.com/support/faq_detail?id=7636676986282449428",
    descripcio: "Aplikazioan, eduki sakatuta argitalpena (edo sakatu Partekatu) > **Salatu** («Denunciar»), aukeratu arrazoia eta bidali. Ordenagailutik: hiru puntuak (…) > Salatu.",
    notes: "TikTokek deepfake sexualetarako duen web-formularioa AEBetan bizi direnentzat da. Hemendik, salatu aplikazioan, eta erabili StopNCII edo Take It Down ere bai.",
    verificar: false
  },
  {
    id: "x-twitter",
    categoria: "retirada-plataformes",
    nom: "X (Twitter)",
    url: "https://help.x.com/en/rules-and-policies/intimate-media",
    descripcio: "Argitalpenean: **Salatu** («Denunciar») > «Contenido privado o no consentido» > zure edo beste pertsona baten argazki edo bideo sexual edo intimo bat baimenik gabe partekatzeko aukera. X plataformaren politikak AAz egindako irudiak ere barne hartzen ditu.",
    notes: "Edonork salatu dezake, ez biktimak bakarrik. Lekukoa bazara, zuk ere egin dezakezu.",
    verificar: false
  },
  {
    id: "telegram",
    categoria: "retirada-plataformes",
    nom: "Telegram",
    url: "https://telegram.org/faq",
    descripcio: "Eduki sakatuta mezua (Androiden, sakatu; ordenagailuan, egin klik eskuineko botoiarekin) > **Salatu** («Denunciar») eta aukeratu arrazoia. [abuse@telegram.org](mailto:abuse@telegram.org) helbidera ere idatz dezakezu, kanalaren edo taldearen estekarekin (t.me/…).",
    notes: "Nekez jardungo du Telegramek txat pribatuen gainean. Europar Batasunean, badago [legez kanpoko edukirako formulario bat](https://telegram.org/dsa-report) ere: azaldu ondo zergatik den legez kanpokoa.",
    verificar: false
  },
  {
    id: "whatsapp",
    categoria: "retirada-plataformes",
    nom: "WhatsApp",
    url: "https://faq.whatsapp.com/1142481766359885/?cms_platform=android&locale=en_US",
    descripcio: "Ireki txata > Gehiago > **Salatu** («Denunciar»), edo sakatu kontaktuaren edo taldearen informazioa eta jaitsi Salatu aukeraraino. WhatsAppek txateko azken mezuak jasotzen ditu, eta inork ez daki zuk salatu duzula.",
    notes: "Blokeatzeak ez du ezabatzen dagoeneko bidali dena. Canal Prioritario delakoak (AEPDren lehentasunezko kanala) ez du jarduten mezu pribatuen gainean: kasu horretan, bidea poliziari salaketa jartzea da.",
    verificar: false
  },
  {
    id: "snapchat",
    categoria: "retirada-plataformes",
    nom: "Snapchat",
    url: "https://help.snapchat.com/hc/en-us/articles/7012399221652-How-do-I-report-abuse-illegal-content-or-other-violations-on-Snapchat",
    descripcio: "Eduki sakatuta Snapa, txata edo profila > **Salatu** («Denunciar»). Badago [web-formulario bat](https://help.snapchat.com/hc/requests/new?co=true&tf_23701027754644=cf_report_violation_nudity_sexual_content_leak&ticket_form_id=17471023300884) ere, norbaitek zure irudi intimoak baimenik gabe partekatzen dituela adierazteko.",
    notes: "EBn legez kanpoko edukia salatzeko: Salatu > «Contenido ilegal (DSA u OSA)».",
    verificar: false
  },
  {
    id: "youtube",
    categoria: "retirada-plataformes",
    nom: "YouTube",
    url: "https://support.google.com/youtube/contact/privacy_complaint",
    descripcio: "Zu agertzen zaren bideo bat badago, benetakoa edo AAz aldatua, bete pribatutasun-kexaren formularioa eta adierazi argi non agertzen zaren.",
    notes: "Normalean, kaltetutako pertsonak eskatu behar du (edo aitak, amak, tutoreak edo legezko ordezkari batek). YouTubek denbora eman diezaioke igo duenari, ezaba dezan.",
    verificar: false
  },
  {
    id: "reddit",
    categoria: "retirada-plataformes",
    nom: "Reddit",
    url: "https://support.reddithelp.com/hc/en-us/articles/360043513951-What-should-I-do-if-someone-has-shared-or-threatened-to-share-intimate-images-of-me-or-somebody-I-know",
    descripcio: "Argitalpenaren edo iruzkinaren hiru puntuak (…) > **Salatu** («Denunciar») > «Non-Consensual Intimate Media». Redditen arauek deepfake sexualak ere debekatzen dituzte.",
    notes: "Redditek StopNCIIren hatz-marka digitalak erabiltzen ditu.",
    verificar: false
  },
  {
    id: "discord",
    categoria: "retirada-plataformes",
    nom: "Discord",
    url: "https://discord.com/report",
    descripcio: "Salatu aplikaziotik edo web-formulario honen bidez. Discorden arauek AAz egindako deepfake sexualak barne hartzen dituzte.",
    notes: "Ez eman ziurtzat konturik gabe salatu dezakezunik: herrialde bakoitzeko legearen araberakoa da.",
    verificar: false
  },
  {
    id: "webs-adults",
    categoria: "retirada-plataformes",
    nom: "Helduentzako webguneak",
    url: "https://stopncii.org/partners/industry-partners/",
    descripcio: "Helduentzako hainbat webgunek (adibidez, OnlyFans, Pornhub, RedGIFs, xHamster edo xVideos) StopNCIIn parte hartzen dute, eta batzuek Take It Downen ere bai: tresna hauek erabiltzen badituzu, irudia han ere blokea daiteke.",
    notes: "Webgunea StopNCIIren zerrendan ez badago, bilatu «Content removal», «Report abuse» edo «DMCA» izeneko esteka bat, normalean orriaren behealdean. Azaldu ez zenuela zure adostasuna eman eta, hala bada, irudia faltsua dela edo AAz egina dagoela.",
    verificar: false
  },

  /* ---------- 2. Bilatzaileak ---------- */
  {
    id: "google-cerca",
    categoria: "retirada-cercadors",
    nom: "Google: eduki sexual pertsonala Bilaketatik kentzea",
    url: "https://support.google.com/websearch/contact/content_removal_form",
    descripcio: "Googleri eska diezaiokezu zure irudi sexualak erakusteari uzteko, baita faltsuak ere. Eduki faltsuaren kasuan: zu identifikatzeko modukoa izan behar du, faltsuki biluzik edo egoera sexual batean erakutsi behar zaitu, eta zure adostasunik gabe zabaldua izan behar du. [Informazio gehiago](https://support.google.com/websearch/answer/16305143).",
    notes: "Googleren emaitzetatik bakarrik kentzen du: edukia dagoen webguneak oraindik ere badu. Zuk edo zu ordezkatzen zaituen norbaitek eska dezake.",
    verificar: false
  },
  {
    id: "google-imatges",
    categoria: "retirada-cercadors",
    nom: "Google Irudiak: iruditik bertatik kentzeko eskatu",
    url: "https://support.google.com/websearch/answer/16854698",
    descripcio: "Ireki irudia Google Irudiak zerbitzuan > Gehiago (goian, eskuinean) > **Kendu emaitza** («Eliminar resultado») > adierazi zure irudi sexual bat dela, eta benetakoa den edo AAz egindako faltsua den. Irudi gehiago gehi ditzakezu, eta bikoiztuen eta etorkizuneko bilaketen aurkako babesa aktibatu.",
    notes: "Google kontu batekin hasi behar duzu saioa. Irudian adingabea bazinen, Googlek beste formulario batera eramango zaitu.",
    verificar: false
  },
  {
    id: "google-resultats-sobre-tu",
    categoria: "retirada-cercadors",
    nom: "Google: «Zuri buruzko emaitzak»",
    url: "https://myactivity.google.com/results-about-you",
    descripcio: "Hemen, eskaeren atalean, zure kentzeko eskaeren egoeraren jarraipena egin dezakezu.",
    notes: "Idatzi eskaera bakoitzaren data, eta gorde erantzun gisa jasotzen dituzun mezu elektronikoak.",
    verificar: false
  },
  {
    id: "bing",
    categoria: "retirada-cercadors",
    nom: "Bing (Microsoft): Report a Concern",
    url: "https://www.microsoft.com/digitalsafety/report-a-concern",
    descripcio: "Microsoften formularioan, aukeratu «Bing Search» zerbitzua eta itsatsi edukiaren esteka. Microsoften politika berdin aplikatzen zaie benetako irudiei eta irudi sintetikoei.",
    notes: "Kaltetutako pertsonak edo hura ordezkatzen duenak eska dezake. Irudian adingabea bazinen, erabili Take It Down.",
    verificar: false
  },

  /* ---------- 3. Blokeatzea eta presazko kentzea ---------- */
  {
    id: "stopncii",
    categoria: "bloqueig",
    nom: "StopNCII.org",
    url: "https://stopncii.org/",
    descripcio: "Zure mugikorrean edo ordenagailuan irudiaren hatz-marka digital bat (hash) sortzen du: **irudia ez da zure gailutik ateratzen**. Parte hartzen duten plataformek (besteak beste, Facebook, Instagram, Threads, TikTok, Reddit, Snap, X, Bluesky, Microsoft/Bing, OnlyFans eta Pornhub) blokeatu egiten dute norbait igotzen saiatzen bada. Biluzi-irudi faltsuak edo sintetikoak ere barne hartzen ditu. Irudian **18 urte edo gehiago** zenituen kasuetarako da, eta irudia eduki behar duzu.",
    notes: "Idatzi kasu-zenbakia eta PINa: galtzen badituzu, ezin dira berreskuratu. Ez du funtzionatzen mezularitza zifratuan, eta moztutako edo editatutako bertsioek beren hatz-marka behar dute. [Plataformen zerrenda](https://stopncii.org/partners/industry-partners/).",
    verificar: false
  },
  {
    id: "take-it-down",
    categoria: "bloqueig",
    nom: "Take It Down (NCMEC)",
    url: "https://takeitdown.ncmec.org/",
    descripcio: "**18 urte baino gutxiago** zenituen garaiko irudietarako: biluzik, erdibiluzik edo egoera sexualean, benetakoak edo AAz eginak. Berdin dio orain zenbat urte dituzun eta non bizi zaren. StopNCII bezala funtzionatzen du: irudia ez da zure gailutik ateratzen.",
    notes: "Tresna hau erabiltzeko, ez deskargatu irudia, eta ez eskatu inori zuri bidaltzeko. [Parte hartzen duten plataformak](https://takeitdown.ncmec.org/participants/).",
    verificar: false
  },
  {
    id: "aepd-canal-prioritari",
    categoria: "bloqueig",
    nom: "AEPD: Canal Prioritario (lehentasunezko kanala)",
    url: "https://www.aepd.es/canalprioritario",
    descripcio: "Datuak Babesteko Espainiako Agentziari interneten adostasunik gabe argitaratutako argazki, bideo edo audio sexualak edo bortitzak **presaz kentzeko** eskatzeko bidea da. Kaltetutako pertsonak edo **hori dakien edonork** eska dezake. Zer gertatu den azaldu behar da, eta edukiaren edo hura zabaltzen duen profilaren estekak (URLak) eman. [Egoitza elektronikoko formulario honekin](https://sedeaepd.gob.es/sede-electronica/procedures/claims/buzon-guiado/Q600) aurkezten da, edo paperean, erregistro-bulego batean.",
    notes: "Ez du balio WhatsApp, Telegram, posta elektroniko edo sare sozialetako mezu pribatuen bidez bakarrik zabaltzen den edukirako. Hala ere, AEPDk prozedura bat ireki dezake zabaldu duenaren aurka. Agertzen den pertsonak Espainiako nazionalitatea izan behar du edo Espainian egon (bietako bat nahikoa da). Poliziari jarritako salaketatik independentea da, eta ez du epe finkorik.",
    verificar: false
  },
  {
    id: "aepd-canal-menors",
    categoria: "bloqueig",
    nom: "AEPD: Canal Prioritario para menores (adingabeentzako lehentasunezko kanala, 14 eta 17 urte bitartean)",
    url: "https://sedeaepd.gob.es/sede-electronica/canal-prioritario-menores",
    descripcio: "14 eta 17 urte artean badituzu, zuzenean eska dezakezu zure edo beste pertsona baten irudi sexual bat kentzeko. **Ez da ziurtagiri digitalik behar**: helbide elektroniko bat eta gertatzen denaren deskribapen bat besterik ez.",
    notes: "Honek ere ez ditu mezu pribatuak hartzen (WhatsApp, Telegram edo sare sozialetako mezu pribatuak). Ez da irudia erantsi behar: nahikoa da non dagoen deskribatzea eta, badituzu, haren estekak jartzea.",
    verificar: false
  },

  /* ---------- 4. Salaketa poliziari ---------- */
  {
    id: "mossos-denuncia",
    categoria: "denuncia-policia",
    nom: "Mossos d'Esquadra (Kataluniako polizia): nola salatu",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/atencio-personalitzada-i-com-denunciar/",
    descripcio: "Salaketa jar dezakezu **Mossosen edozein polizia-etxetan, 24 orduz**. Ondoren, Biktimari Arreta emateko Taldeak (GAV) kasuaren jarraipena egiten du. Joan aurretik zalantzak badituzu, idatzi 601 00 11 22 WhatsApp zenbakira (24 h). Arriskuan bazaude, deitu 112 zenbakira.",
    notes: "Oraingoz, gertaera hauek ezin dira internet bidez salatu: aurrez aurre joan behar da. Eskatu salaketaren kopia bat eta idatzi haren zenbakia.",
    verificar: false
  },
  {
    id: "mossos-violencia-digital",
    categoria: "denuncia-policia",
    nom: "Mossos d'Esquadra: indarkeria matxista digitalak",
    url: "https://mossos.gencat.cat/ca/consells_de_seguretat/persones/dones/violencies-masclistes-digitals/",
    descripcio: "Mossosen informazioa interneteko indarkeria matxistari buruz: nola gorde frogak eta non salatu.",
    notes: "Indarkeria matxistaren biktima bazara, polizia-etxean doako abokatu baterako eskubidea duzu.",
    verificar: false
  },
  {
    id: "policia-nacional",
    categoria: "denuncia-policia",
    nom: "Polizia Nazionala (Kataluniatik kanpo)",
    url: "https://denuncias.policia.es/",
    descripcio: "Katalunian, erreferentziazko polizia Mossosak dira. Beste autonomia-erkidego batean bazaude, Polizia Nazionalaren edozein polizia-etxetan salatu dezakezu. Haren interneteko salaketa-bulegoak ez ditu onartzen sexu-indarkeriazko edo genero-indarkeriazko gertaerak, ezta 18 urtez azpikoen salaketak ere; beraz, aurrez aurre joan behar duzu. Larrialdiak: 091 edo 112.",
    notes: "",
    verificar: false
  },
  {
    id: "guardia-civil",
    categoria: "denuncia-policia",
    nom: "Guardia Zibila (Kataluniatik kanpo)",
    url: "https://web.guardiacivil.es/es/tramites/denuncias/denuncia-electronica/",
    descripcio: "Guardia Zibilak jarduten duen lekuetan, salatzeko aurrez aurre joan behar duzu Guardia Zibilaren postu batera edo polizia-etxe batera. Hauek ezin dira internet bidez salatu: izaera sexualeko delituak, 18 urtez azpikoen salaketak eta egilea nor den jakina den kasuak. Larrialdiak: 062 edo 112.",
    notes: "Zalantzak badituzu, deitu haren Herritarrentzako Informazio eta Arreta Bulegora: 900 101 062.",
    verificar: false
  },

  /* ---------- 5. Laguntza psikologikoa ---------- */
  {
    id: "sie-digital-suport",
    categoria: "salut-mental",
    nom: "SIE Digital (Generalitat)",
    url: "https://siedigital.gencat.cat/",
    descripcio: "Indarkeria matxista digitalean espezializatutako laguntza psikologiko, juridiko eta teknikoa, baita AAz egindako irudi faltsuetarako ere. Telefonoa eta WhatsApp: 670 70 70 90. Telegram, txata edo posta elektronikoa ere bai.",
    notes: "Astelehenetik ostegunera, 9etatik 19etara, eta ostiraletan, 9etatik 15etara.",
    verificar: false
  },
  {
    id: "024-suport",
    categoria: "salut-mental",
    nom: "024 · Suizidio-jokabidearen arreta-linea",
    url: "https://www.sanidad.gob.es/ca/linea024/home.htm",
    descripcio: "Zure buruari min egiteko edo suizidatzeko pentsamenduak badituzu, edo norbaitengatik kezkatuta bazaude. Doakoa, konfidentziala, 24 orduz. Txat bidez ere bai.",
    notes: "Zure bizitza arriskuan badago orain bertan, deitu 112 zenbakira.",
    verificar: false
  },
  {
    id: "siad",
    categoria: "salut-mental",
    nom: "SIAD · Emakumeentzako Informazio eta Arreta Zerbitzuak (Katalunia)",
    url: "https://igualtat.gencat.cat",
    descripcio: "Zure udalaren edo eskualde-kontseiluaren doako zerbitzuak dira: entzun egiten zaituzte, zure eskubideei buruzko informazioa ematen dizute eta orientazio psikologikoa eta juridikoa eskaintzen dizute. Bartzelona hiritik kanpo bizi bazara, sarritan lehen sarrera-atea izaten dira.",
    notes: "Hurbilena aurkitzeko, erabili SIAD sarearen mapa, Igualtat webgunearen hasiera-orrian estekatuta dagoena.",
    verificar: false
  },
  {
    id: "piad-barcelona",
    categoria: "salut-mental",
    nom: "PIAD · Emakumeentzako Informazio eta Arreta Guneak (Bartzelona)",
    url: "https://ajuntament.barcelona.cat/dones/",
    descripcio: "Bartzelonako barruti bakoitzean: doako aholkularitza psikologiko eta juridikoa, 16 urtetik gorako emakumeentzat.",
    notes: "Aurretiko hitzordua 900 922 357 zenbakian (doakoa), astelehenetik ostiralera 9etatik 19etara, edo zure barrutiko PIADari posta elektronikoz.",
    verificar: false
  },
  {
    id: "prevencio-suicidi-bcn-suport",
    categoria: "salut-mental",
    nom: "Bartzelonako Suizidioa Prebenitzeko Telefonoa",
    url: "https://esperancaenlinia.org/que-fem/telefon-prevencio-suicidi/",
    descripcio: "900 925 555: doakoa, 24 orduz, egunero. Prestatutako boluntarioek artatzen dute, eta psikologoek gainbegiratzen dituzte.",
    notes: "",
    verificar: false
  },
  {
    id: "bloom-chayn",
    categoria: "salut-mental",
    nom: "Bloom (Chayn): «Abuso basado en imágenes y reconstruirnos» ikastaroa",
    url: "https://bloom.chayn.co/es/courses/image-based-abuse-and-rebuilding-ourselves",
    descripcio: "Doako bideo-ikastaroa, gaztelaniaz, traumarekiko sentikorra den ikuspegiarekin, irudi intimoen bidezko abusutik suspertzeko. Modu anonimoan eta zure erritmoan egin dezakezu.",
    notes: "Zuk zeuk egiteko ikastaroa da, ez foro bat edo terapia bat.",
    verificar: false
  },
  {
    id: "telefon-esperanca-suport",
    categoria: "salut-mental",
    nom: "Teléfono de la Esperanza de Barcelona (Fundació Ajuda i Esperança)",
    url: "https://esperancaenlinia.org/que-fem/telefon/",
    descripcio: "Entzute-linea anonimoa, krisi emozionaleko, bakardadeko edo larritasuneko uneetarako: 93 414 48 48.",
    notes: "Doakoa, anonimoa eta konfidentziala, 24 orduz, urteko 365 egunetan. 14 eta 25 urte artean badituzu, WhatsApp bidezko txat bat ere badute: 679 333 363.",
    verificar: false
  },
  {
    id: "copc",
    categoria: "salut-mental",
    nom: "Kataluniako Psikologiaren Elkargo Ofiziala (COPC)",
    url: "https://www.copc.cat/",
    descripcio: "Psikologo pribatu bat bilatzen ari bazara, egiaztatu elkargokidea dela. Elkargoak arreta psikologiko solidarioko programa bat du (Psicoxarxa Solidària) diru-sarrera gutxiko pertsonentzat, gizarte-erakundeen bidez.",
    notes: "Terapia bat ordaindu ezin baduzu, zerbitzu publikoek (SIE Digital, SIAD, PIAD, SARA) ere arreta psikologikoa eskaintzen dute.",
    verificar: true
  },

  /* ---------- 6. Lege-aholkularitza ---------- */
  {
    id: "oavd-legal",
    categoria: "ajuda-legal",
    nom: "Delituen Biktimei Arreta emateko Bulegoak (OAVD)",
    url: "https://seujudicial.gencat.cat/ca/que-cal-fer-si/soc-victima-de/soc-victima-dun-delicte/oficines-datencio-a-les-victimes-del-delicte",
    descripcio: "Generalitaten zerbitzu publiko eta doakoa: zure eskubideei buruzko informazioa ematen dizu, baita salatu aurretik ere, eta prozesu judizialean laguntzen zaitu (babes-aginduak, doako laguntza juridikoa, diru-laguntzak, laguntza psikologikoa).",
    notes: "Doako telefonoa: 900 12 18 84, astelehenetik ostiralera, 8etatik 22etara.",
    verificar: false
  },
  {
    id: "icab-soj",
    categoria: "ajuda-legal",
    nom: "Bartzelonako Abokatuen Elkargoa (ICAB): orientazio juridikoa eta doako justizia",
    url: "https://www.icab.cat/ca/serveis-al-ciutada/justicia-gratuita/servei-d-orientacio-juridica-punts-soj/index.html",
    descripcio: "Orientazio Juridikoko Zerbitzua (SOJ) doakoa eta aurrez aurrekoa da: abokatu batek lehen orientazio bat ematen dizu eta zure aukerak azaltzen dizkizu. Bartzelonan: Ciutat de la Justícia (L'Hospitalet de Llobregat), 93 422 15 45, astelehenetik ostiralera 9etatik 14etara. Zure bikotekideak edo bikotekide ohiak egin badu, edo emakumea edo adingabea bazara eta gertaerak sexu-delitu gisa tratatzen badira, **doako laguntza juridikorako** eskubidea duzu, zure soldata edozein dela ere. Gainerako kasuetan, zure diru-sarreren araberakoa da.",
    notes: "Ez erabili SOJren lineako formularioa indarkeria matxista bada: Elkargoak SOJ gune batera aurrez aurre joateko eskatzen du. Probintzian beste SOJ gune batzuk ere badaude, bakoitza bere ordutegiarekin. ICABen telefonoa: 934 961 880.",
    verificar: false
  },
  {
    id: "linies-assessorament",
    categoria: "ajuda-legal",
    nom: "016 eta 900 900 120: aholkularitza juridikoa telefonoz",
    url: "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/",
    descripcio: "**016** zenbakiak aholkularitza juridikoa eskaintzen du egunero, 8etatik 22etara. Generalitaten **900 900 120** zenbakian (24 h) psikologoek eta abokatuek artatzen dute, eta lehen aholkularitza juridiko bat ematen dute.",
    notes: "Biak doakoak eta konfidentzialak dira.",
    verificar: false
  },
  {
    id: "noctambulas-legal",
    categoria: "ajuda-legal",
    nom: "Observatorio Noctámbul@s: aholkularitza juridikoa sexu-indarkerietan",
    url: "https://www.violenciessexuals.org/",
    descripcio: "Sexu-indarkeriei buruzko doako aholkularitza juridiko anonimo eta konfidentziala, telefonoz edo WhatsApp bidez 608 871 237 zenbakian, edo [posta elektronikoz](mailto:violencies.sexuals@fsyc.org). Aholkularitza juridikoa eta informazioa ematen dizute. Webguneak non eta nola salatu ere azaltzen du. Irudi intimoak baimenik gabe argitaratzea edo zabaltzea sexu-indarkeriatzat hartzen dute.",
    notes: "Fundación Salud y Comunidad erakundeak kudeatzen du. Deitu aurretik, begiratu egungo ordutegia haren webgunean. [EGIAZTATU: ordutegia]",
    verificar: true
  },

  /* ---------- 7. Erakundeak ---------- */
  {
    id: "sie-digital-org",
    categoria: "organitzacions",
    nom: "SIE Digital (Generalitat de Catalunya)",
    url: "https://siedigital.gencat.cat/",
    descripcio: "Indarkeria matxista digitalean espezializatutako Kataluniako zerbitzu publikoa: adostasunik gabe zabaldutako irudi intimoak, sextortsioa, AAz egindako irudi faltsuak. Ingurukoak eta profesionalak ere artatzen ditu.",
    notes: "Telefonoa eta WhatsApp: 670 70 70 90.",
    verificar: false
  },
  {
    id: "igualtat-gencat",
    categoria: "organitzacions",
    nom: "Departament d'Igualtat i Feminismes (Berdintasun eta Feminismoetako Saila, Generalitat)",
    url: "https://igualtat.gencat.cat",
    descripcio: "Indarkeria matxistaren aurkako Kataluniako zerbitzu publikoen ataria: 900 900 120 linea, SIEak, SIADak eta zerbitzu hurbilena aurkitzeko mapa.",
    notes: "",
    verificar: false
  },
  {
    id: "sie-xarxa",
    categoria: "organitzacions",
    nom: "SIE sarea · Indarkeria matxistan Esku-hartze Espezializatuko Zerbitzuak",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/violencies-masclistes/serveis-dintervencio-especialitzada-en-violencia-masclista-SIE-/",
    descripcio: "Katalunia osoko zerbitzu publiko eta doakoak dira. Indarkeria matxistaren ondoren suspertzen laguntzen dizute, baita indarkeria interneten edo lanean gertatu bada ere: laguntza psikologikoa, soziala eta juridikoa. Zure seme-alabak eta zure inguruko pertsonak ere artatu ditzakete.",
    notes: "Erabili webguneko baliabideen direktorioa SIE hurbilena aurkitzeko.",
    verificar: false
  },
  {
    id: "sara-org",
    categoria: "organitzacions",
    nom: "SARA (Bartzelonako Udala)",
    url: "https://ajuntament.barcelona.cat/dones/ca/serveis-i-programes/servei-atencio-recuperacio-i-acollida",
    descripcio: "Arreta psikologikoa eta soziala, lege-aholkularitza eta akonpainamendua, indarkeria matxista jasaten duten Bartzelonako emakume, haur eta nerabeentzat. Aurretiko hitzordua 900 922 357 zenbakian (doakoa).",
    notes: "12 eta 17 urte artean badituzu: 932 915 959 edo sara.jove@bcn.cat.",
    verificar: false
  },
  {
    id: "anar-org",
    categoria: "organitzacions",
    nom: "Fundación ANAR",
    url: "https://www.anar.org/",
    descripcio: "Haurrei eta nerabeei laguntzen die telefonoz (900 20 20 10) eta txat bidez, edozein ordutan, doan eta konfidentzialtasunez.",
    notes: "",
    verificar: false
  },
  {
    id: "pantallasamigas-cai",
    categoria: "organitzacions",
    nom: "PantallasAmigas: Centro de Ayuda en Internet (Interneteko laguntza-zentroa)",
    url: "https://www.pantallasamigas.net/centro-de-ayuda-en-internet-cai-lineas-de-ayuda/",
    descripcio: "Haurren eta nerabeen ongizate digitalari buruzko hezkuntza-erakundea. Ziberjazarpenari, sareko genero-indarkeriari, sextingari eta sextortsioari buruzko kontsultak artatzen ditu, WhatsApp bidez (+34 688 713 772) eta web-formularioaren bidez.",
    notes: "Batez ere adingabeentzat eta haien ingurukoentzat pentsatua.",
    verificar: false
  },
  {
    id: "xarxa-sai-lgbti",
    categoria: "organitzacions",
    nom: "SAI LGBTI+ sarea (Generalitat)",
    url: "https://igualtat.gencat.cat/ca/ambits-dactuacio/lgbti/xarxa-sai/",
    descripcio: "Arreta-guneen Kataluniako sare publikoa, sexu-orientazioagatik, genero-identitateagatik edo genero-adierazpenagatik diskriminazioa edo indarkeria jasaten duen edonorentzat. Unibertsitate batean ikasten edo lan egiten baduzu, baliteke unibertsitateak bere komunitaterako gune propioa izatea.",
    notes: "Bilatu gune hurbilena webguneko zerrendan. Bartzelona: 93 516 64 24 edo [posta elektronikoa](mailto:arealgbti.igualtat@gencat.cat) (aurretiko hitzordua eska dezakezu).",
    verificar: false
  },
  {
    id: "mossos-directori",
    categoria: "organitzacions",
    nom: "Sexu-indarkeriei buruzko baliabideen direktorioa (Mossos d'Esquadra)",
    url: "https://mossos.gencat.cat/ca/temes/dones/Violencia-sexual/directori-recursos-violencies-sexuals/index.html",
    descripcio: "Katalunian sexu-indarkerien biktimak artatzen dituzten zerbitzuen zerrenda ofiziala.",
    notes: "2022an eguneratu zen: egiaztatu zerbitzu bakoitzaren datuak haren webgunean.",
    verificar: false
  },
  {
    id: "revenge-porn-helpline",
    categoria: "organitzacions",
    nom: "Revenge Porn Helpline (Erresuma Batua)",
    url: "https://www.revengepornhelpline.org.uk/how-can-we-help/if-we-can-t-help-who-can/help-for-victims-outside-the-uk",
    descripcio: "Irudi intimoen bidezko abusuan erreferentzia den zerbitzu britainiarra. Erresuma Batuko pertsonak bakarrik artatzen ditu, baina [deepfake-ei buruzko gidak](https://www.revengepornhelpline.org.uk/information-and-advice/need-help-and-advice/deepfakes-edited-or-altered-sexual-images/) ditu (ingelesez), eta Espainiako kasuetarako INCIBEra bideratzen du.",
    notes: "Hemendik, baliabide baliokidea INCIBEren 017 zenbakia da.",
    verificar: false
  },

  /* ---------- 8. Laguntza-komunitateak ---------- */
  {
    id: "pandoras-aquarium",
    categoria: "comunitat",
    nom: "Pandora's Aquarium (ingelesez)",
    url: "https://pandys.org/community/",
    descripcio: "Berdinen arteko laguntzarako doako foroa eta txata, edozein motatako sexu-indarkeriaren bizirauleentzat eta haiei laguntzen dieten pertsonentzat, ingelesez. Ez da irudien bidezko abusurako berariazkoa, baina ulertzen duen jendearen artean egongo zara.",
    notes: "Pandora's Projectek kudeatzen du 1999tik, eta biziraule boluntarioen talde batek moderatzen du. 16 urte edo gehiago izan behar dituzu (16 edo 17 urterekin, zure amaren, aitaren edo tutorearen baimenarekin). Erabiltzaile-izen batekin erregistratzen zara (ez da zure benetako izena behar) eta helbide elektroniko batekin, moderazio-taldeak bakarrik ikusteko moduan jar dezakezuna. Moderatzaile batek zure kontua onartzen du zure helbide elektronikoa berresten duzunetik 24 orduko epean (hiru egun dituzu estekan klik egiteko), normalean lehenago. Norbaiti laguntzeko bazoaz, «Secondary Survivor» gisa erregistratzen zara, eta foro publikoak eta Healing Together atala erabil ditzakezu. Astebete igaro, hamar mezu idatzi eta txataren arauak irakurri ondoren, txatera sartzeko baimena eska dezakezu. Arauek eskatzen dute zure helbidea, telefonoa eta izen osoa ez partekatzeko, foroko beste pertsonen daturik inoiz ez partekatzeko, eta eraso zizun pertsonaren argazkirik edo izen osorik ez argitaratzeko. Zure segurtasunerako, ez argitaratu inoiz irudirik, izenik edo edukirako estekarik.",
    verificar: true
  },
  {
    id: "malesurvivor",
    categoria: "comunitat",
    nom: "MaleSurvivor: gizonentzako laguntza-foroa (ingelesez)",
    url: "https://forum.malesurvivor.org/",
    descripcio: "Berdinen arteko laguntzarako foro moderatua, sexu-abusuetatik bizirik atera diren gizonentzat, senideentzako eta lagunentzako aparteko gune batekin. Oinarrizko sarbidea doakoa da.",
    notes: "18 urtetik gorakoentzat bakarrik. Erregistratu egin behar da, eta taldeak onartzen ditu kontu berriak. Ez da irudien bidezko abusurako berariazkoa.",
    verificar: false
  },
  {
    id: "comunitat-propera",
    categoria: "comunitat",
    nom: "Laguntza-taldeak zure inguruan",
    url: "https://siedigital.gencat.cat/contacte/",
    descripcio: "Ez dugu aurkitu deepfake sexualak edo irudien bidezko beste abusu batzuk jasan dituzten pertsonentzako lineako komunitate moderaturik, katalanez edo gaztelaniaz, ezta laguntza-taldeen zerrenda ofizialik ere. Zure esperientzia beste pertsona batzuekin partekatu nahi baduzu, galdetu SIE Digitalean (670 70 70 90), zure eremuko SIEan edo zure udalerriko SIADean ea zure inguruko talderen bat ezagutzen duten.",
    notes: "Saihestu moderaziorik gabeko taldeak: onura baino kalte gehiago egin diezazukete.",
    verificar: false
  },

  /* ---------- 9. Eskola, unibertsitatea eta lana ---------- */
  {
    id: "ub-protocol",
    categoria: "escola-feina",
    nom: "Universitat de Barcelona: indarkeria matxisten eta LGTBIQ+fobikoen aurkako protokoloa",
    url: "https://web.ub.edu/ca/web/igualtat/protocol",
    descripcio: "2025eko urriaren 21ean onartutako protokoloa. Berariaz barne hartzen du indarkeria digitala. Berdintasun Unitateak modu konfidentzialean entzuten zaitu (934 031 382, igualtat@ub.edu), eta protokoloaren telefono bat ere badago: 690 052 987.",
    notes: "[Lineako postontzi bat](https://web.ub.edu/ca/web/igualtat/bustia-de-violencies-masclistes-i-lgbtiq-fobiques) ere badago. Ikaslea bazara, egokitzapen akademikoak eska ditzakezu.",
    verificar: false
  },
  {
    id: "usav-educacio",
    categoria: "escola-feina",
    nom: "USAV · Indarkeria-egoeran dauden Ikasleei Laguntzeko Unitatea (Departament d'Educació)",
    url: "https://xtec.gencat.cat/ca/alumnat/violencies/usav/",
    descripcio: "Departament d'Educacióko taldea (Generalitateko Hezkuntza Saila), psikologia, pedagogia eta zuzenbideko profesionalekin, indarkeria jasaten duten ikasleentzat, ikastetxearen barruan edo kanpoan. Ikastetxearekin ere harremanetan jartzen da, protokoloak aktiba ditzan. Oso erabilgarria irudiak institutuan zabaltzen ari badira.",
    notes: "Telefonoa: 900 923 098, edo [posta elektronikoa](mailto:usav.educacio@gencat.cat). Astelehenetik ostiralera, 8etatik 18etara, ikasturtean (8etatik 15etara abuztuan eta eskolarik gabeko egunetan).",
    verificar: false
  },
  {
    id: "anar-assetjament-escolar",
    categoria: "escola-feina",
    nom: "Eskola-jazarpenaren aurkako telefonoa (ANAR · Hezkuntza Ministerioa)",
    url: "https://www.anar.org/telefono-chat-del-acoso-escolar/",
    descripcio: "900 018 018 linea, Fundación ANARek Hezkuntza Ministerioaren enkarguz kudeatzen duena. Erabilgarria irudiak eskolan edo institutuan zabaltzen ari badira.",
    notes: "Doakoa, konfidentziala eta anonimoa. 24 orduz, urteko egun guztietan. Ikastetxean jazarpena edo tratu txarrak jasaten edo ikusten dituen edonorentzat.",
    verificar: false
  },
  {
    id: "feina-pendent",
    categoria: "escola-feina",
    nom: "Lanean: laneko sexu-jazarpena (Generalitat, Departament d'Empresa i Treball)",
    url: "https://treball.gencat.cat/ca/informacio/preguntes_i_respostes/discriminacio-assetjament-sexual/",
    descripcio: "Lanean zabaltzen ari bada, jazartzen zaituenaren goragoko arduradunari jakinaraz diezaiokezu. Lan Ikuskaritzari (Inspecció de Treball) ere salatu diezaiokezu; enpresak ezer egiten ez badu, Ikuskaritzak enpresa zigor dezake. Auzitegietara ere jo dezakezu. SOJk doako lehen orientazio juridikoa ematen dizu. Ikuskaritzak ez dio enpresari zure nortasuna jakinarazten (salaketa ezin da anonimoa izan). SIE Digitalak eta SIEek ere lagun zaitzakete.",
    notes: "Ikuskaritzari salatzeko: [nola aurkeztu salaketa](https://treball.gencat.cat/ca/ambits/inspeccio/atencio_ciutadana/denunciar/). Salatzeagatik kaleratzen bazaituzte, 20 egun balioduneko epea duzu kaleratzea aurkaratzeko.",
    verificar: false
  },

  /* ---------- 10. Hezkuntza-materiala ---------- */
  {
    id: "incibe-cas-ia",
    categoria: "educacio",
    nom: "INCIBE: zer egin AAz egindako irudi sexualizatuak zabaltzen badira (benetako kasua)",
    url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad/casos-reales/difusion-en-tiktok-de-imagenes-sexualizadas-con-ia-de-una-menor",
    descripcio: "Adingabe baten benetako kasua (2026ko ekaina), gomendatutako urratsekin, ordenan: poliziari salatu, frogak aldatu gabe gorde, zabaltzen duenarekin harremanik ez izan, plataforman salatu, AEPDri kentzeko eskatu eta 017 zenbakira deitu.",
    notes: "Familientzat eta ikastetxeentzat erabilgarria.",
    verificar: false
  },
  {
    id: "incibe-foto-descontrolada",
    categoria: "educacio",
    nom: "INCIBE: nola jokatu argazki bat kontroletik kanpo geratu denean",
    url: "https://www.incibe.es/menores/blog/como-actuar-cuando-una-foto-se-ha-descontrolado",
    descripcio: "Nerabeentzako eta familientzako artikulua: zer egin argazki intimo bat kontrolik gabe zabaltzen ari denean.",
    notes: "2020koa da, eta sextingari buruz hitz egiten du, ez AAz egindako irudiei buruz.",
    verificar: false
  },
  {
    id: "pantallasamigas",
    categoria: "educacio",
    nom: "PantallasAmigas",
    url: "https://www.pantallasamigas.net/",
    descripcio: "2004tik haur eta nerabeen artean internetaren erabilera seguru eta osasungarria sustatzen duen ekimena, ziberjazarpenari, sextortsioari eta sareko genero-indarkeriari buruzko materialekin.",
    notes: "",
    verificar: false
  },
  {
    id: "save-the-children",
    categoria: "educacio",
    nom: "Save the Children: «Redes que atrapan» txostena (2025)",
    url: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    descripcio: "18 eta 21 urte bitarteko 1.008 gazteri egindako inkesta: **5etik 1ek** dio adingabea zela AAz egindako biluzi-irudi faltsuak sortu zizkiotela, eta adostasunik gabe zabaldu zirela. Erabilgarria gaia klasean edo etxean ateratzeko.",
    notes: "Gaztelaniaz (PDF).",
    verificar: false
  },
  {
    id: "guia-alia-mossos",
    categoria: "educacio",
    nom: "«Violències masclistes digitals: quines són i què hi podem fer?» gida (Indarkeria matxista digitalak: zer dira eta zer egin dezakegu?)",
    url: "https://dsp.interior.gencat.cat/handle/20.500.14007/3392",
    descripcio: "Alia elkarteak Mossos d'Esquadrarekin egindako gida, katalanez (Generalitat, 2020ko abendua).",
    notes: "",
    verificar: true
  },
  {
    id: "fembloc-docs",
    categoria: "educacio",
    nom: "FemBloc: indarkeria matxista digitalei buruzko dokumentazioa",
    url: "https://docs.fembloc.cat",
    descripcio: "Alia, Donestech, Calala eta Universitat de Barcelonak bultzatutako FemBloc proiektu pilotuaren materialak (2022).",
    notes: "FemBlocen arreta-lineak ez du jada funtzionatzen: arreta zuzena jasotzeko, jo SIE Digitalera.",
    verificar: false
  }
];
