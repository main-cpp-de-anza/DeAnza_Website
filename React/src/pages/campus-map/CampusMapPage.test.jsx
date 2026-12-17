import { render, screen } from '@testing-library/react'
import CampusMapPage from './CampusMapPage'

test('shows the campus map image', () => {
  render(<CampusMapPage />)
  expect(screen.getByAltText('De Anza College campus map')).toBeInTheDocument()
})

test('each location links once to Google Maps in a new tab', () => {
  render(<CampusMapPage />)
  expect(screen.getByRole('link', { name: 'Tennis Court' })).toHaveAttribute('href', 'https://maps.app.goo.gl/DhHkRStSGSjnJjvm6')
  expect(screen.getAllByRole('link', { name: 'Registration & Student Services' })).toHaveLength(1)
  for (const link of screen.getAllByRole('link')) {
    expect(link).toHaveAttribute('target', '_blank')
  }
})
