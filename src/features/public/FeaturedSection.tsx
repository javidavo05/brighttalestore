import { motion } from 'framer-motion'
import { useMemo } from 'react'

import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import type { CatalogItem, Category } from '@/types/content'

type FeaturedSectionProps = {
  items: CatalogItem[]
  categories: Category[]
}

export const FeaturedSection = ({ items, categories }: FeaturedSectionProps) => {
  const categoryById = useMemo(() => Object.fromEntries(categories.map((category) => [category.id, category.name])), [
    categories,
  ])

  return (
    <Section
      id="destacados"
      eyebrow="Editorial Brighttale"
      title="Historias y metodologías para desplegar creatividad, empatía y foco."
      description="Destacamos lanzamientos y best-sellers con herramientas listas para implementar. Todo el contenido está disponible en las principales plataformas de venta."
      background="muted"
    >
      <div className="grid gap-10 lg:grid-cols-2">
        {items.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: index * 0.1, duration: 0.7, ease: 'easeOut' }}
            className="group relative overflow-hidden rounded-4xl border border-white/10 bg-white/5 shadow-[0_25px_120px_-60px_rgba(0,0,0,0.65)] backdrop-blur"
          >
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.15),_transparent_65%)] opacity-0 transition group-hover:opacity-100" />
            <div className="grid gap-8 p-8 lg:grid-cols-[280px_1fr] lg:gap-12">
              <div className="relative overflow-hidden rounded-3xl border border-white/10">
                <img src={item.coverImage} alt={item.title} className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent" />
                <div className="absolute bottom-4 left-4 flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-white/70">
                  <span>{categoryById[item.categoryId]}</span>
                  <span>{item.format}</span>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-6">
                <header>
                  <h3 className="font-display text-3xl text-white">{item.title}</h3>
                  <p className="mt-3 text-sm text-white/60">Por {item.authors.join(', ')}</p>
                </header>
                <p className="text-sm text-white/70">{item.summary}</p>
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/50">
                  {item.duration && <span>{item.duration}</span>}
                  {item.ageRange && <span>{item.ageRange}</span>}
                </div>
                <div className="flex flex-wrap gap-3">
                  {item.externalLinks.map((link) => (
                    <Button key={link.url} intent="ghost" size="sm" asChild>
                      <a href={link.url} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

