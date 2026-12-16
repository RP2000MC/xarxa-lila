/* ==========================================================================
   PREGUNTAS FRECUENTES (FAQ)
   Aparecen como acordeón (se despliegan al hacer clic) en cada página:
     victimes.html    → grup: "victimes"
     testimonis.html  → grup: "testimonis"
     informacio.html  → grup: "informacio"

   CÓMO EDITARLO (no hace falta saber programar):
   - Cada pregunta es un bloque entre { } con cuatro campos:
       grup:      en qué página aparece. Tiene que ser exactamente "victimes",
                  "testimonis" o "informacio" (sin acentos; son códigos y
                  no se traducen).
       pregunta:  el texto que se ve cerrado.
       resposta:  el texto que se ve al abrirla.
       verificar: true  → aparece la etiqueta amarilla VERIFICAR (datos legales
                          o pendientes de comprobar en la fuente oficial).
                  false → ya se ha comprobado.
   - Los bloques se separan con una coma. El último bloque NO lleva coma al final.
   - Los textos van entre comillas dobles "…". Dentro, usa « » para
     citar, nunca comillas dobles rectas. El apóstrofo (') sí se puede usar.
   - En la respuesta puedes usar:
       **negrita**
       [texto del enlace](https://direccion.es)  o enlaces internos como
       [los pasos](victimes.html#pas-3)
       \n\n  → párrafo nuevo
       \n- (líneas que empiezan por «- ») → lista. Todo el párrafo tiene que
              ser lista, sin texto normal mezclado.
       [VERIFICAR: …] → espacio reservado que aparece marcado en amarillo.
   - Los teléfonos solo se han puesto si estaban confirmados en la investigación
     (diciembre de 2026). Revisadlos antes de publicar.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.faq = [

  /* ---------------------------------------------------------------------
     SI TE HA PASADO A TI (victimes.html)
     --------------------------------------------------------------------- */
  {
    grup: "victimes",
    pregunta: "¿La gente se creerá que es falsa?",
    resposta: "Es un miedo muy comprensible. Muchas de estas imágenes son muy realistas y puede que alguien dude al principio. Pero **no tienes que demostrarle nada a nadie**: lo que importa es que se ha hecho y se ha difundido sin tu consentimiento.\n\nAunque todo el mundo supiera que es falsa, la humillación y el daño serían igual de reales. Los servicios especializados, como el **SIE Digital** de la Generalitat, atienden precisamente casos de imágenes falsas hechas con IA. Si quieres contárselo a alguien sin tener que buscar las palabras, te puede ayudar [el folleto](victimes.html#fulleto). Mira también [los mitos más habituales](informacio.html#mites).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "¿Se puede borrar del todo?",
    resposta: "La verdad es que no siempre se puede garantizar que desaparezca del todo. Pero **sí se puede reducir mucho su difusión**, y cuanto antes actúes, mejor. Antes de nada, [guarda las pruebas](victimes.html#pas-2).\n\n- Denúnciala en cada plataforma con la opción «Denunciar» de la publicación.\n- Pide a Google que deje de mostrarla en los resultados de búsqueda. No la borra de la web donde está, pero cuesta mucho más encontrarla.\n- Con [StopNCII](https://stopncii.org/) (si en la imagen tenías 18 años o más) o [Take It Down](https://takeitdown.ncmec.org/) (si tenías menos) se crea una huella digital en tu dispositivo, sin enviar la imagen a nadie, para que las plataformas que participan la bloqueen. No funcionan en servicios de mensajería cifrada.\n- Puedes pedir la retirada urgente de contenido sexual publicado sin consentimiento en el [Canal prioritario de la AEPD](https://www.aepd.es/canalprioritario) (Agencia Española de Protección de Datos).\n\nTienes todos los detalles en el apartado [Pide que lo retiren](victimes.html#pas-3).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Si me hacen chantaje, ¿tengo que pagar?",
    resposta: "**No.** Pagar o enviar lo que te piden no garantiza que se detenga ni que se borre nada.\n\n- No pagues, no envíes nada y no negocies.\n- No borres la conversación: haz capturas donde se vea el perfil, la fecha y la hora, y guarda los enlaces.\n- Deja de responder y denuncia el perfil en la plataforma.\n- Denúncialo a los Mossos d'Esquadra (policía de Cataluña), en cualquier comisaría (las 24 horas). Si antes tienes dudas, puedes escribir a su WhatsApp para violencia machista, **601 00 11 22**.\n\nAmenazar a alguien con difundir imágenes íntimas, reales o falsas, para conseguir dinero o cualquier otra cosa es delito (normalmente de amenazas, y a veces otros, según los hechos). Para tener apoyo, puedes llamar al **017** de INCIBE (gratuito y confidencial, todos los días de 8 a 23 h) o al **SIE Digital** (**670 70 70 90**), el servicio público catalán especializado en violencia machista digital, incluida la sextorsión. Si estás en peligro ahora mismo, llama al **112**.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "¿Es delito? ¿Puedo denunciarlo aunque no sepa quién lo ha hecho?",
    resposta: "Sí, puedes denunciarlo. **No hace falta saber quién ha sido**: cuenta todo lo que sepas y lleva las pruebas que hayas guardado. Investigarlo es trabajo de la policía.\n\nA fecha de diciembre de 2026, en España todavía no hay un delito específico de deepfakes sexuales: la reforma que lo creaba decayó cuando se disolvieron las Cortes. Pero eso **no quiere decir que sea legal**. Estos hechos se han perseguido como delito contra la integridad moral (trato degradante) y, si la víctima es menor, como material de abuso sexual infantil. Las amenazas, el chantaje y los perfiles falsos con tu imagen también son delito. Además, por la vía civil puedes pedir que se detenga la difusión y una indemnización por los daños.\n\nMás información en [la ley](informacio.html#llei) y en [cómo denunciarlo](victimes.html#pas-4).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "¿Tengo que ir a la policía para que lo retiren?",
    resposta: "No. **Pedir la retirada y denunciarlo a la policía son caminos separados**, y tú decides qué haces y cuándo.\n\nDenunciarlo en las plataformas, pedir su retirada a Google, usar StopNCII o Take It Down y el Canal prioritario de la AEPD no necesitan ninguna denuncia policial. Eso sí, este canal de la AEPD no cubre lo que circula solo por mensajería (WhatsApp, Telegram), por los mensajes privados de las redes o por correo electrónico: en estos casos, la vía es la policía.\n\nDenunciar también puede ayudar a retirarlo: en los delitos cometidos por internet, un juez puede ordenar la retirada provisional del contenido. Mira [los pasos para pedir su retirada](victimes.html#pas-3) y [cómo denunciarlo](victimes.html#pas-4).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "¿Y si en la imagen soy menor, o lo era?",
    resposta: "No es culpa tuya, y hay ayuda pensada para ti.\n\n- Si tienes menos de 18 años, puedes llamar gratis a la Fundación ANAR (**900 20 20 10**) o a Infància Respon (**116 111**), a cualquier hora.\n- Si tienes entre 14 y 17 años, puedes pedir tú la retirada en el [Canal prioritario para menores de la AEPD](https://sedeaepd.gob.es/sede-electronica/canal-prioritario-menores), sin certificado digital. No cubre lo que circula por mensajería (WhatsApp, Telegram) ni por los mensajes privados de las redes.\n- Si la imagen es de cuando tenías menos de 18 años, aunque ahora ya seas mayor de edad, puedes usar [Take It Down](https://takeitdown.ncmec.org/) con la imagen que ya tengas en tu dispositivo.\n\nLa ley trata las imágenes sexuales realistas de menores como material de abuso sexual infantil, aunque sean falsas o estén hechas con IA. Por eso, **no la descargues ni la reenvíes, ni siquiera como prueba**: guarda los enlaces y los nombres de los perfiles que la difunden, y cuéntaselo a un adulto de confianza o a la policía.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Si pido ayuda, ¿se enterará mi familia o el instituto?",
    resposta: "Tú decides a quién se lo cuentas. Los servicios de ayuda como el **SIE Digital**, el **017**, el **016** o el **900 900 120** son **confidenciales**, y puedes llamarlos primero solo para informarte.\n\nEn muchos móviles vendidos en España, las llamadas al 016 no quedan en el registro de llamadas. Aun así, revisa el historial después de llamar y bórrala si aparece. Si tienes menos de 18 años, la línea de la Fundación ANAR (**900 20 20 10**) también es confidencial. Si eres menor y te preocupa qué pasará si denuncias, pregúntalo antes a ANAR o al 017, que también atiende a menores y familias.\n\nDicho esto, contárselo a una persona de confianza a menudo ayuda mucho: no tienes que cargar con todo tú. Si quieres, [el folleto](victimes.html#fulleto) te puede ayudar a explicarlo.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "¿Cuánto me costará? ¿Necesito abogado?",
    resposta: "Hay muchas vías de ayuda **gratuitas**:\n\n- Las líneas 016, 017, 900 900 120 y ANAR (900 20 20 10) son gratuitas.\n- Las Oficinas de Atención a la Víctima del Delito te informan y te acompañan gratis, incluso si no has denunciado: **900 12 18 84**, de lunes a viernes de 8 a 22 h.\n- Si lo ha hecho tu pareja o expareja, o si eres mujer o menor y los hechos se tratan como un delito sexual (por ejemplo, cuando la imagen muestra a una persona menor), tienes derecho a asistencia jurídica gratuita sea cual sea tu sueldo, desde el momento de la denuncia. En los demás casos puede depender de tus ingresos: en las Oficinas de Atención a la Víctima del Delito te dirán si te corresponde.\n- StopNCII, Take It Down y los formularios de denuncia de las plataformas son gratuitos.\n\nEn Barcelona, los PIAD (Puntos de Información y Atención a las Mujeres) ofrecen asesoramiento jurídico y psicológico gratuito a mujeres de más de 16 años (cita previa en el **900 922 357**).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "¿Y si lo ha hecho mi pareja o expareja?",
    resposta: "Eso también es **violencia machista**, y no tienes por qué soportarlo. Usar imágenes íntimas para humillarte, controlarte o amenazarte es violencia digital, y la ley catalana de violencia machista la reconoce expresamente.\n\nSi la imagen es real y la ha difundido tu pareja o expareja, la pena es más alta. El acoso y las amenazas hacia una pareja o expareja también tienen penas específicas más duras. Y tienes derecho a asistencia jurídica gratuita.\n\nPuedes llamar al **900 900 120** (24 horas, gratuito y confidencial) o al **016**, o contactar con el **SIE Digital** (**670 70 70 90**). Si te sientes en peligro, llama al **112**. Más información en [por qué es violencia de género](informacio.html#violencia-de-genere).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Me siento culpable y me da vergüenza. ¿Es normal?",
    resposta: "Sí, es muy normal sentirse así. Pero **la culpa no es tuya**. No es culpa tuya haber subido fotos, haber confiado en alguien ni no haberlo visto venir. La responsabilidad es solo de quien ha creado la imagen y de quien la difunde.\n\nNo hace falta que lo pases a solas. Hablarlo con alguien de confianza o con profesionales puede ayudar mucho: el **SIE Digital** ofrece apoyo psicológico, y el **900 900 120** te escucha a cualquier hora. Si en algún momento tienes pensamientos de hacerte daño, llama al **024** (gratuito, las 24 horas).\n\nVe a tu ritmo: mira [Respira](victimes.html#pas-1) y [Busca apoyo](victimes.html#pas-5).",
    verificar: false
  },

  /* ---------------------------------------------------------------------
     SI LO HAS VISTO O RECIBIDO (testimonis.html)
     --------------------------------------------------------------------- */
  {
    grup: "testimonis",
    pregunta: "¿Es delito si solo la tengo guardada en el móvil?",
    resposta: "Depende, y vale la pena ir con cuidado.\n\n- **Si la persona de la imagen es menor**, solo tenerla ya puede ser delito, aunque sea falsa o esté hecha con IA: la ley incluye las imágenes sexuales realistas de menores.\n- **Reenviarla** es lo que hace más daño. Desde 2022, el Código Penal castiga explícitamente a quien recibe imágenes íntimas reales y las reenvía sin permiso. Difundir imágenes falsas también se puede perseguir como delito contra la integridad moral.\n- Si es una persona adulta, el mayor riesgo es que esa copia se vuelva a difundir.\n\nLo más seguro es no guardarla ni reenviarla. Apunta dónde la has visto (grupo, perfil, quién la ha enviado, fecha), denuncia el contenido y después bórrala. Si es de una persona menor, cuéntaselo a un adulto de confianza o a la policía.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "Ya la he reenviado. ¿Qué hago ahora?",
    resposta: "Ahora puedes ayudar a pararlo, y eso cuenta mucho.\n\n- No la vuelvas a enviar a nadie.\n- Borra los mensajes que enviaste, si todavía puedes.\n- Escribe a las personas a quienes se la has enviado y pídeles que la borren y que no la pasen.\n- Denuncia el contenido en la plataforma.\n- Si conoces a la víctima, pregúntale cómo la puedes ayudar.\n\nReenviar imágenes íntimas sin permiso puede tener consecuencias legales, sobre todo si la persona es menor. Si te preocupa, puedes pedir consejo gratuito y confidencial al **017**. Y si eres menor, cuéntaselo a un adulto de confianza.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "¿Tengo que avisar a la víctima?",
    resposta: "En general, sí: es mejor que lo sepa por alguien que la escucha que no por sorpresa. Hazlo **en privado, con tacto y sin enviarle la imagen**. Explícale dónde la has visto y cuándo.\n\nDile que no es culpa suya, que la crees, y pregúntale cómo la puedes ayudar. Respeta lo que decida: es ella quien elige los pasos. Le puedes pasar [el folleto](testimonis.html#fulleto) o [los pasos para víctimas](victimes.html#passos).\n\nSi no la conoces mucho, quizá es mejor que lo haga alguien cercano a ella.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "¿Y si es una compañera de clase o una persona menor?",
    resposta: "Entonces hay que ir con más cuidado todavía.\n\n- **No la guardes ni la reenvíes**, ni siquiera para avisar: las imágenes sexuales realistas de menores se consideran material de abuso sexual infantil, aunque sean falsas.\n- Cuéntaselo a un adulto de confianza: la familia, la tutora o el tutor, la dirección del centro.\n- Denuncia el contenido en la plataforma y, si hace falta, a la policía.\n\nPara pedir consejo está el **017** (también atiende a menores, familias y docentes), la Fundación ANAR (**900 20 20 10**) e Infància Respon (**116 111**). Si pasa en un instituto, el Departament d'Educació de la Generalitat tiene la Unitat de Suport a l'Alumnat en situació de Violència (USAV, unidad de apoyo al alumnado en situación de violencia): **900 923 098** (de lunes a viernes de 8 a 18 h durante el curso) o [correo](mailto:usav.educacio@gencat.cat).\n\nEn el caso de Almendralejo (2023), 15 menores fueron declarados responsables de delitos de pornografía infantil y contra la integridad moral. Esto ya es delito hoy.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "La persona que administra el grupo no la quiere borrar. ¿Qué hago?",
    resposta: "No tienes que quedarte ahí. Tienes otras vías:\n\n- **Denuncia el mensaje o el grupo en la plataforma.** En WhatsApp, cuando denuncias un grupo se envían los últimos cinco mensajes y nadie del grupo sabe que lo has denunciado. En Telegram, toca o mantén pulsado el mensaje y elige «Denunciar».\n- Apunta o haz capturas de dónde aparece (nombre del grupo, quién la ha enviado, fecha) sin reenviar la imagen. Si es de una persona menor, no captures la imagen.\n- Avisa a la víctima, si la conoces, o a un adulto de confianza.\n- Denúncialo a la policía: el Canal prioritario de la AEPD no cubre lo que circula solo por mensajería.\n\nSi decides salir del grupo, hazlo después de haberlo apuntado y denunciado.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "¿Puedo denunciarlo de forma anónima?",
    resposta: "En parte, sí.\n\n- **En las plataformas**: en WhatsApp, la persona o el grupo que denuncias no se entera. En X, cualquier persona puede denunciar contenido íntimo no consentido, aunque no sea la víctima.\n- **En el Canal prioritario de la AEPD** puede avisar cualquier persona que sepa que se ha publicado el contenido. El formulario general pide identificarte (con certificado digital o en papel); el formulario para menores de 14 a 17 años no pide certificado digital.\n- **A la policía**, estos hechos se tienen que denunciar en persona, en comisaría; si es violencia sexual o machista, no hace falta cita previa. Si tienes dudas antes de hacerlo, puedes escribir al WhatsApp de los Mossos d'Esquadra para violencia machista (**601 00 11 22**).\n\nTambién puedes pedir consejo confidencial al **017**.",
    verificar: false
  },

  /* ---------------------------------------------------------------------
     ENTENDERLO (informacio.html)
     --------------------------------------------------------------------- */
  {
    grup: "informacio",
    pregunta: "¿Los deepfakes son siempre ilegales?",
    resposta: "No todos. Un deepfake es cualquier imagen, vídeo o audio manipulado con IA, y puede haber usos artísticos o satíricos. Desde el 2 de agosto de 2026, el Reglamento europeo de IA obliga a quien usa estos sistemas profesionalmente a avisar claramente de que el contenido es un deepfake.\n\nLo que **no es legal** es crear y difundir imágenes sexuales de una persona real sin su consentimiento. En España todavía no hay un delito específico (la reforma que lo creaba decayó en octubre de 2026), pero se persigue como delito contra la integridad moral y, si la persona es menor, como material de abuso sexual infantil. La Directiva europea 2024/1385 obliga a los Estados a castigarlo como delito, como muy tarde, el 14 de junio de 2027.\n\nEtiquetarlo como falso **no lo hace legal**. Más detalles en [la ley](informacio.html#llei).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "¿Por qué lo llamáis violencia de género?",
    resposta: "Porque casi siempre afecta a mujeres y chicas, y sirve para humillarlas, controlarlas o hacerles chantaje.\n\n- El 99% de las personas que aparecen en deepfakes pornográficos son mujeres (Security Hero, 2023).\n- El 97% de las imágenes de abuso sexual infantil generadas con IA que analizó la Internet Watch Foundation en 2025 mostraban a niñas (Internet Watch Foundation, 2026).\n- En España, cerca de 7 de cada 10 (el 68,6%) de los menores víctimas de delitos sexuales digitales denunciados son niñas (datos del Ministerio del Interior citados por Save the Children y por el Gobierno de España, 2026).\n\nDesde una reforma de 2020, la ley catalana de violencia machista incluye la violencia digital, también la difusión no consentida de contenido íntimo. Y la Directiva europea 2024/1385 obliga a los países de la UE a castigar como delito, antes del 14 de junio de 2027, crear o manipular deepfakes sexuales de una persona sin su consentimiento y hacerlos públicos cuando esto pueda causarle un daño grave. Más en [violencia de género](informacio.html#violencia-de-genere) y en [los datos](informacio.html#dades).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "¿Un detector de IA puede decir si una imagen es falsa?",
    resposta: "**No necesitas ningún detector para pedir ayuda.** Las vías de retirada aceptan tanto imágenes reales como falsas: Google tiene una opción específica para retirar de los resultados imágenes sexuales falsas hechas con IA, y StopNCII también acepta imágenes sintéticas. Sea real o falsa, si se ha difundido sin consentimiento, el daño es real.\n\nNo subas la imagen a «detectores» o webs desconocidas para comprobarlo: cada copia puede multiplicar el daño.\n\nDesde 2026, el Reglamento europeo de IA obliga a las empresas que ofrecen IA generativa a marcar lo que generan de forma que una máquina lo pueda detectar.\n\nMira [cómo reconocerlas](informacio.html#reconeixer).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "¿Qué tienen que hacer las plataformas por ley?",
    resposta: "Desde el 17 de febrero de 2024, la ley europea de servicios digitales (DSA) obliga a las plataformas que alojan contenido a:\n\n- tener una forma fácil y electrónica para que cualquier persona denuncie contenido ilegal;\n- decidir con diligencia y objetividad, y decir a quien lo ha denunciado qué han decidido;\n- ofrecer una vía de reclamación interna si no estás de acuerdo (esto se aplica a las plataformas en línea, como las redes sociales);\n- tramitar con prioridad los avisos de los «alertadores fiables» reconocidos.\n\nAdemás, el Reglamento General de Protección de Datos te da derecho a pedir que se borren las imágenes en las que se te reconoce, también las manipuladas, cuando se usan sin base legal. Si la plataforma no te responde, puedes reclamar a la Agencia Española de Protección de Datos (AEPD).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "¿El Reglamento europeo de IA prohíbe estas aplicaciones?",
    resposta: "Desde el 2 de diciembre de 2026, en buena parte sí. Una modificación del Reglamento europeo de IA (el llamado «Ómnibus digital») prohíbe ofrecer sistemas de IA que creen imágenes, vídeos o audios realistas de las partes íntimas o de la actividad sexual de una persona identificable sin su consentimiento explícito, cuando están hechos para eso o no tienen salvaguardas adecuadas para evitarlo. También prohíbe usar cualquier sistema de IA para crear ese tipo de material, y prohíbe los sistemas que generan material de abuso sexual infantil.\n\nAdemás, desde el 2 de agosto de 2026 el Reglamento obliga a avisar cuando un contenido es un deepfake. Pero etiquetarlo no lo hace legal: crear y difundir desnudos falsos de alguien sin consentimiento se sigue persiguiendo penalmente. Más en [la ley](informacio.html#llei).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "¿Cómo pueden prevenirlo los centros educativos?",
    resposta: "La prevención funciona mejor si empieza antes de que pase nada:\n\n- **Hablar de ello en clase con claridad**: es violencia sexual digital, hace daño de verdad y puede ser delito. En Estados Unidos, casi 1 de cada 5 adolescentes creía que era legal que un menor hiciera desnudos falsos de otra persona (Thorn, 2025).\n- **Educación afectivo-sexual, en igualdad y en uso responsable de la tecnología**: es la formación que el juzgado impuso a los menores responsables del caso de Almendralejo.\n- **Formar a los testigos**: no reenviar, avisar y dar apoyo a la víctima.\n- **Tener un protocolo claro**: a quién se avisa, cómo se protege a la víctima y cómo se guardan las pruebas sin volver a difundir la imagen.\n\nEl profesorado y las familias pueden pedir consejo al **017**, que también atiende a educadores. Más ideas en [prevención](informacio.html#prevencio) y en [las infografías para compartir](testimonis.html#infografies).",
    verificar: false
  }
];
