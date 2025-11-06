import { z } from 'zod'

const firebaseEnvSchema = z.object({
  VITE_FIREBASE_API_KEY: z.string().min(1),
  VITE_FIREBASE_AUTH_DOMAIN: z.string().min(1),
  VITE_FIREBASE_PROJECT_ID: z.string().min(1),
  VITE_FIREBASE_STORAGE_BUCKET: z.string().min(1),
  VITE_FIREBASE_MESSAGING_SENDER_ID: z.string().min(1),
  VITE_FIREBASE_APP_ID: z.string().min(1),
  VITE_FIREBASE_MEASUREMENT_ID: z.string().optional(),
})

type FirebaseEnv = z.infer<typeof firebaseEnvSchema>

let cachedEnv: FirebaseEnv | null = null

export const getFirebaseEnv = (): FirebaseEnv => {
  if (cachedEnv) return cachedEnv

  const result = firebaseEnvSchema.safeParse(import.meta.env)
  if (!result.success) {
    console.error('Firebase environment variables are invalid:', result.error.flatten().fieldErrors)
    throw new Error('Missing Firebase environment variables. Check your .env setup.')
  }

  cachedEnv = result.data
  return cachedEnv
}

