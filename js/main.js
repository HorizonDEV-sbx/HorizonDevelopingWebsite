(function () {
  "use strict";

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function linkEsterno(testo, url, cls) {
    var a = el("a", cls, testo);
    a.href = url;
    a.rel = "noopener";
    return a;
  }

  /* Pulsante principale in base allo stato del progetto */
  function azionePrincipale(p) {
    if (p.stato === "in-arrivo") {
      return el("span", "cta cta-arrivo", "In arrivo");
    }
    var testo = p.stato === "in-sviluppo" ? "Segui lo sviluppo" : "Scopri il progetto";
    var a = linkEsterno(testo, p.url, "cta");
    a.setAttribute("aria-label", testo + ": " + p.nome);
    return a;
  }

  var STATI = { "disponibile": "Disponibile", "in-sviluppo": "In sviluppo", "in-arrivo": "In arrivo" };

  /* Composizioni grafiche per i progetti senza screenshot (non sono screenshot) */
  function graficaWorkspace(p) {
    var box = el("div", "grafica grafica-workspace");
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", "Illustrazione: icona di " + p.nome + " e dispositivi supportati (" + (p.piattaforme || []).join(", ") + ")");
    var anelli = el("div", "ws-anelli");
    anelli.setAttribute("aria-hidden", "true");
    box.appendChild(anelli);
    var img = el("img", "ws-icona");
    img.src = "assets/img/" + p.icona;
    img.alt = "";
    img.width = 512;
    img.height = 512;
    img.loading = "lazy";
    box.appendChild(img);
    var chips = el("ul", "ws-chips");
    chips.setAttribute("aria-hidden", "true");
    (p.piattaforme || []).forEach(function (n) { chips.appendChild(el("li", null, n)); });
    box.appendChild(chips);
    return box;
  }

  function graficaFinestra(p) {
    var box = el("div", "grafica grafica-finestra");
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", "Illustrazione: una finestra del Mac con il passaggio da Windows a macOS (" + (p.tecnologie || []).join(", ") + ")");
    var fin = el("div", "fin");
    fin.setAttribute("aria-hidden", "true");
    var barra = el("div", "fin-barra");
    ["r", "g", "v"].forEach(function (c) { barra.appendChild(el("span", "fin-pallino fin-" + c)); });
    fin.appendChild(barra);
    var corpo = el("div", "fin-corpo");
    var flusso = el("div", "fin-flusso");
    flusso.appendChild(el("span", "fin-os", "Windows"));
    flusso.appendChild(el("span", "fin-freccia", "\u2192"));
    flusso.appendChild(el("span", "fin-os fin-os-mac", "macOS"));
    corpo.appendChild(flusso);
    var chips = el("ul", "ws-chips");
    (p.tecnologie || []).forEach(function (n) { chips.appendChild(el("li", null, n)); });
    corpo.appendChild(chips);
    fin.appendChild(corpo);
    box.appendChild(fin);
    return box;
  }

  var contenitore = document.getElementById("elenco-progetti");

  (contenitore ? window.PROGETTI || [] : []).forEach(function (p) {
    var sez = el("article", "progetto tema-" + (p.tema === "chiaro" ? "chiaro" : "scuro"));
    sez.id = p.id;
    sez.setAttribute("aria-labelledby", p.id + "-titolo");
    if (p.accento) sez.style.setProperty("--accento", p.accento);

    var testo = el("div", "progetto-testo");
    if (p.etichetta) testo.appendChild(el("p", "etichetta reveal", p.etichetta));
    var h = el("h3", "reveal", p.nome);
    h.id = p.id + "-titolo";
    testo.appendChild(h);
    testo.appendChild(el("p", "frase reveal", p.frase));
    if (p.descrizione) testo.appendChild(el("p", "descrizione reveal", p.descrizione));

    var links = el("div", "link reveal");
    links.appendChild(azionePrincipale(p));
    (p.link || []).forEach(function (l) {
      var a = linkEsterno(l.testo, l.url, "link-freccia");
      a.setAttribute("aria-label", l.testo + ": " + p.nome);
      links.appendChild(a);
    });
    testo.appendChild(links);

    /* Scheda uniforme: per chi è utile e stato attuale */
    var scheda = el("dl", "scheda reveal");
    if (p.perChi) {
      scheda.appendChild(el("dt", null, "Per chi è"));
      scheda.appendChild(el("dd", null, p.perChi));
    }
    scheda.appendChild(el("dt", null, "Stato"));
    var stato = STATI[p.stato] || "";
    if (p.etichetta) stato += " · " + p.etichetta.toLowerCase();
    if (p.versione) stato += " · versione " + p.versione;
    scheda.appendChild(el("dd", null, stato));
    testo.appendChild(scheda);
    if (p.nota) testo.appendChild(el("p", "nota reveal", p.nota));
    sez.appendChild(testo);

    var media = el("div", "progetto-media reveal");
    if (p.immagine) {
      var img = el("img");
      img.src = "assets/img/" + p.immagine;
      img.alt = p.alt || "Screenshot di " + p.nome;
      img.loading = "lazy";
      img.width = p.larghezza || 1600;
      img.height = p.altezza || (p.immagine.indexOf("horizon-os.jpg") === 0 ? 900 : 1000);
      if (img.height > img.width) media.classList.add("media-verticale");
      media.appendChild(img);
    } else if (p.grafica === "workspace") {
      media.appendChild(graficaWorkspace(p));
    } else if (p.grafica === "finestra") {
      media.appendChild(graficaFinestra(p));
    }
    sez.appendChild(media);

    if (p.punti && p.punti.length) {
      var ul = el("ul", "punti");
      p.punti.forEach(function (t) { ul.appendChild(el("li", "reveal", t)); });
      sez.appendChild(ul);
    }

    contenitore.appendChild(sez);
  });

  var anno = document.getElementById("anno");
  if (anno) anno.textContent = new Date().getFullYear();

  /* Menu su mobile */
  var toggle = document.querySelector(".nav-toggle");
  var header = document.querySelector(".nav");
  var etichetta = toggle.querySelector(".sr-only");
  function impostaMenu(aperto) {
    header.classList.toggle("menu-aperto", aperto);
    toggle.setAttribute("aria-expanded", aperto ? "true" : "false");
    etichetta.textContent = aperto ? "Chiudi il menu" : "Apri il menu";
  }
  toggle.addEventListener("click", function () {
    impostaMenu(!header.classList.contains("menu-aperto"));
  });
  document.querySelectorAll(".nav-menu a").forEach(function (a) {
    a.addEventListener("click", function () { impostaMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && header.classList.contains("menu-aperto")) {
      impostaMenu(false);
      toggle.focus();
    }
  });

  /* Animazioni allo scroll */
  var elementi = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elementi.forEach(function (e) { e.classList.add("visibile"); });
    return;
  }
  document.documentElement.classList.add("js-animazioni");
  var io = new IntersectionObserver(function (voci) {
    voci.forEach(function (v) {
      if (v.isIntersecting) {
        v.target.classList.add("visibile");
        io.unobserve(v.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  elementi.forEach(function (e) { io.observe(e); });
})();
