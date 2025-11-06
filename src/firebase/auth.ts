import {
  GoogleAuthProvider,
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type NextOrObserver,
  type User,
} from 'firebase/auth'

import { getFirebaseApp } from './app'

const authInstance = getAuth(getFirebaseApp())

authInstance.useDeviceLanguage()
setPersistence(authInstance, browserLocalPersistence).catch((error) => {
  console.error('Failed to set auth persistence:', error)
})

const googleProvider = new GoogleAuthProvider()

export const auth = authInstance

export const authProviders = {
  google: googleProvider,
}

export type AuthStateListener = NextOrObserver<User>

export const signInWithEmail = (email: string, password: string) =>
  signInWithEmailAndPassword(authInstance, email, password)

export const registerWithEmail = async (email: string, password: string, displayName: string) => {
  const credentials = await createUserWithEmailAndPassword(authInstance, email, password)
  await updateProfile(credentials.user, { displayName })
  return credentials
}

export const signInWithGoogle = () => signInWithPopup(authInstance, googleProvider)

export const logout = () => signOut(authInstance)

export const subscribeToAuth = (listener: AuthStateListener) => onAuthStateChanged(authInstance, listener)

