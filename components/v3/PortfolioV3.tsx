"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { motion, useScroll, useSpring } from "motion/react"
import Gate from "./Gate"
import { Hero, Strip, Areas, Experience, Projects, Stack, Contact } from "./Sections"
import { ReducedCtx } from "./ui"
import { NAV, LINKS } from "./data"

// three.js touches window and WebGL, so it only ever loads in the browser.
const Scene = dynamic(() => import("./Scene"), { ssr: false })

function Nav({ on }: { on: boolean }) {
  const reduced = ReducedCtx.current
  const { scrollYProgress } = useScroll()
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const [active, setActive] = useState("")
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: "-45% 0px -50% 0px",
    })
    NAV.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return (
    <motion.header
      initial={reduced ? false : { y: -30, opacity: 0 }}
      animate={on ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed inset-x-0 top-0 z-40"
    >
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between px-6 md:px-10">
        <div className="glass flex w-full items-center justify-between rounded-full py-2 pl-5 pr-2">
          <a href="#top" className="font-display text-[15px] font-semibold tracking-tight">
            Ricardo Sánchez
          </a>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Sections">
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${active === id ? "bg-[rgba(124,196,255,0.14)] text-white" : "text-dim hover:text-white"}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <a href={`mailto:${LINKS.email}`} className="btn btn-solid !px-4 !py-1.5 !text-[13px]">
            Email
          </a>
        </div>
      </div>
      <motion.div style={{ scaleX: w }} className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-sky via-iris to-mint" />
    </motion.header>
  )
}

export default function PortfolioV3() {
  const [on, setOn] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(ReducedCtx.current)
    // ?on skips the gate, handy for sharing a direct link.
    if (new URLSearchParams(window.location.search).has("on")) setOn(true)
  }, [])

  useEffect(() => {
    document.body.style.overflow = on ? "" : "hidden"
    if (on) window.scrollTo(0, 0)
  }, [on])

  return (
    <>
      <Scene power={on} reduced={reduced} />
      <div className="scrim" />
      <Gate on={on} onTurnOn={() => setOn(true)} />
      <Nav on={on} />
      <main className="relative z-10">
        <Hero on={on} />
        <Strip />
        <Areas />
        <Experience />
        <Projects />
        <Stack />
        <Contact />
      </main>
    </>
  )
}
