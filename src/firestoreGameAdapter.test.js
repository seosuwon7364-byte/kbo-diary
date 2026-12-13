import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FirestoreGameAdapter } from './firestoreGameAdapter.js'

test('Firestore 문서를 경기 기록으로 변환', () => {
  const snapshot = {
    docs: [
      {
        id: 'game1',
        data: () => ({
          myTeam: 'KIA',
          myScore: 7,
          opponentScore: 5
        })
      }
    ]
  }

  const adapter = new FirestoreGameAdapter(snapshot)

  assert.deepEqual(adapter.getGames(), [
    {
      id: 'game1',
      myTeam: 'KIA',
      myScore: 7,
      opponentScore: 5
    }
  ])
})

test('여러 경기 기록 변환', () => {
  const snapshot = {
    docs: [
      { id: 'game1', data: () => ({ myScore: 7 }) },
      { id: 'game2', data: () => ({ myScore: 3 }) }
    ]
  }

  const adapter = new FirestoreGameAdapter(snapshot)

  assert.equal(adapter.getGames().length, 2)
})

test('경기 기록이 없는 경우 빈 배열 반환', () => {
  const adapter = new FirestoreGameAdapter({ docs: [] })

  assert.deepEqual(adapter.getGames(), [])
})