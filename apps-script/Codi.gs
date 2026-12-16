/**
 * Xarxa Lila — receptor del formulari «Comparteix un recurs»
 * ---------------------------------------------------------------------------
 * Google Apps Script. Rep l'enviament de la web, desa el fitxer (si n'hi ha)
 * en una carpeta PRIVADA de Google Drive, apunta l'enviament en un full de
 * càlcul (opcional) i us envia un correu perquè el reviseu entre iguals.
 *
 * Els fitxers es desen SENSE vista prèvia: tipus application/octet-stream i
 * nom acabat en «.revisar» (p. ex. «2026-12-16 1530 - document.pdf.revisar»).
 * Així Drive no en mostra cap miniatura, per si algú hi puja una imatge íntima.
 *
 * Instal·lació pas a pas: README.md → «Formulari → Gmail amb Google Apps Script».
 * No cal saber programar: només heu d'omplir els valors de CONFIG.
 * IMPORTANT: cada vegada que canvieu aquest codi, cal tornar-lo a desplegar
 * (Deploy → Manage deployments → llapis → Version: New version → Deploy; l'URL no canvia).
 */

var CONFIG = {
  // Correu on arriben els avisos (el Gmail del projecte)
  CORREU_DESTI: 'lilaxarxa@gmail.com',

  // ID de la carpeta de Google Drive on es desen els fitxers.
  // És el tros final de l'adreça de la carpeta: https://drive.google.com/drive/folders/AQUEST_TROS
  CARPETA_DRIVE_ID: '1TXwrwDwKaz26lEnBrycAjwVGRnI9IX5S',

  // (Opcional) ID d'un full de càlcul per portar el registre de revisió.
  // És el tros de l'adreça: https://docs.google.com/spreadsheets/d/AQUEST_TROS/edit  — deixeu-ho buit per no fer-lo servir.
  FULL_CALCUL_ID: '1Egz2zrId6lKZaHmePFc2eZ7P9k-AyoHIZg8zjHYt1Oc',

  MIDA_MAXIMA_MB: 10,
  ASSUMPTE: '[Xarxa Lila] Nou recurs per revisar',

  // Límits anti-abús (tots els enviaments junts)
  MAXIM_PER_HORA: 30, // enviaments per hora
  MAX_DIA: 40,        // enviaments per dia
  MAX_MB_DIA: 150     // MB de fitxers pujats per dia
};

var TIPUS_PERMESOS = ['enllac', 'document', 'infografia', 'organitzacio'];
var SECCIONS_PERMESES = ['victimes', 'testimonis', 'informacio', 'infografies', 'no-ho-se'];
var ZONA = 'Europe/Madrid';
var MB = 1024 * 1024;

// Columna «Estat» del full de revisió (la 11a)
var COL_ESTAT = 11;

function doGet() {
  return ContentService.createTextOutput('El receptor de Xarxa Lila funciona. Els enviaments arriben per POST des de la web.');
}

/**
 * Respostes: {ok:true} si tot va bé; si no, {ok:false, codi:...} amb un d'aquests codis:
 * "dades" (falten dades o no són vàlides), "mida" (fitxer massa gran),
 * "tipus" (tipus de fitxer no permès), "limit" (massa enviaments o sense quota), "error" (altres).
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) throw falla('dades');
    var d;
    try { d = JSON.parse(e.postData.contents); } catch (x) { throw falla('dades'); }
    if (!d || typeof d !== 'object') throw falla('dades');

    // Camp parany (honeypot): les persones no el veuen; els robots l'omplen.
    if (d.web) return resposta({ ok: true });
    // Enviat massa ràpid (menys de 3 s des que es va obrir el formulari): probablement un robot.
    if (typeof d.temps === 'number' && d.temps < 3000) return resposta({ ok: true });

    var net = {
      nom: talla(d.nom, 120),
      correu: talla(d.correu, 200),
      tipus: TIPUS_PERMESOS.indexOf(d.tipus) >= 0 ? d.tipus : 'enllac',
      url: talla(d.url, 2000),
      descripcio: talla(d.descripcio, 1000), // igual que el maxlength del formulari
      seccio: SECCIONS_PERMESES.indexOf(d.seccio) >= 0 ? d.seccio : 'no-ho-se'
    };
    if (!net.descripcio) throw falla('dades');
    if (net.url && !/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(net.url)) throw falla('dades');
    if (d.consentiment !== true) throw falla('dades');

    // Fitxer (opcional): només PDF, PNG o JPG, comprovat pels primers bytes, no pel nom.
    var bytes = null;
    var tipusFitxer = null;
    if (d.fitxer && d.fitxer.base64) {
      var b64 = String(d.fitxer.base64);
      // Primer una estimació barata, per no descodificar enviaments enormes.
      if (b64.length * 3 / 4 > CONFIG.MIDA_MAXIMA_MB * MB + 3) throw falla('mida');
      try { bytes = Utilities.base64Decode(b64); } catch (x) { throw falla('dades'); }
      if (bytes.length > CONFIG.MIDA_MAXIMA_MB * MB) throw falla('mida');
      tipusFitxer = detectaTipus(bytes);
      if (!tipusFitxer) throw falla('tipus');
      if (tipusFitxer.ext !== 'pdf' && net.tipus !== 'infografia') throw falla('tipus');
    }
    if (!net.url && !bytes) throw falla('dades');

    // Comptadors i quota de correu, abans de desar res.
    reservaEnviament(bytes ? bytes.length : 0);

    var ara = new Date();
    var marca = Utilities.formatDate(ara, ZONA, 'yyyy-MM-dd HHmm');

    // 1) Desa el fitxer, sense vista prèvia i sense el nom original (podria identificar qui l'envia).
    var fitxer = null;
    var nomFitxer = '';
    var enllacFitxer = '';
    var ambVistaPrevia = false;
    var fila = null;
    var errorFull = false;
    if (bytes) {
      nomFitxer = marca + ' - ' + net.tipus + '.' + tipusFitxer.ext + '.revisar';
      var carpeta = DriveApp.getFolderById(CONFIG.CARPETA_DRIVE_ID);
      fitxer = carpeta.createFile(Utilities.newBlob(bytes, 'application/octet-stream', nomFitxer));
    }

    // Des d'aquí, si alguna cosa falla abans d'enviar el correu, el fitxer va a la paperera:
    // res no es queda a Drive sense avís.
    try {
      if (fitxer) {
        fitxer.setDescription('Pendent de revisió. NO es publica fins que dues persones de l\'equip l\'hagin revisat. ' +
          'Llegiu primer la descripció del correu. Tipus real: ' + tipusFitxer.ext.toUpperCase() + '.');
        enllacFitxer = fitxer.getUrl(); // la carpeta és privada: només l'equip hi té accés
        // Si Drive hagués reconegut el tipus pel contingut, podria mostrar-ne la vista prèvia: el correu ho avisa.
        try { ambVistaPrevia = fitxer.getMimeType() !== 'application/octet-stream'; } catch (x) { ambVistaPrevia = true; }
      }

      // 2) Apunta'l al full. Si falla, el correu ho diu i l'enviament continua.
      if (CONFIG.FULL_CALCUL_ID) {
        try {
          fila = apuntaAlFull(ara, net, enllacFitxer);
        } catch (x) {
          errorFull = true;
          console.error('Full de càlcul: ' + (x && x.message ? x.message : x));
        }
      }

      // 3) Envia el correu.
      var opcions = {
        to: CONFIG.CORREU_DESTI,
        subject: CONFIG.ASSUMPTE,
        body: cosCorreu(net, nomFitxer, enllacFitxer, tipusFitxer, errorFull, ambVistaPrevia),
        name: 'Xarxa Lila (formulari)'
      };
      if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(net.correu)) opcions.replyTo = net.correu;
      MailApp.sendEmail(opcions);
    } catch (x) {
      console.error('Fitxer, full o correu: ' + (x && x.message ? x.message : x));
      if (fitxer) {
        try { fitxer.setTrashed(true); } catch (y) { console.error('Paperera: ' + (y && y.message ? y.message : y)); }
      }
      if (fila) marcaFila(fila, 'Error: correu no enviat' + (fitxer ? '; fitxer a la paperera' : ''));
      throw falla('error');
    }

    return resposta({ ok: true });
  } catch (err) {
    if (!(err && err.codi)) console.error(err && err.stack ? err.stack : String(err));
    return resposta({ ok: false, codi: (err && err.codi) || 'error' });
  }
}

function cosCorreu(net, nomFitxer, enllacFitxer, tipusFitxer, errorFull, ambVistaPrevia) {
  var linies = [
    'Nou recurs proposat a Xarxa Lila. Reviseu-lo entre iguals abans de publicar-lo.',
    '',
    'Tipus: ' + net.tipus,
    'Secció: ' + net.seccio,
    'Enllaç: ' + (net.url || '(cap)'),
    'Fitxer: ' + (nomFitxer ? nomFitxer + ' (' + tipusFitxer.ext.toUpperCase() + ')' : '(cap)')
  ];
  if (enllacFitxer) linies.push('A Drive: ' + enllacFitxer);
  linies.push(
    '',
    'Descripció:',
    net.descripcio,
    '',
    'Nom: ' + (net.nom || '(anònim)'),
    'Correu per al seguiment: ' + (net.correu || '(cap)')
  );
  if (errorFull) linies.push('', 'Atenció: no s\'ha pogut apuntar al full de revisió. Apunteu-lo a mà.');
  if (nomFitxer) {
    linies.push(
      '',
      'COM OBRIR EL FITXER (amb compte):',
      '1. Llegiu primer la descripció de dalt. El fitxer es desa sense vista prèvia: Drive no en mostra cap miniatura.',
      '2. Si sembla un recurs de debò, descarregueu-lo i traieu «.revisar» del final del nom per obrir-lo.',
      '3. Si podria ser una imatge íntima o un deepfake, NO l\'obriu: esborreu-lo de Drive i de la paperera sense mirar-lo.',
      '   Si hi pogués aparèixer una persona menor, informeu-ne la policia.'
    );
    if (ambVistaPrevia) {
      linies.push('', 'ATENCIÓ: Drive ha reconegut el tipus d\'aquest fitxer i potser en mostra la vista prèvia. No l\'obriu ni el previsualitzeu a Drive fins haver llegit la descripció.');
    }
  } else {
    linies.push(
      '',
      'Recordatori: si l\'enllaç porta a imatges íntimes o a un deepfake, no el reenvieu.',
      'Si hi apareix una persona menor, informeu-ne la policia.'
    );
  }
  return linies.join('\n');
}

function apuntaAlFull(data, net, enllacFitxer) {
  var full = SpreadsheetApp.openById(CONFIG.FULL_CALCUL_ID).getSheets()[0];
  if (full.getLastRow() === 0) {
    full.appendRow(['Data', 'Tipus', 'Secció', 'Enllaç', 'Fitxer', 'Descripció', 'Nom', 'Correu', 'Revisora 1', 'Revisora 2', 'Estat']);
  }
  var valors = [data, net.tipus, net.seccio, net.url, enllacFitxer, net.descripcio, net.nom, net.correu, '', '', 'Pendent'];
  full.appendRow(valors.map(celaSegura));
  return { full: full, num: full.getLastRow(), descripcio: net.descripcio };
}

// Marca l'estat de la fila, només si encara és la nostra (un altre enviament podria haver afegit files).
function marcaFila(fila, text) {
  try {
    if (String(fila.full.getRange(fila.num, 6).getValue()) === fila.descripcio) {
      fila.full.getRange(fila.num, COL_ESTAT).setValue(text);
    }
  } catch (x) {
    console.error('Marca fila: ' + (x && x.message ? x.message : x));
  }
}

// Evita que el full interpreti un text com a fórmula (=, +, -, @, tabulació o retorn al principi).
function celaSegura(v) {
  if (typeof v === 'string' && /^[=+\-@\t\r]/.test(v)) return '\'' + v;
  return v;
}

/**
 * Comprova i suma els comptadors (per hora, per dia i MB per dia) i la quota de correu.
 * Ho fa amb un bloqueig perquè dos enviaments alhora no es mengin el mateix forat.
 */
function reservaEnviament(midaBytes) {
  var bloqueig = LockService.getScriptLock();
  if (!bloqueig.tryLock(10000)) throw falla('limit');
  try {
    // Sense quota de correu no es desa res: el fitxer quedaria sense avís.
    if (MailApp.getRemainingDailyQuota() < 1) throw falla('limit');

    var ara = new Date();
    var cache = CacheService.getScriptCache();
    var clauHora = 'enviaments-' + Utilities.formatDate(ara, 'UTC', 'yyyyMMddHH');
    var nHora = Number(cache.get(clauHora) || 0) + 1;
    if (nHora > CONFIG.MAXIM_PER_HORA) throw falla('limit');

    // Els comptadors del dia van a les propietats del script (la memòria cau només dura 6 h).
    var props = PropertiesService.getScriptProperties();
    var dia = Utilities.formatDate(ara, ZONA, 'yyyyMMdd');
    var clauN = 'dia-' + dia + '-n';
    var clauBytes = 'dia-' + dia + '-bytes';
    var nDia = Number(props.getProperty(clauN) || 0) + 1;
    var bytesDia = Number(props.getProperty(clauBytes) || 0) + midaBytes;
    if (nDia > CONFIG.MAX_DIA) throw falla('limit');
    if (bytesDia > CONFIG.MAX_MB_DIA * MB) throw falla('limit');

    if (nDia === 1) esborraDiesVells(props, dia);
    var nous = {};
    nous[clauN] = String(nDia);
    nous[clauBytes] = String(bytesDia);
    props.setProperties(nous);
    cache.put(clauHora, String(nHora), 3600);
  } finally {
    bloqueig.releaseLock();
  }
}

function esborraDiesVells(props, dia) {
  props.getKeys().forEach(function (k) {
    if (k.indexOf('dia-') === 0 && k.indexOf('dia-' + dia + '-') !== 0) props.deleteProperty(k);
  });
}

function detectaTipus(bytes) {
  var b = function (i) { return bytes[i] & 0xFF; };
  if (bytes.length > 4 && b(0) === 0x25 && b(1) === 0x50 && b(2) === 0x44 && b(3) === 0x46) return { ext: 'pdf' };
  if (bytes.length > 8 && b(0) === 0x89 && b(1) === 0x50 && b(2) === 0x4E && b(3) === 0x47) return { ext: 'png' };
  if (bytes.length > 3 && b(0) === 0xFF && b(1) === 0xD8 && b(2) === 0xFF) return { ext: 'jpg' };
  return null;
}

function falla(codi) {
  var e = new Error(codi);
  e.codi = codi;
  return e;
}
function talla(s, max) { return String(s == null ? '' : s).trim().slice(0, max); }
function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Executeu aquesta funció una vegada des de l'editor per donar permisos i comprovar la configuració. */
function provaConfiguracio() {
  DriveApp.getFolderById(CONFIG.CARPETA_DRIVE_ID).getName();
  if (CONFIG.FULL_CALCUL_ID) SpreadsheetApp.openById(CONFIG.FULL_CALCUL_ID).getSheets()[0].getName();
  MailApp.sendEmail(CONFIG.CORREU_DESTI, '[Xarxa Lila] Prova del formulari', 'Si rebeu aquest correu, el receptor està ben configurat.');
  Logger.log('Tot correcte. Queden ' + MailApp.getRemainingDailyQuota() + ' correus per avui.');
}
