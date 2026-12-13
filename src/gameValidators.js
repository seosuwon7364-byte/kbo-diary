class Validator {
  setNext(validator) {
    this.next = validator
    return validator
  }

  validate(game) {
    return this.next
      ? this.next.validate(game)
      : null
  }
}

export class RequiredValidator extends Validator {
  validate(game) {
    if (
      !game.gameDate ||
      !game.stadium?.trim() ||
      !game.myTeam ||
      !game.opponent
    ) {
      return '모든 항목을 입력해 주세요.'
    }

    return super.validate(game)
  }
}

export class TeamValidator extends Validator {
  validate(game) {
    if (game.myTeam === game.opponent) {
      return '응원팀과 상대팀은 달라야 합니다.'
    }

    return super.validate(game)
  }
}

export class ScoreValidator extends Validator {
  validate(game) {
    const scores = [game.myScore, game.opponentScore]

    const valid = scores.every(
      (score) => Number.isSafeInteger(score) && score >= 0
    )

    if (!valid) {
      return '점수는 0 이상의 정수여야 합니다.'
    }

    return super.validate(game)
  }
}

export function validateGame(game) {
  const required = new RequiredValidator()

  required
    .setNext(new TeamValidator())
    .setNext(new ScoreValidator())

  return required.validate(game)
}