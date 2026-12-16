# Sejal Naik · UX Portfolio

A static portfolio built with Vite, React, TypeScript, Tailwind CSS and Framer Motion. No backend, no paid services, no API keys.

## The 5 steps

### 1. Install
Install [Node.js 20+](https://nodejs.org), open a terminal in this folder, then run:
```bash
npm install
```

### 2. Run locally
```bash
npm run dev
```
Open the address it prints (usually http://localhost:5173/sejal-portfolio/).

### 3. Edit content
- **All text** lives in `src/data/content.ts`: profile, projects, case studies, experience, mentorship, skills, playground. Words in `*asterisks*` become the italic accent font; `**double asterisks**` become highlighted numbers.
- Search the file for `TODO` / `// TODO: verify`. Those lines are drafted or still empty (all of **RevSage**, and most of **DeX**) and are not from the résumé. Fix them, then delete the comment.
- **Images**: put files in `public/images/` and update the file name in `content.ts`. Keep the same name to replace in place. WebP or JPG is best; keep each under ~300 KB.
- **Résumé**: save your PDF as `public/resume.pdf`.
- **Theme colours**: the CSS variables at the top of `src/index.css`.

### 4. Build
```bash
npm run build
```
Output goes to `dist/`. Preview it with `npm run preview`.

### 5. Deploy to GitHub Pages
1. Create an empty GitHub repo (for example `sejal-portfolio`).
2. Push this folder (commands below).
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push to `main`. Your site appears at `https://<username>.github.io/<repo-name>/`.

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main
```

## Changing the repo name / base path
The deploy workflow uses your repo name automatically. For local builds, edit the single `REPO_BASE` line in `vite.config.ts` (for example `'/my-repo/'`). Use `'/'` for a `username.github.io` repo or a custom domain. Routing uses `HashRouter`, so deep links such as `#/case-study/cex-webuy` never 404.

## Contact form
By default the form opens the visitor's email app (mailto). To receive messages directly, create a free form at formspree.io and set `formspreeUrl` in `content.ts`, or the `VITE_FORMSPREE_URL` environment variable.

## Images you need to replace
| File | Used for |
|---|---|
| `public/images/portrait.svg` | About portrait (use a 4:5 photo) |
| `public/images/cover-cex.svg`, `cover-meetminutes.svg`, `cover-dex.svg`, `cover-revsage.svg` | Work card previews (1200×750) |
| `public/images/gallery-1…3.svg` | Case-study screens |
| `public/images/play-1…6.svg` | Playground tiles |
| `public/images/og-image.svg` | Social share image (ideally a 1200×630 PNG) |
| `public/favicon.svg` | Browser tab icon |
| `public/resume.pdf` | Résumé download (you add this) |
