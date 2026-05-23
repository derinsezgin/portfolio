'use client'

import { useLang } from './LangProvider'
import { translations } from '@/lib/i18n'

export default function Contact() {
  const { t } = useLang()
  const c = translations.contact

  return (
    <section className="py-28 relative z-10" id="contact">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="bg-surface border border-white/[0.12] rounded-[28px] py-20 px-10 md:px-16 text-center relative overflow-hidden gs-reveal">
          {/* Top gradient line */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-accent to-accent2" />

          {/* Glow */}
          <div className="absolute w-[500px] h-[500px] top-[-200px] left-1/2 -translate-x-1/2 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(91,127,255,0.08) 0%, transparent 70%)' }} />

          <div className="relative z-10">
            <div className="inline-block font-mono text-[0.72rem] tracking-[0.12em] text-accent uppercase mb-3">{t(c.eyebrow)}</div>
            <h2 className="font-display font-extrabold text-[clamp(2.5rem,5vw,4rem)] tracking-tighter">
              {t(c.title)}<span className="text-accent">.</span>
            </h2>
            <p className="text-ink2 text-lg max-w-[480px] mx-auto mt-4 mb-10">{t(c.sub)}</p>

            <div className="flex gap-3 justify-center flex-wrap">
              <a href={c.email.href} className="flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-br from-accent to-accent2 text-white font-medium no-underline shadow-[0_4px_20px_rgba(91,127,255,0.3)] hover:shadow-[0_8px_32px_rgba(91,127,255,0.45)] hover:-translate-y-0.5 transition-all">
                ✉️ {t(c.email.label)}
              </a>
              <a href={c.linkedin.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-lg bg-bg3 border border-white/[0.12] text-ink2 font-medium no-underline hover:border-accent hover:text-ink hover:-translate-y-0.5 transition-all">
                💼 {c.linkedin.label}
              </a>
              <a href={c.github.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-lg bg-bg3 border border-white/[0.12] text-ink2 font-medium no-underline hover:border-accent hover:text-ink hover:-translate-y-0.5 transition-all">
                🐙 {c.github.label}
              </a>
              <a href={c.phone.href} className="flex items-center gap-2 px-5 py-3 rounded-lg bg-bg3 border border-white/[0.12] text-ink2 font-medium no-underline hover:border-accent hover:text-ink hover:-translate-y-0.5 transition-all">
                📞 {t(c.phone.label)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
