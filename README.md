# Horizon Developing

Horizon Developing sviluppa applicazioni e strumenti digitali con un doppio obiettivo:

- **servizi per clienti**: applicazioni web, strumenti di produttività, prototipi e prodotti digitali;
- **progetti Horizon**: software pubblicato su GitHub per sperimentare, imparare e condividere.

Questo repository contiene il sito vetrina, pubblicato con GitHub Pages:
<https://horizondev-sbx.github.io/HorizonDevelopingWebsite/>

![La homepage del sito Horizon Developing](assets/img/screenshot-home.jpg)

## Progetti presentati

Lo stesso elenco di [`js/projects.js`](js/projects.js), nello stesso ordine:

| Progetto | Cosa fa | Stato | Repository |
|---|---|---|---|
| Horizon OS | Distribuzione Linux per il gaming basata su Ubuntu 26.04 LTS | Disponibile (0.3.3) | [Horizon-OS](https://github.com/HorizonDEV-sbx/Horizon-OS) (wiki: [Horizon-OS-Wiki](https://github.com/HorizonDEV-sbx/Horizon-OS-Wiki)) |
| Horizon OS Tablet | Horizon OS per il Lenovo Tab M10 FHD Plus, basato su Ubuntu Touch 24.04 | In sviluppo, sperimentale | [Horizon-OS-Tablet](https://github.com/HorizonDEV-sbx/Horizon-OS-Tablet) |
| Horizon Kinect | Usa telefono, tablet o computer come secondo schermo di un PC con Horizon OS | Disponibile (0.2.8) | [Horizon-Kinect](https://github.com/HorizonDEV-sbx/Horizon-Kinect) |
| Horizon Workspace | Comanda il PC con Horizon OS da iPhone, Apple Watch, Android e Wear OS | Disponibile | [Horizon-Workspace](https://github.com/HorizonDEV-sbx/Horizon-Workspace) |
| Open Street GP | Gioco di corse su piste nate dalle mappe reali | Disponibile | [open-street-gp](https://github.com/HorizonDEV-sbx/open-street-gp) |
| STranslator | App per Mac Apple Silicon che installa Steam per Windows e avvia i giochi che possiedi | In sviluppo | [STranslator](https://github.com/HorizonDEV-sbx/STranslator) |

## Horizon For The Games

Horizon For The Games è la casa di studi videogame di Horizon Developing. La pagina
[`games.html`](games.html) presenta lo studio e i suoi progetti: i giochi (Open Street GP e GPUnpack,
in sviluppo per la realtà virtuale, scritti direttamente nella pagina) e shader, mod, modpack e
resource pack per Minecraft pubblicati su [Modrinth](https://modrinth.com/user/HorizonDev) e
[CurseForge](https://www.curseforge.com/members/horizondev/projects). In fondo alla pagina c'è
l'assistenza via email per i progetti certificati Made by Horizon.

**L'elenco si aggiorna da solo.** Ogni giorno il workflow
[`aggiorna-games.yml`](.github/workflows/aggiorna-games.yml) esegue
[`scripts/aggiorna_games.py`](scripts/aggiorna_games.py), che legge i due profili e riscrive
`js/games-dati.js`. Si può avviare anche a mano da **Actions → Aggiorna shader e mod → Run workflow**.

- Modrinth funziona senza configurazione.
- CurseForge richiede una chiave API gratuita: creala su <https://console.curseforge.com/> e salvala in
  **Settings → Secrets and variables → Actions** come secret `CF_API_KEY`. Senza chiave, i progetti
  CurseForge già presenti restano, ma quelli nuovi pubblicati solo su CurseForge non compaiono.

I progetti non certificati **Made by Horizon** sono segnati in [`js/games.js`](js/games.js) con
`supportato: false`: al posto di "Chiedi supporto" mostrano "Supporto non disponibile" e compaiono nella
pagina [`games-non-supportati.html`](games-non-supportati.html). Anche il gioco Open Street GP non è certificato:
è scritto direttamente in quella pagina, in `games.html`, in `horizon-arts.html` e in `js/projects.js`.

I progetti nuovi appaiono con la descrizione originale della piattaforma. Per tradurla in italiano
aggiungi il progetto in [`js/games.js`](js/games.js) con lo stesso nome.

## Struttura

```
index.html          homepage: apertura, progetti, For The Games, chi siamo, servizi, come lavoriamo, contatti
games.html          pagina dello studio videogame Horizon For The Games e dei suoi progetti
horizon-arts.html   pagina di Horizon Arts, la divisione editoriale dello studio
games-non-supportati.html  progetti non certificati Made by Horizon, senza supporto
stranslator.html    pagina dedicata a STranslator
privacy.html        cosa carica il sito e quali dati arrivano a terzi
licenza-made-by-horizon.html  licenza MBHD dei prodotti Made by Horizon
made-by-horizon-license.html  la stessa licenza in inglese
gpunpack-privacy.html  privacy di GPUnpack (in inglese, indirizzo da usare nello store)
gpunpack-terms.html    termini d'uso di GPUnpack (in inglese)
404.html            pagina mostrata da GitHub Pages per gli indirizzi inesistenti
sitemap.xml         elenco delle pagine per i motori di ricerca
robots.txt          regole per i motori di ricerca
LICENSE             testo della licenza Made by Horizon (MBHD)
css/style.css       stile
js/projects.js      elenco dei progetti (l'unico file da toccare per i progetti)
js/games-dati.js    elenco di shader e mod (generato in automatico, non modificarlo)
js/games.js         descrizioni in italiano e indirizzo del supporto
scripts/            script che aggiorna js/games-dati.js
.github/workflows/  aggiornamento giornaliero
js/main.js          crea le sezioni dei progetti, menu mobile, animazioni
js/games-page.js    crea le card di shader e mod e l'email di supporto precompilata
assets/img/         logo, favicon, immagine per la condivisione e screenshot
```

Nessun framework, nessuna dipendenza e nessun passaggio di build.

## Modificare i progetti

Tutti i progetti sono in [`js/projects.js`](js/projects.js), nell'ordine in cui compaiono nel sito.
Copia un blocco `{ ... }` e cambia i testi. I campi principali:

- `stato`: `"disponibile"` (pulsante "Scopri il progetto"), `"in-sviluppo"` ("Segui lo sviluppo")
  oppure `"in-arrivo"` (testo "In arrivo", non cliccabile);
- `url`: la pagina a cui porta il pulsante principale;
- `link`: link secondari (download, wiki, GitHub);
- `perChi`: a chi è utile il progetto, mostrato nella scheda insieme allo stato;
- `immagine` e `alt`: uno screenshot reale in `assets/img/` e la sua descrizione
  (con `larghezza` e `altezza` se non è 1600×1000; gli screenshot verticali da telefono sono mostrati stretti);
- `grafica`: composizione grafica usata quando manca uno screenshot (`workspace` o `finestra`).

Se aggiungi una pagina, aggiungila anche a `sitemap.xml`.

I commenti in cima al file descrivono tutti i campi.

## Email di contatto

Gli indirizzi sono due (cerca `mailto:`):

- contatti generali di Horizon Developing: `index.html` e `privacy.html`;
- Horizon For The Games, assistenza e documenti di GPUnpack: `games.html`, `privacy.html`,
  `gpunpack-privacy.html`, `gpunpack-terms.html` e `js/games.js` (`GAMES_EMAIL`).

Per cambiarne uno sostituiscilo in tutti i suoi punti.
I pulsanti "Parliamone"/"Scrivici" della homepage aprono un'email con oggetto
"Nuovo progetto — Horizon Developing" e tre righe guida già compilate.

## Provare il sito in locale

```bash
python3 -m http.server 8000
```

poi apri <http://localhost:8000>. La pagina `404.html` usa percorsi assoluti
(`/HorizonDevelopingWebsite/...`) e si vede correttamente solo sul sito pubblicato.

## Pubblicazione

Ogni commit su `main` aggiorna il sito in un paio di minuti
(GitHub Pages: **Settings → Pages → Deploy from a branch**, `main`, `/ (root)`).

## Licenza

Questo sito segue la licenza **Made by Horizon (MBHD)**:
vedi il file [`LICENSE`](LICENSE).

Ogni progetto presentato ha la propria licenza, indicata nel suo repository. Le icone di shader e mod
mostrate in `games.html` sono caricate dalle rispettive pagine su Modrinth e CurseForge e restano dei loro autori.
