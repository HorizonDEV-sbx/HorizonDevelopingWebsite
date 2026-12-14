/*
 * Testi in italiano per shader e mod di Horizon For The Games.
 *
 * L'elenco dei progetti si aggiorna da solo ogni giorno (js/games-dati.js, creato da
 * scripts/aggiorna_games.py leggendo Modrinth e CurseForge). Questo file serve a:
 * - dare a un progetto la descrizione in italiano (il nome deve essere uguale a quello su Modrinth/CurseForge);
 * - correggere tipo, loader o link;
 * - aggiungere a mano un progetto che non è su Modrinth o CurseForge.
 * Un progetto nuovo che non compare qui viene mostrato con la descrizione originale della piattaforma.
 *
 * nome:        nome del progetto
 * tipo:        "shader", "mod", "modpack" oppure "resource pack"
 * icona:       URL dell'icona del progetto (facoltativo)
 * descrizione: una frase
 * versioni:    versioni di Minecraft supportate (facoltativo), es. "1.20 – 1.21"
 * loader:      es. "Iris", "OptiFine", "Fabric", "NeoForge" (facoltativo)
 * curseforge:  link alla pagina su CurseForge (facoltativo)
 * modrinth:    link alla pagina su Modrinth (facoltativo)
 */
window.GAMES = [
  {
    nome: "AetherFall: Unbound",
    descrizione: "Shaderpack con ray tracing, path tracing e molto altro.",
  },
  {
    nome: "AetherFall: Horror Experience",
    descrizione: "Shaderpack pensato per i modpack horror.",
  },
  {
    nome: "AetherFall: Classic",
    descrizione: "Shaderpack leggerissimo per un Minecraft più realistico.",
  },
  {
    nome: "Smart AMD OpenGL Fix",
    descrizione: "Corregge il rendering OpenGL e aggiunge FSR 1 sulle schede video Radeon.",
  },
  {
    nome: "Ultimate Horror Experience (Knocker)",
    descrizione: "Modpack che porta in Minecraft le creature più spaventose create dalla community.",
  },
  {
    nome: "Super Enchanted MC Experience",
    descrizione: "Modpack ricco di contenuti in stile vanilla.",
  },
  {
    nome: "Better Allay",
    descrizione: "Resource pack 16x che rende l'Allay ancora più carino.",
  },
];

/* Indirizzo a cui arrivano le richieste di supporto */
window.GAMES_EMAIL = "horizon.developingitalia@protonmail.com";
