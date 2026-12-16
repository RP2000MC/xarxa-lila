/* ==========================================================================
   Xarxa Lila — shared code for every page
   - Quick exit (button + Esc key) using location.replace
   - Helpline strip, header, language switcher, menu, footer
   - "Browse without leaving a trace" dialog (with its own quick exit button)
   - Links between pages of the site replace the history entry (see enllacosSenseRastre)
   - Content warning (if the page has <body data-avis-contingut>)
   - Small helpers to render data (XL.text, XL.enllac…)
   Interface text comes from js/i18n.js, chosen by <html lang="…">.
   Saves nothing: no cookies, no localStorage, no analytics.
   ========================================================================== */
(function () {
  "use strict";

  var D = window.DADES || {};
  var LLOC = D.lloc || {};
  var arrel = document.documentElement.getAttribute("data-arrel") || ""; // "" at the root, "../" inside es/ or ca/
  var lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  var TEXTOS = window.XL_TEXTOS || {};
  var T = TEXTOS[lang] || TEXTOS.en || {};
  var IDIOMES = window.XL_IDIOMES || [];

  function f(plantilla, valors) { // "Page {i} of {n}" → fills in the values
    return String(plantilla || "").replace(/\{(\w+)\}/g, function (m, k) { return valors && valors[k] != null ? valors[k] : m; });
  }

  /* ---------------- Quick exit ---------------- */
  function sortidaRapida(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    var desti = LLOC.sortidaRapidaUrl || "https://www.bbc.com/weather";
    try {
      document.title = "";
      document.documentElement.style.background = "#fff";
      document.body.innerHTML = "";
    } catch (e) { /* nothing */ }
    // replace(): the current page is swapped out of the history, so Back doesn't return to it.
    window.location.replace(desti);
  }

  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Escape" && ev.key !== "Esc") return;
    // Esc while composing text with an IME (Chinese, Japanese…) cancels the composition: not an exit.
    if (ev.isComposing || ev.keyCode === 229) return;
    // If a dialog is open, the first Esc closes it (native behaviour). The next one exits.
    if (document.querySelector("dialog[open]")) return;
    // Esc inside a field that already has text: the first Esc only leaves the field, so a stray
    // key press doesn't wipe a half-written report. A second Esc exits. (The button always exits at once.)
    var a = document.activeElement;
    if (a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && !/^(checkbox|radio|button|submit|file)$/i.test(a.type) && a.value) {
      a.blur();
      return;
    }
    sortidaRapida(ev);
  });

  /* ---------------- Helpers ---------------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  // Escapes the text and highlights placeholders [LIKE THIS] so they are noticed before publishing.
  function text(s) {
    return esc(s).replace(/\[([^\]]{1,200})\]/g, '<span class="placeholder">[$1]</span>');
  }
  function esPlaceholder(s) { return !s || /^\s*\[.*\]\s*$/.test(s); }
  function esUrlValida(u) { return typeof u === "string" && /^(https?:|mailto:|tel:)/i.test(u.trim()); }
  var novaPestanya = '<span class="visualment-amagat"> ' + esc(T.newTab || "") + "</span>";

  // Safe external link. If the URL is still a placeholder, shows the text without a link.
  function enllac(url, etiqueta, classe) {
    if (!esUrlValida(url)) {
      return '<span class="' + (classe || "") + '">' + text(etiqueta) + "</span>" +
        (url ? ' <span class="placeholder">' + esc(url) + "</span>" : "");
    }
    var extern = /^https?:/i.test(url);
    var cls = [classe || "", extern ? "extern" : ""].join(" ").trim();
    return '<a href="' + esc(url.trim()) + '"' + (cls ? ' class="' + cls + '"' : "") +
      (extern ? ' rel="noopener noreferrer" target="_blank"' : "") + ">" + text(etiqueta) +
      (extern ? novaPestanya : "") + "</a>";
  }
  function telefon(num) {
    var net = String(num).replace(/[^\d+]/g, "");
    return net ? "tel:" + net : "";
  }
  function dataLlegible(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) return iso || "";
    if (lang === "eu") { // many browsers have no Basque date data and fall back to English, so build it here
      var urtea = m[1], bi = urtea.slice(-2), eguna = parseInt(m[3], 10);
      // "-eko" after numbers whose Basque word ends in a consonant (…1 bat, …5 bost, 10/30/50/70/90 hamar, 100 ehun)
      var ko = (/[15]$/.test(bi) || /^[13579]0$/.test(bi) || (bi === "00" && urtea.slice(-3, -2) !== "0")) ? "eko" : "ko";
      var a = (eguna === 11 || eguna === 31) ? "" : "a"; // hamaika already ends in -a: "abenduaren 11"
      return urtea + ko + " " + ((T.months || [])[parseInt(m[2], 10) - 1] || m[2]) + " " + eguna + a;
    }
    try { // Intl formats the date the way each language expects ("10 de desembre de 2026")
      return new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" })
        .format(new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])));
    } catch (e) {
      return f(T.dateFormat || "{d} {m} {y}", { d: parseInt(m[3], 10), m: (T.months || [])[parseInt(m[2], 10) - 1] || m[2], y: m[1] });
    }
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------------- Icons (inline SVG, decorative) ---------------- */
  function svg(cos, vb) {
    return '<svg viewBox="' + (vb || "0 0 24 24") + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + cos + "</svg>";
  }
  var icones = {
    cor: svg('<path d="M12 20.5s-7.6-4.6-9.4-9.2C1.3 8 3.4 4.8 6.8 4.8c2 0 3.6 1.1 5.2 3.1 1.6-2 3.2-3.1 5.2-3.1 3.4 0 5.5 3.2 4.2 6.5-1.8 4.6-9.4 9.2-9.4 9.2z"/>'),
    missatge: svg('<path d="M4 4.5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9.5L5 20v-3.5H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z"/><path d="M12 7.8v4"/><path d="M12 14.2v.1"/>'),
    llibre: svg('<path d="M3 5.5C5.6 4 8.6 4 12 6c3.4-2 6.4-2 9-.5V19c-2.6-1.5-5.6-1.5-9 .5-3.4-2-6.4-2-9-.5z"/><path d="M12 6v13.5"/>'),
    compartir: svg('<path d="M12 15V4"/><path d="M7.5 8.5 12 4l4.5 4.5"/><path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>'),
    sortida: svg('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>'),
    telefon: svg('<path d="M5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.7 5.7l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 5.7 2 2 0 0 1 5 3.5z"/>'),
    ull: svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    avis: svg('<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5"/><path d="M12 17.2v.1"/>'),
    escut: svg('<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
    descarrega: svg('<path d="M12 4v11"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M4 19.5h16"/>'),
    impressora: svg('<path d="M7 9V3.5h10V9"/><rect x="3.5" y="9" width="17" height="8" rx="2"/><path d="M7 14h10v6.5H7z"/>'),
    menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    tanca: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
    idioma: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>')
  };
  var logoSvg = '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect width="48" height="48" rx="11" fill="#4b2170"/><path d="M24 11.5 L36.8 20.8 L31.9 35.9 L16.1 35.9 L11.2 20.8 Z M24 25 L24 11.5 M24 25 L36.8 20.8 M24 25 L31.9 35.9 M24 25 L16.1 35.9 M24 25 L11.2 20.8" fill="none" stroke="#cdb8ea" stroke-width="1.8" stroke-linejoin="round"/><g fill="#fff"><circle cx="24" cy="11.5" r="3.4"/><circle cx="36.8" cy="20.8" r="3.4"/><circle cx="31.9" cy="35.9" r="3.4"/><circle cx="16.1" cy="35.9" r="3.4"/><circle cx="11.2" cy="20.8" r="3.4"/></g><circle cx="24" cy="25" r="4.6" fill="#e6a23c"/></svg>';

  /* ---------------- Site sections ---------------- */
  var SECCIONS = ["victimes", "testimonis", "informacio", "comparteix"].map(function (id) {
    return { id: id, href: id + ".html", text: (T.sections || {})[id] || id };
  });

  /* ---------------- Language switcher ---------------- */
  // A drop-down (<details>): the button shows the current language, the list shows every language
  // by its full name. <details> opens and closes with the keyboard without any extra script.
  // The header copy is a <nav> landmark; the footer copy is a plain group, so screen readers
  // don't list two identical "Language" landmarks.
  // Esc is left alone on purpose: it is always the quick exit.
  function selectorIdioma(alPeu) {
    if (IDIOMES.length < 2) return "";
    var fitxer = location.pathname.split("/").pop() || "index.html";
    if (!/\.html?$/i.test(fitxer)) fitxer = "index.html";
    var etiqueta = (alPeu ? 'div role="group"' : "nav");
    var actual = IDIOMES.filter(function (i) { return i.codi === lang; })[0] || IDIOMES[0];
    return "<" + etiqueta + ' class="selector-idioma" aria-label="' + esc(T.language || "Language") + '">' +
      "<details><summary>" + icones.idioma +
        '<span class="visualment-amagat">' + esc(T.language || "Language") + ": </span>" +
        '<span lang="' + esc(actual.codi) + '">' + esc(actual.codi.toUpperCase()) +
        '<span class="visualment-amagat"> ' + esc(actual.nom) + "</span></span>" +
        svg('<path d="m6 9 6 6 6-6"/>') +
      "</summary><ul>" +
      IDIOMES.map(function (i) {
        var esActual = i.codi === lang;
        return '<li><a href="' + esc(arrel + i.carpeta + fitxer) + location.hash.replace(/[^#\w-]/g, "") + '" lang="' + esc(i.codi) + '" hreflang="' + esc(i.codi) + '"' +
          (esActual ? ' aria-current="true"' : "") + ">" + esc(i.nom) + "</a></li>";
      }).join("") + "</ul></details>" + (alPeu ? "</div>" : "</nav>");
  }

  // Close an open language list when the person clicks or tabs outside it, and keep the list
  // inside the screen (it opens to the left when there is no room on the right).
  function activaSelectorsIdioma() {
    var tots = $$(".selector-idioma details");
    function tancaAltres(excepte) {
      tots.forEach(function (d) { if (d !== excepte) d.removeAttribute("open"); });
    }
    tots.forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (!d.open) return;
        tancaAltres(d);
        var llista = $("ul", d);
        d.classList.remove("cap-a-esquerra");
        if (llista && llista.getBoundingClientRect().right > document.documentElement.clientWidth - 8) {
          d.classList.add("cap-a-esquerra");
        }
      });
      d.addEventListener("focusout", function (ev) {
        if (d.open && ev.relatedTarget && !d.contains(ev.relatedTarget)) d.removeAttribute("open");
      });
    });
    document.addEventListener("click", function (ev) {
      tots.forEach(function (d) { if (d.open && !d.contains(ev.target)) d.removeAttribute("open"); });
    });
  }

  /* ---------------- Header ---------------- */
  function pintaCapcalera() {
    var pagina = document.body.getAttribute("data-pagina") || "";
    var numeros = (LLOC.numerosCapcalera || []).map(function (n) {
      return '<li><a href="' + esc(telefon(n.numero)) + '"><span class="num">' + esc(n.numero) + "</span>" + esc(n.text) + "</a></li>";
    }).join("");

    var html =
      '<a class="salta-contingut" href="#contingut">' + esc(T.skip) + "</a>" +
      '<div class="franja-emergencia"><div class="contenidor">' +
        '<ul aria-label="' + esc(T.helplines) + '">' + numeros + "</ul>" +
        '<div class="franja-accions">' + selectorIdioma() +
        '<button type="button" class="boto-privadesa" data-obre-privadesa>' + esc(T.privacyBtn) + "</button></div>" +
      "</div></div>" +
      '<header class="capcalera"><div class="contenidor">' +
        '<a class="logo" href="' + esc(arrel + (IDIOMES.filter(function (i) { return i.codi === lang; })[0] || { carpeta: "" }).carpeta) + 'index.html">' + logoSvg +
          '<span><span translate="no">' + esc(LLOC.nom || "Xarxa Lila") + "</span><small>" + esc(LLOC.lema || "") + "</small></span></a>" +
        '<button type="button" class="boto-menu" aria-expanded="false" aria-controls="menu-principal">' + icones.menu + esc(T.menu) + "</button>" +
        '<nav class="navegacio" id="menu-principal" aria-label="' + esc(T.mainNav) + '"><ul>' +
          SECCIONS.map(function (s) {
            return '<li><a href="' + esc(s.href) + '"' + (s.id === pagina ? ' aria-current="page"' : "") + ">" + esc(s.text) + "</a></li>";
          }).join("") +
        "</ul></nav>" +
      "</div></header>";

    var contenidor = document.createElement("div");
    contenidor.id = "capcalera-lloc";
    contenidor.innerHTML = html;
    document.body.insertBefore(contenidor, document.body.firstChild);

    if (document.body.hasAttribute("data-avis-contingut")) {
      var avis = document.createElement("div");
      avis.className = "avis-contingut";
      avis.setAttribute("role", "note");
      avis.innerHTML = '<div class="contenidor">' + icones.avis + "<p>" + (T.contentWarning || "") + "</p></div>";
      contenidor.appendChild(avis);
    }

    var botoMenu = $(".boto-menu", contenidor);
    var nav = $("#menu-principal", contenidor);
    botoMenu.addEventListener("click", function () {
      var obert = nav.classList.toggle("oberta");
      botoMenu.setAttribute("aria-expanded", obert ? "true" : "false");
    });

    // The Quick exit link is already in the HTML (it must work before and without JS).
    // Here it only gets the icon, the Esc hint and location.replace (so Back doesn't return here).
    var boto = $("[data-sortida-rapida]");
    if (!boto) {
      boto = document.createElement("a");
      boto.className = "sortida-rapida";
      boto.setAttribute("data-sortida-rapida", "");
      boto.href = LLOC.sortidaRapidaUrl || "https://www.bbc.com/weather";
      document.body.insertBefore(boto, document.body.firstChild);
    }
    boto.setAttribute("aria-label", T.exitLabel || "Quick exit");
    boto.innerHTML = icones.sortida + "<span>" + esc(T.exitText) + '</span><kbd class="nomes-teclat" aria-hidden="true">Esc</kbd>';
    boto.addEventListener("click", sortidaRapida);
  }

  /* ---------------- Privacy dialog ---------------- */
  function pintaDialegPrivadesa() {
    var d = document.createElement("dialog");
    d.id = "dialeg-privadesa";
    d.setAttribute("aria-labelledby", "titol-privadesa");
    // showModal() makes the rest of the page inert, fixed Quick exit button included,
    // so the dialog has its own Quick exit button (sticky at the bottom).
    d.innerHTML =
      '<div class="dialeg-cos">' +
      '<button type="button" class="boto boto--secundari tanca" data-tanca-dialeg aria-label="' + esc(T.close) + '">' + icones.tanca + "</button>" +
      '<h2 id="titol-privadesa">' + esc(T.privacyTitle) + "</h2>" +
      "<p>" + esc(T.privacyIntro) + "</p>" +
      '<ul class="llista-si">' + (T.privacyItems || []).map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>" +
      '<p class="petit">' + esc(T.privacyNote) + "</p>" +
      '<div class="botons"><button type="button" class="boto" data-tanca-dialeg>' + esc(T.gotIt) + "</button></div>" +
      "</div>" +
      '<div class="dialeg-sortida"><button type="button" class="sortida-rapida" data-sortida-dialeg aria-label="' +
        esc(T.exitLabel || "Quick exit") + '">' + icones.sortida + "<span>" + esc(T.exitText || "Quick exit") + "</span></button></div>";
    document.body.appendChild(d);
    $("[data-sortida-dialeg]", d).addEventListener("click", sortidaRapida);

    document.addEventListener("click", function (ev) {
      if (ev.target.closest("[data-obre-privadesa]")) {
        ev.preventDefault();
        if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
      }
      if (ev.target.closest("[data-tanca-dialeg]")) {
        var dial = ev.target.closest("dialog");
        if (dial) { if (typeof dial.close === "function") dial.close(); else dial.removeAttribute("open"); }
      }
    });
    d.addEventListener("click", function (ev) { if (ev.target === d && d.close) d.close(); });
  }

  /* ---------------- Links between pages ---------------- */
  // Same-site links (#parts of a page too) use location.replace, so a whole visit is one history
  // entry and the quick exit then replaces it: Back doesn't show earlier pages of this site.
  function enllacosSenseRastre() {
    var r = document.createElement("a");
    r.href = arrel || "./";
    var base = r.href.split(/[?#]/)[0]; // site root as an absolute URL
    document.addEventListener("click", function (ev) {
      if (ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
      var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
      if (!a || a.hasAttribute("download")) return;
      var finestra = a.getAttribute("target");
      if (finestra && finestra.toLowerCase() !== "_self") return;
      var url = a.href;
      if (typeof url !== "string" || url.indexOf(base) !== 0) return; // other sites, tel:, mailto:
      var cami = url.split(/[?#]/)[0];
      if (!/(\.html?|\/)$/i.test(cami)) return; // pages only, not PDFs or images
      // A #link to a part of this same page also goes through replace(): the browser still
      // scrolls there, moves the focus start and fires hashchange, but adds no Back step.
      ev.preventDefault();
      window.location.replace(url);
    });
  }

  /* ---------------- Footer ---------------- */
  function pintaPeu() {
    var correu = LLOC.correuContacte || "";
    var correuHtml = !esPlaceholder(correu) && /@/.test(correu)
      ? '<a href="mailto:' + esc(correu) + '">' + esc(correu) + "</a>"
      : text(correu);
    var peu = document.createElement("footer");
    peu.className = "peu";
    peu.innerHTML =
      '<div class="contenidor"><div class="graella-peu">' +
        "<div>" +
          '<p class="avis-legal">' + esc(T.disclaimer) + "</p>" +
          '<p class="petit" style="color:#e9def4">' + text(LLOC.projecte || "") + "</p>" +
        "</div>" +
        "<div><h2>" + esc(T.footerSections) + "</h2><ul>" +
          '<li><a href="index.html">' + esc(T.home) + "</a></li>" +
          SECCIONS.map(function (s) { return '<li><a href="' + esc(s.href) + '">' + esc(s.text) + "</a></li>"; }).join("") +
        "</ul></div>" +
        "<div><h2>" + esc(T.footerPrivacy) + "</h2>" +
          "<p>" + esc(T.footerPrivacyText) + "</p>" +
          '<p><button type="button" class="boto-privadesa" data-obre-privadesa>' + esc(T.footerPrivacyLink) + "</button></p>" +
          "<h2>" + esc(T.footerContact) + "</h2><p>" + correuHtml + "</p>" +
        "</div>" +
      "</div>" +
      '<div class="linia-final"><span>' + esc(T.lastUpdated) + ' <time datetime="' + esc(LLOC.darreraActualitzacio || "") + '">' +
        esc(dataLlegible(LLOC.darreraActualitzacio)) + "</time></span>" +
        '<span class="nomes-teclat">' + (T.escHint || "") + "</span>" + selectorIdioma(true) + "</div>" +
      "</div>";
    document.body.appendChild(peu);
  }

  /* ---------------- Expose helpers to the other scripts ---------------- */
  window.XL = {
    esc: esc, text: text, enllac: enllac, telefon: telefon, esPlaceholder: esPlaceholder,
    esUrlValida: esUrlValida, dataLlegible: dataLlegible, icones: icones, $: $, $$: $$,
    sortidaRapida: sortidaRapida, dades: D, arrel: arrel, lang: lang, T: T, f: f, novaPestanya: novaPestanya
  };

  function inicia() {
    pintaCapcalera();
    pintaDialegPrivadesa();
    pintaPeu();
    activaSelectorsIdioma();
    enllacosSenseRastre();
    $$("[data-icona]").forEach(function (n) { if (icones[n.getAttribute("data-icona")]) n.innerHTML = icones[n.getAttribute("data-icona")]; });
    document.dispatchEvent(new CustomEvent("xl:llest"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia);
  else inicia();
})();
