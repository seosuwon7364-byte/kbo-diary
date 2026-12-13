import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getFirebaseServices, auth, db } from './firebase.js'

test('Singleton 인스턴스가 동일한지 확인', () => {
  const first = getFirebaseServices()
  const second = getFirebaseServices()

  assert.strictEqual(first, second)
})

test('Firebase 인증 객체가 공유되는지 확인', () => {
  assert.strictEqual(getFirebaseServices().auth, auth)
})

test('Firestore 객체가 공유되는지 확인', () => {
  assert.strictEqual(getFirebaseServices().db, db)
})