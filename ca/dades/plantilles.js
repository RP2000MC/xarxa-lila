/* ==========================================================================
   PLANTILLES DE MISSATGES (secció «Si l'has rebut»)
   --------------------------------------------------------------------------
   grup: "grup-xat"  → per aturar la difusió en un grup
         "victima"   → per parlar amb la persona afectada
         "adult"     → per avisar un adult o el centre educatiu
   «quan»: frase curta que explica quan fer-la servir (opcional).
   Les paraules entre [CLAUDÀTORS] s'han de canviar abans d'enviar.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.plantilles = [
  {
    grup: "grup-xat",
    titol: "Per aturar-ho al grup",
    quan: "Envia-ho al mateix grup on ha aparegut. No citis ni responguis el missatge de la imatge.",
    text: "Si us plau, no reenvieu aquesta imatge. És un deepfake: una imatge íntima falsa d'una persona real, feta sense el seu consentiment. Compartir-la li fa mal i pot ser delicte. Esborreu-la i denuncieu-la a l'app. Gràcies."
  },
  {
    grup: "grup-xat",
    titol: "Versió curta",
    quan: "Quan el grup va ràpid i cal tallar-ho de seguida.",
    text: "Atureu-ho aquí. No ho reenvieu ni ho comenteu: és una imatge falsa i íntima d'algú que no ha donat permís. Esborrem-la i denunciem-la."
  },
  {
    grup: "grup-xat",
    titol: "A la persona que administra el grup",
    quan: "En privat, a qui pot esborrar missatges o expulsar gent.",
    text: "Hola. Al grup [NOM DEL GRUP] han compartit una imatge íntima falsa d'una persona. Pots esborrar el missatge, treure qui l'ha enviat i recordar al grup que no es pot reenviar? Jo ja l'he denunciat a l'app."
  },
  {
    grup: "grup-xat",
    titol: "Si algú respon «només és una broma»",
    quan: "Per respondre sense entrar en discussions.",
    text: "No és una broma: és una persona real i això li pot destrossar el dia, el curs o la feina. Si no t'agradaria que ho fessin amb tu, no ho comparteixis."
  },
  {
    grup: "victima",
    titol: "Per avisar-la amb cura",
    quan: "Si creus que no ho sap i tens prou confiança. Pensa si és millor que ho faci algú més proper.",
    text: "Hola, [NOM]. Et volia avisar amb cura: he vist que circula una imatge falsa teva a [ON]. No l'he compartida ni ho faré. Sé que no és culpa teva. Si vols, et passo on i quan l'he vista perquè puguis denunciar-ho, i t'acompanyo en el que necessitis."
  },
  {
    grup: "victima",
    titol: "Per donar suport",
    quan: "Si ja ho sap. No li demanis detalls ni que t'ensenyi res.",
    text: "Estic aquí per a tu. El que t'han fet és violència i no és culpa teva. No cal que em responguis ara. Quan vulguis, t'ajudo a denunciar-ho o a buscar ajuda. El 016 és gratuït i no surt a la factura."
  },
  {
    grup: "adult",
    titol: "Per avisar un professor, una professora o un adult de confiança",
    quan: "Quan hi ha menors implicats o passa a l'institut, a la universitat o a la feina.",
    text: "Hola, [NOM]. Necessito explicar-te una cosa important: a [GRUP O XARXA] estan circulant imatges íntimes falses, fetes amb IA, d'una companya. Jo no les he guardades ni reenviades. Crec que cal activar el protocol del centre i avisar la policia. Et puc explicar on i quan les he vistes."
  }
];
