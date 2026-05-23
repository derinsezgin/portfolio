'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only show on non-touch devices
    if (typeof window === 'undefined') return
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return

    const cursor = cursorRef.current
    const trail = trailRef.current
    if (!cursor || !trail) return

    let mx = 0, my = 0, tx = 0, ty = 0
    let rafId: number

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      cursor.style.left = `${mx}px`
      cursor.style.top = `${my}px`
    }

    const animate = () => {
      tx += (mx - tx) * 0.12
      ty += (my - ty) * 0.12
      trail.style.left = `${tx}px`
      trail.style.top = `${ty}px`
      rafId = requestAnimationFrame(animate)
    }

    // Hover listeners
    const interactives = document.querySelectorAll('a, button, [data-hover]')
    const onEnter = () => {
      cursor.style.width = '20px'
      cursor.style.height = '20px'
      cursor.style.background = 'var(--accent2)'
      trail.style.width = '50px'
      trail.style.height = '50px'
    }
    const onLeave = () => {
      cursor.style.width = '12px'
      cursor.style.height = '12px'
      cursor.style.background = 'var(--accent)'
      trail.style.width = '36px'
      trail.style.height = '36px'
    }

    document.addEventListener('mousemove', onMove)
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    rafId = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMove)
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="cursor-dot w-3 h-3 bg-accent rounded-full fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-screen transition-[width,height,background] duration-200"
      />
      <div
        ref={trailRef}
        className="cursor-trail w-9 h-9 border-[1.5px] border-accent/40 rounded-full fixed pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-all duration-100 ease-out"
      />
    </>
  )
}
