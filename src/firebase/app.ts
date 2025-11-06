import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app'

import { getFirebaseEnv } from '@/lib/env'

let firebaseApp: FirebaseApp | null = null

const createFirebaseApp = () => {
  const env = getFirebaseEnv()
  const config = {
    apiKey: env.VITE_FIREBASE_API_KEY,
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: env.VITE_FIREBASE_APP_ID,
    measurementId: env.VITE_FIREBASE_MEASUREMENT_ID,
  }

  if (getApps().length > 0) {
    return getApp()
  }

  return initializeApp(config)
}

export const getFirebaseApp = () => {
  if (!firebaseApp) {
    firebaseApp = createFirebaseApp()
  }

  return firebaseApp
}

