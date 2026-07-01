"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { Role } from "@/lib/data"

export type Phase = "splash" | "role-splash" | "onboarding" | "app"
export type TabKey = "home" | "stories" | "projects" | "investors" | "profile"
export type Theme = "light" | "dark"

interface AppState {
  phase: Phase
  setPhase: (p: Phase) => void
  role: Role
  setRole: (r: Role) => void
  name: string
  setName: (n: string) => void
  tab: TabKey
  setTab: (t: TabKey) => void
  theme: Theme
  toggleTheme: () => void
  reset: () => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("splash")
  const [role, setRole] = useState<Role>("creator")
  const [name, setName] = useState<string>("Tunde")
  const [tab, setTab] = useState<TabKey>("home")
  const [theme, setTheme] = useState<Theme>("light")

  function applyTheme(next: Theme) {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", next === "dark")
    }
  }

  function toggleTheme() {
    setTheme((t) => {
      const next: Theme = t === "dark" ? "light" : "dark"
      applyTheme(next)
      return next
    })
  }

  function reset() {
    applyTheme("light")
    setTheme("light")
    setRole("creator")
    setName("Tunde")
    setTab("home")
    setPhase("splash")
  }

  return (
    <AppContext.Provider
      value={{ phase, setPhase, role, setRole, name, setName, tab, setTab, theme, toggleTheme, reset }}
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
