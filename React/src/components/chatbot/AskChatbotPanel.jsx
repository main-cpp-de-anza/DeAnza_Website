import { useId, useRef, useState } from 'react'
import { AlertCircle, ArrowRight, Check, MessageCircle, Send } from 'lucide-react'
import { askChatbot } from './askChatbot'
import './AskChatbotPanel.css'

// A question box plus example questions that open the floating chatbot
// (ChatbotWidget) and send the question there. Each page passes its own
// title, one-line description (children) and example questions.
export default function AskChatbotPanel({ title, questions, children }) {
  const [question, setQuestion] = useState('')
  const [isMissingQuestion, setIsMissingQuestion] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const inputRef = useRef(null)
  const titleId = useId()
  const errorId = useId()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!question.trim()) {
      setIsMissingQuestion(true)
      setIsSent(false)
      inputRef.current.focus()
      return
    }
    askChatbot(question)
    setQuestion('')
    setIsMissingQuestion(false)
    setIsSent(true)
  }

  const handleQuestionChange = (event) => {
    setQuestion(event.target.value)
    setIsMissingQuestion(false)
    setIsSent(false)
  }

  const handleExampleClick = (exampleQuestion) => {
    askChatbot(exampleQuestion)
    setIsMissingQuestion(false)
    setIsSent(true)
  }

  return (
    <div className="ask-chatbot-slot">
      <section className="ask-chatbot-panel" aria-labelledby={titleId}>
        <div className="ask-chatbot-copy">
          <div className="ask-chatbot-header">
            <span className="ask-chatbot-icon">
              <MessageCircle size={20} aria-hidden="true" />
            </span>
            <h2 id={titleId}>{title}</h2>
          </div>
          <p>{children}</p>
        </div>

        <div className="ask-chatbot-actions">
          <form className="ask-chatbot-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              aria-label="Question for the chatbot"
              placeholder="Type your question..."
              value={question}
              autoComplete="off"
              aria-invalid={isMissingQuestion}
              aria-describedby={isMissingQuestion ? errorId : undefined}
              onChange={handleQuestionChange}
            />
            <button type="submit">
              Ask
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
          {isMissingQuestion && (
            <p id={errorId} className="ask-chatbot-error" role="alert">
              <AlertCircle size={16} aria-hidden="true" />
              Type a question first, or pick one below.
            </p>
          )}
          {isSent && !isMissingQuestion && (
            <p className="ask-chatbot-status" role="status">
              <Check size={16} aria-hidden="true" />
              Sent to the chat window in the bottom-right corner.
            </p>
          )}

          <p className="ask-chatbot-hint">Or try one of these:</p>
          <ul className="ask-chatbot-examples" aria-label="Example questions">
            {questions.map((exampleQuestion) => (
              <li key={exampleQuestion}>
                <button type="button" onClick={() => handleExampleClick(exampleQuestion)}>
                  {exampleQuestion}
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
