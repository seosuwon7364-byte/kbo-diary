export default function GameStats({ games }) {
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

  return (
    <section>
      <h2>내 직관 통계</h2>
      <p>{wins}승 {losses}패 {draws}무 · 직관 승률 {winRate}</p>
    </section>
  )
}