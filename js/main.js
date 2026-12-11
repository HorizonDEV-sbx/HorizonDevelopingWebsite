(function () {
  "use strict";

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  var contenitore = document.getElementById("progetti");
  var nav = document.getElementById("nav-links");

  (window.PROGETTI || []).forEach(function (p) {
    var sez = el("section", "progetto tema-" + (p.tema === "chiaro" ? "chiaro" : "scuro"));
    sez.id = p.id;
    if (p.accento) sez.style.setProperty("--accento", p.accento);

    var testo = el("div", "progetto-testo");
    if (p.etichetta) testo.appendChild(el("p", "etichetta reveal", p.etichetta));
    testo.appendChild(el("h2", "reveal", p.nome));
    testo.appendChild(el("p", "frase reveal", p.frase));
    if (p.descrizione) testo.appendChild(el("p", "descrizione reveal", p.descrizione));

    if (p.link && p.link.length) {
      var links = el("div", "link reveal");
      p.link.forEach(function (l) {
        var a = el("a", null, l.testo);
        a.href = l.url;
        a.rel = "noopener";
        links.appendChild(a);
      });
      testo.appendChild(links);
    }
    if (p.versione) testo.appendChild(el("p", "versione reveal", "Versione " + p.versione));
    if (p.nota) testo.appendChild(el("p", "nota reveal", p.nota));
    sez.appendChild(testo);

    if (p.immagine) {
      var fig = el("div", "progetto-media reveal" + (p.icona ? " is-icona" : ""));
      var img = el("img");
      img.src = "assets/img/" + p.immagine;
      img.alt = p.alt || p.nome;
      img.loading = "lazy";
      fig.appendChild(img);
      sez.appendChild(fig);
    } else {
      var segnaposto = el("div", "progetto-media is-titolo reveal");
      segnaposto.appendChild(el("span", null, p.nome));
      sez.appendChild(segnaposto);
    }

    if (p.punti && p.punti.length) {
      var ul = el("ul", "punti");
      p.punti.forEach(function (t) { ul.appendChild(el("li", "reveal", t)); });
      sez.appendChild(ul);
    }

    contenitore.appendChild(sez);

    var li = el("li");
    var a = el("a", null, p.nome);
    a.href = "#" + p.id;
    li.appendChild(a);
    nav.appendChild(li);
  });

  document.getElementById("anno").textContent = new Date().getFullYear();

  var elementi = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elementi.forEach(function (e) { e.classList.add("visibile"); });
    return;
  }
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
