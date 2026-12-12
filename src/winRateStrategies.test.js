import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calculateStats } from './calculateStats.js'
import {
  standardWinRate,
  overallWinRate
} from './winRateStrategies.js'

const games = [
  { myScore: 5, opponentScore: 2 },
  { myScore: 7, opponentScore: 3 },
  { myScore: 1, opponentScore: 4 },
  { myScore: 3, opponentScore: 3 }
]

test('무승부 제외 전략으로 승률 계산', () => {
  const result = calculateStats(games, standardWinRate)
  assert.equal(result.winRate, '67%')
})

test('무승부 포함 전략으로 승률 계산', () => {
  const result = calculateStats(games, overallWinRate)
  assert.equal(result.winRate, '50%')
})

test('전략 변경 시에도 승패 집계는 동일', () => {
  const standard = calculateStats(games, standardWinRate)
  const overall = calculateStats(games, overallWinRate)

  for (const key of ['wins', 'losses', 'draws']) {
    assert.equal(standard[key], overall[key])
  }
})

test('전체 경기 전략에서 경기 기록이 없는 경우', () => {
  const result = calculateStats([], overallWinRate)
  assert.equal(result.winRate, '계산 전')
})