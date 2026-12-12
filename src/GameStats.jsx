import { calculateStats } from './calculateStats.js'

export default function GameStats({ games }) {
  const { wins, losses, draws, winRate } = calculateStats(games)

  return (
    <section>
      <h2>내 직관 통계</h2>
      <p>{wins}승 {losses}패 {draws}무 · 직관 승률 {winRate}</p>
    </section>
  )
}