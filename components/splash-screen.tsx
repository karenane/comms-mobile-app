"use client"

import { useEffect, useState } from "react"
import { CommsLogo } from "@/components/comms-logo"
import { useApp } from "@/components/app-context"

export function SplashScreen() {
  const { setPhase } = useApp()
  const [step, setStep] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 500)
    const t2 = setTimeout(() => setStep(2), 1300)
    const t3 = setTimeout(() => setPhase("role-splash"), 2800)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [setPhase])

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-b from-background to-accent px-6 text-center">
      <div
        className="transition-all duration-700 ease-out"
        style={{
          transform: step >= 1 ? "scale(1)" : "scale(0.6)",
          opacity: step >= 1 ? 1 : 0,
        }}
      >
        <CommsLogo size={88} showText={false} />
      </div>
      <h1
        className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-primary transition-all duration-700"
        style={{ opacity: step >= 1 ? 1 : 0, transform: step >= 1 ? "translateY(0)" : "translateY(8px)" }}
      >
        Comms
      </h1>
      <p
        className="mt-3 max-w-xs text-pretty text-base leading-relaxed text-muted-foreground transition-all duration-700"
        style={{ opacity: step >= 2 ? 1 : 0, transform: step >= 2 ? "translateY(0)" : "translateY(8px)" }}
      >
        Connecting Capital, Creators and Stories
      </p>
      <div
        className="mt-10 h-6 w-6 animate-spin rounded-full border-2 border-primary/30 border-t-primary transition-opacity duration-500"
        style={{ opacity: step >= 2 ? 1 : 0 }}
        aria-hidden="true"
      />
    </div>
  )
}
