import { HEADER_ACTIONS_SELECTOR, JUMPER_CONTAINER_ID } from '../constants'
import { addButtons } from './dom'

let injectTimer: ReturnType<typeof setTimeout> | undefined

const scheduleInjection = (delay = 200) => {
  if (injectTimer) {
    clearTimeout(injectTimer)
  }

  injectTimer = setTimeout(() => {
    injectTimer = undefined
    addButtons()
  }, delay)
}

const observeHeaderActions = () => {
  const observer = new MutationObserver(() => {
    const actionsList = document.querySelector(HEADER_ACTIONS_SELECTOR)
    if (!actionsList) {
      return
    }
    const existing = document.getElementById(JUMPER_CONTAINER_ID)
    if (!existing || !actionsList.contains(existing)) {
      scheduleInjection(0)
    }
  })

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  })
}

export const setupNavigationListeners = () => {
  document.addEventListener('turbo:load', () => scheduleInjection())
  document.addEventListener('turbo:render', () => scheduleInjection())
  window.addEventListener('popstate', () => scheduleInjection())
  observeHeaderActions()
}
