import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import type { User } from 'firebase/auth'

import { isAdmin as fetchIsAdmin, logout, signInWithEmail, signInWithGoogle, registerWithEmail, subscribeToAuth } from '@/firebase'
import { AuthContext, type AuthContextValue } from './AuthContext'

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<User | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const unsubscribe = subscribeToAuth(async (authUser) => {
      setLoading(true)
      setError(null)
      setUser(authUser ?? null)

      if (authUser) {
        try {
          const adminFlag = await fetchIsAdmin(authUser)
          setIsAdmin(adminFlag)
        } catch (err) {
          console.error('Failed to verify admin claims', err)
          setError('No se pudieron verificar los permisos de administrador.')
          setIsAdmin(false)
        }
      } else {
        setIsAdmin(false)
      }

      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const handleError = useCallback((err: unknown) => {
    console.error(err)
    if (err instanceof Error) {
      setError(err.message)
    } else {
      setError('Ocurrió un error inesperado. Intenta nuevamente.')
    }
  }, [])

  const signIn = useCallback(
    async (email: string, password: string) => {
      setLoading(true)
      setError(null)
      try {
        await signInWithEmail(email, password)
      } catch (err) {
        handleError(err)
      } finally {
        setLoading(false)
      }
    },
    [handleError],
  )

  const signInWithGoogleProvider = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      await signInWithGoogle()
    } catch (err) {
      handleError(err)
    } finally {
      setLoading(false)
    }
  }, [handleError])

  const register = useCallback(
    async (email: string, password: string, displayName: string) => {
      setLoading(true)
      setError(null)
      try {
        await registerWithEmail(email, password, displayName)
      } catch (err) {
        handleError(err)
      } finally {
        setLoading(false)
      }
    },
    [handleError],
  )

  const signOut = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      await logout()
    } catch (err) {
      handleError(err)
    } finally {
      setLoading(false)
    }
  }, [handleError])

  const value = useMemo<AuthContextValue>(
    () => ({ user, isAdmin, loading, error, signIn, register, signOut, signInWithGoogleProvider }),
    [user, isAdmin, loading, error, signIn, register, signInWithGoogleProvider, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

