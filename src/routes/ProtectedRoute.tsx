import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { FullScreenLoader } from '@/components/FullScreenLoader'
import { useAuth } from '@/providers/AuthContext'

export const ProtectedRoute = () => {
  const location = useLocation()
  const { loading, isAdmin, user } = useAuth()

  if (loading) {
    return <FullScreenLoader message="Validando credenciales" />
  }

  if (!user || !isAdmin) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  return <Outlet />
}

