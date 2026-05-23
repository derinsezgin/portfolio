'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Lang } from '@/lib/i18n'

type LangContextType = {
  lang: Lang
  setLang: (l: Lang) => void
  t: <T extends { tr: string; en: string }>(obj: T) => string
}

const LangContext = createContext<LangContextType>({
  lang: 'tr',
  setLang: () => {},
  t: (obj) => obj.tr,
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('tr')

  useEffect(() => {
    const saved = localStorage.getItem('dk-lang') as Lang | null
    if (saved && (saved === 'tr' || saved === 'en')) {
      setLangState(saved)
    }
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('dk-lang', l)
    document.documentElement.setAttribute('data-lang', l)
  }

  const t = <T extends { tr: string; en: string }>(obj: T): string => obj[lang]

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
