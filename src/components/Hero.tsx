'use client'

import { useLang } from './LangProvider'
import { translations } from '@/lib/i18n'

export default function Hero() {
  const { lang, t } = useLang()
  const hero = translations.hero

  const stats = [
    { value: hero.stats.experience.value, label: t(hero.stats.experience), color: 'text-accent' },
    { value: hero.stats.projects.value, label: t(hero.stats.projects), color: 'text-accent2' },
    { value: hero.stats.products.value, label: t(hero.stats.products), color: 'text-accent3' },
    { value: hero.stats.docs.value, label: t(hero.stats.docs), color: 'text-gold' },
  ]

  const skills = [
    { label: t(hero.skills.ba), pct: hero.skills.ba.pct, gradient: 'bg-gradient-to-r from-accent to-accent2' },
    { label: t(hero.skills.automation), pct: hero.skills.automation.pct, gradient: 'bg-gradient-to-r from-accent3 to-accent' },
    { label: t(hero.skills.veeva), pct: hero.skills.veeva.pct, gradient: 'bg-gradient-to-r from-gold to-accent2' },
    { label: t(hero.skills.flutter), pct: hero.skills.flutter.pct, gradient: 'bg-gradient-to-r from-accent3 to-accent' },
  ]

  return (
    <section className="min-h-screen flex items-center pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Animated grid */}
      <div className="absolute inset-0 z-0 animate-grid-pan" style={{
        backgroundImage: 'linear-gradient(rgba(91,127,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(91,127,255,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      {/* Glow orbs */}
      <div className="absolute w-[600px] h-[600px] rounded-full pointer-events-none -top-[100px] -left-[100px] z-0 animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, rgba(91,127,255,0.12) 0%, transparent 70%)' }} />
      <div className="absolute w-[400px] h-[400px] rounded-full pointer-events-none bottom-0 right-[10%] z-0 animate-pulse-glow-delayed"
        style={{ background: 'radial-gradient(circle, rgba(255,95,126,0.1) 0%, transparent 70%)' }} />

      <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left */}
        <div className="gs-hero-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-accent/10 border border-accent/25 rounded-full font-mono text-[0.72rem] text-accent tracking-wider mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent3 animate-blink" />
            {t(hero.label)}
          </div>

          <h1 className="font-display text-[clamp(3rem,6vw,5.5rem)] font-extrabold leading-[1.0] tracking-tighter">
            <span className="block text-ink">{t(hero.line1)}</span>
            <span className="block gradient-text">{t(hero.line2)}</span>
            <span className="block text-ink2 font-bold">{t(hero.line3)}</span>
          </h1>

          <p className="mt-6 text-ink2 text-lg leading-relaxed max-w-[480px]">
            {t(hero.desc)}
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {(lang === 'tr' ? hero.tags.tr : hero.tags.en).map((tag) => (
              <span key={tag} className="px-3 py-1.5 bg-surface border border-white/[0.12] rounded-full font-mono text-[0.7rem] text-ink2 tracking-wider">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-4 mt-8 items-center flex-wrap">
            <a href="#portfolio" className="px-7 py-3 bg-gradient-to-br from-accent to-accent2 rounded-lg text-white font-semibold no-underline shadow-[0_4px_24px_rgba(91,127,255,0.25)] hover:translate-y-[-2px] hover:shadow-[0_8px_32px_rgba(91,127,255,0.4)] transition-all">
              {t(hero.viewPortfolio)}
            </a>
            <a href="#contact" className="px-7 py-3 bg-transparent border border-white/[0.12] rounded-lg text-ink2 font-medium no-underline hover:border-accent hover:text-ink transition-all">
              {t(hero.getInTouch)}
            </a>
          </div>
        </div>

        {/* Right: Stats card */}
        <div className="bg-surface border border-white/[0.12] rounded-[20px] p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent to-accent2" />

          {/* Card header dots */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-[#FF5F5F]" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
            <span className="ml-2 font-mono text-[0.7rem] text-ink3">{t(hero.cardFile)}</span>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {stats.map((s) => (
              <div key={s.label} className="bg-bg3 rounded-lg p-4 text-center">
                <div className={`font-display font-extrabold text-3xl tracking-tight ${s.color}`}>{s.value}</div>
                <div className="text-[0.72rem] text-ink3 mt-1 font-mono">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Skill bars */}
          <div className="flex flex-col gap-3">
            {skills.map((skill) => (
              <div key={skill.label} className="flex flex-col gap-1">
                <div className="flex justify-between text-[0.78rem] text-ink2">
                  <span>{skill.label}</span>
                  <span>{skill.pct}%</span>
                </div>
                <div className="h-1 bg-bg rounded-sm overflow-hidden">
                  <div className={`h-full rounded-sm skill-bar-fill ${skill.gradient}`} style={{ width: `${skill.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
