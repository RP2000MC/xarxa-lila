/* ==========================================================================
   FULLETONS EN PDF (es generen al navegador, no s'envien enlloc)
   --------------------------------------------------------------------------
   «portar» és la llista de comprovació que surt al final del PDF.
   Les preguntes del formulari són a la pàgina HTML corresponent.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.fulletons = {
  victima: {
    titol: "Resum dels fets per a la denúncia",
    subtitol: "Preparat per la persona afectada",
    intro: "Aquest resum t'ajuda a explicar el que ha passat a la comissaria sense haver de recordar-ho tot de memòria. No és la denúncia oficial: la denúncia la recull la policia. Porta'l imprès o al mòbil, juntament amb les proves. Pots demanar que t'acompanyi una persona de confiança.",
    titolLlista: "Què cal portar a la comissaria",
    portar: [
      "DNI, NIE o passaport.",
      "Aquest resum (imprès o al mòbil).",
      "Les captures de pantalla on es vegin l'adreça web (URL), la data, l'hora i el nom d'usuari de qui ho ha publicat o enviat.",
      "La llista d'enllaços complets on s'ha publicat (copiats, no només captures).",
      "Les converses i missatges originals al mòbil, sense esborrar-los.",
      "El dispositiu on tens els originals (mòbil, ordinador).",
      "Si n'hi ha: el nom i el contacte de testimonis.",
      "Si ja ho has denunciat a les plataformes: el número de cas o els correus de resposta.",
      "Si ets menor d'edat: anar-hi amb el pare, la mare, la persona tutora o un adult de confiança.",
      "Si vols: una persona de confiança que t'acompanyi."
    ],
    notaFinal: "Recorda: tens dret a rebre una còpia certificada de la denúncia, a estar acompanyada d'una persona de la teva elecció i a ser informada dels serveis de suport i de com obtenir assessorament jurídic. Si ho ha fet la teva parella o exparella, o si ets dona o menor i els fets són un delicte sexual, l'assistència jurídica gratuïta està garantida sigui quin sigui el teu sou; en els altres casos, pregunta si et correspon."
  },

  testimoni: {
    titol: "Resum: he rebut un deepfake sexual d'una altra persona",
    subtitol: "Preparat per la persona que n'informa",
    intro: "Aquest resum explica com t'ha arribat el contingut perquè la policia, el centre educatiu o la plataforma puguin actuar sense que l'hagis de reenviar. No hi adjuntis la imatge.",
    titolLlista: "Abans d'anar-hi o d'enviar-ho",
    portar: [
      "DNI, NIE o passaport (si vas a la policia).",
      "Aquest resum (imprès o al mòbil).",
      "Captures del context: qui ho ha enviat, el nom del grup o canal, la data i l'hora. Si pots, que no s'hi vegi la imatge.",
      "Els enllaços complets, si n'hi ha.",
      "El mòbil amb el missatge original, sense reenviar-lo ni esborrar-lo.",
      "Si hi apareix una persona menor d'edat: NO en facis captures ni en guardis còpies. Explica on és i la policia el recuperarà."
    ],
    notaFinal: "No reenviïs mai la imatge, ni per avisar. Si hi apareix una persona menor, informa-ho directament a la policia o a un adult responsable del centre educatiu."
  }
};
