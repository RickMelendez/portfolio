"use client"

import { motion, AnimatePresence } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { ReducedCtx } from "./ui"

// The offline power gate. The page stays asleep until the button is pressed.
export default function Gate({ on, onTurnOn }: { on: boolean; onTurnOn: () => void }) {
  const [lit, setLit] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    btn.current?.focus({ preventScroll: true })
  }, [])
  const go = () => {
    if (lit) return
    setLit(true)
    setTimeout(onTurnOn, ReducedCtx.current ? 0 : 750)
  }
  return (
    <AnimatePresence>
      {!on && (
        <motion.div
          key="gate"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(5,7,13,0.55)] backdrop-blur-[2px]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: ReducedCtx.current ? 0 : 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="flex flex-col items-center px-6 text-center">
            <motion.div
              initial={ReducedCtx.current ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="kicker mb-1 flex items-center gap-2"
            >
              <span className={`inline-block h-1.5 w-1.5 rounded-full transition-colors duration-500 ${lit ? "bg-mint" : "bg-[#ff6b6b]"}`} />
              {lit ? "System online" : "System offline"}
            </motion.div>
            <button
              ref={btn}
              onClick={go}
              aria-label="Turn the system on"
              className="group relative mt-8 flex h-40 w-40 items-center justify-center rounded-full outline-none"
            >
              <span className={`absolute inset-0 rounded-full border transition-all duration-700 ${lit ? "scale-125 border-sky/0" : "border-line group-hover:border-sky/50"}`} />
              <span className={`absolute inset-4 rounded-full border transition-all duration-700 ${lit ? "scale-150 border-sky/0" : "border-line"}`} />
              {!ReducedCtx.current && !lit && (
                <span className="absolute inset-0 animate-ping rounded-full border border-sky/20" style={{ animationDuration: "3.2s" }} />
              )}
              <svg
                width="46"
                height="46"
                viewBox="0 0 24 24"
                fill="none"
                className={`relative transition-all duration-700 ${lit ? "scale-110 text-sky drop-shadow-[0_0_14px_rgba(124,196,255,0.9)]" : "text-dim group-hover:text-mist"}`}
              >
                <path d="M12 3v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M7.5 6.2a7 7 0 1 0 9 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            <p className="mt-8 font-display text-3xl font-semibold tracking-tight md:text-4xl">Ricardo Sánchez Meléndez</p>
            <p className="mt-3 max-w-sm text-sm text-dim">The page is asleep. Press the button to turn it on.</p>
            <button onClick={go} className="btn btn-ghost mt-7">
              Turn on
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
