import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ChatbotWidget from './ChatbotWidget'

beforeEach(() => localStorage.clear())

test('starts open with the welcome message', () => {
  render(<ChatbotWidget />)
  expect(screen.getByText(/ask me anything about de anza/i)).toBeInTheDocument()
})

test('the trigger button closes and reopens the chat window', async () => {
  const user = userEvent.setup()
  render(<ChatbotWidget />)
  await user.click(screen.getByRole('button', { name: 'Close chat' }))
  expect(screen.queryByPlaceholderText('Ask a question...')).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Open chat' }))
  expect(screen.getByPlaceholderText('Ask a question...')).toBeInTheDocument()
})

test('shows the streamed answer from the backend', async () => {
  const encoder = new TextEncoder()
  const chunks = ['data: {"text":"Hi "}\n', 'data: {"text":"there"}\ndata: {"done":true}\n']
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    body: new ReadableStream({
      start(controller) {
        chunks.forEach((chunk) => controller.enqueue(encoder.encode(chunk)))
        controller.close()
      },
    }),
  })
  vi.stubGlobal('fetch', fetchMock)

  const user = userEvent.setup()
  render(<ChatbotWidget />)
  await user.type(screen.getByPlaceholderText('Ask a question...'), 'When is registration?')
  await user.click(screen.getByRole('button', { name: 'Send message' }))

  expect(await screen.findByText('Hi there')).toBeInTheDocument()
  const requestBody = JSON.parse(fetchMock.mock.calls[0][1].body)
  expect(requestBody).toEqual({ message: 'When is registration?', history: [] })
  vi.unstubAllGlobals()
})
