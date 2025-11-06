export type ExternalLink = {
  label: string
  url: string
  icon?: string
}

export type HeroContent = {
  eyebrow: string
  title: string
  subtitle: string
  primaryCta: ExternalLink
  secondaryCta?: ExternalLink
  backgroundVideo?: string
}

export type CTAContent = {
  eyebrow: string
  title: string
  description: string
  primaryCta: ExternalLink
  secondaryCta?: ExternalLink
  services: string[]
}

export type Category = {
  id: string
  name: string
  description: string
  audience: string
}

export type CatalogItem = {
  id: string
  title: string
  categoryId: string
  format: 'ebook' | 'audiobook' | 'course'
  summary: string
  coverImage: string
  coverImagePath?: string
  authors: string[]
  duration?: string
  ageRange?: string
  externalLinks: ExternalLink[]
}

export type Testimonial = {
  id: string
  quote: string
  customer: string
  title: string
}

export type Partner = {
  id: string
  name: string
  logo: string
  url: string
}

export type LandingSettings = {
  hero: HeroContent
  cta: CTAContent
}

export type LandingContent = {
  hero: HeroContent
  categories: Category[]
  featured: CatalogItem[]
  testimonials: Testimonial[]
  partners: Partner[]
  cta: CTAContent
}

