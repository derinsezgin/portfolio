'use client'

import { useLang } from './LangProvider'
import { translations } from '@/lib/i18n'

export default function Process() {
  const { t } = useLang()
  const proc = translations.process

  return (
    <section className="py-28 bg-bg2 relative z-10" id="process">
      <div className="max-w-[1200px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16 gs-reveal">
          <div className="inline-block font-mono text-[0.72rem] tracking-[0.12em] text-accent uppercase mb-3">{t(proc.eyebrow)}</div>
          <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3rem)] tracking-tight" dangerouslySetInnerHTML={{ __html: t(proc.title).replace('<em>', '<em class="not-italic gradient-text">').replace('</em>', '</em>') }} />
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 gs-reveal">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-8 left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-px bg-white/[0.12] z-0" />

          {proc.steps.map((step) => (
            <div key={step.num} className="text-center relative z-10">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 font-display font-extrabold text-lg border-2"
                style={{ background: `${step.color}1F`, color: step.color, borderColor: step.color }}
              >
                {step.num}
              </div>
              <div className="font-display font-bold text-[0.95rem] mb-2">{t(step.title)}</div>
              <p className="text-ink2 text-sm leading-relaxed">{t(step.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
