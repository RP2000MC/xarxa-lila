/* ==========================================================================
   LEGAL FRAMEWORK (section “What the law says”, in informacio.html)
   --------------------------------------------------------------------------
   Each law is a { … } block, separated by commas. Fields:
     ambit   → must be exactly "Espanya", "Catalunya" or "UE"
               (these are codes: they decide which list on the page it goes in;
               do not translate them).
     norma   → name of the law or regulation.
     article → the specific article or articles (can be left empty: "").
     resum   → explanation in plain words. Accepts **bold**,
               [text](https://…) for links, lines starting with
               "- " to make a list, and a blank line (\n\n)
               to start a new paragraph.
     estat   → whether it is in force, pending, lapsed… and since when.
     url     → link to the official text (BOE, Portal Jurídic/DOGC, EUR-Lex…).
     verificar → true = shows the “VERIFY AGAINST CURRENT LAW” label. Set it
               when a law changes or can't be confirmed; without it there is no label.
   estat starts with the status (In force, Lapsed…) and ends with
   “Reviewed on YYYY-MM-DD.”
   Data reviewed on 2026-12-15. Laws change: review them often
   (especially from 2027 onwards, when the new Cortes Generales may
   reintroduce the bills that lapsed).
   Don't use straight double quotes (") inside the texts: use “ ” instead.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.lleis = [

  /* ----------------------------- SPAIN ----------------------------- */
  {
    ambit: "Espanya",
    norma: "Código Penal (Spanish Criminal Code)",
    article: "Art. 197.7 (sharing intimate images without consent)",
    resum: "Punishes anyone who shares or passes on to other people intimate images or videos of you that were obtained **with your consent** in a private setting, if they do so without your permission and it seriously harms your privacy: 3 months to 1 year in prison or a fine of 6 to 12 months. **Anyone who receives them and forwards them** also commits an offence (a fine of 1 to 3 months), and the penalty is higher if the offender is or has been your spouse or partner (even if you never lived together), if the victim is a minor or has a disability, or if it is done for money. To prosecute it, the victim (or their legal representative) must report it, except when the victim is a minor or a person with a disability who needs special protection, or when many people are affected (art. 201).\n\nThis article was designed for real images. A deepfake was not “obtained” from you, so it is not certain that it applies, which is why article 173.1 is usually used instead.",
    estat: "In force. Current wording of art. 197.7 since 7 October 2022 (LO 10/2022, which added the paragraph on people who receive the images and forward them). Reviewed on 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a197"
  },
  {
    ambit: "Espanya",
    norma: "Código Penal (Spanish Criminal Code)",
    article: "Art. 173.1 (degrading treatment)",
    resum: "Punishes anyone who treats another person in a degrading way and seriously harms their moral integrity: 6 months to 2 years in prison. As Spain has no specific offence for sexual deepfakes, **this is the main route for prosecuting people who create or share fake nudes**; whether a case fits is decided case by case, depending on how serious the harm is.\n\nIn the Almendralejo case (Badajoz), on 20 June 2024 the Badajoz Juvenile Court issued a judgment by agreement against 15 minors for 20 offences against moral integrity and 20 offences of child pornography, for manipulating and sharing nude images of underage girls. The measure was one year of supervised probation with education on relationships and sexuality, responsible use of technology and equality ([CGPJ press note](https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/Imponen-la-medida-de-libertad-vigilada-durante-un-ano-a-los-15-menores-acusados-de-manipular-y-difundir-imagenes-de-menores-desnudas-en-Badajoz)).",
    estat: "In force. Current wording since 29 April 2023 (LO 4/2023); BOE consolidated text updated on 9 April 2026. The bill that would have created a specific offence for sexual deepfakes (art. 173 bis, file 121/000052) lapsed when the Cortes Generales were dissolved (BOCG, 4 November 2026). Reviewed on 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a173"
  },
  {
    ambit: "Espanya",
    norma: "Código Penal (Spanish Criminal Code)",
    article: "Art. 189 (child sexual abuse material)",
    resum: "The legal definition includes **realistic images** of a minor engaged in explicit sexual conduct or of their sexual organs for primarily sexual purposes, as well as material showing someone who appears to be a minor (unless that person was in fact 18 or over when the images were obtained). This means that realistic sexual images of minors, even if they are fake or made with AI, are also child sexual abuse material.\n\nProducing, sharing or offering it: 1 to 5 years in prison, and 5 to 9 years in aggravated cases (for example, if the victim is under 16 or the material is especially degrading). Possessing it for your own use, or knowingly accessing it online: 3 months to 1 year in prison or a fine of 6 months to 2 years. The judge must order the removal or blocking of websites that contain it. If it reaches you, **don’t save it or forward it**: tell the police directly.",
    estat: "In force (last amended by LO 8/2021, in force since 25 June 2021). Reviewed on 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a189"
  },
  {
    ambit: "Espanya",
    norma: "Código Penal (Spanish Criminal Code)",
    article: "Arts. 169 and 171 (threats and blackmail)",
    resum: "Threatening someone with harm that would be a crime (for example, against their privacy, their sexual freedom or their honour) in order to demand money or impose any other condition: 1 to 5 years in prison if the abuser gets what they want and 6 months to 3 years if not; if the threat is made in writing, by phone or by any means of communication, the penalty is in the upper half of that range. Demanding money by threatening to reveal facts about your private life that are not publicly known and could damage your reputation (art. 171.2): 2 to 4 years if you hand over all or part of what they ask for and 4 months to 2 years if you don’t.\n\nThis is what happens in sextortion: **don’t pay and don’t send anything**, keep the evidence and report it. Which article applies depends on the facts, and that is assessed by the police, the public prosecutor or a lawyer.",
    estat: "In force (art. 169 unchanged since 1996; art. 171 last amended by LO 1/2015, in force since 1 July 2015). Reviewed on 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a169"
  },
  {
    ambit: "Espanya",
    norma: "Código Penal (Spanish Criminal Code)",
    article: "Art. 172 ter (stalking and fake profiles)",
    resum: "Punishes anyone who harasses a person insistently and repeatedly (watching or following them, contacting them by any means or through other people, misusing their personal data…) and disrupts their daily life: 3 months to 2 years in prison or a fine of 6 to 24 months (6 months to 2 years in prison if the victim is especially vulnerable). If the victim is the offender’s partner or ex-partner (even if they never lived together), a close family member or another person protected by art. 173.2: 1 to 2 years in prison or 60 to 120 days of community service.\n\nSection 5 punishes anyone who **uses your image without permission to create fake adverts or profiles** on social media, dating websites or any public medium, causing you harassment or humiliation: 3 months to 1 year in prison or a fine of 6 to 12 months, in the upper half of that range if the victim is a minor or has a disability. These acts can only be prosecuted if the victim (or their legal representative) files a complaint. The law makes one exception: stalking when the victim is a partner, ex-partner or another person protected by art. 173.2. So for fake profiles, always report it.",
    estat: "In force. Current wording since 2 March 2023 (LO 1/2023); section 5 was added by LO 10/2022. Reviewed on 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a172ter"
  },
  {
    ambit: "Espanya",
    norma: "Código Penal (Spanish Criminal Code)",
    article: "Arts. 208, 209 and 215 (insults to dignity, injurias)",
    resum: "Serious attacks on a person’s dignity that damage their reputation or self-esteem can be the offence of injurias: a fine of 6 to 14 months if done publicly and 3 to 7 months if not. Only serious injurias are an offence; accusing someone of false facts counts as serious when the offender knows they are false or acts with reckless disregard for the truth (art. 208). It can only be prosecuted if the person offended files a private criminal complaint (querella), and if they forgive the offender, the case ends, except when the victim is a minor or a person with a disability who needs special protection (then forgiveness does not end it; art. 130.1.5 of the Código Penal). For fake nudes, the main route is usually the offence against moral integrity (art. 173.1), which is more serious.",
    estat: "In force (art. 209 unchanged since 1996; art. 208 last amended by LO 1/2015; art. 215 last amended by LO 8/2021, in force since 25 June 2021). Reviewed on 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a208"
  },
  {
    ambit: "Espanya",
    norma: "Ley Orgánica 10/2022, de garantía integral de la libertad sexual (Organic Law on the comprehensive guarantee of sexual freedom)",
    article: "Arts. 3, 10 and 50, and final provisions 1 and 4",
    resum: "It expressly recognises **sexual violence in the digital sphere**, which includes sharing acts of sexual violence, non-consensual pornography, child pornography and sexual extortion through technology. It requires the Spanish Data Protection Agency (AEPD) to guarantee an accessible and secure channel for reporting illegal content online that seriously harms the right to the protection of personal data (arts. 10.3 and 50.4). The AEPD runs the [Canal Prioritario](https://www.aepd.es/canalprioritario) (priority channel), where you can ask for the urgent removal of sexual or violent content published without consent.\n\nIn the investigation of crimes committed through the internet, the phone or other technologies, it also allows the judge to order from the very first steps, on their own initiative or at a party’s request, **the provisional removal of illegal content**, the provisional suspension of the services offering it, or provisional blocking when they are located abroad (art. 13 of the Ley de Enjuiciamiento Criminal, the Criminal Procedure Act, added by final provision 1). In addition, it amended the Código Penal (arts. 197.7 and 172 ter.5).",
    estat: "In force since 7 October 2022 (consolidated text last updated on 2 August 2024; the provisions cited here have not changed). Reviewed on 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-14630"
  },
  {
    ambit: "Espanya",
    norma: "Proyecto de Ley Orgánica para la protección de las personas menores de edad en los entornos digitales (bill on protecting minors in digital environments)",
    article: "Art. 173 bis of the Código Penal (proposed, NOT passed)",
    resum: "The Government introduced it in Congress on 27 March 2025 (file 121/000052). It aimed to create a **specific offence of sexual deepfakes**. In the Government’s original text (BOCG, 11 April 2025), it would have punished anyone who, without the person’s authorisation and intending to harm their moral integrity, spreads, displays or hands over images of their body or recordings of their voice that were generated, modified or recreated with AI or other technology so that they look real, simulating sexual or seriously humiliating situations: 1 to 2 years in prison (1 year and 6 months to 2 years if the victim is a minor or a person with a disability in need of special protection), in the upper half of that range if it is spread online or through the media so that many people can see it. Judges would also have had to order the content to be removed or blocked. The Congress committee never finished its report on the bill.\n\n**It was never passed** and article 173 bis does not exist in the Código Penal. In the meantime, these acts are usually prosecuted under existing offences, above all degrading treatment (art. 173.1, 6 months to 2 years in prison). If you read that this offence “has already been passed”, the information is wrong or out of date.",
    estat: "Lapsed on 6 October 2026, without being passed, when the Cortes Generales (the Spanish Parliament) were dissolved (Real Decreto 806/2026, BOE of 6 October 2026); the lapse was published in the BOCG (Official Gazette of the Cortes Generales, series D, no. 610) on 4 November 2026. It was not carried over to the new legislature, whose Cortes Generales are constituted on 23 December 2026: to move it forward, it would have to be reintroduced. Reviewed on 2026-12-15.",
    url: "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121/000052"
  },
  {
    ambit: "Espanya",
    norma: "Ley Orgánica 1/1982, de protección civil del derecho al honor, a la intimidad personal y familiar y a la propia imagen (Organic Law on the civil protection of the right to honour, personal and family privacy and one’s own image)",
    article: "Arts. 7 and 9",
    resum: "Besides the criminal route, you can take **civil action** against unlawful intrusions into your honour, your privacy or your image. The judge can order the intrusion to stop and new ones to be prevented, and award you **compensation**, including for non-material harm (moral damage); harm is presumed once the intrusion has been proven (art. 9.3). You have 4 years to file the claim, counted from when you could have filed it; this is a strict time limit (caducidad).\n\nThe law has no specific rule on AI. A new law presented in July 2026 to replace it (file 121/000103) would have made it an unlawful intrusion to use or share a person’s image or voice created, simulated or technologically manipulated to look extremely real, but it was not passed.",
    estat: "In force (arts. 7 and 9 in their current wording since 23 December 2010). The bill presented in July 2026 to replace it (file 121/000103), which covered technologically manipulated images and voices, lapsed on 6 October 2026 without being passed, when Parliament was dissolved for the general election of 29 November 2026 (Real Decreto 806/2026). Reviewed on 2026-12-15.",
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196"
  },

  /* --------------------------- CATALONIA --------------------------- */
  {
    ambit: "Catalunya",
    norma: "Llei 5/2008, del dret de les dones a erradicar la violència masclista (Catalan law on women’s right to eradicate gender-based violence), amended by Llei 17/2020",
    article: "Arts. 4.2.f and 5 (fifth sphere: digital); also art. 2 and additional provision 13",
    resum: "Since the 2020 reform, Catalan law has recognised **digital violence** as a form of gender-based violence: acts of gender-based violence and misogyny online that are committed, instigated, amplified or made worse through technology (social media, websites, forums, email, messaging apps…) and that affect women’s dignity and rights. It expressly includes cyberstalking, identity theft, the **non-consensual sharing of personal information or intimate content** and sexual blackmail through digital channels.\n\nIt is not a criminal law: it guarantees that women (including girls, teenagers and trans women) who suffer digital violence and live or work in Catalonia, whatever their nationality or administrative status, have access to care, advice and recovery from the free public network of Catalan services against gender-based violence (art. 2; immigration law and the specific requirements of each service still apply). An additional provision added in 2020 (Disposició addicional tretzena) requires the Generalitat (the Catalan Government), with the Catalan Audiovisual Council (CAC), to promote an agreement with the main internet intermediary platforms, to set up fast, urgent ways to report and remove content linked to digital gender-based violence, and fast protection for victims.",
    estat: "In force. Digital violence (arts. 4.2.f and 5) was added by Llei 17/2020, of 22 December (DOGC no. 8303, 24 December 2020), in force since 13 January 2021. In ruling STC 44/2024 the Constitutional Court rejected the challenge to the forms of violence in art. 4, digital violence included, and noted that they create no criminal offences; it annulled only a separate provision on political parties. According to the Portal Jurídic, no later law has amended arts. 4 or 5. Reviewed on 2026-12-15.",
    url: "https://portaljuridic.gencat.cat/eli/es-ct/l/2008/04/24/5"
  },

  /* ------------------------- EUROPEAN UNION ------------------------- */
  {
    ambit: "UE",
    norma: "General Data Protection Regulation (Regulation (EU) 2016/679, GDPR)",
    article: "Art. 17 (right to erasure)",
    resum: "You can ask the controller of your data (whoever decides why and how they are processed: a website, a social network, a search engine…) to **delete them without undue delay** when, among other reasons, they are being processed unlawfully, or you have withdrawn your consent and there is no other legal basis for the processing (art. 17.1). An image in which you can be recognised is personal data (art. 4.1), even if it has been manipulated. If they had made the data public, they must take reasonable steps, taking account of available technology and cost, to tell other controllers that you have asked them to erase links to and copies of the data (art. 17.2).\n\nThe right has exceptions (art. 17.3), for example when keeping the data is necessary for freedom of expression and information, to comply with a legal obligation, or to establish, exercise or defend legal claims. They must answer without undue delay and within one month; this can be extended by two more months if needed because of the complexity or number of requests, but they must tell you within the first month (art. 12.3). If they don’t answer, or refuse, you can complain to the Spanish Data Protection Agency (AEPD) (art. 77).",
    estat: "Applicable since 25 May 2018 (art. 99.2). Article 17 has never been amended. Reviewed on 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
  },
  {
    ambit: "UE",
    norma: "Digital Services Act (Regulation (EU) 2022/2065, DSA)",
    article: "Art. 16 (notice and action), art. 20 (internal complaints) and art. 22 (trusted flaggers)",
    resum: "Social networks and other hosting services must give anyone an **easy, electronic way to report content they consider illegal** (art. 16). A useful report explains why the content is illegal, gives the exact URL or URLs, and includes your name and email and a statement that you believe it is accurate and complete; name and email are not required for child sexual abuse material. If your report is precise and well-substantiated enough for a diligent provider to see that the content is illegal without a detailed legal examination, the provider is considered to know about it, and from then on it loses its legal protection as a host if it does not act quickly to remove the content or block access to it (arts. 16.3 and 6). It must confirm receipt (if you gave contact details), decide in a timely, diligent, non-arbitrary and objective way, and tell you its decision and how you can challenge it.\n\nOnline platforms must let you challenge their decision electronically and free of charge through an internal complaint-handling system, for at least six months after the decision (art. 20). They must also give priority to reports from **trusted flaggers** acting within their area of expertise, and decide on them without undue delay (art. 22); trusted flaggers are organisations to which the Digital Services Coordinator of their country has awarded that status. Arts. 20 and 22 do not apply to online platforms that are micro or small enterprises, unless they have been designated very large online platforms (art. 19).",
    estat: "Applicable since 17 February 2024 to all intermediary services (art. 93.2); very large platforms designated earlier had to apply it sooner (art. 92). It has not been amended. Reviewed on 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj"
  },
  {
    ambit: "UE",
    norma: "Directive (EU) 2024/1385 on combating violence against women and domestic violence",
    article: "Art. 5 (non-consensual sharing of intimate or manipulated material)",
    resum: "It requires every EU country to make the following conduct a criminal offence when it is intentional:\n\n- making images or videos of explicit sexual activities or of a person’s intimate parts accessible to the public, by digital means and without consent;\n- **creating, manipulating or altering material to make it look as if a person is engaged in explicit sexual activities (sexual deepfakes)** and making it accessible to the public without their consent;\n- threatening to do either of these things in order to force someone to do, accept or refrain from doing something.\n\nIn the first two cases, the conduct must be likely to cause serious harm to the victim. The maximum penalty must be at least 1 year in prison, and the authorities must be able to order platforms to remove this material.",
    estat: "In force since 13 June 2024. Transposition deadline: 14 June 2027. As of 15 December 2026, Spain has not yet created the specific offence required by article 5 (there is no transposing law in the BOE, and Spain has notified no national transposition measures to the EU). Reviewed on 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/dir/2024/1385/oj"
  },
  {
    ambit: "UE",
    norma: "Artificial Intelligence Act (Regulation (EU) 2024/1689, AI Act)",
    article: "Art. 50 (transparency and deepfakes)",
    resum: "Anyone who uses AI systems professionally to generate or manipulate images, audio or video that are deepfakes must **clearly disclose** that the content is artificial, at the latest the first time it is shown, and providers of generative AI must mark what they generate so that it can be detected automatically. Fines can reach 15 million euros or 3 % of worldwide annual turnover, whichever is higher (for SMEs and small mid-cap companies, whichever is lower).\n\nIt is a labelling obligation, not a ban: **adding a label does not make a non-consensual sexual deepfake legal**, which remains a crime, and the obligation to disclose does not cover purely personal use. The Spanish law that was meant to implement it (file 121/000096) lapsed on 6 October 2026, so the European regulation applies directly.",
    estat: "Applicable since 2 August 2026 (art. 50). Providers of generative AI systems placed on the market before that date had until 2 December 2026 to comply with machine-readable marking (art. 50.2); that transitional period has now ended. The obligation to disclose deepfakes (art. 50.4) was not postponed. Reviewed on 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
  },
  {
    ambit: "UE",
    norma: "Regulation (EU) 2026/1744 (Digital Omnibus on AI), amending the AI Act",
    article: "Art. 5(1), points (ba) and (bb), and Art. 5(1a) and (1b) of the AI Act (new prohibited practices)",
    resum: "It bans placing on the market or putting into service (selling or offering, including for free) AI systems that create or manipulate realistic images, video or audio of an **identifiable person’s intimate parts or of them in sexual activity without their explicit consent**. This covers systems built for that purpose and systems that can easily be used for it without adequate safeguards. It also bans deployers (people or organisations using AI, except in a purely personal, non-professional activity, as the AI Act defines them) from using any AI system for the purpose of making that material. Under those definitions purely personal use falls outside the AI Act, but making or sharing this material can still be a crime under criminal law. It also bans AI systems that generate child sexual abuse material. Unlike article 50, labelling is not enough here: these practices are prohibited. Fines can reach 35 million euros or 7 % of worldwide annual turnover, whichever is higher (for SMEs, whichever is lower).",
    estat: "In force since 27 July 2026 (published in the Official Journal of the EU, OJ L 2026/1744, on 24 July 2026). The new bans have applied since 2 December 2026. Reviewed on 2026-12-15.",
    url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
    verificar: false
  }
];
