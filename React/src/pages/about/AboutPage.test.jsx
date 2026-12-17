import { render, screen } from '@testing-library/react'
import { CLUB_CONTACT_LINKS } from '../../config/externalLinks'
import AboutPage from './AboutPage'

test('shows the club name and every section heading', () => {
  render(<AboutPage />)
  expect(screen.getByRole('heading', { level: 1, name: 'Main.cpp' })).toBeInTheDocument()
  for (const name of ['Our Goal', 'Activities', 'Contact Information', 'Project Contributors']) {
    expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
  }
})

test('links to the club contact channels', () => {
  render(<AboutPage />)
  expect(screen.getByRole('link', { name: /instagram/i })).toHaveAttribute('href', CLUB_CONTACT_LINKS.instagram)
  expect(screen.getByRole('link', { name: /discord/i })).toHaveAttribute('href', CLUB_CONTACT_LINKS.discord)
  expect(screen.getByRole('link', { name: CLUB_CONTACT_LINKS.emailAddress })).toHaveAttribute(
    'href',
    CLUB_CONTACT_LINKS.emailCompose,
  )
})

test('lists contributors as a sentence', () => {
  render(<AboutPage />)
  expect(screen.getByText('Esther, Chaewon, Phong, Jake, Tristan, Nichelle, Caleb, and Angel.')).toBeInTheDocument()
})
