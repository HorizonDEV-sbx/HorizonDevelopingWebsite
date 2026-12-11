# Horizon Developing

Il sito vetrina dei progetti Horizon, pubblicato con GitHub Pages:
<https://horizondev-sbx.github.io/HorizonDevelopingWebsite/>

## Aggiungere o modificare un progetto

Tutti i progetti sono in [`js/projects.js`](js/projects.js), nell'ordine in cui compaiono nel sito.
Copia un blocco `{ ... }`, cambia i testi e, se c'è, metti l'immagine in `assets/img/`.
Fai un commit su `main` e il sito si aggiorna da solo in un paio di minuti.

## Provarlo sul computer

```bash
python3 -m http.server 8000
```

poi apri <http://localhost:8000>.
