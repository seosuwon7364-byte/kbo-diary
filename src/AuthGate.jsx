import { useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { auth } from './firebase.js'

export default function AuthGate({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [signUp, setSignUp] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setMessage('')

    try {
      if (signUp) {
        await createUserWithEmailAndPassword(auth, email.trim(), password)
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password)
      }
      setPassword('')
      setSignUp(false)
    } catch (error) {
      const messages = {
        'auth/email-already-in-use': '이미 가입한 이메일이야. 로그인해 줘.',
        'auth/invalid-credential': '이메일과 비밀번호를 다시 확인해 줘.',
        'auth/weak-password': '더 긴 비밀번호를 입력해 줘.',
        'auth/network-request-failed': '인터넷 연결을 확인해 줘.',
      }
      setMessage(messages[error.code] ?? `인증에 실패했어. (${error.code})`)
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <p>로그인 상태 확인 중…</p>

  if (user) {
    return (
      <>
        <p>
          {user.email}{' '}
          <button onClick={() => signOut(auth)}>로그아웃</button>
        </p>
        {children}
      </>
    )
  }

  return (
    <main>
      <h1>나의 KBO 직관 기록장</h1>
      <h2>{signUp ? '회원가입' : '로그인'}</h2>

      <form onSubmit={handleSubmit}>
        <p>
          <label>
            이메일{' '}
            <input type="email" autoComplete="email" required
              value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
        </p>
        <p>
          <label>
            비밀번호{' '}
            <input type="password" required minLength={signUp ? 6 : undefined}
              autoComplete={signUp ? 'new-password' : 'current-password'}
              value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
        </p>
        {message && <p role="alert">{message}</p>}
        <button type="submit" disabled={busy}>
          {busy ? '처리 중…' : signUp ? '가입하기' : '로그인'}
        </button>
      </form>

      <button type="button" disabled={busy} onClick={() => {
        setSignUp(!signUp)
        setMessage('')
      }}>
        {signUp ? '로그인 화면으로' : '회원가입 화면으로'}
      </button>
    </main>
  )
}