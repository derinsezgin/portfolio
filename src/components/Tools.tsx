'use client'

import { useLang } from './LangProvider'
import { translations } from '@/lib/i18n'

export default function Tools() {
  const { t } = useLang()
  const tools = translations.tools

  const levelClasses: Record<string, string> = {
    exp: 'bg-accent3/10 text-accent3',
    mid: 'bg-accent/10 text-accent',
    adv: 'bg-gold/10 text-gold',
  }

  return (
    <section className="py-28 relative z-10" id="tools">
      <div className="max-w-[1200px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16 gs-reveal">
          <div className="inline-block font-mono text-[0.72rem] tracking-[0.12em] text-accent uppercase mb-3">{t(tools.eyebrow)}</div>
          <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3rem)] tracking-tight" dangerouslySetInnerHTML={{ __html: t(tools.title).replace('<em>', '<em class="not-italic gradient-text">').replace('</em>', '</em>') }} />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gs-reveal">
          {tools.groups.map((group, gi) => (
            <div key={gi}>
              <div className="font-mono text-[0.72rem] tracking-[0.1em] text-ink3 uppercase mb-4 pb-3 border-b border-white/[0.07]">
                {t(group.title)}
              </div>
              <div className="flex flex-col gap-2.5">
                {group.items.map((item) => (
                  <div key={item.name} className="flex items-center gap-3 px-3 py-2.5 bg-surface rounded-lg border border-white/[0.07] text-sm hover:border-white/[0.12] transition-colors">
                    <span className="text-lg w-6 text-center">{item.icon}</span>
                    <span className="font-medium text-ink">{item.name}</span>
                    <span className={`ml-auto font-mono text-[0.65rem] px-2 py-0.5 rounded ${levelClasses[item.lvlClass]}`}>
                      {t(item.level)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
