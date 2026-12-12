import { standardWinRate } from './winRateStrategies.js'

export function calculateStats(games, strategy = standardWinRate) {
  let wins = 0
  let losses = 0
  let draws = 0

  for (const game of games) {
    if (game.myScore > game.opponentScore) {
      wins += 1
    } else if (game.myScore < game.opponentScore) {
      losses += 1
    } else {
      draws += 1
    }
  }

  const rate = strategy.calculate(wins, losses, draws)

  const winRate = rate === null
    ? '계산 전'
    : `${rate}%`

  return { wins, losses, draws, winRate }
}