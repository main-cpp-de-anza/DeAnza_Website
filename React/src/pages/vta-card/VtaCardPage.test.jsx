import { render, screen } from '@testing-library/react'
import VtaCardPage from './VtaCardPage'

test('shows the page title and tells students to bring a photo ID', () => {
  render(<VtaCardPage />)
  expect(screen.getByRole('heading', { level: 1, name: 'VTA SmartPass' })).toBeInTheDocument()
  expect(screen.getByText(/legal document with your photo/i)).toBeInTheDocument()
})

test('shows pickup location photos and the Google Maps directions link', () => {
  render(<VtaCardPage />)
  expect(screen.getByAltText('A U.S. passport and State ID card on a table')).toBeInTheDocument()
  expect(screen.getByAltText('Hinson Campus Center')).toBeInTheDocument()
  expect(screen.getByAltText('Office of College Life')).toBeInTheDocument()
  expect(
    screen.getByAltText('Office of College Life front counter where staff take your photo and print your VTA SmartPass'),
  ).toBeInTheDocument()
  expect(screen.getByAltText('Sample De Anza College DASG Student ID card')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /google maps directions/i })).toHaveAttribute(
    'href',
    'https://maps.app.goo.gl/gGKmJ2WGnR2RyXq46?g_st=ic',
  )
})
