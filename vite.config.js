import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
// `npm run build` -> normal static build in dist/ (used by Amplify).
// `npm run build:preview` -> one self-contained HTML file for sharing a preview.
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'preview' ? [viteSingleFile()] : [])],
  build: mode === 'preview' ? { outDir: 'dist-preview', assetsInlineLimit: 1e8 } : {},
}))
