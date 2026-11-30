import { fileURLToPath, URL } from 'node:url'
import monkey from 'vite-plugin-monkey'
import { defineConfig } from 'vite-plus'
import pkg from './package.json' with { type: 'json' }

// https://viteplus.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    monkey({
      entry: 'src/main.ts',
      userscript: {
        name: 'github-wiki-gateway',
        namespace: 'https://github.com/carlosviniciusfs97/github-wiki-gateway',
        version: pkg.version,
        description:
          'One click jump from GitHub to DeepWiki, CodeWiki, Zread, Context7, GitMCP, Codeflow and GitHub1s',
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
  fmt: {
    semi: false,
    singleQuote: true,
    useTabs: false,
    tabWidth: 2,
    trailingComma: 'es5',
    printWidth: 100,
    endOfLine: 'lf',
    ignorePatterns: ['dist/**'],
  },
  lint: {
    ignorePatterns: ['dist/**'],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
})
