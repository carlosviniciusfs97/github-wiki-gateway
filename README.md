# GitHub Wiki Gateway

A userscript that enhances GitHub repositories by adding direct jump links to popular code intelligence platforms. This script integrates seamlessly into the GitHub UI, providing quick access to **DeepWiki**, **CodeWiki**, **Zread**, **Context7**, and **GitMCP**.

## Features

- One-click jump from any GitHub repository to:
  - [DeepWiki](https://deepwiki.com/)
  - [CodeWiki](https://codewiki.google/)
  - [Zread](https://zread.ai/)
  - [Context7](https://context7.com/)
  - [GitMCP](https://gitmcp.io/)

## Installation

1. Install a userscript manager like [Tampermonkey](https://www.tampermonkey.net/).
2. Install the script from the [dist folder](https://raw.githubusercontent.com/carlosviniciusfs97/github-wiki-gateway/main/dist/github-wiki-gateway.user.js).

## Development

1. Clone the repository.
2. Install dependencies with `pnpm install`.
3. Run the development server with `pnpm run dev`.
4. The script will be available at `http://localhost:5173/dist/github-wiki-gateway.user.js`. Install it in your userscript manager.

## Building

```bash
pnpm run build
```

Builds the userscript for production in the `dist` folder.

---

Inspired by [github-codewiki-jumper](https://github.com/qixing-jk/github-codewiki-jumper)
