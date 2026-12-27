import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import PageIntro from './PageIntro'
import { ROUTE_PATHS } from '../../config/siteNavigation'

function renderIntro(path) {
  return render(
    <MemoryRouter>
      <PageIntro path={path} title="Student Registration">Plan and register for classes.</PageIntro>
    </MemoryRouter>,
  )
}

test('shows the page title as h1, sets the tab title and lists the sections', () => {
  renderIntro(ROUTE_PATHS.registration)
  expect(screen.getByRole('heading', { level: 1, name: 'Student Registration' })).toBeInTheDocument()
  expect(document.title).toBe('Student Registration | De Anza Guide')
  const toc = screen.getByRole('navigation', { name: 'On this page' })
  expect(toc).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Registration Steps 8 steps in MyPortal' })).toBeInTheDocument()
})

test('section button scrolls to its section', async () => {
  const user = userEvent.setup()
  renderIntro(ROUTE_PATHS.registration)
  const target = document.createElement('section')
  target.id = 'registration-steps'
  target.scrollIntoView = vi.fn()
  document.body.appendChild(target)
  await user.click(screen.getByRole('button', { name: /registration steps/i }))
  expect(target.scrollIntoView).toHaveBeenCalled()
  target.remove()
})

test('no section list for a page without sections', () => {
  renderIntro(ROUTE_PATHS.campusMap)
  expect(screen.queryByRole('navigation', { name: 'On this page' })).not.toBeInTheDocument()
})

test('brushed words keep the title readable as one h1; tabTitle only changes the browser tab', () => {
  render(<PageIntro title="VTA SmartPass" brushedWords="SmartPass" tabTitle="Bus pass" />)
  expect(screen.getByRole('heading', { level: 1, name: 'VTA SmartPass' })).toBeInTheDocument()
  expect(document.title).toBe('Bus pass | De Anza Guide')
})
