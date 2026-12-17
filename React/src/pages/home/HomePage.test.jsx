import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ROUTE_PATHS } from '../../config/siteNavigation'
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
  expect(screen.getByRole('link', { name: /vta card/i })).toHaveAttribute('href', ROUTE_PATHS.vtaCard)
  expect(screen.getByRole('link', { name: /campus map/i })).toHaveAttribute('href', ROUTE_PATHS.campusMap)
})

test('each resource card shows its image', () => {
  renderHomePage()
  expect(screen.getByAltText('Student registration guidance')).toBeInTheDocument()
  expect(screen.getByAltText('Transfer planning guidance')).toBeInTheDocument()
  expect(screen.getByAltText('VTA SmartPass guidance')).toBeInTheDocument()
  expect(screen.getByAltText('De Anza campus map')).toBeInTheDocument()
})
