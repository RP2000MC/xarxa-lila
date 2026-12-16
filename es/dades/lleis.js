/* ==========================================================================
   MARCO LEGAL (sección «Qué dice la ley», en informacio.html)
   --------------------------------------------------------------------------
   Cada norma es un bloque { … } separado por comas. Campos:
     ambit   → tiene que ser exactamente "Espanya", "Catalunya" o "UE"
               (son códigos: no se traducen; deciden en qué lista de la
               página aparece).
     norma   → nombre de la ley o reglamento.
     article → artículo o artículos concretos (puede quedar vacío: "").
     resum   → explicación en palabras sencillas. Admite **negrita**,
               [texto](https://…) para enlaces, líneas que empiezan
               por "- " para hacer una lista y una línea en blanco (\n\n)
               para empezar un párrafo nuevo.
     estat   → si está en vigor, pendiente, caducada… y desde cuándo.
     url     → enlace al texto oficial (BOE, Portal Jurídic/DOGC, EUR-Lex…).
     verificar → true = muestra la etiqueta «VERIFICAR CON LA LEY VIGENTE».
               Ponlo si una ley cambia o no se puede confirmar; sin él no hay etiqueta.
   estat empieza por el estado (Vigente, Caducado…) y termina con
   «Revisado el AAAA-MM-DD.»
   Datos revisados el 2026-12-15. Las leyes cambian: revisadlas a menudo
   (sobre todo a partir de 2027, cuando las nuevas Cortes pueden volver a
   presentar los proyectos de ley que caducaron).
   No uséis comillas dobles (") dentro de los textos: usad « ».
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.lleis = [

  /* ---------------------------- ESPAÑA ---------------------------- */
  {
    ambit: "Espanya",
    norma: "Código Penal",
    article: "Art. 197.7 (difusión de imágenes íntimas sin consentimiento)",
    resum: "Castiga a quien difunde o pasa a otras personas imágenes o vídeos íntimos tuyos que se habían obtenido **con tu consentimiento** en un espacio privado, si lo hace sin tu autorización y perjudica gravemente tu intimidad: de 3 meses a 1 año de prisión o multa de 6 a 12 meses. **Quien los recibe y los reenvía** también comete delito (multa de 1 a 3 meses), y la pena sube si el autor es o ha sido tu cónyuge o pareja (aunque no hayáis convivido), si la víctima es menor o tiene una discapacidad, o si lo hace por dinero. Para perseguirlo hace falta que la víctima (o su representante legal) lo denuncie, excepto si es menor o una persona con discapacidad que necesita especial protección, o si afecta a muchas personas (art. 201).\n\nEste artículo se pensó para imágenes reales. Un deepfake no se ha «obtenido» de ti, así que no es seguro que encaje, y por eso se suele usar el artículo 173.1.",
    estat: "Vigente. Redacción actual del art. 197.7 desde el 7 de octubre de 2022 (LO 10/2022, que añadió el párrafo sobre quien recibe las imágenes y las reenvía). Revisado el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a197"
  },
  {
    ambit: "Espanya",
    norma: "Código Penal",
    article: "Art. 173.1 (trato degradante)",
    resum: "Castiga a quien trata a otra persona de forma degradante y menoscaba gravemente su integridad moral: de 6 meses a 2 años de prisión. Como en España no hay ningún delito específico de deepfakes sexuales, **es la vía principal para perseguir a quien crea o difunde desnudos falsos**; si un caso encaja se decide caso por caso, según la gravedad del daño.\n\nEn el caso de Almendralejo (Badajoz), el Juzgado de Menores de Badajoz dictó el 20 de junio de 2024 una sentencia de conformidad contra 15 menores por 20 delitos contra la integridad moral y 20 de pornografía infantil, por haber manipulado y difundido imágenes de chicas menores desnudas. La medida fue un año de libertad vigilada con formación afectivo-sexual, en uso responsable de la tecnología y en igualdad ([nota del CGPJ](https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/Imponen-la-medida-de-libertad-vigilada-durante-un-ano-a-los-15-menores-acusados-de-manipular-y-difundir-imagenes-de-menores-desnudas-en-Badajoz)).",
    estat: "Vigente. Redacción actual desde el 29 de abril de 2023 (LO 4/2023); texto consolidado del BOE actualizado el 9 de abril de 2026. El proyecto que habría creado un delito específico de deepfakes sexuales (art. 173 bis, expediente 121/000052) caducó con la disolución de las Cortes (BOCG, 4 de noviembre de 2026). Revisado el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a173"
  },
  {
    ambit: "Espanya",
    norma: "Código Penal",
    article: "Art. 189 (material de abuso sexual infantil)",
    resum: "La definición legal incluye las **imágenes realistas** de una persona menor en conductas sexuales explícitas o de sus órganos sexuales con fines principalmente sexuales, y también el material en el que aparece alguien que parece menor (salvo que esa persona tuviera en realidad 18 años o más cuando se obtuvieron las imágenes). Por eso, las imágenes sexuales realistas de menores, aunque sean falsas o estén hechas con IA, también son material de abuso sexual infantil.\n\nProducirlo, difundirlo u ofrecerlo: de 1 a 5 años de prisión, y de 5 a 9 en casos agravados (por ejemplo, si la víctima tiene menos de 16 años o el material es especialmente degradante). Tenerlo para uso propio, o acceder a él a sabiendas por internet: de 3 meses a 1 año de prisión o multa de 6 meses a 2 años. El juez tiene que ordenar que se retiren o se bloqueen las webs que lo contengan. Si te llega, **no lo guardes ni lo reenvíes**: avisa directamente a la policía.",
    estat: "Vigente (última modificación por la LO 8/2021, vigente desde el 25 de junio de 2021). Revisado el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a189"
  },
  {
    ambit: "Espanya",
    norma: "Código Penal",
    article: "Arts. 169 y 171 (amenazas y chantaje)",
    resum: "Amenazar a alguien con causarle un mal que sea delito (por ejemplo, contra su intimidad, su libertad sexual o su honor) para exigirle dinero o imponerle cualquier otra condición: de 1 a 5 años de prisión si el agresor consigue lo que quiere y de 6 meses a 3 años si no; si la amenaza se hace por escrito, por teléfono o por cualquier medio de comunicación, la pena va a la mitad superior. Exigir dinero amenazando con revelar hechos de la vida privada que no son públicos y pueden perjudicar tu reputación (art. 171.2): de 2 a 4 años si entregas todo o parte de lo que te piden y de 4 meses a 2 años si no.\n\nEs lo que pasa en la sextorsión: **no pagues ni envíes nada**, guarda las pruebas y denúncialo. Qué artículo se aplica depende de los hechos, y lo valoran la policía, la fiscalía o una abogada.",
    estat: "Vigente (el art. 169 no ha cambiado desde 1996; el art. 171 se modificó por última vez con la LO 1/2015, vigente desde el 1 de julio de 2015). Revisado el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a169"
  },
  {
    ambit: "Espanya",
    norma: "Código Penal",
    article: "Art. 172 ter (acoso y perfiles falsos)",
    resum: "Castiga a quien acosa a una persona de forma insistente y reiterada (vigilándola o siguiéndola, contactando con ella por cualquier medio o a través de otras personas, haciendo un mal uso de sus datos…) y le altera la vida diaria: de 3 meses a 2 años de prisión o multa de 6 a 24 meses (de 6 meses a 2 años de prisión si la víctima es especialmente vulnerable). Si la víctima es la pareja o expareja del autor (aunque no hayan convivido), un familiar cercano u otra persona protegida por el art. 173.2: de 1 a 2 años de prisión o de 60 a 120 días de trabajos en beneficio de la comunidad.\n\nEl apartado 5 castiga a quien **usa tu imagen sin permiso para crear anuncios o perfiles falsos** en redes sociales, webs de contactos o cualquier medio público y te causa acoso o humillación: de 3 meses a 1 año de prisión o multa de 6 a 12 meses, en la mitad superior si la víctima es menor o tiene una discapacidad. Estos hechos solo se pueden perseguir si la víctima (o su representante legal) los denuncia. La ley hace una sola excepción: el acoso cuando la víctima es la pareja, la expareja u otra persona protegida por el art. 173.2. Por eso, si se trata de perfiles falsos, denúncialo siempre.",
    estat: "Vigente. Redacción actual desde el 2 de marzo de 2023 (LO 1/2023); el apartado 5 lo añadió la LO 10/2022. Revisado el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a172ter"
  },
  {
    ambit: "Espanya",
    norma: "Código Penal",
    article: "Arts. 208, 209 y 215 (injurias)",
    resum: "Las ofensas graves a la dignidad de una persona que perjudican su reputación o su autoestima pueden ser delito de injurias: multa de 6 a 14 meses si se hacen públicamente y de 3 a 7 meses si no. Solo son delito las injurias graves; acusar a alguien de hechos falsos es grave cuando el autor sabe que son falsos o actúa con temerario desprecio hacia la verdad (art. 208). Solo se puede perseguir si la persona ofendida presenta una querella, y si perdona al autor, el proceso se acaba, excepto cuando la víctima es menor o una persona con discapacidad que necesita especial protección (entonces el perdón no lo acaba; art. 130.1.5 del Código Penal). Para los desnudos falsos, la vía principal suele ser el delito contra la integridad moral (art. 173.1), que es más grave.",
    estat: "Vigente (el art. 209 no ha cambiado desde 1996; el art. 208 se modificó por última vez con la LO 1/2015, y el art. 215, con la LO 8/2021, vigente desde el 25 de junio de 2021). Revisado el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a208"
  },
  {
    ambit: "Espanya",
    norma: "Ley Orgánica 10/2022, de garantía integral de la libertad sexual",
    article: "Arts. 3, 10 y 50, y disposiciones finales 1.ª y 4.ª",
    resum: "Reconoce expresamente la **violencia sexual en el ámbito digital**, que incluye la difusión de actos de violencia sexual, la pornografía no consentida, la pornografía infantil y la extorsión sexual por medios tecnológicos. Obliga a la Agencia Española de Protección de Datos (AEPD) a garantizar un canal accesible y seguro para denunciar contenidos ilícitos en internet que menoscaben gravemente el derecho a la protección de datos personales (arts. 10.3 y 50.4). La AEPD gestiona el [Canal prioritario](https://www.aepd.es/canalprioritario), donde puedes pedir la retirada urgente de contenido sexual o violento publicado sin consentimiento.\n\nEn la investigación de delitos cometidos por internet, por teléfono o por otras tecnologías, también permite que el juez ordene desde las primeras diligencias, de oficio o a instancia de parte, **la retirada provisional de los contenidos ilícitos**, la interrupción provisional de los servicios que los ofrecen o su bloqueo provisional si están en el extranjero (art. 13 de la Ley de Enjuiciamiento Criminal, añadido por la disposición final 1.ª). Además, modificó el Código Penal (arts. 197.7 y 172 ter.5).",
    estat: "Vigente desde el 7 de octubre de 2022 (texto consolidado actualizado por última vez el 2 de agosto de 2024; las disposiciones citadas aquí no han cambiado). Revisado el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-14630"
  },
  {
    ambit: "Espanya",
    norma: "Proyecto de Ley Orgánica para la protección de las personas menores de edad en los entornos digitales",
    article: "Art. 173 bis del Código Penal (propuesto, NO aprobado)",
    resum: "El Gobierno lo presentó en el Congreso el 27 de marzo de 2025 (expediente 121/000052). Quería crear un **delito específico de deepfakes sexuales**. Según el texto original del Gobierno (BOCG, 11 de abril de 2025), castigaría a quien, sin autorización de la persona afectada y con la intención de menoscabar su integridad moral, difunda, exhiba o ceda imágenes de su cuerpo o audios de su voz generados, modificados o recreados con IA u otra tecnología para que parezcan reales, simulando situaciones sexuales o gravemente vejatorias: de 1 a 2 años de prisión (de 1 año y 6 meses a 2 años si la víctima es menor o una persona con discapacidad que necesita especial protección), en la mitad superior si se difunde por internet o por un medio de comunicación de forma que llegue a muchas personas. Los jueces también tendrían que ordenar la retirada o el bloqueo del contenido. La comisión del Congreso no llegó a terminar su informe sobre el proyecto.\n\n**No se llegó a aprobar** y el artículo 173 bis no existe en el Código Penal. Mientras tanto, estos hechos se suelen perseguir con los delitos que ya existen, sobre todo el de trato degradante (art. 173.1, de 6 meses a 2 años de prisión). Si lees que este delito «ya está aprobado», la información es errónea o antigua.",
    estat: "Caducado el 6 de octubre de 2026, sin aprobarse, por la disolución de las Cortes (Real Decreto 806/2026, BOE del 6 de octubre de 2026); la caducidad se publicó en el BOCG (serie D, núm. 610) el 4 de noviembre de 2026. No se trasladó a la nueva legislatura, cuyas Cortes se constituyen el 23 de diciembre de 2026: para sacarlo adelante se tendría que volver a presentar. Revisado el 2026-12-15.",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000052"
  },
  {
    ambit: "Espanya",
    norma: "Ley Orgánica 1/1982, de protección civil del derecho al honor, a la intimidad personal y familiar y a la propia imagen",
    article: "Arts. 7 y 9",
    resum: "Además de la vía penal, puedes reclamar por la **vía civil** contra las intromisiones ilegítimas en tu honor, tu intimidad o tu imagen. El juez puede ordenar que se detenga la intromisión y que se eviten otras nuevas, y concederte una **indemnización**, también por el daño moral; el perjuicio se presume una vez queda probada la intromisión (art. 9.3). Tienes 4 años para presentar la demanda, contados desde que la podías presentar; es un plazo de caducidad (estricto).\n\nLa ley no tiene ninguna norma específica sobre IA. Una nueva ley presentada en julio de 2026 para sustituirla (expediente 121/000103) habría considerado intromisión ilegítima usar o difundir la imagen o la voz de una persona creada, simulada o manipulada tecnológicamente para que parezca extremadamente real, pero no se aprobó.",
    estat: "Vigente (arts. 7 y 9 en su redacción actual desde el 23 de diciembre de 2010). La nueva ley presentada en julio de 2026 para sustituirla (expediente 121/000103), que incluía las imágenes y voces manipuladas tecnológicamente, caducó el 6 de octubre de 2026 sin aprobarse, con la disolución de las Cortes para las elecciones generales del 29 de noviembre de 2026 (Real Decreto 806/2026). Revisado el 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196"
  },

  /* --------------------------- CATALUÑA --------------------------- */
  {
    ambit: "Catalunya",
    norma: "Ley 5/2008, del derecho de las mujeres a erradicar la violencia machista (modificada por la Ley 17/2020)",
    article: "Arts. 4.2.f y 5 (quinto ámbito: digital); también el art. 2 y la disposición adicional decimotercera",
    resum: "Desde la reforma de 2020, la ley catalana reconoce la **violencia digital** como una forma de violencia machista: actos de violencia machista y misoginia en línea cometidos, instigados, amplificados o agravados a través de las tecnologías (redes sociales, webs, foros, correo, mensajería…) que afectan a la dignidad y los derechos de las mujeres. Incluye expresamente el ciberacoso, la suplantación de identidad, la **difusión no consentida de información personal o de contenidos íntimos** y el chantaje sexual por canales digitales.\n\nNo es una ley penal: garantiza que las mujeres (también niñas, adolescentes y mujeres trans) que sufren violencia digital y viven o trabajan en Cataluña, sea cual sea su nacionalidad o situación administrativa, tengan acceso a la atención, el asesoramiento y la recuperación de la red pública y gratuita de servicios catalanes contra la violencia machista (art. 2; se aplican igualmente la ley de extranjería y los requisitos de cada servicio). Una disposición adicional añadida en 2020 (la decimotercera) obliga al Gobierno de la Generalitat a impulsar, con el Consejo del Audiovisual de Cataluña (CAC), un acuerdo con las principales plataformas intermediarias de internet para crear vías rápidas y urgentes de denuncia y retirada de los contenidos de violencia machista digital, y una protección rápida para las víctimas.",
    estat: "Vigente. La violencia digital (arts. 4.2.f y 5) se añadió con la Ley 17/2020, de 22 de diciembre (DOGC núm. 8303, de 24 de diciembre de 2020), vigente desde el 13 de enero de 2021. En la sentencia STC 44/2024, el Tribunal Constitucional rechazó el recurso contra las formas de violencia del art. 4, también la digital, y recordó que no crean delitos; solo anuló otra disposición, sobre los partidos políticos. Según el Portal Jurídic, ninguna ley posterior ha modificado los arts. 4 o 5. Revisado el 2026-12-15.",
    url: "https://portaljuridic.gencat.cat/eli/es-ct/l/2008/04/24/5"
  },

  /* ------------------------ UNIÓN EUROPEA ------------------------ */
  {
    ambit: "UE",
    norma: "Reglamento General de Protección de Datos (Reglamento (UE) 2016/679, RGPD)",
    article: "Art. 17 (derecho de supresión)",
    resum: "Puedes pedir al responsable del tratamiento de tus datos (quien decide para qué y cómo se tratan: una web, una red social, un buscador…) que **los borre sin dilación indebida** cuando, entre otros motivos, se tratan de forma ilícita, o has retirado el consentimiento y no hay otra base legal para tratarlos (art. 17.1). Una imagen en la que se te reconoce es un dato personal (art. 4.1), también si está manipulada. Si los había hecho públicos, tiene que tomar medidas razonables, teniendo en cuenta la tecnología disponible y el coste, para informar a otros responsables de que has pedido que borren los enlaces a esos datos y sus copias (art. 17.2).\n\nEl derecho tiene excepciones (art. 17.3), por ejemplo cuando conservar los datos es necesario para la libertad de expresión e información, para cumplir una obligación legal o para formular, ejercer o defender reclamaciones. Te tienen que responder sin dilación indebida y como máximo en un mes; el plazo se puede alargar dos meses más si hace falta por la complejidad o el número de solicitudes, pero te lo tienen que decir dentro del primer mes (art. 12.3). Si no te responden, o se niegan, puedes reclamar a la Agencia Española de Protección de Datos (AEPD) (art. 77).",
    estat: "Aplicable desde el 25 de mayo de 2018 (art. 99.2). El artículo 17 no se ha modificado nunca. Revisado el 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
  },
  {
    ambit: "UE",
    norma: "Reglamento de Servicios Digitales (Reglamento (UE) 2022/2065, DSA)",
    article: "Art. 16 (notificación y acción), art. 20 (reclamaciones internas) y art. 22 (alertadores fiables)",
    resum: "Las redes sociales y los demás servicios de alojamiento tienen que ofrecer a cualquier persona una **forma electrónica y fácil de denunciar contenido que considere ilegal** (art. 16). Una buena denuncia explica por qué el contenido es ilegal, da la URL o las URL exactas e incluye tu nombre, tu correo y una declaración de que crees que es exacta y completa; el nombre y el correo no hacen falta si se trata de material de abuso sexual infantil. Si tu denuncia es lo bastante precisa y fundamentada para que un proveedor diligente vea que el contenido es ilegal sin un análisis jurídico detallado, se considera que el proveedor tiene conocimiento de ello, y a partir de entonces pierde su protección legal como servicio de alojamiento si no actúa con rapidez para retirar el contenido o bloquear el acceso (arts. 16.3 y 6). Tiene que confirmarte la recepción (si diste tus datos de contacto), decidir a tiempo y de forma diligente, no arbitraria y objetiva, y decirte qué ha decidido y cómo puedes recurrirlo.\n\nLas plataformas en línea tienen que permitirte reclamar contra su decisión por vía electrónica y gratis, con un sistema interno de reclamaciones, durante al menos seis meses después de la decisión (art. 20). También tienen que dar prioridad a las denuncias de los **alertadores fiables** (en inglés, trusted flaggers) que actúan en su ámbito de especialidad, y resolverlas sin retrasos indebidos (art. 22); son entidades a las que el coordinador de servicios digitales de su país ha reconocido esta condición. Los arts. 20 y 22 no se aplican a las plataformas en línea que son microempresas o pequeñas empresas, salvo que hayan sido designadas plataformas en línea de muy gran tamaño (art. 19).",
    estat: "Aplicable desde el 17 de febrero de 2024 a todos los servicios intermediarios (art. 93.2); las plataformas de muy gran tamaño designadas antes tuvieron que aplicarlo antes (art. 92). No se ha modificado. Revisado el 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj"
  },
  {
    ambit: "UE",
    norma: "Directiva (UE) 2024/1385, sobre la lucha contra la violencia contra las mujeres y la violencia doméstica",
    article: "Art. 5 (difusión no consentida de material íntimo o manipulado)",
    resum: "Obliga a todos los países de la UE a castigar penalmente estas conductas cuando son intencionadas:\n\n- hacer accesibles al público, por medios digitales y sin consentimiento, imágenes o vídeos de actividades sexuales explícitas o de las partes íntimas de una persona;\n- **crear, manipular o alterar material para que parezca que una persona realiza actividades sexuales explícitas (deepfakes sexuales)** y hacerlo accesible al público sin su consentimiento;\n- amenazar con hacer cualquiera de las dos cosas para obligar a alguien a hacer, aceptar o dejar de hacer algo.\n\nEn los dos primeros casos hace falta que la conducta pueda causar un daño grave a la víctima. La pena máxima tiene que ser, como mínimo, de 1 año de prisión, y las autoridades tienen que poder ordenar a las plataformas que retiren este material.",
    estat: "Vigente desde el 13 de junio de 2024. Plazo de transposición: 14 de junio de 2027. A 15 de diciembre de 2026, España todavía no ha creado el delito específico que pide el artículo 5 (no hay ninguna ley de transposición en el BOE y España no ha notificado a la UE medidas nacionales de transposición). Revisado el 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/dir/2024/1385/oj"
  },
  {
    ambit: "UE",
    norma: "Reglamento de Inteligencia Artificial (Reglamento (UE) 2024/1689, AI Act)",
    article: "Art. 50 (transparencia y deepfakes)",
    resum: "Quien usa de forma profesional sistemas de IA para generar o manipular imágenes, audios o vídeos que son deepfakes tiene que **avisar claramente** de que el contenido es artificial, como muy tarde la primera vez que se muestra, y los proveedores de IA generativa tienen que marcar lo que generan para que se pueda detectar automáticamente. Las multas pueden llegar a 15 millones de euros o al 3 % de la facturación mundial anual, la cifra que sea mayor (para las pymes y las pequeñas empresas de mediana capitalización, la que sea menor).\n\nEs una obligación de etiquetado, no una prohibición: **ponerle una etiqueta no hace legal un deepfake sexual sin consentimiento**, que sigue siendo delito, y la obligación de avisar no afecta al uso puramente personal. La ley española que tenía que desarrollarlo (expediente 121/000096) caducó el 6 de octubre de 2026, así que se aplica directamente el reglamento europeo.",
    estat: "Aplicable desde el 2 de agosto de 2026 (art. 50). Los proveedores de sistemas de IA generativa comercializados antes de esa fecha tenían hasta el 2 de diciembre de 2026 para cumplir el marcado legible por máquina (art. 50.2); ese periodo transitorio ya ha terminado. La obligación de avisar de los deepfakes (art. 50.4) no se aplazó. Revisado el 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
  },
  {
    ambit: "UE",
    norma: "Reglamento (UE) 2026/1744 (Ómnibus digital sobre IA), que modifica el Reglamento de IA",
    article: "Art. 5(1), letras ba) y bb), y art. 5(1a) y (1b) del Reglamento de IA (nuevas prácticas prohibidas)",
    resum: "Prohíbe comercializar o poner en servicio (vender u ofrecer, también gratis) sistemas de IA que creen o manipulen imágenes, vídeos o audios realistas de las **partes íntimas de una persona identificable o de esa persona en actividades sexuales sin su consentimiento explícito**. Incluye los sistemas hechos para eso y los que se pueden usar fácilmente para eso porque no tienen salvaguardas adecuadas. También prohíbe a los responsables del despliegue (personas u organizaciones que usan IA, salvo en una actividad puramente personal y no profesional, tal como los define el Reglamento de IA) usar cualquier sistema de IA con el fin de crear ese material. Según esas definiciones, el uso puramente personal queda fuera del Reglamento de IA, pero crear o difundir este material puede seguir siendo delito según el derecho penal. Además, prohíbe los sistemas de IA que generan material de abuso sexual infantil. A diferencia del artículo 50, aquí no basta con etiquetar: estas prácticas están prohibidas. Las multas pueden llegar a 35 millones de euros o al 7 % de la facturación mundial anual, la cifra que sea mayor (para las pymes, la que sea menor).",
    estat: "Vigente desde el 27 de julio de 2026 (publicado en el Diario Oficial de la UE, DO L 2026/1744, el 24 de julio de 2026). Las nuevas prohibiciones se aplican desde el 2 de diciembre de 2026. Revisado el 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
    verificar: false
  }
];
