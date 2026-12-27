// Lets any page hand a question to the floating chatbot (ChatbotWidget), which
// opens and sends it. A window event keeps pages free of chatbot internals:
// pages call askChatbot(), only ChatbotWidget listens for CHATBOT_ASK_EVENT.

export const CHATBOT_ASK_EVENT = 'chatbot:ask'

export function askChatbot(question) {
  const trimmedQuestion = question.trim()
  if (!trimmedQuestion) return
  window.dispatchEvent(new CustomEvent(CHATBOT_ASK_EVENT, { detail: { question: trimmedQuestion } }))
}
