import { GameObserver } from './gameObserver.js'
import {
  addDoc, collection, deleteDoc, doc, onSnapshot,
  orderBy, query, serverTimestamp, updateDoc,
} from 'firebase/firestore'
import { auth, db } from './firebase.js'
import { FirestoreGameAdapter } from './firestoreGameAdapter.js'

export async function addGame(game) {
  const user = auth.currentUser

  if (!user) {
    throw new Error('경기를 등록하려면 먼저 로그인해 줘.')
  }

  const gamesRef = collection(db, 'users', user.uid, 'games')

  const savedGame = await addDoc(gamesRef, {
    ...game,
    createdAt: serverTimestamp(),
  })

  return savedGame.id
}

export function subscribeToGames(userId, observers, onError) {
  const gameObserver = new GameObserver()

  const callbacks = Array.isArray(observers)
    ? observers
    : [observers]

  const subscriptions = callbacks.map(
    (observer) => gameObserver.subscribe(observer)
  )

  const gamesRef = collection(db, 'users', userId, 'games')
  const newestFirst = query(gamesRef, orderBy('createdAt', 'desc'))

  const unsubscribe = onSnapshot(newestFirst, (snapshot) => {
    const adapter = new FirestoreGameAdapter(snapshot)
    const games = adapter.getGames()
    
    gameObserver.notify(games)      

  }, onError)

  return () => {
    unsubscribe()
    subscriptions.forEach((remove) => remove())
  }
}

function getGameRef(gameId) {
  const user = auth.currentUser
  if (!user) throw new Error('먼저 로그인해 주세요.')

  return doc(db, 'users', user.uid, 'games', gameId)
}

export function updateGame(gameId, values) {
  return updateDoc(getGameRef(gameId), values)
}

export function removeGame(gameId) {
  return deleteDoc(getGameRef(gameId))
}