"use client"

import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react"
import { motion, animate, useInView, useScroll, useTransform, useMotionValue, useSpring } from "motion/react"

// Set once on the client, before the page renders its animated parts.
export const ReducedCtx = {
  current: typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
}
export const EASE: [number, number, number, number] = [0.2, 0.7, 0.2, 1]

type RevealProps = { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li"; once?: boolean }

export function Reveal({ children, delay = 0, y = 28, className = "", as = "div", once = true }: RevealProps) {
  if (ReducedCtx.current) {
    const T = as
    return <T className={className}>{children}</T>
  }
  const M = as === "li" ? motion.li : motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-70px" }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </M>
  )
}

export function Heading({ index, kicker, title, className = "" }: { index: string; kicker: string; title: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [50, -50])
  return (
    <div ref={ref} className={`relative mb-12 ${className}`}>
      {!ReducedCtx.current && (
        <motion.div
          style={{ y }}
          aria-hidden="true"
          className="outline-text pointer-events-none absolute -left-2 -top-10 select-none font-display text-[9rem] font-bold leading-none md:text-[13rem]"
        >
          {index}
        </motion.div>
      )}
      <Reveal className="relative">
        <div className="kicker mb-3">{kicker}</div>
        <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{title}</h2>
      </Reveal>
      <motion.div
        className="relative mt-6 h-px origin-left bg-gradient-to-r from-sky/70 via-line to-transparent"
        initial={ReducedCtx.current ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE }}
      />
    </div>
  )
}

export function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const [n, setN] = useState(ReducedCtx.current ? value : 0)
  useEffect(() => {
    if (ReducedCtx.current) {
      setN(value)
      return
    }
    if (!inView) return
    const c = animate(0, value, { duration: 1.6, ease: EASE, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {prefix}
      {n}
      {suffix}
    </span>
  )
}

// Card that tilts toward the cursor and has a soft light that follows it.
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 140, damping: 16 })
  const sry = useSpring(ry, { stiffness: 140, damping: 16 })
  const ref = useRef<HTMLDivElement>(null)
  if (ReducedCtx.current) return <div className={className}>{children}</div>
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 7)
    rx.set(-(py - 0.5) * 7)
    el.style.setProperty("--mx", `${px * 100}%`)
    el.style.setProperty("--my", `${py * 100}%`)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className={`group relative ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(124,196,255,0.10), transparent 60%)" }}
      />
      {children}
    </motion.div>
  )
}

export const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 11L11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
