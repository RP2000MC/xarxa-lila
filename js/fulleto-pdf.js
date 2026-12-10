/* ==========================================================================
   Xarxa Lila — generador de fulletons en PDF, 100 % dins del navegador
   --------------------------------------------------------------------------
   - No fa servir cap llibreria externa ni cap servidor: escriu el PDF a mà
     (format PDF 1.4, font Helvetica estàndard, codificació WinAnsi, que inclou
     tots els accents del català, la ç i la l·l).
   - No envia ni desa res. Les dades només viuen a la memòria de la pàgina.

   Ús a l'HTML:
     <form data-fulleto
           data-fulleto-titol="Resum per a la denúncia"
           data-fulleto-subtitol="Preparat per la persona que denuncia"
           data-fulleto-fitxer="resum-denuncia.pdf"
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

  /* ---------------- Amplades de Helvetica (1/1000 em) per partir línies ---------------- */
  var AMPLADES = {
    32: 278, 33: 278, 34: 355, 35: 556, 36: 556, 37: 889, 38: 667, 39: 191, 40: 333, 41: 333, 42: 389, 43: 584,
    44: 278, 45: 333, 46: 278, 47: 278, 48: 556, 49: 556, 50: 556, 51: 556, 52: 556, 53: 556, 54: 556, 55: 556,
    56: 556, 57: 556, 58: 278, 59: 278, 60: 584, 61: 584, 62: 584, 63: 556, 64: 1015, 65: 667, 66: 667, 67: 722,
    68: 722, 69: 667, 70: 611, 71: 778, 72: 722, 73: 278, 74: 500, 75: 667, 76: 556, 77: 833, 78: 722, 79: 778,
    80: 667, 81: 778, 82: 722, 83: 667, 84: 611, 85: 722, 86: 667, 87: 944, 88: 667, 89: 667, 90: 611, 91: 278,
    92: 278, 93: 278, 94: 469, 95: 556, 96: 333, 97: 556, 98: 556, 99: 500, 100: 556, 101: 556, 102: 278,
    103: 556, 104: 556, 105: 222, 106: 222, 107: 500, 108: 222, 109: 833, 110: 556, 111: 556, 112: 556, 113: 556,
    114: 333, 115: 500, 116: 278, 117: 556, 118: 500, 119: 722, 120: 500, 121: 500, 122: 500, 123: 334, 124: 260,
    125: 334, 126: 584
  };
  // Caràcters Unicode que WinAnsi té a la franja 0x80–0x9F
  var ESPECIALS = {
    0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88,
    0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C, 0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93,
    0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B,
    0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F
  };

  function ampladaCaracter(ch) {
    var c = ch.charCodeAt(0);
    if (AMPLADES[c]) return AMPLADES[c];
    var base = ch.normalize ? ch.normalize("NFD").charAt(0) : ch;
    return AMPLADES[base.charCodeAt(0)] || 556;
  }
  function amplada(txt, mida, negreta) {
    var t = 0;
    for (var i = 0; i < txt.length; i++) t += ampladaCaracter(txt.charAt(i));
    return t * mida / 1000 * (negreta ? 1.07 : 1);
  }

  // Converteix text Unicode a una cadena de bytes WinAnsi, escapada per a un string PDF
  function winAnsi(txt) {
    var s = "";
    txt = String(txt).replace(/\t/g, "    ").replace(/ /g, " ");
    for (var i = 0; i < txt.length; i++) {
      var c = txt.charCodeAt(i), b;
      if (c >= 32 && c < 127) b = c;
      else if (c >= 0xA0 && c <= 0xFF) b = c;
      else if (ESPECIALS[c]) b = ESPECIALS[c];
      else if (c === 0x2010 || c === 0x2011 || c === 0x2212) b = 45;
      else b = 63; // «?» per als caràcters que la font no té (emojis, etc.)
      if (b === 40 || b === 41 || b === 92) s += "\\" + String.fromCharCode(b);
      else s += String.fromCharCode(b);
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
  DocumentPDF.prototype.capcalera = function (titol, subtitol) {
    var h = 92;
    this.rectangle(0, this.alt - h, this.ample, h, [67, 32, 106]);
    this.rectangle(0, this.alt - h, this.ample, 4, [246, 196, 83]);
    this.textA(titol, this.marge, this.alt - 44, 19, true, [255, 255, 255]);
    if (subtitol) this.textA(subtitol, this.marge, this.alt - 66, 10, false, [239, 230, 249]);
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
    a.download = conf.fitxer;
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
      fitxer: form.getAttribute("data-fulleto-fitxer") || "resum.pdf",
      intro: dades.intro || "",
      titolLlista: dades.titolLlista || "",
      llista: dades.portar || [],
      notaFinal: dades.notaFinal || ""
    };
  }

  /* ---------------- Connexió amb els formularis de la pàgina ---------------- */
  function connecta(form) {
    var estat = form.querySelector("[data-estat-fulleto]");
    function avisa(msg) { if (estat) { estat.className = "estat-formulari info"; estat.textContent = msg; } }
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
