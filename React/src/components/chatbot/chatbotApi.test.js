import { parseServerSentEventChunk } from './chatbotApi'

test('collects text, statuses and the done flag from data lines', () => {
  const chunk = [
    'data: {"status":"searching"}',
    'data: {"text":"Hello"}',
    ': keep-alive',
    'data: not-json',
    'data: {"text":" world"}',
    'data: {"done":true}',
  ].join('\n')

  expect(parseServerSentEventChunk(chunk)).toEqual({
    textPieces: ['Hello', ' world'],
    statuses: ['searching'],
    isDone: true,
  })
})

test('returns empty results for a chunk without data lines', () => {
  expect(parseServerSentEventChunk('\n\n')).toEqual({ textPieces: [], statuses: [], isDone: false })
})
