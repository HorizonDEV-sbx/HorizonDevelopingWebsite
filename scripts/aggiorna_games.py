#!/usr/bin/env python3
"""
Aggiorna js/games-dati.js con i progetti pubblicati da HorizonDev su Modrinth e CurseForge.

Modrinth non richiede chiavi. CurseForge richiede una chiave API nella variabile d'ambiente
CF_API_KEY (https://console.curseforge.com/): se manca, i progetti CurseForge già presenti
nel file vengono mantenuti così come sono.

Uso: python3 scripts/aggiorna_games.py
"""
import json
import os
import re
import sys
import urllib.parse
import urllib.request

MODRINTH_UTENTE = "HorizonDev"
CURSEFORGE_UTENTE = "HorizonDev"
CURSEFORGE_PROGETTO_NOTO = ("aetherfall-unbound", 6552)  # serve a trovare l'ID autore
FILE = os.path.join(os.path.dirname(__file__), "..", "js", "games-dati.js")
PREFISSO = "window.GAMES_AUTO = "

TIPI_MODRINTH = {"shader": "shader", "mod": "mod", "modpack": "modpack", "resourcepack": "resource pack", "datapack": "data pack", "plugin": "plugin"}
TIPI_CURSEFORGE = {6552: "shader", 6: "mod", 4471: "modpack", 12: "resource pack", 6945: "data pack", 5: "plugin"}
LOADER = {"iris": "Iris", "optifine": "OptiFine", "canvas": "Canvas", "fabric": "Fabric", "forge": "Forge",
          "neoforge": "NeoForge", "quilt": "Quilt", "vanilla": "Vanilla"}


def chiave(nome):
    return re.sub(r"[^a-z0-9]", "", nome.lower())


def get(url, intestazioni=None):
    req = urllib.request.Request(url, headers={"User-Agent": "HorizonDevelopingWebsite (GitHub Actions)", "Accept": "application/json", **(intestazioni or {})})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def leggi_precedente():
    try:
        testo = open(FILE, encoding="utf-8").read()
        inizio = testo.index(PREFISSO) + len(PREFISSO)
        return json.loads(testo[inizio:testo.rindex(";")])
    except (OSError, ValueError):
        return {"progetti": []}


def da_modrinth():
    progetti = []
    for p in get(f"https://api.modrinth.com/v2/user/{MODRINTH_UTENTE}/projects"):
        if p.get("status") not in (None, "approved", "archived"):
            continue
        tipo = TIPI_MODRINTH.get(p["project_type"], p["project_type"])
        progetti.append({
            "nome": p["title"],
            "tipo": tipo,
            "descrizione": p.get("description", ""),
            "loader": ", ".join(LOADER.get(l, l) for l in p.get("loaders", []) if l in LOADER and tipo != "resource pack"),
            "icona": p.get("icon_url") or "",
            "modrinth": f"https://modrinth.com/{p['project_type']}/{p['slug']}",
            "data": p.get("published", ""),
        })
    return progetti


def da_curseforge(chiave_api):
    h = {"x-api-key": chiave_api}
    base = "https://api.curseforge.com/v1"
    slug, classe = CURSEFORGE_PROGETTO_NOTO
    noto = get(f"{base}/mods/search?gameId=432&classId={classe}&slug={urllib.parse.quote(slug)}", h)["data"]
    autori = [a["id"] for m in noto for a in m.get("authors", []) if a["name"].lower() == CURSEFORGE_UTENTE.lower()]
    if not autori:
        raise RuntimeError("Autore CurseForge non trovato")
    progetti, indice = [], 0
    while True:
        pagina = get(f"{base}/mods/search?gameId=432&authorId={autori[0]}&pageSize=50&index={indice}", h)
        for m in pagina["data"]:
            progetti.append({
                "nome": m["name"],
                "tipo": TIPI_CURSEFORGE.get(m.get("classId"), "mod"),
                "descrizione": m.get("summary", ""),
                "icona": (m.get("logo") or {}).get("thumbnailUrl", ""),
                "curseforge": m["links"]["websiteUrl"],
                "data": m.get("dateReleased", ""),
            })
        indice += 50
        if indice >= pagina["pagination"]["totalCount"]:
            break
    return progetti


def unisci(*liste):
    risultato = {}
    for lista in liste:
        for p in lista:
            k = chiave(p["nome"])
            if k not in risultato:
                risultato[k] = dict(p)
                continue
            for campo, valore in p.items():
                if valore and not risultato[k].get(campo):
                    risultato[k][campo] = valore
    return list(risultato.values())


def main():
    precedente = leggi_precedente()
    modrinth = da_modrinth()
    cf_key = os.environ.get("CF_API_KEY", "").strip()
    curseforge = None
    if cf_key:
        try:
            curseforge = da_curseforge(cf_key)
        except Exception as errore:  # chiave non valida o non ancora approvata, API non raggiungibile…
            print(f"::warning::CurseForge non leggibile ({errore}): mantengo i progetti CurseForge già presenti.", file=sys.stderr)
    else:
        print("CF_API_KEY non impostata: mantengo i progetti CurseForge già presenti.", file=sys.stderr)
    if curseforge is None:
        curseforge = [{k: v for k, v in p.items() if k != "modrinth"} for p in precedente.get("progetti", []) if p.get("curseforge")]
    progetti = unisci(modrinth, curseforge)
    # Più recenti prima dentro ogni tipo
    ordine = ["shader", "mod", "modpack", "resource pack", "data pack", "plugin"]
    progetti.sort(key=lambda p: (ordine.index(p["tipo"]) if p["tipo"] in ordine else 99, "".join(chr(255 - ord(c)) for c in p.get("data", ""))))
    dati = {"progetti": progetti}
    if dati == {"progetti": precedente.get("progetti", [])}:
        print("Nessuna novità.")
        return
    with open(FILE, "w", encoding="utf-8") as f:
        f.write("/* File generato da scripts/aggiorna_games.py: non modificarlo a mano. */\n")
        f.write(PREFISSO + json.dumps(dati, ensure_ascii=False, indent=2) + ";\n")
    print(f"Aggiornato: {len(progetti)} progetti.")


if __name__ == "__main__":
    main()
