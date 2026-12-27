import { useEffect, useRef, useState } from 'react'
import { Moon, Palette, Sun } from 'lucide-react'
import { THEME_OPTIONS, applyTheme, readSavedMode, readSavedTheme } from '../../config/theme'
import './ThemeMenu.css'

// Header controls for picking one of the 5 color themes and toggling light/dark mode.
export default function ThemeMenu() {
  const [theme, setTheme] = useState(readSavedTheme)
  const [mode, setMode] = useState(readSavedMode)
  const [isOpen, setIsOpen] = useState(false)

  const wrapperRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    applyTheme(theme, mode)
  }, [theme, mode])

  useEffect(() => {
    if (!isOpen) return undefined
    const handlePointerDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      triggerRef.current?.focus()
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleBlur = (event) => {
    if (event.relatedTarget && !wrapperRef.current?.contains(event.relatedTarget)) {
      setIsOpen(false)
    }
  }

  const isDark = mode === 'dark'

  return (
    <div className="theme-controls">
      <div className="theme-menu-wrapper" ref={wrapperRef} onBlur={handleBlur}>
        <button
          ref={triggerRef}
          type="button"
          className={`theme-control-btn ${isOpen ? 'is-open' : ''}`}
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-controls="theme-color-menu"
          aria-label="Choose color theme"
          onClick={() => setIsOpen((open) => !open)}
        >
          <Palette size={18} aria-hidden="true" />
          <span className="theme-swatch-dot" aria-hidden="true" />
        </button>

        {isOpen && (
          <div id="theme-color-menu" className="theme-menu">
            <ul className="theme-swatch-row" aria-label="Color themes">
              {THEME_OPTIONS.map((option) => {
                const isActive = theme === option.id
                return (
                  <li key={option.id}>
                    <button
                      type="button"
                      className={`theme-swatch-btn ${isActive ? 'is-active' : ''}`}
                      aria-label={option.label}
                      aria-pressed={isActive}
                      onClick={() => {
                        setTheme(option.id)
                        setIsOpen(false)
                      }}
                    >
                      <span className="theme-swatch-tile" data-swatch={option.id} aria-hidden="true" />
                      <span className="theme-swatch-label" aria-hidden="true">
                        {option.shortLabel}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="theme-mode-switch" role="group" aria-label="Color mode">
              <button
                type="button"
                className={`theme-mode-btn ${!isDark ? 'is-active' : ''}`}
                aria-pressed={!isDark}
                onClick={() => setMode('light')}
              >
                Light Mode
              </button>
              <button
                type="button"
                className={`theme-mode-btn ${isDark ? 'is-active' : ''}`}
                aria-pressed={isDark}
                onClick={() => setMode('dark')}
              >
                Dark Mode
              </button>
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        className="theme-control-btn"
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={isDark}
        onClick={() => setMode((current) => (current === 'dark' ? 'light' : 'dark'))}
      >
        {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
      </button>
    </div>
  )
}
