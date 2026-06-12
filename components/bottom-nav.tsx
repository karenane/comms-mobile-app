"use client"

import { useApp, type TabKey } from "@/components/app-context"
import { Home, BookOpen, Clapperboard, Wallet, User } from "lucide-react"
import { cn } from "@/lib/utils"

const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "home", label: "Home", icon: Home },
  { key: "stories", label: "Stories", icon: BookOpen },
  { key: "projects", label: "Projects", icon: Clapperboard },
  { key: "investors", label: "Capital", icon: Wallet },
  { key: "profile", label: "Profile", icon: User },
]

export function BottomNav() {
  const { tab, setTab } = useApp()
  return (
    <nav className="absolute inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-md items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)]">
        {TABS.map(({ key, label, icon: Icon }) => {
          const active = tab === key
          return (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="relative flex flex-1 flex-col items-center gap-0.5 py-2.5"
              aria-label={label}
              aria-current={active ? "page" : undefined}
            >
              <Icon
                className={cn(
                  "size-5 transition-colors",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              />
              <span
                className={cn(
                  "text-[10px] font-medium transition-colors",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
              {active ? (
                <span className="absolute -top-px h-0.5 w-8 rounded-full bg-primary" />
              ) : null}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
