# Sejal Naik — Senior UX Designer Portfolio

A responsive, static portfolio website built with HTML, CSS and vanilla JavaScript. It uses the uploaded Impeccable design system's paper-and-instruments visual language: warm neutral surfaces, ink typography, restrained gold, and muted patina accents.

## Run locally

No build step or package installation is required. Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Publish with GitHub Pages

1. Create a GitHub repository (for example, `sejal-naik-portfolio`).
2. Upload the contents of this folder to the repository root (make sure `index.html` is at the root).
3. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. GitHub Pages will publish the site at the repository's Pages URL.

## Personalise before publishing

Search `index.html` for the following placeholders and update them with verified details:

- `sejalnaik.designer@gmail.com` — replace with Sejal's preferred contact email.
- `https://www.linkedin.com/in/sejaln/`, `https://www.instagram.com/`, and `https://www.behance.net/` — replace with direct profile URLs.
- The Instagram gallery cards and the **Saaj by Sejal** / **Sej Space** links currently point to Instagram's homepage because exact profile URLs were not provided.
- Add real project case-study URLs to the four project cards if available. Until then, they link to the contact section and are framed as project overviews, not full case studies.

Project summaries are intentionally high-level. Add validated responsibilities, methods, outcomes and metrics before presenting them as detailed case studies.

## Case-study pages

The four project cards open dedicated pages in `case-studies/`:

- `cex-redesign.html` — product detail page redesign, including grade/price comparison, variant selection, imagery, reviews and purchase confidence.
- `meetminutes.html` — meeting capture, summaries, decisions and action follow-through.
- `dex-metaverse-store.html` — spatial retail discovery, orientation and product moments.
- `revsage.html` — revenue overview, trend reading and metric hierarchy.

Each page includes a project snapshot, challenge, experience principles, clickable chapter navigation, design walkthrough and reflection. Content for projects other than the supplied CeX context is intentionally framed as a concept direction, not as verified project history. Replace or expand it with original research, responsibilities, final screens and outcomes before publishing. Illustrative dashboard figures are explicitly not presented as real results.

## Files

- `index.html` — page structure and editable portfolio content
- `styles.css` — responsive visual system and illustration treatments
- `script.js` — mobile navigation and dynamic footer year
- `assets/sejal-naik-profile.webp` — supplied profile portrait used in the homepage hero
