import { validateGame } from './gameValidators.js'
import { useEffect, useState } from 'react'
import GameStats from './GameStats'
import { auth } from './firebase.js'
import * as gameRepository from './gameRepository.js'
import { DeleteGameCommand } from './gameCommands.js'
import {
  AddGameState,
  EditGameState
} from './gameFormStates.js'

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
  const [formState, setFormState] = useState(
    () => new AddGameState()
  )
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [loadError, setLoadError] = useState('')

  const userId = auth.currentUser?.uid

  useEffect(() => {
    if (!userId) return

    return gameRepository.subscribeToGames(userId, [
      setGames,
      () => setLoadError('')
    ], (error) => {
      setLoadError(`경기 기록을 불러오지 못했어요. (${error.code})`)
    })
  }, [userId])

  const editingId = formState.editingId
  const isEditing = formState.isEditing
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

  function startEditing(game) {
    setSaveError('')
    setFormState(new EditGameState(game.id))
    setGameDate(game.gameDate)
    setStadium(game.stadium)
    setMyTeam(game.myTeam)
    setOpponent(game.opponent)
    setMyScore(String(game.myScore))
    setOpponentScore(String(game.opponentScore))
  }

  function finishEditing() {
    setFormState(new AddGameState())
    setGameDate('')
    setStadium('')
    setMyTeam('')
    setOpponent('')
    setMyScore('')
    setOpponentScore('')
    setSaveError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSaving) return

    const values = {
      gameDate,
      stadium: stadium.trim(),
      myTeam,
      opponent,
      myScore: myScore === '' ? null : myRuns,
      opponentScore: opponentScore === '' ? null : opponentRuns,
    }

    const validationError = validateGame(values)

    if (validationError) {
      setSaveError(validationError)
      return
    }

    setSaveError('')
    setIsSaving(true)

    try {
      const command = formState.createCommand(
        gameRepository, values
      )
      await command.execute()
      
      formState.afterSave({
        clearScores: () => {
          setMyScore('')
          setOpponentScore('')
        },
        finishEditing
      })
    } catch (error) {
      setSaveError(`경기 기록을 저장하지 못했어요. (${error.code ?? error.message})`)
    } finally {
      setIsSaving(false)
    }
  }

  async function deleteGame(id) {
    if (isSaving || !window.confirm('이 경기 기록을 삭제할까요?')) return

    setSaveError('')
    setIsSaving(true)

    try {
      const command = new DeleteGameCommand(gameRepository, id)
      await command.execute()

      if (editingId === id) {
        finishEditing()
      }
    } catch (error) {
      setSaveError(`경기 기록을 삭제하지 못했어요. (${error.code ?? error.message})`)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <main>
      <h1>나의 KBO 직관 기록장</h1>

      <form onSubmit={handleSubmit}>
        {isEditing && <h2>직관 기록 수정</h2>}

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

        {saveError && <p role="alert">{saveError}</p>}

        <button type="submit" disabled={isSaving}>
          {isSaving ? '저장 중…' : isEditing ? '수정 저장' : '기록 추가'}
        </button>

        {isEditing && (
          <button type="button" disabled={isSaving} onClick={finishEditing}>
            수정 취소
          </button>
        )}
      </form>

      <section>
        <h2>내 직관 기록 ({games.length}경기)</h2>
        {loadError && <p role="alert">{loadError}</p>}

        {games.length === 0 ? (
          <p>아직 등록한 경기가 없어요.</p>
        ) : (
          <ul>
            {games.map((game) => (
              <li key={game.id}>
                {game.gameDate} · {game.stadium} ·{' '}
                {game.myTeam} {game.myScore} : {game.opponentScore} {game.opponent}
                {' · '}{getGameResult(game.myScore, game.opponentScore)}{' '}

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => startEditing(game)}
                >
                  수정
                </button>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => deleteGame(game.id)}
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