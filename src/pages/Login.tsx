import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'

import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/Logo'
import { useAuth } from '@/providers/AuthContext'

const loginSchema = z.object({
  email: z.string().email({ message: 'Ingresa un correo válido' }),
  password: z.string().min(6, { message: 'La contraseña debe tener al menos 6 caracteres' }),
})

type LoginForm = z.infer<typeof loginSchema>

export const LoginPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { signIn, signInWithGoogleProvider, user, loading, error } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const redirectPath = (location.state as { from?: string } | null)?.from ?? '/admin'

  useEffect(() => {
    if (user) {
      navigate(redirectPath, { replace: true })
    }
  }, [user, navigate, redirectPath])

  const onSubmit = handleSubmit(async (values) => {
    await signIn(values.email, values.password)
  })

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 text-white">
      <div className="w-full max-w-md space-y-10 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
        <Logo />
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">Equipo Brighttale</p>
          <h1 className="mt-4 font-display text-3xl text-white">Acceso a panel administrativo</h1>
          <p className="mt-2 text-sm text-white/60">
            Ingresa tus credenciales para gestionar colecciones, títulos y cursos.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.3em] text-white/40" htmlFor="email">
              Correo
            </label>
            <input
              id="email"
              type="email"
              className="w-full rounded-full border border-white/10 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none"
              placeholder="equipo@brighttale.store"
              {...register('email')}
            />
            {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.3em] text-white/40" htmlFor="password">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              className="w-full rounded-full border border-white/10 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none"
              placeholder="••••••••"
              {...register('password')}
            />
            {errors.password && <p className="text-xs text-red-400">{errors.password.message}</p>}
          </div>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            Ingresar
          </Button>
        </form>

        <div className="space-y-4">
          <Button type="button" intent="ghost" className="w-full" disabled={loading} onClick={() => signInWithGoogleProvider()}>
            Continuar con Google Workspace
          </Button>
          <p className="text-xs text-white/40">
            ¿No tienes acceso? <Link to="/register" className="text-white/70 underline">Solicitar invitación</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

