import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ROUTE_PATHS, SECTION_IDS } from '../../config/siteNavigation'
import StudentResourcesPage from './StudentResourcesPage'

function renderStudentResourcesPage() {
  render(
    <MemoryRouter>
      <StudentResourcesPage />
    </MemoryRouter>,
  )
}

test('shows the page title and all four resource sections', () => {
  renderStudentResourcesPage()
  expect(screen.getByRole('heading', { level: 1, name: 'Student Resources' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 2, name: /canvas & getting started/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 2, name: /online classes, zoom & study tips/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 2, name: /academic & tech support/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 2, name: /basic needs, aid & health/i })).toBeInTheDocument()
})

test('opens key external De Anza links in a new tab', () => {
  renderStudentResourcesPage()
  for (const name of [
    'Log into Canvas',
    'Explore Course Syllabi',
    /student success center/i,
    /roary's market food pantry/i,
    /uwill/i,
    'Full Services Directory',
  ]) {
    expect(screen.getByRole('link', { name })).toHaveAttribute('target', '_blank')
  }
})

test('cross-links to internal guide pages', () => {
  renderStudentResourcesPage()
  expect(screen.getByRole('link', { name: 'Priority Registration' })).toHaveAttribute(
    'href',
    `${ROUTE_PATHS.registration}#${SECTION_IDS.registration.priorityRegistration}`,
  )
  expect(screen.getByRole('link', { name: 'Find it on the Campus Map' })).toHaveAttribute(
    'href',
    ROUTE_PATHS.campusMap,
  )
  expect(screen.getByRole('link', { name: 'Open our Transferring guide' })).toHaveAttribute(
    'href',
    ROUTE_PATHS.transferring,
  )
  expect(screen.getByRole('link', { name: 'Get your VTA SmartPass' })).toHaveAttribute(
    'href',
    ROUTE_PATHS.vtaCard,
  )
})

test('shows the Canvas UI screenshots, Section 2 UI screenshots, source screenshot, and chatbot panel', () => {
  renderStudentResourcesPage()
  expect(screen.getByAltText(/de anza campus single sign-on form/i)).toBeInTheDocument()
  expect(screen.getByAltText(/canvas left navigation help menu/i)).toBeInTheDocument()
  expect(screen.getByAltText(/sample canvas course for students enrollment page/i)).toBeInTheDocument()
  expect(screen.getByAltText(/zoom join meeting screen/i)).toBeInTheDocument()
  expect(screen.getByAltText(/canvas calendar month view/i)).toBeInTheDocument()
  expect(screen.getByAltText(/de anza syllabus repository page/i)).toBeInTheDocument()
  expect(screen.getByAltText(/de anza guide to student services quick guide/i)).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Questions about student resources?' })).toBeInTheDocument()
})
