"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, Clapperboard } from "lucide-react"
import { type Project, getStory, formatNaira } from "@/lib/data"
import { cn } from "@/lib/utils"

const statusStyles: Record<string, string> = {
  "Seeking Funding": "bg-emerald/15 text-emerald border-emerald/30",
  "Pre-Production": "bg-gold/20 text-gold-foreground border-gold/40",
  Filming: "bg-coral/15 text-coral border-coral/30",
  "Post-Production": "bg-primary/15 text-primary border-primary/30",
  Released: "bg-secondary text-secondary-foreground border-border",
}

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project
  onOpen: (project: Project) => void
}) {
  const pct = Math.min(100, Math.round((project.funded / project.budgetNeeded) * 100))
  const story = getStory(project.basedOnStoryId)

  return (
    <Card
      onClick={() => onOpen(project)}
      className="group cursor-pointer overflow-hidden p-0 transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <Image
          src={project.hero || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 480px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <Badge
          variant="outline"
          className={cn("absolute left-3 top-3 backdrop-blur", statusStyles[project.status])}
        >
          {project.status}
        </Badge>
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-heading text-lg font-semibold leading-tight text-white text-balance">
            {project.title}
          </h3>
          {story ? (
            <p className="mt-0.5 text-xs text-white/80">Based on &ldquo;{story.title}&rdquo;</p>
          ) : null}
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex flex-wrap gap-1.5">
          {project.genres.slice(0, 3).map((g) => (
            <Badge key={g} variant="secondary" className="text-[11px]">
              {g}
            </Badge>
          ))}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-semibold text-foreground">
              {formatNaira(project.funded)}
            </span>
            <span className="text-xs text-muted-foreground">
              of {formatNaira(project.budgetNeeded)}
            </span>
          </div>
          <Progress value={pct} className="h-2" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-medium text-emerald">{pct}% funded</span>
            <span>{project.investorCount} investors</span>
          </div>
        </div>

        <div className="flex items-center gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-3.5" />
            {project.teamSize} team
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clapperboard className="size-3.5" />
            {project.director}
          </span>
        </div>
      </div>
    </Card>
  )
}
