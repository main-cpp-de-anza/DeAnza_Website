import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { ExternalLink, MessageCircle, RotateCcw, Send, Square, X } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { CHATBOT_FULL_SITE_URL } from '../../config/externalLinks'
import { CHATBOT_ASK_EVENT } from './askChatbot'
import { CONNECTING_STATUS_LABEL, streamChatAnswer } from './chatbotApi'
import {
  WELCOME_MESSAGE,
  clearSavedMessages,
  loadIsOpen,
  loadMessages,
  saveIsOpen,
  saveMessages,
} from './chatbotStorage'
import useIsScrollingDown from './useIsScrollingDown'
import './ChatbotWidget.css'

// Floating chat window in the bottom-right corner of every page.
// Network code: chatbotApi.js. Persistence: chatbotStorage.js.
// Pages open it with a question through askChatbot.js.
// A message is { role: 'user' | 'assistant', content: string }. messages[0] is
// always WELCOME_MESSAGE and is never sent to the backend.

const STOPPED_ANSWER = 'Stopped.'
const FAILED_ANSWER = 'Sorry, I could not complete the request. Please try again.'

function replaceLastMessage(messages, content) {
  return [...messages.slice(0, -1), { role: 'assistant', content }]
}

function withoutWelcomeMessage(messages) {
  return messages.slice(1).map(({ role, content }) => ({ role, content }))
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(loadIsOpen)
  const isScrollingDown = useIsScrollingDown()
  const [messages, setMessages] = useState(loadMessages)
  const [inputText, setInputText] = useState('')
  const [isWaitingForAnswer, setIsWaitingForAnswer] = useState(false)
  const [statusLabel, setStatusLabel] = useState('')
  const messagesEndRef = useRef(null)
  const abortControllerRef = useRef(null)

  useEffect(() => saveIsOpen(isOpen), [isOpen])
  useEffect(() => saveMessages(messages), [messages])

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isOpen, statusLabel])

  const abortRequest = () => {
    abortControllerRef.current?.abort()
    abortControllerRef.current = null
  }

  const handleStop = () => {
    abortRequest()
    setIsWaitingForAnswer(false)
    setStatusLabel('')
    setMessages((previous) => {
      const lastMessage = previous[previous.length - 1]
      const answerIsEmpty = lastMessage?.role === 'assistant' && !lastMessage.content
      return answerIsEmpty ? replaceLastMessage(previous, STOPPED_ANSWER) : previous
    })
  }

  const sendQuestion = async (question) => {
    if (!question) return

    // Empty assistant message = placeholder that shows the loading status.
    setMessages([...messages, { role: 'user', content: question }, { role: 'assistant', content: '' }])
    setInputText('')
    setIsWaitingForAnswer(true)
    setStatusLabel(CONNECTING_STATUS_LABEL)

    const controller = new AbortController()
    abortControllerRef.current = controller

    try {
      await streamChatAnswer({
        message: question,
        history: withoutWelcomeMessage(messages),
        signal: controller.signal,
        onStatus: setStatusLabel,
        onAnswerSoFar: (answer) => setMessages((previous) => replaceLastMessage(previous, answer)),
      })
    } catch (error) {
      if (error?.name === 'AbortError') return
      setMessages((previous) => replaceLastMessage(previous, FAILED_ANSWER))
    } finally {
      setIsWaitingForAnswer(false)
      setStatusLabel('')
      abortControllerRef.current = null
    }
  }

  const handleSend = (event) => {
    event.preventDefault()
    if (isWaitingForAnswer) {
      handleStop()
      return
    }
    sendQuestion(inputText.trim())
  }

  // Question handed over by a page through askChatbot(): open and send it.
  // While an answer is still streaming, the question waits in the input box.
  const handleAskFromPage = useEffectEvent((event) => {
    const { question } = event.detail
    setIsOpen(true)
    if (isWaitingForAnswer) {
      setInputText(question)
      return
    }
    sendQuestion(question)
  })

  useEffect(() => {
    window.addEventListener(CHATBOT_ASK_EVENT, handleAskFromPage)
    return () => window.removeEventListener(CHATBOT_ASK_EVENT, handleAskFromPage)
  }, [])

  const handleClearChat = () => {
    abortRequest()
    clearSavedMessages()
    setMessages([WELCOME_MESSAGE])
    setInputText('')
    setIsWaitingForAnswer(false)
    setStatusLabel('')
  }

  // Opens the full chatbot website in a new tab, carrying over this conversation.
  const handleOpenFullSite = () => {
    const conversation = withoutWelcomeMessage(messages)
    const url =
      conversation.length > 0
        ? `${CHATBOT_FULL_SITE_URL}?history=${encodeURIComponent(JSON.stringify(conversation))}`
        : CHATBOT_FULL_SITE_URL
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="chatbot-wrapper">
      {isOpen && (
        <div
          id="chatbot-window"
          className={`chatbot-window ${messages.length > 1 ? 'is-expanded' : 'is-compact'}`}
          role="region"
          aria-label="De Anza Guide AI chat"
        >
          <header className="chatbot-header">
            <h2 className="chatbot-title">De Anza Guide AI</h2>
            <div className="chatbot-header-actions">
              <button
                type="button"
                onClick={handleClearChat}
                className="chatbot-action-btn"
                aria-label="Clear chat history"
                title="Clear chat"
              >
                <RotateCcw size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleOpenFullSite}
                className="chatbot-action-btn"
                aria-label="Expand to full website"
                title="Open in full website"
              >
                <ExternalLink size={18} aria-hidden="true" />
              </button>
            </div>
          </header>

          <div className="chatbot-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={`chatbot-msg chatbot-msg-${message.role}`}>
                {!message.content ? (
                  <div className="chatbot-loading-status">
                    <div className="chatbot-loading-dots">
                      <span></span><span></span><span></span>
                    </div>
                    <span className="chatbot-status-text">{statusLabel || CONNECTING_STATUS_LABEL}</span>
                  </div>
                ) : message.role === 'assistant' ? (
                  <ReactMarkdown
                    components={{
                      // eslint-disable-next-line no-unused-vars -- drop react-markdown's `node` prop
                      a: ({ node, ...linkProps }) => <a {...linkProps} target="_blank" rel="noreferrer" />,
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                ) : (
                  message.content
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form className="chatbot-input-form" onSubmit={handleSend}>
            <input
              type="text"
              aria-label="Your question"
              placeholder="Ask a question..."
              value={inputText}
              onChange={(event) => setInputText(event.target.value)}
              disabled={isWaitingForAnswer}
            />
            {isWaitingForAnswer ? (
              <button
                type="button"
                className="chatbot-send-btn is-stopping"
                onClick={handleStop}
                aria-label="Pause response"
                title="Pause response"
              >
                <Square size={14} fill="currentColor" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                className="chatbot-send-btn"
                disabled={!inputText.trim()}
                aria-label="Send message"
              >
                <Send size={18} aria-hidden="true" />
              </button>
            )}
          </form>
        </div>
      )}

      <button
        type="button"
        className={`chatbot-trigger${isScrollingDown && !isOpen ? ' is-tucked-away' : ''}`}
        aria-expanded={isOpen}
        aria-controls="chatbot-window"
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? <X size={26} aria-hidden="true" /> : <MessageCircle size={26} aria-hidden="true" />}
      </button>
    </div>
  )
}
