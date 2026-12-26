# Christophe Raeymaekers: interactive CV

A single-file CV and portfolio: everything (HTML, CSS and JavaScript) lives in `index.html`, with no build step.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch**, then pick the branch to publish## Edit the content

Everything is in `index.html`:

- **Role cards** are plain HTML in the Experience section. Each bullet has `data-tags` with the lenses it belongs to: `pmo`, `prog`, `ai`, `fin`, `people`. Lens counts update automatically.
- **Metric cards** list the role cards (`data-roles`) and timeline rows (`data-rows`) they light up.
- **The timeline** is the `rows` list in the script. Dates are decimal years (`ym(2024, 10)` is October 2024), `"now"` means ongoing, `est: true` draws a hatched bar for approximate timing, and `role` links a row to its card.
- **Print / Save as PDF** uses the `@media print` rules at the end of the stylesheet.

stophe-Raeymaekers-CV.pdf`.

## Leerhoek (educational pages)

The Leerhoek study pages moved to their own repository, [craeymaekers/leren](https://github.com/craeymaekers/leren), hosted at https://craeymaekers.github.io/leren/. The `leren/` folder here only holds redirect pages so old links keep working.
