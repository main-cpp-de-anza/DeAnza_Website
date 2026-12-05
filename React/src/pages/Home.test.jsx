import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from './Home'

test('links each home card to its information page', () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  )

  expect(screen.getByRole('link', { name: /student registration/i })).toHaveAttribute(
    'href',
    '/registration',
  )
  expect(screen.getByRole('link', { name: /campus map/i })).toHaveAttribute('href', '/campus-map')
  expect(screen.getByRole('link', { name: /transferring/i })).toHaveAttribute('href', '/transferring')
  expect(screen.getByRole('link', { name: /vta card/i })).toHaveAttribute('href', '/vta-card')
})

test('shows Campus Job without a link or navigation', () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  )

  const card = screen.getByRole('heading', { name: 'Campus Job' }).closest('article')
  expect(card).toBeInTheDocument()
  expect(card).not.toHaveAttribute('href')
  expect(screen.queryByRole('link', { name: /campus job/i })).not.toBeInTheDocument()
  fireEvent.click(card)
  expect(screen.getByRole('heading', { name: /welcome/i })).toBeInTheDocument()
})

test('renders local images for all five resource cards', () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  )

  expect(screen.getByAltText('Student registration guidance')).toBeInTheDocument()
  expect(screen.getByAltText('Transfer planning guidance')).toBeInTheDocument()
  expect(screen.getByAltText('VTA SmartPass guidance')).toBeInTheDocument()
  expect(screen.getByAltText('De Anza campus map')).toBeInTheDocument()
  expect(screen.getByAltText('Campus student employment')).toBeInTheDocument()
  expect(screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)).toEqual([
    'Student Registration',
    'Transferring',
    'VTA Card',
    'Campus Map',
    'Campus Job',
  ])
})
