'use client'

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-slate/90 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-white font-bold text-xl tracking-tight">
          FLUMEN <span className="text-brand-teal">HYDROTECH</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#servicos" className="text-slate-300 hover:text-white text-sm transition-colors">
            Serviços
          </a>
          <a href="#sobre" className="text-slate-300 hover:text-white text-sm transition-colors">
            Sobre
          </a>
          <a
            href="#contato"
            className="relative overflow-hidden group bg-brand-teal text-white text-sm px-5 py-2.5 rounded-lg transition-colors hover:bg-brand-teal-hover"
          >
            Contato
          </a>
        </nav>

        {/* Mobile burger */}
        <button
          className="md:hidden text-slate-300 hover:text-white"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-brand-dark/95 backdrop-blur-md border-t border-slate-800 px-6 py-6 flex flex-col gap-5">
          <a href="#servicos" onClick={() => setOpen(false)} className="text-slate-300 hover:text-white text-sm">
            Serviços
          </a>
          <a href="#sobre" onClick={() => setOpen(false)} className="text-slate-300 hover:text-white text-sm">
            Sobre
          </a>
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="bg-brand-teal hover:bg-brand-teal-hover text-white text-sm px-5 py-3 rounded-lg text-center transition-colors"
          >
            Contato
          </a>
        </div>
      )}
    </header>
  )
}
