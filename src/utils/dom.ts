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
import { INJECTION_SELECTOR, JUMPER_CONTAINER_ID } from '@/constants'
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
  url: string
  iconUrl: string
}

const isDarkMode = (): boolean => {
  const html = document.documentElement
  if (html?.getAttribute('data-color-mode') === 'dark') {
    return true
  }
  if (html?.classList.contains('dark') || html?.classList.contains('color-mode-dark')) {
    return true
  }

  const media = window.matchMedia?.('(prefers-color-scheme: dark)')
  return !!media?.matches
}

const getZreadIcon = () => (isDarkMode() ? zreadIconDarkUrl : zreadIconUrl)
const getContext7Icon = () => (isDarkMode() ? context7IconDarkUrl : context7IconUrl)
const getGitMcpIcon = () => (isDarkMode() ? gitMcpIconDarkUrl : gitMcpIconUrl)
const getGitHub1sIcon = () => (isDarkMode() ? github1sIconDarkUrl : github1sIconUrl)

const createButtonsContainer = (): HTMLDivElement => {
  const container = document.createElement('div')
  container.id = JUMPER_CONTAINER_ID
  return container
}

const createLink = (url: string, text: string, iconUrl: string): HTMLAnchorElement => {
  const link = document.createElement('a')
  link.href = url
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.classList.add('Link', 'Link--muted')

  link.style.display = 'inline-flex'
  link.style.alignItems = 'center'
  link.style.gap = '8px'

  const img = document.createElement('img')
  img.src = iconUrl
  img.style.width = '16px'
  img.style.height = '16px'
  img.style.display = 'block'

  link.appendChild(img)
  link.appendChild(document.createTextNode(text))

  return link
}

export const addButtons = () => {
  const targetElement = document.querySelector(INJECTION_SELECTOR)

  if (!targetElement || document.getElementById(JUMPER_CONTAINER_ID)) {
    return
  }

  const { hostname, pathname } = new URL(window.location.href)

  const links: GatewayLink[] = [
    { text: 'DeepWiki', url: buildDeepWikiUrl(pathname), iconUrl: deepWikiIconUrl },
    { text: 'CodeWiki', url: buildCodeWikiUrl(hostname, pathname), iconUrl: codeWikiIconUrl },
    { text: 'Zread', url: buildZReadUrl(pathname), iconUrl: getZreadIcon() },
    { text: 'Context7', url: buildContext7Url(pathname), iconUrl: getContext7Icon() },
    { text: 'GitMCP', url: buildGitMcpUrl(pathname), iconUrl: getGitMcpIcon() },
    { text: 'Codeflow', url: buildCodeflowUrl(hostname, pathname), iconUrl: codeflowIconUrl },
    { text: 'GitHub1s', url: buildGitHub1sUrl(pathname), iconUrl: getGitHub1sIcon() },
  ]

  const buttonsContainer = createButtonsContainer()

  for (const { text, url, iconUrl } of links) {
    const wrapper = document.createElement('div')
    wrapper.classList.add('mt-2')
    wrapper.appendChild(createLink(url, text, iconUrl))
    buttonsContainer.appendChild(wrapper)
  }

  targetElement.insertAdjacentElement('afterend', buttonsContainer)
}
