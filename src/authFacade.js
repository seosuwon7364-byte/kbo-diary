import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth'
import { auth } from './firebase.js'

export class AuthFacade {
  constructor(authInstance, sdk) {
    this.auth = authInstance
    this.sdk = sdk
  }

  login(email, password) {
    return this.sdk.signInWithEmailAndPassword(
      this.auth, email.trim(), password
    )
  }

  register(email, password) {
    return this.sdk.createUserWithEmailAndPassword(
      this.auth, email.trim(), password
    )
  }

  logout() {
    return this.sdk.signOut(this.auth)
  }

  subscribe(callback) {
    return this.sdk.onAuthStateChanged(
      this.auth, callback
    )
  }
}

export const authFacade = new AuthFacade(auth, {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
})