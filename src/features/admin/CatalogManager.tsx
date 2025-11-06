import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState, type ReactNode } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import { z } from 'zod'

import { Button } from '@/components/ui/Button'
import { ImageUploader } from '@/components/admin/ImageUploader'
import type { CatalogItem, Category } from '@/types/content'
import type { WithId } from '@/services/contentService'

const catalogSchema = z.object({
  title: z.string().min(3),
  categoryId: z.string().min(1),
  format: z.enum(['ebook', 'audiobook', 'course']),
  summary: z.string().min(10),
  authors: z.string().min(2),
  duration: z.string().optional(),
  ageRange: z.string().optional(),
  coverImage: z.string().url(),
  coverImagePath: z.string().optional(),
  externalLinks: z.array(
    z.object({
      label: z.string().min(2),
      url: z.string().url(),
    }),
  ).min(1, { message: 'Agrega al menos un enlace externo' }),
})

type CatalogFormValues = z.infer<typeof catalogSchema>

type CatalogManagerProps = {
  items: WithId<CatalogItem>[]
  categories: WithId<Category>[]
  onCreate: (payload: Omit<CatalogItem, 'id'>) => Promise<void>
  onUpdate: (id: string, payload: Partial<Omit<CatalogItem, 'id'>>) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export const CatalogManager = ({ items, categories, onCreate, onUpdate, onDelete }: CatalogManagerProps) => {
  const [editingId, setEditingId] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CatalogFormValues>({
    resolver: zodResolver(catalogSchema),
    defaultValues: {
      title: '',
      categoryId: categories[0]?.id ?? '',
      format: 'ebook',
      summary: '',
      authors: '',
      duration: '',
      ageRange: '',
      coverImage: '',
      coverImagePath: '',
      externalLinks: [{ label: 'Amazon', url: 'https://amazon.com' }],
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'externalLinks' })

  useEffect(() => {
    if (editingId) {
      const item = items.find((catalogItem) => catalogItem.id === editingId)
      if (item) {
        reset({
          title: item.title,
          categoryId: item.categoryId,
          format: item.format,
          summary: item.summary,
          authors: item.authors.join(', '),
          duration: item.duration ?? '',
          ageRange: item.ageRange ?? '',
          coverImage: item.coverImage,
          coverImagePath: item.coverImagePath ?? '',
          externalLinks: item.externalLinks,
        })
      }
    } else {
      reset({
        title: '',
        categoryId: categories[0]?.id ?? '',
        format: 'ebook',
        summary: '',
        authors: '',
        duration: '',
        ageRange: '',
        coverImage: '',
        coverImagePath: '',
        externalLinks: [{ label: 'Amazon', url: 'https://amazon.com' }],
      })
    }
  }, [editingId, items, categories, reset])

  const submit = handleSubmit(async (values) => {
    const payload: Omit<CatalogItem, 'id'> = {
      title: values.title,
      categoryId: values.categoryId,
      format: values.format,
      summary: values.summary,
      coverImage: values.coverImage,
      coverImagePath: values.coverImagePath || undefined,
      authors: values.authors.split(',').map((author) => author.trim()),
      duration: values.duration || undefined,
      ageRange: values.ageRange || undefined,
      externalLinks: values.externalLinks,
    }

    if (editingId) {
      await onUpdate(editingId, payload)
    } else {
      await onCreate(payload)
    }

    setEditingId(null)
    reset()
  })

  const coverImage = watch('coverImage')
  const coverImagePath = watch('coverImagePath')

  return (
    <div className="space-y-10">
      <form onSubmit={submit} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4">
            <Field label="Título" error={errors.title?.message}>
              <input className={inputClasses} {...register('title')} placeholder="Starseed Journal" />
            </Field>
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Categoría">
                <select className={inputClasses} {...register('categoryId')}>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id} className="bg-zinc-900">
                      {category.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Formato">
                <select className={inputClasses} {...register('format')}>
                  <option value="ebook" className="bg-zinc-900">
                    eBook
                  </option>
                  <option value="audiobook" className="bg-zinc-900">
                    Audiolibro
                  </option>
                  <option value="course" className="bg-zinc-900">
                    Curso
                  </option>
                </select>
              </Field>
              <Field label="Duración">
                <input className={inputClasses} {...register('duration')} placeholder="6 semanas" />
              </Field>
            </div>
            <Field label="Autores" error={errors.authors?.message}>
              <input className={inputClasses} {...register('authors')} placeholder="Lucía Bright, Mateo Salcedo" />
            </Field>
            <Field label="Rango de edad">
              <input className={inputClasses} {...register('ageRange')} placeholder="6 - 10 años" />
            </Field>
            <Field label="Resumen" error={errors.summary?.message}>
              <textarea className={`${inputClasses} h-28`} {...register('summary')} placeholder="Un viaje cósmico..." />
            </Field>
          </div>
          <ImageUploader
            label="Imagen de portada"
            value={{ url: coverImage || undefined, path: coverImagePath || undefined }}
            storagePath={`catalog/${editingId ?? 'new'}`}
            onChange={(value) => {
              setValue('coverImage', value.url ?? '', { shouldDirty: true })
              setValue('coverImagePath', value.path ?? '', { shouldDirty: true })
            }}
          />
        </div>

        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">Enlaces externos</p>
          <div className="space-y-3">
            {fields.map((field, index) => (
              <div key={field.id} className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
                <div>
                  <input
                    className={inputClasses}
                    placeholder="Amazon"
                    {...register(`externalLinks.${index}.label`)}
                  />
                </div>
                <div>
                  <input
                    className={inputClasses}
                    placeholder="https://amazon.com"
                    {...register(`externalLinks.${index}.url`)}
                  />
                </div>
                <Button
                  type="button"
                  intent="ghost"
                  size="sm"
                  onClick={() => remove(index)}
                  disabled={fields.length === 1}
                >
                  Quitar
                </Button>
              </div>
            ))}
          </div>
          <Button type="button" intent="ghost" size="sm" onClick={() => append({ label: '', url: '' })}>
            Agregar enlace
          </Button>
          {errors.externalLinks && <p className="text-xs text-red-400">{errors.externalLinks.message as string}</p>}
        </div>

        <div className="flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {editingId ? 'Actualizar pieza' : 'Agregar pieza'}
          </Button>
          {editingId && (
            <Button type="button" intent="ghost" onClick={() => setEditingId(null)}>
              Cancelar edición
            </Button>
          )}
        </div>
      </form>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex flex-col gap-6 lg:flex-row">
              <img
                src={item.coverImage}
                alt={item.title}
                className="h-40 w-32 rounded-2xl border border-white/10 object-cover"
              />
              <div className="flex-1 space-y-3 text-sm text-white/70">
                <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.3em] text-white/40">
                  <span>{categories.find((cat) => cat.id === item.categoryId)?.name ?? 'Sin categoría'}</span>
                  <span>{item.format}</span>
                </div>
                <h3 className="font-display text-2xl text-white">{item.title}</h3>
                <p>Por {item.authors.join(', ')}</p>
                <p className="text-white/60">{item.summary}</p>
                <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.2em] text-white/40">
                  {item.duration && <span>{item.duration}</span>}
                  {item.ageRange && <span>{item.ageRange}</span>}
                </div>
                <div className="flex flex-wrap gap-3">
                  {item.externalLinks.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="text-xs text-white/70 underline">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <Button intent="ghost" size="sm" onClick={() => setEditingId(item.id)}>
                  Editar
                </Button>
                <Button intent="ghost" size="sm" onClick={() => onDelete(item.id)}>
                  Eliminar
                </Button>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-white/40">No hay contenido destacado aún.</p>}
      </div>
    </div>
  )
}

const inputClasses = 'w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none'

const Field = ({ label, children, error }: { label: string; children: ReactNode; error?: string }) => (
  <label className="block space-y-2">
    <span className="text-xs uppercase tracking-[0.3em] text-white/40">{label}</span>
    {children}
    {error && <span className="text-xs text-red-400">{error}</span>}
  </label>
)
