import { motion, type Variants } from 'framer-motion'

import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/Logo'
import type { HeroContent } from '@/types/content'

type HeroSectionProps = {
  hero: HeroContent
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  }),
}

export const HeroSection = ({ hero }: HeroSectionProps) => (
  <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/70 to-zinc-950" />
      {hero.backgroundVideo ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1400&q=80"
          className="h-full w-full object-cover opacity-40"
        >
          <source src={hero.backgroundVideo} type="video/mp4" />
        </video>
      ) : (
        <div className="h-full w-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_65%)]" />
      )}
    </div>

    <div className="container relative z-10 mx-auto flex flex-col gap-16 px-6 py-24 lg:flex-row lg:items-center lg:justify-between">
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="absolute left-1/2 top-8 z-20 flex w-[90%] max-w-5xl -translate-x-1/2 items-center justify-between rounded-full border border-white/10 bg-black/40 px-6 py-3 shadow-lg backdrop-blur"
      >
        <Logo className="scale-90" />
        <div className="hidden items-center gap-6 text-xs uppercase tracking-[0.3em] text-white/50 md:flex">
          <a href="#categorias" className="transition hover:text-white">
            Colecciones
          </a>
          <a href="#destacados" className="transition hover:text-white">
            Destacados
          </a>
          <a href="#testimonios" className="transition hover:text-white">
            Testimonios
          </a>
          <a href="#contacto" className="transition hover:text-white">
            Contacto
          </a>
        </div>
        <Button asChild intent="ghost" size="sm">
          <a href="/login">Acceso admin</a>
        </Button>
      </motion.nav>

      <motion.div initial="hidden" animate="visible" className="max-w-2xl space-y-8 pt-24 lg:pt-32">
        <motion.div variants={fadeUp}>
          <Logo />
          <p className="mt-8 text-xs uppercase tracking-[0.35em] text-white/60">{hero.eyebrow}</p>
        </motion.div>
        <motion.h1
          variants={fadeUp}
          custom={2}
          className="font-display text-5xl leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl"
        >
          {hero.title}
        </motion.h1>
        <motion.p variants={fadeUp} custom={3} className="text-lg text-white/70 md:text-xl">
          {hero.subtitle}
        </motion.p>
        <motion.div variants={fadeUp} custom={4} className="flex flex-wrap items-center gap-4">
          <Button asChild className="shadow-[0_20px_80px_-20px_rgba(255,255,255,0.45)]">
            <a href={hero.primaryCta.url}>{hero.primaryCta.label}</a>
          </Button>
          {hero.secondaryCta && (
            <Button intent="ghost" asChild>
              <a href={hero.secondaryCta.url}>{hero.secondaryCta.label}</a>
            </Button>
          )}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="relative mt-12 w-full max-w-md self-end rounded-[2.5rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_120px_-40px_rgba(0,0,0,0.75)] backdrop-blur-xl lg:mt-0"
      >
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Catálogo vivo</p>
            <p className="mt-2 text-2xl font-semibold text-white">Actualizaciones semanales</p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs text-white/60">
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-3xl font-semibold text-white">120+</p>
              <p className="mt-1 uppercase tracking-[0.2em]">Títulos</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-3xl font-semibold text-white">38</p>
              <p className="mt-1 uppercase tracking-[0.2em]">Autores</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-3xl font-semibold text-white">14</p>
              <p className="mt-1 uppercase tracking-[0.2em]">Idiomas</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="text-3xl font-semibold text-white">24/7</p>
              <p className="mt-1 uppercase tracking-[0.2em]">Soporte</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
)

