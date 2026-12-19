import { addButtons } from './utils/dom'
import { setupNavigationListeners } from './utils/events'

// Setup navigation listeners (turbo + MutationObserver)
setupNavigationListeners()

// Initial run
addButtons()
