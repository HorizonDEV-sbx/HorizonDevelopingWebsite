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

  /* Icona del progetto; se manca o non si carica resta l'iniziale del nome */
  function icona(g, cls, lato) {
    var box = el("span", cls);
    box.setAttribute("aria-hidden", "true");
    box.appendChild(el("span", "icona-iniziale", (g.nome || "?").charAt(0)));
    if (g.icona) {
      var img = el("img");
      img.src = g.icona; img.alt = ""; img.width = lato; img.height = lato; img.loading = "lazy";
      img.addEventListener("error", function () { img.remove(); });
      box.appendChild(img);
    }
    return box;
  }

  function maiuscola(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : ""; }

  function linkPiattaforme(g, cls) {
    var out = [];
    [["Modrinth", g.modrinth], ["CurseForge", g.curseforge]].forEach(function (l) {
      if (!l[1]) return;
      var a = el("a", cls, l[0]);
      a.href = l[1];
      a.rel = "noopener";
      a.setAttribute("aria-label", g.nome + " su " + l[0]);
      out.push(a);
    });
    return out;
  }

  function meta(g) {
    var m = [];
    if (g.versioni) m.push("Minecraft " + g.versioni);
    if (g.loader) m.push(g.loader);
    return m.join(" · ");
  }

  /* Sottopagina dei progetti non supportati */
  var listaNo = document.getElementById("elenco-non-supportati");
  if (listaNo) {
    elenco.filter(function (g) { return g.supportato === false; }).forEach(function (g) {
      var li = el("li", "riga-non-supportato reveal");
      li.appendChild(icona(g, "card-game-icona", 48));
      var t = el("div", "riga-testo");
      t.appendChild(el("h3", null, g.nome));
      t.appendChild(el("p", null, maiuscola(g.tipo)));
      li.appendChild(t);
      li.appendChild(el("span", "badge-no", "Non supportato"));
      listaNo.appendChild(li);
    });
  }

  var griglia = document.getElementById("elenco-games");
  if (!griglia) return;
  if (!elenco.length) {
    /* Elenco vuoto: nasconde la sezione e i pulsanti che portano lì */
    var sezione = document.getElementById("shader-e-mod");
    if (sezione) sezione.hidden = true;
    document.querySelectorAll('a[href="#shader-e-mod"], a[href="#in-evidenza"]').forEach(function (a) { a.hidden = true; });
    return;
  }

  /* Mosaico di icone nell'apertura */
  var mosaico = document.getElementById("studio-mosaico");
  var conIcona = elenco.filter(function (g) { return g.icona; });
  if (mosaico && conIcona.length) {
    conIcona.forEach(function (g) {
      var li = el("li");
      li.appendChild(icona(g, "mosaico-icona", 96));
      mosaico.appendChild(li);
    });
    mosaico.hidden = false;
  }

  /* Progetto in evidenza */
  var evid = elenco.filter(function (g) { return g.inEvidenza; })[0] ||
    elenco.filter(function (g) { return g.supportato !== false; })
      .sort(function (x, y) { return String(y.data || "").localeCompare(String(x.data || "")); })[0];
  var boxEvid = document.getElementById("studio-evidenza");
  if (evid && boxEvid) {
    var card = el("article", "evidenza reveal");
    card.setAttribute("aria-labelledby", "evidenza-nome");
    card.appendChild(icona(evid, "evidenza-icona", 256));
    var t = el("div", "evidenza-testo");
    t.appendChild(el("p", "occhiello", "In evidenza · " + maiuscola(evid.tipo)));
    var h = el("h3", null, evid.nome);
    h.id = "evidenza-nome";
    t.appendChild(h);
    if (evid.descrizione) t.appendChild(el("p", "evidenza-desc", evid.descrizione));
    if (meta(evid)) t.appendChild(el("p", "evidenza-meta", meta(evid)));
    var az = el("div", "evidenza-azioni");
    linkPiattaforme(evid, "btn btn-secondario-scuro").forEach(function (a, i) {
      if (i === 0) a.className = "btn btn-primario-chiaro";
      a.textContent = "Scarica da " + a.textContent;
      az.appendChild(a);
    });
    t.appendChild(az);
    card.appendChild(t);
    boxEvid.appendChild(card);
    document.getElementById("in-evidenza").hidden = false;
  } else {
    document.querySelectorAll('a[href="#in-evidenza"]').forEach(function (a) { a.hidden = true; });
  }

  /* Categorie presenti, nell'ordine in cui le presentiamo */
  var CATEGORIE = [
    ["shader", "Shader", "Luce, ombre, cielo e acqua: cambiano l'atmosfera di tutto il mondo."],
    ["mod", "Mod", "Correzioni e funzioni nuove che agiscono direttamente sul gioco."],
    ["modpack", "Modpack", "Raccolte di mod pronte da giocare, pensate come un'unica esperienza."],
    ["resource pack", "Resource pack", "Texture e modelli che cambiano l'aspetto di creature e blocchi."],
    ["data pack", "Data pack", "Regole e contenuti nuovi aggiunti al mondo di gioco."],
    ["plugin", "Plugin", "Funzioni aggiuntive per i server."]
  ];
  var presenti = CATEGORIE.filter(function (c) {
    return elenco.some(function (g) { return g.tipo === c[0]; });
  });

  var filtri = document.getElementById("studio-filtri");
  var bottoni = [];
  function filtra(tipo) {
    bottoni.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.tipo === tipo ? "true" : "false"); });
    griglia.querySelectorAll(".card-game").forEach(function (c) {
      c.hidden = tipo !== "" && c.dataset.tipo !== tipo;
    });
  }
  if (filtri && presenti.length > 1) {
    [["", "Tutti"]].concat(presenti).forEach(function (c) {
      var b = el("button", "filtro", c[1]);
      b.type = "button";
      b.dataset.tipo = c[0];
      b.addEventListener("click", function () { filtra(c[0]); });
      bottoni.push(b);
      filtri.appendChild(b);
    });
    filtri.hidden = false;
  }

  var listaCat = document.getElementById("studio-categorie");
  if (listaCat && presenti.length) {
    presenti.forEach(function (c) {
      var li = el("li", "card-categoria reveal");
      li.appendChild(el("h3", null, c[1]));
      li.appendChild(el("p", null, c[2]));
      var nomi = el("ul", "categoria-nomi");
      elenco.filter(function (g) { return g.tipo === c[0]; }).forEach(function (g) {
        nomi.appendChild(el("li", null, g.nome));
      });
      li.appendChild(nomi);
      var a = el("a", "link-freccia", "Vedi " + c[1].toLowerCase());
      a.href = "#shader-e-mod";
      a.addEventListener("click", function () { if (bottoni.length) filtra(c[0]); });
      li.appendChild(a);
      listaCat.appendChild(li);
    });
    document.getElementById("cosa-creiamo").hidden = false;
  }

  /* Catalogo */
  griglia.hidden = false;
  elenco.forEach(function (g) {
    var card = el("li", "card-game reveal");
    card.dataset.tipo = g.tipo || "";
    var testa = el("div", "card-game-testa");
    testa.appendChild(icona(g, "card-game-icona", 56));
    var etichette = el("div", "card-game-etichette");
    if (g.tipo) etichette.appendChild(el("p", "card-game-tipo", g.tipo));
    if (g.supportato !== false) etichette.appendChild(el("p", "card-game-made", "Made by Horizon"));
    testa.appendChild(etichette);
    card.appendChild(testa);
    card.appendChild(el("h3", null, g.nome));
    if (g.descrizione) card.appendChild(el("p", "card-game-desc", g.descrizione));
    if (meta(g)) card.appendChild(el("p", "card-game-meta", meta(g)));

    var azioni = el("div", "card-game-azioni");
    linkPiattaforme(g, "link-freccia").forEach(function (a) { azioni.appendChild(a); });
    card.appendChild(azioni);

    var s;
    if (g.supportato === false) {
      s = el("a", "card-game-assistenza link-non-supportato", "Senza assistenza");
      s.href = NON_SUPPORTATI;
      s.setAttribute("aria-label", g.nome + ": senza assistenza via email, scopri perché");
    } else {
      s = el("a", "card-game-assistenza", "Assistenza via email");
      s.href = mailSupporto(g.nome);
      s.setAttribute("aria-label", "Chiedi assistenza per " + g.nome + " via email");
    }
    card.appendChild(s);
    griglia.appendChild(card);
  });
  if (bottoni.length) filtra("");
})();
