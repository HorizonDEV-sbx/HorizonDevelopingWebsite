# Horizon Developing

Horizon Developing sviluppa applicazioni e strumenti digitali con un doppio obiettivo:

- **servizi per clienti**: applicazioni web, strumenti di produttività, prototipi e prodotti digitali;
- **progetti open source**: software pubblicato apertamente su GitHub per sperimentare, imparare e condividere.

Questo repository contiene il sito vetrina, pubblicato con GitHub Pages:
<https://horizondev-sbx.github.io/HorizonDevelopingWebsite/>

## Progetti presentati

| Progetto | Stato | Repository |
|---|---|---|
| Horizon OS | Disponibile | [Horizon-OS](https://github.com/HorizonDEV-sbx/Horizon-OS) (wiki: [Horizon-OS-Wiki](https://github.com/HorizonDEV-sbx/Horizon-OS-Wiki)) |
| Horizon OS Tablet | In sviluppo, sperimentale | [Horizon-OS-Tablet](https://github.com/HorizonDEV-sbx/Horizon-OS-Tablet) |
| Horizon Kinect | Disponibile | [Horizon-Kinect](https://github.com/HorizonDEV-sbx/Horizon-Kinect) |
| Horizon Workspace | Disponibile | [Horizon-Workspace](https://github.com/HorizonDEV-sbx/Horizon-Workspace) |
| Open Street GP | Disponibile | [open-street-gp](https://github.com/HorizonDEV-sbx/open-street-gp) |
| STranslator | In sviluppo | [STranslator](https://github.com/HorizonDEV-sbx/STranslator) |

## Horizon For The Games

La pagina [`games.html`](games.html) presenta shader, mod, modpack e resource pack per Minecraft
pubblicati da HorizonDev su [Modrinth](https://modrinth.com/user/HorizonDev) e
[CurseForge](https://www.curseforge.com/members/horizondev/projects), con il supporto via email.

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
pagina [`games-non-supportati.html`](games-non-supportati.html).

I progetti nuovi appaiono con la descrizione originale della piattaforma. Per tradurla in italiano
aggiungi il progetto in [`js/games.js`](js/games.js) con lo stesso nome.

## Struttura

```
index.html          homepage: apertura, progetti, For The Games, chi siamo, servizi, contatti
games.html          pagina Horizon For The Games: shader, mod e supporto via email
games-non-supportati.html  progetti non certificati Made by Horizon, senza supporto
stranslator.html    pagina dedicata a STranslator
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
- `immagine` e `alt`: uno screenshot reale in `assets/img/` e la sua descrizione;
- `grafica`: composizione grafica usata quando manca uno screenshot (`workspace`, `strada` o `finestra`).

I commenti in cima al file descrivono tutti i campi.

## Email di contatto

L'indirizzo è in `index.html` e `games.html` (cerca `mailto:`) e in `js/games.js` (`GAMES_EMAIL`).
Per cambiarlo sostituiscilo in tutti questi punti.

## Provare il sito in locale

```bash
python3 -m http.server 8000
```

poi apri <http://localhost:8000>.

## Pubblicazione

Ogni commit su `main` aggiorna il sito in un paio di minuti
(GitHub Pages: **Settings → Pages → Deploy from a branch**, `main`, `/ (root)`).

## Licenza

La licenza di questo repository non è ancora stata scelta.
Ogni progetto presentato ha la propria licenza, indicata nel suo repository.
