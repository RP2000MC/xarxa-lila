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
   La pàgina ja hi posa sola l'etiqueta «VERIFICAR AMB LA LLEI VIGENT».
   Dades revisades el 2026-12-10. Les lleis canvien: reviseu-les sovint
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
    resum: "Castiga qui difon o passa a altres persones imatges o vídeos íntims teus que s'havien obtingut **amb el teu consentiment** en un espai privat, si ho fa sense la teva autorització i et perjudica greument la intimitat: de 3 mesos a 1 any de presó o multa de 6 a 12 mesos. **Qui els rep i els reenvia** també comet delicte (multa d'1 a 3 mesos), i la pena puja si l'autor és o ha estat la teva parella, si la víctima és menor o té una discapacitat, o si ho fa per diners.\n\nAquest article es va pensar per a imatges reals. Un deepfake no s'ha «obtingut» de tu, així que no és segur que hi encaixi, i per això se sol fer servir l'article 173.1.",
    estat: "En vigor. El paràgraf sobre qui rep les imatges i les reenvia el va afegir la LO 10/2022 i és vigent des del 7 d'octubre de 2022.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a197"
  },
  {
    ambit: "Espanya",
    norma: "Codi Penal",
    article: "Art. 173.1 (tracte degradant)",
    resum: "Castiga qui tracta una altra persona de manera degradant i li danya greument la integritat moral: de 6 mesos a 2 anys de presó. Com que a Espanya no hi ha cap delicte específic de deepfakes sexuals, **és la via principal per perseguir qui crea o difon falsos nus**; si un cas hi encaixa es decideix cas per cas, segons la gravetat del dany.\n\nEn el cas d'Almendralejo (Badajoz), el Jutjat de Menors de Badajoz va dictar el 20 de juny de 2024 una sentència de conformitat contra 15 menors per 20 delictes contra la integritat moral i 20 de pornografia infantil, per haver manipulat i difós imatges de noies menors despullades. La mesura va ser un any de llibertat vigilada amb formació afectivosexual, en ús responsable de la tecnologia i en igualtat ([nota del CGPJ](https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/Imponen-la-medida-de-libertad-vigilada-durante-un-ano-a-los-15-menores-acusados-de-manipular-y-difundir-imagenes-de-menores-desnudas-en-Badajoz)).",
    estat: "En vigor (text consolidat del BOE actualitzat el 9 d'abril de 2026).",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a173"
  },
  {
    ambit: "Espanya",
    norma: "Codi Penal",
    article: "Art. 189 (material d'abús sexual infantil)",
    resum: "La definició legal inclou les **imatges realistes** d'una persona menor en conductes sexuals explícites o dels seus òrgans sexuals, i també el material en què surt algú que sembla menor. Per això, les imatges sexuals realistes de menors, encara que siguin falses o fetes amb IA, també són material d'abús sexual infantil.\n\nProduir-ne, difondre'n o oferir-ne: d'1 a 5 anys de presó, i de 5 a 9 en casos agreujats (per exemple, si la víctima té menys de 16 anys o el material és especialment degradant). Tenir-ne per a ús propi, o accedir-hi a consciència per internet: de 3 mesos a 1 any de presó o multa de 6 mesos a 2 anys. El jutge ha d'ordenar que es retirin o es bloquegin les webs que en continguin. Si te n'arriba, **no el guardis ni el reenviïs**: avisa directament la policia.",
    estat: "En vigor (última modificació per la LO 8/2021, vigent des del 25 de juny de 2021).",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a189"
  },
  {
    ambit: "Espanya",
    norma: "Codi Penal",
    article: "Arts. 169 i 171 (amenaces i xantatge)",
    resum: "Amenaçar algú amb fer-li un mal que sigui delicte (per exemple, contra la seva intimitat, la seva llibertat sexual o el seu honor) per exigir-li diners o imposar-li qualsevol altra condició: d'1 a 5 anys de presó si l'agressor aconsegueix el que vol i de 6 mesos a 3 anys si no; si l'amenaça es fa per escrit, per telèfon o per qualsevol mitjà de comunicació, la pena va a la meitat superior. Exigir diners amenaçant de revelar fets de la vida privada que poden perjudicar la teva reputació (art. 171.2): de 2 a 4 anys si pagues i de 4 mesos a 2 anys si no.\n\nÉs el que passa en la sextorsió: **no paguis ni enviïs res**, guarda les proves i denuncia-ho. Quin article s'aplica depèn dels fets, i ho valoren la policia, la fiscalia o una advocada.",
    estat: "En vigor.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a169"
  },
  {
    ambit: "Espanya",
    norma: "Codi Penal",
    article: "Art. 172 ter (assetjament i perfils falsos)",
    resum: "Castiga qui assetja una persona de manera insistent i reiterada (vigilant-la, contactant-hi per qualsevol mitjà o a través d'altres persones, fent un mal ús de les seves dades…) i li altera la vida diària: de 3 mesos a 2 anys de presó o multa, i d'1 a 2 anys de presó o treballs en benefici de la comunitat si és la parella o exparella.\n\nL'apartat 5 castiga qui **fa servir la teva imatge sense permís per crear anuncis o perfils falsos** a xarxes socials, webs de contactes o qualsevol mitjà públic i et causa assetjament o humiliació: de 3 mesos a 1 any de presó o multa, en la meitat superior si la víctima és menor o té una discapacitat. Per perseguir aquests fets cal que la víctima els denunciï, excepte quan l'autor és la parella o exparella.",
    estat: "En vigor. Redacció actual des del 2 de març de 2023 (l'apartat 5 el va afegir la LO 10/2022).",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a172ter"
  },
  {
    ambit: "Espanya",
    norma: "Codi Penal",
    article: "Arts. 208, 209 i 215 (injúries)",
    resum: "Les ofenses greus a la dignitat d'una persona que en perjudiquen la reputació o l'autoestima poden ser delicte d'injúries: multa de 6 a 14 mesos si es fan públicament i de 3 a 7 mesos si no. Només es pot perseguir si la persona ofesa presenta una querella, i si perdona l'autor, el procés s'acaba. Per als falsos nus, la via principal sol ser el delicte contra la integritat moral (art. 173.1), que és més greu.",
    estat: "En vigor.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a208"
  },
  {
    ambit: "Espanya",
    norma: "Llei orgànica 10/2022, de garantia integral de la llibertat sexual",
    article: "Arts. 3 i 10, i disposicions finals 1a i 4a",
    resum: "Reconeix expressament la **violència sexual en l'àmbit digital**, que inclou la difusió d'actes de violència sexual, la pornografia no consentida, la pornografia infantil i l'extorsió sexual per mitjans tecnològics. Obliga l'Agència Espanyola de Protecció de Dades (AEPD) a tenir un canal accessible i segur per denunciar continguts il·legals a internet: és el [Canal prioritari de l'AEPD](https://www.aepd.es/canalprioritario), on pots demanar la retirada urgent de contingut sexual o violent publicat sense consentiment.\n\nTambé permet que el jutge ordeni, des del primer moment, **la retirada provisional dels continguts il·legals**, la interrupció provisional del servei o el bloqueig si està allotjat a l'estranger. A més, va modificar el Codi Penal (arts. 197.7 i 172 ter.5).",
    estat: "En vigor des del 7 d'octubre de 2022.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-14630"
  },
  {
    ambit: "Espanya",
    norma: "Projecte de llei orgànica de protecció de les persones menors d'edat en els entorns digitals",
    article: "Art. 173 bis del Codi Penal (proposat, NO aprovat)",
    resum: "El Govern el va presentar al Congrés el 27 de març de 2025 (expedient 121/000052). Volia crear un **delicte específic de deepfakes sexuals**: difondre o exhibir sense consentiment, i amb la intenció de danyar la integritat moral, imatges o veus generades o manipulades amb IA que semblin reals i simulin situacions sexuals o greument degradants, amb d'1 a 2 anys de presó (d'1 any i 6 mesos a 2 anys si la víctima és menor o té una discapacitat).\n\n**No es va arribar a aprovar** i l'article 173 bis no existeix al Codi Penal. Mentrestant, aquests fets es persegueixen amb els delictes que ja existeixen, sobretot el de tracte degradant (art. 173.1). Si llegeixes que aquest delicte «ja està aprovat», la informació és errònia o antiga.",
    estat: "Caducat el 6 d'octubre de 2026, sense aprovar-se, per la dissolució de les Corts (Reial decret 806/2026); la caducitat es va publicar al BOCG el 4 de novembre de 2026. Les noves Corts es constitueixen el 23 de desembre de 2026: per tirar-lo endavant s'hauria de tornar a presentar.",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000052"
  },
  {
    ambit: "Espanya",
    norma: "Llei orgànica 1/1982, de protecció civil del dret a l'honor, a la intimitat i a la pròpia imatge",
    article: "Arts. 7 i 9",
    resum: "A més de la via penal, pots reclamar per la **via civil** contra les intromissions il·legítimes en el teu honor, la teva intimitat o la teva imatge. El jutge pot ordenar que s'aturi la intromissió i que se n'evitin de noves, i concedir-te una **indemnització**, també pel dany moral, que es presumeix un cop queda provada la intromissió. Tens 4 anys per presentar la demanda, comptats des que la podies presentar.\n\nLa llei no té cap norma específica sobre IA. Una nova llei presentada el juliol de 2026 per substituir-la (expedient 121/000103) hauria considerat intromissió il·legítima fer servir o difondre la imatge o la veu d'una persona creada, simulada o manipulada tecnològicament perquè sembli extremadament real, però no es va aprovar.",
    estat: "En vigor. La nova llei presentada el juliol de 2026 per substituir-la (expedient 121/000103), que incloïa les imatges i veus manipulades tecnològicament, va caducar el 6 d'octubre de 2026 sense aprovar-se.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196"
  },

  /* --------------------------- CATALUNYA --------------------------- */
  {
    ambit: "Catalunya",
    norma: "Llei 5/2008, del dret de les dones a erradicar la violència masclista (modificada per la Llei 17/2020)",
    article: "Arts. 4 i 5 (violència digital)",
    resum: "Des de la reforma del 2020, la llei catalana reconeix la **violència digital** com una forma de violència masclista: actes de violència masclista i misogínia en línia comesos, instigats, amplificats o agreujats a través de les tecnologies (xarxes socials, webs, fòrums, correu, missatgeria…) que afecten la dignitat i els drets de les dones. Hi inclou expressament el ciberassetjament, la suplantació d'identitat, la **difusió no consentida d'informació personal o de continguts íntims** i el xantatge sexual per canals digitals.\n\nNo és una llei penal: garanteix que les víctimes de violència digital tinguin accés a l'atenció, l'assessorament i la recuperació de la xarxa de serveis catalans contra la violència masclista. També encarrega a la Generalitat que busqui un acord amb les grans plataformes d'internet per denunciar i retirar continguts de manera urgent.",
    estat: "En vigor. La violència digital s'hi va afegir amb la Llei 17/2020, de 22 de desembre (DOGC núm. 8303, de 24 de desembre de 2020).",
    url: "https://portaljuridic.gencat.cat/eli/es-ct/l/2008/04/24/5"
  },

  /* ------------------------ UNIÓ EUROPEA ------------------------ */
  {
    ambit: "UE",
    norma: "Reglament general de protecció de dades (Reglament (UE) 2016/679, RGPD)",
    article: "Art. 17 (dret de supressió)",
    resum: "Pots demanar a qui tracta les teves dades (una web, una xarxa social, un cercador…) que **les esborri sense dilació indeguda** quan, entre altres motius, les tracta sense base legal o has retirat el consentiment. Una imatge en què se't reconeix és una dada personal, també si està manipulada. Si les havia fet públiques, ha de prendre mesures raonables per avisar altres responsables perquè n'esborrin els enllaços i les còpies, tot i que hi ha excepcions, com la llibertat d'expressió.\n\nSi no et responen, pots reclamar a l'Agència Espanyola de Protecció de Dades (AEPD).",
    estat: "Aplicable des del 25 de maig de 2018.",
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
  },
  {
    ambit: "UE",
    norma: "Reglament de serveis digitals (Reglament (UE) 2022/2065, DSA)",
    article: "Art. 16 (notificació i actuació) i art. 22 (alertadors fiables)",
    resum: "Les xarxes socials i els altres serveis d'allotjament han d'oferir a qualsevol persona una **manera electrònica i fàcil de denunciar contingut il·legal**. Un cop avisats, es considera que en tenen coneixement: han de decidir a temps i de manera diligent i objectiva, i dir-te què han decidit; si no hi estàs d'acord, les plataformes en línia han de tenir un sistema intern de reclamacions.\n\nLes denúncies dels **alertadors fiables** (en anglès, trusted flaggers), entitats a qui l'autoritat nacional de serveis digitals ha reconegut aquesta condició, s'han de tramitar amb prioritat i sense retards indeguts.",
    estat: "Aplicable a tots els serveis intermediaris des del 17 de febrer de 2024.",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj"
  },
  {
    ambit: "UE",
    norma: "Directiva (UE) 2024/1385, sobre la lluita contra la violència envers les dones i la violència domèstica",
    article: "Art. 5 (difusió no consentida de material íntim o manipulat)",
    resum: "Obliga tots els països de la UE a castigar penalment aquestes conductes quan són intencionades:\n\n- fer accessibles al públic, per mitjans digitals i sense consentiment, imatges o vídeos d'activitats sexuals explícites o de les parts íntimes d'una persona;\n- **crear, manipular o alterar material perquè sembli que una persona fa activitats sexuals explícites (deepfakes sexuals)** i fer-lo accessible al públic sense el seu consentiment;\n- amenaçar de fer qualsevol de les dues coses per obligar algú a fer, acceptar o deixar de fer alguna cosa.\n\nEn els dos primers casos cal que la conducta pugui causar un dany greu a la víctima. La pena màxima ha de ser, com a mínim, d'1 any de presó, i les autoritats han de poder ordenar a les plataformes que retirin aquest material.",
    estat: "En vigor des del 13 de juny de 2024. Termini de transposició: 14 de juny de 2027. A 10 de desembre de 2026, Espanya encara no ha creat el delicte específic que demana l'article 5.",
    url: "https://eur-lex.europa.eu/eli/dir/2024/1385/oj"
  },
  {
    ambit: "UE",
    norma: "Reglament d'intel·ligència artificial (Reglament (UE) 2024/1689, AI Act)",
    article: "Art. 50 (transparència i deepfakes)",
    resum: "Qui fa servir de manera professional sistemes d'IA per generar o manipular imatges, àudios o vídeos que són deepfakes ha d'**avisar clarament** que el contingut és artificial, com a molt tard la primera vegada que es mostra, i els proveïdors d'IA generativa han de marcar el que generen perquè es pugui detectar automàticament. Les multes poden arribar a 15 milions d'euros o al 3 % de la facturació mundial.\n\nÉs una obligació d'etiquetatge, no una prohibició: **posar-hi una etiqueta no fa legal un deepfake sexual sense consentiment**, que continua sent delicte, i l'obligació d'avisar no afecta l'ús purament personal. La llei espanyola que havia de desplegar-lo (expedient 121/000096) va caducar el 6 d'octubre de 2026, així que s'aplica directament el reglament europeu.",
    estat: "Aplicable des del 2 d'agost de 2026. Els proveïdors de sistemes d'IA generativa comercialitzats abans d'aquesta data tenien fins al 2 de desembre de 2026 per complir el marcatge llegible per màquina (art. 50.2); l'obligació d'avisar dels deepfakes (art. 50.4) no es va ajornar.",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
  },
  {
    ambit: "UE",
    norma: "Reglament (UE) 2026/1744 (Òmnibus digital sobre IA), que modifica el Reglament d'IA",
    article: "Art. 5(1), lletres ba) i bb), i art. 5(1a) i (1b) del Reglament d'IA (noves pràctiques prohibides)",
    resum: "Prohibeix a les empreses vendre o oferir sistemes d'IA que creïn o manipulin imatges, vídeos o àudios realistes de les **parts íntimes d'una persona identificable o d'aquesta persona en activitats sexuals sense el seu consentiment explícit**. Inclou els sistemes fets per a això i els que es poden fer servir fàcilment per a això perquè no tenen salvaguardes adequades. També prohibeix fer servir qualsevol sistema d'IA per crear aquest tipus de material, i prohibeix els sistemes d'IA que generen material d'abús sexual infantil. A diferència de l'article 50, aquí no n'hi ha prou amb etiquetar: aquestes pràctiques estan prohibides. Les multes poden arribar a 35 milions d'euros o al 7 % de la facturació mundial.",
    estat: "En vigor des del 27 de juliol de 2026 (publicat al Diari Oficial de la UE, DO L 2026/1744, el 24 de juliol de 2026). Les noves prohibicions s'apliquen des del 2 de desembre de 2026.",
    url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng",
    verificar: false
  }
];
