/*
 * Shader e mod di Horizon For The Games, nell'ordine in cui compaiono nella pagina games.html.
 * Per aggiungerne uno copia un blocco { ... } dentro l'elenco, cambia i testi e salva.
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
    tipo: "shader",
    descrizione: "Shaderpack con ray tracing, path tracing e molto altro.",
    loader: "Iris",
    icona: "https://cdn.modrinth.com/data/Ohjuf7He/ff6b0a472af150bf3b8f7db9ff6464d4d7ac30b6_96.webp",
    modrinth: "https://modrinth.com/shader/aetherfall-unbound",
    curseforge: "https://www.curseforge.com/minecraft/shaders/aetherfall-unbound",
  },
  {
    nome: "AetherFall: Horror Experience",
    tipo: "shader",
    descrizione: "Shaderpack pensato per i modpack horror.",
    loader: "Iris, OptiFine",
    icona: "https://cdn.modrinth.com/data/IRyEg0Sb/7be5d1d9b36d95b2357cbf3e22eba8f71fb04da3_96.webp",
    modrinth: "https://modrinth.com/shader/aetherfall-horror-experience",
    curseforge: "https://www.curseforge.com/minecraft/shaders/aetherfall-horror-experience",
  },
  {
    nome: "AetherFall: Classic",
    tipo: "shader",
    descrizione: "Shaderpack leggerissimo per un Minecraft più realistico.",
    loader: "Iris",
    icona: "https://cdn.modrinth.com/data/g6FMljBY/6b24ea86b5d77b5ffa5e703f5864b71f27797c62_96.webp",
    modrinth: "https://modrinth.com/shader/aetherfall-classic",
    curseforge: "https://www.curseforge.com/minecraft/shaders/aetherfall-classic",
  },
  {
    nome: "Smart AMD OpenGL Fix",
    tipo: "mod",
    descrizione: "Corregge il rendering OpenGL e aggiunge FSR 1 sulle schede video Radeon.",
    icona: "https://media.forgecdn.net/avatars/thumbnails/2248/92/256/256/639314146018132830.png",
    curseforge: "https://www.curseforge.com/minecraft/mc-mods/smart-amd-opengl-fix",
  },
  {
    nome: "Ultimate Horror Experience (Knocker)",
    tipo: "modpack",
    descrizione: "Modpack che porta in Minecraft le creature più spaventose create dalla community.",
    icona: "https://media.forgecdn.net/avatars/thumbnails/2205/176/256/256/639302567785266897.jpeg",
    curseforge: "https://www.curseforge.com/minecraft/modpacks/ultimate-knocker-experience",
  },
  {
    nome: "Super Enchanted MC Experience",
    tipo: "modpack",
    descrizione: "Modpack ricco di contenuti in stile vanilla.",
    icona: "https://media.forgecdn.net/avatars/thumbnails/2259/926/256/256/639317322861744292.png",
    curseforge: "https://www.curseforge.com/minecraft/modpacks/supe-enchanted-mc-ex",
  },
  {
    nome: "Better Allay",
    tipo: "resource pack",
    descrizione: "Resource pack 16x che rende l'Allay ancora più carino.",
    icona: "https://cdn.modrinth.com/data/F1Bhpfxn/b5aba78d822010a562fa3b8e161d9550d7bee9fd_96.webp",
    modrinth: "https://modrinth.com/resourcepack/betterallay",
    curseforge: "https://www.curseforge.com/minecraft/texture-packs/better-allay",
  },
];

/* Indirizzo a cui arrivano le richieste di supporto */
window.GAMES_EMAIL = "horizon.developingitalia@protonmail.com";
