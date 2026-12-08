import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { existsSync, readFileSync } from 'node:fs'

// The signup URL comes from the Amplify backend (amplify_outputs.json, written by
// `ampx pipeline-deploy` during the Amplify build) or from VITE_SIGNUP_ENDPOINT.
let signupUrl = process.env.VITE_SIGNUP_ENDPOINT || ''
if (!signupUrl && existsSync('./amplify_outputs.json')) {
  try { signupUrl = JSON.parse(readFileSync('./amplify_outputs.json', 'utf8')).custom?.signupUrl || '' } catch { /* ignore */ }
}

// `npm run build` -> static site in dist/ (used by Amplify).
// `npm run build:preview` -> one self-contained HTML file for sharing a preview.
export default defineConfig(({ mode, isSsrBuild }) => ({
  plugins: [react(), ...(mode === 'preview' ? [viteSingleFile()] : [])],
  define: { __SIGNUP_URL__: JSON.stringify(mode === 'preview' ? '' : signupUrl) },
  // English at / and Arabic at /ar/, plus prerendered service and blog pages (the single-file preview is English only).
  // page.html is the template for the prerendered subpages (scripts/prerender.mjs).
  build: mode === 'preview'
    ? { outDir: 'dist-preview', assetsInlineLimit: 1e8 }
    : isSsrBuild ? {} : { rollupOptions: { input: { main: 'index.html', ar: 'ar/index.html', page: 'page.html' } } },
}))
