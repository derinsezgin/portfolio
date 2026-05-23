'use client'

import { LangProvider } from '@/components/LangProvider'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import CustomCursor from '@/components/CustomCursor'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import About from '@/components/About'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Process from '@/components/Process'
import Tools from '@/components/Tools'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

function PageContent() {
  useScrollReveal()

  return (
    <>
      <CustomCursor />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Portfolio />
      <Process />
      <Tools />
      <Contact />
      <Footer />
    </>
  )
}

export default function Home() {
  return (
    <LangProvider>
      <PageContent />
    </LangProvider>
  )
}
