/* ==========================================================================
   Xarxa Lila — pinta a la pàgina el contingut dels fitxers de dades/
   --------------------------------------------------------------------------
   Qualsevol element amb data-pinta="…" s'omple sol. Exemples:
     <div data-pinta="contactes" data-etiqueta="victimes"></div>
     <ul  data-pinta="recursos" data-categoria="retirada"></ul>
     <div data-pinta="recursos" data-categoria="comunitat" data-excloure="pandoras-aquarium"></div>
       (data-excloure: resource ids to leave out, separated by commas or spaces)
     <div data-pinta="faq" data-grup="victimes"></div>
     <div data-pinta="infografies"></div>        (amb filtres per categoria)
     <div data-pinta="glossari"></div>  <ol data-pinta="fonts"></ol>
     <ul data-pinta="mites"></ul>  <div data-pinta="plantilles" data-grup="grup-xat"></div>
     <div data-pinta="lleis" data-ambit="Espanya"></div>  <ul data-pinta="xifres"></ul>
     <div data-pinta="forum"></div>  <div data-pinta="universitat"></div>
   I les llistes <ol class="passos" data-progres> tenen comptador de progrés (no es desa enlloc).

   Els textos llargs de les dades admeten un «markdown» mínim:
     **negreta**,  [text de l'enllaç](https://…),  línies que comencen per "- " → llista,
     línia en blanc → paràgraf nou.
   ========================================================================== */
(function () {
  "use strict";
  var D = window.DADES || {};
  var X = window.XL;
  var T = X.T || {};

  /* ---------- Markdown mínim i segur ---------- */
  function enLinia(s) {
    var h = X.esc(s);
    // [text](url) — l'url s'ha escapat; només http(s), mailto, tel i enllaços interns .html
    // (els enllaços es processen abans que els espais reservats [AIXÍ])
    h = h.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, t, u) {
      var url = u.replace(/&amp;/g, "&");
      if (/^(https?:|mailto:|tel:)/i.test(url)) {
        var ext = /^https?:/i.test(url);
        return '<a href="' + X.esc(url) + '"' + (ext ? ' class="extern" rel="noopener noreferrer" target="_blank"' : "") + ">" + t +
          (ext ? X.novaPestanya : "") + "</a>";
      }
      if (/^[a-z0-9-]+\.html(#[a-z0-9-]+)?$|^#[a-z0-9-]+$/i.test(url)) return '<a href="' + X.esc(url) + '">' + t + "</a>";
      return t + ' <span class="placeholder">' + X.esc(url) + "</span>";
    });
    h = h.replace(/\[([^\]<]{1,200})\](?!\()/g, '<span class="placeholder">[$1]</span>');
    h = h.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return enllacaNus(h);
  }

  // Bare phone numbers and web addresses in already-escaped text become links.
  // Existing links, placeholders and the inside of tags are left alone.
  // - Spanish 9-digit numbers (starting 6, 7, 8 or 9; optional +34; spaces or dots
  //   between groups of 2 or 3 digits) -> tel:+34XXXXXXXXX, shown as written.
  // - Short numbers 112, 016, 017, 024, 062, 091, 088, 092 and 116 XXX (116 111…), only when they
  //   stand alone (not after "núm.", "art.", "no."…).
  // - A number in a "WhatsApp …" clause (or followed by "WhatsApp", as Basque writes it) is left
  //   as text: those lines take messages, not calls. "Phone and WhatsApp" numbers keep the link.
  // - Not a phone: 3+3+3 groups joined by dots (money such as 600.000.000) and numbers
  //   with a foreign prefix (+33 …).
  // - https://, http:// and www. addresses -> external link in a new tab.
  // No lookbehind, so older Safari versions can run it.
  var CURTS = /^(?:112|016|017|024|062|091|088|092|116 ?\d{3})$/;
  function desfaEsc(s) {
    return s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  }
  function enllacaNus(h) {
    var textAnterior = ""; // plain text of the earlier pieces, to see what comes before a number
    return h.split(/(<a\b[\s\S]*?<\/a>|<span class="placeholder">[\s\S]*?<\/span>|<[^>]*>)/).map(function (tros, i) {
      if (i % 2) { textAnterior += tros.replace(/<[^>]*>/g, ""); return tros; } // a tag, a link or a placeholder: leave it
      var previTros = textAnterior;
      textAnterior += tros;
      return tros.replace(/(https?:\/\/[^\s<]+|www\.[^\s<]+)|((?:\+34[ .]?)?[6789](?:[ .]?\d){8})|(116 ?\d{3}|\d{3})/gi, function (m, url, tel, curt, pos, tot) {
        var abans = tot.charAt(pos - 1), abans2 = tot.charAt(pos - 2);
        var despres = tot.charAt(pos + m.length), despres2 = tot.charAt(pos + m.length + 1);
        if (url) {
          if (/[\w\/.@-]/.test(abans)) return m;
          var cua = "", fi;
          // Punctuation at the end belongs to the sentence, not to the address
          while ((fi = /(?:[.,;:!?\]\u00bb\u201d\u2019]|\)|&quot;|&#39;|&gt;)$/.exec(url))) {
            if (fi[0] === ")" && url.split("(").length >= url.split(")").length) break;
            cua = fi[0] + cua;
            url = url.slice(0, url.length - fi[0].length);
          }
          if (!/[\w\/)]$/.test(url) || /^www\.$/i.test(url)) return m;
          var href = (/^www\./i.test(url) ? "https://" : "") + desfaEsc(url);
          return '<a href="' + X.esc(href) + '" class="extern" rel="noopener noreferrer" target="_blank">' + url + X.novaPestanya + "</a>" + cua;
        }
        // A number counts only when it is not glued to letters, other digits or code-like signs
        // (years, file numbers such as 2016/679, IDs such as 20.500.14007, 016-online@…).
        if (/[\w#&+\/@-]/.test(abans) || /[\w\/@-]/.test(despres)) return m;
        if (/[.,]/.test(abans) && /\d/.test(abans2)) return m;
        if (/[.,:]/.test(despres) && /\d/.test(despres2)) return m;
        var previ = tot.slice(Math.max(0, pos - 14), pos);
        if (/\+\d{1,3}[ .]?$/.test(previ)) return m; // foreign prefix: not a Spanish number
        // A number given as a WhatsApp line in the same clause ("WhatsApp **601…", "their WhatsApp line
        // for…, 601…") takes messages, not calls. "Phone and WhatsApp 670…" still gets the call link.
        var context = desfaEsc(previTros + tot.slice(0, pos)).slice(-100);
        if (/whats ?app[^.;!?\u00b7\n]{0,80}$/i.test(context) &&
            !/(?:phone|calls?|tel[\u00e8\u00e9e]f\w*|llamadas?|trucades?|deiak?)\s+(?:and|or|y|o|i|eta|edo|\/)\s+whats ?app/i.test(context)) return m;
        // Basque puts the word after the number: "601 00 11 22 WhatsApp zenbakira"
        if (/^[\s*)]{0,4}whats ?app/i.test(tot.slice(pos + m.length, pos + m.length + 16))) return m;
        if (tel) {
          var grups = tel.replace(/^\+34[ .]?/, "").split(/[ .]/);
          if (grups.length > 1 && !grups.every(function (g) { return g.length >= 2 && g.length <= 3; })) return m;
          if (/\d{3}\.\d{3}\.\d{3}/.test(tel)) return m; // 600.000.000 is an amount, not a phone
          if (/^\s?(?:€|eur\b|euros?\b|m€|millones|milions|million)/i.test(tot.slice(pos + m.length, pos + m.length + 12))) return m;
          return '<a href="tel:+34' + tel.replace(/^\+34/, "").replace(/\D/g, "") + '">' + m + "</a>";
        }
        if (/(?:n[úu]m|no|n\.?º|arts?|article|art[íi]culo|expedient|expediente|boe|dogc|bocg|doue)\.?\s$/i.test(previ)) return m; // an ID, not a phone
        if (CURTS.test(curt)) return '<a href="tel:' + curt.replace(/\D/g, "") + '">' + m + "</a>";
        return m;
      });
    }).join("");
  }
  function md(s) {
    if (!s) return "";
    return String(s).split(/\n\s*\n/).map(function (bloc) {
      var linies = bloc.split("\n");
      if (linies.every(function (l) { return /^\s*- /.test(l); })) {
        return "<ul>" + linies.map(function (l) { return "<li>" + enLinia(l.replace(/^\s*- /, "")) + "</li>"; }).join("") + "</ul>";
      }
      return "<p>" + linies.map(enLinia).join("<br>") + "</p>";
    }).join("");
  }
  function marcaVerificar(item) {
    return item && item.verificar ? ' <span class="verificar" title="' + X.esc(T.verifyTitle) + '">' + X.esc(T.verify) + '</span>' : "";
  }
  function filtra(llista, camp, valor) {
    if (!valor) return llista || [];
    var vals = valor.split(/[\s,]+/);
    return (llista || []).filter(function (it) {
      var v = it[camp];
      if (Array.isArray(v)) return v.some(function (x) { return vals.indexOf(x) >= 0; });
      return vals.indexOf(v) >= 0;
    });
  }
  function senseDades(el, nom) {
    el.innerHTML = '<p class="petit">' + X.esc(T.noData) + '</p>';
  }

  /* ---------- Pintors ---------- */
  var pintors = {
    contactes: function (el) {
      var ll = filtra(D.contactes, "etiquetes", el.getAttribute("data-etiqueta"));
      if (!ll.length) return senseDades(el, "contactes");
      el.innerHTML = '<ul class="contactes">' + ll.map(function (c) {
        var num = c.numero ? (X.esPlaceholder(c.numero)
          ? '<span class="numero placeholder">' + X.esc(c.numero) + "</span>"
          : '<a class="numero" href="' + X.esc(X.telefon(c.numero)) + '"><span class="visualment-amagat">' + X.esc(T.callPrefix) + '</span>' + X.esc(c.numero) + "</a>")
          : '<span class="numero" aria-hidden="true">•</span>';
        var detalls = [];
        if (c.descripcio) detalls.push(enLinia(c.descripcio));
        if (c.horari) detalls.push(X.text(c.horari));
        if (c.altres) detalls.push(enLinia(c.altres));
        if (c.url) detalls.push(X.enllac(c.url, T.website));
        return '<li class="contacte">' + num + '<span class="nom">' + X.text(c.nom) + marcaVerificar(c) + "</span>" +
          '<p class="detall">' + detalls.join(" · ") + "</p></li>";
      }).join("") + "</ul>";
    },

    recursos: function (el) {
      var ll = filtra(D.recursos, "categoria", el.getAttribute("data-categoria"));
      // data-excloure="id1,id2" leaves those resources out (e.g. one already shown in the forum box)
      var fora = (el.getAttribute("data-excloure") || "").split(/[\s,]+/);
      ll = ll.filter(function (r) { return fora.indexOf(r.id) < 0; });
      if (!ll.length) return senseDades(el, "recursos");
      var graella = el.hasAttribute("data-graella");
      el.innerHTML = '<ul class="recursos' + (graella ? " recursos--graella" : "") + '">' + ll.map(function (r) {
        return '<li class="recurs">' + X.enllac(r.url, r.nom, "nom-recurs") + marcaVerificar(r) +
          (r.descripcio ? "<p>" + enLinia(r.descripcio) + "</p>" : "") +
          (r.notes ? '<p class="meta">' + enLinia(r.notes) + "</p>" : "") + "</li>";
      }).join("") + "</ul>";
    },

    faq: function (el) {
      var ll = filtra(D.faq, "grup", el.getAttribute("data-grup"));
      if (!ll.length) return senseDades(el, "preguntes");
      el.classList.add("acordio");
      el.innerHTML = ll.map(function (f) {
        return "<details><summary>" + X.text(f.pregunta) + '</summary><div class="resposta">' + md(f.resposta) + marcaVerificar(f) + "</div></details>";
      }).join("");
    },

    glossari: function (el) {
      var ll = (D.glossari || []).slice().sort(function (a, b) { return a.terme.localeCompare(b.terme, X.lang); });
      if (!ll.length) return senseDades(el, "termes");
      el.innerHTML = "<dl class=\"glossari\">" + ll.map(function (g) {
        return '<div class="terme"><dt>' + X.text(g.terme) + "</dt><dd>" + enLinia(g.definicio) + "</dd></div>";
      }).join("") + "</dl>";
    },

    fonts: function (el) {
      var ll = D.fonts || [];
      if (!ll.length) return senseDades(el, "fonts");
      el.innerHTML = ll.map(function (f) {
        return '<li id="font-' + X.esc(f.id) + '">' + X.text(f.autor) + (f.any ? " (" + X.text(f.any) + ")" : "") + ". " +
          X.enllac(f.url, f.titol) + (f.consultat ? '. <span class="petit">' + X.esc(T.accessed) + ' ' + X.text(f.consultat) + "</span>" : "") +
          marcaVerificar(f) + "</li>";
      }).join("");
    },

    mites: function (el) {
      var ll = D.mites || [];
      if (!ll.length) return senseDades(el, "mites");
      el.classList.add("mites");
      el.innerHTML = ll.map(function (m) {
        return '<li class="mite"><div class="fals"><b>' + X.esc(T.myth) + '</b><p>' + X.text(m.mite) + '</p></div><div class="cert"><b>' + X.esc(T.fact) + '</b>' + md(m.realitat) + "</div></li>";
      }).join("");
    },

    plantilles: function (el) {
      var ll = filtra(D.plantilles, "grup", el.getAttribute("data-grup"));
      if (!ll.length) return senseDades(el, "plantilles");
      el.innerHTML = '<div class="graella graella--2">' + ll.map(function (p, i) {
        var id = "plantilla-" + (el.getAttribute("data-grup") || "x") + "-" + i;
        // Templates sit inside a step that already has an <h3>: their titles are one level below.
        var nivell = el.closest(".pas") ? "h4" : "h3";
        return '<div class="plantilla"><' + nivell + ">" + X.text(p.titol) + "</" + nivell + ">" +
          (p.quan ? '<p class="petit">' + enLinia(p.quan) + "</p>" : "") +
          '<blockquote id="' + id + '">' + X.esc(p.text).replace(/\[([^\]]{1,60})\]/g, '<span class="forat">[$1]</span>') + "</blockquote>" +
          '<button type="button" class="boto boto--secundari" data-copia="' + id + '">' + X.esc(T.copy) + '</button>' +
          '<span class="petit estat-copia" role="status" aria-live="polite"></span></div>';
      }).join("") + "</div>";
    },

    lleis: function (el) {
      var ll = filtra(D.lleis, "ambit", el.getAttribute("data-ambit"));
      if (!ll.length) return senseDades(el, "normes");
      el.innerHTML = '<div class="lleis">' + ll.map(function (l) {
        return '<article class="llei"><h4>' + X.text(l.norma) + (l.article ? " · " + X.text(l.article) : "") +
          (l.verificar ? ' <span class="verificar">' + X.esc(T.verifyLaw) + '</span>' : "") + "</h4>" + md(l.resum) +
          (l.estat ? '<p class="petit"><strong>' + X.esc(T.status) + '</strong> ' + enLinia(l.estat) + "</p>" : "") +
          (l.url ? '<p class="petit sense-marge">' + X.enllac(l.url, T.officialText) + "</p>" : "") + "</article>";
      }).join("") + "</div>";
    },

    xifres: function (el) {
      var ll = D.xifres || [];
      if (!ll.length) return senseDades(el, "dades");
      el.classList.add("xifres");
      el.innerHTML = ll.map(function (x) {
        return '<li><p class="xifra-num">' + X.text(x.xifra) + "</p>" +
          "<p>" + enLinia(x.text) + "</p>" +
          '<p class="petit sense-marge">' + X.esc(T.source) + ' ' + X.enllac(x.url, x.font) + (x.any ? " (" + X.text(x.any) + ")" : "") + marcaVerificar(x) + "</p></li>";
      }).join("");
    },

    infografies: function (el) {
      var totes = (D.infografies || []).filter(function (i) { return i.aprovada !== false; });
      if (!totes.length) return senseDades(el, "infografies");
      var cats = [];
      totes.forEach(function (i) { if (i.categoria && cats.indexOf(i.categoria) < 0) cats.push(i.categoria); });
      var noms = (D.categoriesInfografies || {});
      var filtres = cats.length > 1 ? '<div class="filtres" role="group" aria-label="' + X.esc(T.filterBy) + '"><button type="button" aria-pressed="true" data-cat="">' + X.esc(T.all) + '</button>' +
        cats.map(function (c) { return '<button type="button" aria-pressed="false" data-cat="' + X.esc(c) + '">' + X.esc(noms[c] || c) + "</button>"; }).join("") + "</div>" : "";
      el.innerHTML = filtres + '<ul class="infografies"></ul><p class="petit" aria-live="polite" data-compte></p>';
      var ul = el.querySelector(".infografies"), compte = el.querySelector("[data-compte]");
      function mostra(cat) {
        var ll = cat ? totes.filter(function (i) { return i.categoria === cat; }) : totes;
        ul.innerHTML = ll.map(function (i) {
          return '<li><figure class="infografia"><img src="' + X.esc(X.arrel + i.imatge) + '" alt="' + X.esc(i.alt || "") + '" loading="lazy" width="800" height="1000">' +
            "<figcaption><strong>" + X.text(i.titol) + "</strong>" + (i.descripcio ? enLinia(i.descripcio) : "") +
            '<span class="font-info">' + (i.font ? X.esc(T.source) + " " + X.enllac(i.fontUrl || "", i.font) : "") + (i.data ? " · " + X.text(i.data) : "") + marcaVerificar(i) + "</span>" +
            "</figcaption></figure></li>";
        }).join("");
        compte.textContent = ll.length + " " + (ll.length === 1 ? T.infographic : T.infographics);
      }
      // The chosen filter goes in the address (?categoria=…), so a shared or reloaded link keeps it.
      function tria(cat, desa) {
        if (cats.indexOf(cat) < 0) cat = "";
        X.$$("[data-cat]", el).forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-cat") === cat ? "true" : "false"); });
        mostra(cat);
        if (desa && window.history && history.replaceState && window.URL) {
          var u = new URL(location.href);
          if (cat) u.searchParams.set("categoria", cat); else u.searchParams.delete("categoria");
          history.replaceState(null, "", u.pathname + u.search + u.hash);
        }
      }
      el.addEventListener("click", function (ev) {
        var b = ev.target.closest("[data-cat]");
        if (b) tria(b.getAttribute("data-cat"), true);
      });
      var inicial = "";
      try { inicial = new URLSearchParams(location.search).get("categoria") || ""; } catch (e) { /* old browser */ }
      tria(inicial, false);
    },

    forum: function (el) {
      var f = (D.lloc || {}).forum || {};
      el.innerHTML = '<div class="caixa caixa--lila"><h3 style="margin-top:0">' + X.text(f.nom || T.forumDefault) + marcaVerificar(f) + "</h3>" +
        "<p>" + enLinia(f.descripcio || "") + "</p>" +
        '<p class="petit">' + X.esc(T.forumNote) + '</p>' +
        (X.esUrlValida(f.url) ? '<a class="boto" href="' + X.esc(f.url) + '" rel="noopener noreferrer" target="_blank">' + X.esc(T.forumBtn) + X.novaPestanya + '</a>' : '<p><span class="placeholder">' + X.esc(f.url || "[URL_FORUM_MODERAT]") + "</span></p>") +
        "</div>";
    },

    universitat: function (el) {
      var u = (D.lloc || {}).serveiUniversitat || {};
      var parts = [];
      if (u.telefon) parts.push(X.esPlaceholder(u.telefon) ? X.text(u.telefon) : '<a href="' + X.esc(X.telefon(u.telefon)) + '">' + X.esc(u.telefon) + "</a>");
      if (u.correu) parts.push(X.esPlaceholder(u.correu) ? X.text(u.correu) : '<a href="mailto:' + X.esc(u.correu) + '">' + X.esc(u.correu) + "</a>");
      if (u.url) parts.push(X.enllac(u.url, T.uniWeb));
      el.innerHTML = '<div class="contacte" style="grid-template-columns:1fr"><span class="nom">' + X.text(u.nom || "") + "</span>" +
        '<p class="detall">' + enLinia(u.descripcio || "") + "<br>" + parts.join(" · ") + "</p></div>";
    }
  };

  /* ---------- Copiar plantilles ---------- */
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-copia]");
    if (!b) return;
    var origen = document.getElementById(b.getAttribute("data-copia"));
    var avis = b.nextElementSibling;
    var txt = origen ? origen.textContent : "";
    // The message is cleared after a few seconds, so copying again is announced again.
    function fet(ok) {
      if (!avis) return;
      avis.textContent = ok ? T.copied : T.copyFail;
      clearTimeout(avis._neteja);
      avis._neteja = setTimeout(function () { avis.textContent = ""; }, 4000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { fet(true); }, function () { fet(false); });
    else fet(false);
  });

  /* ---------- Progrés dels passos (només a la memòria de la pàgina) ---------- */
  function connectaProgres(ol) {
    var passos = X.$$(":scope > li.pas", ol);
    var caixa = document.querySelector('[data-progres-de="' + ol.id + '"]');
    function actualitza() {
      var fets = passos.filter(function (p) { var c = p.querySelector(".marca-fet input"); return c && c.checked; });
      passos.forEach(function (p) { var c = p.querySelector(".marca-fet input"); p.classList.toggle("fet", !!(c && c.checked)); });
      if (caixa) {
        var barra = caixa.querySelector(".progres-barra span");
        var txt = caixa.querySelector("[data-progres-text]");
        if (barra) barra.style.width = (passos.length ? Math.round(100 * fets.length / passos.length) : 0) + "%";
        if (txt) txt.textContent = X.f(T.progress, { n: fets.length, t: passos.length });
      }
    }
    ol.addEventListener("change", function (ev) { if (ev.target.closest(".marca-fet")) actualitza(); });
    actualitza();
  }

  /* ---------- Plegable steps ----------
     Each step shows its title, its first paragraph and the "Done" tick; the rest folds into
     "How to do it". The first step stays open. Without JS everything is visible, as before. */
  function plegaPassos(ol) {
    X.$$(":scope > li.pas", ol).forEach(function (pas, i) {
      // Visible part: the title and its first paragraph (or only the title if it opens with a list).
      var intro = pas.querySelector(":scope > h3 + p") || pas.querySelector(":scope > h3");
      var marca = pas.querySelector(":scope > .marca-fet");
      if (!intro) return;
      var resta = [];
      for (var n = intro.nextElementSibling; n; n = n.nextElementSibling) if (n !== marca) resta.push(n);
      if (!resta.length) return;
      var d = document.createElement("details");
      d.className = "pas-detall";
      if (i === 0) d.open = true;
      var s = document.createElement("summary");
      s.innerHTML = '<span class="mes">' + X.esc(T.stepMore || "How to do it") + '</span><span class="menys">' + X.esc(T.stepLess || "Hide the details") + "</span>";
      d.appendChild(s);
      var cos = document.createElement("div");
      cos.className = "pas-detall-cos";
      resta.forEach(function (r) { cos.appendChild(r); });
      d.appendChild(cos);
      pas.insertBefore(d, marca || null);
    });
  }
  // A link to a step (#pas-2) or to something inside a folded step opens that step first.
  // Runs after the steps are folded, on load and on every hash change.
  function obreDesti() {
    var id = (location.hash || "").slice(1);
    // A malformed hash (#%) would make decodeURIComponent throw: then use it as it is.
    try { id = decodeURIComponent(id); } catch (e) {}
    var desti = id && document.getElementById(id);
    if (!desti) return;
    var obert = false;
    // The target is the step itself: open its own "How to do it" part.
    var propi = desti.matches("li.pas") && desti.querySelector(":scope > details.pas-detall");
    if (propi && !propi.open) { propi.open = true; obert = true; }
    var d = desti.closest("details");
    if (d && !d.open) { d.open = true; obert = true; }
    // A step is scrolled to even if it was already open: the blocks above it may have grown.
    if (obert || propi) desti.scrollIntoView();
  }

  function inicia() {
    X.$$("[data-pinta]").forEach(function (el) {
      var p = pintors[el.getAttribute("data-pinta")];
      // A technical error message means nothing to visitors: it goes to the console, they see a plain notice.
      if (p) { try { p(el); } catch (e) { if (window.console) console.error(e); el.innerHTML = '<p class="petit">' + X.esc(T.dataError) + "</p>"; } }
    });
    X.$$("ol.passos[data-progres]").forEach(connectaProgres);
    X.$$("ol.passos").forEach(plegaPassos);
    obreDesti();
    window.addEventListener("hashchange", obreDesti);
  }
  window.XLPinta = { md: md, enLinia: enLinia };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia); else inicia();
})();
