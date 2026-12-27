import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Figure from './Figure'

test('shows the image with its caption', () => {
  render(<Figure src="/shot.png" alt="MyPortal home" caption="MyPortal home page" />)
  expect(screen.getByAltText('MyPortal home')).toBeInTheDocument()
  expect(screen.getByText('MyPortal home page')).toBeInTheDocument()
})

test('tapping the image opens it full size and the close button closes it', async () => {
  const user = userEvent.setup()
  render(<Figure src="/shot.png" alt="MyPortal home" />)
  await user.click(screen.getByRole('button', { name: /enlarge image/i }))
  expect(screen.getByRole('dialog', { name: 'MyPortal home' })).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Close enlarged image' }))
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('a focus crop still opens the whole image', async () => {
  const user = userEvent.setup()
  render(<Figure src="/wide.png" alt="MyPortal button in the top bar" focusClassName="page-focus-portal" />)
  await user.click(screen.getByRole('button', { name: /enlarge image/i }))
  expect(screen.getByRole('dialog', { name: 'MyPortal button in the top bar' })).toBeInTheDocument()
})

test('clicking the caption Enlarge button opens the enlarged image dialog', async () => {
  const user = userEvent.setup()
  render(<Figure src="/shot.png" alt="MyPortal home" caption="MyPortal home page" />)
  await user.click(screen.getByRole('button', { name: 'Enlarge' }))
  expect(screen.getByRole('dialog', { name: 'MyPortal home' })).toBeInTheDocument()
})
