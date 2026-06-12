"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { ProjectCard } from "@/components/cards/project-card"
import { ProjectDetailDialog } from "@/components/cards/project-detail-dialog"
import { useApp } from "@/components/app-context"
import { projects, type Project, type ProjectStatus, formatNaira } from "@/lib/data"
import { Plus, TrendingUp, Wallet } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const FILTERS: (ProjectStatus | "All")[] = [
  "All",
  "Seeking Funding",
  "Pre-Production",
  "Filming",
  "Post-Production",
  "Released",
]

export function ProjectsTab() {
  const { role } = useApp()
  const [filter, setFilter] = useState<ProjectStatus | "All">("All")
  const [selected, setSelected] = useState<Project | null>(null)
  const [open, setOpen] = useState(false)

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.status === filter)),
    [filter],
  )

  const openProject = (p: Project) => {
    setSelected(p)
    setOpen(true)
  }

  const totalSeeking = projects
    .filter((p) => p.status === "Seeking Funding")
    .reduce((sum, p) => sum + (p.budgetNeeded - p.funded), 0)

  return (
    <div className="space-y-5 px-4 pb-28 pt-3">
      <header className="space-y-1">
        <h1 className="font-heading text-2xl font-bold text-foreground">Projects</h1>
        <p className="text-sm text-muted-foreground">
          {role === "investor"
            ? "Fund the films shaping Nigerian cinema"
            : role === "creator"
              ? "Adaptations in development and production"
              : "Watch your stories come to life on screen"}
        </p>
      </header>

      {/* Role highlight banner */}
      {role === "investor" ? (
        <div className="flex items-center gap-3 rounded-xl border border-emerald/30 bg-emerald/10 p-4">
          <div className="flex size-10 items-center justify-center rounded-full bg-emerald/20">
            <Wallet className="size-5 text-emerald" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              {formatNaira(totalSeeking)} seeking funding
            </p>
            <p className="text-xs text-muted-foreground">
              Across {projects.filter((p) => p.status === "Seeking Funding").length} active projects
            </p>
          </div>
        </div>
      ) : role === "creator" ? (
        <Button
          className="w-full gap-2"
          size="lg"
          onClick={() => toast.success("New project draft created")}
        >
          <Plus className="size-4" />
          Start a new project
        </Button>
      ) : (
        <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 p-4">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/20">
            <TrendingUp className="size-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">2 of your stories optioned</p>
            <p className="text-xs text-muted-foreground">Filmmakers are adapting your work</p>
          </div>
        </div>
      )}

      {/* Filters */}
      <ScrollArea className="-mx-4 w-screen max-w-full">
        <div className="flex gap-2 px-4">
          {FILTERS.map((f) => (
            <Badge
              key={f}
              onClick={() => setFilter(f)}
              variant={filter === f ? "default" : "outline"}
              className={cn(
                "cursor-pointer whitespace-nowrap px-3 py-1.5 text-xs",
                filter === f ? "" : "bg-card",
              )}
            >
              {f}
            </Badge>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="opacity-0" />
      </ScrollArea>

      <div className="grid gap-4">
        {filtered.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={openProject} />
        ))}
        {filtered.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No projects in this stage yet.
          </p>
        ) : null}
      </div>

      <ProjectDetailDialog project={selected} open={open} onOpenChange={setOpen} />
    </div>
  )
}
