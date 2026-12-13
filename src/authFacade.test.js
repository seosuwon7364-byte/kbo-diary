import { test } from 'node:test'
import assert from 'node:assert/strict'
import { AuthFacade } from './authFacade.js'

test('로그인 요청 전달', async () => {
  const auth = {}
  const sdk = {
    signInWithEmailAndPassword: async (auth, email, password) =>
      ({ auth, email, password })
  }

  const facade = new AuthFacade(auth, sdk)
  const result = await facade.login(' test@example.com ', '123456')

  assert.deepEqual(result, {
    auth,
    email: 'test@example.com',
    password: '123456'
  })
})

test('회원가입 요청 전달', async () => {
  const auth = {}
  const sdk = {
    createUserWithEmailAndPassword: async (auth, email, password) =>
      ({ auth, email, password })
  }

  const facade = new AuthFacade(auth, sdk)
  const result = await facade.register('test@example.com', '123456')

  assert.deepEqual(result, {
    auth,
    email: 'test@example.com',
    password: '123456'
  })
})

test('로그아웃 요청 전달', async () => {
  const auth = {}
  const sdk = {
    signOut: async (instance) => instance
  }

  const facade = new AuthFacade(auth, sdk)

  assert.strictEqual(await facade.logout(), auth)
})

test('인증 상태 구독 및 구독 해제', () => {
  const auth = {}
  const user = { uid: 'test-user' }
  let received = null
  let unsubscribed = false

  const sdk = {
    onAuthStateChanged: (auth, callback) => {
      callback(user)

      return () => {
        unsubscribed = true
      }
    }
  }

  const facade = new AuthFacade(auth, sdk)

  const unsubscribe = facade.subscribe((data) => {
    received = data
  })

  assert.deepEqual(received, user)

  unsubscribe()

  assert.equal(unsubscribed, true)
})

test('로그인 실패 시 오류 전달', async () => {
  const sdk = {
    signInWithEmailAndPassword: async () => {
      throw new Error('로그인 실패')
    }
  }

  const facade = new AuthFacade({}, sdk)

  await assert.rejects(
    () => facade.login('test@example.com', '123456'),
    /로그인 실패/
  )
})