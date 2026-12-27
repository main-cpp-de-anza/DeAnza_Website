import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ROUTE_PATHS } from '../../config/siteNavigation'
import RegistrationPage from './RegistrationPage'

function renderPage() {
  return render(
    <MemoryRouter>
      <RegistrationPage />
    </MemoryRouter>,
  )
}

test('shows the page title and every registration topic as a heading', () => {
  renderPage()
  expect(screen.getByRole('heading', { level: 1, name: 'Student Registration' })).toBeInTheDocument()
  for (const name of [/priority registration/i, /picking a good professor/i, /registration steps/i, /general education/i]) {
    expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
  }
})

test('explains what priority registration gives you', () => {
  renderPage()
  expect(screen.getByText(/gives you an earlier registration time/i)).toBeInTheDocument()
})

test('shows the step-by-step screenshots', () => {
  renderPage()
  expect(screen.getByAltText('De Anza website top bar with the MyPortal button')).toBeInTheDocument()
  expect(screen.getByAltText('Student Registration menu with the Registration Dashboard link')).toBeInTheDocument()
  expect(screen.getByAltText('What-If tab in Degree Works with the program choices')).toBeInTheDocument()
})

test('shows how to search, read seats and finish registering', () => {
  renderPage()
  expect(screen.getByRole('heading', { name: 'Search for a class' })).toBeInTheDocument()
  expect(screen.getByText(/English 1A is D001A/)).toBeInTheDocument()
  expect(screen.getByAltText(/Search results for English 1A/)).toBeInTheDocument()
  expect(screen.getByText(/you are only registered after Submit/)).toBeInTheDocument()
})

test('says what to do when a class cannot be added', () => {
  renderPage()
  expect(screen.getByRole('heading', { name: "Can't add a class?" })).toBeInTheDocument()
  expect(screen.getByText('You have a hold.')).toBeInTheDocument()
})

test('external links open in a new tab', () => {
  renderPage()
  const externalLinks = screen.getAllByRole('link').filter((link) => link.getAttribute('href').startsWith('http'))
  expect(externalLinks.length).toBeGreaterThan(0)
  for (const link of externalLinks) {
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  }
})

test('lists the professor sources as links with what each is best for', () => {
  renderPage()
  for (const name of ['Rate My Professor', 'r/DeAnza on Reddit', 'DaGrades']) {
    expect(screen.getByRole('link', { name })).toBeInTheDocument()
  }
  expect(screen.getByText('Best for: how hard a professor grades')).toBeInTheDocument()
})

test('ends with a link to the Transferring guide and the chatbot panel', () => {
  renderPage()
  expect(screen.getByRole('link', { name: 'Transferring guide' })).toHaveAttribute('href', ROUTE_PATHS.transferring)
  expect(screen.getByRole('heading', { name: 'Stuck on a step?' })).toBeInTheDocument()
})
