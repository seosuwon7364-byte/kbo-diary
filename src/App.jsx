import { useState } from 'react'
import GameStats from './GameStats'

const teams = [
  'KIA', '삼성', 'LG', '두산', 'KT',
  'SSG', '롯데', '한화', 'NC', '키움',
]

function getGameResult(myScore, opponentScore) {
  if (myScore > opponentScore) return '승리'
  if (myScore < opponentScore) return '패배'
  return '무승부'
}

export default function App() {
  const [gameDate, setGameDate] = useState('')
  const [stadium, setStadium] = useState('')
  const [myTeam, setMyTeam] = useState('')
  const [opponent, setOpponent] = useState('')
  const [myScore, setMyScore] = useState('')
  const [opponentScore, setOpponentScore] = useState('')
  const [games, setGames] = useState([])

  const myRuns = Number(myScore)
  const opponentRuns = Number(opponentScore)
  const hasBothScores = myScore !== '' && opponentScore !== ''
  const validScores = [myRuns, opponentRuns].every(
    (score) => Number.isSafeInteger(score) && score >= 0
  )

  function handleMyTeamChange(event) {
    const selectedTeam = event.target.value
    setMyTeam(selectedTeam)

    if (selectedTeam === opponent) {
      setOpponent('')
    }
  }

  function handleAddGame(event) {
    event.preventDefault()

    if (!hasBothScores || !validScores) return

    const newGame = {
      id: crypto.randomUUID(),
      gameDate,
      stadium: stadium.trim(),
      myTeam,
      opponent,
      myScore: myRuns,
      opponentScore: opponentRuns,
    }

    setGames((previousGames) => [newGame, ...previousGames])
    setMyScore('')
    setOpponentScore('')
  }

  return (
    <main>
      <h1>나의 KBO 직관 기록장</h1>

      <form onSubmit={handleAddGame}>
        <div>
          <label>
            직관 날짜
            <input
              type="date"
              value={gameDate}
              onChange={(event) => setGameDate(event.target.value)}
              required
            />
          </label>
          {gameDate && <p>선택한 날짜: {gameDate}</p>}
        </div>

        <div>
          <label>
            구장
            <input
              type="text"
              placeholder="예: 사직야구장"
              value={stadium}
              onChange={(event) => setStadium(event.target.value)}
              pattern={'.*\\S.*'}
              title="구장 이름을 입력해 주세요."
              required
            />
          </label>
          {stadium && <p>입력한 구장: {stadium}</p>}
        </div>

        <div>
          <label>
            응원팀
            <select value={myTeam} onChange={handleMyTeamChange} required>
              <option value="">응원팀 선택</option>
              {teams.map((team) => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>
          </label>
        </div>

        <div>
          <label>
            상대팀
            <select
              value={opponent}
              onChange={(event) => setOpponent(event.target.value)}
              required
            >
              <option value="">상대팀 선택</option>
              {teams.filter((team) => team !== myTeam).map((team) => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>
          </label>
        </div>

        {myTeam && opponent && <p>응원팀 {myTeam} vs 상대팀 {opponent}</p>}

        <div>
          <label>
            {myTeam || '응원팀'} 점수
            <input
              type="number"
              min="0"
              step="1"
              value={myScore}
              onChange={(event) => setMyScore(event.target.value)}
              required
            />
          </label>
        </div>

        <div>
          <label>
            {opponent || '상대팀'} 점수
            <input
              type="number"
              min="0"
              step="1"
              value={opponentScore}
              onChange={(event) => setOpponentScore(event.target.value)}
              required
            />
          </label>
        </div>

        {!validScores && <p>점수는 0 이상의 정수로 입력해 주세요.</p>}

        {myTeam && opponent && hasBothScores && validScores && (
          <p>{myTeam} 경기 결과: {getGameResult(myRuns, opponentRuns)}</p>
        )}

        <button type="submit">기록 추가</button>
      </form>

      <section>
        <h2>내 직관 기록 ({games.length}경기)</h2>

        {games.length === 0 ? (
          <p>아직 등록한 경기가 없어요.</p>
        ) : (
          <ul>
            {games.map((game) => (
              <li key={game.id}>
                {game.gameDate} · {game.stadium} ·{' '}
                {game.myTeam} {game.myScore} : {game.opponentScore} {game.opponent}
                {' · '}{getGameResult(game.myScore, game.opponentScore)}
              <button
                type="button"
                onClick={() => {
                  setGames((previousGames) =>
                    previousGames.filter((item) => item.id !== game.id)
                  )
                }}
              >
                삭제
              </button>  
              </li>
            ))}
          </ul>
        )}
      </section>
      <GameStats games={games} />
    </main>
  )
}