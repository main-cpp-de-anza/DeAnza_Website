import { render, screen } from '@testing-library/react'
import RegistrationPage from './RegistrationPage'

test('shows every registration topic as a heading', () => {
  render(<RegistrationPage />)
  for (const name of [/priority registration/i, /picking a good professor/i, /registration steps/i, /general education/i]) {
    expect(screen.getByRole('heading', { level: 2, name })).toHaveClass('heading-pill')
  }
})

test('shows the step-by-step screenshots', () => {
  render(<RegistrationPage />)
  expect(screen.getByAltText('MyPortal registration screen')).toBeInTheDocument()
  expect(screen.getByAltText('Student Registration Dashboard')).toBeInTheDocument()
  expect(screen.getByAltText('Degree Works What-if guidance')).toBeInTheDocument()
})

test('external links open in a new tab', () => {
  render(<RegistrationPage />)
  for (const link of screen.getAllByRole('link')) {
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  }
})
