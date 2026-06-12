"use client"

import Image from "next/image"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { useApp } from "@/components/app-context"
import {
  type Project,
  getStory,
  getCreator,
  formatNaira,
} from "@/lib/data"
import {
  Users,
  Calendar,
  Film,
  TrendingUp,
  Wallet,
  CheckCircle2,
  Clapperboard,
} from "lucide-react"
import { toast } from "sonner"

export function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
}: {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { role } = useApp()
  if (!project) return null

  const pct = Math.min(100, Math.round((project.funded / project.budgetNeeded) * 100))
  const remaining = Math.max(0, project.budgetNeeded - project.funded)
  const story = getStory(project.basedOnStoryId)
  const creator = getCreator(project.creatorId)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] gap-0 overflow-hidden p-0 sm:max-w-lg">
        <ScrollArea className="max-h-[92dvh]">
          <DialogTitle className="sr-only">{project.title}</DialogTitle>
          <div className="relative aspect-video w-full">
            <Image
              src={project.hero || "/placeholder.svg"}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 512px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <Badge className="mb-2 bg-emerald text-emerald-foreground">{project.status}</Badge>
              <h2 className="font-heading text-2xl font-bold text-white text-balance">
                {project.title}
              </h2>
              {story ? (
                <p className="text-sm text-white/80">Based on &ldquo;{story.title}&rdquo;</p>
              ) : null}
            </div>
          </div>

          <div className="space-y-5 p-5">
            {/* Funding */}
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-baseline justify-between">
                <span className="font-heading text-xl font-bold text-foreground">
                  {formatNaira(project.funded)}
                </span>
                <span className="text-sm text-muted-foreground">
                  raised of {formatNaira(project.budgetNeeded)}
                </span>
              </div>
              <Progress value={pct} className="my-3 h-2.5" />
              <div className="grid grid-cols-3 gap-2 text-center">
                <Stat label="Funded" value={`${pct}%`} accent="text-emerald" />
                <Stat label="Investors" value={String(project.investorCount)} />
                <Stat label="Remaining" value={formatNaira(remaining)} />
              </div>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>

            <div className="flex flex-wrap gap-1.5">
              {project.genres.map((g) => (
                <Badge key={g} variant="secondary">
                  {g}
                </Badge>
              ))}
            </div>

            <Separator />

            {/* Team */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Detail icon={Clapperboard} label="Director" value={project.director} />
              <Detail icon={Film} label="Producer" value={project.producer} />
              <Detail icon={Users} label="Team size" value={`${project.teamSize} people`} />
              <Detail icon={Calendar} label="Est. completion" value={project.estCompletion} />
            </div>

            {creator ? (
              <div className="flex items-center gap-3 rounded-xl border border-border p-3">
                <Avatar className="size-11">
                  <AvatarImage src={creator.avatar || "/placeholder.svg"} alt={creator.name} />
                  <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{creator.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {creator.yearsExperience} yrs · {creator.stats.released} films released
                  </p>
                </div>
              </div>
            ) : null}

            <Separator />

            {/* Role-specific CTA */}
            {role === "investor" ? (
              <div className="space-y-2">
                <Button
                  className="w-full gap-2 bg-emerald text-emerald-foreground hover:bg-emerald/90"
                  size="lg"
                  onClick={() => toast.success("Investment interest sent", { description: project.title })}
                >
                  <Wallet className="size-4" />
                  Invest in this project
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  Projected ROI shared after due diligence
                </p>
              </div>
            ) : role === "creator" ? (
              <Button
                className="w-full gap-2"
                size="lg"
                variant="outline"
                onClick={() => toast.success("Collaboration request sent")}
              >
                <Users className="size-4" />
                Request to collaborate
              </Button>
            ) : (
              <Button
                className="w-full gap-2"
                size="lg"
                variant="outline"
                onClick={() => toast.success("Following project updates")}
              >
                <TrendingUp className="size-4" />
                Follow this adaptation
              </Button>
            )}

            <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <CheckCircle2 className="size-3.5 text-emerald" />
              Verified project on Comms
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div>
      <p className={`font-heading text-base font-bold ${accent ?? "text-foreground"}`}>{value}</p>
      <p className="text-[11px] text-muted-foreground">{label}</p>
    </div>
  )
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
      <div className="min-w-0">
        <p className="text-[11px] text-muted-foreground">{label}</p>
        <p className="truncate font-medium text-foreground">{value}</p>
      </div>
    </div>
  )
}
