"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useApp } from "@/components/app-context"
import { notifications } from "@/lib/data"
import { Bell } from "lucide-react"
import { cn } from "@/lib/utils"

export function NotificationsSheet({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
}) {
  const { role } = useApp()
  const items = notifications.filter((n) => n.forRole === role)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-sm">
        <SheetHeader className="border-b">
          <SheetTitle className="font-heading text-lg font-bold">Notifications</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col">
          {items.map((n) => (
            <div
              key={n.id}
              className={cn(
                "flex items-start gap-3 border-b border-border px-4 py-3.5",
                n.unread && "bg-accent/40",
              )}
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Bell className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-relaxed text-foreground">{n.text}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{n.timeAgo} ago</p>
              </div>
              {n.unread && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-coral" />}
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
}
