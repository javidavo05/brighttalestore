import { motion } from 'framer-motion'
import type { PropsWithChildren, ReactNode } from 'react'

type SectionProps = PropsWithChildren<{
  id?: string
  eyebrow?: string
  title?: string
  description?: ReactNode
  background?: 'default' | 'muted'
  className?: string
}>

const backgroundMap = {
  default: 'bg-transparent',
  muted: 'bg-zinc-900/40 backdrop-blur-sm',
} satisfies Record<NonNullable<SectionProps['background']>, string>

export const Section = ({ id, eyebrow, title, description, background = 'default', className, children }: SectionProps) => (
  <section id={id} className={`relative overflow-hidden ${backgroundMap[background]} ${className ?? ''}`}>
    <div className="container mx-auto px-6 py-24 lg:px-10">
      {(eyebrow || title || description) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/50">{eyebrow}</p>}
          {title && <h2 className="mt-6 font-display text-4xl tracking-tight text-white sm:text-5xl">{title}</h2>}
          {description && <p className="mt-4 text-lg text-white/70">{description}</p>}
        </motion.div>
      )}
      <div className="mt-16 lg:mt-20">{children}</div>
    </div>
  </section>
)

