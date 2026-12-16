/* ==========================================================================
   LEGE-ESPARRUA («Zer dio legeak» atala, informacio.html-n)
   --------------------------------------------------------------------------
   Arau bakoitza { … } bloke bat da, eta komaz bereizten dira. Eremuak:
     ambit   → zehazki "Espanya", "Catalunya" edo "UE" izan behar du
               (kodeak dira: ez dira itzultzen; orriko zein zerrendatan
               agertzen den erabakitzen dute).
     norma   → legearen edo erregelamenduaren izena.
     article → artikulu zehatza edo artikuluak (hutsik gera daiteke: "").
     resum   → azalpena hitz errazetan. **Lodia** onartzen du,
               [testua](https://…) estekak egiteko, "- " ikurraz hasten
               diren lerroak zerrenda bat egiteko, eta lerro zuri bat (\n\n)
               paragrafo berri bat hasteko.
     estat   → indarrean dagoen, zain dagoen, iraungita dagoen… eta noiztik.
     url     → testu ofizialaren esteka (BOE, Portal Jurídic/DOGC, EUR-Lex…).
     verificar → true = «INDARREKO LEGEAREKIN EGIAZTATU» etiketa erakusten du.
               Jarri lege bat aldatzen bada edo ezin bada baieztatu; hori gabe ez dago etiketarik.
   estat egoerarekin hasten da (Indarrean, Iraungita…) eta
   «Berrikusia: UUUU-HH-EE.» esaldiarekin amaitzen da.
   Datuak 2026-12-15ean berrikusi ziren. Legeak aldatu egiten dira:
   berrikusi maiz (batez ere 2027tik aurrera, Gorte berriek iraungitako
   lege-proiektuak berriro aurkez ditzaketenean).
   Ez erabili komatxo bikoitzik (") testuen barruan: erabili « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.lleis = [

  /* --------------------------- ESPAINIA --------------------------- */
  {
    ambit: "Espanya",
    norma: "Zigor Kodea (Código Penal)",
    article: "197.7 artikulua (irudi intimoak adostasunik gabe zabaltzea)",
    resum: "Zigortu egiten du zure irudi edo bideo intimoak zabaltzen dituena edo beste pertsona batzuei pasatzen dizkiena, baldintza hauetan: irudiak **zure adostasunarekin** lortu ziren espazio pribatu batean, zure baimenik gabe zabaltzen ditu, eta zure intimitatea larriki kaltetzen du. Zigorra: 3 hilabetetik urtebetera arteko espetxealdia, edo 6 eta 12 hilabete arteko isuna. **Irudiak jaso eta birbidaltzen dituenak** ere delitua egiten du (1 eta 3 hilabete arteko isuna). Zigorra handiagoa da egilea zure ezkontidea edo bikotekidea bada edo izan bada (elkarrekin bizi izan ez bazarete ere), biktima adingabea bada edo desgaitasun bat badu, edo diruagatik egiten badu. Auzitara eramateko, biktimak (edo haren legezko ordezkariak) salatu behar du, salbu eta biktima adingabea bada edo babes berezia behar duen desgaitasuna duen pertsona bada, edo pertsona askori eragiten badio (201. artikulua).\n\nArtikulu hau irudi errealetarako pentsatu zen. Deepfake bat ez da zuregandik «lortu»; beraz, ez dago argi artikulu honetan sartzen den. Horregatik erabili ohi da 173.1 artikulua.",
    estat: "Indarrean. 197.7 artikuluaren egungo idazkera 2022ko urriaren 7tik dago indarrean (10/2022 Lege Organikoa, irudiak jaso eta birbidaltzen dituenari buruzko paragrafoa gehitu zuena). Berrikusia: 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a197"
  },
  {
    ambit: "Espanya",
    norma: "Zigor Kodea",
    article: "173.1 artikulua (tratu degradatzailea)",
    resum: "Zigortu egiten du beste pertsona bat modu degradatzailean tratatzen duena eta haren osotasun morala larriki kaltetzen duena: 6 hilabetetik 2 urtera arteko espetxealdia. Espainian ez dago deepfake sexualei buruzko delitu espezifikorik. Horregatik, **hau da biluzi faltsuak sortzen edo zabaltzen dituena auzitara eramateko bide nagusia**. Kasu bakoitzean erabakitzen da artikulu honetan sartzen den ala ez, kaltearen larritasunaren arabera.\n\nAlmendralejoko (Badajoz) kasuan, Badajozko Adingabeen Epaitegiak adostasunezko epaia eman zuen 2024ko ekainaren 20an, 15 adingaberen aurka, osotasun moralaren aurkako 20 delitu eta haur-pornografiako 20 delitu egiteagatik: neska adingabeak biluzik agertzen ziren irudiak manipulatu eta zabaldu zituzten. Neurria urtebeteko zaintzapeko askatasuna izan zen, afektibitate- eta sexu-prestakuntzarekin, bai eta teknologiaren erabilera arduratsuari eta berdintasunari buruzko prestakuntzarekin ere ([CGPJren oharra](https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/Imponen-la-medida-de-libertad-vigilada-durante-un-ano-a-los-15-menores-acusados-de-manipular-y-difundir-imagenes-de-menores-desnudas-en-Badajoz)).",
    estat: "Indarrean. Egungo idazkera 2023ko apirilaren 29tik dago indarrean (4/2023 Lege Organikoa); BOEren testu bateratua 2026ko apirilaren 9an eguneratu zen. Deepfake sexualei buruzko delitu espezifiko bat sortuko zuen proiektua (173 bis artikulua, 121/000052 espedientea) iraungi egin zen Gorteak desegin zirenean (BOCG, 2026ko azaroaren 4a). Berrikusia: 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a173"
  },
  {
    ambit: "Espanya",
    norma: "Zigor Kodea",
    article: "189. artikulua (haurren sexu-abusuko materiala)",
    resum: "Lege-definizioak barne hartzen ditu adingabe bat sexu-jokabide esplizituetan agertzen den **irudi errealistak** edo haren sexu-organoen irudi errealistak, helburu nagusiki sexualekin. Adingabea dirudien norbait agertzen den materiala ere barne hartzen du (salbu eta pertsona horrek benetan 18 urte edo gehiago bazituen irudiak lortu zirenean). Horregatik, adingabeen irudi sexual errealistak, faltsuak edo AArekin eginak izan arren, haurren sexu-abusuko materiala ere badira.\n\nEkoiztea, zabaltzea edo eskaintzea: urtebetetik 5 urtera arteko espetxealdia, eta 5etik 9 urtera arte kasu astunduetan (adibidez, biktimak 16 urte baino gutxiago baditu edo materiala bereziki degradatzailea bada). Norberaren erabilerarako edukitzea, edo internet bidez jakinaren gainean hartara sartzea: 3 hilabetetik urtebetera arteko espetxealdia, edo 6 hilabetetik 2 urtera arteko isuna. Epaileak agindu behar du materiala duten webguneak kentzeko edo blokeatzeko. Iristen bazaizu, **ez gorde eta ez birbidali**: abisatu zuzenean poliziari.",
    estat: "Indarrean (azken aldaketa 8/2021 Lege Organikoak egin zuen, eta 2021eko ekainaren 25etik dago indarrean). Berrikusia: 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a189"
  },
  {
    ambit: "Espanya",
    norma: "Zigor Kodea",
    article: "169. eta 171. artikuluak (mehatxuak eta xantaia)",
    resum: "Norbaiti mehatxu egitea delitua den kalte bat eragingo diola (adibidez, haren intimitatearen, sexu-askatasunaren edo ohorearen aurka), dirua eskatzeko edo beste edozein baldintza ezartzeko: urtebetetik 5 urtera arteko espetxealdia erasotzaileak nahi duena lortzen badu, eta 6 hilabetetik 3 urtera lortzen ez badu. Mehatxua idatziz, telefonoz edo edozein komunikabideren bidez egiten bada, zigorra goiko erdian ezartzen da. Dirua eskatzea, publikoak ez diren eta zure ospea kalte dezaketen bizitza pribatuko gertaerak ezagutaraziko dituela mehatxu eginez (171.2 artikulua): 2tik 4 urtera eskatzen dizutenaren zati bat edo guztia ematen baduzu, eta 4 hilabetetik 2 urtera ematen ez baduzu.\n\nHori gertatzen da sextortsioan: **ez ordaindu eta ez bidali ezer**, gorde frogak eta salatu. Zein artikulu aplikatzen den gertaeren araberakoa da, eta poliziak, fiskaltzak edo abokatu batek baloratzen dute.",
    estat: "Indarrean (169. artikulua ez da aldatu 1996tik; 171. artikulua azkenekoz 1/2015 Lege Organikoak aldatu zuen, eta 2015eko uztailaren 1etik dago indarrean). Berrikusia: 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a169"
  },
  {
    ambit: "Espanya",
    norma: "Zigor Kodea",
    article: "172 ter artikulua (jazarpena eta profil faltsuak)",
    resum: "Zigortu egiten du pertsona bat modu tematian eta errepikatuan jazartzen duena (hura zelatatuz edo jarraituz, edozein bidetatik edo beste pertsona batzuen bitartez harekin harremanetan jarriz, haren datuak gaizki erabiliz…) eta haren eguneroko bizitza aldatzen duena: 3 hilabetetik 2 urtera arteko espetxealdia, edo 6 eta 24 hilabete arteko isuna (6 hilabetetik 2 urtera arteko espetxealdia, biktima bereziki zaurgarria bada). Biktima egilearen bikotekidea edo bikotekide ohia bada (elkarrekin bizi izan ez badira ere), senide hurbila bada edo 173.2 artikuluak babestutako beste pertsona bat bada: urtebetetik 2 urtera arteko espetxealdia, edo komunitatearen aldeko 60 eta 120 egun arteko lanak.\n\n5. apartatuak zigortu egiten du **zure irudia baimenik gabe erabiltzen duena iragarki edo profil faltsuak sortzeko** sare sozialetan, kontaktu-webguneetan edo edozein bitarteko publikotan, eta horrela jazarpena edo umiliazioa eragiten dizuna: 3 hilabetetik urtebetera arteko espetxealdia, edo 6 eta 12 hilabete arteko isuna, goiko erdian biktima adingabea bada edo desgaitasun bat badu. Gertaera horiek biktimak (edo haren legezko ordezkariak) salatzen baditu bakarrik eraman daitezke auzitara. Legeak salbuespen bakarra egiten du: jazarpena, biktima bikotekidea, bikotekide ohia edo 173.2 artikuluak babestutako beste pertsona bat denean. Horregatik, profil faltsuak badira, salatu beti.",
    estat: "Indarrean. Egungo idazkera 2023ko martxoaren 2tik dago indarrean (1/2023 Lege Organikoa); 5. apartatua 10/2022 Lege Organikoak gehitu zuen. Berrikusia: 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a172ter"
  },
  {
    ambit: "Espanya",
    norma: "Zigor Kodea",
    article: "208., 209. eta 215. artikuluak (irainak)",
    resum: "Pertsona baten duintasunari egindako laido larriak, haren ospea edo autoestimua kaltetzen dituztenak, irain-delitua izan daitezke: 6 eta 14 hilabete arteko isuna publikoki egiten badira, eta 3 eta 7 hilabete artekoa, ez badira publikoki egiten. Irain larriak bakarrik dira delitu; norbaiti gertaera faltsuak egoztea larria da egileak badaki faltsuak direla edo egiarekiko mespretxu ausartez jokatzen duenean (208. artikulua). Iraindutako pertsonak kereila aurkezten badu bakarrik eraman daiteke auzitara, eta egilea barkatzen badu, prozesua amaitu egiten da, salbu eta biktima adingabea bada edo babes berezia behar duen desgaitasuna duen pertsona bada (orduan barkamenak ez du prozesua amaitzen; Zigor Kodearen 130.1.5 artikulua). Biluzi faltsuen kasuan, bide nagusia osotasun moralaren aurkako delitua izan ohi da (173.1 artikulua), larriagoa baita.",
    estat: "Indarrean (209. artikulua ez da aldatu 1996tik; 208. artikulua azkenekoz 1/2015 Lege Organikoak aldatu zuen, eta 215. artikulua 8/2021 Lege Organikoak, 2021eko ekainaren 25etik indarrean dagoenak). Berrikusia: 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a208"
  },
  {
    ambit: "Espanya",
    norma: "10/2022 Lege Organikoa, sexu-askatasunaren berme osoari buruzkoa",
    article: "3., 10. eta 50. artikuluak, eta 1. eta 4. azken xedapenak",
    resum: "Berariaz aitortzen du **ingurune digitaleko sexu-indarkeria**. Horren barruan daude sexu-indarkeriako ekintzak zabaltzea, adostasunik gabeko pornografia, haur-pornografia eta bitarteko teknologikoen bidezko sexu-estortsioa. Datuak Babesteko Espainiako Agentziari (AEPD) betebehar hau ezartzen dio: datu pertsonalen babeserako eskubidea larriki kaltetzen duten interneteko eduki ilegalak salatzeko kanal irisgarri eta seguru bat bermatzea (10.3 eta 50.4 artikuluak). AEPDk [Canal prioritario](https://www.aepd.es/canalprioritario) (lehentasunezko kanala) kudeatzen du: bertan, adostasunik gabe argitaratutako eduki sexual edo bortitza presaz kentzeko eska dezakezu.\n\nInternet, telefono edo beste teknologia batzuen bidez egindako delituak ikertzean, epaileak lehen eginbideetatik bertan agin dezake, ofizioz edo alderdi batek eskatuta, **eduki ilegalak behin-behinean kentzea**, edukiak eskaintzen dituzten zerbitzuak behin-behinean etetea edo, atzerrian badaude, behin-behinean blokeatzea (Prozedura Kriminalaren Legearen 13. artikulua, 1. azken xedapenak gehitua). Gainera, Zigor Kodea aldatu zuen (197.7 eta 172 ter.5 artikuluak).",
    estat: "2022ko urriaren 7tik indarrean (testu bateratua azkenekoz 2024ko abuztuaren 2an eguneratu zen; hemen aipatutako xedapenak ez dira aldatu). Berrikusia: 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-14630"
  },
  {
    ambit: "Espanya",
    norma: "Adingabeak ingurune digitaletan babesteko Lege Organikoaren Proiektua",
    article: "Zigor Kodearen 173 bis artikulua (proposatua, EZ onartua)",
    resum: "Gobernuak 2025eko martxoaren 27an aurkeztu zuen Kongresuan (121/000052 espedientea). **Deepfake sexualei buruzko delitu espezifiko bat** sortu nahi zuen. Gobernuaren jatorrizko testuaren arabera (BOCG, 2025eko apirilaren 11), zigortu egingo zuen ukitutako pertsonaren baimenik gabe eta haren osotasun morala kaltetzeko asmoz haren gorputzaren irudiak edo haren ahotsaren audioak zabaltzen, erakusten edo lagatzen dituena, baldin eta AArekin edo beste teknologia batekin sortu, aldatu edo birsortu badira errealak irudi dezaten, eta egoera sexualak edo larriki iraingarriak simulatzen badituzte: urtebetetik 2 urtera arteko espetxealdia (urtebete eta 6 hilabetetik 2 urtera, biktima adingabea bada edo babes berezia behar duen desgaitasuna duen pertsona bada), goiko erdian internet edo komunikabide baten bidez zabaltzen bada, pertsona askorengana iristeko moduan. Epaileek edukia kentzeko edo blokeatzeko agindu beharko zuten. Kongresuko batzordeak ez zuen proiektuari buruzko txostena amaitzera iritsi.\n\n**Ez zen onartu**, eta 173 bis artikulua ez dago Zigor Kodean. Bitartean, gertaera horiek lehendik dauden delituekin eraman ohi dira auzitara, batez ere tratu degradatzailearen delituarekin (173.1 artikulua, 6 hilabetetik 2 urtera arteko espetxealdia). Delitu hori «dagoeneko onartuta» dagoela irakurtzen baduzu, informazioa okerra edo zaharra da.",
    estat: "2026ko urriaren 6an iraungi zen, onartu gabe, Gorteak desegin zirelako (806/2026 Errege Dekretua, 2026ko urriaren 6ko BOE); iraungitzea BOCGn argitaratu zen (D seriea, 610. zk.) 2026ko azaroaren 4an. Ez zen legegintzaldi berrira eraman; legegintzaldi horretako Gorteak 2026ko abenduaren 23an eratzen dira: aurrera ateratzeko, berriro aurkeztu beharko litzateke. Berrikusia: 2026-12-15.",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000052"
  },
  {
    ambit: "Espanya",
    norma: "1/1982 Lege Organikoa, ohorerako, norberaren eta familiaren intimitaterako eta norberaren irudirako eskubidearen babes zibilari buruzkoa",
    article: "7. eta 9. artikuluak",
    resum: "Bide penalaz gain, **bide zibiletik** ere erreklama dezakezu zure ohorean, intimitatean edo irudian egindako bidegabeko esku-sartzeen aurka. Epaileak agin dezake esku-sartzea geldiaraztea eta berriak saihestea, eta **kalte-ordaina** eman diezazuke, kalte moralagatik ere bai. Kaltea badagoela jotzen da, esku-sartzea frogatuta geratu bezain laster (9.3 artikulua). 4 urte dituzu demanda aurkezteko, aurkez zenezakeen unetik kontatuta; iraungitze-epea da (zorrotza).\n\nLegeak ez du AAri buruzko arau espezifikorik. 2026ko uztailean lege hau ordezteko lege berri bat aurkeztu zen (121/000103 espedientea). Lege berri horrek bidegabeko esku-sartzetzat hartuko zuen pertsona baten irudia edo ahotsa erabiltzea edo zabaltzea, oso erreala irudi dezan teknologikoki sortua, simulatua edo manipulatua bada. Baina ez zen onartu.",
    estat: "Indarrean (7. eta 9. artikuluak egungo idazkeran daude 2010eko abenduaren 23tik). 2026ko uztailean lege hau ordezteko aurkeztutako lege berria (121/000103 espedientea), teknologikoki manipulatutako irudiak eta ahotsak barne hartzen zituena, 2026ko urriaren 6an iraungi zen, onartu gabe, Gorteak 2026ko azaroaren 29ko hauteskunde orokorretarako desegin zirenean (806/2026 Errege Dekretua). Berrikusia: 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196"
  },

  /* --------------------------- KATALUNIA -------------------------- */
  {
    ambit: "Catalunya",
    norma: "5/2008 Legea, emakumeek indarkeria matxista desagerrarazteko duten eskubideari buruzkoa (17/2020 Legeak aldatua)",
    article: "4.2.f eta 5. artikuluak (bosgarren eremua: digitala); baita 2. artikulua eta hamahirugarren xedapen gehigarria ere",
    resum: "2020ko erreformaz geroztik, Kataluniako legeak **indarkeria digitala** indarkeria matxistaren forma bat dela aitortzen du: sareko indarkeria matxistako eta misoginiako ekintzak, teknologien bidez (sare sozialak, webguneak, foroak, posta elektronikoa, mezularitza…) egiten, bultzatzen, areagotzen edo larriagotzen direnak, eta emakumeen duintasunari eta eskubideei eragiten dietenak. Berariaz barne hartzen ditu ziberjazarpena, nortasuna ordeztea, **informazio pertsonala edo eduki intimoak adostasunik gabe zabaltzea** eta bide digitalen bidezko sexu-xantaia.\n\nEz da lege penala: bermatzen du indarkeria digitala jasaten duten eta Katalunian bizi edo lan egiten duten emakumeek (baita neskek, nerabeek eta emakume transek ere), edozein dela ere haien nazionalitatea edo egoera administratiboa, indarkeria matxistaren aurkako Kataluniako zerbitzu-sare publiko eta doakoaren arreta, aholkularitza eta suspertzea eskura izatea (2. artikulua; atzerritarrei buruzko legea eta zerbitzu bakoitzaren baldintzak ere aplikatzen dira). 2020an gehitutako xedapen gehigarri batek (hamahirugarrenak) Generalitateko Gobernuari agintzen dio, Kataluniako Ikus-entzunezkoen Kontseiluarekin (CAC) batera, interneteko bitartekaritza-plataforma nagusiekin akordio bat bultzatzeko, indarkeria matxista digitaleko edukiak salatu eta kentzeko bide azkar eta presazkoak sortzeko eta biktimak azkar babesteko.",
    estat: "Indarrean. Indarkeria digitala (4.2.f eta 5. artikuluak) abenduaren 22ko 17/2020 Legearekin gehitu zen (DOGC, 8303. zk., 2020ko abenduaren 24koa), eta 2021eko urtarrilaren 13tik dago indarrean. STC 44/2024 epaian, Konstituzio Auzitegiak 4. artikuluko indarkeria-formen aurkako errekurtsoa ezetsi zuen, digitala barne, eta gogorarazi zuen forma horiek ez dutela delitu sortzen; beste xedapen bat bakarrik baliogabetu zuen, alderdi politikoei buruzkoa. Portal Jurídic-en arabera, geroagoko inongo legek ez ditu 4. edo 5. artikuluak aldatu. Berrikusia: 2026-12-15.",
    url: "https://portaljuridic.gencat.cat/eli/es-ct/l/2008/04/24/5"
  },

  /* ----------------------- EUROPAR BATASUNA ----------------------- */
  {
    ambit: "UE",
    norma: "Datuak Babesteko Erregelamendu Orokorra ((EB) 2016/679 Erregelamendua, DBEO)",
    article: "17. artikulua (ezabatzeko eskubidea)",
    resum: "Zure datuen tratamenduaren arduradunari (datuak zertarako eta nola tratatzen diren erabakitzen duenari: webgune bati, sare sozial bati, bilatzaile bati…) eska diezaiokezu **datuak ezabatzeko, bidegabeko atzerapenik gabe**, besteak beste, datuak legez kontra tratatzen direnean, edo zuk adostasuna kendu duzunean eta haiek tratatzeko beste lege-oinarririk ez dagoenean (17.1 artikulua). Zu ezagutzeko moduko irudi bat datu pertsonala da (4.1 artikulua), manipulatuta egon arren. Datuak publiko egin bazituen, neurri arrazoizkoak hartu behar ditu, eskuragarri dagoen teknologia eta kostua kontuan hartuta, beste arduradun batzuei jakinarazteko datu horietarako estekak eta haien kopiak ezabatzeko eskatu duzula (17.2 artikulua).\n\nEskubide horrek salbuespenak ditu (17.3 artikulua), adibidez, datuak gordetzea beharrezkoa denean adierazpen- eta informazio-askatasunerako, lege-betebehar bat betetzeko edo erreklamazioak formulatu, gauzatu edo defendatzeko. Bidegabeko atzerapenik gabe erantzun behar dizute, eta gehienez hilabeteko epean; epea beste bi hilabetez luza daiteke, eskaeren konplexutasunagatik edo kopuruagatik beharrezkoa bada, baina lehen hilabetearen barruan esan behar dizute (12.3 artikulua). Erantzuten ez badizute, edo uko egiten badiote, erreklamazioa egin diezaiokezu Datuak Babesteko Espainiako Agentziari (AEPD) (77. artikulua).",
    estat: "2018ko maiatzaren 25etik aurrera aplikagarria (99.2 artikulua). 17. artikulua ez da inoiz aldatu. Berrikusia: 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
  },
  {
    ambit: "UE",
    norma: "Zerbitzu Digitalei buruzko Erregelamendua ((EB) 2022/2065 Erregelamendua, DSA)",
    article: "16. artikulua (jakinarazpena eta ekintza), 20. artikulua (barne-erreklamazioak) eta 22. artikulua (alertatzaile fidagarriak)",
    resum: "Sare sozialek eta gainerako ostatatze-zerbitzuek edozein pertsonari eskaini behar diote **ilegaltzat jotzen duen edukia salatzeko modu elektroniko eta erraz bat** (16. artikulua). Salaketa on batek azaltzen du zergatik den edukia ilegala, URL zehatza edo URL zehatzak ematen ditu, eta zure izena, zure posta elektronikoa eta zehatza eta osoa dela uste duzula dioen adierazpen bat jasotzen ditu; izena eta posta ez dira behar haurren sexu-abusuko materiala bada. Zure salaketa nahikoa zehatza eta oinarritua bada hornitzaile arduratsu batek azterketa juridiko zehatzik gabe edukia ilegala dela ikus dezan, hornitzaileak horren berri duela jotzen da, eta hortik aurrera ostatatze-zerbitzu gisa duen lege-babesa galtzen du, edukia kentzeko edo hartarako sarbidea blokeatzeko azkar jokatzen ez badu (16.3 eta 6. artikuluak). Jasotzea baieztatu behar dizu (zure harremanetarako datuak eman badituzu), garaiz eta modu arduratsu, ez-arbitrario eta objektiboan erabaki behar du, eta zer erabaki duen eta nola errekurri dezakezun esan behar dizu.\n\nSareko plataformek haien erabakiaren aurka bide elektronikoz eta doan erreklamatzeko aukera eman behar dizute, barne-erreklamazioen sistema baten bidez, erabakiaren ondorengo sei hilabetean gutxienez (20. artikulua). Halaber, lehentasuna eman behar diete beren espezialitate-eremuan jarduten duten **alertatzaile fidagarrien** (ingelesez, trusted flaggers) salaketei, eta bidegabeko atzerapenik gabe ebatzi behar dituzte (22. artikulua); alertatzaile fidagarriak erakundeak dira, eta haien herrialdeko zerbitzu digitalen koordinatzaileak aitortu die izaera hori. 20. eta 22. artikuluak ez zaizkie aplikatzen mikroenpresak edo enpresa txikiak diren sareko plataformei, salbu eta oso tamaina handiko sareko plataforma izendatu badituzte (19. artikulua).",
    estat: "2024ko otsailaren 17tik aurrera bitartekaritza-zerbitzu guztiei aplikagarria (93.2 artikulua); lehenago izendatutako oso tamaina handiko plataformek lehenago aplikatu behar izan zuten (92. artikulua). Ez da aldatu. Berrikusia: 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj"
  },
  {
    ambit: "UE",
    norma: "(EB) 2024/1385 Zuzentaraua, emakumeen aurkako indarkeriari eta etxeko indarkeriari aurre egiteari buruzkoa",
    article: "5. artikulua (material intimoa edo manipulatua adostasunik gabe zabaltzea)",
    resum: "EBko herrialde guztiak behartzen ditu jokabide hauek penalki zigortzera, nahita egiten direnean:\n\n- pertsona baten sexu-jarduera esplizituen edo gorputz-atal intimoen irudiak edo bideoak publikoaren eskura jartzea, bitarteko digitalen bidez eta adostasunik gabe;\n- **materiala sortzea, manipulatzea edo aldatzea, pertsona batek sexu-jarduera esplizituak egiten dituela irudi dezan (deepfake sexualak)**, eta publikoaren eskura jartzea haren adostasunik gabe;\n- bi gauza horietako edozein egiteko mehatxu egitea, norbait zerbait egitera, onartzera edo egiteari uztera behartzeko.\n\nLehen bi kasuetan, jokabideak biktimari kalte larria eragiteko modukoa izan behar du. Gehieneko zigorrak gutxienez urtebeteko espetxealdia izan behar du, eta agintariek plataformei material hori kentzeko agindu ahal izan behar diete.",
    estat: "2024ko ekainaren 13tik indarrean. Lekualdatze-epea: 2027ko ekainaren 14a. 2026ko abenduaren 15ean, Espainiak oraindik ez du sortu 5. artikuluak eskatzen duen delitu espezifikoa (BOEn ez dago lekualdatze-legerik, eta Espainiak ez dio EBri lekualdatze-neurri nazionalik jakinarazi). Berrikusia: 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/dir/2024/1385/oj"
  },
  {
    ambit: "UE",
    norma: "Adimen Artifizialari buruzko Erregelamendua ((EB) 2024/1689 Erregelamendua, AI Act)",
    article: "50. artikulua (gardentasuna eta deepfake-ak)",
    resum: "AA sistemak modu profesionalean erabiltzen dituenak deepfake diren irudiak, audioak edo bideoak sortzeko edo manipulatzeko, **argi abisatu behar du** edukia artifiziala dela, beranduenez lehen aldiz erakusten denean. AA sortzailearen hornitzaileek sortzen dutena markatu behar dute, automatikoki detektatu ahal izateko. Isunak 15 milioi eurora edo urteko mundu-mailako fakturazioaren %3ra irits daitezke, bi zifretatik handiena (ETEentzat eta kapitalizazio ertaineko enpresa txikientzat, txikiena).\n\nEtiketatzeko betebeharra da, ez debekua: **etiketa bat jartzeak ez du legezko bihurtzen adostasunik gabeko deepfake sexual bat**, delitua izaten jarraitzen baitu. Abisatzeko betebeharrak ez dio eragiten erabilera guztiz pertsonalari. Erregelamendu hau garatu behar zuen Espainiako legea (121/000096 espedientea) 2026ko urriaren 6an iraungi zen; beraz, Europako erregelamendua zuzenean aplikatzen da.",
    estat: "2026ko abuztuaren 2tik aurrera aplikagarria (50. artikulua). Data hori baino lehen merkaturatutako AA sortzaileko sistemen hornitzaileek 2026ko abenduaren 2ra arteko epea zuten makinek irakur dezaketen markaketa betetzeko (50.2 artikulua); trantsizio-aldi hori amaitu da dagoeneko. Deepfake-ei buruz abisatzeko betebeharra (50.4 artikulua) ez zen atzeratu. Berrikusia: 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
  },
  {
    ambit: "UE",
    norma: "(EB) 2026/1744 Erregelamendua (AAri buruzko Omnibus digitala), AAri buruzko Erregelamendua aldatzen duena",
    article: "AAri buruzko Erregelamenduaren 5(1) artikuluaren ba) eta bb) letrak, eta 5(1a) eta (1b) artikuluak (debekatutako praktika berriak)",
    resum: "Debekatu egiten du AA sistemak merkaturatzea edo zerbitzuan jartzea (saltzea edo eskaintzea, doan bada ere), baldin eta **pertsona identifikagarri baten gorputz-atal intimoen irudi, bideo edo audio errealistak, edo pertsona hori sexu-jardueretan agertzen den irudi, bideo edo audio errealistak, haren berariazko adostasunik gabe** sortzen edo manipulatzen badituzte. Horretarako egindako sistemak sartzen dira, bai eta horretarako erraz erabil daitezkeenak ere, babes egokirik ez dutelako. Halaber, debekatu egiten die hedapenaren arduradunei (AA erabiltzen duten pertsona edo erakundeei, jarduera guztiz pertsonal eta ez-profesional batean izan ezik, AAri buruzko Erregelamenduak definitzen dituen moduan) edozein AA sistema erabiltzea material hori sortzeko. Definizio horien arabera, erabilera guztiz pertsonala AAri buruzko Erregelamendutik kanpo geratzen da, baina material hori sortzea edo zabaltzea delitua izan daiteke, hala ere, zuzenbide penalaren arabera. Gainera, debekatu egiten ditu haurren sexu-abusuko materiala sortzen duten AA sistemak. 50. artikuluan ez bezala, hemen ez da nahikoa etiketatzea: praktika hauek debekatuta daude. Isunak 35 milioi eurora edo urteko mundu-mailako fakturazioaren %7ra irits daitezke, bi zifretatik handiena (ETEentzat, txikiena).",
    estat: "2026ko uztailaren 27tik indarrean (EBko Aldizkari Ofizialean argitaratua, DO L 2026/1744, 2026ko uztailaren 24an). Debeku berriak 2026ko abenduaren 2tik aurrera aplikatzen dira. Berrikusia: 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
    verificar: false
  }
];
