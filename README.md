# TechLAB Portaal — Beatrix College Tilburg

Interactief digitaal portaal waarmee leerlingen en docenten de mogelijkheden van het TechLAB ontdekken. Gebouwd met HTML, CSS en vanilla JavaScript, zonder build-stap.

## Lokaal bekijken

Open `index.html` in de browser (dubbelklik of sleep naar een browservenster).

Wordt later een lokale server nodig (bijv. voor JavaScript-modules), start dan in de hoofdmap:

```sh
python3 -m http.server
```

en open <http://localhost:8000>.

## Structuur

| Pad | Inhoud |
|---|---|
| `index.html` | Startpagina |
| `css/tokens.css` | Design tokens (CSS Custom Properties) |
| `css/main.css` | Basisopmaak |
| `js/main.js` | JavaScript-entree |
| `experiments/` | Losse visuele experimenten — zie [experiments/README.md](experiments/README.md) |

## Documentatie

- [PROJECT.md](PROJECT.md) — projectbriefing
- [CLAUDE.md](CLAUDE.md) — werkafspraken voor AI-ondersteuning
