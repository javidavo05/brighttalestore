import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { AuthProvider } from '@/providers/AuthProvider'
import { PublicLanding } from '@/pages/PublicLanding'
import { LoginPage } from '@/pages/Login'
import { RegisterPage } from '@/pages/Register'
import { ProtectedRoute } from './ProtectedRoute'
import { AdminDashboard } from '@/pages/AdminDashboard'

export const AppRoutes = () => (
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLanding />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
)

