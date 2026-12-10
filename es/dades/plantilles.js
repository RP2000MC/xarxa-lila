/* ==========================================================================
   PLANTILLAS DE MENSAJES (sección «Si lo has recibido»)
   --------------------------------------------------------------------------
   grup: "grup-xat"  → para parar la difusión en un grupo
         "victima"   → para hablar con la persona afectada
         "adult"     → para avisar a un adulto o al centro educativo
   (los valores de grup son códigos: no se traducen)
   «quan»: frase corta que explica cuándo usarla (opcional).
   Las palabras entre [CORCHETES] se tienen que cambiar antes de enviar.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.plantilles = [
  {
    grup: "grup-xat",
    titol: "Para pararlo en el grupo",
    quan: "Envíalo al mismo grupo donde ha aparecido. No cites ni respondas al mensaje de la imagen.",
    text: "Por favor, no reenviéis esta imagen. Es un deepfake: una imagen íntima falsa de una persona real, hecha sin su consentimiento. Compartirla le hace daño y puede ser delito. Borradla y denunciadla en la app. Gracias."
  },
  {
    grup: "grup-xat",
    titol: "Versión corta",
    quan: "Cuando el grupo va rápido y hay que cortarlo enseguida.",
    text: "Paradlo aquí. No lo reenviéis ni lo comentéis: es una imagen falsa e íntima de alguien que no ha dado permiso. Borrémosla y denunciémosla."
  },
  {
    grup: "grup-xat",
    titol: "A la persona que administra el grupo",
    quan: "En privado, a quien puede borrar mensajes o expulsar a gente.",
    text: "Hola. En el grupo [NOMBRE DEL GRUPO] han compartido una imagen íntima falsa de una persona. ¿Puedes borrar el mensaje, sacar a quien la ha enviado y recordar al grupo que no se puede reenviar? Yo ya la he denunciado en la app."
  },
  {
    grup: "grup-xat",
    titol: "Si alguien responde «solo es una broma»",
    quan: "Para responder sin entrar en discusiones.",
    text: "No es una broma: es una persona real y esto le puede destrozar el día, el curso o el trabajo. Si no te gustaría que lo hicieran contigo, no lo compartas."
  },
  {
    grup: "victima",
    titol: "Para avisarla con cuidado",
    quan: "Si crees que no lo sabe y tienes bastante confianza. Piensa si es mejor que lo haga alguien más cercano.",
    text: "Hola, [NOMBRE]. Te quería avisar con cuidado: he visto que circula una imagen falsa tuya en [DÓNDE]. No la he compartido ni lo haré. Sé que no es culpa tuya. Si quieres, te paso dónde y cuándo la he visto para que puedas denunciarlo, y te acompaño en lo que necesites."
  },
  {
    grup: "victima",
    titol: "Para dar apoyo",
    quan: "Si ya lo sabe. No le pidas detalles ni que te enseñe nada.",
    text: "Estoy aquí para ti. Lo que te han hecho es violencia y no es culpa tuya. No hace falta que me respondas ahora. Cuando quieras, te ayudo a denunciarlo o a buscar ayuda. El 016 es gratuito y no aparece en la factura."
  },
  {
    grup: "adult",
    titol: "Para avisar a un profesor, una profesora o un adulto de confianza",
    quan: "Cuando hay menores implicados o pasa en el instituto, en la universidad o en el trabajo.",
    text: "Hola, [NOMBRE]. Necesito contarte algo importante: en [GRUPO O RED] están circulando imágenes íntimas falsas, hechas con IA, de una compañera. Yo no las he guardado ni reenviado. Creo que hay que activar el protocolo del centro y avisar a la policía. Te puedo explicar dónde y cuándo las he visto."
  }
];
