'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Brand } from './Brand'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md border-b border-line' : 'bg-transparent border-b border-transparent'
    }`}>
      <div className="container-cc flex items-center justify-between" style={{height:'68px'}}>
        <Link href="/" className="flex items-center">
          <Brand size={36} tagline="Junior Golf Safeguarding" textClassName="text-[17px]" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {['Features','How it works','Pricing','FAQ'].map((label) => (
            <a key={label} href={`#${label.toLowerCase().replace(/ /g,'-')}`}
              className="text-sm font-medium text-muted hover:text-ink transition-colors">
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="https://countyconsent.uk/login"
            className="text-sm font-medium text-muted hover:text-ink transition-colors">
            Log in
          </a>
          <Link href="/pricing" className="btn btn-primary">
            Get started
          </Link>
        </div>

        <button className="md:hidden -mr-2 w-11 h-11 inline-flex items-center justify-center rounded-lg text-ink hover:bg-warm transition-colors"
          onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen
            ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-b border-line px-4 sm:px-6 py-3 flex flex-col shadow-raise">
          {['Features','How it works','Pricing','FAQ'].map((label) => (
            <a key={label} href={`#${label.toLowerCase().replace(/ /g,'-')}`}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-[15px] font-medium text-ink border-b border-line">{label}</a>
          ))}
          <a href="https://countyconsent.uk/login"
            onClick={() => setMenuOpen(false)}
            className="py-3 text-[15px] font-medium text-ink">
            Log in
          </a>
          <Link href="/pricing" onClick={() => setMenuOpen(false)}
            className="btn btn-primary w-full mt-2 mb-2">
            Get started
          </Link>
        </div>
      )}
    </header>
  )
}
