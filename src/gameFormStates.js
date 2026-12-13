import {
  AddGameCommand,
  UpdateGameCommand
} from './gameCommands.js'

export class AddGameState {
  constructor() {
    this.editingId = null
    this.isEditing = false
  }

  createCommand(repository, values) {
    return new AddGameCommand(repository, values)
  }

  afterSave(actions) {
    actions.clearScores()
  }
}

export class EditGameState {
  constructor(id) {
    this.editingId = id
    this.isEditing = true
  }

  createCommand(repository, values) {
    return new UpdateGameCommand(
      repository, this.editingId, values
    )
  }

  afterSave(actions) {
    actions.finishEditing()
  }
}