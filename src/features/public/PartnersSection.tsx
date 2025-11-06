import { motion } from 'framer-motion'

import { Section } from '@/components/ui/Section'
import type { Partner } from '@/types/content'

type PartnersSectionProps = {
  partners: Partner[]
}

export const PartnersSection = ({ partners }: PartnersSectionProps) => (
  <Section
    eyebrow="Donde se encuentra Brighttale"
    title="Disponibilidad en plataformas líderes"
    description="Nuestros títulos se integran en los ecosistemas favoritos de tus lectores, con enlaces directos a compra para acelerar conversiones."
  >
    <div className="grid gap-8 md:grid-cols-4">
      {partners.map((partner, index) => (
        <motion.a
          key={partner.id}
          href={partner.url}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
          className="group flex h-28 items-center justify-center rounded-3xl border border-white/10 bg-white/5 backdrop-blur transition hover:border-white/40"
        >
          <img
            src={partner.logo}
            alt={partner.name}
            loading="lazy"
            className="h-10 w-28 object-contain opacity-80 transition group-hover:opacity-100"
          />
        </motion.a>
      ))}
    </div>
  </Section>
)

