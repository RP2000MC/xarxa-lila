/* ==========================================================================
   Xarxa Lila — formulari «Comparteix un recurs»
   Envia a Google Apps Script (recomanat, accepta fitxers) o a Web3Forms
   (només textos). Configuració a dades/lloc.js → formulari.
   ========================================================================== */
(function () {
  "use strict";

  var form = document.getElementById("form-recurs");
  if (!form) return;

  var CONF = (window.DADES && DADES.lloc && DADES.lloc.formulari) || {};
  var F = (window.XL && XL.T && XL.T.form) || {};
  var MAX_MB = CONF.midaMaximaMB || 10;
  var obert = Date.now();
  var estat = document.getElementById("estat-recurs");
  var boto = form.querySelector('button[type="submit"]');

  var EXT_PERMESES = /\.(pdf|png|jpe?g)$/i;
  var MIME_PERMESOS = ["application/pdf", "image/png", "image/jpeg"];

  // The box is aria-live. It is emptied first and filled a moment later, because screen readers
  // often skip a change made in the same tick. "enfoca" moves focus to it (used after a send).
  var tempsEstat;
  function buidaEstat() {
    clearTimeout(tempsEstat);
    estat.className = "estat-formulari";
    estat.innerHTML = "";
  }
  function mostraEstat(tipus, html, enfoca) {
    buidaEstat();
    tempsEstat = setTimeout(function () {
      estat.className = "estat-formulari " + tipus;
      estat.innerHTML = html;
      if (enfoca) {
        estat.setAttribute("tabindex", "-1");
        estat.focus();
      }
      if (estat.scrollIntoView) estat.scrollIntoView({ block: "nearest" });
    }, 100);
  }
  // The server's own error text is never shown: every failed send gets the same localized message
  function errorEnviament() {
    return XL.esc(XL.f(F.sendError, { e: F.unknownError }));
  }
  // While sending: form marked busy and submit button disabled
  function ocupat(si) {
    boto.disabled = si;
    boto.textContent = si ? F.sending : F.send;
    if (si) form.setAttribute("aria-busy", "true");
    else form.removeAttribute("aria-busy");
  }
  // A disabled button can lose focus; after a failed send, give it back so keyboard users aren't lost
  function tornaFocus() {
    var a = document.activeElement;
    if (!a || a === document.body) boto.focus();
  }
  function errorCamp(camp, missatge) {
    var id = camp.id + "-error";
    var p = document.getElementById(id);
    if (!missatge) {
      camp.removeAttribute("aria-invalid");
      if (p) p.remove();
      var desc = (camp.getAttribute("aria-describedby") || "").split(" ").filter(function (x) { return x && x !== id; }).join(" ");
      if (desc) camp.setAttribute("aria-describedby", desc); else camp.removeAttribute("aria-describedby");
      return;
    }
    camp.setAttribute("aria-invalid", "true");
    if (!p) {
      p = document.createElement("p");
      p.className = "error-camp";
      p.id = id;
      (camp.closest(".camp") || camp.parentNode).appendChild(p);
      camp.setAttribute("aria-describedby", ((camp.getAttribute("aria-describedby") || "") + " " + id).trim());
    }
    p.textContent = missatge;
  }

  // Llegeix els primers bytes per saber el tipus real del fitxer (no ens fiem del nom)
  function tipusReal(fitxer) {
    return new Promise(function (resol) {
      var r = new FileReader();
      r.onload = function () {
        var b = new Uint8Array(r.result);
        if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return resol("pdf");
        if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) return resol("png");
        if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return resol("jpg");
        resol(null);
      };
      r.onerror = function () { resol(null); };
      r.readAsArrayBuffer(fitxer.slice(0, 8));
    });
  }
  function aBase64(fitxer) {
    return new Promise(function (resol, rebutja) {
      var r = new FileReader();
      r.onload = function () { resol(String(r.result).split(",")[1] || ""); };
      r.onerror = rebutja;
      r.readAsDataURL(fitxer);
    });
  }

  function valor(nom) {
    var c = form.elements[nom];
    if (!c) return "";
    if (c.length && !c.tagName) { // grup de ràdios
      for (var i = 0; i < c.length; i++) if (c[i].checked) return c[i].value;
      return "";
    }
    if (c.type === "checkbox") return c.checked;
    return (c.value || "").trim();
  }

  // Comprovació del fitxer en triar-lo, per avisar de seguida
  var campFitxer = form.elements.fitxer;
  if (campFitxer) {
    campFitxer.addEventListener("change", function () {
      validaFitxer().then(function (msg) { errorCamp(campFitxer, msg); });
    });
  }

  function validaFitxer() {
    var f = campFitxer && campFitxer.files && campFitxer.files[0];
    if (!f) return Promise.resolve("");
    if (f.size > MAX_MB * 1024 * 1024) return Promise.resolve(XL.f(F.tooBig, { mb: MAX_MB }));
    if (!EXT_PERMESES.test(f.name) || (f.type && MIME_PERMESOS.indexOf(f.type) < 0)) {
      return Promise.resolve(F.badType);
    }
    return tipusReal(f).then(function (t) {
      if (!t) return F.badFile;
      if (t !== "pdf" && valor("tipus") !== "infografia") return F.imagesOnlyInfographics;
      return "";
    });
  }

  function valida() {
    var errors = [];
    var desc = form.elements.descripcio;
    errorCamp(desc, "");
    if (!valor("descripcio")) { errorCamp(desc, F.needDescription); errors.push(desc); }

    var url = form.elements.url;
    errorCamp(url, "");
    var u = valor("url");
    var teFitxer = campFitxer && campFitxer.files && campFitxer.files.length > 0;
    if (u && !/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(u)) { errorCamp(url, F.badUrl); errors.push(url); }
    else if (!u && !teFitxer) { errorCamp(url, F.needUrlOrFile); errors.push(url); }

    var correu = form.elements.correu;
    errorCamp(correu, "");
    if (valor("correu") && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(valor("correu"))) { errorCamp(correu, F.badEmail); errors.push(correu); }

    ["consentiment", "no-intimes"].forEach(function (n) {
      var c = form.elements[n];
      errorCamp(c, "");
      if (!c.checked) { errorCamp(c, F.needCheck); errors.push(c); }
    });

    return validaFitxer().then(function (msg) {
      errorCamp(campFitxer, msg);
      if (msg) errors.push(campFitxer);
      return errors;
    });
  }

  // Without a time limit, "Sending…" could hang forever on a bad mobile connection.
  function ambTempsLimit(opcions) {
    if (typeof AbortController !== "function") return opcions;
    var ctrl = new AbortController();
    setTimeout(function () { ctrl.abort(); }, 60000);
    opcions.signal = ctrl.signal;
    return opcions;
  }

  // An error message disappears as soon as the person starts fixing that field.
  function netejaEnEditar(ev) {
    var c = ev.target;
    if (c && c.getAttribute && c.getAttribute("aria-invalid") === "true") errorCamp(c, "");
  }
  form.addEventListener("input", netejaEnEditar);
  form.addEventListener("change", netejaEnEditar);

  function enviaAppsScript(dades) {
    return fetch(CONF.urlAppsScript, ambTempsLimit({
      method: "POST",
      // text/plain evita la petició prèvia CORS, que Apps Script no admet
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(dades),
      redirect: "follow",
      credentials: "omit",
      referrerPolicy: "no-referrer"
    })).then(function (r) { return r.json(); });
  }
  function enviaWeb3forms(dades) {
    var cos = {
      access_key: CONF.clauWeb3forms,
      subject: "[Xarxa Lila] Nou recurs per revisar",
      from_name: "Xarxa Lila (formulari)",
      botcheck: dades.web ? true : "",
      "Tipus": dades.tipus, "Secció": dades.seccio, "Enllaç": dades.url || "(cap)",
      "Descripció": dades.descripcio, "Nom": dades.nom || "(anònim)", "Correu": dades.correu || "(cap)"
    };
    if (dades.correu) cos.replyto = dades.correu;
    return fetch("https://api.web3forms.com/submit", ambTempsLimit({
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(cos),
      credentials: "omit",
      referrerPolicy: "no-referrer"
    })).then(function (r) { return r.json(); }).then(function (j) { return { ok: !!j.success }; });
  }

  function confirmacio(extra) {
    mostraEstat("ok", F.thanks + (extra || ""), true);
    form.reset();
    obert = Date.now();
  }

  // True from the click until the send ends: validation reads the file first, so a double click
  // must be ignored before aria-busy is set
  var enviant = false;
  function allibera() { enviant = false; }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (enviant) return; // already checking or sending
    enviant = true;
    buidaEstat();

    // Promise.resolve first, so an unexpected error in valida() still reaches allibera
    Promise.resolve().then(valida).then(function (errors) {
      if (errors.length) {
        mostraEstat("error", XL.esc(F.fixFields));
        errors[0].focus();
        return;
      }
      var dades = {
        nom: valor("nom"), correu: valor("correu"), tipus: valor("tipus"), url: valor("url"),
        descripcio: valor("descripcio"), seccio: valor("seccio"), consentiment: true,
        web: valor("xl-trampa"), temps: Date.now() - obert // trap field (renamed from "web" so autofill doesn't fill it)
      };

      // Camp parany ple o enviament instantani → robot: fem veure que ha anat bé i no enviem res
      if (dades.web || dades.temps < 3000) { confirmacio(); return; }

      var servei = CONF.servei || "apps-script";
      var url = servei === "web3forms" ? CONF.clauWeb3forms : CONF.urlAppsScript;
      if (!url || /^\s*\[/.test(url)) {
        mostraEstat("error", F.notConfigured);
        return;
      }

      ocupat(true);
      var enviat = false;
      var f = campFitxer && campFitxer.files && campFitxer.files[0];
      var preparat = Promise.resolve();
      if (f && servei === "apps-script") {
        preparat = aBase64(f).then(function (b64) { dades.fitxer = { nom: f.name, tipus: f.type, base64: b64 }; });
      }
      return preparat
        .then(function () { return servei === "web3forms" ? enviaWeb3forms(dades) : enviaAppsScript(dades); })
        .then(function (r) {
          if (r && r.ok) {
            enviat = true;
            confirmacio(f && servei === "web3forms" ? "<br><em>" + XL.esc(F.textOnly) + "</em>" : "");
          } else {
            // r.codi ("limit", "mida", "tipus", "dades", "error") is not shown; the generic message
            // already says to try again later, which also fits "limit"
            mostraEstat("error", errorEnviament());
          }
        })
        .catch(function () {
          mostraEstat("error", XL.esc(F.networkError));
        })
        .then(function () {
          ocupat(false);
          if (!enviat) tornaFocus();
        });
    }).then(allibera, allibera);
  });
})();
