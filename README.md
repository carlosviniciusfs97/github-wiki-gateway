# GitHub Wiki Gateway

A userscript that enhances GitHub repositories by adding direct jump links to popular code intelligence and browser IDE platforms. This script integrates seamlessly into the GitHub UI, providing quick access to **DeepWiki**, **CodeWiki**, **Zread**, **Context7**, **GitMCP**, **Codeflow**, and **GitHub1s**.

## Features

- One-click jump from any GitHub repository to:
  - [DeepWiki](https://deepwiki.com/)
  - [CodeWiki](https://codewiki.google/)
  - [Zread](https://zread.ai/)
  - [Context7](https://context7.com/)
  - [GitMCP](https://gitmcp.io/)
  - [Codeflow](https://pr.new/)
  - [GitHub1s](https://github1s.com/)

## Installation

1. Install a userscript manager like [Tampermonkey](https://www.tampermonkey.net/).
2. Install the script from the [dist folder](https://raw.githubusercontent.com/carlosviniciusfs97/github-wiki-gateway/main/dist/github-wiki-gateway.user.js).

## Development

This project uses [Vite+](https://viteplus.dev/) (`vp`) for dependency management, formatting (Oxfmt), linting & type checking (Oxlint), and bundling.

1. Clone the repository.
2. Install dependencies with `vp install`.
3. Run the development server with `vp dev`.
4. The dev script will be available at `http://localhost:5173/__vite-plugin-monkey.install.user.js`. Install it in your userscript manager.

## Checking & Formatting

```bash
vp check
vp fmt
```

## Building

```bash
vp build
```

Builds the userscript for production in the `dist` folder.

---

Inspired by [github-codewiki-jumper](https://github.com/qixing-jk/github-codewiki-jumper)
