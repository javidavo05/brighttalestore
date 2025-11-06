import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'

import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/Logo'
import { useAuth } from '@/providers/AuthContext'

const registerSchema = z
  .object({
    displayName: z.string().min(3, { message: 'Ingresa tu nombre completo' }),
    email: z.string().email({ message: 'Correo inválido' }),
    password: z.string().min(8, { message: 'La contraseña debe tener 8 caracteres o más' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Las contraseñas no coinciden',
  })

type RegisterForm = z.infer<typeof registerSchema>

export const RegisterPage = () => {
  const navigate = useNavigate()
  const { register: registerUser, user, loading, error } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { displayName: '', email: '', password: '', confirmPassword: '' },
  })

  useEffect(() => {
    if (user) {
      navigate('/admin', { replace: true })
    }
  }, [user, navigate])

  const onSubmit = handleSubmit(async (values) => {
    await registerUser(values.email, values.password, values.displayName)
  })

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 text-white">
      <div className="w-full max-w-lg space-y-10 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
        <Logo />
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">Solicitar acceso</p>
          <h1 className="mt-4 font-display text-3xl text-white">Crear cuenta administrativa</h1>
          <p className="mt-2 text-sm text-white/60">
            Solo el equipo autorizado puede crear nuevos accesos. Una vez registrado, un administrador confirmará tu rol.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.3em] text-white/40" htmlFor="displayName">
              Nombre completo
            </label>
            <input
              id="displayName"
              className="w-full rounded-full border border-white/10 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none"
              placeholder="Andrea Lozano"
              {...register('displayName')}
            />
            {errors.displayName && <p className="text-xs text-red-400">{errors.displayName.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.3em] text-white/40" htmlFor="email">
              Correo corporativo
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

          <div className="grid gap-4 md:grid-cols-2">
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

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.3em] text-white/40" htmlFor="confirmPassword">
                Confirmar
              </label>
              <input
                id="confirmPassword"
                type="password"
                className="w-full rounded-full border border-white/10 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none"
                placeholder="••••••••"
                {...register('confirmPassword')}
              />
              {errors.confirmPassword && <p className="text-xs text-red-400">{errors.confirmPassword.message}</p>}
            </div>
          </div>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            Enviar solicitud
          </Button>
        </form>

        <p className="text-xs text-white/40">
          ¿Ya tienes una cuenta? <Link to="/login" className="text-white/70 underline">Iniciar sesión</Link>
        </p>
      </div>
    </div>
  )
}

