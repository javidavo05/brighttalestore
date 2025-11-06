import { useEffect, useState, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/Button'
import type { Testimonial } from '@/types/content'
import type { WithId } from '@/services/contentService'

type TestimonialPayload = Omit<Testimonial, 'id'>

type TestimonialsManagerProps = {
  testimonials: WithId<Testimonial>[]
  onCreate: (payload: TestimonialPayload) => Promise<void>
  onUpdate: (id: string, payload: Partial<TestimonialPayload>) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export const TestimonialsManager = ({ testimonials, onCreate, onUpdate, onDelete }: TestimonialsManagerProps) => {
  const [editingId, setEditingId] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<TestimonialPayload>({
    defaultValues: { quote: '', customer: '', title: '' },
  })

  useEffect(() => {
    if (editingId) {
      const testimonial = testimonials.find((item) => item.id === editingId)
      if (testimonial) {
        reset({ quote: testimonial.quote, customer: testimonial.customer, title: testimonial.title })
      }
    } else {
      reset({ quote: '', customer: '', title: '' })
    }
  }, [editingId, testimonials, reset])

  const submit = handleSubmit(async (values) => {
    if (editingId) {
      await onUpdate(editingId, values)
    } else {
      await onCreate(values)
    }
    setEditingId(null)
    reset({ quote: '', customer: '', title: '' })
  })

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Testimonio">
          <textarea className={`${inputClasses} h-28`} {...register('quote')} placeholder="Brighttale nos ayudó..." />
        </Field>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Cliente">
            <input className={inputClasses} {...register('customer')} placeholder="María Ávila" />
          </Field>
          <Field label="Cargo">
            <input className={inputClasses} {...register('title')} placeholder="Chief Learning Officer" />
          </Field>
        </div>
        <div className="flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {editingId ? 'Actualizar testimonio' : 'Agregar testimonio'}
          </Button>
          {editingId && (
            <Button type="button" intent="ghost" onClick={() => setEditingId(null)}>
              Cancelar edición
            </Button>
          )}
        </div>
      </form>

      <div className="space-y-4">
        {testimonials.map((testimonial) => (
          <blockquote key={testimonial.id} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white/70">
            <p className="text-lg text-white/80">“{testimonial.quote}”</p>
            <footer className="mt-4 text-xs uppercase tracking-[0.3em] text-white/40">
              <p>{testimonial.customer}</p>
              <p>{testimonial.title}</p>
            </footer>
            <div className="mt-4 flex gap-3">
              <Button intent="ghost" size="sm" onClick={() => setEditingId(testimonial.id)}>
                Editar
              </Button>
              <Button intent="ghost" size="sm" onClick={() => onDelete(testimonial.id)}>
                Eliminar
              </Button>
            </div>
          </blockquote>
        ))}
        {testimonials.length === 0 && <p className="text-sm text-white/40">No hay testimonios registrados.</p>}
      </div>
    </div>
  )
}

const inputClasses = 'w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none'

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="block space-y-2">
    <span className="text-xs uppercase tracking-[0.3em] text-white/40">{label}</span>
    {children}
  </label>
)
