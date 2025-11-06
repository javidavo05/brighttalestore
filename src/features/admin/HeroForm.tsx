import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { Button } from '@/components/ui/Button'
import type { HeroContent } from '@/types/content'

const heroSchema = z.object({
  eyebrow: z.string().min(2),
  title: z.string().min(4),
  subtitle: z.string().min(10),
  primaryLabel: z.string().min(2),
  primaryUrl: z.string().url(),
  secondaryLabel: z.string().optional(),
  secondaryUrl: z.string().url().optional(),
  backgroundVideo: z.string().url().optional(),
})

type HeroFormValues = z.infer<typeof heroSchema>

type HeroFormProps = {
  hero: HeroContent | null
  onSubmit: (hero: HeroContent) => Promise<void>
}

export const HeroForm = ({ hero, onSubmit }: HeroFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<HeroFormValues>({
    resolver: zodResolver(heroSchema),
    defaultValues: {
      eyebrow: hero?.eyebrow ?? '',
      title: hero?.title ?? '',
      subtitle: hero?.subtitle ?? '',
      primaryLabel: hero?.primaryCta.label ?? '',
      primaryUrl: hero?.primaryCta.url ?? '',
      secondaryLabel: hero?.secondaryCta?.label ?? '',
      secondaryUrl: hero?.secondaryCta?.url ?? '',
      backgroundVideo: hero?.backgroundVideo ?? '',
    },
  })

  useEffect(() => {
    reset({
      eyebrow: hero?.eyebrow ?? '',
      title: hero?.title ?? '',
      subtitle: hero?.subtitle ?? '',
      primaryLabel: hero?.primaryCta.label ?? '',
      primaryUrl: hero?.primaryCta.url ?? '',
      secondaryLabel: hero?.secondaryCta?.label ?? '',
      secondaryUrl: hero?.secondaryCta?.url ?? '',
      backgroundVideo: hero?.backgroundVideo ?? '',
    })
  }, [hero, reset])

  const submit = handleSubmit(async (values) => {
    const payload: HeroContent = {
      eyebrow: values.eyebrow,
      title: values.title,
      subtitle: values.subtitle,
      primaryCta: {
        label: values.primaryLabel,
        url: values.primaryUrl,
      },
      secondaryCta:
        values.secondaryLabel && values.secondaryUrl
          ? { label: values.secondaryLabel, url: values.secondaryUrl }
          : undefined,
      backgroundVideo: values.backgroundVideo || undefined,
    }

    await onSubmit(payload)
  })

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Etiqueta superior" error={errors.eyebrow?.message}>
          <input className={inputClasses} {...register('eyebrow')} placeholder="Beyond the Page" />
        </Field>
        <Field label="Video de fondo (URL)" error={errors.backgroundVideo?.message}>
          <input className={inputClasses} {...register('backgroundVideo')} placeholder="https://.../video.mp4" />
        </Field>
      </div>
      <Field label="Título" error={errors.title?.message}>
        <input className={inputClasses} {...register('title')} placeholder="Libros digitales..." />
      </Field>
      <Field label="Subtítulo" error={errors.subtitle?.message}>
        <textarea className={`${inputClasses} h-24`} {...register('subtitle')} placeholder="Brighttale conecta..." />
      </Field>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="CTA principal - texto" error={errors.primaryLabel?.message}>
          <input className={inputClasses} {...register('primaryLabel')} placeholder="Explorar catálogo" />
        </Field>
        <Field label="CTA principal - enlace" error={errors.primaryUrl?.message}>
          <input className={inputClasses} {...register('primaryUrl')} placeholder="https://..." />
        </Field>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="CTA secundaria - texto" error={errors.secondaryLabel?.message}>
          <input className={inputClasses} {...register('secondaryLabel')} placeholder="Conoce nuestra historia" />
        </Field>
        <Field label="CTA secundaria - enlace" error={errors.secondaryUrl?.message}>
          <input className={inputClasses} {...register('secondaryUrl')} placeholder="https://..." />
        </Field>
      </div>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        Guardar hero
      </Button>
    </form>
  )
}

const inputClasses = 'w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none'

const Field = ({ label, children, error }: { label: string; children: ReactNode; error?: string }) => (
  <label className="block space-y-2">
    <span className="text-xs uppercase tracking-[0.3em] text-white/40">{label}</span>
    {children}
    {error && <span className="block text-xs text-red-400">{error}</span>}
  </label>
)
