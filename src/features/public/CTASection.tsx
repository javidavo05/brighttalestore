import { motion } from 'framer-motion'

import type { CTAContent } from '@/types/content'
import { Button } from '@/components/ui/Button'

type CTASectionProps = {
  content: CTAContent
}

export const CTASection = ({ content }: CTASectionProps) => (
  <section id="contacto" className="relative overflow-hidden py-24">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_rgba(0,229,255,0.14),_transparent_60%)]" />
    <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="max-w-2xl"
      >
        <p className="text-xs uppercase tracking-[0.35em] text-white/50">{content.eyebrow}</p>
        <h2 className="mt-6 font-display text-4xl text-white sm:text-5xl">{content.title}</h2>
        <p className="mt-4 text-lg text-white/70">{content.description}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <a href={content.primaryCta.url}>{content.primaryCta.label}</a>
          </Button>
          {content.secondaryCta && (
            <Button asChild intent="ghost" size="lg">
              <a href={content.secondaryCta.url} target="_blank" rel="noreferrer">
                {content.secondaryCta.label}
              </a>
            </Button>
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        className="rounded-4xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_90px_-50px_rgba(0,0,0,0.65)] backdrop-blur"
      >
        <div className="space-y-6">
          {content.services.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-white/40">Servicios destacados</p>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                {content.services.map((service) => (
                  <li key={service}>• {service}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-3xl border border-white/10 bg-black/40 p-6 text-xs uppercase tracking-[0.3em] text-white/40">
            <p>Agenda tu sesión estratégica con Brighttale Advisors</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
)

