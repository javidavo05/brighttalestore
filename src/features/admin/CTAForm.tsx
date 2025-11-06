import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, type ReactNode } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import { z } from 'zod'

import { Button } from '@/components/ui/Button'
import type { CTAContent } from '@/types/content'

const ctaSchema = z.object({
  eyebrow: z.string().min(2),
  title: z.string().min(4),
  description: z.string().min(10),
  primaryLabel: z.string().min(2),
  primaryUrl: z.string().min(2),
  secondaryLabel: z.string().optional(),
  secondaryUrl: z.string().optional(),
  services: z
    .array(
      z.object({
        value: z.string().min(2, { message: 'El servicio debe tener al menos 2 caracteres' }),
      }),
    )
    .min(1, { message: 'Agrega al menos un servicio destacado' }),
})

type CtaFormValues = z.infer<typeof ctaSchema>

type CTAFormProps = {
  cta: CTAContent | null
  onSubmit: (cta: CTAContent) => Promise<void>
}

export const CTAForm = ({ cta, onSubmit }: CTAFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CtaFormValues>({
    resolver: zodResolver(ctaSchema),
    defaultValues: {
      eyebrow: cta?.eyebrow ?? '',
      title: cta?.title ?? '',
      description: cta?.description ?? '',
      primaryLabel: cta?.primaryCta.label ?? '',
      primaryUrl: cta?.primaryCta.url ?? '',
      secondaryLabel: cta?.secondaryCta?.label ?? '',
      secondaryUrl: cta?.secondaryCta?.url ?? '',
      services: cta?.services?.map((service) => ({ value: service })) ?? [{ value: '' }],
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'services' })

  useEffect(() => {
    reset({
      eyebrow: cta?.eyebrow ?? '',
      title: cta?.title ?? '',
      description: cta?.description ?? '',
      primaryLabel: cta?.primaryCta.label ?? '',
      primaryUrl: cta?.primaryCta.url ?? '',
      secondaryLabel: cta?.secondaryCta?.label ?? '',
      secondaryUrl: cta?.secondaryCta?.url ?? '',
      services: cta?.services?.map((service) => ({ value: service })) ?? [{ value: '' }],
    })
  }, [cta, reset])

  const submit = handleSubmit(async (values) => {
    const payload: CTAContent = {
      eyebrow: values.eyebrow,
      title: values.title,
      description: values.description,
      primaryCta: { label: values.primaryLabel, url: values.primaryUrl },
      secondaryCta:
        values.secondaryLabel && values.secondaryUrl
          ? { label: values.secondaryLabel, url: values.secondaryUrl }
          : undefined,
      services: values.services.map((service) => service.value).filter(Boolean),
    }

    await onSubmit(payload)
  })

  return (
    <form onSubmit={submit} className="space-y-6">
      <Field label="Etiqueta superior" error={errors.eyebrow?.message}>
        <input className={inputClasses} {...register('eyebrow')} placeholder="Impulsa tu catálogo" />
      </Field>
      <Field label="Título" error={errors.title?.message}>
        <input className={inputClasses} {...register('title')} placeholder="¿Listo para lanzar...?" />
      </Field>
      <Field label="Descripción" error={errors.description?.message}>
        <textarea className={`${inputClasses} h-24`} {...register('description')} placeholder="Creamos estrategias..." />
      </Field>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="CTA principal - texto" error={errors.primaryLabel?.message}>
          <input className={inputClasses} {...register('primaryLabel')} placeholder="Agenda una demo" />
        </Field>
        <Field label="CTA principal - enlace" error={errors.primaryUrl?.message}>
          <input className={inputClasses} {...register('primaryUrl')} placeholder="mailto:hola@brighttale.store" />
        </Field>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="CTA secundaria - texto" error={errors.secondaryLabel?.message}>
          <input className={inputClasses} {...register('secondaryLabel')} placeholder="Calendario ejecutivo" />
        </Field>
        <Field label="CTA secundaria - enlace" error={errors.secondaryUrl?.message}>
          <input className={inputClasses} {...register('secondaryUrl')} placeholder="https://cal.com" />
        </Field>
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">Servicios destacados</p>
        <div className="space-y-3">
          {fields.map((field, index) => (
            <div key={field.id} className="flex items-center gap-3">
              <input
                className={`${inputClasses} flex-1`}
                {...register(`services.${index}.value`)}
                placeholder="Producción editorial end-to-end"
              />
              <Button
                type="button"
                size="sm"
                intent="ghost"
                onClick={() => remove(index)}
                disabled={fields.length === 1}
              >
                Quitar
              </Button>
              {errors.services?.[index]?.value?.message && (
                <span className="text-xs text-red-400">{errors.services[index]?.value?.message}</span>
              )}
            </div>
          ))}
        </div>
        <Button type="button" intent="ghost" size="sm" onClick={() => append({ value: '' })}>
          Agregar servicio
        </Button>
      </div>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        Guardar CTA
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
