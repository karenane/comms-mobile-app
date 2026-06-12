"use client"

import Image from "next/image"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { useApp } from "@/components/app-context"
import {
  writers,
  creators,
  investors,
  roleMeta,
  formatCount,
  formatNaira,
  type Role,
} from "@/lib/data"
import {
  Settings,
  Moon,
  Sun,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  Pencil,
  Award,
  ChevronRight,
  RefreshCw,
  Star,
} from "lucide-react"
import { toast } from "sonner"

export function ProfileTab() {
  const { role, setRole, theme, toggleTheme, reset } = useApp()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [switchOpen, setSwitchOpen] = useState(false)

  const me =
    role === "writer" ? writers[0] : role === "creator" ? creators[0] : investors[0]

  return (
    <div className="pb-28">
      {/* Cover header */}
      <div className="relative h-32 bg-gradient-to-br from-primary via-primary/80 to-primary/50">
        <Button
          size="icon"
          variant="secondary"
          className="absolute right-4 top-4 size-9 rounded-full"
          onClick={() => setSettingsOpen(true)}
          aria-label="Open settings"
        >
          <Settings className="size-4" />
        </Button>
      </div>

      <div className="px-4">
        <div className="-mt-12 flex items-end justify-between">
          <Avatar className="size-24 ring-4 ring-background">
            <AvatarImage src={me.avatar || "/placeholder.svg"} alt={me.name} />
            <AvatarFallback className="text-2xl">{me.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <Button
            variant="outline"
            size="sm"
            className="mb-1 gap-1.5 bg-transparent"
            onClick={() => toast.success("Edit profile coming soon")}
          >
            <Pencil className="size-3.5" />
            Edit
          </Button>
        </div>

        <div className="mt-3">
          <div className="flex items-center gap-2">
            <h1 className="font-heading text-2xl font-bold text-foreground">{me.name}</h1>
            <Badge variant="secondary" className="capitalize">
              {roleMeta[role].label}
            </Badge>
          </div>
          {me.tagline ? (
            <p className="text-sm font-medium text-primary">{me.tagline}</p>
          ) : null}
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{me.bio}</p>
          <p className="mt-1 text-xs text-muted-foreground">{me.location}</p>
        </div>

        {/* Role-specific stats */}
        <div className="mt-5">
          {role === "writer" && "stats" in me && "published" in me.stats ? (
            <div className="grid grid-cols-4 gap-2">
              <MiniStat value={String(writers[0].stats.published)} label="Published" />
              <MiniStat value={String(writers[0].stats.optioned)} label="Optioned" />
              <MiniStat value={formatCount(writers[0].stats.totalViews)} label="Views" />
              <MiniStat value={formatCount(writers[0].stats.totalLikes)} label="Likes" />
            </div>
          ) : role === "creator" ? (
            <div className="grid grid-cols-4 gap-2">
              <MiniStat value={String(creators[0].stats.inDevelopment)} label="In Dev" />
              <MiniStat value={String(creators[0].stats.released)} label="Released" />
              <MiniStat value={String(creators[0].stats.teamMembers)} label="Team" />
              <MiniStat value={creators[0].stats.budgetManaged} label="Managed" />
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              <MiniStat value={String(investors[0].stats.filmsFunded)} label="Funded" />
              <MiniStat value={`+${investors[0].stats.roi}%`} label="ROI" accent />
              <MiniStat value={`${investors[0].stats.successRate}%`} label="Success" />
              <MiniStat value={investors[0].stats.totalInvested} label="Invested" />
            </div>
          )}
        </div>

        {/* Badges / specialties */}
        {role === "writer" ? (
          <div className="mt-5">
            <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-foreground">
              <Award className="size-4 text-gold" />
              Achievements
            </h2>
            <div className="flex flex-wrap gap-2">
              {writers[0].badges.map((b) => (
                <Badge key={b} className="gap-1 bg-gold/20 text-gold-foreground">
                  <Star className="size-3" />
                  {b}
                </Badge>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-5">
          <h2 className="mb-2 text-sm font-semibold text-foreground">
            {role === "writer" ? "Specialties" : role === "creator" ? "Genres" : "Preferred genres"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {(role === "writer"
              ? writers[0].specialties
              : role === "creator"
                ? creators[0].genres
                : investors[0].preferredGenres
            ).map((g) => (
              <Badge key={g} variant="outline" className="bg-card">
                {g}
              </Badge>
            ))}
          </div>
        </div>

        {/* Switch role CTA */}
        <Button
          variant="outline"
          className="mt-6 w-full gap-2 bg-transparent"
          onClick={() => setSwitchOpen(true)}
        >
          <RefreshCw className="size-4" />
          Switch role view
        </Button>
      </div>

      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        theme={theme}
        toggleTheme={toggleTheme}
        onSignOut={reset}
      />

      <SwitchRoleDialog
        open={switchOpen}
        onOpenChange={setSwitchOpen}
        current={role}
        onSelect={(r) => {
          setRole(r)
          setSwitchOpen(false)
          toast.success(`Now viewing as ${roleMeta[r].label}`)
        }}
      />
    </div>
  )
}

function MiniStat({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <Card className="p-3 text-center">
      <p className={`font-heading text-base font-bold ${accent ? "text-emerald" : "text-foreground"}`}>
        {value}
      </p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </Card>
  )
}

function SettingsDialog({
  open,
  onOpenChange,
  theme,
  toggleTheme,
  onSignOut,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  theme: "light" | "dark"
  toggleTheme: () => void
  onSignOut: () => void
}) {
  const rows = [
    { icon: Bell, label: "Notifications", desc: "Manage alerts" },
    { icon: Shield, label: "Privacy & Security", desc: "Control your data" },
    { icon: HelpCircle, label: "Help & Support", desc: "Get assistance" },
  ]
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>Manage your Comms preferences</DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-between rounded-xl border border-border p-3">
          <div className="flex items-center gap-3">
            {theme === "dark" ? (
              <Moon className="size-5 text-primary" />
            ) : (
              <Sun className="size-5 text-gold" />
            )}
            <div>
              <Label htmlFor="theme-toggle" className="text-sm font-medium">
                Dark mode
              </Label>
              <p className="text-xs text-muted-foreground">Switch the app theme</p>
            </div>
          </div>
          <Switch id="theme-toggle" checked={theme === "dark"} onCheckedChange={toggleTheme} />
        </div>

        <div className="space-y-1">
          {rows.map((r) => (
            <button
              key={r.label}
              onClick={() => toast.info(`${r.label} coming soon`)}
              className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-muted"
            >
              <r.icon className="size-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{r.label}</p>
                <p className="text-xs text-muted-foreground">{r.desc}</p>
              </div>
              <ChevronRight className="size-4 text-muted-foreground" />
            </button>
          ))}
        </div>

        <Separator />

        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-destructive hover:text-destructive"
          onClick={onSignOut}
        >
          <LogOut className="size-4" />
          Sign out
        </Button>
      </DialogContent>
    </Dialog>
  )
}

function SwitchRoleDialog({
  open,
  onOpenChange,
  current,
  onSelect,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  current: Role
  onSelect: (role: Role) => void
}) {
  const roles: Role[] = ["writer", "creator", "investor"]
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Switch role view</DialogTitle>
          <DialogDescription>
            Comms connects capital, creators, and stories. Preview each experience.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => onSelect(r)}
              className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                current === r ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
              }`}
            >
              <div className="flex-1">
                <p className="font-heading font-semibold capitalize text-foreground">
                  {roleMeta[r].label}
                </p>
                <p className="text-xs text-muted-foreground">{roleMeta[r].description}</p>
              </div>
              {current === r ? <Badge>Current</Badge> : <ChevronRight className="size-4 text-muted-foreground" />}
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
