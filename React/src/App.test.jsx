import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import AppRoutes from './AppRoutes'
import { NAVIGATION_ITEMS } from './config/siteNavigation'

test('App mounts with its own router and shows the home page', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: /welcome to de anza/i })).toBeInTheDocument()
})

test.each(NAVIGATION_ITEMS.map((item) => [item.path, item.label]))(
  'route %s renders a page inside the site layout (%s)',
  (path) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>,
    )
    expect(document.querySelector('main#main-content').children.length).toBeGreaterThan(0)
    expect(screen.getByRole('contentinfo', { name: 'Site footer' })).toBeInTheDocument()
  },
)
