import { render, screen } from '@testing-library/react'
import TransferringPage from './TransferringPage'

test('shows the ASSIST, TAG and Honors sections', () => {
  render(<TransferringPage />)
  expect(screen.getByRole('heading', { name: 'ASSIST' })).toHaveClass('heading-pill')
  expect(screen.getByRole('heading', { name: /transfer admission guarantee/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Honors Program' })).toBeInTheDocument()
})

test('lists TAG campuses and the campuses without TAG', () => {
  render(<TransferringPage />)
  expect(screen.getByRole('link', { name: 'UC Davis' })).toHaveAttribute('target', '_blank')
  expect(screen.getByText(/UC Berkeley, UCLA, and UC San Diego do not offer TAG/i)).toBeInTheDocument()
})

test('links to the official ASSIST website in a new tab', () => {
  render(<TransferringPage />)
  const assistLink = screen.getByRole('link', { name: 'ASSIST website' })
  expect(assistLink).toHaveAttribute('href', 'https://assist.org/')
  expect(assistLink).toHaveAttribute('target', '_blank')
})
