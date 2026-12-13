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

The Leerhoek study pages moved to their own repository, [craeymaekers/leren](https://github.com/craeymaekers/leren), hosted at https://craeymaekers.github.io/leren/. The `leren/` folder here only holds redirect pages so old links keep working.
