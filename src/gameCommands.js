export class AddGameCommand {
  constructor(repository, game) {
    this.repository = repository
    this.game = game
  }

  execute() {
    return this.repository.addGame(this.game)
  }
}

export class UpdateGameCommand {
  constructor(repository, id, values) {
    this.repository = repository
    this.id = id
    this.values = values
  }

  execute() {
    return this.repository.updateGame(
      this.id,
      this.values
    )
  }
}

export class DeleteGameCommand {
  constructor(repository, id) {
    this.repository = repository
    this.id = id
  }

  execute() {
    return this.repository.removeGame(this.id)
  }
}