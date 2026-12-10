/* ==========================================================================
   FOLLETOS EN PDF (se generan en el navegador, no se envían a ningún sitio)
   --------------------------------------------------------------------------
   «portar» es la lista de comprobación que aparece al final del PDF.
   Las preguntas del formulario están en la página HTML correspondiente.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.fulletons = {
  victima: {
    titol: "Resumen de los hechos para la denuncia",
    subtitol: "Preparado por la persona afectada",
    intro: "Este resumen te ayuda a explicar lo que ha pasado en la comisaría sin tener que recordarlo todo de memoria. No es la denuncia oficial: la denuncia la recoge la policía. Llévalo impreso o en el móvil, junto con las pruebas. Puedes pedir que te acompañe una persona de confianza.",
    titolLlista: "Qué llevar a comisaría",
    portar: [
      "DNI, NIE o pasaporte.",
      "Este resumen (impreso o en el móvil).",
      "Las capturas de pantalla donde se vean la dirección web (URL), la fecha, la hora y el nombre de usuario de quien lo ha publicado o enviado.",
      "La lista de enlaces completos donde se ha publicado (copiados, no solo capturas).",
      "Las conversaciones y mensajes originales en el móvil, sin borrarlos.",
      "El dispositivo donde tienes los originales (móvil, ordenador).",
      "Si los hay: el nombre y el contacto de los testigos.",
      "Si ya lo has denunciado en las plataformas: el número de caso o los correos de respuesta.",
      "Si eres menor de edad: ir con tu padre, tu madre, la persona tutora o un adulto de confianza.",
      "Si quieres: una persona de confianza que te acompañe."
    ],
    notaFinal: "Recuerda: tienes derecho a recibir una copia certificada de la denuncia, a estar acompañada de una persona de tu elección y a ser informada de los servicios de apoyo y de cómo obtener asesoramiento jurídico. Si lo ha hecho tu pareja o expareja, o si eres mujer o menor y los hechos son un delito sexual, la asistencia jurídica gratuita está garantizada sea cual sea tu sueldo; en los demás casos, pregunta si te corresponde."
  },

  testimoni: {
    titol: "Resumen: he recibido un deepfake sexual de otra persona",
    subtitol: "Preparado por la persona que informa",
    intro: "Este resumen explica cómo te ha llegado el contenido para que la policía, el centro educativo o la plataforma puedan actuar sin que lo tengas que reenviar. No adjuntes la imagen.",
    titolLlista: "Antes de ir o de enviarlo",
    portar: [
      "DNI, NIE o pasaporte (si vas a la policía).",
      "Este resumen (impreso o en el móvil).",
      "Capturas del contexto: quién lo ha enviado, el nombre del grupo o canal, la fecha y la hora. Si puedes, que no se vea la imagen.",
      "Los enlaces completos, si los hay.",
      "El móvil con el mensaje original, sin reenviarlo ni borrarlo.",
      "Si aparece una persona menor de edad: NO hagas capturas ni guardes copias. Explica dónde está y la policía lo recuperará."
    ],
    notaFinal: "No reenvíes nunca la imagen, ni para avisar. Si aparece una persona menor, infórmalo directamente a la policía o a un adulto responsable del centro educativo."
  }
};
