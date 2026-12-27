import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { NAVIGATION_ITEMS, ROUTE_PATHS, SECTION_IDS } from '../../config/siteNavigation'
import CampusMapPage from '../campus-map/CampusMapPage'
import RegistrationPage from '../registration/RegistrationPage'
import HomePage from './HomePage'

function renderHomePage() {
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  )
}

test('each resource card links to its guide page', () => {
  renderHomePage()
  expect(screen.getByRole('link', { name: /student registration/i })).toHaveAttribute('href', ROUTE_PATHS.registration)
  expect(screen.getByRole('link', { name: /transferring/i })).toHaveAttribute('href', ROUTE_PATHS.transferring)
  expect(screen.getByRole('link', { name: /student resources/i })).toHaveAttribute('href', ROUTE_PATHS.studentResources)
  expect(screen.getByRole('link', { name: /vta card/i })).toHaveAttribute('href', ROUTE_PATHS.vtaCard)
  expect(screen.getByRole('link', { name: /campus map/i })).toHaveAttribute('href', ROUTE_PATHS.campusMap)
})

test('each resource card shows its image', () => {
  renderHomePage()
  expect(screen.getByAltText('Student registration guidance')).toBeInTheDocument()
  expect(screen.getByAltText('Transfer planning guidance')).toBeInTheDocument()
  expect(screen.getByAltText('Student resources and Canvas guidance')).toBeInTheDocument()
  expect(screen.getByAltText('VTA SmartPass guidance')).toBeInTheDocument()
  expect(screen.getByAltText('De Anza campus map')).toBeInTheDocument()
  expect(screen.getByAltText('Campus student employment')).toBeInTheDocument()
})

test('shows Campus Job as a non-clickable placeholder card', () => {
  renderHomePage()
  const card = screen.getByRole('heading', { name: 'Campus Job' }).closest('article')
  expect(card).toBeInTheDocument()
  expect(card).not.toHaveAttribute('href')
  expect(screen.queryByRole('link', { name: /campus job/i })).not.toBeInTheDocument()
  expect(within(card).getByText('Coming soon')).toBeInTheDocument()
})

test('shows the welcome title and the ask-the-chatbot panel', () => {
  renderHomePage()
  expect(screen.getByRole('heading', { level: 1, name: 'Welcome to De Anza' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Question not in the guides?' })).toBeInTheDocument()
})

test('the intro links to the club page', () => {
  renderHomePage()
  expect(screen.getByRole('link', { name: 'Main.cpp club' })).toHaveAttribute('href', ROUTE_PATHS.about)
})

test('the numbers on the cards match the guide pages', () => {
  const { container: registrationPage, unmount: closeRegistration } = render(<RegistrationPage />, { wrapper: MemoryRouter })
  const stepCount = registrationPage.querySelectorAll(
    `#${SECTION_IDS.registration.registrationSteps} .timeline-item`,
  ).length
  closeRegistration()

  const { unmount: closeCampusMap } = render(<CampusMapPage />, { wrapper: MemoryRouter })
  const directory = screen.getByRole('region', { name: 'Find a Place' })
  const placeCount = within(directory)
    .getAllByText(/^\d+ places$/)
    .reduce((sum, el) => sum + Number.parseInt(el.textContent, 10), 0)
  closeCampusMap()

  const topicCount = NAVIGATION_ITEMS.find((item) => item.path === ROUTE_PATHS.transferring).sections.length
  const resourcesTopicCount = NAVIGATION_ITEMS.find((item) => item.path === ROUTE_PATHS.studentResources).sections.length

  renderHomePage()
  expect(screen.getByText(`${stepCount} steps`)).toBeInTheDocument()
  expect(screen.getByText(`${topicCount} topics`)).toBeInTheDocument()
  expect(screen.getByText(`${resourcesTopicCount} topics`)).toBeInTheDocument()
  expect(screen.getByText(`${placeCount} places`)).toBeInTheDocument()
})
