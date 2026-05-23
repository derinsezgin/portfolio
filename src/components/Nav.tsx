'use client'

import { useLang } from './LangProvider'
import { translations } from '@/lib/i18n'
import { useState } from 'react'

export default function Nav() {
  const { lang, setLang, t } = useLang()
  const [mobileOpen, setMobileOpen] = useState(false)
  const nav = translations.nav

  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] px-6 py-4 flex items-center justify-between backdrop-blur-xl bg-bg/75 border-b border-white/[0.07] transition-all duration-300">
      <a href="#" className="font-display font-extrabold text-lg text-ink tracking-tight no-underline">
        DS<span className="text-accent">.</span>
      </a>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-8 list-none items-center">
        <li><a href="#about" className="text-sm font-medium text-ink2 no-underline hover:text-ink transition-colors">{t(nav.about)}</a></li>
        <li><a href="#services" className="text-sm font-medium text-ink2 no-underline hover:text-ink transition-colors">{t(nav.services)}</a></li>
        <li><a href="#portfolio" className="text-sm font-medium text-ink2 no-underline hover:text-ink transition-colors">{t(nav.portfolio)}</a></li>
        <li><a href="#contact" className="text-sm font-medium text-ink2 no-underline hover:text-ink transition-colors">{t(nav.contact)}</a></li>
      </ul>

      <div className="flex gap-3 items-center">
        {/* Lang switcher */}
        <div className="flex bg-surface rounded-md overflow-hidden border border-white/[0.12]">
          <button
            onClick={() => setLang('tr')}
            className={`px-2.5 py-1 font-mono text-[0.72rem] font-medium tracking-wider border-none transition-all ${lang === 'tr' ? 'bg-accent text-white' : 'bg-transparent text-ink3'}`}
          >
            TR
          </button>
          <button
            onClick={() => setLang('en')}
            className={`px-2.5 py-1 font-mono text-[0.72rem] font-medium tracking-wider border-none transition-all ${lang === 'en' ? 'bg-accent text-white' : 'bg-transparent text-ink3'}`}
          >
            EN
          </button>
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-block px-5 py-2 bg-gradient-to-br from-accent to-accent2 rounded-md text-white font-body text-sm font-semibold no-underline hover:opacity-85 transition-opacity"
        >
          {t(nav.cta)}
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 bg-transparent border-none p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span className={`w-5 h-0.5 bg-ink transition-transform ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-5 h-0.5 bg-ink transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-0.5 bg-ink transition-transform ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-bg2/95 backdrop-blur-xl border-b border-white/[0.07] p-6 flex flex-col gap-4 md:hidden">
          <a href="#about" onClick={() => setMobileOpen(false)} className="text-ink2 no-underline text-base hover:text-ink">{t(nav.about)}</a>
          <a href="#services" onClick={() => setMobileOpen(false)} className="text-ink2 no-underline text-base hover:text-ink">{t(nav.services)}</a>
          <a href="#portfolio" onClick={() => setMobileOpen(false)} className="text-ink2 no-underline text-base hover:text-ink">{t(nav.portfolio)}</a>
          <a href="#contact" onClick={() => setMobileOpen(false)} className="text-ink2 no-underline text-base hover:text-ink">{t(nav.contact)}</a>
          <a href="#contact" onClick={() => setMobileOpen(false)} className="mt-2 px-5 py-2.5 bg-gradient-to-br from-accent to-accent2 rounded-md text-white font-semibold text-center no-underline">{t(nav.cta)}</a>
        </div>
      )}
    </nav>
  )
}
