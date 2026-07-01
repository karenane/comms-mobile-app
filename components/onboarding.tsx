"use client"

import { useState } from "react"
import { Clapperboard, PenLine, TrendingUp, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CommsLogo } from "@/components/comms-logo"
import { useApp } from "@/components/app-context"
import { roleMeta, type Role } from "@/lib/data"
import { cn } from "@/lib/utils"
import { FilmmakerSplash } from "@/components/splash/filmmaker-splash"
import { WriterSplash } from "@/components/splash/writer-splash"
import { InvestorSplash } from "@/components/splash/investor-splash"

const roleOptions: { role: Role; icon: typeof Clapperboard; accent: string }[] = [
  { role: "creator", icon: Clapperboard, accent: "text-primary" },
  { role: "writer", icon: PenLine, accent: "text-coral" },
  { role: "investor", icon: TrendingUp, accent: "text-emerald" },
]

const slides = [
  {
    title: "Find stories and investors in one place",
    body: "Discover screenplays from talented writers and connect with capital ready to fund your vision.",
  },
  {
    title: "Get discovered. See your stories become films",
    body: "Showcase your work, track who's interested, and watch your stories get optioned and produced.",
  },
  {
    title: "Invest in entertainment with transparency and ease",
    body: "Browse curated projects, get AI-matched opportunities, and track your portfolio's performance.",
  },
]

export function Onboarding() {
  const { setPhase, role, setRole, name, setName } = useApp()
  const [stage, setStage] = useState<"role" | "splash" | "form" | "carousel">("role")
  const [slide, setSlide] = useState(0)
  const [localName, setLocalName] = useState("")

  function pickRole(r: Role) {
    setRole(r)
    setStage("splash")
  }

  function submitForm() {
    if (localName.trim()) setName(localName.trim().split(" ")[0])
    setStage("carousel")
  }

  function nextSlide() {
    if (slide < slides.length - 1) setSlide((s) => s + 1)
    else setPhase("app")
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background px-6 pb-10 pt-12">
      <div className="mx-auto w-full max-w-md flex-1">
        {stage === "role" && (
          <div className="animate-fade-up">
            <CommsLogo />
            <h2 className="mt-10 text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground">
              Welcome to Comms
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              How do you want to connect? Choose your role to personalize your experience.
            </p>
            <div className="mt-8 flex flex-col gap-4">
              {roleOptions.map(({ role: r, icon: Icon, accent }) => {
                const meta = roleMeta[r]
                return (
                  <button
                    key={r}
                    onClick={() => pickRole(r)}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 text-left transition-all hover:border-primary hover:shadow-lg active:scale-[0.98]"
                  >
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent">
                      <Icon className={cn("h-7 w-7", accent)} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-heading text-lg font-bold text-foreground">
                        {meta.label}
                      </span>
                      <span className="block text-sm text-muted-foreground">{meta.description}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {stage === "splash" && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            {role === "creator" && (
              <FilmmakerSplash />
            )}
            {role === "writer" && (
              <WriterSplash />
            )}
            {role === "investor" && (
              <InvestorSplash />
            )}
            <button
              onClick={() => setStage("form")}
              className="fixed bottom-8 left-6 right-6 max-w-md mx-auto text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              Skip this
            </button>
          </div>
        )}

        {stage === "form" && (
          <div className="animate-fade-up">
            <button
              onClick={() => setStage("role")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              ← Back
            </button>
            <h2 className="mt-6 font-heading text-3xl font-extrabold tracking-tight text-foreground">
              Create your account
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Setting up as a <span className="font-semibold text-primary">{roleMeta[role].label}</span>
            </p>
            <div className="mt-8 flex flex-col gap-5">
              <div className="grid gap-2">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  placeholder="e.g. Tunde Adewale"
                  value={localName}
                  onChange={(e) => setLocalName(e.target.value)}
                  className="h-12"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email or phone</Label>
                <Input id="email" placeholder="you@example.com" className="h-12" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" className="h-12" />
              </div>
              {role === "creator" && (
                <div className="grid gap-2">
                  <Label htmlFor="extra">Genres &amp; experience</Label>
                  <Input id="extra" placeholder="Drama, Thriller · 5 years" className="h-12" />
                </div>
              )}
              {role === "writer" && (
                <div className="grid gap-2">
                  <Label htmlFor="extra">Writing specialties</Label>
                  <Input id="extra" placeholder="Romance, Historical, Family" className="h-12" />
                </div>
              )}
              {role === "investor" && (
                <div className="grid gap-2">
                  <Label htmlFor="extra">Investment size &amp; institution</Label>
                  <Input id="extra" placeholder="₦100M - ₦500M · Amara Capital" className="h-12" />
                </div>
              )}
            </div>
            <Button onClick={submitForm} className="mt-8 h-12 w-full text-base font-semibold">
              Continue
            </Button>
          </div>
        )}

        {stage === "carousel" && (
          <div className="flex min-h-[70dvh] flex-col animate-fade-up">
            <div className="flex justify-center pt-4">
              <CommsLogo showText={false} size={56} />
            </div>
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="flex h-44 w-44 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/15 to-accent">
                {slide === 0 && <Clapperboard className="h-20 w-20 text-primary" />}
                {slide === 1 && <PenLine className="h-20 w-20 text-coral" />}
                {slide === 2 && <TrendingUp className="h-20 w-20 text-emerald" />}
              </div>
              <h2 className="mt-10 text-balance font-heading text-2xl font-extrabold tracking-tight text-foreground">
                {slides[slide].title}
              </h2>
              <p className="mt-3 max-w-sm text-pretty text-base leading-relaxed text-muted-foreground">
                {slides[slide].body}
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 py-6">
              {slides.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === slide ? "w-6 bg-primary" : "w-2 bg-border",
                  )}
                />
              ))}
            </div>
            <Button onClick={nextSlide} className="h-12 w-full text-base font-semibold">
              {slide < slides.length - 1 ? (
                "Next"
              ) : (
                <>
                  Let&apos;s get started <Check className="ml-1 h-5 w-5" />
                </>
              )}
            </Button>
            {slide < slides.length - 1 && (
              <button
                onClick={() => setPhase("app")}
                className="mt-3 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Skip
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
