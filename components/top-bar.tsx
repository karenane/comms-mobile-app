"use client"

import { Search, Bell } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useApp } from "@/components/app-context"
import { roleMeta, notifications } from "@/lib/data"

export function TopBar({
  onSearch,
  onNotifications,
}: {
  onSearch?: () => void
  onNotifications?: () => void
}) {
  const { name, role } = useApp()
  const unread = notifications.filter((n) => n.forRole === role && n.unread).length

  return (
    <header className="sticky top-0 z-30 bg-background/85 px-4 pb-3 pt-4 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">Welcome back</p>
          <h1 className="truncate font-heading text-xl font-extrabold tracking-tight text-foreground">
            {name} <span className="text-primary">·</span>{" "}
            <span className="text-sm font-semibold text-muted-foreground">{roleMeta[role].label}</span>
          </h1>
        </div>
        <button
          onClick={onNotifications}
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:bg-accent"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-coral px-1 text-[10px] font-bold text-coral-foreground">
              {unread}
            </span>
          )}
        </button>
      </div>
      <button
        onClick={onSearch}
        className="mt-3 flex w-full items-center gap-2 rounded-full border border-border bg-muted px-4 py-2.5 text-sm text-muted-foreground transition hover:bg-accent"
      >
        <Search className="h-4 w-4" />
        Search stories, creators, projects…
      </button>
    </header>
  )
}
