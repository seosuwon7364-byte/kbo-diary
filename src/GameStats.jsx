import { useState } from 'react'
import { calculateStats } from './calculateStats.js'
import {
  standardWinRate,
  overallWinRate
} from './winRateStrategies.js'

export default function GameStats({ games }) {
  const [mode, setMode] = useState('standard')

  const strategy = mode === 'standard'
    ? standardWinRate
    : overallWinRate

  const { wins, losses, draws, winRate } =
    calculateStats(games, strategy)

  return (
    <section>
      <h2>내 직관 통계</h2>

      <label>
        승률 계산 방식
        <select
          value={mode}
          onChange={(event) => setMode(event.target.value)}
        >
          <option value="standard">무승부 제외</option>
          <option value="overall">무승부 포함</option>
        </select>
      </label>

      <p>
        {wins}승 {losses}패 {draws}무 · 직관 승률 {winRate}
      </p>
    </section>
  )
}