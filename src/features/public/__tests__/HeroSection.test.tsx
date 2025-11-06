import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'

import { HeroSection } from '../HeroSection'

const heroContent = {
  eyebrow: 'Más que libros',
  title: 'Historias que evolucionan contigo',
  subtitle: 'Brighttale conecta a lectores con experiencias digitales extraordinarias.',
  primaryCta: { label: 'Explorar catálogo', url: '#destacados' },
  secondaryCta: { label: 'Conoce nuestra historia', url: '#categorias' },
}

describe('HeroSection', () => {
  it('renders hero content and CTAs', () => {
    render(<HeroSection hero={heroContent} />)

    expect(screen.getByText(heroContent.eyebrow)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: heroContent.title })).toBeInTheDocument()
    expect(screen.getByText(heroContent.subtitle)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: heroContent.primaryCta.label })).toHaveAttribute('href', '#destacados')
    expect(screen.getByRole('link', { name: heroContent.secondaryCta.label })).toHaveAttribute('href', '#categorias')
  })
})
