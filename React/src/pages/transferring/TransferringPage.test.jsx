import { render, screen } from '@testing-library/react'
import TransferringPage from './TransferringPage'

test('shows the ASSIST, TAG and Honors sections', () => {
  render(<TransferringPage />)
  expect(screen.getByRole('heading', { level: 1, name: 'Transferring' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 2, name: 'ASSIST' })).toBeInTheDocument()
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

test('shows ASSIST walkthrough steps and Transfer Center link for Cal-GETC', () => {
  render(<TransferringPage />)
  expect(screen.getByRole('heading', { name: 'Choose the year and schools' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Read the course table' })).toBeInTheDocument()
  const transferCenter = screen.getByRole('link', { name: 'Transfer Center' })
  expect(transferCenter).toHaveAttribute('href', 'https://www.deanza.edu/transfercenter/')
  expect(transferCenter).toHaveAttribute('target', '_blank')
})

test('links to UC TAP, UC Application, and De Anza Honors Program in a new tab', () => {
  render(<TransferringPage />)
  const ucTap = screen.getByRole('link', { name: 'UC Transfer Admission Planner (UC TAP)' })
  expect(ucTap).toHaveAttribute('href', 'https://uctap.universityofcalifornia.edu/')
  expect(ucTap).toHaveAttribute('target', '_blank')

  const ucApply = screen.getByRole('link', { name: 'UC Application portal' })
  expect(ucApply).toHaveAttribute('href', 'https://apply.universityofcalifornia.edu/')
  expect(ucApply).toHaveAttribute('target', '_blank')

  const honors = screen.getByRole('link', { name: 'De Anza Honors Program' })
  expect(honors).toHaveAttribute('href', 'https://www.deanza.edu/honors/')
  expect(honors).toHaveAttribute('target', '_blank')
})

test('shows TAG pre-flight checklist, step headings, Honors HS GPA note, and chatbot panel', () => {
  render(<TransferringPage />)
  expect(screen.getByRole('heading', { name: 'Before you start' })).toBeInTheDocument()
  expect(screen.getByText(/45 UC-transferable quarter units/i)).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Check campus and major rules' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Fill out UC TAP' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Submit TAG in September' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Submit the UC application' })).toBeInTheDocument()
  expect(screen.getByText(/3\.5 high school GPA/i)).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Questions about transferring?' })).toBeInTheDocument()
})
