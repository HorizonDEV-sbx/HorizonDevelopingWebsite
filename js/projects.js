/*
 * I progetti mostrati nel sito, nell'ordine in cui compaiono.
 * Per aggiungere un progetto copia un blocco { ... }, cambia i testi e salva.
 *
 * stato:     "disponibile"  → pulsante "Scopri il progetto"
 *            "in-sviluppo"  → pulsante "Segui lo sviluppo"
 *            "in-arrivo"    → testo "In arrivo" (non cliccabile)
 * url:       pagina principale del progetto (usata dal pulsante)
 * link:      link secondari facoltativi
 * tema:      "scuro" o "chiaro" (sfondo della sezione)
 * accento:   colore dei link della sezione
 * immagine:  screenshot reale in assets/img/ (facoltativo) con il suo testo "alt"
 * larghezza, altezza: dimensioni in pixel dello screenshot (facoltative, se diverse da 1600×1000);
 *            uno screenshot più alto che largo (da telefono) viene mostrato stretto e centrato
 * grafica:   composizione grafica da usare quando manca uno screenshot
 *            ("workspace" o "finestra"); non rappresenta l'interfaccia del prodotto
 * perChi:    a chi è utile il progetto, in una frase che inizia con "Chi" (mostrata nella scheda insieme allo stato)
 * etichetta: parola facoltativa mostrata sopra il nome (es. "Sperimentale")
 * nota:      testo piccolo facoltativo sotto i link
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
    perChi: "Chi gioca su PC e vuole un sistema leggero; con la variante Workstation, anche chi ci lavora.",
    stato: "disponibile",
    url: "https://horizondev-sbx.github.io/Horizon-OS/",
    tema: "scuro",
    accento: "#d97df5",
    immagine: "horizon-os.jpg",
    alt: "Il desktop di Horizon OS con il tema viola, la barra delle app e il calendario",
    link: [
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
    perChi: "Chi ha un Lenovo Tab M10 FHD Plus e vuole provare Horizon OS sul tablet.",
    stato: "in-sviluppo",
    url: "https://github.com/HorizonDEV-sbx/Horizon-OS-Tablet",
    tema: "chiaro",
    accento: "#a52fcf",
    immagine: "horizon-os-tablet.jpg",
    alt: "La schermata home di Horizon OS Tablet con la barra a pillola viola in basso",
    nota: "Progetto sperimentale: non ancora testato su un tablet reale. Usalo a tuo rischio.",
    link: [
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
    perChi: "Chi usa un PC con Horizon OS e vuole un secondo schermo con i dispositivi che ha già.",
    stato: "disponibile",
    url: "https://github.com/HorizonDEV-sbx/Horizon-Kinect",
    tema: "scuro",
    accento: "#2997ff",
    immagine: "horizon-kinect.jpg",
    alt: "Un tablet usato come secondo schermo di un PC con Horizon OS",
    link: [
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
    perChi: "Chi usa un PC con Horizon OS e vuole comandarlo dal telefono o dallo smartwatch.",
    stato: "disponibile",
    url: "https://github.com/HorizonDEV-sbx/Horizon-Workspace",
    tema: "chiaro",
    accento: "#0066cc",
    grafica: "workspace",
    icona: "horizon-workspace-icon.png",
    piattaforme: ["iPhone", "Apple Watch", "Android", "Wear OS"],
    link: [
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
    perChi: "Chi ama i giochi di corse e vuole guidare su strade vere, da telefono, PC o Mac.",
    nota: "Non è certificato Made by Horizon e non ha assistenza via email.",
    stato: "disponibile",
    url: "https://github.com/HorizonDEV-sbx/open-street-gp",
    tema: "scuro",
    accento: "#ff6b3d",
    immagine: "open-street-gp.jpg",
    larghezza: 540,
    altezza: 960,
    alt: "Una gara di Open Street GP a Roma: l'auto blu del giocatore in terza posizione su una strada lastricata, con la classifica a sinistra e la mappa del circuito in alto a destra",
    link: [
      { testo: "Scarica l'ultima versione", url: "https://github.com/HorizonDEV-sbx/open-street-gp/releases/latest" },
    ],
  },
  {
    id: "stranslator",
    nome: "STranslator",
    frase: "I tuoi giochi Steam per Windows, sul Mac.",
    descrizione:
      "App nativa per Mac Apple Silicon che prepara un ambiente Windows separato, ci installa Steam e avvia i giochi che possiedi.",
    punti: [
      "Installazione di Steam automatica, senza clic.",
      "D3DMetal, DXMT o DXVK, con impostazioni per ogni gioco.",
      "Le cartelle del Mac restano fuori dall'ambiente Windows.",
    ],
    perChi: "Chi ha un Mac con Apple Silicon e possiede giochi Steam per Windows.",
    stato: "in-sviluppo",
    url: "stranslator.html",
    tema: "chiaro",
    accento: "#5e5ce6",
    grafica: "finestra",
    tecnologie: ["D3DMetal", "DXMT", "DXVK", "Wine"],
    link: [
      { testo: "GitHub", url: "https://github.com/HorizonDEV-sbx/STranslator" },
    ],
    nota: "Funziona con i giochi che possiedi su Steam. Non è supportato da Valve; i giochi con anti-cheat a livello kernel non funzionano.",
  },
];
