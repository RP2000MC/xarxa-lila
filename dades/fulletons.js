/* ==========================================================================
   PDF SUMMARY SHEETS (created in the browser, never sent anywhere)
   --------------------------------------------------------------------------
   “portar” is the checklist that appears at the end of the PDF.
   The form questions are in the matching HTML page.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.fulletons = {
  victima: {
    titol: "Summary of what happened, for the police report",
    subtitol: "Prepared by the person affected",
    intro: "This summary helps you explain what happened at the police station without having to remember everything from memory. It is not the official police report: the police take the report. Bring it printed or on your phone, together with your evidence. You can ask a person you trust to come with you.",
    titolLlista: "What to bring to the police station",
    portar: [
      "ID document: DNI, NIE or passport.",
      "This summary (printed or on your phone).",
      "Screenshots showing the web address (URL), the date, the time and the username of whoever posted or sent it.",
      "The list of full links where it was posted (copied, not just screenshots).",
      "The original conversations and messages on your phone, without deleting them.",
      "The device where you keep the originals (phone, computer).",
      "If there are any: the names and contact details of witnesses.",
      "If you have already reported it to the platforms: the case number or the reply emails.",
      "If you are under 18: go with your father, mother, guardian or an adult you trust.",
      "If you want: a person you trust to come with you."
    ],
    notaFinal: "Remember: you have the right to receive a certified copy of your police report, to be accompanied by a person of your choice, and to be informed about support services and how to get legal advice. If it was your partner or ex-partner, or if you are a woman or a minor and the facts are a sexual offence, free legal aid is guaranteed whatever your income; in other cases, ask whether you qualify."
  },

  testimoni: {
    titol: "Summary: I received a sexual deepfake of another person",
    subtitol: "Prepared by the person reporting it",
    intro: "This summary explains how the content reached you, so that the police, the school or the platform can act without you having to forward it. Do not attach the image.",
    titolLlista: "Before you go or send it",
    portar: [
      "ID document: DNI, NIE or passport (if you are going to the police).",
      "This summary (printed or on your phone).",
      "Screenshots of the context: who sent it, the name of the group or channel, the date and the time. If you can, make sure the image itself is not visible.",
      "The full links, if there are any.",
      "Your phone with the original message, without forwarding or deleting it.",
      "If the person shown is under 18: do NOT take screenshots or keep copies. Explain where it is and the police will retrieve it."
    ],
    notaFinal: "Never forward the image, not even to warn someone. If the person shown is under 18, report it directly to the police or to a responsible adult at the school."
  }
};
