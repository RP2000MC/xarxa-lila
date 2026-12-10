/* ==========================================================================
   Xarxa Lila — pinta a la pàgina el contingut dels fitxers de dades/
   --------------------------------------------------------------------------
   Qualsevol element amb data-pinta="…" s'omple sol. Exemples:
     <div data-pinta="contactes" data-etiqueta="victimes"></div>
     <ul  data-pinta="recursos" data-categoria="retirada"></ul>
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
    return h;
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
        return '<div class="caixa" style="margin-bottom:.6rem"><dt><strong>' + X.text(g.terme) + "</strong></dt><dd style=\"margin:0\">" + enLinia(g.definicio) + "</dd></div>";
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
        return '<div class="plantilla"><h3>' + X.text(p.titol) + "</h3>" +
          (p.quan ? '<p class="petit">' + enLinia(p.quan) + "</p>" : "") +
          '<blockquote id="' + id + '">' + X.esc(p.text) + "</blockquote>" +
          '<button type="button" class="boto boto--secundari" data-copia="' + id + '">' + X.esc(T.copy) + '</button>' +
          '<span class="petit" role="status" aria-live="polite" style="margin-left:.6rem"></span></div>';
      }).join("") + "</div>";
    },

    lleis: function (el) {
      var ll = filtra(D.lleis, "ambit", el.getAttribute("data-ambit"));
      if (!ll.length) return senseDades(el, "normes");
      el.innerHTML = '<div class="graella">' + ll.map(function (l) {
        return '<article class="caixa"><h4 style="margin:0 0 .3rem">' + X.text(l.norma) + (l.article ? " · " + X.text(l.article) : "") +
          ' <span class="verificar">' + X.esc(T.verifyLaw) + '</span></h4>' + md(l.resum) +
          (l.estat ? '<p class="petit"><strong>' + X.esc(T.status) + '</strong> ' + enLinia(l.estat) + "</p>" : "") +
          (l.url ? '<p class="petit sense-marge">' + X.enllac(l.url, T.officialText) + "</p>" : "") + "</article>";
      }).join("") + "</div>";
    },

    xifres: function (el) {
      var ll = D.xifres || [];
      if (!ll.length) return senseDades(el, "dades");
      el.classList.add("graella", "graella--3");
      el.style.listStyle = "none"; el.style.padding = "0";
      el.innerHTML = ll.map(function (x) {
        return '<li class="caixa caixa--lila" style="margin:0"><p style="font-size:2.2rem;font-weight:900;color:var(--lila-700);margin:0;line-height:1.1">' + X.text(x.xifra) + "</p>" +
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
      el.addEventListener("click", function (ev) {
        var b = ev.target.closest("[data-cat]");
        if (!b) return;
        X.$$("[data-cat]", el).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        mostra(b.getAttribute("data-cat"));
      });
      mostra("");
    },

    forum: function (el) {
      var f = (D.lloc || {}).forum || {};
      el.innerHTML = '<div class="caixa caixa--lila"><h3 style="margin-top:0">' + X.text(f.nom || T.forumDefault) + "</h3>" +
        "<p>" + X.text(f.descripcio || "") + "</p>" +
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
        '<p class="detall">' + X.text(u.descripcio || "") + "<br>" + parts.join(" · ") + "</p></div>";
    }
  };

  /* ---------- Copiar plantilles ---------- */
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-copia]");
    if (!b) return;
    var origen = document.getElementById(b.getAttribute("data-copia"));
    var avis = b.nextElementSibling;
    var txt = origen ? origen.textContent : "";
    function fet(ok) { if (avis) avis.textContent = ok ? T.copied : T.copyFail; }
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

  function inicia() {
    X.$$("[data-pinta]").forEach(function (el) {
      var p = pintors[el.getAttribute("data-pinta")];
      if (p) { try { p(el); } catch (e) { el.innerHTML = '<p class="petit">[' + X.esc(T.dataError) + ' ' + X.esc(e.message) + ']</p>'; } }
    });
    X.$$("ol.passos[data-progres]").forEach(connectaProgres);
  }
  window.XLPinta = { md: md, enLinia: enLinia };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia); else inicia();
})();
