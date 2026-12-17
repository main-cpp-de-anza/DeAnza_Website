// Talks to the chatbot backend (a separate project, URL in config/externalLinks.js).
//
// Request:  POST { message, history: [{ role, content }] }
// Response: a Server-Sent Events stream. Each "data:" line is JSON with any of:
//   { text: "partial answer" }  -> append to the answer
//   { status: "searching" | "preparing" }  -> progress label
//   { done: true }  -> end of answer
import { CHATBOT_API_URL } from '../../config/externalLinks'

const STATUS_LABELS = {
  searching: 'Searching database...',
  preparing: 'Preparing answer...',
}

export const CONNECTING_STATUS_LABEL = 'Connecting to server...'

// Turns one raw chunk of the SSE stream into answer text pieces and statuses.
export function parseServerSentEventChunk(rawChunk) {
  const textPieces = []
  const statuses = []
  let isDone = false

  for (const line of rawChunk.split('\n')) {
    const trimmedLine = line.trim()
    if (!trimmedLine.startsWith('data:')) continue

    try {
      const data = JSON.parse(trimmedLine.replace(/^data:\s*/, ''))
      if (data.done) isDone = true
      if (data.status) statuses.push(data.status)
      if (data.text) textPieces.push(data.text)
    } catch {
      // Not JSON (for example a keep-alive line): skip it.
    }
  }

  return { textPieces, statuses, isDone }
}

// Sends a question and streams the answer.
// onStatus(label) is called for progress updates; onAnswerSoFar(text) with the
// full answer received so far. Throws on network/HTTP errors and on abort
// (error.name === 'AbortError').
export async function streamChatAnswer({ message, history, signal, onStatus, onAnswerSoFar }) {
  const response = await fetch(CHATBOT_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
    signal,
  })

  if (!response.ok || !response.body) {
    throw new Error(`Chatbot API returned status ${response.status}`)
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let answerSoFar = ''

  while (true) {
    const { value, done } = await reader.read()
    if (done) break

    const { textPieces, statuses } = parseServerSentEventChunk(decoder.decode(value, { stream: true }))

    for (const status of statuses) {
      if (STATUS_LABELS[status]) onStatus(STATUS_LABELS[status])
    }

    if (textPieces.length > 0) {
      onStatus('')
      answerSoFar += textPieces.join('')
      onAnswerSoFar(answerSoFar)
    }
  }
}
