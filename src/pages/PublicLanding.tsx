import type { LandingContent } from '@/types/content'
import { HeroSection } from '@/features/public/HeroSection'
import { CategoriesSection } from '@/features/public/CategoriesSection'
import { FeaturedSection } from '@/features/public/FeaturedSection'
import { TestimonialsSection } from '@/features/public/TestimonialsSection'
import { PartnersSection } from '@/features/public/PartnersSection'
import { CTASection } from '@/features/public/CTASection'
import { sampleLandingContent } from '@/data/sampleLandingContent'

type PublicLandingProps = {
  content?: LandingContent
}

export const PublicLanding = ({ content = sampleLandingContent }: PublicLandingProps) => {
  const { hero, categories, featured, testimonials, partners } = content

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
      <main>
        <HeroSection hero={hero} />
        <CategoriesSection categories={categories} />
        <FeaturedSection items={featured} categories={categories} />
        <TestimonialsSection testimonials={testimonials} />
        <PartnersSection partners={partners} />
        <CTASection content={content.cta} />
      </main>
      <footer className="border-t border-white/10 py-12">
        <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-6 text-xs uppercase tracking-[0.3em] text-white/40 lg:flex-row">
          <p>© {new Date().getFullYear()} Brighttale Studio. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#categorias" className="hover:text-white/80">
              Colecciones
            </a>
            <a href="#destacados" className="hover:text-white/80">
              Destacados
            </a>
            <a href="#contacto" className="hover:text-white/80">
              Contacto
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

