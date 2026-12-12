import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  AddGameState,
  EditGameState
} from './gameFormStates.js'
import {
  AddGameCommand,
  UpdateGameCommand
} from './gameCommands.js'

test('등록 상태에서 등록 명령 생성', () => {
  const state = new AddGameState()
  const command = state.createCommand({}, {})

  assert.equal(state.isEditing, false)
  assert.equal(state.editingId, null)
  assert.ok(command instanceof AddGameCommand)
})

test('수정 상태에서 수정 명령 생성', () => {
  const state = new EditGameState('game1')
  const command = state.createCommand({}, {})

  assert.equal(state.isEditing, true)
  assert.equal(state.editingId, 'game1')
  assert.ok(command instanceof UpdateGameCommand)
  assert.equal(command.id, 'game1')
})

test('등록 완료 후 점수 입력칸 초기화', () => {
  const state = new AddGameState()
  let cleared = false

  state.afterSave({
    clearScores: () => {
      cleared = true
    }
  })

  assert.equal(cleared, true)
})

test('수정 완료 후 등록 상태로 복귀 요청', () => {
  const state = new EditGameState('game1')
  let finished = false

  state.afterSave({
    finishEditing: () => {
      finished = true
    }
  })

  assert.equal(finished, true)
})