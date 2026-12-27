// Saves the chat (messages, open/closed) in localStorage so it survives page
// navigation. A full browser reload starts a fresh chat.
// Every access is wrapped in try/catch because localStorage can be blocked.

const MESSAGES_STORAGE_KEY = 'deanza_chat_history'
const IS_OPEN_STORAGE_KEY = 'deanza_chatbot_is_open'

export const WELCOME_MESSAGE = {
  role: 'assistant',
  content: 'Hi! Ask me anything about De Anza courses, schedules, transfer requirements, or registration.',
}

function wasPageReloaded() {
  const navigationEntry =
    typeof performance !== 'undefined' ? performance.getEntriesByType?.('navigation')?.[0] : null
  return navigationEntry?.type === 'reload'
}

export function loadIsOpen() {
  try {
    const saved = localStorage.getItem(IS_OPEN_STORAGE_KEY)
    if (saved !== null) return JSON.parse(saved)
  } catch {
    // Storage unavailable: use the default.
  }
  // Closed until the student opens it, so it never covers the page on arrival.
  return false
}

export function saveIsOpen(isOpen) {
  try {
    localStorage.setItem(IS_OPEN_STORAGE_KEY, JSON.stringify(isOpen))
  } catch {
    // Storage unavailable: nothing to do.
  }
}

export function loadMessages() {
  try {
    if (wasPageReloaded()) {
      localStorage.removeItem(MESSAGES_STORAGE_KEY)
      return [WELCOME_MESSAGE]
    }
    const saved = JSON.parse(localStorage.getItem(MESSAGES_STORAGE_KEY))
    if (Array.isArray(saved) && saved.length > 0) return saved
  } catch {
    // Storage unavailable or corrupt: start fresh.
  }
  return [WELCOME_MESSAGE]
}

export function saveMessages(messages) {
  try {
    localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages))
  } catch {
    // Storage unavailable: nothing to do.
  }
}

export function clearSavedMessages() {
  try {
    localStorage.removeItem(MESSAGES_STORAGE_KEY)
  } catch {
    // Storage unavailable: nothing to do.
  }
}
