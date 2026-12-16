/* ==========================================================================
   PREGUNTES FREQÜENTS (FAQ)
   Surten com a acordió (es despleguen en clicar) a cada pàgina:
     victimes.html    → grup: "victimes"
     testimonis.html  → grup: "testimonis"
     informacio.html  → grup: "informacio"

   COM EDITAR-HO (no cal saber programar):
   - Cada pregunta és un bloc entre { } amb quatre camps:
       grup:      a quina pàgina surt. Ha de ser exactament "victimes",
                  "testimonis" o "informacio" (sense accents).
       pregunta:  el text que es veu tancat.
       resposta:  el text que es veu en obrir-la.
       verificar: true  → surt l'etiqueta groga VERIFICAR (dades legals o
                          pendents de comprovar a la font oficial).
                  false → ja s'ha comprovat.
   - Els blocs se separen amb una coma. L'últim bloc NO porta coma al final.
   - Els textos van entre cometes dobles "…". A dins, fes servir « » per
     citar, mai cometes dobles rectes. L'apòstrof (') sí que es pot fer servir.
   - A la resposta pots fer servir:
       **negreta**
       [text de l'enllaç](https://adreça.cat)  o enllaços interns com
       [els passos](victimes.html#pas-3)
       \n\n  → paràgraf nou
       \n- (línies que comencen per «- ») → llista. Tot el paràgraf ha de
              ser llista, sense text normal barrejat.
       [VERIFICAR: …] → espai reservat que surt marcat en groc.
   - Els telèfons només s'han posat si estaven confirmats a la recerca
     (desembre de 2026). Reviseu-los abans de publicar.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.faq = [

  /* ---------------------------------------------------------------------
     SI T'HA PASSAT A TU (victimes.html)
     --------------------------------------------------------------------- */
  {
    grup: "victimes",
    pregunta: "La gent es creurà que és falsa?",
    resposta: "És una por molt comprensible. Moltes d'aquestes imatges són molt realistes i pot ser que algú dubti al principi. Però **no has de demostrar res a ningú**: el que importa és que s'ha fet i s'ha difós sense el teu consentiment.\n\nEncara que tothom sabés que és falsa, la humiliació i el dany serien igual de reals. Els serveis especialitzats, com el **SIE Digital** de la Generalitat, atenen precisament casos d'imatges falses fetes amb IA. Si vols explicar-ho a algú sense haver de buscar les paraules, et pot ajudar [el fulletó](victimes.html#fulleto). Mira també [els mites més habituals](informacio.html#mites).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Es pot esborrar del tot?",
    resposta: "La veritat és que no sempre es pot garantir que desaparegui del tot. Però **sí que se'n pot reduir molt la difusió**, i com més aviat actuïs, millor. Abans de res, [guarda les proves](victimes.html#pas-2).\n\n- Denuncia-la a cada plataforma amb l'opció «Denunciar» de la publicació.\n- Demana a Google que la deixi de mostrar als resultats de cerca. No l'esborra de la web on és, però costa molt més de trobar.\n- Amb [StopNCII](https://stopncii.org/) (si a la imatge tenies 18 anys o més) o [Take It Down](https://takeitdown.ncmec.org/) (si en tenies menys) es crea una empremta digital al teu dispositiu, sense enviar la imatge a ningú, perquè les plataformes que hi participen la bloquegin. No funcionen en serveis de missatgeria xifrada.\n- Pots demanar la retirada urgent de contingut sexual publicat sense consentiment al [Canal prioritari de l'AEPD](https://www.aepd.es/canalprioritario) (Agència Espanyola de Protecció de Dades).\n\nTens tots els detalls a l'apartat [Demana que ho retirin](victimes.html#pas-3).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Si em fan xantatge, he de pagar?",
    resposta: "**No.** Pagar o enviar el que et demanen no garanteix que s'aturi ni que s'esborri res.\n\n- No paguis, no enviïs res i no negociïs.\n- No esborris la conversa: fes captures on es vegi el perfil, la data i l'hora, i guarda els enllaços.\n- Deixa de respondre i denuncia el perfil a la plataforma.\n- Denuncia-ho als Mossos d'Esquadra, a qualsevol comissaria (les 24 hores). Si abans tens dubtes, pots escriure al seu WhatsApp per a violència masclista, **601 00 11 22**.\n\nAmenaçar algú amb difondre imatges íntimes, reals o falses, per obtenir diners o qualsevol altra cosa és delicte (normalment d'amenaces, i de vegades d'altres, segons els fets). Per tenir suport, pots trucar al **017** d'INCIBE (gratuït i confidencial, cada dia de 8 a 23 h) o al **SIE Digital** (**670 70 70 90**), el servei públic català especialitzat en violència masclista digital, inclosa la sextorsió. Si estàs en perill ara mateix, truca al **112**.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "És delicte? Puc denunciar-ho encara que no sàpiga qui ho ha fet?",
    resposta: "Sí, pots denunciar-ho. **No cal saber qui ha estat**: explica tot el que sàpigues i porta les proves que hagis guardat. Investigar-ho és feina de la policia.\n\nA data de desembre de 2026, a Espanya encara no hi ha un delicte específic de deepfakes sexuals: la reforma que el creava va decaure quan es van dissoldre les Corts. Però això **no vol dir que sigui legal**. Aquests fets s'han perseguit com a delicte contra la integritat moral (tracte degradant) i, si la víctima és menor, com a material d'abús sexual infantil. Les amenaces, el xantatge i els perfils falsos amb la teva imatge també són delicte. A més, per la via civil pots demanar que s'aturi la difusió i una indemnització pels danys.\n\nMés informació a [la llei](informacio.html#llei) i a [com denunciar-ho](victimes.html#pas-4).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "He d'anar a la policia perquè ho retirin?",
    resposta: "No. **Demanar la retirada i denunciar-ho a la policia són camins separats**, i tu decideixes què fas i quan.\n\nDenunciar-ho a les plataformes, demanar-ne la retirada a Google, fer servir StopNCII o Take It Down i el Canal prioritari de l'AEPD no necessiten cap denúncia policial. Ara bé, aquest canal de l'AEPD no cobreix el que circula només per missatgeria (WhatsApp, Telegram), pels missatges privats de les xarxes o per correu electrònic: en aquests casos, la via és la policia.\n\nDenunciar també pot ajudar a retirar-ho: en els delictes comesos per internet, un jutge pot ordenar la retirada provisional del contingut. Mira [els passos per demanar-ne la retirada](victimes.html#pas-3) i [com denunciar-ho](victimes.html#pas-4).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "I si a la imatge soc menor, o ho era?",
    resposta: "No és culpa teva, i hi ha ajuda pensada per a tu.\n\n- Si tens menys de 18 anys, pots trucar gratis a la Fundació ANAR (**900 20 20 10**) o a Infància Respon (**116 111**), a qualsevol hora.\n- Si tens entre 14 i 17 anys, pots demanar tu la retirada al [Canal prioritari per a menors de l'AEPD](https://sedeaepd.gob.es/sede-electronica/canal-prioritario-menores), sense certificat digital. No cobreix el que circula per missatgeria (WhatsApp, Telegram) ni pels missatges privats de les xarxes.\n- Si la imatge és de quan tenies menys de 18 anys, encara que ara ja siguis major d'edat, pots fer servir [Take It Down](https://takeitdown.ncmec.org/) amb la imatge que ja tinguis al teu dispositiu.\n\nLa llei tracta les imatges sexuals realistes de menors com a material d'abús sexual infantil, encara que siguin falses o fetes amb IA. Per això, **no la descarreguis ni la reenviïs, ni tan sols com a prova**: guarda els enllaços i els noms dels perfils que la difonen, i explica-ho a un adult de confiança o a la policia.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Si demano ajuda, se n'assabentarà la meva família o l'escola?",
    resposta: "Tu decideixes a qui ho expliques. Els serveis d'ajuda com el **SIE Digital**, el **017**, el **016** o el **900 900 120** són **confidencials**, i els pots trucar primer només per informar-te.\n\nEn molts mòbils venuts a Espanya, les trucades al 016 no queden al registre de trucades. Tot i així, revisa l'historial després de trucar i esborra-la si hi apareix. Si tens menys de 18 anys, la línia de la Fundació ANAR (**900 20 20 10**) també és confidencial. Si ets menor i et preocupa què passarà si denuncies, pregunta-ho abans a ANAR o al 017, que també atén menors i famílies.\n\nDit això, explicar-ho a una persona de confiança sovint ajuda molt: no ho has de portar tot tu. Si vols, [el fulletó](victimes.html#fulleto) et pot ajudar a explicar-ho.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Quant em costarà? Necessito advocat?",
    resposta: "Hi ha moltes vies d'ajuda **gratuïtes**:\n\n- Les línies 016, 017, 900 900 120 i ANAR (900 20 20 10) són gratuïtes.\n- Les Oficines d'Atenció a la Víctima del Delicte t'informen i t'acompanyen gratis, fins i tot si no has denunciat: **900 12 18 84**, de dilluns a divendres de 8 a 22 h.\n- Si ho ha fet la teva parella o exparella, o si ets dona o menor i els fets es tracten com un delicte sexual (per exemple, quan la imatge mostra una persona menor), tens dret a assistència jurídica gratuïta sigui quin sigui el teu sou, des del moment de la denúncia. En els altres casos pot dependre dels teus ingressos: a les Oficines d'Atenció a la Víctima del Delicte et diran si et correspon.\n- StopNCII, Take It Down i els formularis de denúncia de les plataformes són gratuïts.\n\nA Barcelona, els PIAD ofereixen assessorament jurídic i psicològic gratuït a dones de més de 16 anys (cita prèvia al **900 922 357**).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "I si ho ha fet la meva parella o exparella?",
    resposta: "Això també és **violència masclista**, i no ho has de suportar. Fer servir imatges íntimes per humiliar-te, controlar-te o amenaçar-te és violència digital, i la llei catalana de violència masclista la reconeix expressament.\n\nSi la imatge és real i l'ha difosa la teva parella o exparella, la pena és més alta. L'assetjament i les amenaces cap a una parella o exparella també tenen penes específiques més dures. I tens dret a assistència jurídica gratuïta.\n\nPots trucar al **900 900 120** (24 hores, gratuït i confidencial) o al **016**, o contactar amb el **SIE Digital** (**670 70 70 90**). Si et sents en perill, truca al **112**. Més informació a [per què és violència de gènere](informacio.html#violencia-de-genere).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Em sento culpable i em fa vergonya. És normal?",
    resposta: "Sí, és molt normal sentir-se així. Però **la culpa no és teva**. No és culpa teva haver penjat fotos, haver confiat en algú ni no haver-ho vist venir. La responsabilitat és només de qui ha creat la imatge i de qui la difon.\n\nNo cal que ho passis en solitari. Parlar-ne amb algú de confiança o amb professionals pot ajudar molt: el **SIE Digital** ofereix suport psicològic, i el **900 900 120** t'escolta a qualsevol hora. Si en algun moment tens pensaments de fer-te mal, truca al **024** (gratuït, les 24 hores).\n\nVes al teu ritme: mira [Respira](victimes.html#pas-1) i [Busca suport](victimes.html#pas-5).",
    verificar: false
  },

  /* ---------------------------------------------------------------------
     SI HO HAS VIST O REBUT (testimonis.html)
     --------------------------------------------------------------------- */
  {
    grup: "testimonis",
    pregunta: "És delicte si només la tinc guardada al mòbil?",
    resposta: "Depèn, i val la pena anar amb compte.\n\n- **Si la persona de la imatge és menor**, només tenir-la ja pot ser delicte, encara que sigui falsa o feta amb IA: la llei inclou les imatges sexuals realistes de menors.\n- **Reenviar-la** és el que fa més mal. Des del 2022, el Codi Penal castiga explícitament qui rep imatges íntimes reals i les reenvia sense permís. Difondre'n de falses també es pot perseguir com a delicte contra la integritat moral.\n- Si és una persona adulta, el risc més gran és que aquesta còpia es torni a difondre.\n\nEl més segur és no guardar-la ni reenviar-la. Apunta on l'has vista (grup, perfil, qui l'ha enviada, data), denuncia el contingut i després esborra-la. Si és d'una persona menor, explica-ho a un adult de confiança o a la policia.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "Ja l'he reenviada. Què faig ara?",
    resposta: "Ara pots ajudar a aturar-ho, i això compta molt.\n\n- No la tornis a enviar a ningú.\n- Esborra els missatges que vas enviar, si encara pots.\n- Escriu a les persones a qui l'has enviada i demana'ls que l'esborrin i que no la passin.\n- Denuncia el contingut a la plataforma.\n- Si coneixes la víctima, pregunta-li com la pots ajudar.\n\nReenviar imatges íntimes sense permís pot tenir conseqüències legals, sobretot si la persona és menor. Si et preocupa, pots demanar consell gratuït i confidencial al **017**. I si ets menor, explica-ho a un adult de confiança.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "He d'avisar la víctima?",
    resposta: "En general, sí: és millor que ho sàpiga per algú que l'escolta que no pas per sorpresa. Fes-ho **en privat, amb tacte i sense enviar-li la imatge**. Explica-li on l'has vista i quan.\n\nDigues-li que no és culpa seva, que la creus, i pregunta-li com la pots ajudar. Respecta el que decideixi: és ella qui tria els passos. Li pots passar [el fulletó](testimonis.html#fulleto) o [els passos per a víctimes](victimes.html#passos).\n\nSi no la coneixes gaire, potser és millor que ho faci algú proper a ella.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "I si és una companya de classe o una persona menor?",
    resposta: "Llavors cal anar amb més cura encara.\n\n- **No la guardis ni la reenviïs**, ni tan sols per avisar: les imatges sexuals realistes de menors es consideren material d'abús sexual infantil, encara que siguin falses.\n- Explica-ho a un adult de confiança: la família, la tutora o el tutor, la direcció del centre.\n- Denuncia el contingut a la plataforma i, si cal, a la policia.\n\nPer demanar consell hi ha el **017** (també atén menors, famílies i docents), la Fundació ANAR (**900 20 20 10**) i Infància Respon (**116 111**). Si passa en un institut, el Departament d'Educació té la Unitat de Suport a l'Alumnat en situació de Violència (USAV): **900 923 098** (de dilluns a divendres de 8 a 18 h durant el curs) o [correu](mailto:usav.educacio@gencat.cat).\n\nAl cas d'Almendralejo (2023), 15 menors van ser declarats responsables de delictes de pornografia infantil i contra la integritat moral. Això ja és delicte avui.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "L'administrador del grup no la vol esborrar. Què faig?",
    resposta: "No t'has de quedar aquí. Tens altres vies:\n\n- **Denuncia el missatge o el grup a la plataforma.** A WhatsApp, quan denuncies un grup s'envien els últims cinc missatges i ningú del grup sap que l'has denunciat. A Telegram, toca o mantén premut el missatge i tria «Denunciar».\n- Apunta o fes captures d'on surt (nom del grup, qui l'ha enviada, data) sense reenviar la imatge. Si és d'una persona menor, no capturis la imatge.\n- Avisa la víctima, si la coneixes, o un adult de confiança.\n- Denuncia-ho a la policia: el Canal prioritari de l'AEPD no cobreix el que circula només per missatgeria.\n\nSi decideixes sortir del grup, fes-ho després d'haver-ho apuntat i denunciat.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "Puc denunciar-ho de manera anònima?",
    resposta: "En part, sí.\n\n- **A les plataformes**: a WhatsApp, la persona o el grup que denuncies no se n'assabenta. A X, qualsevol persona pot denunciar contingut íntim no consentit, encara que no sigui la víctima.\n- **Al Canal prioritari de l'AEPD** pot avisar qualsevol persona que sàpiga que s'ha publicat el contingut. El formulari general demana identificar-te (amb certificat digital o en paper); el formulari per a menors de 14 a 17 anys no demana certificat digital.\n- **A la policia**, aquests fets s'han de denunciar en persona, a comissaria; si és violència sexual o masclista, no cal cita prèvia. Si tens dubtes abans de fer-ho, pots escriure al WhatsApp dels Mossos per a violència masclista (**601 00 11 22**).\n\nTambé pots demanar consell confidencial al **017**.",
    verificar: false
  },

  /* ---------------------------------------------------------------------
     ENTENDRE-HO (informacio.html)
     --------------------------------------------------------------------- */
  {
    grup: "informacio",
    pregunta: "Els deepfakes són sempre il·legals?",
    resposta: "No tots. Un deepfake és qualsevol imatge, vídeo o àudio manipulat amb IA, i n'hi pot haver d'usos artístics o satírics. Des del 2 d'agost de 2026, el Reglament europeu d'IA obliga qui fa servir aquests sistemes professionalment a avisar clarament que el contingut és un deepfake.\n\nEl que **no és legal** és crear i difondre imatges sexuals d'una persona real sense el seu consentiment. A Espanya encara no hi ha un delicte específic (la reforma que el creava va decaure l'octubre de 2026), però es persegueix com a delicte contra la integritat moral i, si la persona és menor, com a material d'abús sexual infantil. La Directiva europea 2024/1385 obliga els estats a castigar-ho com a delicte, com a molt tard, el 14 de juny de 2027.\n\nEtiquetar-lo com a fals **no el fa legal**. Més detalls a [la llei](informacio.html#llei).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "Per què en dieu violència de gènere?",
    resposta: "Perquè gairebé sempre afecta dones i noies, i serveix per humiliar-les, controlar-les o fer-los xantatge.\n\n- El 99% de les persones que surten en deepfakes pornogràfics són dones (Security Hero, 2023).\n- El 97% de les imatges d'abús sexual infantil generades amb IA que va analitzar la Internet Watch Foundation el 2025 mostraven nenes (Internet Watch Foundation, 2026).\n- A Espanya, gairebé 7 de cada 10 (el 68,6%) dels menors víctimes de delictes sexuals digitals denunciats són nenes (dades del Ministeri de l'Interior citades per Save the Children i pel Govern d'Espanya, 2026).\n\nDes d'una reforma del 2020, la llei catalana de violència masclista inclou la violència digital, també la difusió no consentida de contingut íntim. I la Directiva europea 2024/1385 obliga els països de la UE a castigar com a delicte, abans del 14 de juny de 2027, crear o manipular deepfakes sexuals d'una persona sense el seu consentiment i fer-los públics quan això li pugui causar un dany greu. Més a [violència de gènere](informacio.html#violencia-de-genere) i a [les dades](informacio.html#dades).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "Un detector d'IA pot dir si una imatge és falsa?",
    resposta: "**No necessites cap detector per demanar ajuda.** Les vies de retirada accepten tant imatges reals com falses: Google té una opció específica per retirar dels resultats imatges sexuals falses fetes amb IA, i StopNCII també accepta imatges sintètiques. Sigui real o falsa, si s'ha difós sense consentiment, el dany és real.\n\nNo pugis la imatge a «detectors» o webs desconegudes per comprovar-ho: cada còpia pot multiplicar el mal.\n\nDes del 2026, el Reglament europeu d'IA obliga les empreses que ofereixen IA generativa a marcar el que generen de manera que una màquina ho pugui detectar.\n\nMira [com reconèixer-les](informacio.html#reconeixer).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "Què han de fer les plataformes per llei?",
    resposta: "Des del 17 de febrer de 2024, la llei europea de serveis digitals (DSA) obliga les plataformes que allotgen contingut a:\n\n- tenir una manera fàcil i electrònica perquè qualsevol persona denunciï contingut il·legal;\n- decidir amb diligència i objectivitat, i dir a qui ho ha denunciat què han decidit;\n- oferir una via de reclamació interna si no hi estàs d'acord (això s'aplica a les plataformes en línia, com les xarxes socials);\n- tramitar amb prioritat els avisos dels «alertadors de confiança» reconeguts.\n\nA més, el Reglament general de protecció de dades et dona dret a demanar que s'esborrin les imatges en què se't reconeix, també les manipulades, quan es fan servir sense base legal. Si la plataforma no et respon, pots reclamar a l'Agència Espanyola de Protecció de Dades (AEPD).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "El Reglament europeu d'IA prohibeix aquestes aplicacions?",
    resposta: "Des del 2 de desembre de 2026, en bona part sí. Una modificació del Reglament europeu d'IA (l'anomenat «Òmnibus digital») prohibeix oferir sistemes d'IA que creïn imatges, vídeos o àudios realistes de les parts íntimes o de l'activitat sexual d'una persona identificable sense el seu consentiment explícit, quan estan fets per a això o no tenen salvaguardes adequades per evitar-ho. També prohibeix fer servir qualsevol sistema d'IA per crear aquest tipus de material, i prohibeix els sistemes que generen material d'abús sexual infantil.\n\nA més, des del 2 d'agost de 2026 el Reglament obliga a avisar quan un contingut és un deepfake. Però etiquetar-lo no el fa legal: crear i difondre nus falsos d'algú sense consentiment es continua perseguint penalment. Més a [la llei](informacio.html#llei).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "Com poden prevenir-ho les escoles?",
    resposta: "La prevenció funciona millor si comença abans que passi res:\n\n- **Parlar-ne a classe amb claredat**: és violència sexual digital, fa mal de veritat i pot ser delicte. Als Estats Units, gairebé 1 de cada 5 adolescents creia que era legal que un menor fes nus falsos d'una altra persona (Thorn, 2025).\n- **Educació afectivosexual, en igualtat i en ús responsable de la tecnologia**: és la formació que el jutjat va imposar als menors responsables del cas d'Almendralejo.\n- **Formar els testimonis**: no reenviar, avisar i donar suport a la víctima.\n- **Tenir un protocol clar**: a qui s'avisa, com es protegeix la víctima i com es guarden les proves sense tornar a difondre la imatge.\n\nEl professorat i les famílies poden demanar consell al **017**, que també atén educadors. Més idees a [prevenció](informacio.html#prevencio) i a [les infografies per compartir](testimonis.html#infografies).",
    verificar: false
  }
];
