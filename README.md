# Christophe Raeymaekers: interactive CV

A single-page portfolio, built with plain HTML, CSS and JavaScript (no build step).

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch**, then pick the branch to publish and the `/ (root)` folder.

## Edit the career chart

The page is the CV drawn as a Gantt chart. All rows live in the `groups` list at the top of `script.js`:

- `type`: `task` (a bar), `summary` (a bar that opens into `kids`), `ms` (a milestone diamond) or `msgroup` (a row of milestones).
- `s` and `e`: start and end as decimal years, so October 2024 is `ym(2024, 10)`. Use `"now"` for work that is still going on.
- `m`: the date of a milestone.
- `est: true` draws a hatched bar for approximate timing; `fade: true` fades the start for things in use whose start date isn't listed.
- `details`, `note` and `play` fill the details panel; `status` and `team` feed the readout that follows the blue line.

The downloadable CV is `assets/Christophe-Raeymaekers-CV.pdf`.

## Leerhoek (educational pages)

The Leerhoek study pages moved to their own repository, [craeymaekers/leren](https://github.com/craeymaekers/leren), hosted at https://craeymaekers.github.io/leren/. The `leren/` folder here only holds redirect pages so old links keep working.
