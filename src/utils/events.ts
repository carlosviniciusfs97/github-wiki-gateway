import { addButtons } from './dom'

const handleNavigation = () => {
  setTimeout(addButtons, 500)
}

export const setupNavigationListeners = () => {
  const originalPushState = history.pushState.bind(history)
  history.pushState = function (...args) {
    originalPushState(...args)
    handleNavigation()
  }

  const originalReplaceState = history.replaceState.bind(history)
  history.replaceState = function (...args) {
    originalReplaceState(...args)
    handleNavigation()
  }

  window.addEventListener('popstate', handleNavigation)
}
