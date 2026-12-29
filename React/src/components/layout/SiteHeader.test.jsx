import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { NAVIGATION_ITEMS, ROUTE_PATHS, SECTION_IDS } from '../../config/siteNavigation'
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

const honorsLink = () => screen.queryByRole('link', { name: /honors program/i })
const transferringChevron = () => screen.getAllByRole('button', { name: 'Toggle Transferring subsections' })[0]

test('the header shows the site name', () => {
  renderHeader()
  expect(screen.getByText('De Anza Guide')).toBeInTheDocument()
})

test('the desktop chevron opens and closes a list of real links to the page sections', async () => {
  const user = userEvent.setup()
  renderHeader()
  await user.click(transferringChevron())
  expect(honorsLink()).toHaveAttribute(
    'href',
    `${ROUTE_PATHS.transferring}#${SECTION_IDS.transferring.honorsProgram}`,
  )
  expect(honorsLink()).toHaveTextContent('Honors Program')
  expect(honorsLink()).not.toHaveTextContent('Get honors recognition on your transcripts')
  await user.click(transferringChevron())
  expect(honorsLink()).not.toBeInTheDocument()
})

test('hovering a menu item opens its list, and leaving closes it', async () => {
  const user = userEvent.setup()
  renderHeader()
  const [pageLink] = screen.getAllByRole('link', { name: 'Transferring' })
  await user.hover(pageLink)
  expect(await screen.findByRole('link', { name: /honors program/i })).toBeInTheDocument()
  await user.unhover(pageLink)
  await waitFor(() => expect(honorsLink()).not.toBeInTheDocument())
})

test('Escape closes the list and returns focus to its chevron', async () => {
  const user = userEvent.setup()
  renderHeader()
  await user.click(transferringChevron())
  await user.tab()
  expect(screen.getByRole('link', { name: /^assist/i })).toHaveFocus()
  await user.keyboard('{Escape}')
  expect(honorsLink()).not.toBeInTheDocument()
  expect(transferringChevron()).toHaveFocus()
})

test('the list closes when Tab moves past it', async () => {
  const user = userEvent.setup()
  renderHeader()
  await user.click(transferringChevron())
  honorsLink().focus()
  await user.tab()
  expect(honorsLink()).not.toBeInTheDocument()
})

test('a page with one section has no dropdown', () => {
  renderHeader()
  expect(screen.queryByRole('button', { name: 'Toggle VTA Card subsections' })).not.toBeInTheDocument()
})
