'use client'

import { useLang } from './LangProvider'
import { translations } from '@/lib/i18n'

export default function About() {
  const { lang, t } = useLang()
  const about = translations.about

  return (
    <section className="py-28 relative z-10" id="about">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-16 items-start gs-reveal">
          {/* Photo / Avatar */}
          <div className="relative">
            <div className="w-full aspect-[4/5] bg-gradient-to-br from-bg3 to-surface rounded-[20px] overflow-hidden border border-white/[0.12] flex flex-col items-center justify-center gap-4">
              <div className="font-display font-extrabold text-7xl gradient-text tracking-tighter">DS</div>
              <div className="font-mono text-[0.72rem] text-ink3">📍 İzmir, TR</div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-accent text-white px-4 py-2.5 rounded-[10px] font-mono text-[0.72rem] font-medium shadow-[0_8px_24px_rgba(91,127,255,0.4)] z-10">
              {t(about.badge)}
            </div>
          </div>

          {/* Text */}
          <div>
            <h2 className="font-display font-extrabold text-3xl tracking-tight mb-6">
              {t(about.title)} <span className="gradient-text">{about.name}</span>
            </h2>

            <p className="text-ink2 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: t(about.p1) }} />
            <p className="text-ink2 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: t(about.p2) }} />

            <div className="flex flex-wrap gap-2 mt-6">
              <span className="px-3.5 py-1.5 bg-accent/10 border border-accent/30 rounded-full text-sm text-accent">{t(about.chips.location)}</span>
              <span className="px-3.5 py-1.5 bg-surface border border-white/[0.12] rounded-full text-sm text-ink2">{about.chips.company}</span>
              <span className="px-3.5 py-1.5 bg-surface border border-white/[0.12] rounded-full text-sm text-ink2">{t(about.chips.remote)}</span>
              <span className="px-3.5 py-1.5 bg-surface border border-white/[0.12] rounded-full text-sm text-ink2">{t(about.chips.bilingual)}</span>
              <span className="px-3.5 py-1.5 bg-surface border border-white/[0.12] rounded-full text-sm text-ink2">{about.chips.compliance}</span>
              <span className="px-3.5 py-1.5 bg-surface border border-white/[0.12] rounded-full text-sm text-ink2">{about.chips.veeva}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
