import codeWikiIconUrl from '@/assets/code-wiki.svg'
import codeflowIconUrl from '@/assets/codeflow.svg'
import context7IconDarkUrl from '@/assets/context7-dark.svg'
import context7IconUrl from '@/assets/context7.svg'
import deepWikiIconUrl from '@/assets/deep-wiki.svg'
import github1sIconDarkUrl from '@/assets/github1s-dark.svg'
import github1sIconUrl from '@/assets/github1s.svg'
import gitMcpIconDarkUrl from '@/assets/gitmcp-dark.svg'
import gitMcpIconUrl from '@/assets/gitmcp.svg'
import zreadIconDarkUrl from '@/assets/zread-dark.svg'
import zreadIconUrl from '@/assets/zread.svg'
import { HEADER_ACTIONS_SELECTOR, JUMPER_CONTAINER_ID, JUMPER_STYLE_ID } from '@/constants'
import {
  buildCodeflowUrl,
  buildCodeWikiUrl,
  buildContext7Url,
  buildDeepWikiUrl,
  buildGitHub1sUrl,
  buildGitMcpUrl,
  buildZReadUrl,
} from './url-builder'

interface GatewayLink {
  text: string
  description: string
  url: string
  iconUrl: string
}

const SVG_NS = 'http://www.w3.org/2000/svg'
const CARET_DOWN_PATH =
  'm4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z'

let listenersBound = false

const normalizeRepositoryName = (value: string | null | undefined): string | null => {
  const parts = value
    ?.trim()
    .split('/')
    .map((part) => part.trim())

  if (!parts || parts.length !== 2 || parts.some((part) => !part)) {
    return null
  }

  return parts.join('/')
}

const getRepositoryName = (): string | null => {
  return normalizeRepositoryName(
    document
      .querySelector('meta[name="octolytics-dimension-repository_nwo"]')
      ?.getAttribute('content')
  )
}

const isDarkMode = (): boolean => {
  const colorMode = document.documentElement.getAttribute('data-color-mode')
  if (colorMode === 'dark') {
    return true
  }
  if (colorMode === 'light') {
    return false
  }
  return (
    getComputedStyle(document.documentElement).colorScheme === 'dark' ||
    Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches)
  )
}

const getZreadIcon = () => (isDarkMode() ? zreadIconDarkUrl : zreadIconUrl)
const getContext7Icon = () => (isDarkMode() ? context7IconDarkUrl : context7IconUrl)
const getGitMcpIcon = () => (isDarkMode() ? gitMcpIconDarkUrl : gitMcpIconUrl)
const getGitHub1sIcon = () => (isDarkMode() ? github1sIconDarkUrl : github1sIconUrl)

const ensureStyles = () => {
  if (document.getElementById(JUMPER_STYLE_ID)) {
    return
  }

  const style = document.createElement('style')
  style.id = JUMPER_STYLE_ID
  style.textContent = `
#${JUMPER_CONTAINER_ID} {
  position: relative;
  list-style: none;
}

#${JUMPER_CONTAINER_ID} .gwg-trigger {
  height: 28px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
  white-space: nowrap;
  color: var(--button-default-fgColor-rest, var(--fgColor-default, #1f2328));
  background-color: var(--button-default-bgColor-rest, var(--bgColor-muted, #f6f8fa));
  border: 1px solid var(--button-default-borderColor-rest, var(--borderColor-default, #d1d9e0));
  box-shadow: var(--button-default-shadow-resting, 0 1px 0 rgba(31, 35, 40, 0.04));
}

#${JUMPER_CONTAINER_ID} .gwg-trigger:hover {
  background-color: var(--button-default-bgColor-hover, var(--bgColor-neutral-muted, #eff2f5));
}

#${JUMPER_CONTAINER_ID} .gwg-trigger[aria-expanded="true"] {
  background-color: var(--button-default-bgColor-active, var(--bgColor-neutral-muted, #e6eaef));
}

#${JUMPER_CONTAINER_ID} .gwg-trigger:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: -1px;
}

#${JUMPER_CONTAINER_ID} .gwg-trigger-icon {
  color: var(--fgColor-muted, #59636e);
  flex-shrink: 0;
}

#${JUMPER_CONTAINER_ID} .gwg-menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 1000;
  width: 300px;
  max-width: calc(100vw - 24px);
  padding: 0;
  overflow: hidden;
  border-radius: 12px;
  background-color: var(--overlay-bgColor, var(--bgColor-default, #ffffff));
  border: 1px solid var(--overlay-borderColor, var(--borderColor-default, #d1d9e0));
  box-shadow: var(--shadow-floating-small, 0 8px 24px rgba(140, 149, 159, 0.2));
}

#${JUMPER_CONTAINER_ID} .gwg-menu[hidden] {
  display: none;
}

#${JUMPER_CONTAINER_ID} .gwg-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 14px;
  color: var(--fgColor-default, #1f2328);
  text-decoration: none;
}

#${JUMPER_CONTAINER_ID} .gwg-item + .gwg-item {
  border-top: 1px solid var(--borderColor-muted, rgba(209, 217, 224, 0.7));
}

#${JUMPER_CONTAINER_ID} .gwg-item:hover,
#${JUMPER_CONTAINER_ID} .gwg-item:focus-visible {
  background-color: var(--control-transparent-bgColor-hover, rgba(128, 128, 128, 0.12));
  text-decoration: none;
}

#${JUMPER_CONTAINER_ID} .gwg-item-icon {
  width: 16px;
  height: 16px;
  margin-top: 2px;
  flex-shrink: 0;
  display: block;
}

#${JUMPER_CONTAINER_ID} .gwg-item-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

#${JUMPER_CONTAINER_ID} .gwg-item-title {
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: var(--fgColor-default, #1f2328);
}

#${JUMPER_CONTAINER_ID} .gwg-item-description {
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  color: var(--fgColor-muted, #59636e);
  white-space: normal;
}
`
  document.head.appendChild(style)
}

const createCompassIcon = (size: number): SVGSVGElement => {
  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('viewBox', '0 0 16 16')
  svg.setAttribute('width', String(size))
  svg.setAttribute('height', String(size))
  svg.classList.add('gwg-trigger-icon')

  const circle = document.createElementNS(SVG_NS, 'circle')
  circle.setAttribute('cx', '8')
  circle.setAttribute('cy', '8')
  circle.setAttribute('r', '6.25')
  circle.setAttribute('fill', 'none')
  circle.setAttribute('stroke', 'currentColor')
  circle.setAttribute('stroke-width', '1.5')

  const polygon = document.createElementNS(SVG_NS, 'polygon')
  polygon.setAttribute('points', '10.75,5.25 6.8,6.8 5.25,10.75 9.2,9.2')
  polygon.setAttribute('fill', 'currentColor')

  svg.appendChild(circle)
  svg.appendChild(polygon)

  return svg
}

const createCaretIcon = (size: number): SVGSVGElement => {
  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('viewBox', '0 0 16 16')
  svg.setAttribute('width', String(size))
  svg.setAttribute('height', String(size))
  svg.setAttribute('fill', 'currentColor')
  svg.classList.add('gwg-trigger-icon')

  const path = document.createElementNS(SVG_NS, 'path')
  path.setAttribute('d', CARET_DOWN_PATH)
  svg.appendChild(path)

  return svg
}

const closeMenu = (container: Element | null, restoreFocus = false): boolean => {
  if (!container) {
    return false
  }

  const menu = container.querySelector<HTMLElement>('.gwg-menu')
  const trigger = container.querySelector<HTMLButtonElement>('.gwg-trigger')
  if (!menu || menu.hidden) {
    return false
  }

  menu.hidden = true
  trigger?.setAttribute('aria-expanded', 'false')
  if (restoreFocus) {
    trigger?.focus()
  }
  return true
}

const ensureDropdownListeners = () => {
  if (listenersBound) {
    return
  }

  document.addEventListener('click', (event) => {
    const container = document.getElementById(JUMPER_CONTAINER_ID)
    if (!container) {
      return
    }
    if (event.target instanceof Node && container.contains(event.target)) {
      return
    }
    closeMenu(container)
  })

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
      return
    }
    closeMenu(document.getElementById(JUMPER_CONTAINER_ID), true)
  })

  listenersBound = true
}

const createLink = (
  url: string,
  text: string,
  description: string,
  iconUrl: string,
  onSelect: () => void
): HTMLAnchorElement => {
  const link = document.createElement('a')
  link.href = url
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.setAttribute('role', 'menuitem')
  link.classList.add('gwg-item')

  const img = document.createElement('img')
  img.src = iconUrl
  img.alt = ''
  img.classList.add('gwg-item-icon')

  const content = document.createElement('span')
  content.classList.add('gwg-item-content')

  const title = document.createElement('span')
  title.classList.add('gwg-item-title')
  title.textContent = text

  const desc = document.createElement('span')
  desc.classList.add('gwg-item-description')
  desc.textContent = description

  content.appendChild(title)
  content.appendChild(desc)

  link.appendChild(img)
  link.appendChild(content)
  link.addEventListener('click', onSelect)

  return link
}

export const addButtons = () => {
  const repositoryName = getRepositoryName()
  const existing = document.getElementById(JUMPER_CONTAINER_ID)

  if (!repositoryName) {
    existing?.remove()
    return
  }

  const actionsList = document.querySelector(HEADER_ACTIONS_SELECTOR)
  if (!actionsList) {
    return
  }

  if (existing && existing.dataset.repo === repositoryName && actionsList.contains(existing)) {
    return
  }

  existing?.remove()

  ensureStyles()
  ensureDropdownListeners()

  const repositoryPath = `/${repositoryName.split('/').map(encodeURIComponent).join('/')}`
  const { hostname } = new URL(window.location.href)

  const links: GatewayLink[] = [
    {
      text: 'DeepWiki',
      description: 'AI-generated repository wiki and architecture Q&A.',
      url: buildDeepWikiUrl(repositoryPath),
      iconUrl: deepWikiIconUrl,
    },
    {
      text: 'CodeWiki',
      description: "Google's AI-powered documentation and code explorer.",
      url: buildCodeWikiUrl(hostname, repositoryPath),
      iconUrl: codeWikiIconUrl,
    },
    {
      text: 'Zread',
      description: 'Structured AI repository guide and codebase reader.',
      url: buildZReadUrl(repositoryPath),
      iconUrl: getZreadIcon(),
    },
    {
      text: 'Context7',
      description: 'Up-to-date library documentation formatted for LLMs.',
      url: buildContext7Url(repositoryPath),
      iconUrl: getContext7Icon(),
    },
    {
      text: 'GitMCP',
      description: "Instant remote MCP server for this repository's docs and code.",
      url: buildGitMcpUrl(repositoryPath),
      iconUrl: getGitMcpIcon(),
    },
    {
      text: 'Codeflow',
      description: "Open this repository in StackBlitz's browser IDE.",
      url: buildCodeflowUrl(hostname, repositoryPath),
      iconUrl: codeflowIconUrl,
    },
    {
      text: 'GitHub1s',
      description: 'Browse repository files in a VS Code web interface.',
      url: buildGitHub1sUrl(repositoryPath),
      iconUrl: getGitHub1sIcon(),
    },
  ]

  const container = document.createElement('li')
  container.id = JUMPER_CONTAINER_ID
  container.setAttribute('translate', 'no')
  container.classList.add('notranslate')
  container.dataset.repo = repositoryName

  const trigger = document.createElement('button')
  trigger.type = 'button'
  trigger.classList.add('gwg-trigger')
  trigger.setAttribute('aria-haspopup', 'menu')
  trigger.setAttribute('aria-expanded', 'false')
  trigger.setAttribute('aria-label', 'Open Explore menu')
  trigger.title = 'GitHub Wiki Gateway'

  const label = document.createElement('span')
  label.textContent = 'Explore'

  trigger.appendChild(createCompassIcon(16))
  trigger.appendChild(label)
  trigger.appendChild(createCaretIcon(12))

  const menu = document.createElement('div')
  menu.classList.add('gwg-menu')
  menu.setAttribute('role', 'menu')
  menu.hidden = true

  const handleClose = () => {
    menu.hidden = true
    trigger.setAttribute('aria-expanded', 'false')
  }

  trigger.addEventListener('click', () => {
    const willOpen = menu.hidden
    menu.hidden = !willOpen
    trigger.setAttribute('aria-expanded', String(willOpen))
  })

  for (const { text, description, url, iconUrl } of links) {
    menu.appendChild(createLink(url, text, description, iconUrl, handleClose))
  }

  container.appendChild(trigger)
  container.appendChild(menu)
  actionsList.prepend(container)
}
