import { motion, type Variants } from 'framer-motion'

import { Section } from '@/components/ui/Section'
import type { Category } from '@/types/content'

type CategoriesSectionProps = {
  categories: Category[]
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
}

export const CategoriesSection = ({ categories }: CategoriesSectionProps) => (
  <Section
    id="categorias"
    eyebrow="Curaduría exclusiva"
    title="Tres líneas narrativas que evolucionan contigo"
    description="Cada colección es comisariada por nuestro equipo editorial junto a especialistas. Actualizamos semanalmente para que siempre encuentres algo nuevo."
  >
    <div className="grid gap-8 md:grid-cols-3">
      {categories.map((category, index) => (
        <motion.article
          key={category.id}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          custom={index + 1}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-8 transition hover:border-white/25"
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2),_transparent_55%)] opacity-0 transition group-hover:opacity-100" />
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">{category.audience}</p>
          <h3 className="mt-6 font-display text-2xl text-white">{category.name}</h3>
          <p className="mt-3 text-sm text-white/70">{category.description}</p>
          <div className="mt-10 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
            Explorar colección
            <span aria-hidden className="text-sm">→</span>
          </div>
        </motion.article>
      ))}
    </div>
  </Section>
)

