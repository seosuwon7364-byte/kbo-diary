export function calculateStats(games) {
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

  const decidedGames = wins + losses
  const winRate = decidedGames > 0
    ? `${Math.round((wins / decidedGames) * 100)}%`
    : '계산 전'

  return { wins, losses, draws, winRate }
}