import { test } from 'node:test'
import assert from 'node:assert/strict'
import { GameObserver } from './gameObserver.js'

test('구독자에게 경기 기록 전달', () => {
  const observer = new GameObserver()
  const games = [{ myScore: 7, opponentScore: 5 }]
  let received = null

  observer.subscribe((data) => {
    received = data
  })

  observer.notify(games)

  assert.deepEqual(received, games)
})

test('여러 구독자에게 동시에 변경 사항 전달', () => {
  const observer = new GameObserver()
  let count = 0

  observer.subscribe(() => count++)
  observer.subscribe(() => count++)

  observer.notify([])

  assert.equal(count, 2)
})

test('구독 해제 후 알림을 받지 않음', () => {
  const observer = new GameObserver()
  let count = 0

  const unsubscribe = observer.subscribe(() => count++)

  observer.notify([])
  unsubscribe()
  observer.notify([])

  assert.equal(count, 1)
})