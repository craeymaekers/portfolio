# Christophe Raeymaekers: interactive CV

A single-page portfolio, built with plain HTML, CSS and JavaScript (no build step).

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch**, Branch: `main`, folder `/ (root)`.

## Edit the career plan

The Gantt chart at the top of `index.html` is plain HTML. Each row sets its start and end year with `--s` and `--e` (decimals for months, so October 2024 is `2024.75`), and each milestone diamond sets `--m`. Bars marked `data-live` and the amber today line follow the current date automatically.
