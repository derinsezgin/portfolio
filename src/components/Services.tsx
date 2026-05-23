'use client'

import { useLang } from './LangProvider'
import { translations } from '@/lib/i18n'

export default function Services() {
  const { t } = useLang()
  const s = translations.services

  return (
    <section className="py-28 bg-bg2 relative z-10" id="services">
      <div className="max-w-[1200px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16 gs-reveal">
          <div className="inline-block font-mono text-[0.72rem] tracking-[0.12em] text-accent uppercase mb-3">{t(s.eyebrow)}</div>
          <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3rem)] tracking-tight" dangerouslySetInnerHTML={{ __html: t(s.title).replace('<em>', '<em class="not-italic gradient-text">').replace('</em>', '</em>') }} />
          <p className="mt-3 text-ink2 text-base">{t(s.sub)}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 gs-reveal">
          {s.items.map((item, i) => (
            <div key={i} className="group bg-surface border border-white/[0.07] rounded-[20px] p-8 relative overflow-hidden transition-all hover:border-transparent hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-accent to-accent2 opacity-0 group-hover:opacity-[0.04] transition-opacity" />
              <div className="relative z-10">
                <div className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center text-2xl mb-5" style={{ background: item.iconBg }}>
                  {item.icon}
                </div>
                <div className="font-display font-bold text-xl mb-3">{t(item.title)}</div>
                <p className="text-ink2 text-sm leading-relaxed">{t(item.desc)}</p>
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[0.65rem] px-2.5 py-1 rounded bg-bg3 text-ink3">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
