/* ==========================================================================
   MARC LEGAL (secció «La llei», a informacio.html)
   --------------------------------------------------------------------------
   Cada norma és un bloc { … } separat per comes. Camps:
     ambit   → ha de ser exactament "Espanya", "Catalunya" o "UE"
               (decideix a quina llista de la pàgina surt).
     norma   → nom de la llei o reglament.
     article → article o articles concrets (pot quedar buit: "").
     resum   → explicació en paraules planeres. Admet **negreta**,
               [text](https://…) per a enllaços, línies que comencen
               per "- " per fer una llista i una línia en blanc (\n\n)
               per començar un paràgraf nou.
     estat   → si està en vigor, pendent, caducada… i des de quan.
     url     → enllaç al text oficial (BOE, Portal Jurídic/DOGC, EUR-Lex…).
     verificar → true = mostra l'etiqueta «VERIFICAR AMB LA LLEI VIGENT».
               Posa-ho si una llei canvia o no es pot confirmar; sense això no hi ha etiqueta.
   estat comença per l'estat (Vigent, Caducat…) i acaba amb
   «Revisat el AAAA-MM-DD.»
   Dades revisades el 2026-12-15. Les lleis canvien: reviseu-les sovint
   (sobretot a partir del 2027, quan les noves Corts poden tornar a
   presentar els projectes de llei que van caducar).
   No feu servir cometes dobles (") dins dels textos: feu servir « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.lleis = [

  /* ---------------------------- ESPANYA ---------------------------- */
  {
    ambit: "Espanya",
    norma: "Codi Penal",
    article: "Art. 197.7 (difusió d'imatges íntimes sense consentiment)",
    resum: "Castiga qui difon o passa a altres persones imatges o vídeos íntims teus que s'havien obtingut **amb el teu consentiment** en un espai privat, si ho fa sense la teva autorització i et perjudica greument la intimitat: de 3 mesos a 1 any de presó o multa de 6 a 12 mesos. **Qui els rep i els reenvia** també comet delicte (multa d'1 a 3 mesos), i la pena puja si l'autor és o ha estat el teu cònjuge o la teva parella (encara que no hàgiu conviscut), si la víctima és menor o té una discapacitat, o si ho fa per diners. Per perseguir-ho cal que la víctima (o el seu representant legal) ho denunciï, excepte si és menor o una persona amb discapacitat que necessita una protecció especial, o si afecta moltes persones (art. 201).\n\nAquest article es va pensar per a imatges reals. Un deepfake no s'ha «obtingut» de tu, així que no és segur que hi encaixi, i per això se sol fer servir l'article 173.1.",
    estat: "Vigent. Redacció actual de l'art. 197.7 des del 7 d'octubre de 2022 (LO 10/2022, que hi va afegir el paràgraf sobre qui rep les imatges i les reenvia). Revisat el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a197"
  },
  {
    ambit: "Espanya",
    norma: "Codi Penal",
    article: "Art. 173.1 (tracte degradant)",
    resum: "Castiga qui tracta una altra persona de manera degradant i li danya greument la integritat moral: de 6 mesos a 2 anys de presó. Com que a Espanya no hi ha cap delicte específic de deepfakes sexuals, **és la via principal per perseguir qui crea o difon falsos nus**; si un cas hi encaixa es decideix cas per cas, segons la gravetat del dany.\n\nEn el cas d'Almendralejo (Badajoz), el Jutjat de Menors de Badajoz va dictar el 20 de juny de 2024 una sentència de conformitat contra 15 menors per 20 delictes contra la integritat moral i 20 de pornografia infantil, per haver manipulat i difós imatges de noies menors despullades. La mesura va ser un any de llibertat vigilada amb formació afectivosexual, en ús responsable de la tecnologia i en igualtat ([nota del CGPJ](https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/Imponen-la-medida-de-libertad-vigilada-durante-un-ano-a-los-15-menores-acusados-de-manipular-y-difundir-imagenes-de-menores-desnudas-en-Badajoz)).",
    estat: "Vigent. Redacció actual des del 29 d'abril de 2023 (LO 4/2023); text consolidat del BOE actualitzat el 9 d'abril de 2026. El projecte que hauria creat un delicte específic de deepfakes sexuals (art. 173 bis, expedient 121/000052) va caducar amb la dissolució de les Corts (BOCG, 4 de novembre de 2026). Revisat el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a173"
  },
  {
    ambit: "Espanya",
    norma: "Codi Penal",
    article: "Art. 189 (material d'abús sexual infantil)",
    resum: "La definició legal inclou les **imatges realistes** d'una persona menor en conductes sexuals explícites o dels seus òrgans sexuals amb finalitats principalment sexuals, i també el material en què surt algú que sembla menor (llevat que aquella persona tingués en realitat 18 anys o més quan es van obtenir les imatges). Per això, les imatges sexuals realistes de menors, encara que siguin falses o fetes amb IA, també són material d'abús sexual infantil.\n\nProduir-ne, difondre'n o oferir-ne: d'1 a 5 anys de presó, i de 5 a 9 en casos agreujats (per exemple, si la víctima té menys de 16 anys o el material és especialment degradant). Tenir-ne per a ús propi, o accedir-hi a consciència per internet: de 3 mesos a 1 any de presó o multa de 6 mesos a 2 anys. El jutge ha d'ordenar que es retirin o es bloquegin les webs que en continguin. Si te n'arriba, **no el guardis ni el reenviïs**: avisa directament la policia.",
    estat: "Vigent (última modificació per la LO 8/2021, vigent des del 25 de juny de 2021). Revisat el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a189"
  },
  {
    ambit: "Espanya",
    norma: "Codi Penal",
    article: "Arts. 169 i 171 (amenaces i xantatge)",
    resum: "Amenaçar algú amb fer-li un mal que sigui delicte (per exemple, contra la seva intimitat, la seva llibertat sexual o el seu honor) per exigir-li diners o imposar-li qualsevol altra condició: d'1 a 5 anys de presó si l'agressor aconsegueix el que vol i de 6 mesos a 3 anys si no; si l'amenaça es fa per escrit, per telèfon o per qualsevol mitjà de comunicació, la pena va a la meitat superior. Exigir diners amenaçant de revelar fets de la vida privada que no són públics i poden perjudicar la teva reputació (art. 171.2): de 2 a 4 anys si lliures tot o part del que et demanen i de 4 mesos a 2 anys si no.\n\nÉs el que passa en la sextorsió: **no paguis ni enviïs res**, guarda les proves i denuncia-ho. Quin article s'aplica depèn dels fets, i ho valoren la policia, la fiscalia o una advocada.",
    estat: "Vigent (l'art. 169 no ha canviat des de 1996; l'art. 171 es va modificar per última vegada amb la LO 1/2015, vigent des de l'1 de juliol de 2015). Revisat el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a169"
  },
  {
    ambit: "Espanya",
    norma: "Codi Penal",
    article: "Art. 172 ter (assetjament i perfils falsos)",
    resum: "Castiga qui assetja una persona de manera insistent i reiterada (vigilant-la o seguint-la, contactant-hi per qualsevol mitjà o a través d'altres persones, fent un mal ús de les seves dades…) i li altera la vida diària: de 3 mesos a 2 anys de presó o multa de 6 a 24 mesos (de 6 mesos a 2 anys de presó si la víctima és especialment vulnerable). Si la víctima és la parella o exparella de l'autor (encara que no hagin conviscut), un familiar proper o una altra persona protegida per l'art. 173.2: d'1 a 2 anys de presó o de 60 a 120 dies de treballs en benefici de la comunitat.\n\nL'apartat 5 castiga qui **fa servir la teva imatge sense permís per crear anuncis o perfils falsos** a xarxes socials, webs de contactes o qualsevol mitjà públic i et causa assetjament o humiliació: de 3 mesos a 1 any de presó o multa de 6 a 12 mesos, en la meitat superior si la víctima és menor o té una discapacitat. Aquests fets només es poden perseguir si la víctima (o el seu representant legal) els denuncia. La llei fa una sola excepció: l'assetjament quan la víctima és la parella, l'exparella o una altra persona protegida per l'art. 173.2. Per això, si es tracta de perfils falsos, denuncia-ho sempre.",
    estat: "Vigent. Redacció actual des del 2 de març de 2023 (LO 1/2023); l'apartat 5 el va afegir la LO 10/2022. Revisat el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a172ter"
  },
  {
    ambit: "Espanya",
    norma: "Codi Penal",
    article: "Arts. 208, 209 i 215 (injúries)",
    resum: "Les ofenses greus a la dignitat d'una persona que en perjudiquen la reputació o l'autoestima poden ser delicte d'injúries: multa de 6 a 14 mesos si es fan públicament i de 3 a 7 mesos si no. Només són delicte les injúries greus; acusar algú de fets falsos és greu quan l'autor sap que són falsos o actua amb menyspreu temerari per la veritat (art. 208). Només es pot perseguir si la persona ofesa presenta una querella, i si perdona l'autor, el procés s'acaba, excepte quan la víctima és menor o una persona amb discapacitat que necessita una protecció especial (aleshores el perdó no l'acaba; art. 130.1.5 del Codi Penal). Per als falsos nus, la via principal sol ser el delicte contra la integritat moral (art. 173.1), que és més greu.",
    estat: "Vigent (l'art. 209 no ha canviat des de 1996; l'art. 208 es va modificar per última vegada amb la LO 1/2015, i l'art. 215, amb la LO 8/2021, vigent des del 25 de juny de 2021). Revisat el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a208"
  },
  {
    ambit: "Espanya",
    norma: "Llei orgànica 10/2022, de garantia integral de la llibertat sexual",
    article: "Arts. 3, 10 i 50, i disposicions finals 1a i 4a",
    resum: "Reconeix expressament la **violència sexual en l'àmbit digital**, que inclou la difusió d'actes de violència sexual, la pornografia no consentida, la pornografia infantil i l'extorsió sexual per mitjans tecnològics. Obliga l'Agència Espanyola de Protecció de Dades (AEPD) a garantir un canal accessible i segur per denunciar continguts il·lícits a internet que perjudiquin greument el dret a la protecció de dades personals (arts. 10.3 i 50.4). L'AEPD gestiona el [Canal prioritari](https://www.aepd.es/canalprioritario), on pots demanar la retirada urgent de contingut sexual o violent publicat sense consentiment.\n\nEn la investigació de delictes comesos per internet, per telèfon o per altres tecnologies, també permet que el jutge ordeni des de les primeres diligències, d'ofici o a instància de part, **la retirada provisional dels continguts il·lícits**, la interrupció provisional dels serveis que els ofereixen o el seu bloqueig provisional si són a l'estranger (art. 13 de la Llei d'enjudiciament criminal, afegit per la disposició final 1a). A més, va modificar el Codi Penal (arts. 197.7 i 172 ter.5).",
    estat: "Vigent des del 7 d'octubre de 2022 (text consolidat actualitzat per última vegada el 2 d'agost de 2024; les disposicions citades aquí no han canviat). Revisat el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-14630"
  },
  {
    ambit: "Espanya",
    norma: "Projecte de llei orgànica per a la protecció de les persones menors d'edat en els entorns digitals",
    article: "Art. 173 bis del Codi Penal (proposat, NO aprovat)",
    resum: "El Govern el va presentar al Congrés el 27 de març de 2025 (expedient 121/000052). Volia crear un **delicte específic de deepfakes sexuals**. Segons el text original del Govern (BOCG, 11 d'abril de 2025), castigaria qui, sense l'autorització de la persona afectada i amb la intenció de danyar-ne la integritat moral, difongui, exhibeixi o cedeixi imatges del seu cos o àudios de la seva veu generats, modificats o recreats amb IA o una altra tecnologia perquè semblin reals, simulant situacions sexuals o greument vexatòries: d'1 a 2 anys de presó (d'1 any i 6 mesos a 2 anys si la víctima és menor o una persona amb discapacitat que necessita una protecció especial), en la meitat superior si es difon per internet o per un mitjà de comunicació de manera que arribi a moltes persones. Els jutges també haurien d'ordenar la retirada o el bloqueig del contingut. La comissió del Congrés no va arribar a acabar el seu informe sobre el projecte.\n\n**No es va arribar a aprovar** i l'article 173 bis no existeix al Codi Penal. Mentrestant, aquests fets se solen perseguir amb els delictes que ja existeixen, sobretot el de tracte degradant (art. 173.1, de 6 mesos a 2 anys de presó). Si llegeixes que aquest delicte «ja està aprovat», la informació és errònia o antiga.",
    estat: "Caducat el 6 d'octubre de 2026, sense aprovar-se, per la dissolució de les Corts (Reial decret 806/2026, BOE del 6 d'octubre de 2026); la caducitat es va publicar al BOCG (sèrie D, núm. 610) el 4 de novembre de 2026. No es va traslladar a la nova legislatura, les Corts de la qual es constitueixen el 23 de desembre de 2026: per tirar-lo endavant s'hauria de tornar a presentar. Revisat el 2026-12-15.",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000052"
  },
  {
    ambit: "Espanya",
    norma: "Llei orgànica 1/1982, de protecció civil del dret a l'honor, a la intimitat personal i familiar i a la pròpia imatge",
    article: "Arts. 7 i 9",
    resum: "A més de la via penal, pots reclamar per la **via civil** contra les intromissions il·legítimes en el teu honor, la teva intimitat o la teva imatge. El jutge pot ordenar que s'aturi la intromissió i que se n'evitin de noves, i concedir-te una **indemnització**, també pel dany moral; el perjudici es presumeix un cop queda provada la intromissió (art. 9.3). Tens 4 anys per presentar la demanda, comptats des que la podies presentar; és un termini de caducitat (estricte).\n\nLa llei no té cap norma específica sobre IA. Una nova llei presentada el juliol de 2026 per substituir-la (expedient 121/000103) hauria considerat intromissió il·legítima fer servir o difondre la imatge o la veu d'una persona creada, simulada o manipulada tecnològicament perquè sembli extremadament real, però no es va aprovar.",
    estat: "Vigent (arts. 7 i 9 en la redacció actual des del 23 de desembre de 2010). La nova llei presentada el juliol de 2026 per substituir-la (expedient 121/000103), que incloïa les imatges i veus manipulades tecnològicament, va caducar el 6 d'octubre de 2026 sense aprovar-se, amb la dissolució de les Corts per a les eleccions generals del 29 de novembre de 2026 (Reial decret 806/2026). Revisat el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196"
  },

  /* --------------------------- CATALUNYA --------------------------- */
  {
    ambit: "Catalunya",
    norma: "Llei 5/2008, del dret de les dones a erradicar la violència masclista (modificada per la Llei 17/2020)",
    article: "Arts. 4.2.f i 5 (cinquè àmbit: digital); també l'art. 2 i la disposició addicional tretzena",
    resum: "Des de la reforma del 2020, la llei catalana reconeix la **violència digital** com una forma de violència masclista: actes de violència masclista i misogínia en línia comesos, instigats, amplificats o agreujats a través de les tecnologies (xarxes socials, webs, fòrums, correu, missatgeria…) que afecten la dignitat i els drets de les dones. Hi inclou expressament el ciberassetjament, la suplantació d'identitat, la **difusió no consentida d'informació personal o de continguts íntims** i el xantatge sexual per canals digitals.\n\nNo és una llei penal: garanteix que les dones (també nenes, adolescents i dones trans) que pateixen violència digital i viuen o treballen a Catalunya, sigui quina sigui la seva nacionalitat o situació administrativa, tinguin accés a l'atenció, l'assessorament i la recuperació de la xarxa pública i gratuïta de serveis catalans contra la violència masclista (art. 2; s'apliquen igualment la llei d'estrangeria i els requisits de cada servei). Una disposició addicional afegida el 2020 (la tretzena) obliga el Govern de la Generalitat a impulsar, amb el Consell de l'Audiovisual de Catalunya (CAC), un acord amb les principals plataformes intermediàries d'internet per crear vies ràpides i urgents de denúncia i retirada dels continguts de violència masclista digital, i una protecció ràpida per a les víctimes.",
    estat: "Vigent. La violència digital (arts. 4.2.f i 5) s'hi va afegir amb la Llei 17/2020, del 22 de desembre (DOGC núm. 8303, de 24 de desembre de 2020), vigent des del 13 de gener de 2021. En la sentència STC 44/2024, el Tribunal Constitucional va rebutjar el recurs contra les formes de violència de l'art. 4, també la digital, i va recordar que no creen delictes; només va anul·lar una altra disposició, sobre els partits polítics. Segons el Portal Jurídic, cap llei posterior no ha modificat els arts. 4 o 5. Revisat el 2026-12-15.",
    url: "https://portaljuridic.gencat.cat/eli/es-ct/l/2008/04/24/5"
  },

  /* ------------------------ UNIÓ EUROPEA ------------------------ */
  {
    ambit: "UE",
    norma: "Reglament general de protecció de dades (Reglament (UE) 2016/679, RGPD)",
    article: "Art. 17 (dret de supressió)",
    resum: "Pots demanar al responsable del tractament de les teves dades (qui decideix per a què i com es tracten: una web, una xarxa social, un cercador…) que **les esborri sense dilació indeguda** quan, entre altres motius, es tracten de manera il·lícita, o has retirat el consentiment i no hi ha cap altra base legal per tractar-les (art. 17.1). Una imatge en què se't reconeix és una dada personal (art. 4.1), també si està manipulada. Si les havia fet públiques, ha de prendre mesures raonables, tenint en compte la tecnologia disponible i el cost, per informar altres responsables que has demanat que n'esborrin els enllaços i les còpies (art. 17.2).\n\nEl dret té excepcions (art. 17.3), per exemple quan conservar les dades és necessari per a la llibertat d'expressió i d'informació, per complir una obligació legal o per formular, exercir o defensar reclamacions. T'han de respondre sense dilació indeguda i com a màxim en un mes; el termini es pot allargar dos mesos més si cal per la complexitat o el nombre de sol·licituds, però t'ho han de dir dins del primer mes (art. 12.3). Si no et responen, o s'hi neguen, pots reclamar a l'Agència Espanyola de Protecció de Dades (AEPD) (art. 77).",
    estat: "Aplicable des del 25 de maig de 2018 (art. 99.2). L'article 17 no s'ha modificat mai. Revisat el 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
  },
  {
    ambit: "UE",
    norma: "Reglament de serveis digitals (Reglament (UE) 2022/2065, DSA)",
    article: "Art. 16 (notificació i actuació), art. 20 (reclamacions internes) i art. 22 (alertadors fiables)",
    resum: "Les xarxes socials i els altres serveis d'allotjament han d'oferir a qualsevol persona una **manera electrònica i fàcil de denunciar contingut que consideri il·legal** (art. 16). Una bona denúncia explica per què el contingut és il·legal, dona l'URL o els URL exactes i inclou el teu nom, el teu correu i una declaració que creus que és exacta i completa; el nom i el correu no calen si es tracta de material d'abús sexual infantil. Si la teva denúncia és prou precisa i fonamentada perquè un proveïdor diligent vegi que el contingut és il·legal sense una anàlisi jurídica detallada, es considera que el proveïdor en té coneixement, i a partir d'aleshores perd la seva protecció legal com a servei d'allotjament si no actua amb rapidesa per retirar el contingut o bloquejar-hi l'accés (arts. 16.3 i 6). T'ha de confirmar la recepció (si vas donar les teves dades de contacte), decidir a temps i de manera diligent, no arbitrària i objectiva, i dir-te què ha decidit i com ho pots recórrer.\n\nLes plataformes en línia t'han de permetre reclamar contra la seva decisió per via electrònica i gratis, amb un sistema intern de reclamacions, durant almenys sis mesos després de la decisió (art. 20). També han de donar prioritat a les denúncies dels **alertadors fiables** (en anglès, trusted flaggers) que actuen en el seu àmbit d'especialitat, i resoldre-les sense retards indeguts (art. 22); són entitats a qui el coordinador de serveis digitals del seu país ha reconegut aquesta condició. Els arts. 20 i 22 no s'apliquen a les plataformes en línia que són microempreses o petites empreses, llevat que hagin estat designades plataformes en línia de mida molt gran (art. 19).",
    estat: "Aplicable des del 17 de febrer de 2024 a tots els serveis intermediaris (art. 93.2); les plataformes de mida molt gran designades abans l'havien d'aplicar abans (art. 92). No s'ha modificat. Revisat el 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj"
  },
  {
    ambit: "UE",
    norma: "Directiva (UE) 2024/1385, sobre la lluita contra la violència envers les dones i la violència domèstica",
    article: "Art. 5 (difusió no consentida de material íntim o manipulat)",
    resum: "Obliga tots els països de la UE a castigar penalment aquestes conductes quan són intencionades:\n\n- fer accessibles al públic, per mitjans digitals i sense consentiment, imatges o vídeos d'activitats sexuals explícites o de les parts íntimes d'una persona;\n- **crear, manipular o alterar material perquè sembli que una persona fa activitats sexuals explícites (deepfakes sexuals)** i fer-lo accessible al públic sense el seu consentiment;\n- amenaçar de fer qualsevol de les dues coses per obligar algú a fer, acceptar o deixar de fer alguna cosa.\n\nEn els dos primers casos cal que la conducta pugui causar un dany greu a la víctima. La pena màxima ha de ser, com a mínim, d'1 any de presó, i les autoritats han de poder ordenar a les plataformes que retirin aquest material.",
    estat: "Vigent des del 13 de juny de 2024. Termini de transposició: 14 de juny de 2027. A 15 de desembre de 2026, Espanya encara no ha creat el delicte específic que demana l'article 5 (no hi ha cap llei de transposició al BOE i Espanya no ha notificat a la UE mesures nacionals de transposició). Revisat el 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/dir/2024/1385/oj"
  },
  {
    ambit: "UE",
    norma: "Reglament d'intel·ligència artificial (Reglament (UE) 2024/1689, AI Act)",
    article: "Art. 50 (transparència i deepfakes)",
    resum: "Qui fa servir de manera professional sistemes d'IA per generar o manipular imatges, àudios o vídeos que són deepfakes ha d'**avisar clarament** que el contingut és artificial, com a molt tard la primera vegada que es mostra, i els proveïdors d'IA generativa han de marcar el que generen perquè es pugui detectar automàticament. Les multes poden arribar a 15 milions d'euros o al 3 % de la facturació mundial anual, la xifra que sigui més alta (per a les pimes i les petites empreses de mitjana capitalització, la que sigui més baixa).\n\nÉs una obligació d'etiquetatge, no una prohibició: **posar-hi una etiqueta no fa legal un deepfake sexual sense consentiment**, que continua sent delicte, i l'obligació d'avisar no afecta l'ús purament personal. La llei espanyola que havia de desplegar-lo (expedient 121/000096) va caducar el 6 d'octubre de 2026, així que s'aplica directament el reglament europeu.",
    estat: "Aplicable des del 2 d'agost de 2026 (art. 50). Els proveïdors de sistemes d'IA generativa comercialitzats abans d'aquesta data tenien fins al 2 de desembre de 2026 per complir el marcatge llegible per màquina (art. 50.2); aquest període transitori ja s'ha acabat. L'obligació d'avisar dels deepfakes (art. 50.4) no es va ajornar. Revisat el 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
  },
  {
    ambit: "UE",
    norma: "Reglament (UE) 2026/1744 (Òmnibus digital sobre IA), que modifica el Reglament d'IA",
    article: "Art. 5(1), lletres ba) i bb), i art. 5(1a) i (1b) del Reglament d'IA (noves pràctiques prohibides)",
    resum: "Prohibeix comercialitzar o posar en servei (vendre o oferir, també gratis) sistemes d'IA que creïn o manipulin imatges, vídeos o àudios realistes de les **parts íntimes d'una persona identificable o d'aquesta persona en activitats sexuals sense el seu consentiment explícit**. Inclou els sistemes fets per a això i els que es poden fer servir fàcilment per a això perquè no tenen salvaguardes adequades. També prohibeix als responsables del desplegament (persones o organitzacions que fan servir IA, llevat d'una activitat purament personal i no professional, tal com els defineix el Reglament d'IA) fer servir qualsevol sistema d'IA amb la finalitat de crear aquest material. Segons aquestes definicions, l'ús purament personal queda fora del Reglament d'IA, però crear o difondre aquest material pot continuar sent delicte segons el dret penal. A més, prohibeix els sistemes d'IA que generen material d'abús sexual infantil. A diferència de l'article 50, aquí no n'hi ha prou amb etiquetar: aquestes pràctiques estan prohibides. Les multes poden arribar a 35 milions d'euros o al 7 % de la facturació mundial anual, la xifra que sigui més alta (per a les pimes, la que sigui més baixa).",
    estat: "Vigent des del 27 de juliol de 2026 (publicat al Diari Oficial de la UE, DO L 2026/1744, el 24 de juliol de 2026). Les noves prohibicions s'apliquen des del 2 de desembre de 2026. Revisat el 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
    verificar: false
  }
];
