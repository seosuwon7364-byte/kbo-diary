import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calculateStats } from './calculateStats.js'

test('경기 기록이 없는 경우', () => {
  const result = calculateStats([])

  assert.deepEqual(result, {
    wins: 0,
    losses: 0,
    draws: 0,
    winRate: '계산 전',
  })
})

test('모든 경기에서 승리한 경우', () => {
  const games = [
    { myScore: 5, opponentScore: 2 },
    { myScore: 7, opponentScore: 3 },
  ]

  assert.equal(calculateStats(games).winRate, '100%')
})

test('모든 경기에서 패배한 경우', () => {
  const games = [
    { myScore: 1, opponentScore: 5 },
  ]

  assert.equal(calculateStats(games).winRate, '0%')
})

test('무승부는 승률 계산에서 제외', () => {
  const games = [
    { myScore: 5, opponentScore: 2 },
    { myScore: 1, opponentScore: 3 },
    { myScore: 4, opponentScore: 4 },
  ]

  assert.deepEqual(calculateStats(games), {
    wins: 1,
    losses: 1,
    draws: 1,
    winRate: '50%',
  })
})

test('모든 경기가 무승부인 경우', () => {
  const games = [
    { myScore: 3, opponentScore: 3 },
  ]

  assert.equal(calculateStats(games).winRate, '계산 전')
})