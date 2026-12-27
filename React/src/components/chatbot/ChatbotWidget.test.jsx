import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ChatbotWidget from './ChatbotWidget'
import { askChatbot } from './askChatbot'

beforeEach(() => localStorage.clear())

test('starts closed, and opening shows the welcome message', async () => {
  const user = userEvent.setup()
  render(<ChatbotWidget />)
  expect(screen.queryByText(/ask me anything about de anza/i)).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Open chat' }))
  expect(screen.getByText(/ask me anything about de anza/i)).toBeInTheDocument()
})

test('the trigger button opens and closes the chat window', async () => {
  const user = userEvent.setup()
  render(<ChatbotWidget />)
  const trigger = screen.getByRole('button', { name: 'Open chat' })
  expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await user.click(trigger)
  expect(screen.getByRole('textbox', { name: 'Your question' })).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Close chat' }))
  expect(screen.queryByRole('textbox', { name: 'Your question' })).not.toBeInTheDocument()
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
  await user.click(screen.getByRole('button', { name: 'Open chat' }))
  await user.type(screen.getByPlaceholderText('Ask a question...'), 'When is registration?')
  await user.click(screen.getByRole('button', { name: 'Send message' }))

  expect(await screen.findByText('Hi there')).toBeInTheDocument()
  const requestBody = JSON.parse(fetchMock.mock.calls[0][1].body)
  expect(requestBody).toEqual({ message: 'When is registration?', history: [] })
  vi.unstubAllGlobals()
})

test('a question from askChatbot() opens the chat and is sent', async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    body: new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('data: {"text":"Room 101"}\ndata: {"done":true}\n'))
        controller.close()
      },
    }),
  })
  vi.stubGlobal('fetch', fetchMock)

  render(<ChatbotWidget />)
  act(() => askChatbot('Where is the library?'))

  expect(await screen.findByText('Room 101')).toBeInTheDocument()
  expect(screen.getByText('Where is the library?')).toBeInTheDocument()
  expect(JSON.parse(fetchMock.mock.calls[0][1].body).message).toBe('Where is the library?')
  vi.unstubAllGlobals()
})

test('the chat button steps aside while scrolling down and comes back on scroll up', () => {
  Object.defineProperty(document.documentElement, 'scrollHeight', { value: 5000, configurable: true })
  render(<ChatbotWidget />)
  const trigger = screen.getByRole('button', { name: 'Open chat' })
  const scrollTo = (y) => {
    window.scrollY = y
    fireEvent.scroll(window)
  }
  scrollTo(400)
  expect(trigger).toHaveClass('is-tucked-away')
  scrollTo(300)
  expect(trigger).not.toHaveClass('is-tucked-away')
  window.scrollY = 0
})
