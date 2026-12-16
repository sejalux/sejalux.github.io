import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ─── ONE VARIABLE TO CHANGE ─────────────────────────────────────────────
// Put your GitHub repository name here (e.g. '/sejal-portfolio/').
// Use '/' if deploying to a user site (username.github.io) or custom domain.
const REPO_BASE = process.env.VITE_BASE ?? '/sejal-portfolio/'
// ────────────────────────────────────────────────────────────────────────

export default defineConfig({
  base: REPO_BASE,
  plugins: [react()],
})
