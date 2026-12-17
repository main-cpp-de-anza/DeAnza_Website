import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { NAVIGATION_ITEMS } from '../../config/siteNavigation'
import SiteHeader from './SiteHeader'

function renderHeader() {
  return render(
    <MemoryRouter>
      <SiteHeader />
    </MemoryRouter>,
  )
}

test('desktop and mobile menus link every navigation item to its path', () => {
  renderHeader()
  for (const item of NAVIGATION_ITEMS) {
    const links = screen.getAllByRole('link', { name: item.label })
    expect(links).toHaveLength(2)
    links.forEach((link) => expect(link).toHaveAttribute('href', item.path))
  }
})

test('the mobile menu button toggles aria-expanded', async () => {
  const user = userEvent.setup()
  renderHeader()
  const button = screen.getByRole('button', { name: /open navigation menu/i })
  expect(button).toHaveAttribute('aria-expanded', 'false')
  await user.click(button)
  expect(button).toHaveAttribute('aria-expanded', 'true')
})

test('the desktop chevron opens a dropdown listing the page sections', async () => {
  const user = userEvent.setup()
  renderHeader()
  const [desktopChevron] = screen.getAllByRole('button', { name: 'Toggle Transferring subsections' })
  await user.click(desktopChevron)
  expect(screen.getByRole('button', { name: 'Honors Program' })).toBeInTheDocument()
})
