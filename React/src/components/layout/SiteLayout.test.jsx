import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AppRoutes from '../../AppRoutes'
import { SECTION_IDS } from '../../config/siteNavigation'
import SiteLayout from './SiteLayout'

test('the first tab stop skips the menu and moves focus to the page content', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter>
      <SiteLayout>Page text</SiteLayout>
    </MemoryRouter>,
  )

  await user.tab()
  expect(screen.getByRole('button', { name: 'Skip to content' })).toHaveFocus()

  await user.keyboard('{Enter}')
  expect(screen.getByRole('main')).toHaveFocus()
})

test('a section link in the menu opens the page and moves focus to that section', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter>
      <AppRoutes />
    </MemoryRouter>,
  )
  await user.click(screen.getAllByRole('button', { name: 'Toggle Transferring subsections' })[0])
  await user.click(screen.getByRole('link', { name: /honors program/i }))
  expect(screen.getByRole('heading', { level: 1, name: 'Transferring' })).toBeInTheDocument()
  expect(document.getElementById(SECTION_IDS.transferring.honorsProgram)).toHaveFocus()
})
