import { motion } from 'framer-motion'

import { Section } from '@/components/ui/Section'
import type { Testimonial } from '@/types/content'

type TestimonialsSectionProps = {
  testimonials: Testimonial[]
}

export const TestimonialsSection = ({ testimonials }: TestimonialsSectionProps) => (
  <Section
    id="testimonios"
    eyebrow="Confianza global"
    title="Narrativas que generan valor real"
    description="Aliados estratégicos en educación, tecnología, bienestar corporativo y editorial confían en Brighttale para diseñar experiencias memorables."
  >
    <div className="grid gap-6 lg:grid-cols-3">
      {testimonials.map((testimonial, index) => (
        <motion.blockquote
          key={testimonial.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
          className="relative flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-8 text-white/80 backdrop-blur"
        >
          <span className="text-5xl text-white/10">“</span>
          <p className="flex-1 text-base leading-relaxed text-white/80">{testimonial.quote}</p>
          <footer>
            <p className="text-sm font-semibold text-white">{testimonial.customer}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/40">{testimonial.title}</p>
          </footer>
        </motion.blockquote>
      ))}
    </div>
  </Section>
)

