import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import ThemeMenu from './ThemeMenu'

describe('ThemeMenu', () => {
  beforeEach(() => {
    window.localStorage.clear()
    delete document.documentElement.dataset.theme
    delete document.documentElement.dataset.mode
  })

  it('defaults to Forest light mode even when prefers-color-scheme is dark', () => {
    const originalMatchMedia = window.matchMedia
    window.matchMedia = vi.fn().mockReturnValue({ matches: true })
    try {
      render(<ThemeMenu />)
      expect(document.documentElement.dataset.theme).toBe('forest')
      expect(document.documentElement.dataset.mode).toBe('light')
    } finally {
      window.matchMedia = originalMatchMedia
    }
  })

  it('toggles between light and dark mode and saves preference', async () => {
    const user = userEvent.setup()
    render(<ThemeMenu />)

    expect(document.documentElement.dataset.mode).toBe('light')

    const modeButton = screen.getByRole('button', { name: /switch to dark mode/i })
    await user.click(modeButton)

    expect(document.documentElement.dataset.mode).toBe('dark')
    expect(window.localStorage.getItem('deanza-guide-mode')).toBe('dark')
    expect(screen.getByRole('button', { name: /switch to light mode/i })).toHaveAttribute('aria-pressed', 'true')
  })

  it('opens the color menu, selects Rose, and persists the theme', async () => {
    const user = userEvent.setup()
    render(<ThemeMenu />)

    const themeButton = screen.getByRole('button', { name: /choose color theme/i })
    await user.click(themeButton)

    const roseOption = screen.getByRole('button', { name: 'Rose' })
    await user.click(roseOption)

    expect(document.documentElement.dataset.theme).toBe('rose')
    expect(window.localStorage.getItem('deanza-guide-theme')).toBe('rose')
    expect(screen.queryByRole('list', { name: /color themes/i })).not.toBeInTheDocument()
  })

  it('switches between Light Mode and Dark Mode from inside the popover', async () => {
    const user = userEvent.setup()
    render(<ThemeMenu />)

    await user.click(screen.getByRole('button', { name: /choose color theme/i }))
    await user.click(screen.getByRole('button', { name: 'Dark Mode' }))

    expect(document.documentElement.dataset.mode).toBe('dark')
    expect(window.localStorage.getItem('deanza-guide-mode')).toBe('dark')

    await user.click(screen.getByRole('button', { name: 'Light Mode' }))

    expect(document.documentElement.dataset.mode).toBe('light')
    expect(window.localStorage.getItem('deanza-guide-mode')).toBe('light')
  })

  it('closes the color menu on Escape and returns focus to the trigger', async () => {
    const user = userEvent.setup()
    render(<ThemeMenu />)

    const themeButton = screen.getByRole('button', { name: /choose color theme/i })
    await user.click(themeButton)
    expect(screen.getByRole('list', { name: /color themes/i })).toBeInTheDocument()

    await user.keyboard('{Escape}')

    expect(screen.queryByRole('list', { name: /color themes/i })).not.toBeInTheDocument()
    expect(themeButton).toHaveFocus()
  })
})
