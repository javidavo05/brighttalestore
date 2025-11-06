import { Tab } from '@headlessui/react'
import { useMemo } from 'react'

import { Button } from '@/components/ui/Button'
import { FullScreenLoader } from '@/components/FullScreenLoader'
import { useAuth } from '@/providers/AuthContext'
import { HeroForm } from '@/features/admin/HeroForm'
import { CTAForm } from '@/features/admin/CTAForm'
import { CategoryManager } from '@/features/admin/CategoryManager'
import { CatalogManager } from '@/features/admin/CatalogManager'
import { TestimonialsManager } from '@/features/admin/TestimonialsManager'
import { PartnersManager } from '@/features/admin/PartnersManager'
import { useAdminContent } from '@/hooks/useAdminContent'
import { PublicLanding } from '@/pages/PublicLanding'
import type { LandingSettings } from '@/types/content'

export const AdminDashboard = () => {
  const { signOut, user } = useAuth()
  const {
    loading,
    error,
    content,
    landingSettings,
    landingContent,
    saveLanding,
    addCategory,
    updateCategory,
    removeCategory,
    addCatalogItem,
    updateCatalogItem,
    removeCatalogItem,
    addTestimonial,
    updateTestimonial,
    removeTestimonial,
    addPartner,
    updatePartner,
    removePartner,
  } = useAdminContent()

  const hero = landingSettings?.hero ?? null
  const cta = landingSettings?.cta ?? null

  const hasPreviewData = useMemo(() => Boolean(landingContent), [landingContent])

  const updateHero = async (heroContent: LandingSettings['hero']) => {
    if (!landingSettings) return
    await saveLanding({ hero: heroContent, cta: landingSettings.cta })
  }

  const updateCTA = async (ctaContent: LandingSettings['cta']) => {
    if (!landingSettings) return
    await saveLanding({ hero: landingSettings.hero, cta: ctaContent })
  }

  if (loading && !landingSettings) {
    return <FullScreenLoader message="Cargando panel Brighttale" />
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-white/10">
        <div className="container mx-auto flex items-center justify-between px-6 py-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Panel Brighttale</p>
            <h1 className="mt-1 font-display text-2xl">Gestión de contenido</h1>
          </div>
          <div className="flex items-center gap-4 text-sm text-white/60">
            <span>{user?.email}</span>
            <Button intent="ghost" size="sm" onClick={() => signOut()}>
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-6 py-16">
        {error && <p className="mb-6 rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">{error}</p>}
        <Tab.Group>
          <Tab.List className="flex flex-wrap gap-3 rounded-3xl border border-white/10 bg-white/5 p-2 text-sm text-white/60">
            {tabs.map((tab) => (
              <Tab
                key={tab.value}
                className={({ selected }) =>
                  `rounded-2xl px-4 py-2 transition ${selected ? 'bg-white text-zinc-950' : 'bg-transparent hover:bg-white/10'}`
                }
              >
                {tab.label}
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels className="mt-10 space-y-10">
            <Tab.Panel className="space-y-12">
              <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h2 className="font-display text-2xl text-white">Hero principal</h2>
                <p className="mt-2 text-sm text-white/60">Actualiza mensajes, CTAs y video de fondo.</p>
                {hero ? <HeroForm hero={hero} onSubmit={updateHero} /> : <p className="mt-4 text-sm text-white/40">Configura el hero para comenzar.</p>}
              </section>
              <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h2 className="font-display text-2xl text-white">CTA final</h2>
                <p className="mt-2 text-sm text-white/60">Personaliza el cierre y los servicios destacados.</p>
                {cta ? <CTAForm cta={cta} onSubmit={updateCTA} /> : <p className="mt-4 text-sm text-white/40">Agrega contenido CTA para completar la página.</p>}
              </section>
            </Tab.Panel>
            <Tab.Panel className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h2 className="font-display text-2xl text-white">Categorías</h2>
              <p className="mt-2 text-sm text-white/60">Define las colecciones disponibles en el catálogo.</p>
              <CategoryManager
                categories={content.categories}
                onCreate={addCategory}
                onUpdate={updateCategory}
                onDelete={removeCategory}
              />
            </Tab.Panel>
            <Tab.Panel className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h2 className="font-display text-2xl text-white">Contenido destacado</h2>
              <p className="mt-2 text-sm text-white/60">Gestiona libros, audiolibros y cursos que se mostrarán en la página pública.</p>
              {content.categories.length === 0 ? (
                <p className="mt-4 text-sm text-white/40">Crea una categoría antes de registrar contenido destacado.</p>
              ) : (
                <CatalogManager
                  items={content.catalog}
                  categories={content.categories}
                  onCreate={addCatalogItem}
                  onUpdate={updateCatalogItem}
                  onDelete={removeCatalogItem}
                />
              )}
            </Tab.Panel>
            <Tab.Panel className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h2 className="font-display text-2xl text-white">Testimonios</h2>
              <p className="mt-2 text-sm text-white/60">Refuerza la credibilidad con historias reales de clientes.</p>
              <TestimonialsManager
                testimonials={content.testimonials}
                onCreate={addTestimonial}
                onUpdate={updateTestimonial}
                onDelete={removeTestimonial}
              />
            </Tab.Panel>
            <Tab.Panel className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h2 className="font-display text-2xl text-white">Partners</h2>
              <p className="mt-2 text-sm text-white/60">Actualiza los marketplaces donde se comercializa el contenido.</p>
              <PartnersManager
                partners={content.partners}
                onCreate={addPartner}
                onUpdate={updatePartner}
                onDelete={removePartner}
              />
            </Tab.Panel>
            <Tab.Panel className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <h2 className="px-4 pt-4 font-display text-2xl text-white">Preview en vivo</h2>
              <p className="px-4 text-sm text-white/60">Visualiza la versión pública con los cambios guardados.</p>
              <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
                {hasPreviewData && landingContent ? (
                  <PublicLanding content={landingContent} />
                ) : (
                  <div className="flex h-64 items-center justify-center text-white/40">Agrega contenido para ver la vista previa</div>
                )}
              </div>
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </main>
    </div>
  )
}

const tabs = [
  { value: 'hero', label: 'Hero & CTA' },
  { value: 'categories', label: 'Categorías' },
  { value: 'catalog', label: 'Contenido' },
  { value: 'testimonials', label: 'Testimonios' },
  { value: 'partners', label: 'Partners' },
  { value: 'preview', label: 'Preview' },
]

