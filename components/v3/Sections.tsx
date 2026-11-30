"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "motion/react"
import { Reveal, Heading, Counter, Tilt, Arrow, ReducedCtx, EASE } from "./ui"
import { LINKS, AREAS, STATS, EVERTEC_POINTS, PROJECTS, STACK, STRIP, QUICK } from "./data"
import { EmailMenu } from "./EmailMenu"

function SplitWords({ text, start, className = '' }: { text: string; start: boolean; className?: string }) {
  const words = text.split(' ')
  let k = 0
  return (
    <span className={className} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
          {w.split('').map((ch, ci) => (
            <motion.span key={ci} className="inline-block"
              initial={ReducedCtx.current ? false : { y: '115%' }} animate={start ? { y: 0 } : { y: '115%' }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 + (k++) * 0.028 }}>{ch}</motion.span>
          ))}
          {wi < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  )
}

export function Hero({ on }: { on: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 140])
  const o = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const rd = ReducedCtx.current
  return (
    <section id="top" ref={ref} className="relative flex min-h-screen items-center">
      <motion.div style={rd ? undefined : { y, opacity: o }} className="mx-auto w-full max-w-6xl px-6 pb-24 pt-28 md:px-10">
        <motion.div initial={rd ? false : { opacity: 0, y: 10 }} animate={on ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1, duration: 0.8 }} className="kicker mb-6">
          Software engineer · Río Grande, Puerto Rico
        </motion.div>
        <h1 className="max-w-4xl font-display text-[2.9rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.6rem]">
          <SplitWords text="Ricardo Sánchez Meléndez" start={on} />
        </h1>
        <motion.p initial={rd ? false : { opacity: 0, y: 16 }} animate={on ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.0, duration: 0.9, ease: EASE }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-[#c3cde0] md:text-xl">
          I'm a software engineer. I build backend services on AWS, write the tests around them, and track down why something is slow or broken.
        </motion.p>
        <motion.p initial={rd ? false : { opacity: 0, y: 16 }} animate={on ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.15, duration: 0.9, ease: EASE }}
          className="mt-4 max-w-xl text-base leading-relaxed text-dim">
          I'm a Software Developer at Evertec in San Juan. Before that I studied at Holberton School, starting from C and data structures.
        </motion.p>
        <motion.div initial={rd ? false : { opacity: 0, y: 16 }} animate={on ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.3, duration: 0.9, ease: EASE }} className="mt-9 flex flex-wrap gap-3">
          <a className="btn btn-solid" href="#experience">See my work</a>
          <a className="btn btn-ghost" href={LINKS.resume} target="_blank" rel="noreferrer">Resume <Arrow /></a>
          <a className="btn btn-ghost" href={LINKS.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
          <a className="btn btn-ghost" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
        </motion.div>
        <motion.dl initial={rd ? false : { opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={{ delay: 1.6, duration: 1 }} className="mt-14 grid max-w-2xl gap-x-10 gap-y-4 border-t border-line pt-6 sm:grid-cols-3">
          {QUICK.map(([k, v]) => (
            <div key={k}><dt className="kicker">{k}</dt><dd className="mt-1 text-sm text-[#c3cde0]">{v}</dd></div>
          ))}
        </motion.dl>
      </motion.div>
      {!rd && (
        <motion.div initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={{ delay: 2.2 }} className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex" aria-hidden="true">
          <span className="kicker">Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-line"><motion.span className="absolute left-0 top-0 h-4 w-px bg-sky" animate={{ y: [-16, 40] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }} /></span>
        </motion.div>
      )}
    </section>
  )
}

// Big words that slide sideways as you scroll.
export function Strip() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['4%', '-34%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['-40%', '0%'])
  const row = (STRIP.join('   /   ') + '   /   ')
  if (ReducedCtx.current) return null
  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden py-10 select-none">
      <motion.div style={{ x: x1 }} className="outline-text whitespace-nowrap font-display text-[5.5rem] font-bold leading-none md:text-[9rem]">{row + row}</motion.div>
      <motion.div style={{ x: x2 }} className="mt-2 whitespace-nowrap font-display text-[5.5rem] font-bold leading-none text-[rgba(160,185,230,0.07)] md:text-[9rem]">{row + row}</motion.div>
    </div>
  )
}

export function Areas() {
  return (
    <section id="areas" className="relative mx-auto max-w-6xl px-6 py-28 md:px-10">
      <Heading index="01" kicker="What I work on" title="Backend, systems, reliability, testing, cloud" />
      <div className="divide-y divide-[rgba(160,185,230,0.14)] border-y border-line bg-[rgba(5,7,13,0.5)] backdrop-blur-[2px]">
        {AREAS.map((a, i) => (
          <Reveal key={a.n} delay={i * 0.05}>
            <div className="group grid gap-3 py-8 transition-colors duration-500 hover:bg-[rgba(124,196,255,0.04)] md:grid-cols-[90px_240px_1fr] md:gap-8 md:px-4">
              <div className="kicker pt-2 transition-colors group-hover:text-sky">{a.n}</div>
              <h3 className="font-display text-2xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1 md:text-3xl">{a.title}</h3>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[#b4bfd3] md:pt-1.5">{a.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-28 md:px-10">
      <Heading index="02" kicker="Experience" title="Where I work now" />
      <Reveal>
        <div className="glass rounded-3xl p-7 md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">Software Developer, Evertec, Inc.</h3>
              <p className="mt-1 text-sm text-dim">San Juan, Puerto Rico</p>
            </div>
            <span className="chip">April 2025 to present</span>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={0.1 + i * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-[rgba(124,196,255,0.04)] p-5">
                  <div className="font-display text-4xl font-semibold tracking-tight text-white"><Counter value={s.value} prefix={s.prefix} suffix={s.suffix} /></div>
                  <p className="mt-2 text-[13px] leading-snug text-dim">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <ul className="mt-9 grid gap-x-12 gap-y-5 md:grid-cols-2">
            {EVERTEC_POINTS.map((p, i) => (
              <Reveal as="li" key={i} delay={i * 0.05} className="relative pl-5 text-[15px] leading-relaxed text-[#b4bfd3]">
                <span className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-sky/80" />{p}
              </Reveal>
            ))}
          </ul>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="glass mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-6">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight">Holberton Coding School</h3>
            <p className="mt-1 text-sm text-dim">Certificate in Foundations of Computer Science and Software Engineering, San Juan, Puerto Rico</p>
          </div>
          <span className="chip">March 2025</span>
        </div>
      </Reveal>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28 md:px-10">
      <Heading index="03" kicker="Projects" title="Two projects I built myself" />
      <div className="grid gap-5 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.12}>
            <Tilt className="glass flex h-full flex-col rounded-3xl p-7">
              <div className="kicker">Project 0{i + 1}</div>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#c3cde0]">{p.text}</p>
              <ul className="mt-5 space-y-2 text-sm text-[#b4bfd3]">
                {p.points.map((x) => (<li key={x} className="relative pl-4"><span className="absolute left-0 top-[0.65em] h-1 w-1 rounded-full bg-sky/80" />{x}</li>))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 pt-1">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-2 text-sm text-sky">{l.label} <Arrow /></a>
                ))}
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Stack() {
  return (
    <section id="stack" className="relative mx-auto max-w-6xl px-6 py-28 md:px-10">
      <Heading index="04" kicker="Stack" title="What I use" />
      <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {STACK.map(([k, items], i) => (
          <Reveal key={k} delay={(i % 4) * 0.07}>
            <h3 className="kicker mb-3">{k}</h3>
            <div className="flex flex-wrap gap-2">{items.map((s) => <span key={s} className="chip">{s}</span>)}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 pb-16 pt-28 md:px-10">
      <Heading index="05" kicker="Contact" title="Get in touch" />
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <Reveal>
          <p className="max-w-xl text-lg leading-relaxed text-[#c3cde0]">If you're hiring, or you want to talk about engineering work, email me. I read everything.</p>
          <div className="mt-6">
            <EmailMenu label={LINKS.email} align="start" className="link-u inline-block font-display text-2xl tracking-tight text-white md:text-4xl" />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <EmailMenu label="Send an email" align="start" className="btn btn-solid" />
            <a className="btn btn-ghost" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            <a className="btn btn-ghost" href={LINKS.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
            <a className="btn btn-ghost" href={LINKS.resume} target="_blank" rel="noreferrer">Resume <Arrow /></a>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="glass flex items-center gap-4 rounded-2xl p-4 pr-6">
            <Image src="/profile.jpg" alt="Ricardo Sánchez Meléndez" width={80} height={80} className="h-20 w-20 rounded-full border border-line object-cover" />
            <div><div className="font-display text-lg font-semibold tracking-tight">Ricardo Sánchez Meléndez</div><div className="text-sm text-dim">Río Grande, Puerto Rico</div></div>
          </div>
        </Reveal>
      </div>
      <footer className="mt-24 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-sm text-dim">
        <span>© {new Date().getFullYear()} Ricardo Sánchez Meléndez</span>
        <span>Built with Next.js, three.js and Motion</span>
      </footer>
    </section>
  )
}
