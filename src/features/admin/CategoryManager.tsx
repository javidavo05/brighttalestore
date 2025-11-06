import { useEffect, useState, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/Button'
import type { Category } from '@/types/content'
import type { WithId } from '@/services/contentService'

type CategoryFormValues = Omit<Category, 'id'>

type CategoryManagerProps = {
  categories: WithId<Category>[]
  onCreate: (payload: CategoryFormValues) => Promise<void>
  onUpdate: (id: string, payload: Partial<CategoryFormValues>) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export const CategoryManager = ({ categories, onCreate, onUpdate, onDelete }: CategoryManagerProps) => {
  const [editingId, setEditingId] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<CategoryFormValues>({
    defaultValues: { name: '', description: '', audience: '' },
  })

  useEffect(() => {
    if (editingId) {
      const category = categories.find((item) => item.id === editingId)
      if (category) {
        reset({ name: category.name, description: category.description, audience: category.audience })
      }
    } else {
      reset({ name: '', description: '', audience: '' })
    }
  }, [editingId, categories, reset])

  const submit = handleSubmit(async (values) => {
    if (editingId) {
      await onUpdate(editingId, values)
    } else {
      await onCreate(values)
    }
    setEditingId(null)
    reset({ name: '', description: '', audience: '' })
  })

  return (
    <div className="space-y-8">
      <form onSubmit={submit} className="space-y-5">
        <div className="grid gap-5 md:grid-cols-3">
          <Field label="Nombre">
            <input className={inputClasses} {...register('name', { required: true })} placeholder="Historias para niños" />
          </Field>
          <Field label="Audiencia">
            <input className={inputClasses} {...register('audience')} placeholder="Familias, escuelas" />
          </Field>
          <Field label="Descripción">
            <input className={inputClasses} {...register('description')} placeholder="Narrativas interactivas..." />
          </Field>
        </div>
        <div className="flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {editingId ? 'Actualizar categoría' : 'Crear categoría'}
          </Button>
          {editingId && (
            <Button type="button" intent="ghost" onClick={() => setEditingId(null)}>
              Cancelar edición
            </Button>
          )}
        </div>
      </form>

      <div className="space-y-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">{category.audience}</p>
              <h3 className="mt-1 font-display text-xl text-white">{category.name}</h3>
              <p className="mt-2 max-w-xl text-white/60">{category.description}</p>
            </div>
            <div className="flex gap-3">
              <Button intent="ghost" size="sm" onClick={() => setEditingId(category.id)}>
                Editar
              </Button>
              <Button intent="ghost" size="sm" onClick={() => onDelete(category.id)}>
                Eliminar
              </Button>
            </div>
          </div>
        ))}
        {categories.length === 0 && <p className="text-sm text-white/40">No hay categorías registradas.</p>}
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
