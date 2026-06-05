import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Bugatti landing page', () => {
  it('renders the core luxury editorial sections', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /tourbillon/i,
      }),
    ).toBeInTheDocument()

    expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /explore the tourbillon/i })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /model gallery/i })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /atelier/i })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /newsroom/i })).toBeInTheDocument()
  })

  it('uses official Bugatti imagery with descriptive alt text', () => {
    render(<App />)

    const gallery = screen.getByRole('region', { name: /model gallery/i })

    expect(screen.getByAltText(/bugatti tourbillon in a dark studio/i)).toBeInTheDocument()
    expect(within(gallery).getAllByRole('img')).toHaveLength(3)
  })
})
