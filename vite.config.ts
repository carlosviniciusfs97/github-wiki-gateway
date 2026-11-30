import { fileURLToPath, URL } from 'node:url'
import AutoImport from 'unplugin-auto-import/vite'
import { defineConfig } from 'vite'
import monkey, { util } from 'vite-plugin-monkey'
import pkg from './package.json'

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    AutoImport({
      imports: [util.unimportPreset],
    }),
    monkey({
      entry: 'src/main.ts',
      userscript: {
        name: 'github-wiki-gateway',
        namespace: 'https://github.com/carlosviniciusfs97/github-wiki-gateway',
        version: pkg.version,
        description: 'One click jump from GitHub to DeepWiki, CodeWiki, Zread, Context7 and GitMCP',
        match: ['*://github.com/*'],
        author: 'carlosviniciusfs97',
        updateURL: `https://raw.githubusercontent.com/carlosviniciusfs97/github-wiki-gateway/main/dist/${pkg.name}.user.js`,
        downloadURL: `https://raw.githubusercontent.com/carlosviniciusfs97/github-wiki-gateway/main/dist/${pkg.name}.user.js`,
      },
      build: {
        fileName: `${pkg.name}.user.js`,
      },
    }),
  ],
})
