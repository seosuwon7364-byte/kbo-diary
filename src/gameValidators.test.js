import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateGame } from './gameValidators.js'

const validGame = {
  gameDate: '2026-10-04',
  stadium: '광주기아챔피언스필드',
  myTeam: 'KIA',
  opponent: '삼성',
  myScore: 7,
  opponentScore: 5
}

test('정상적인 경기 기록 검증 통과', () => {
  assert.equal(validateGame(validGame), null)
})

test('필수 입력 항목 누락 검사', () => {
  const game = { ...validGame, stadium: '' }

  assert.equal(
    validateGame(game),
    '모든 항목을 입력해 주세요.'
  )
})

test('동일한 응원팀과 상대팀 검사', () => {
  const game = { ...validGame, opponent: 'KIA' }

  assert.equal(
    validateGame(game),
    '응원팀과 상대팀은 달라야 합니다.'
  )
})

test('음수 점수 입력 검사', () => {
  const game = { ...validGame, myScore: -1 }

  assert.equal(
    validateGame(game),
    '점수는 0 이상의 정수여야 합니다.'
  )
})

test('소수점 점수 입력 검사', () => {
  const game = { ...validGame, myScore: 2.5 }

  assert.equal(
    validateGame(game),
    '점수는 0 이상의 정수여야 합니다.'
  )
})

test('빈 점수 입력 검사', () => {
  const game = { ...validGame, myScore: null }

  assert.equal(
    validateGame(game),
    '점수는 0 이상의 정수여야 합니다.'
  )
})

test('첫 번째 검증 실패 시 다음 검사 중단', () => {
  const game = {
    ...validGame,
    stadium: '',
    opponent: 'KIA',
    myScore: -1
  }

  assert.equal(
    validateGame(game),
    '모든 항목을 입력해 주세요.'
  )
})