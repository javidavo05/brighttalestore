import { useEffect, useState, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/Button'
import type { Partner } from '@/types/content'
import type { WithId } from '@/services/contentService'

type PartnerPayload = Omit<Partner, 'id'>

type PartnersManagerProps = {
  partners: WithId<Partner>[]
  onCreate: (payload: PartnerPayload) => Promise<void>
  onUpdate: (id: string, payload: Partial<PartnerPayload>) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export const PartnersManager = ({ partners, onCreate, onUpdate, onDelete }: PartnersManagerProps) => {
  const [editingId, setEditingId] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<PartnerPayload>({ defaultValues: { name: '', logo: '', url: '' } })

  useEffect(() => {
    if (editingId) {
      const partner = partners.find((item) => item.id === editingId)
      if (partner) {
        reset({ name: partner.name, logo: partner.logo, url: partner.url })
      }
    } else {
      reset({ name: '', logo: '', url: '' })
    }
  }, [editingId, partners, reset])

  const submit = handleSubmit(async (values) => {
    if (editingId) {
      await onUpdate(editingId, values)
    } else {
      await onCreate(values)
    }
    setEditingId(null)
    reset({ name: '', logo: '', url: '' })
  })

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="grid gap-4 md:grid-cols-3">
        <Field label="Nombre">
          <input className={inputClasses} {...register('name')} placeholder="Amazon Kindle" />
        </Field>
        <Field label="Logo (URL)">
          <input className={inputClasses} {...register('logo')} placeholder="https://.../logo.svg" />
        </Field>
        <Field label="Sitio">
          <input className={inputClasses} {...register('url')} placeholder="https://amazon.com" />
        </Field>
        <div className="md:col-span-3 flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {editingId ? 'Actualizar partner' : 'Agregar partner'}
          </Button>
          {editingId && (
            <Button type="button" intent="ghost" onClick={() => setEditingId(null)}>
              Cancelar edición
            </Button>
          )}
        </div>
      </form>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {partners.map((partner) => (
          <div key={partner.id} className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-4">
              <img src={partner.logo} alt={partner.name} className="h-10 w-24 object-contain" />
              <div>
                <p className="font-display text-lg text-white">{partner.name}</p>
                <a href={partner.url} target="_blank" rel="noreferrer" className="text-xs text-white/60 underline">
                  {partner.url}
                </a>
              </div>
            </div>
            <div className="flex gap-2">
              <Button intent="ghost" size="sm" onClick={() => setEditingId(partner.id)}>
                Editar
              </Button>
              <Button intent="ghost" size="sm" onClick={() => onDelete(partner.id)}>
                Eliminar
              </Button>
            </div>
          </div>
        ))}
        {partners.length === 0 && <p className="text-sm text-white/40">No hay plataformas registradas.</p>}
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
