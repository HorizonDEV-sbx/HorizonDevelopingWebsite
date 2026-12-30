/*
 * Testi in italiano per shader e mod di Horizon For The Games.
 *
 * L'elenco dei progetti si aggiorna da solo ogni giorno (js/games-dati.js, creato da
 * scripts/aggiorna_games.py leggendo Modrinth e CurseForge). Questo file serve a:
 * - dare a un progetto la descrizione in italiano (il nome deve essere uguale a quello su Modrinth/CurseForge);
 * - correggere tipo, loader o link;
 * - aggiungere a mano un progetto che non è su Modrinth o CurseForge;
 * - segnare con  supportato: false  i progetti non certificati Made by Horizon, che non hanno
 *   il supporto via email e compaiono nella pagina games-non-supportati.html.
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
 * inEvidenza:  true per mostrarlo in grande in cima alla pagina (uno solo; se nessuno lo ha,
 *              compare il progetto Made by Horizon pubblicato più di recente)
 */
window.GAMES = [
  {
    nome: "Nebula: Unbound",
    inEvidenza: true,
    descrizione: "Shader pack cinematografico e fisicamente realistico, con path tracing, aurora boreale e uno spazio profondo nell'End.",
    loader: "Iris, Oculus",
    versioni: "1.20 – 26.4",
  },
  {
    nome: "AetherFall: Unbound",
    supportato: false,
    descrizione: "Shaderpack con ray tracing, path tracing e molto altro.",
  },
  {
    nome: "AetherFall: Horror Experience",
    supportato: false,
    descrizione: "Shaderpack pensato per i modpack horror.",
  },
  {
    nome: "AetherFall: Classic",
    supportato: false,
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
    supportato: false,
    descrizione: "Modpack ricco di contenuti in stile vanilla.",
  },
  {
    nome: "Better Allay",
    supportato: false,
    descrizione: "Resource pack 16x che rende l'Allay ancora più carino.",
  },
];

/* Indirizzo a cui arrivano le richieste di supporto */
window.GAMES_EMAIL = "horizon.developingitalia@protonmail.com";
