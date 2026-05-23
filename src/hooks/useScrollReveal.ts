'use client'

import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    // Scroll reveal with IntersectionObserver
    const elements = document.querySelectorAll('.gs-reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('gs-reveal-visible')
            }, i * 80)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    elements.forEach((el) => observer.observe(el))

    // Hero text stagger animation
    const heroLines = document.querySelectorAll('.gs-hero-left > *')
    heroLines.forEach((el, i) => {
      const htmlEl = el as HTMLElement
      htmlEl.style.opacity = '0'
      htmlEl.style.transform = 'translateY(30px)'
      htmlEl.style.transition = `opacity 0.6s ease ${0.1 + i * 0.12}s, transform 0.6s ease ${0.1 + i * 0.12}s`
      setTimeout(() => {
        htmlEl.style.opacity = '1'
        htmlEl.style.transform = 'translateY(0)'
      }, 100)
    })

    // Nav scroll effect
    const nav = document.querySelector('nav')
    const onScroll = () => {
      if (nav) {
        nav.style.background = window.scrollY > 60
          ? 'rgba(10,12,16,0.95)'
          : 'rgba(10,12,16,0.75)'
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
}
