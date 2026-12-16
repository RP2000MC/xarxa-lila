/* ==========================================================================
   OHIKO GALDERAK (FAQ)
   Akordeoi gisa agertzen dira (klik egitean zabaltzen dira) orri bakoitzean:
     victimes.html    → grup: "victimes"
     testimonis.html  → grup: "testimonis"
     informacio.html  → grup: "informacio"

   NOLA EDITATU (ez da programatzen jakin behar):
   - Galdera bakoitza { } arteko bloke bat da, lau eremurekin:
       grup:      zein orritan agertzen den. Zehazki "victimes",
                  "testimonis" edo "informacio" izan behar du (azenturik gabe;
                  kodeak dira eta ez dira itzultzen).
       pregunta:  itxita ikusten den testua.
       resposta:  irekitzean ikusten den testua.
       verificar: true  → EGIAZTATU etiketa horia agertzen da (lege-datuak
                          edo iturri ofizialean egiaztatzeke daudenak).
                  false → dagoeneko egiaztatuta dago.
   - Blokeak koma batez bereizten dira. Azken blokeak EZ du komarik amaieran.
   - Testuak komatxo bikoitzen artean doaz "…". Barruan, erabili « »
     aipatzeko, inoiz ez komatxo bikoitz zuzenak. Apostrofoa (') erabil daiteke.
   - Erantzunean hauek erabil ditzakezu:
       **lodia**
       [estekaren testua](https://direccion.es)  edo barne-estekak, adibidez
       [urratsak](victimes.html#pas-3)
       \n\n  → paragrafo berria
       \n- («- » hasten diren lerroak) → zerrenda. Paragrafo osoak zerrenda
              izan behar du, testu arruntik nahastu gabe.
       [EGIAZTATU: …] → horiz markatuta agertzen den leku gordea.
   - Telefonoak ikerketan (2026ko abendua) baieztatuta zeudenean bakarrik
     jarri dira. Berrikusi itzazue argitaratu aurretik.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.faq = [

  /* ---------------------------------------------------------------------
     ZURI GERTATU BAZAIZU (victimes.html)
     --------------------------------------------------------------------- */
  {
    grup: "victimes",
    pregunta: "Jendeak sinetsiko du faltsua dela?",
    resposta: "Oso beldur ulergarria da. Irudi horietako asko oso errealistak dira, eta baliteke norbaitek hasieran zalantza egitea. Baina **ez diozu inori ezer frogatu behar**: garrantzitsuena da zure adostasunik gabe egin eta zabaldu dela.\n\nMundu guztiak faltsua dela jakingo balu ere, umiliazioa eta kaltea berdin-berdin benetakoak izango lirateke. Zerbitzu espezializatuek, hala nola Generalitateko (Kataluniako Gobernua) **SIE Digital** zerbitzuak, AAz egindako irudi faltsuen kasuak artatzen dituzte, hain zuzen ere. Norbaiti kontatu nahi badiozu hitzak bilatu beharrik gabe, [liburuxka](victimes.html#fulleto) lagungarria izan daiteke. Begiratu, halaber, [mito ohikoenak](informacio.html#mites).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Erabat ezabatu daiteke?",
    resposta: "Egia esan, ezin da beti bermatu erabat desagertuko denik. Baina **bai, asko murriztu daiteke zabaltzea**, eta zenbat eta lehenago jardun, orduan eta hobeto. Ezer baino lehen, [gorde frogak](victimes.html#pas-2).\n\n- Salatu plataforma bakoitzean, argitalpenaren «Salatu» aukerarekin.\n- Eskatu Googleri bilaketa-emaitzetan erakusteari uzteko. Horrek ez du ezabatzen dagoen webgunetik, baina askoz zailagoa da aurkitzea.\n- [StopNCII](https://stopncii.org/) (irudian 18 urte edo gehiago bazenituen) edo [Take It Down](https://takeitdown.ncmec.org/) (gutxiago bazenituen) erabiliz, hatz-marka digital bat sortzen da zure gailuan, irudia inori bidali gabe, parte hartzen duten plataformek bloka dezaten. Ez dute funtzionatzen mezularitza zifratuko zerbitzuetan.\n- Adostasunik gabe argitaratutako eduki sexuala premiaz kentzeko eska dezakezu [AEPDren Canal prioritario](https://www.aepd.es/canalprioritario) kanalean (Datuak Babesteko Espainiako Agentziaren lehentasunezko kanala).\n\nXehetasun guztiak [Eskatu kentzeko](victimes.html#pas-3) atalean dituzu.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Xantaia egiten badidate, ordaindu behar dut?",
    resposta: "**Ez.** Ordaintzeak edo eskatzen dizutena bidaltzeak ez du bermatzen geldituko denik, ezta ezer ezabatuko denik ere.\n\n- Ez ordaindu, ez bidali ezer eta ez negoziatu.\n- Ez ezabatu elkarrizketa: atera pantaila-argazkiak profila, data eta ordua ikusten direla, eta gorde estekak.\n- Utzi erantzuteari eta salatu profila plataforman.\n- Salatu Mossos d'Esquadrari (Kataluniako polizia), edozein polizia-etxetan (24 orduz). Lehenago zalantzak badituzu, indarkeria matxistarako duten WhatsAppera idatz dezakezu: **601 00 11 22**.\n\nNorbaiti irudi intimoak (benetakoak edo faltsuak) zabaltzeko mehatxua egitea, dirua edo beste edozer lortzeko, delitua da (normalean mehatxu-delitua, eta batzuetan beste batzuk ere, gertatutakoaren arabera). Laguntza izateko, INCIBEren **017** zenbakira dei dezakezu (doakoa eta konfidentziala, egunero 8etatik 23etara) edo **SIE Digital** zerbitzura (**670 70 70 90**). Hori Kataluniako zerbitzu publikoa da, indarkeria matxista digitalean espezializatua, sextortsioa barne. Orain bertan arriskuan bazaude, deitu **112** zenbakira.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Delitua da? Salatu dezaket nork egin duen jakin gabe?",
    resposta: "Bai, salatu dezakezu. **Ez duzu jakin behar nor izan den**: kontatu dakizun guztia eta eraman gorde dituzun frogak. Ikertzea poliziaren lana da.\n\n2026ko abenduan, Espainian oraindik ez dago deepfake sexualen delitu espezifikorik: delitu hori sortzen zuen erreforma iraungi egin zen Gorteak desegin zirenean. Baina horrek **ez du esan nahi legezkoa denik**. Egitate horiek osotasun moralaren aurkako delitu gisa (tratu degradatzailea) auzipetu dira, eta, biktima adingabea bada, haurren sexu-abusuko material gisa. Mehatxuak, xantaia eta zure irudia duten profil faltsuak ere delitua dira. Gainera, bide zibiletik eska dezakezu zabaltzea geldiaraztea eta kalteengatiko kalte-ordaina.\n\nInformazio gehiago: [legea](informacio.html#llei) eta [nola salatu](victimes.html#pas-4).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Poliziarengana joan behar dut kendu dezaten?",
    resposta: "Ez. **Kentzeko eskatzea eta poliziari salatzea bide bereiziak dira**, eta zuk erabakitzen duzu zer egin eta noiz.\n\nPlataformetan salatzeak, Googleri kentzeko eskatzeak, StopNCII edo Take It Down erabiltzeak eta AEPDren Canal prioritario kanalak ez dute polizia-salaketarik behar. Hori bai, AEPDren kanal horrek ez du hartzen mezularitzan bakarrik (WhatsApp, Telegram), sare sozialetako mezu pribatuetan edo posta elektronikoz zabaltzen dena: kasu horietan, polizia da bidea.\n\nSalatzeak kentzen ere lagun dezake: interneten bidez egindako delituetan, epaile batek edukia behin-behinean kentzeko agin dezake. Begiratu [kentzeko eskatzeko urratsak](victimes.html#pas-3) eta [nola salatu](victimes.html#pas-4).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Eta irudian adingabea banaiz, edo orduan adingabea banintzen?",
    resposta: "Ez da zure errua, eta zuretzat pentsatutako laguntza dago.\n\n- 18 urte baino gutxiago badituzu, doan dei dezakezu Fundación ANAR erakundera (**900 20 20 10**) edo Infància Respon zerbitzura (**116 111**), edozein ordutan.\n- 14 eta 17 urte artean badituzu, zuk zeuk eska dezakezu kentzea [AEPDren Canal prioritario para menores](https://sedeaepd.gob.es/sede-electronica/canal-prioritario-menores) kanalean (adingabeentzako lehentasunezko kanala), ziurtagiri digitalik gabe. Ez du hartzen mezularitzan (WhatsApp, Telegram) edo sare sozialetako mezu pribatuetan zabaltzen dena.\n- Irudia 18 urte baino gutxiago zenituenekoa bada, orain adin nagusikoa izan arren, [Take It Down](https://takeitdown.ncmec.org/) erabil dezakezu, zure gailuan lehendik duzun irudiarekin.\n\nLegeak adingabeen irudi sexual errealistak haurren sexu-abusuko materialtzat hartzen ditu, faltsuak edo AAz eginak izan arren. Horregatik, **ez deskargatu eta ez birbidali, ezta froga gisa ere**: gorde estekak eta irudia zabaltzen duten profilen izenak, eta kontatu konfiantzako heldu bati edo poliziari.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Laguntza eskatzen badut, nire familiak edo institutuak jakingo du?",
    resposta: "Zuk erabakitzen duzu nori kontatu. **SIE Digital**, **017**, **016** edo **900 900 120** bezalako laguntza-zerbitzuak **konfidentzialak** dira, eta, hasteko, informazioa jasotzeko bakarrik dei diezaiekezu.\n\nEspainian saltzen diren mugikor askotan, 016 zenbakira egindako deiak ez dira dei-erregistroan geratzen. Hala ere, begiratu historiala deitu ondoren, eta ezabatu deia agertzen bada. 18 urte baino gutxiago badituzu, Fundación ANAR erakundearen linea (**900 20 20 10**) ere konfidentziala da. Adingabea bazara eta salatuz gero zer gertatuko den kezkatzen bazaitu, galdetu lehenago ANAR erakundean edo 017 zenbakian; 017 zerbitzuak adingabeak eta familiak ere artatzen ditu.\n\nHori esanda, konfiantzako pertsona bati kontatzeak askotan asko laguntzen du: ez duzu dena zuk bakarrik eraman beharrik. Nahi baduzu, [liburuxkak](victimes.html#fulleto) azaltzen lagun zaitzake.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Zenbat kostatuko zait? Abokatua behar dut?",
    resposta: "Laguntza-bide **doako** asko daude:\n\n- 016, 017, 900 900 120 eta ANAR (900 20 20 10) lineak doakoak dira.\n- Delituaren Biktimei Arreta Emateko Bulegoek (Oficinas de Atención a la Víctima del Delito) doan informatzen eta akonpainatzen zaituzte, salatu ez baduzu ere: **900 12 18 84**, astelehenetik ostiralera, 8etatik 22etara.\n- Zure bikoteak edo bikotekide ohiak egin badu, edo emakumea edo adingabea bazara eta gertatutakoa sexu-delitu gisa tratatzen bada (adibidez, irudian adingabe bat agertzen denean), doako laguntza juridikoa jasotzeko eskubidea duzu, zure soldata edozein dela ere, salaketa jartzen duzun unetik. Gainerako kasuetan, zure diru-sarreren araberakoa izan daiteke: bulego horietan esango dizute dagokizun ala ez.\n- StopNCII, Take It Down eta plataformen salaketa-formularioak doakoak dira.\n\nBartzelonan, PIADek (Puntos de Información y Atención a las Mujeres, emakumeentzako informazio- eta arreta-guneak) doako aholkularitza juridikoa eta psikologikoa eskaintzen diete 16 urtetik gorako emakumeei (aurretiko hitzordua **900 922 357** zenbakian).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Eta nire bikoteak edo bikotekide ohiak egin badu?",
    resposta: "Hori ere **indarkeria matxista** da, eta ez duzu zertan jasan. Zu umiliatzeko, kontrolatzeko edo zuri mehatxu egiteko irudi intimoak erabiltzea indarkeria digitala da, eta Kataluniako indarkeria matxistaren legeak berariaz aitortzen du.\n\nIrudia benetakoa bada eta zure bikoteak edo bikotekide ohiak zabaldu badu, zigorra handiagoa da. Bikoteari edo bikotekide ohiari egindako jazarpenak eta mehatxuek ere zigor espezifiko gogorragoak dituzte. Eta doako laguntza juridikoa jasotzeko eskubidea duzu.\n\n**900 900 120** zenbakira (24 orduz, doakoa eta konfidentziala) edo **016** zenbakira dei dezakezu, edo **SIE Digital** zerbitzuarekin harremanetan jarri (**670 70 70 90**). Arriskuan sentitzen bazara, deitu **112** zenbakira. Informazio gehiago: [zergatik den genero-indarkeria](informacio.html#violencia-de-genere).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Errudun sentitzen naiz eta lotsatuta nago. Normala da?",
    resposta: "Bai, oso normala da horrela sentitzea. Baina **ez da zure errua**. Ez da zure errua argazkiak igo izana, norbaitengan konfiantza izana edo hau etorriko zela ez ikustea. Erantzukizuna irudia sortu duenarena eta zabaltzen duenarena da, ez beste inorena.\n\nEz duzu hau bakarrik igaro beharrik. Konfiantzako norbaitekin edo profesionalekin hitz egiteak asko lagun dezake: **SIE Digital** zerbitzuak laguntza psikologikoa eskaintzen du, eta **900 900 120** zenbakian edozein ordutan entzuten zaituzte. Noizbait zeure buruari kalte egiteko pentsamenduak badituzu, deitu **024** zenbakira (doakoa, 24 orduz).\n\nJoan zure erritmoan: begiratu [Hartu arnasa](victimes.html#pas-1) eta [Bilatu laguntza](victimes.html#pas-5).",
    verificar: false
  },

  /* ---------------------------------------------------------------------
     IKUSI EDO JASO BADUZU (testimonis.html)
     --------------------------------------------------------------------- */
  {
    grup: "testimonis",
    pregunta: "Delitua da mugikorrean gordeta bakarrik badut?",
    resposta: "Araberakoa da, eta merezi du kontuz ibiltzea.\n\n- **Irudiko pertsona adingabea bada**, edukitze hutsa delitua izan daiteke, faltsua edo AAz egina izan arren: legeak adingabeen irudi sexual errealistak barne hartzen ditu.\n- **Birbidaltzea** da kalterik handiena egiten duena. 2022az geroztik, Zigor Kodeak (Código Penal) berariaz zigortzen du benetako irudi intimoak jaso eta baimenik gabe birbidaltzen dituena. Irudi faltsuak zabaltzea ere osotasun moralaren aurkako delitu gisa auzipetu daiteke.\n- Pertsona heldua bada, arriskurik handiena da kopia hori berriro zabaltzea.\n\nSeguruena ez gordetzea eta ez birbidaltzea da. Idatzi non ikusi duzun (taldea, profila, nork bidali duen, data), salatu edukia eta, ondoren, ezabatu. Adingabe batena bada, kontatu konfiantzako heldu bati edo poliziari.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "Dagoeneko birbidali dut. Zer egin orain?",
    resposta: "Orain hori geldiarazten lagun dezakezu, eta horrek asko balio du.\n\n- Ez bidali berriro inori.\n- Ezabatu bidali zenituen mezuak, oraindik ahal baduzu.\n- Idatzi bidali diezunei, eta eskatu ezabatzeko eta ez pasatzeko.\n- Salatu edukia plataforman.\n- Biktima ezagutzen baduzu, galdetu nola lagun diezaiokezun.\n\nIrudi intimoak baimenik gabe birbidaltzeak ondorio juridikoak izan ditzake, batez ere pertsona adingabea bada. Kezkatzen bazaitu, doako aholku konfidentziala eska dezakezu **017** zenbakian. Eta adingabea bazara, kontatu konfiantzako heldu bati.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "Biktimari abisatu behar diot?",
    resposta: "Oro har, bai: hobe da hura entzuten duen norbaiten bidez jakitea, ezustean baino. Egin **pribatuan, begirunez eta irudia bidali gabe**. Azaldu non eta noiz ikusi duzun.\n\nEsaiozu ez dela bere errua, sinesten diozula, eta galdetu nola lagun diezaiokezun. Errespetatu erabakitzen duena: berak aukeratzen ditu urratsak. [Liburuxka](testimonis.html#fulleto) edo [biktimentzako urratsak](victimes.html#passos) pasa diezazkiokezu.\n\nOso ondo ezagutzen ez baduzu, agian hobe da haren hurbileko norbaitek egitea.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "Eta klaseko ikaskide bat edo adingabe bat bada?",
    resposta: "Orduan, are kontu handiagoz ibili behar da.\n\n- **Ez gorde eta ez birbidali**, ezta abisatzeko ere: adingabeen irudi sexual errealistak haurren sexu-abusuko materialtzat hartzen dira, faltsuak izan arren.\n- Kontatu konfiantzako heldu bati: familiari, tutoreari, ikastetxeko zuzendaritzari.\n- Salatu edukia plataforman eta, behar izanez gero, poliziari.\n\nAholkua eskatzeko, hor daude **017** zenbakia (adingabeak, familiak eta irakasleak ere artatzen ditu), Fundación ANAR (**900 20 20 10**) eta Infància Respon (**116 111**). Institutu batean gertatzen bada, Generalitateko Departament d'Educació sailak (Kataluniako Hezkuntza Saila) Unitat de Suport a l'Alumnat en situació de Violència du (USAV, indarkeria-egoeran dauden ikasleei laguntzeko unitatea). Harremanetarako: **900 923 098** (astelehenetik ostiralera, 8etatik 18etara, ikasturtean) edo [posta elektronikoa](mailto:usav.educacio@gencat.cat).\n\nAlmendralejoko kasuan (2023), 15 adingabe haur-pornografiaren eta osotasun moralaren aurkako delituen erantzuletzat jo zituzten. Gaur egun ere delitua da hori.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "Taldea kudeatzen duen pertsonak ez du ezabatu nahi. Zer egin?",
    resposta: "Ez duzu hor geratu beharrik. Beste bide batzuk dituzu:\n\n- **Salatu mezua edo taldea plataforman.** WhatsAppen, talde bat salatzen duzunean azken bost mezuak bidaltzen dira, eta taldeko inork ez daki zuk salatu duzula. Telegramen, ukitu edo eduki sakatuta mezua, eta aukeratu «Salatu».\n- Idatzi non agertzen den, edo atera pantaila-argazkiak (taldearen izena, nork bidali duen, data), irudia birbidali gabe. Adingabe batena bada, ez atera irudiaren pantaila-argazkirik.\n- Abisatu biktimari, ezagutzen baduzu, edo konfiantzako heldu bati.\n- Salatu poliziari: AEPDren Canal prioritario kanalak ez du hartzen mezularitzan bakarrik zabaltzen dena.\n\nTaldetik irtetea erabakitzen baduzu, egin hori dena idatzi eta salatu ondoren.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "Modu anonimoan salatu dezaket?",
    resposta: "Neurri batean, bai.\n\n- **Plataformetan**: WhatsAppen, salatzen duzun pertsonak edo taldeak ez du jakiten. X-n, edozein pertsonak sala dezake adostasunik gabeko eduki intimoa, biktima ez bada ere.\n- **AEPDren Canal prioritario kanalean**, edukia argitaratu dela dakien edozein pertsonak eman dezake abisua. Formulario orokorrak zure burua identifikatzeko eskatzen du (ziurtagiri digitalarekin edo paperean); 14 eta 17 urte bitarteko adingabeentzako formularioak ez du ziurtagiri digitalik eskatzen.\n- **Poliziari**: egitate hauek aurrez aurre salatu behar dira, polizia-etxean; sexu-indarkeria edo indarkeria matxista bada, ez da aurretiko hitzordurik behar. Hori egin aurretik zalantzak badituzu, Mossos d'Esquadra poliziaren indarkeria matxistarako WhatsAppera idatz dezakezu (**601 00 11 22**).\n\nAholku konfidentziala ere eska dezakezu **017** zenbakian.",
    verificar: false
  },

  /* ---------------------------------------------------------------------
     ULERTZEKO (informacio.html)
     --------------------------------------------------------------------- */
  {
    grup: "informacio",
    pregunta: "Deepfake-ak beti dira legez kanpokoak?",
    resposta: "Ez guztiak. Deepfake bat AAz manipulatutako edozein irudi, bideo edo audio da, eta erabilera artistikoak edo satirikoak izan ditzake. 2026ko abuztuaren 2tik aurrera, AAri buruzko Europako Erregelamenduak sistema horiek profesionalki erabiltzen dituztenak behartzen ditu edukia deepfake bat dela argi eta garbi abisatzera.\n\n**Ez da legezkoa**, ordea, benetako pertsona baten irudi sexualak haren adostasunik gabe sortzea eta zabaltzea. Espainian oraindik ez dago delitu espezifikorik (delitu hori sortzen zuen erreforma 2026ko urrian iraungi zen), baina osotasun moralaren aurkako delitu gisa auzipetzen da, eta, pertsona adingabea bada, haurren sexu-abusuko material gisa. 2024/1385 Europako Zuzentarauak estatuak behartzen ditu hori delitu gisa zigortzera, beranduenez 2027ko ekainaren 14rako.\n\nFaltsu gisa etiketatzeak **ez du legezko bihurtzen**. Xehetasun gehiago: [legea](informacio.html#llei).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "Zergatik deitzen diozue genero-indarkeria?",
    resposta: "Ia beti emakumeei eta neskei eragiten dielako, eta haiek umiliatzeko, kontrolatzeko edo haiei xantaia egiteko balio duelako.\n\n- Deepfake pornografikoetan agertzen diren pertsonen %99 emakumeak dira (Security Hero, 2023).\n- Internet Watch Foundation-ek 2025ean aztertu zituen AAz sortutako haurren sexu-abusuko irudien %97an neskatoak agertzen ziren (Internet Watch Foundation, 2026).\n- Espainian, salatutako sexu-delitu digitalen biktima diren adingabeen ia 10etik 7 (%68,6) neskak dira (Barne Ministerioaren datuak, Save the Children-ek eta Espainiako Gobernuak aipatuak, 2026).\n\n2020ko erreforma batez geroztik, Kataluniako indarkeria matxistaren legeak indarkeria digitala barne hartzen du, baita eduki intimoa adostasunik gabe zabaltzea ere. Eta 2024/1385 Europako Zuzentarauak EBko herrialdeak behartzen ditu, 2027ko ekainaren 14a baino lehen, delitu gisa zigortzera pertsona baten deepfake sexualak haren adostasunik gabe sortzea edo manipulatzea, eta publiko egitea horrek kalte larria eragin diezaiokeenean. Gehiago: [genero-indarkeria](informacio.html#violencia-de-genere) eta [datuak](informacio.html#dades).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "AA detektagailu batek esan dezake irudi bat faltsua den ala ez?",
    resposta: "**Ez duzu detektagailurik behar laguntza eskatzeko.** Kentzeko bideek benetako irudiak zein faltsuak onartzen dituzte: Googlek aukera espezifiko bat du AAz egindako irudi sexual faltsuak emaitzetatik kentzeko, eta StopNCII zerbitzuak irudi sintetikoak ere onartzen ditu. Benetakoa edo faltsua izan, adostasunik gabe zabaldu bada, kaltea benetakoa da.\n\nEz igo irudia «detektagailuetara» edo web ezezagunetara hori egiaztatzeko: kopia bakoitzak kaltea biderka dezake.\n\n2026tik aurrera, AAri buruzko Europako Erregelamenduak AA sortzailea eskaintzen duten enpresak behartzen ditu sortzen dutena makina batek detekta dezakeen moduan markatzera.\n\nBegiratu [nola ezagutu](informacio.html#reconeixer).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "Zer egin behar dute plataformek legez?",
    resposta: "2024ko otsailaren 17tik, zerbitzu digitalei buruzko Europako legeak (DSA) edukia ostatatzen duten plataformak behartzen ditu:\n\n- edozein pertsonak legez kanpoko edukia salatzeko modu erraz eta elektroniko bat izatera;\n- arduraz eta objektibotasunez erabakitzera, eta salatu duenari zer erabaki duten esatera;\n- barne-erreklamazioko bide bat eskaintzera, ados ez bazaude (hori lineako plataformei aplikatzen zaie, sare sozialei, adibidez);\n- aitortutako «alertatzaile fidagarrien» abisuak lehentasunez izapidetzera.\n\nGainera, Datuak Babesteko Erregelamendu Orokorrak eskubidea ematen dizu zu ezagutzeko moduko irudiak ezabatzeko eskatzeko, baita manipulatutakoak ere, oinarri juridikorik gabe erabiltzen direnean. Plataformak erantzuten ez badizu, Datuak Babesteko Espainiako Agentziari (AEPD) erreklamatu diezaiokezu.",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "AAri buruzko Europako Erregelamenduak debekatzen ditu aplikazio hauek?",
    resposta: "2026ko abenduaren 2tik, neurri handi batean bai. AAri buruzko Europako Erregelamenduaren aldaketa batek («Omnibus digitala» deritzonak) AA sistema jakin batzuk eskaintzea debekatzen du: pertsona identifikagarri baten atal intimoen edo jarduera sexualaren irudi, bideo edo audio errealistak sortzen dituztenak, haren berariazko adostasunik gabe. Debekua horretarako eginda dauden sistemei aplikatzen zaie, edo hori saihesteko babes-neurri egokirik ez dutenei. Halaber, debekatu egiten du edozein AA sistema erabiltzea material mota hori sortzeko, eta haurren sexu-abusuko materiala sortzen duten sistemak ere debekatzen ditu.\n\nGainera, 2026ko abuztuaren 2tik, Erregelamenduak edukia deepfake bat denean abisatzera behartzen du. Baina etiketatzeak ez du legezko bihurtzen: norbaiten biluzi faltsuak haren adostasunik gabe sortzea eta zabaltzea penalki auzipetzen jarraitzen da. Gehiago: [legea](informacio.html#llei).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "Nola egin dezakete prebentzioa ikastetxeek?",
    resposta: "Prebentzioak hobeto funtzionatzen du ezer gertatu aurretik hasten bada:\n\n- **Klasean gai honi buruz argi hitz egitea**: sexu-indarkeria digitala da, benetan kalte egiten du eta delitua izan daiteke. Estatu Batuetan, ia 5 nerabetik 1ek uste zuen legezkoa zela adingabe batek beste pertsona baten biluzi faltsuak egitea (Thorn, 2025).\n- **Hezkuntza afektibo-sexuala, berdintasunerako hezkuntza eta teknologia arduraz erabiltzeko hezkuntza**: epaitegiak Almendralejoko kasuko adingabe erantzuleei ezarri zien prestakuntza da hori.\n- **Lekukoak prestatzea**: ez birbidali, abisatu eta biktimari laguntza eman.\n- **Protokolo argi bat izatea**: nori abisatzen zaion, nola babesten den biktima eta nola gordetzen diren frogak irudia berriro zabaldu gabe.\n\nIrakasleek eta familiek aholkua eska dezakete **017** zenbakian; hezitzaileak ere artatzen ditu. Ideia gehiago: [prebentzioa](informacio.html#prevencio) eta [partekatzeko infografiak](testimonis.html#infografies).",
    verificar: false
  }
];
