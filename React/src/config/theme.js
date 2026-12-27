// Color theme and light/dark mode options, storage keys, and DOM helpers.
// Keep the theme IDs in sync with React/index.html's pre-paint script and themes.css.

export const THEME_STORAGE_KEY = 'deanza-guide-theme'
export const MODE_STORAGE_KEY = 'deanza-guide-mode'

export const DEFAULT_THEME = 'forest'
export const DEFAULT_MODE = 'light'

export const THEME_OPTIONS = [
  { id: 'forest', label: 'Forest', shortLabel: 'Forest', swatchLight: '#0b3c25', swatchDark: '#93c4ab' },
  { id: 'rose', label: 'Rose', shortLabel: 'Rose', swatchLight: '#994e67', swatchDark: '#c799a8' },
  { id: 'bay-slate', label: 'Bay Slate', shortLabel: 'Slate', swatchLight: '#41698c', swatchDark: '#91aec7' },
  { id: 'ochre', label: 'Ochre', shortLabel: 'Ochre', swatchLight: '#855e2e', swatchDark: '#c2a77e' },
  { id: 'terracotta', label: 'Terracotta', shortLabel: 'Clay', swatchLight: '#703020', swatchDark: '#eb9b80' },
]

const VALID_THEME_IDS = new Set(THEME_OPTIONS.map((option) => option.id))

export function readSavedTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    return VALID_THEME_IDS.has(saved) ? saved : DEFAULT_THEME
  } catch {
    return DEFAULT_THEME
  }
}

export function readSavedMode() {
  try {
    const saved = window.localStorage.getItem(MODE_STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage access errors and fall back to system preference.
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return DEFAULT_MODE
}

export function applyTheme(themeId, mode) {
  const safeTheme = VALID_THEME_IDS.has(themeId) ? themeId : DEFAULT_THEME
  const safeMode = mode === 'dark' ? 'dark' : 'light'
  document.documentElement.dataset.theme = safeTheme
  document.documentElement.dataset.mode = safeMode
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, safeTheme)
    window.localStorage.setItem(MODE_STORAGE_KEY, safeMode)
  } catch {
    // Ignore storage quota or private-browsing errors.
  }
}
