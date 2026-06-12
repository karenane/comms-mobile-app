"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { Role } from "@/lib/data"

export type Phase = "splash" | "onboarding" | "app"
export type TabKey = "home" | "stories" | "projects" | "investors" | "profile"

interface AppState {
  phase: Phase
  setPhase: (p: Phase) => void
  role: Role
  setRole: (r: Role) => void
  name: string
  setName: (n: string) => void
  tab: TabKey
  setTab: (t: TabKey) => void
  dark: boolean
  toggleDark: () => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("splash")
  const [role, setRole] = useState<Role>("creator")
  const [name, setName] = useState<string>("Tunde")
  const [tab, setTab] = useState<TabKey>("home")
  const [dark, setDark] = useState(false)

  function toggleDark() {
    setDark((d) => {
      const next = !d
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", next)
      }
      return next
    })
  }

  return (
    <AppContext.Provider
      value={{ phase, setPhase, role, setRole, name, setName, tab, setTab, dark, toggleDark }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used within AppProvider")
  return ctx
}
