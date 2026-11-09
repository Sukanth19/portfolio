'use client'

import { useEffect } from 'react'

// Page motion, hooked in through data-fx attributes:
//   title / card / row / pill: slide up in a stagger as they scroll into view
//   card: tilts toward the cursor with a glare (fine pointers only)

const $$ = (sel: string) => Array.from(document.querySelectorAll<HTMLElement>(sel))
const EASE = 'cubic-bezier(.22,1,.36,1)'
const COLORS = 'background-color .3s, color .3s, border-color .3s'

function reveal() {
  const els = $$('[data-fx="title"], [data-fx="card"], [data-fx="row"], [data-fx="pill"]')
  els.forEach(el => {
    el.style.opacity = '0'
    el.style.translate = '0 48px'
  })
  const io = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
      const el = e.target as HTMLElement
      const delay = i * 70
      el.style.transition = `opacity .8s ${EASE} ${delay}ms, translate .8s ${EASE} ${delay}ms`
      el.style.opacity = '1'
      el.style.translate = '0 0'
      // Hand the transition back to the stylesheet once the reveal is done
      setTimeout(() => { el.style.transition = '' }, 800 + delay)
      io.unobserve(el)
    })
  }, { threshold: 0.15 })
  els.forEach(el => io.observe(el))
  return () => {
    io.disconnect()
    els.forEach(el => { el.style.opacity = ''; el.style.translate = ''; el.style.transition = '' })
  }
}

function tilt() {
  if (!window.matchMedia('(pointer: fine)').matches) return () => {}
  const off: (() => void)[] = []
  $$('[data-fx="card"]').forEach(card => {
    const glare = document.createElement('div')
    glare.style.cssText = 'pointer-events:none;position:absolute;inset:0;border-radius:inherit;opacity:0;transition:opacity .3s;mix-blend-mode:overlay'
    card.appendChild(glare)
    const move = (e: PointerEvent) => {
      const r = card.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      card.style.transition = `transform .1s linear, opacity .8s ${EASE}, translate .8s ${EASE}, ${COLORS}`
      card.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-4px)`
      glare.style.opacity = '1'
      glare.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.7), transparent 55%)`
    }
    const leave = () => {
      card.style.transition = `transform .6s ${EASE}, opacity .8s ${EASE}, translate .8s ${EASE}, ${COLORS}`
      card.style.transform = ''
      glare.style.opacity = '0'
    }
    card.addEventListener('pointermove', move)
    card.addEventListener('pointerleave', leave)
    off.push(() => {
      card.removeEventListener('pointermove', move)
      card.removeEventListener('pointerleave', leave)
      glare.remove()
      card.style.transform = ''
      card.style.transition = ''
    })
  })
  return () => off.forEach(f => f())
}

export function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const stopReveal = reveal()
    const stopTilt = tilt()
    return () => { stopReveal(); stopTilt() }
  }, [])
  return null
}
