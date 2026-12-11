/*
 * I progetti mostrati nel sito, nell'ordine in cui compaiono.
 * Per aggiungere un progetto copia un blocco { ... }, cambia i testi e salva.
 *
 * tema:      "scuro" o "chiaro" (sfondo della sezione)
 * accento:   colore dei link della sezione
 * immagine:  file in assets/img/ (facoltativa)
 * icona:     true se l'immagine è un'icona quadrata invece di uno screenshot
 * nota:      testo piccolo facoltativo sotto i link
 * etichetta: parola facoltativa mostrata sopra il nome (es. "Sperimentale")
 */
window.PROGETTI = [
  {
    id: "horizon-os",
    nome: "Horizon OS",
    frase: "Il tuo PC, più leggero e pronto per giocare.",
    descrizione:
      "Distribuzione Linux per il gaming basata su Ubuntu 26.04 LTS, con tutte le app Horizon integrate.",
    punti: [
      "Niente snap, niente telemetria, meno RAM a riposo.",
      "Variante Workstation per il lavoro.",
      "App Store, aggiornamenti firmati, Cassaforte e VR Station.",
    ],
    versione: "0.3.3",
    tema: "scuro",
    accento: "#d97df5",
    immagine: "horizon-os.jpg",
    alt: "Il desktop di Horizon OS",
    link: [
      { testo: "Scopri di più", url: "https://horizondev-sbx.github.io/Horizon-OS/" },
      { testo: "Wiki", url: "https://horizondev-sbx.github.io/Horizon-OS-Wiki/" },
      { testo: "GitHub", url: "https://github.com/HorizonDEV-sbx/Horizon-OS" },
    ],
  },
  {
    id: "horizon-os-tablet",
    nome: "Horizon OS Tablet",
    etichetta: "Sperimentale",
    frase: "Horizon OS, ora anche sul tablet.",
    descrizione:
      "Per il Lenovo Tab M10 FHD Plus, basato su Ubuntu Touch 24.04 con l'interfaccia e lo stile di Horizon.",
    punti: [
      "Barra a pillola, Horizon Setup e App Store.",
      "Horizon Kinect e Horizon Account integrati.",
      "Aggiornamenti firmati come sul PC.",
    ],
    tema: "chiaro",
    accento: "#a52fcf",
    immagine: "horizon-os-tablet.jpg",
    alt: "La schermata home di Horizon OS Tablet",
    nota: "Progetto sperimentale: non ancora testato su un tablet reale. Usalo a tuo rischio.",
    link: [
      { testo: "Scopri di più", url: "https://github.com/HorizonDEV-sbx/Horizon-OS-Tablet" },
      { testo: "Release", url: "https://github.com/HorizonDEV-sbx/Horizon-OS-Tablet/releases" },
    ],
  },
  {
    id: "horizon-kinect",
    nome: "Horizon Kinect",
    frase: "Qualsiasi schermo diventa il secondo schermo del tuo PC.",
    descrizione:
      "Usa telefono, tablet, iPhone, iPad, Mac o PC Windows come secondo schermo di un PC con Horizon OS.",
    punti: [
      "Fino a 60 immagini al secondo.",
      "Android, iOS, macOS, Windows e Linux.",
      "Si aggiorna da sola.",
    ],
    versione: "0.2.8",
    tema: "scuro",
    accento: "#2997ff",
    immagine: "horizon-kinect.jpg",
    alt: "Un tablet usato come secondo schermo del PC",
    link: [
      { testo: "Scopri di più", url: "https://github.com/HorizonDEV-sbx/Horizon-Kinect" },
      { testo: "Scarica", url: "https://github.com/HorizonDEV-sbx/Horizon-Kinect/releases" },
    ],
  },
  {
    id: "horizon-workspace",
    nome: "Horizon Workspace",
    frase: "Il tuo PC, nel palmo della mano.",
    descrizione:
      "Comanda il PC con Horizon OS da iPhone, Apple Watch, Android e Wear OS: musica, volume, giochi, blocco e spegnimento.",
    punti: [
      "Widget, complicazioni, Siri e riquadri rapidi.",
      "Profili di azioni personalizzabili.",
      "Richieste firmate, anche fuori casa.",
    ],
    tema: "chiaro",
    accento: "#0066cc",
    immagine: "horizon-workspace-icon.png",
    icona: true,
    alt: "L'icona di Horizon Workspace",
    link: [
      { testo: "Scopri di più", url: "https://github.com/HorizonDEV-sbx/Horizon-Workspace" },
      { testo: "Scarica per Android", url: "https://github.com/HorizonDEV-sbx/Horizon-Workspace/releases" },
    ],
  },
  {
    id: "open-street-gp",
    nome: "Open Street GP",
    frase: "Corse su strade vere, in tutto il mondo.",
    descrizione:
      "Gioco di corse con piste nate dalle mappe reali di Italia, Europa e mondo.",
    punti: [
      "Carriera, garage e obiettivi.",
      "Android e iPhone, gratis e senza pubblicità.",
      "Fatto con Godot e OpenStreetMap.",
    ],
    tema: "scuro",
    accento: "#ff6b3d",
    link: [
      { testo: "Scarica l'ultima versione", url: "https://github.com/HorizonDEV-sbx/open-street-gp/releases/latest" },
    ],
  },
];
