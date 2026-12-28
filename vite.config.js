import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Actions uses the repository name as the site path.
  // Change 'portfolio' below if your GitHub repository has another name.
  base: process.env.GITHUB_ACTIONS ? '/portfolio/' : '/',
})
