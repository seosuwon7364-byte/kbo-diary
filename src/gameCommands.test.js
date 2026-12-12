import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  AddGameCommand,
  UpdateGameCommand,
  DeleteGameCommand
} from './gameCommands.js'

test('경기 등록 명령 실행', async () => {
  const game = { myScore: 7, opponentScore: 5 }

  const repository = {
    addGame: async (values) => values
  }

  const command = new AddGameCommand(repository, game)
  const result = await command.execute()

  assert.deepEqual(result, game)
})

test('경기 수정 명령 실행', async () => {
  const values = { myScore: 8 }

  const repository = {
    updateGame: async (id, data) => ({ id, data })
  }

  const command = new UpdateGameCommand(
    repository, 'game1', values
  )

  const result = await command.execute()

  assert.deepEqual(result, {
    id: 'game1',
    data: values
  })
})

test('경기 삭제 명령 실행', async () => {
  const repository = {
    removeGame: async (id) => id
  }

  const command = new DeleteGameCommand(
    repository, 'game1'
  )

  const result = await command.execute()

  assert.equal(result, 'game1')
})

test('명령 실행 실패 시 오류 전달', async () => {
  const repository = {
    addGame: async () => {
      throw new Error('저장 실패')
    }
  }

  const command = new AddGameCommand(repository, {})

  await assert.rejects(
    () => command.execute(),
    /저장 실패/
  )
})