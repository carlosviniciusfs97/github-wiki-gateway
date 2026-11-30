# GitHub Wiki Gateway

A userscript that adds shortcut links to the right sidebar of GitHub repositories so you can open any repo in DeepWiki, CodeWiki, Zread, Context7, GitMCP, Codeflow, or GitHub1s with one click.

## Installation

Install the script directly in your browser using a userscript manager. You do not need to clone this repository or run a build locally.

> [!TIP]
> Already have a userscript manager installed? Open the [direct install link](https://raw.githubusercontent.com/carlosviniciusfs97/github-wiki-gateway/main/dist/github-wiki-gateway.user.js) and confirm the prompt.

1. Install a userscript manager extension for your browser, such as [Tampermonkey](https://www.tampermonkey.net/) (Chrome, Edge, Firefox, Safari) or [Violentmonkey](https://violentmonkey.github.io/) (Chrome, Edge, Firefox).
2. On Chrome and other Chromium browsers, enable userscript support if your manager asks for it (for example, turning on Developer Mode or "Allow User Scripts" on the extension details page in `chrome://extensions`).
3. Open [github-wiki-gateway.user.js](https://raw.githubusercontent.com/carlosviniciusfs97/github-wiki-gateway/main/dist/github-wiki-gateway.user.js).
4. Your userscript manager will catch the `.user.js` file and open an installation tab. Confirm the install there.
5. Visit any GitHub repository page (such as `https://github.com/owner/repo`). The shortcut links appear in the right sidebar under the About section and adapt to GitHub's light and dark themes.

The script includes `@updateURL` and `@downloadURL`, so your userscript manager checks for updates automatically.

## Supported sites

- [DeepWiki](https://deepwiki.com/)
- [CodeWiki](https://codewiki.google/)
- [Zread](https://zread.ai/)
- [Context7](https://context7.com/)
- [GitMCP](https://gitmcp.io/)
- [Codeflow](https://pr.new/)
- [GitHub1s](https://github1s.com/)

## Development

The project uses [Vite+](https://viteplus.dev/) (`vp`) for dependencies, formatting (Oxfmt), linting and type checking (Oxlint), and bundling.

1. Clone the repository and run `vp install`.
2. Start the dev server with `vp dev`.
3. Open `http://localhost:5173/__vite-plugin-monkey.install.user.js` to load the dev script in your userscript manager.

Common commands:

```bash
vp check
vp fmt
vp build
```

`vp build` writes the production userscript to `dist/github-wiki-gateway.user.js`.

Inspired by [github-codewiki-jumper](https://github.com/qixing-jk/github-codewiki-jumper).
