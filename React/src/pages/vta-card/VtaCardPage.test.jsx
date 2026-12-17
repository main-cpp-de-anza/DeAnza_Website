import { render, screen } from '@testing-library/react'
import VtaCardPage from './VtaCardPage'

test('tells students to bring a photo ID', () => {
  render(<VtaCardPage />)
  expect(screen.getByText(/legal document/i)).toBeInTheDocument()
})

test('shows pickup location photos and the Google Maps directions link', () => {
  render(<VtaCardPage />)
  expect(screen.getByAltText('Hinson Campus Center')).toHaveClass('framed-image')
  expect(screen.getByAltText('Office of College Life')).toHaveClass('framed-image')
  expect(screen.getByRole('link', { name: /google maps directions/i })).toHaveAttribute(
    'href',
    'https://maps.app.goo.gl/gGKmJ2WGnR2RyXq46?g_st=ic',
  )
})
