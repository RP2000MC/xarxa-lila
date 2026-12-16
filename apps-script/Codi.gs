/**
 * Xarxa Lila — receptor del formulari «Comparteix un recurs»
 * ---------------------------------------------------------------------------
 * Google Apps Script. Rep l'enviament de la web, desa el fitxer (si n'hi ha)
 * en una carpeta PRIVADA de Google Drive, apunta l'enviament en un full de
 * càlcul (opcional) i us envia un correu perquè el reviseu entre iguals.
 *
 * Instal·lació pas a pas: README.md → «Formulari → Gmail amb Google Apps Script».
 * No cal saber programar: només heu d'omplir els valors de CONFIG.
 */

const CONFIG = {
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

  // Límit anti-abús: màxim d'enviaments per hora (tots junts)
  MAXIM_PER_HORA: 30
};

const TIPUS_PERMESOS = ['enllac', 'document', 'infografia', 'organitzacio'];
const SECCIONS_PERMESES = ['victimes', 'testimonis', 'informacio', 'infografies', 'no-ho-se'];

function doGet() {
  return ContentService.createTextOutput('El receptor de Xarxa Lila funciona. Els enviaments arriben per POST des de la web.');
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) throw new Error('Enviament buit.');
    const d = JSON.parse(e.postData.contents);

    // Camp parany (honeypot): les persones no el veuen; els robots l'omplen.
    if (d.web) return resposta({ ok: true });
    // Enviat massa ràpid (menys de 3 s des que es va obrir el formulari): probablement un robot.
    if (typeof d.temps === 'number' && d.temps < 3000) return resposta({ ok: true });

    limitaPerHora();

    const net = {
      nom: talla(d.nom, 120),
      correu: talla(d.correu, 200),
      tipus: TIPUS_PERMESOS.indexOf(d.tipus) >= 0 ? d.tipus : 'enllac',
      url: talla(d.url, 2000),
      descripcio: talla(d.descripcio, 2000),
      seccio: SECCIONS_PERMESES.indexOf(d.seccio) >= 0 ? d.seccio : 'no-ho-se'
    };
    if (!net.descripcio) throw new Error('Falta la descripció.');
    if (net.url && !/^https?:\/\//i.test(net.url)) throw new Error('L\'enllaç no és vàlid.');
    if (d.consentiment !== true) throw new Error('Falta el consentiment.');

    // Fitxer (opcional): només PDF, PNG o JPG, comprovat pels primers bytes, no pel nom.
    let enllacFitxer = '';
    if (d.fitxer && d.fitxer.base64) {
      const bytes = Utilities.base64Decode(d.fitxer.base64);
      if (bytes.length > CONFIG.MIDA_MAXIMA_MB * 1024 * 1024) throw new Error('El fitxer és massa gran.');
      const tipus = detectaTipus(bytes);
      if (!tipus) throw new Error('Només s\'accepten fitxers PDF, PNG o JPG.');
      if (tipus.ext !== 'pdf' && net.tipus !== 'infografia') throw new Error('Les imatges només s\'accepten com a infografies.');
      const marca = Utilities.formatDate(new Date(), 'Europe/Madrid', 'yyyy-MM-dd HHmm');
      const nom = marca + ' - ' + nomSegur(d.fitxer.nom || 'recurs') + '.' + tipus.ext;
      const carpeta = DriveApp.getFolderById(CONFIG.CARPETA_DRIVE_ID);
      const fitxer = carpeta.createFile(Utilities.newBlob(bytes, tipus.mime, nom));
      fitxer.setDescription('Pendent de revisió. NO es publica fins que dues persones de l\'equip l\'hagin revisat.');
      enllacFitxer = fitxer.getUrl(); // la carpeta és privada: només l'equip hi té accés
    }

    const cos = [
      'Nou recurs proposat a Xarxa Lila. Reviseu-lo entre iguals abans de publicar-lo.',
      '',
      'Tipus: ' + net.tipus,
      'Secció: ' + net.seccio,
      'Enllaç: ' + (net.url || '(cap)'),
      'Fitxer: ' + (enllacFitxer || '(cap)'),
      '',
      'Descripció:',
      net.descripcio,
      '',
      'Nom: ' + (net.nom || '(anònim)'),
      'Correu per al seguiment: ' + (net.correu || '(cap)'),
      '',
      'Recordatori: si el fitxer conté imatges íntimes o un deepfake, NO l\'obriu ni el reenvieu.',
      'Esborreu-lo de Drive i de la paperera, i si apareix una persona menor, informeu-ne la policia.'
    ].join('\n');

    const opcions = { to: CONFIG.CORREU_DESTI, subject: CONFIG.ASSUMPTE, body: cos, name: 'Xarxa Lila (formulari)' };
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(net.correu)) opcions.replyTo = net.correu;
    MailApp.sendEmail(opcions);

    if (CONFIG.FULL_CALCUL_ID) {
      const full = SpreadsheetApp.openById(CONFIG.FULL_CALCUL_ID).getSheets()[0];
      if (full.getLastRow() === 0) {
        full.appendRow(['Data', 'Tipus', 'Secció', 'Enllaç', 'Fitxer', 'Descripció', 'Nom', 'Correu', 'Revisora 1', 'Revisora 2', 'Estat']);
      }
      full.appendRow([new Date(), net.tipus, net.seccio, net.url, enllacFitxer, net.descripcio, net.nom, net.correu, '', '', 'Pendent']);
    }

    return resposta({ ok: true });
  } catch (err) {
    return resposta({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function detectaTipus(bytes) {
  const b = function (i) { return bytes[i] & 0xFF; };
  if (bytes.length > 4 && b(0) === 0x25 && b(1) === 0x50 && b(2) === 0x44 && b(3) === 0x46) return { ext: 'pdf', mime: 'application/pdf' };
  if (bytes.length > 8 && b(0) === 0x89 && b(1) === 0x50 && b(2) === 0x4E && b(3) === 0x47) return { ext: 'png', mime: 'image/png' };
  if (bytes.length > 3 && b(0) === 0xFF && b(1) === 0xD8 && b(2) === 0xFF) return { ext: 'jpg', mime: 'image/jpeg' };
  return null;
}

function limitaPerHora() {
  const cache = CacheService.getScriptCache();
  const clau = 'enviaments-' + Utilities.formatDate(new Date(), 'UTC', 'yyyyMMddHH');
  const n = Number(cache.get(clau) || 0) + 1;
  if (n > CONFIG.MAXIM_PER_HORA) throw new Error('Massa enviaments ara mateix. Torna-ho a provar d\'aquí a una estona.');
  cache.put(clau, String(n), 3600);
}

function talla(s, max) { return String(s == null ? '' : s).trim().slice(0, max); }
function nomSegur(s) {
  return String(s).replace(/\.[a-z0-9]{1,5}$/i, '').replace(/[^\p{L}\p{N} _-]+/gu, '').trim().slice(0, 60) || 'recurs';
}
function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Executeu aquesta funció una vegada des de l'editor per donar permisos i comprovar la configuració. */
function provaConfiguracio() {
  DriveApp.getFolderById(CONFIG.CARPETA_DRIVE_ID).getName();
  MailApp.sendEmail(CONFIG.CORREU_DESTI, '[Xarxa Lila] Prova del formulari', 'Si rebeu aquest correu, el receptor està ben configurat.');
  Logger.log('Tot correcte. Queden ' + MailApp.getRemainingDailyQuota() + ' correus per avui.');
}
