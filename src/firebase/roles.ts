import { getIdTokenResult, type User } from 'firebase/auth'

export type AuthClaims = {
  admin?: boolean
  [key: string]: unknown
}

export const isAdmin = async (user: User | null) => {
  if (!user) return false
  const token = await getIdTokenResult(user, true)
  return Boolean((token.claims as AuthClaims).admin)
}

