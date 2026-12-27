import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CHATBOT_ASK_EVENT } from './askChatbot'
import AskChatbotPanel from './AskChatbotPanel'

function renderPanel() {
  return render(
    <AskChatbotPanel title="Stuck?" questions={['How do I add a class that is full?']}>
      Ask our chatbot.
    </AskChatbotPanel>,
  )
}

function listenForAskedQuestions() {
  const askedQuestions = []
  const recordQuestion = (event) => askedQuestions.push(event.detail.question)
  window.addEventListener(CHATBOT_ASK_EVENT, recordQuestion)
  return { askedQuestions, stopListening: () => window.removeEventListener(CHATBOT_ASK_EVENT, recordQuestion) }
}

test('a typed question is sent to the chatbot and the box is cleared', async () => {
  const { askedQuestions, stopListening } = listenForAskedQuestions()
  const user = userEvent.setup()
  renderPanel()

  const askButton = screen.getByRole('button', { name: 'Ask' })
  const questionBox = screen.getByRole('textbox', { name: 'Question for the chatbot' })
  await user.type(questionBox, '  Where is the library?  ')
  await user.click(askButton)

  expect(askedQuestions).toEqual(['Where is the library?'])
  expect(questionBox).toHaveValue('')
  expect(screen.getByRole('status')).toHaveTextContent('Sent to the chat window')

  await user.type(questionBox, 'H')
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
  stopListening()
})

test('asking with an empty box shows what to do and sends nothing', async () => {
  const { askedQuestions, stopListening } = listenForAskedQuestions()
  const user = userEvent.setup()
  renderPanel()

  await user.click(screen.getByRole('button', { name: 'Ask' }))

  expect(screen.getByRole('alert')).toHaveTextContent('Type a question first')
  const questionBox = screen.getByRole('textbox', { name: 'Question for the chatbot' })
  expect(questionBox).toHaveFocus()
  expect(askedQuestions).toEqual([])

  await user.type(questionBox, 'W')
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  stopListening()
})

test('shows the title the page passes in', () => {
  renderPanel()
  expect(screen.getByRole('heading', { name: 'Stuck?' })).toBeInTheDocument()
})

test('an example question is sent to the chatbot in one tap', async () => {
  const { askedQuestions, stopListening } = listenForAskedQuestions()
  const user = userEvent.setup()
  renderPanel()

  await user.click(screen.getByRole('button', { name: 'How do I add a class that is full?' }))

  expect(askedQuestions).toEqual(['How do I add a class that is full?'])
  expect(screen.getByRole('status')).toHaveTextContent('Sent to the chat window')
  stopListening()
})
