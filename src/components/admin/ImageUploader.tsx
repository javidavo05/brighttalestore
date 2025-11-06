import { useRef, useState, type ChangeEvent } from 'react'

import { deleteFile, uploadFile } from '@/firebase'
import { Button } from '@/components/ui/Button'

type ImageValue = {
  url?: string
  path?: string
}

type ImageUploaderProps = {
  label: string
  value?: ImageValue
  storagePath: string
  onChange: (value: ImageValue) => void
}

export const ImageUploader = ({ label, value, storagePath, onChange }: ImageUploaderProps) => {
  const currentUrl = value?.url
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError(null)
    try {
      const filePath = `${storagePath}/${Date.now()}_${file.name}`
      const result = await uploadFile(filePath, file)
      onChange(result)
    } catch (err) {
      console.error(err)
      setError('No se pudo cargar la imagen. Intenta nuevamente.')
    } finally {
      setUploading(false)
    }
  }

  const handleRemove = async () => {
    if (!value?.url) return
    setUploading(true)
    setError(null)
    try {
      const directPath = value.path
      if (directPath) {
        await deleteFile(directPath)
      } else {
        const url = new URL(value.url)
        const match = url.pathname.match(/\/o\/(.+)/)
        const encodedPath = match?.[1]
        if (encodedPath) {
          const path = decodeURIComponent(encodedPath)
          await deleteFile(path)
        }
      }
      onChange({ url: undefined, path: undefined })
    } catch (err) {
      console.error(err)
      setError('No se pudo eliminar la imagen.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">{label}</p>
        <div className="flex gap-2">
          <Button type="button" intent="ghost" size="sm" onClick={() => inputRef.current?.click()} disabled={uploading}>
            {currentUrl ? 'Reemplazar' : 'Subir imagen'}
          </Button>
          {currentUrl && (
            <Button type="button" intent="ghost" size="sm" onClick={handleRemove} disabled={uploading}>
              Quitar
            </Button>
          )}
        </div>
      </div>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
      {currentUrl ? (
        <img src={currentUrl} alt={label} className="h-48 w-full rounded-3xl border border-white/10 object-cover" />
      ) : (
        <div className="flex h-48 w-full items-center justify-center rounded-3xl border border-dashed border-white/20 text-sm text-white/40">
          Sin imagen seleccionada
        </div>
      )}
      {uploading && <p className="text-xs text-white/50">Subiendo imagen…</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}
