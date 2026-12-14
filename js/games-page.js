(function () {
  "use strict";

  var email = window.GAMES_EMAIL;

  /* Unisce l'elenco automatico (games-dati.js) con i testi in italiano (games.js) */
  function chiave(nome) { return String(nome || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }
  var manuali = {};
  (window.GAMES || []).forEach(function (g) { manuali[chiave(g.nome)] = g; });
  var auto = (window.GAMES_AUTO && window.GAMES_AUTO.progetti) || [];
  var elenco = auto.map(function (a) {
    var m = manuali[chiave(a.nome)];
    var unito = {};
    Object.keys(a).forEach(function (k) { unito[k] = a[k]; });
    if (m) {
      Object.keys(m).forEach(function (k) { if (m[k] !== undefined && m[k] !== "") unito[k] = m[k]; });
      delete manuali[chiave(a.nome)];
    }
    return unito;
  });
  /* Progetti aggiunti solo a mano */
  (window.GAMES || []).forEach(function (g) { if (manuali[chiave(g.nome)]) elenco.push(g); });

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  /* Link mailto con oggetto e testo già compilati */
  function mailSupporto(nome) {
    var oggetto = "Supporto Horizon For The Games" + (nome ? " – " + nome : "");
    var corpo = [
      "Ciao,",
      "",
      "Progetto: " + (nome || ""),
      "Versione di Minecraft: ",
      "Loader e versione (Iris, OptiFine, Fabric, NeoForge…): ",
      "Scheda video e sistema operativo: ",
      "Altre mod installate: ",
      "",
      "Cosa succede:",
      "",
      "Cosa ti aspettavi:",
      "",
      "(Se puoi, allega uno screenshot e il file latest.log o il crash report.)"
    ].join("\n");
    return "mailto:" + email + "?subject=" + encodeURIComponent(oggetto) + "&body=" + encodeURIComponent(corpo);
  }

  document.querySelectorAll("[data-mail-supporto]").forEach(function (a) {
    a.href = mailSupporto("");
  });
  document.querySelectorAll("[data-mail-indirizzo]").forEach(function (a) {
    a.href = "mailto:" + email;
    a.textContent = email;
  });

  var NON_SUPPORTATI = "games-non-supportati.html";

  /* Sottopagina dei progetti non supportati */
  var listaNo = document.getElementById("elenco-non-supportati");
  if (listaNo) {
    elenco.filter(function (g) { return g.supportato === false; }).forEach(function (g) {
      var li = el("li", "riga-non-supportato reveal");
      if (g.icona) {
        var ic = el("img", "card-game-icona");
        ic.src = g.icona; ic.alt = ""; ic.width = 48; ic.height = 48; ic.loading = "lazy";
        ic.addEventListener("error", function () { ic.remove(); });
        li.appendChild(ic);
      }
      var t = el("div", "riga-testo");
      t.appendChild(el("h3", null, g.nome));
      t.appendChild(el("p", null, g.tipo ? g.tipo.charAt(0).toUpperCase() + g.tipo.slice(1) : ""));
      li.appendChild(t);
      li.appendChild(el("span", "badge-no", "Non supportato"));
      listaNo.appendChild(li);
    });
  }

  var griglia = document.getElementById("elenco-games");
  if (!griglia) return;
  if (!elenco.length) {
    /* Elenco vuoto: nasconde la sezione e il pulsante che porta lì */
    var sezione = document.getElementById("shader-e-mod");
    if (sezione) sezione.hidden = true;
    document.querySelectorAll('a[href="#shader-e-mod"]').forEach(function (a) { a.hidden = true; });
    return;
  }
  griglia.hidden = false;

  elenco.forEach(function (g) {
    var card = el("li", "card-game reveal");
    var testa = el("div", "card-game-testa");
    if (g.icona) {
      var ic = el("img", "card-game-icona");
      ic.src = g.icona;
      ic.alt = "";
      ic.width = 56;
      ic.height = 56;
      ic.loading = "lazy";
      ic.addEventListener("error", function () { ic.remove(); });
      testa.appendChild(ic);
    }
    testa.appendChild(el("p", "card-game-tipo", g.tipo || ""));
    card.appendChild(testa);
    card.appendChild(el("h3", null, g.nome));
    if (g.descrizione) card.appendChild(el("p", "card-game-desc", g.descrizione));

    var meta = [];
    if (g.versioni) meta.push("Minecraft " + g.versioni);
    if (g.loader) meta.push(g.loader);
    if (meta.length) card.appendChild(el("p", "card-game-meta", meta.join(" · ")));

    var azioni = el("div", "card-game-azioni");
    [["Modrinth", g.modrinth], ["CurseForge", g.curseforge]].forEach(function (l) {
      if (!l[1]) return;
      var a = el("a", "link-freccia", l[0]);
      a.href = l[1];
      a.rel = "noopener";
      a.setAttribute("aria-label", g.nome + " su " + l[0]);
      azioni.appendChild(a);
    });
    var s;
    if (g.supportato === false) {
      s = el("a", "link-freccia link-non-supportato", "Supporto non disponibile");
      s.href = NON_SUPPORTATI;
      s.setAttribute("aria-label", g.nome + ": supporto non disponibile, scopri perché");
    } else {
      s = el("a", "link-freccia", "Chiedi supporto");
      s.href = mailSupporto(g.nome);
      s.setAttribute("aria-label", "Chiedi supporto per " + g.nome + " via email");
    }
    azioni.appendChild(s);
    card.appendChild(azioni);

    griglia.appendChild(card);
  });
})();
