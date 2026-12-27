import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import GuideNote from './GuideNote'

test('renders standalone note text', () => {
  render(<GuideNote>UC Berkeley, UCLA, and UC San Diego do not offer TAG.</GuideNote>)
  expect(screen.getByText('UC Berkeley, UCLA, and UC San Diego do not offer TAG.')).toBeInTheDocument()
})

test('renders a title and internal link action', () => {
  render(
    <MemoryRouter>
      <GuideNote title="Planning to transfer?" action={{ label: 'Transferring guide', to: '/transferring' }}>
        See which classes count.
      </GuideNote>
    </MemoryRouter>,
  )
  expect(screen.getByRole('heading', { level: 3, name: 'Planning to transfer?' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Transferring guide' })).toHaveAttribute('href', '/transferring')
})

test('renders an external link action in a new tab', () => {
  render(
    <GuideNote title="Priority limits" action={{ label: 'Priority Registration', href: 'https://example.com' }}>
      You lose priority after 150 units.
    </GuideNote>,
  )
  const link = screen.getByRole('link', { name: 'Priority Registration' })
  expect(link).toHaveAttribute('href', 'https://example.com')
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noreferrer')
})
