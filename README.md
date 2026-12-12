# Christophe Raeymaekers: interactive CV

A single-page portfolio, built with plain HTML, CSS and JavaScript (no build step).

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch**, Branch: `main`, folder `/ (root)`.

## Add your photo

Put a photo at `assets/photo.jpg`, then in `index.html` replace the `<div class="monogram">` inside `.portrait` with:

```html
<img src="assets/photo.jpg" alt="Christophe Raeymaekers">
```

## Leerhoek (educational pages)

`/leren/` is a separate hub for study material (Dutch, 1e middelbaar). Each lesson lives in its own folder, e.g. `leren/wetenschappen/materie/`, `leren/aardrijkskunde/thema1/` and `leren/geschiedenis/sapiens1/`. All lesson text (definitions, quiz questions, sorting items, sources) is in that folder's `data.js`, so it can be edited without touching the code.
