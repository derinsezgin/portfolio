'use client'

import { useLang } from './LangProvider'
import { translations } from '@/lib/i18n'

export default function Footer() {
  const { t } = useLang()
  const nav = translations.nav
  const footer = translations.footer

  return (
    <footer className="py-6 px-8 border-t border-white/[0.07] bg-bg flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10">
      <div className="font-mono text-[0.72rem] text-ink3">
        © 2026 Derin Sezgin · {t(footer.copy)}
      </div>
      <div className="flex gap-6">
        <a href="#about" className="text-sm text-ink3 no-underline hover:text-ink transition-colors">{t(nav.about)}</a>
        <a href="#services" className="text-sm text-ink3 no-underline hover:text-ink transition-colors">{t(nav.services)}</a>
        <a href="#portfolio" className="text-sm text-ink3 no-underline hover:text-ink transition-colors">{t(nav.portfolio)}</a>
        <a href="#contact" className="text-sm text-ink3 no-underline hover:text-ink transition-colors">{t(nav.contact)}</a>
      </div>
    </footer>
  )
}
