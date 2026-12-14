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

## Horizon For The Games

La pagina [`games.html`](games.html) presenta gli shader e le mod per Minecraft pubblicati su
CurseForge e Modrinth, con il supporto via email. L'elenco è in [`js/games.js`](js/games.js):
copia un blocco `{ ... }` e cambia nome, tipo, descrizione e link. Finché l'elenco è vuoto la pagina
mostra solo la parte di supporto.

## Struttura

```
index.html          homepage: apertura, progetti, For The Games, chi siamo, servizi, contatti
games.html          pagina Horizon For The Games: shader, mod e supporto via email
css/style.css       stile
js/projects.js      elenco dei progetti (l'unico file da toccare per i progetti)
js/games.js         elenco di shader e mod e indirizzo del supporto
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
- `grafica`: composizione grafica usata quando manca uno screenshot.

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
