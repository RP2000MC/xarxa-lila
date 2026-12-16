/* ==========================================================================
   FREQUENTLY ASKED QUESTIONS (FAQ)
   They appear as an accordion (they open when clicked) on each page:
     victimes.html    → grup: "victimes"
     testimonis.html  → grup: "testimonis"
     informacio.html  → grup: "informacio"

   HOW TO EDIT IT (no coding knowledge needed):
   - Each question is a block between { } with four fields:
       grup:      which page it appears on. It must be exactly "victimes",
                  "testimonis" or "informacio" (no accents; these are codes,
                  do not translate them).
       pregunta:  the text you see when it is closed.
       resposta:  the text you see when you open it.
       verificar: true  → the yellow VERIFY label appears (legal data or
                          data still to be checked against the official source).
                  false → it has already been checked.
   - Blocks are separated by a comma. The last block does NOT have a comma after it.
   - Texts go between double quotes "…". Inside them, use “ ” to quote
     something, never straight double quotes. The apostrophe (') is fine.
   - In the answer you can use:
       **bold**
       [link text](https://example.com)  or internal links such as
       [the steps](victimes.html#pas-3)
       \n\n  → new paragraph
       \n- (lines starting with “- ”) → list. The whole paragraph must be
              a list, with no normal text mixed in.
       [VERIFY: …] → placeholder that is highlighted in yellow.
   - Phone numbers were only included if they were confirmed during the
     research (December 2026). Check them before publishing.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.faq = [

  /* ---------------------------------------------------------------------
     IF IT HAPPENED TO YOU (victimes.html)
     --------------------------------------------------------------------- */
  {
    grup: "victimes",
    pregunta: "Will people believe it’s fake?",
    resposta: "That is a very understandable fear. Many of these images are very realistic and some people may have doubts at first. But **you don’t have to prove anything to anyone**: what matters is that it was made and shared without your consent.\n\nEven if everyone knew it was fake, the humiliation and the harm would be just as real. Specialised services, such as the Generalitat’s (Catalan Government’s) **SIE Digital**, deal precisely with cases of fake images made with AI. If you want to explain it to someone without having to search for the words, [the printable summary](victimes.html#fulleto) can help. See also [the most common myths](informacio.html#mites).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Can it be deleted completely?",
    resposta: "The truth is that it can’t always be guaranteed to disappear completely. But **its spread can be greatly reduced**, and the sooner you act, the better. Before anything else, [save the evidence](victimes.html#pas-2).\n\n- Report it on each platform using the “Report” option on the post.\n- Ask Google to stop showing it in search results. This doesn’t delete it from the website where it is, but it makes it much harder to find.\n- With [StopNCII](https://stopncii.org/) (if you were 18 or over in the image) or [Take It Down](https://takeitdown.ncmec.org/) (if you were under 18), a digital fingerprint is created on your device, without sending the image to anyone, so that participating platforms can block it. They don’t work on encrypted messaging services.\n- You can ask for the urgent removal of sexual content published without consent through the [AEPD’s Canal Prioritario](https://www.aepd.es/canalprioritario) (the priority channel of the Spanish Data Protection Agency).\n\nYou’ll find all the details in the section [Ask for it to be taken down](victimes.html#pas-3).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "If I’m being blackmailed, should I pay?",
    resposta: "**No.** Paying or sending what they ask for doesn’t guarantee that it will stop or that anything will be deleted.\n\n- Don’t pay, don’t send anything and don’t negotiate.\n- Don’t delete the conversation: take screenshots showing the profile, the date and the time, and save the links.\n- Stop replying and report the profile to the platform.\n- Report it to the Mossos d’Esquadra (the Catalan police) at any police station (24 hours a day). If you have questions first, you can write to their WhatsApp line for gender-based violence, **601 00 11 22**.\n\nThreatening someone with sharing intimate images, real or fake, to get money or anything else is a crime (usually threats, and sometimes others, depending on the facts). For support, you can call INCIBE’s **017** (Spain’s national cybersecurity helpline; free and confidential, every day from 8:00 to 23:00) or **SIE Digital** (**670 70 70 90**), the Catalan public service specialising in digital gender-based violence, including sextortion. If you are in danger right now, call **112**.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Is it a crime? Can I report it even if I don’t know who did it?",
    resposta: "Yes, you can report it. **You don’t need to know who did it**: explain everything you know and bring the evidence you have saved. Investigating it is the police’s job.\n\nAs of December 2026, Spain still has no specific offence for sexual deepfakes: the reform that would have created it lapsed when the Cortes Generales (the Spanish Parliament) were dissolved. But that **doesn’t mean it’s legal**. These acts have been prosecuted as an offence against moral integrity (degrading treatment) and, if the victim is a minor, as child sexual abuse material. Threats, blackmail and fake profiles using your image are also crimes. On top of that, through the civil courts you can ask for the sharing to be stopped and for compensation for the harm done.\n\nMore information in [the law](informacio.html#llei) and [how to report it](victimes.html#pas-4).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "Do I have to go to the police to get it removed?",
    resposta: "No. **Asking for removal and reporting it to the police are separate routes**, and you decide what you do and when.\n\nReporting it to the platforms, asking Google to remove it, using StopNCII or Take It Down, and the AEPD’s Canal Prioritario don’t require a police report. However, this AEPD channel doesn’t cover content that only circulates through messaging apps (WhatsApp, Telegram), direct messages on social networks or email: in those cases, the route is the police.\n\nReporting it can also help get it removed: for crimes committed online, a judge can order the provisional removal of the content. See [the steps for asking for it to be removed](victimes.html#pas-3) and [how to report it](victimes.html#pas-4).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "What if I’m under 18 in the image, or was at the time?",
    resposta: "It’s not your fault, and there is help designed for you.\n\n- If you are under 18, you can call the Fundación ANAR (**900 20 20 10**) or Infància Respon (**116 111**) for free, at any time.\n- If you are between 14 and 17, you can request removal yourself through the [AEPD’s Canal Prioritario for minors](https://sedeaepd.gob.es/sede-electronica/canal-prioritario-menores), without a digital certificate. It doesn’t cover content circulating through messaging apps (WhatsApp, Telegram) or direct messages on social networks.\n- If the image is from when you were under 18, even if you are now an adult, you can use [Take It Down](https://takeitdown.ncmec.org/) with the image you already have on your device.\n\nThe law treats realistic sexual images of minors as child sexual abuse material, even if they are fake or made with AI. That’s why you should **not download it or forward it, not even as evidence**: save the links and the names of the profiles sharing it, and tell a trusted adult or the police.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "If I ask for help, will my family or school find out?",
    resposta: "You decide who you tell. Support services such as **SIE Digital**, **017**, **016** or **900 900 120** are **confidential**, and you can call them first just to get information.\n\nOn many smartphones sold in Spain, calls to 016 are not saved in the call log. Even so, check your call history afterwards and delete the call if it appears. If you are under 18, the Fundación ANAR line (**900 20 20 10**) is also confidential. If you are a minor and are worried about what will happen if you report it, ask ANAR or 017 first; 017 also helps minors and families.\n\nThat said, telling someone you trust often helps a lot: you don’t have to carry all of this on your own. If you like, [the printable summary](victimes.html#fulleto) can help you explain it.",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "How much will it cost me? Do I need a lawyer?",
    resposta: "There are many **free** sources of help:\n\n- The 016, 017, 900 900 120 and ANAR (900 20 20 10) lines are free.\n- The Oficines d’Atenció a la Víctima del Delicte (Crime Victim Support Offices) inform and accompany you for free, even if you haven’t reported it: **900 12 18 84**, Monday to Friday from 8:00 to 22:00.\n- If the person who did it is your partner or ex-partner, or if you are a woman or a minor and the facts are treated as a sexual offence (for example, when the image shows a minor), you have the right to free legal aid whatever your income, from the moment you report it. In other cases it may depend on your income: the victim support offices can tell you whether you qualify.\n- StopNCII, Take It Down and the platforms’ reporting forms are free.\n\nIn Barcelona, the PIAD (Information and Support Points for Women) offer free legal and psychological advice to women over 16 (appointments on **900 922 357**).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "What if it was my partner or ex-partner?",
    resposta: "This is also **gender-based violence**, and you don’t have to put up with it. Using intimate images to humiliate you, control you or threaten you is digital violence, and the Catalan law on gender-based violence expressly recognises it.\n\nIf the image is real and your partner or ex-partner shared it, the penalty is higher. Harassment and threats towards a partner or ex-partner also carry specific, harsher penalties. And you have the right to free legal aid.\n\nYou can call **900 900 120** (24 hours, free and confidential) or **016**, or contact **SIE Digital** (**670 70 70 90**). If you feel in danger, call **112**. More information in [why it is gender-based violence](informacio.html#violencia-de-genere).",
    verificar: false
  },
  {
    grup: "victimes",
    pregunta: "I feel guilty and ashamed. Is that normal?",
    resposta: "Yes, it is very normal to feel this way. But **it is not your fault**. It’s not your fault that you posted photos, that you trusted someone or that you didn’t see it coming. The responsibility lies only with whoever created the image and whoever shares it.\n\nYou don’t have to go through this alone. Talking about it with someone you trust or with professionals can help a lot: **SIE Digital** offers psychological support, and **900 900 120** will listen to you at any time. If at any point you have thoughts of harming yourself, call **024** (free, 24 hours a day).\n\nGo at your own pace: see [Breathe](victimes.html#pas-1) and [Look for support](victimes.html#pas-5).",
    verificar: false
  },

  /* ---------------------------------------------------------------------
     IF YOU SAW OR RECEIVED IT (testimonis.html)
     --------------------------------------------------------------------- */
  {
    grup: "testimonis",
    pregunta: "Is it a crime if I just have it saved on my phone?",
    resposta: "It depends, and it’s worth being careful.\n\n- **If the person in the image is a minor**, simply having it can already be a crime, even if it is fake or made with AI: the law includes realistic sexual images of minors.\n- **Forwarding it** is what does the most harm. Since 2022, the Código Penal (Spanish Criminal Code) explicitly punishes anyone who receives real intimate images and forwards them without permission. Sharing fake ones can also be prosecuted as an offence against moral integrity.\n- If it is an adult, the biggest risk is that this copy gets shared again.\n\nThe safest thing is not to save it or forward it. Write down where you saw it (group, profile, who sent it, date), report the content and then delete it. If it shows a minor, tell a trusted adult or the police.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "I’ve already forwarded it. What do I do now?",
    resposta: "You can help stop it now, and that counts for a lot.\n\n- Don’t send it to anyone again.\n- Delete the messages you sent, if you still can.\n- Write to the people you sent it to and ask them to delete it and not pass it on.\n- Report the content to the platform.\n- If you know the victim, ask how you can help.\n\nForwarding intimate images without permission can have legal consequences, especially if the person is a minor. If you are worried, you can ask for free and confidential advice from **017**. And if you are a minor, tell a trusted adult.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "Should I tell the victim?",
    resposta: "In general, yes: it’s better for her to hear it from someone who listens than to find out by surprise. Do it **privately, tactfully and without sending her the image**. Tell her where and when you saw it.\n\nTell her it’s not her fault, that you believe her, and ask how you can help. Respect what she decides: she is the one who chooses the next steps. You can pass on [the printable summary](testimonis.html#fulleto) or [the steps for victims](victimes.html#passos).\n\nIf you don’t know her well, it may be better for someone close to her to do it.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "What if it’s a classmate or someone under 18?",
    resposta: "Then you need to be even more careful.\n\n- **Don’t save it or forward it**, not even to warn people: realistic sexual images of minors are considered child sexual abuse material, even if they are fake.\n- Tell a trusted adult: your family, your form tutor, the school management.\n- Report the content to the platform and, if necessary, to the police.\n\nFor advice there is **017** (it also helps minors, families and teachers), the Fundación ANAR (**900 20 20 10**) and Infància Respon (**116 111**). If it happens at a secondary school, the Catalan Department of Education has the Unitat de Suport a l’Alumnat en situació de Violència (USAV, support unit for students facing violence): **900 923 098** (Monday to Friday, 8:00 to 18:00 during the school year) or [email](mailto:usav.educacio@gencat.cat).\n\nIn the Almendralejo case (2023), 15 minors were found responsible for child pornography offences and offences against moral integrity. This is already a crime today.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "The group admin won’t delete it. What can I do?",
    resposta: "You don’t have to stop there. You have other options:\n\n- **Report the message or the group to the platform.** On WhatsApp, when you report a group the last five messages are sent and nobody in the group knows you reported it. On Telegram, tap or press and hold the message and choose “Report”.\n- Write down or take screenshots of where it appears (group name, who sent it, date) without forwarding the image. If it shows a minor, don’t capture the image.\n- Tell the victim, if you know her, or a trusted adult.\n- Report it to the police: the AEPD’s Canal Prioritario doesn’t cover content that only circulates through messaging apps.\n\nIf you decide to leave the group, do it after you have written everything down and reported it.",
    verificar: false
  },
  {
    grup: "testimonis",
    pregunta: "Can I report it anonymously?",
    resposta: "Partly, yes.\n\n- **On the platforms**: on WhatsApp, the person or group you report doesn’t find out. On X, anyone can report non-consensual intimate content, even if they are not the victim.\n- **Through the AEPD’s Canal Prioritario**, anyone who knows the content has been published can report it. The general form asks you to identify yourself (with a digital certificate or on paper); the form for minors aged 14 to 17 doesn’t need a digital certificate.\n- **To the police**, these acts have to be reported in person at a police station; for sexual or gender-based violence you don’t need an appointment. If you have questions before doing so, you can write to the Mossos’ WhatsApp line for gender-based violence (**601 00 11 22**).\n\nYou can also ask for confidential advice from **017**.",
    verificar: false
  },

  /* ---------------------------------------------------------------------
     UNDERSTAND IT (informacio.html)
     --------------------------------------------------------------------- */
  {
    grup: "informacio",
    pregunta: "Are deepfakes always illegal?",
    resposta: "Not all of them. A deepfake is any image, video or audio manipulated with AI, and some uses can be artistic or satirical. Since 2 August 2026, the European AI Act requires anyone using these systems professionally to clearly disclose that the content is a deepfake.\n\nWhat is **not legal** is creating and sharing sexual images of a real person without their consent. Spain still has no specific offence (the reform that would have created it lapsed in October 2026), but it is prosecuted as an offence against moral integrity and, if the person is a minor, as child sexual abuse material. The European Directive 2024/1385 requires member states to make it a criminal offence by 14 June 2027.\n\nLabelling it as fake **doesn’t make it legal**. More details in [the law](informacio.html#llei).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "Why do you call it gender-based violence?",
    resposta: "Because it almost always affects women and girls, and it is used to humiliate them, control them or blackmail them.\n\n- 99% of the people who appear in pornographic deepfakes are women (Security Hero, 2023).\n- 97% of the AI-generated child sexual abuse images that the Internet Watch Foundation assessed in 2025 showed girls (Internet Watch Foundation, 2026).\n- In Spain, about 7 in 10 (68.6%) of the minors who are victims in reported digital sexual offences are girls (Ministry of the Interior data, cited by Save the Children and by the Government of Spain, 2026).\n\nSince a 2020 reform, the Catalan law on gender-based violence includes digital violence, including the non-consensual sharing of intimate content. And EU Directive 2024/1385 requires EU countries, by 14 June 2027, to make it a crime to create or manipulate sexual deepfakes of a person without consent and make them public when this is likely to cause serious harm. More in [gender-based violence](informacio.html#violencia-de-genere) and [the data](informacio.html#dades).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "Can an AI detector tell if an image is fake?",
    resposta: "**You don’t need a detector to ask for help.** The removal routes accept both real and fake images: Google has a specific option for removing fake sexual images made with AI from its results, and StopNCII also accepts synthetic images. Whether it is real or fake, if it was shared without consent, the harm is real.\n\nDon’t upload the image to “detectors” or unknown websites to check it: every copy can multiply the harm.\n\nSince 2026, the European AI Act requires companies offering generative AI to mark what they generate in a way that a machine can detect.\n\nSee [how to recognise them](informacio.html#reconeixer).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "What do platforms have to do by law?",
    resposta: "Since 17 February 2024, the European Digital Services Act (DSA) requires platforms that host content to:\n\n- have an easy, electronic way for anyone to report illegal content;\n- decide diligently and objectively, and tell whoever reported it what they have decided;\n- offer an internal complaints route if you disagree (this applies to online platforms such as social networks);\n- handle reports from recognised “trusted flaggers” with priority.\n\nIn addition, the General Data Protection Regulation (GDPR) gives you the right to ask for images in which you can be recognised to be deleted, including manipulated ones, when they are used without a legal basis. If the platform doesn’t reply, you can complain to the Spanish Data Protection Agency (AEPD).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "Does the European AI Act ban these apps?",
    resposta: "Since 2 December 2026, largely yes. An amendment to the European AI Act (the so-called “Digital Omnibus”) bans offering AI systems that create realistic images, video or audio of an identifiable person’s intimate parts or sexual activity without their explicit consent, when they are made for that or lack adequate safeguards to prevent it. It also bans using any AI system to make that kind of material, and it bans systems that generate child sexual abuse material.\n\nIn addition, since 2 August 2026 the AI Act requires disclosure when content is a deepfake. But labelling it doesn’t make it legal: creating and sharing fake nudes of someone without consent is still prosecuted as a crime. More in [the law](informacio.html#llei).",
    verificar: false
  },
  {
    grup: "informacio",
    pregunta: "How can schools prevent it?",
    resposta: "Prevention works best if it starts before anything happens:\n\n- **Talk about it clearly in class**: it is digital sexual violence, it really hurts and it can be a crime. In the United States, almost 1 in 5 teenagers believed it was legal for a minor to make fake nudes of another person (Thorn, 2025).\n- **Education on relationships and sexuality, equality and responsible use of technology**: this is the training the court imposed on the minors responsible in the Almendralejo case.\n- **Train bystanders**: don’t forward, speak up and support the victim.\n- **Have a clear protocol**: who is told, how the victim is protected and how evidence is kept without sharing the image again.\n\nTeachers and families can ask **017** for advice; it also helps educators. More ideas in [prevention](informacio.html#prevencio) and [the infographics to share](testimonis.html#infografies).",
    verificar: false
  }
];
