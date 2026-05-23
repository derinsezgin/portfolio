'use client'

import { useLang } from './LangProvider'
import { translations } from '@/lib/i18n'

export default function Portfolio() {
  const { lang, t } = useLang()
  const p = translations.portfolio

  return (
    <section className="py-28 relative z-10" id="portfolio">
      <div className="max-w-[1200px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16 gs-reveal">
          <div className="inline-block font-mono text-[0.72rem] tracking-[0.12em] text-accent uppercase mb-3">{t(p.eyebrow)}</div>
          <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3rem)] tracking-tight" dangerouslySetInnerHTML={{ __html: t(p.title).replace('<em>', '<em class="not-italic gradient-text">').replace('</em>', '</em>') }} />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 gs-reveal">
          {p.items.map((item, i) => {
            const isFeatured = 'featured' in item && item.featured
            const title = typeof item.title === 'string' ? item.title : t(item.title as { tr: string; en: string })

            return (
              <div
                key={i}
                className={`group bg-surface border border-white/[0.07] rounded-[20px] overflow-hidden transition-all hover:border-white/[0.12] hover:-translate-y-1 flex ${isFeatured ? 'md:col-span-2 flex-col md:flex-row' : 'flex-col'}`}
              >
                {/* Visual */}
                <div
                  className={`relative flex items-center justify-center p-10 min-h-[200px] ${isFeatured ? 'md:min-w-[320px] md:min-h-0' : ''}`}
                  style={{ background: isFeatured ? 'linear-gradient(135deg,#0F1219,#1C2333)' : ((item as any).visualBg || 'linear-gradient(135deg,#0F1219,#1C2333)') }}
                >
                  {/* Pattern overlay */}
                  <div className="absolute inset-0 opacity-[0.06]" style={{
                    backgroundImage: `repeating-linear-gradient(45deg, ${(item as any).patternColor || '#5B7FFF'} 0, ${(item as any).patternColor || '#5B7FFF'} 1px, transparent 0, transparent 50%)`,
                    backgroundSize: '20px 20px'
                  }} />

                  {isFeatured ? (
                    <div className="relative z-10 text-center">
                      <div className="w-20 h-20 bg-surface2 rounded-[20px] flex items-center justify-center mx-auto mb-4 border border-white/[0.12]">
                        <span className="text-4xl">{item.emoji}</span>
                      </div>
                      <div className="font-display font-extrabold text-2xl tracking-tight text-ink">
                        Split<span className="text-gold">Pay</span>
                      </div>
                      <div className="font-mono text-[0.65rem] text-ink3 mt-1">{(item as any).logoVersion}</div>
                    </div>
                  ) : (
                    <span className="relative z-10 text-5xl">{item.emoji}</span>
                  )}
                </div>

                {/* Body */}
                <div className="p-7 flex-1">
                  <div className="flex gap-2 items-center mb-3">
                    <span className="font-mono text-[0.65rem] tracking-[0.08em] uppercase px-2.5 py-1 rounded" style={{ background: item.typeBg, color: item.typeColor }}>
                      {t(item.type)}
                    </span>
                    <span className="font-mono text-[0.65rem] text-ink3">{item.year}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl mb-2.5 tracking-tight">{title}</h3>
                  <p className="text-ink2 text-sm leading-relaxed">{t(item.desc)}</p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {item.stack.map((tech) => (
                      <span key={tech} className="font-mono text-[0.65rem] px-2.5 py-1 rounded bg-bg3 text-ink3">{tech}</span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent mt-4 group-hover:gap-2.5 transition-all">
                    {t(p.arrow)}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
