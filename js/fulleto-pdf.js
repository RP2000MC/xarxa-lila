/* ==========================================================================
   Xarxa Lila — generador de fulletons en PDF, 100 % dins del navegador
   --------------------------------------------------------------------------
   - No fa servir cap llibreria externa ni cap servidor: escriu el PDF a mà
     (format PDF 1.4, font Helvetica estàndard, codificació WinAnsi, que inclou
     tots els accents del català, la ç i la l·l).
   - No envia ni desa res. Les dades només viuen a la memòria de la pàgina.
   - The file is always named document-YYYY-MM-DD.pdf. The old data-fulleto-fitxer
     attribute is no longer used for the name (a topic in the name would show in Downloads).

   Ús a l'HTML:
     <form data-fulleto
           data-fulleto-titol="Resum per a la denúncia"
           data-fulleto-subtitol="Preparat per la persona que denuncia"
           data-fulleto-llista="victima"      ← clau de DADES.fulletons (llista «què cal portar»)
           autocomplete="off">
       <fieldset> <legend>Secció</legend>
         <div class="camp"><label for="x">Pregunta</label><textarea id="x" name="x"></textarea></div>
         … caselles: <fieldset data-grup><legend>…</legend><label class="opcio"><input type="checkbox">Text</label>…</fieldset>
       </fieldset>
       <button type="button" data-accio="pdf">Descarrega el PDF</button>
       <button type="button" data-accio="imprimeix">Imprimeix</button>
       <button type="button" data-accio="esborra">Esborra-ho tot</button>
     </form>
   ========================================================================== */
(function () {
  "use strict";
  function T() { return (window.XL && XL.T) || ((window.XL_TEXTOS || {}).en) || {}; }
  function P() { return T().pdf || {}; }
  function fmt(s, v) { return String(s || "").replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }); }

  /* ---------------- Helvetica widths (1/1000 em) for line breaking ---------------- */
  // From Adobe's AFM files for Helvetica and Helvetica-Bold. Index = WinAnsi byte - 32 (0 = byte not used).
  var AMPLADES = [
    278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278,
    556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556,
    1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778,
    667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
    333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556,
    556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584, 0,
    556, 0, 222, 556, 333, 1000, 556, 556, 333, 1000, 667, 333, 1000, 0, 611, 0,
    0, 222, 222, 333, 333, 350, 556, 1000, 333, 1000, 500, 333, 944, 0, 500, 667,
    278, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 333, 737, 333,
    400, 584, 333, 333, 333, 556, 537, 278, 333, 333, 365, 556, 834, 834, 834, 611,
    667, 667, 667, 667, 667, 667, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278,
    722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611,
    556, 556, 556, 556, 556, 556, 889, 500, 556, 556, 556, 556, 278, 278, 278, 278,
    556, 556, 556, 556, 556, 556, 556, 584, 611, 556, 556, 556, 556, 500, 556, 500
  ];
  var AMPLADES_NEGRETA = [
    278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278,
    556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611,
    975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778,
    667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556,
    333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611,
    611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584, 0,
    556, 0, 278, 556, 500, 1000, 556, 556, 333, 1000, 667, 333, 1000, 0, 611, 0,
    0, 278, 278, 500, 500, 350, 556, 1000, 333, 1000, 556, 333, 944, 0, 500, 667,
    278, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 333, 737, 333,
    400, 584, 333, 333, 333, 611, 556, 278, 333, 333, 365, 556, 834, 834, 834, 611,
    722, 722, 722, 722, 722, 722, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278,
    722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611,
    556, 556, 556, 556, 556, 556, 889, 556, 556, 556, 556, 556, 278, 278, 278, 278,
    611, 611, 611, 611, 611, 611, 611, 584, 611, 611, 611, 611, 611, 556, 611, 556
  ];
  // Caràcters Unicode que WinAnsi té a la franja 0x80–0x9F
  var ESPECIALS = {
    0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88,
    0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C, 0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93,
    0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B,
    0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F
  };
  // Characters WinAnsi lacks, written with ones it has ("" = drop it)
  var EQUIVALENTS = {
    0x2010: "-", 0x2011: "-", 0x2012: "-", 0x2043: "-", 0x2212: "-", 0x2015: "\u2014",
    0x201B: "\u2018", 0x201F: "\u201C", 0x2032: "'", 0x2033: "\u201D", 0x2035: "'",
    0x2023: "\u2022", 0x25AA: "\u2022", 0x25CF: "\u2022", 0x25E6: "\u2022", 0x2219: "\u00B7",
    0x2027: "\u00B7", 0x22C5: "\u00B7", 0x2024: ".", 0x2025: "..", 0x2044: "/", 0x2215: "/",
    0x2190: "<-", 0x2192: "->", 0x2264: "<=", 0x2265: ">=", 0x2248: "~", 0x2116: "No",
    0x013F: "L\u00B7", 0x0140: "l\u00B7", 0x0141: "L", 0x0142: "l", 0x0110: "D", 0x0111: "d",
    0x0126: "H", 0x0127: "h", 0x0131: "i", 0x0132: "IJ", 0x0133: "ij", 0x0149: "'n", 0x0166: "T", 0x0167: "t",
    0x017F: "s", 0x1E9E: "SS",
    0x2002: " ", 0x2003: " ", 0x2004: " ", 0x2005: " ", 0x2006: " ", 0x2007: " ", 0x2008: " ", 0x2009: " ",
    0x200A: " ", 0x202F: " ", 0x205F: " ", 0x3000: " ",
    0x200B: "", 0x200C: "", 0x200D: "", 0x2060: "", 0xFE0E: "", 0xFE0F: "", 0xFEFF: ""
  };
  // Combining accents, left over after NFD
  var MARQUES = /[\u0300-\u036f\u1ab0-\u1aff\u1dc0-\u1dff\u20d0-\u20ff\ufe20-\ufe2f]/g;

  // WinAnsi byte for a UTF-16 code, or 0 if WinAnsi doesn't have it
  function codiDirecte(c) {
    if (c >= 32 && c < 127) return c;
    if (c >= 0xA0 && c <= 0xFF) return c;
    return ESPECIALS[c] || 0;
  }
  // Bytes for a string whose characters are all in WinAnsi, or null
  function codisDirectes(s) {
    var r = [];
    for (var i = 0; i < s.length; i++) {
      var b = codiDirecte(s.charCodeAt(i));
      if (!b) return null;
      r.push(b);
    }
    return r;
  }
  // Bytes for one character. One WinAnsi lacks becomes a close one (ș → s, ł → l, ŀ → l·)
  // and only becomes "?" when nothing fits (emoji, other alphabets).
  function translitera(ch) {
    var c = ch.charCodeAt(0), r = codisDirectes(ch);
    if (r) return r;
    if (ch.length === 1 && EQUIVALENTS.hasOwnProperty(c)) return codisDirectes(EQUIVALENTS[c]);
    if (ch.length === 1 && c < 32) return [32];
    if (ch.normalize) {
      var d = ch.normalize("NFD"), base = d.replace(MARQUES, ""), marques = d.match(MARQUES) || [];
      if (codisDirectes(base)) {
        // keep an accent WinAnsi has (ǘ → ü), drop the others (ő → o)
        for (var i = 0; i < marques.length; i++) {
          r = codisDirectes((base + marques[i]).normalize("NFC"));
          if (r) return r;
        }
        return codisDirectes(base);
      }
      r = codisDirectes(ch.normalize("NFKD").replace(MARQUES, "")); // ligatures, full-width letters…
      if (r && r.length) return r;
    }
    return [63];
  }
  var CODIS = {}; // cache: character → bytes
  // Converts Unicode text to the WinAnsi bytes that will be printed
  function codisText(txt) {
    // soft hyphen dropped: WinAnsi byte 0xAD prints as a visible hyphen mid-word
    txt = String(txt).replace(/\t/g, "    ").replace(/\u00A0/g, " ").replace(/\u00AD/g, "");
    if (txt.normalize) txt = txt.normalize("NFC"); // e + combining accent → é
    var r = [];
    for (var i = 0; i < txt.length; i++) {
      var ch = txt.charAt(i), c = txt.charCodeAt(i);
      // keep surrogate pairs (emoji…) together, so each one becomes a single "?"
      if (c >= 0xD800 && c <= 0xDBFF && i + 1 < txt.length) { ch = txt.substr(i, 2); i++; }
      if (!CODIS.hasOwnProperty(ch)) CODIS[ch] = translitera(ch);
      Array.prototype.push.apply(r, CODIS[ch]);
    }
    return r;
  }

  function amplada(txt, mida, negreta) {
    var taula = negreta ? AMPLADES_NEGRETA : AMPLADES, b = codisText(txt), t = 0;
    for (var i = 0; i < b.length; i++) t += taula[b[i] - 32] || 556;
    return t * mida / 1000;
  }

  // Converteix text Unicode a una cadena de bytes WinAnsi, escapada per a un string PDF
  function winAnsi(txt) {
    var b = codisText(txt), s = "";
    for (var i = 0; i < b.length; i++) {
      if (b[i] === 40 || b[i] === 41 || b[i] === 92) s += "\\" + String.fromCharCode(b[i]);
      else s += String.fromCharCode(b[i]);
    }
    return s;
  }

  // Parteix un text en línies que caben en «max» punts (talla també paraules molt llargues, com URLs)
  function parteix(txt, mida, negreta, max) {
    var linies = [];
    String(txt).split(/\r?\n/).forEach(function (paragraf) {
      var paraules = paragraf.split(/ +/);
      var actual = "";
      paraules.forEach(function (p) {
        while (amplada(p, mida, negreta) > max) {
          // paraula més llarga que la línia: la tallem
          var tros = "";
          for (var i = 0; i < p.length; i++) {
            if (amplada(tros + p.charAt(i), mida, negreta) > max) break;
            tros += p.charAt(i);
          }
          if (!tros) tros = p.charAt(0);
          if (actual) { linies.push(actual); actual = ""; }
          linies.push(tros);
          p = p.slice(tros.length);
        }
        var prova = actual ? actual + " " + p : p;
        if (amplada(prova, mida, negreta) <= max) actual = prova;
        else { linies.push(actual); actual = p; }
      });
      linies.push(actual);
    });
    return linies;
  }

  /* ---------------- Escriptor de PDF mínim ---------------- */
  function DocumentPDF(opcions) {
    this.ample = 595.28; this.alt = 841.89;           // A4 en punts
    this.marge = 54;
    this.amplaUtil = this.ample - 2 * this.marge;
    this.pagines = [];
    this.peu = (opcions && opcions.peu) || "";
    this.novaPagina();
  }
  DocumentPDF.prototype.novaPagina = function () {
    this.pagina = [];
    this.pagines.push(this.pagina);
    this.y = this.alt - this.marge;
  };
  DocumentPDF.prototype.espai = function (alcada) {
    if (this.y - alcada < this.marge + 24) this.novaPagina();
  };
  DocumentPDF.prototype.color = function (rgb) {
    return (rgb[0] / 255).toFixed(3) + " " + (rgb[1] / 255).toFixed(3) + " " + (rgb[2] / 255).toFixed(3);
  };
  DocumentPDF.prototype.textA = function (txt, x, y, mida, negreta, rgb) {
    this.pagina.push("BT /" + (negreta ? "F2" : "F1") + " " + mida + " Tf " + this.color(rgb || [30, 11, 48]) + " rg " +
      x.toFixed(2) + " " + y.toFixed(2) + " Td (" + winAnsi(txt) + ") Tj ET");
  };
  DocumentPDF.prototype.rectangle = function (x, y, w, h, rgbOmplir) {
    this.pagina.push(this.color(rgbOmplir) + " rg " + x.toFixed(2) + " " + y.toFixed(2) + " " + w.toFixed(2) + " " + h.toFixed(2) + " re f");
  };
  DocumentPDF.prototype.linia = function (x1, y1, x2, y2, rgb, gruix) {
    this.pagina.push(this.color(rgb || [200, 190, 210]) + " RG " + (gruix || 0.8) + " w " + x1.toFixed(2) + " " + y1.toFixed(2) + " m " + x2.toFixed(2) + " " + y2.toFixed(2) + " l S");
  };
  // Paràgraf amb salt de línia i de pàgina automàtics
  DocumentPDF.prototype.paragraf = function (txt, o) {
    o = o || {};
    var mida = o.mida || 10.5, negreta = !!o.negreta, sagnat = o.sagnat || 0, interlinia = mida * 1.38;
    var linies = parteix(txt, mida, negreta, this.amplaUtil - sagnat);
    for (var i = 0; i < linies.length; i++) {
      this.espai(interlinia);
      this.y -= interlinia;
      this.textA(linies[i], this.marge + sagnat, this.y + 3, mida, negreta, o.color);
    }
    this.y -= (o.despres == null ? 4 : o.despres);
  };
  DocumentPDF.prototype.titolSeccio = function (txt) {
    this.espai(48);
    this.y -= 14;
    this.paragraf(txt, { mida: 13, negreta: true, color: [67, 32, 106], despres: 2 });
    this.linia(this.marge, this.y, this.marge + this.amplaUtil, this.y, [139, 85, 192], 1);
    this.y -= 6;
  };
  DocumentPDF.prototype.camp = function (etiqueta, valor) {
    this.espai(34);
    this.paragraf(etiqueta, { mida: 9.5, negreta: true, color: [77, 61, 92], despres: 0 });
    this.paragraf(valor, { mida: 10.5, despres: 6 });
  };
  DocumentPDF.prototype.casella = function (txt, marcada) {
    var mida = 10.5, interlinia = mida * 1.38, sagnat = 18;
    var linies = parteix(txt, mida, false, this.amplaUtil - sagnat);
    this.espai(interlinia * Math.min(linies.length, 2));
    var yCaixa = this.y - interlinia + 1.5;
    this.pagina.push(this.color([91, 42, 134]) + " RG 1 w " + this.marge.toFixed(2) + " " + yCaixa.toFixed(2) + " 10 10 re S");
    if (marcada) {
      var x = this.marge, y = yCaixa;
      this.pagina.push(this.color([31, 107, 79]) + " RG 1.6 w " + (x + 2).toFixed(2) + " " + (y + 5).toFixed(2) + " m " +
        (x + 4.2).toFixed(2) + " " + (y + 2.3).toFixed(2) + " l " + (x + 8.4).toFixed(2) + " " + (y + 8.2).toFixed(2) + " l S");
    }
    for (var i = 0; i < linies.length; i++) {
      this.espai(interlinia);
      this.y -= interlinia;
      this.textA(linies[i], this.marge + sagnat, this.y + 3, mida, false);
    }
    this.y -= 3;
  };
  // Title and subtitle wrap within the margins; the band grows by one line height per extra line
  DocumentPDF.prototype.capcalera = function (titol, subtitol) {
    var titols = parteix(titol, 19, true, this.amplaUtil), interTitol = 23;
    var subs = subtitol ? parteix(subtitol, 10, false, this.amplaUtil) : [], interSub = 13;
    var h = 92 + (titols.length - 1) * interTitol + Math.max(subs.length - 1, 0) * interSub;
    this.rectangle(0, this.alt - h, this.ample, h, [67, 32, 106]);
    this.rectangle(0, this.alt - h, this.ample, 4, [246, 196, 83]);
    var y = this.alt - 44, i;
    for (i = 0; i < titols.length; i++) {
      if (i) y -= interTitol;
      this.textA(titols[i], this.marge, y, 19, true, [255, 255, 255]);
    }
    y -= 22;
    for (i = 0; i < subs.length; i++) {
      if (i) y -= interSub;
      this.textA(subs[i], this.marge, y, 10, false, [239, 230, 249]);
    }
    this.y = this.alt - h - 14;
  };
  DocumentPDF.prototype.caixaNota = function (txt) {
    var mida = 9.5, interlinia = mida * 1.38;
    var linies = parteix(txt, mida, false, this.amplaUtil - 20);
    var alcada = linies.length * interlinia + 14;
    this.espai(alcada + 8);
    this.y -= 6;
    this.rectangle(this.marge, this.y - alcada, this.amplaUtil, alcada, [249, 245, 253]);
    this.rectangle(this.marge, this.y - alcada, 3, alcada, [139, 85, 192]);
    var y = this.y - 7;
    for (var i = 0; i < linies.length; i++) {
      y -= interlinia;
      this.textA(linies[i], this.marge + 12, y + 3, mida, false, [45, 30, 60]);
    }
    this.y -= alcada + 6;
  };
  // Munta el fitxer i en retorna els bytes
  DocumentPDF.prototype.bytes = function () {
    var total = this.pagines.length, self = this;
    // peu de pàgina amb numeració
    this.pagines.forEach(function (p, i) {
      var txt = (self.peu ? self.peu + "  ·  " : "") + fmt(P().page, { i: i + 1, n: total });
      p.push("BT /F1 8 Tf 0.400 0.350 0.450 rg " + self.marge + " 28 Td (" + winAnsi(txt) + ") Tj ET");
    });

    var objs = [];       // objs[n-1] = contingut de l'objecte n
    objs.push("<< /Type /Catalog /Pages 2 0 R >>");
    objs.push(null);     // 2: Pages, s'omple després
    objs.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
    objs.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    var kids = [];
    this.pagines.forEach(function (p) {
      var stream = p.join("\n");
      objs.push("<< /Length " + stream.length + " >>\nstream\n" + stream + "\nendstream");
      var contingut = objs.length;
      objs.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + self.ample + " " + self.alt + "] " +
        "/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " + contingut + " 0 R >>");
      kids.push(objs.length + " 0 R");
    });
    objs[1] = "<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + kids.length + " >>";
    objs.push("<< /Producer (Xarxa Lila) >>");
    var info = objs.length;

    var sortida = "%PDF-1.4\n%âãÏÓ\n";
    var posicions = [];
    objs.forEach(function (o, i) {
      posicions.push(sortida.length);
      sortida += (i + 1) + " 0 obj\n" + o + "\nendobj\n";
    });
    var xref = sortida.length;
    sortida += "xref\n0 " + (objs.length + 1) + "\n0000000000 65535 f \n";
    posicions.forEach(function (p) { sortida += ("0000000000" + p).slice(-10) + " 00000 n \n"; });
    sortida += "trailer\n<< /Size " + (objs.length + 1) + " /Root 1 0 R /Info " + info + " 0 R >>\nstartxref\n" + xref + "\n%%EOF\n";

    var b = new Uint8Array(sortida.length);
    for (var i = 0; i < sortida.length; i++) b[i] = sortida.charCodeAt(i) & 0xFF;
    return b;
  };

  /* ---------------- Llegir el formulari ---------------- */
  function textEtiqueta(camp, form) {
    if (camp.id) {
      var l = form.querySelector('label[for="' + camp.id + '"]');
      if (l) return netejaEtiqueta(l);
    }
    var pare = camp.closest("label");
    return pare ? netejaEtiqueta(pare) : (camp.getAttribute("aria-label") || camp.name || "");
  }
  function netejaEtiqueta(node) {
    var c = node.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll(".opcional, .visualment-amagat, input, .ajuda"), function (n) { n.remove(); });
    return c.textContent.replace(/\s+/g, " ").trim();
  }
  function valorCamp(camp) {
    if (camp.tagName === "SELECT") {
      var o = camp.options[camp.selectedIndex];
      return o && o.value ? o.textContent.trim() : "";
    }
    if (camp.type === "date" && camp.value) {
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(camp.value);
      return m ? m[3] + "/" + m[2] + "/" + m[1] : camp.value;
    }
    if (camp.type === "datetime-local" && camp.value) {
      var d = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2})/.exec(camp.value);
      return d ? d[3] + "/" + d[2] + "/" + d[1] + ", " + d[4] : camp.value;
    }
    return (camp.value || "").trim();
  }

  // Retorna [{titol, entrades:[{etiqueta, valor}], caselles:[{text, marcada}]}]
  function llegeixFormulari(form) {
    var seccions = [];
    Array.prototype.forEach.call(form.querySelectorAll(":scope > fieldset, :scope > .seccio-form > fieldset"), function (fs) {
      var leg = fs.querySelector(":scope > legend");
      var sec = { titol: leg ? netejaEtiqueta(leg) : "", entrades: [], grups: [] };
      Array.prototype.forEach.call(fs.querySelectorAll("input, textarea, select"), function (camp) {
        if (camp.closest(".mel") || camp.type === "hidden" || camp.type === "button" || camp.type === "submit") return;
        var grup = camp.closest("[data-grup]");
        if (grup && grup !== fs) {
          var legG = grup.querySelector(":scope > legend, :scope > [data-llegenda]");
          var titolGrup = legG ? netejaEtiqueta(legG) : "";
          var g = sec.grups.filter(function (x) { return x.node === grup; })[0];
          if (!g) { g = { node: grup, titol: titolGrup, caselles: [] }; sec.grups.push(g); }
          if (camp.type === "checkbox" || camp.type === "radio") g.caselles.push({ text: textEtiqueta(camp, form), marcada: camp.checked });
          else if (valorCamp(camp)) g.caselles.push({ text: textEtiqueta(camp, form) + ": " + valorCamp(camp), marcada: true });
          return;
        }
        if (camp.type === "checkbox" || camp.type === "radio") {
          if (camp.checked) sec.entrades.push({ etiqueta: textEtiqueta(camp, form), valor: P().yes || "Yes" });
          return;
        }
        var v = valorCamp(camp);
        if (v) sec.entrades.push({ etiqueta: textEtiqueta(camp, form), valor: v });
      });
      seccions.push(sec);
    });
    return seccions;
  }

  // Neutral file name (document-YYYY-MM-DD.pdf, local date), so the downloads list doesn't reveal the topic
  function nomFitxer() {
    var d = new Date();
    return "document-" + d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2) + ".pdf";
  }

  function avui() {
    var d = new Date();
    return ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();
  }

  /* ---------------- Generar PDF ---------------- */
  function generaPDF(form) {
    var conf = configuracio(form);
    var seccions = llegeixFormulari(form);
    var doc = new DocumentPDF({ peu: P().footer });
    doc.capcalera(conf.titol, (conf.subtitol ? conf.subtitol + "  ·  " : "") + P().date + " " + avui());
    if (conf.intro) doc.caixaNota(conf.intro);

    seccions.forEach(function (s) {
      var buida = !s.entrades.length && !s.grups.some(function (g) { return g.caselles.some(function (c) { return c.marcada; }); });
      doc.titolSeccio(s.titol || P().info);
      if (buida) { doc.paragraf(P().empty, { color: [110, 100, 120] }); return; }
      s.entrades.forEach(function (e) { doc.camp(e.etiqueta, e.valor); });
      s.grups.forEach(function (g) {
        if (!g.caselles.some(function (c) { return c.marcada; })) return;
        if (g.titol) doc.paragraf(g.titol, { mida: 9.5, negreta: true, color: [77, 61, 92], despres: 2 });
        g.caselles.forEach(function (c) { if (c.marcada) doc.casella(c.text, true); });
        doc.y -= 4;
      });
    });

    if (conf.llista && conf.llista.length) {
      doc.titolSeccio(conf.titolLlista || P().bring);
      conf.llista.forEach(function (item) { doc.casella(item, false); });
    }
    if (conf.notaFinal) doc.caixaNota(conf.notaFinal);

    var blob = new Blob([doc.bytes()], { type: "application/pdf" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = nomFitxer();
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
    return blob;
  }

  /* ---------------- Vista d'impressió ---------------- */
  function esc(s) { return window.XL ? XL.esc(s) : String(s); }
  function imprimeix(form) {
    var conf = configuracio(form);
    var seccions = llegeixFormulari(form);
    var v = document.getElementById("vista-impressio");
    if (!v) { v = document.createElement("div"); v.id = "vista-impressio"; document.body.appendChild(v); }
    var h = "<h1>" + esc(conf.titol) + "</h1><p>" + esc(conf.subtitol || "") + " · " + esc(P().date) + " " + esc(avui()) + "</p>";
    if (conf.intro) h += '<p class="nota">' + esc(conf.intro) + "</p>";
    seccions.forEach(function (s) {
      h += "<h2>" + esc(s.titol || P().info) + "</h2>";
      var res = false;
      if (s.entrades.length) {
        res = true;
        h += "<dl>" + s.entrades.map(function (e) { return "<dt>" + esc(e.etiqueta) + "</dt><dd>" + esc(e.valor) + "</dd>"; }).join("") + "</dl>";
      }
      s.grups.forEach(function (g) {
        var marcades = g.caselles.filter(function (c) { return c.marcada; });
        if (!marcades.length) return;
        res = true;
        h += (g.titol ? "<p><strong>" + esc(g.titol) + "</strong></p>" : "") + "<ul>" +
          marcades.map(function (c) { return "<li>" + esc(c.text) + "</li>"; }).join("") + "</ul>";
      });
      if (!res) h += "<p>" + esc(P().empty) + "</p>";
    });
    if (conf.llista && conf.llista.length) {
      h += "<h2>" + esc(conf.titolLlista || P().bring) + "</h2><ul style=\"list-style:none;padding:0\">" +
        conf.llista.map(function (i) { return '<li><span class="casella">☐</span> ' + esc(i) + "</li>"; }).join("") + "</ul>";
    }
    if (conf.notaFinal) h += '<p class="nota">' + esc(conf.notaFinal) + "</p>";
    h += '<p class="nota">' + esc(P().footer) + '</p>';
    v.innerHTML = h;
    document.body.classList.add("imprimint");
    var neteja = function () {
      document.body.classList.remove("imprimint");
      v.innerHTML = "";
      window.removeEventListener("afterprint", neteja);
    };
    window.addEventListener("afterprint", neteja);
    window.print();
    setTimeout(function () { if (!window.matchMedia || !window.matchMedia("print").matches) neteja(); }, 1500);
  }

  function configuracio(form) {
    var clau = form.getAttribute("data-fulleto-llista");
    var dades = (window.DADES && DADES.fulletons && DADES.fulletons[clau]) || {};
    return {
      titol: form.getAttribute("data-fulleto-titol") || dades.titol || "",
      subtitol: form.getAttribute("data-fulleto-subtitol") || dades.subtitol || "",
      intro: dades.intro || "",
      titolLlista: dades.titolLlista || "",
      llista: dades.portar || [],
      notaFinal: dades.notaFinal || ""
    };
  }

  /* ---------------- Connexió amb els formularis de la pàgina ---------------- */
  function connecta(form) {
    var estat = form.querySelector("[data-estat-fulleto]"), temps;
    // The box is aria-live: empty it, then fill it a moment later, so screen readers notice the change
    function avisa(msg) {
      if (!estat) return;
      clearTimeout(temps);
      estat.className = "estat-formulari";
      estat.textContent = "";
      temps = setTimeout(function () { estat.className = "estat-formulari info"; estat.textContent = msg; }, 100);
    }
    form.addEventListener("submit", function (ev) { ev.preventDefault(); });
    form.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-accio]");
      if (!b || !form.contains(b)) return;
      var accio = b.getAttribute("data-accio");
      if (accio === "pdf") {
        try { generaPDF(form); avisa(P().done); }
        catch (e) { avisa(P().fail); }
      } else if (accio === "imprimeix") {
        imprimeix(form);
      } else if (accio === "esborra") {
        if (window.confirm(P().confirmClear)) {
          form.reset();
          avisa(P().cleared);
        }
      }
    });
  }

  window.XLFulleto = { DocumentPDF: DocumentPDF, genera: generaPDF, imprimeix: imprimeix, llegeix: llegeixFormulari };

  function inicia() { Array.prototype.forEach.call(document.querySelectorAll("form[data-fulleto]"), connecta); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia);
  else inicia();
})();
