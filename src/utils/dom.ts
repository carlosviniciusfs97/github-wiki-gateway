import codeWikiIconUrl from '@/assets/code-wiki.svg'
import context7IconDarkUrl from '@/assets/context7-dark.svg'
import context7IconUrl from '@/assets/context7.svg'
import deepWikiIconUrl from '@/assets/deep-wiki.svg'
import gitMcpIconDarkUrl from '@/assets/gitmcp-dark.svg'
import gitMcpIconUrl from '@/assets/gitmcp.svg'
import zreadIconDarkUrl from '@/assets/zread-dark.svg'
import zreadIconUrl from '@/assets/zread.svg'
import { INJECTION_SELECTOR, JUMPER_CONTAINER_ID } from '@/constants'
import {
  buildCodeWikiUrl,
  buildContext7Url,
  buildDeepWikiUrl,
  buildGitMcpUrl,
  buildZReadUrl,
} from './url-builder'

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

const createButtonsContainer = (): HTMLDivElement => {
  const container = document.createElement('div')
  container.id = JUMPER_CONTAINER_ID
  return container
}

const createLink = (url: string, text: string, iconUrl: string): HTMLAnchorElement => {
  const link = document.createElement('a')
  link.href = url
  link.target = '_blank'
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

  const urlx = new URL(window.location.href)
  const deepwikiUrl = buildDeepWikiUrl(urlx.pathname)
  const codewikiUrl = buildCodeWikiUrl(urlx.hostname, urlx.pathname)
  const zreadUrl = buildZReadUrl(urlx.pathname)
  const context7Url = buildContext7Url(urlx.pathname)
  const gitmcpUrl = buildGitMcpUrl(urlx.pathname)

  const buttonsContainer = createButtonsContainer()
  const deepwikiLink = createLink(deepwikiUrl, 'DeepWiki', deepWikiIconUrl)
  const codewikiLink = createLink(codewikiUrl, 'CodeWiki', codeWikiIconUrl)
  const zreadLink = createLink(zreadUrl, 'Zread', getZreadIcon())
  const context7Link = createLink(context7Url, 'Context7', getContext7Icon())
  const gitmcpLink = createLink(gitmcpUrl, 'GitMCP', getGitMcpIcon())

  const deepwikiDiv = document.createElement('div')
  deepwikiDiv.classList.add('mt-2')
  deepwikiDiv.appendChild(deepwikiLink)

  const codewikiDiv = document.createElement('div')
  codewikiDiv.classList.add('mt-2')
  codewikiDiv.appendChild(codewikiLink)

  const zreadDiv = document.createElement('div')
  zreadDiv.classList.add('mt-2')
  zreadDiv.appendChild(zreadLink)

  const context7Div = document.createElement('div')
  context7Div.classList.add('mt-2')
  context7Div.appendChild(context7Link)

  const gitmcpDiv = document.createElement('div')
  gitmcpDiv.classList.add('mt-2')
  gitmcpDiv.appendChild(gitmcpLink)

  buttonsContainer.appendChild(deepwikiDiv)
  buttonsContainer.appendChild(codewikiDiv)
  buttonsContainer.appendChild(zreadDiv)
  buttonsContainer.appendChild(context7Div)
  buttonsContainer.appendChild(gitmcpDiv)

  targetElement.insertAdjacentElement('afterend', buttonsContainer)
}
