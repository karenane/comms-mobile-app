"use client"

import Image from "next/image"
import { Eye, Heart, Clapperboard, MessageCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { type Story, getWriter, formatCount } from "@/lib/data"
import { cn } from "@/lib/utils"

const statusColor: Record<string, string> = {
  Trending: "bg-coral text-coral-foreground",
  Optioned: "bg-gold text-gold-foreground",
  "In Production": "bg-emerald text-emerald-foreground",
  Released: "bg-primary text-primary-foreground",
  Published: "bg-secondary text-secondary-foreground",
}

export function StoryCard({
  story,
  onOpen,
}: {
  story: Story
  onOpen: (s: Story) => void
}) {
  const writer = getWriter(story.writerId)
  return (
    <button
      onClick={() => onOpen(story)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-left transition-all hover:shadow-lg active:scale-[0.98]"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <Image
          src={story.cover || "/placeholder.svg"}
          alt={`Cover art for ${story.title}`}
          fill
          sizes="(max-width: 480px) 50vw, 200px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
        {story.status !== "Published" && (
          <Badge className={cn("absolute right-2 top-2 border-0 text-xs", statusColor[story.status])}>
            {story.status}
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="line-clamp-2 font-heading text-sm font-bold leading-snug text-foreground">
          {story.title}
        </h3>
        <p className="text-xs text-muted-foreground">{story.type}</p>
        <div className="flex flex-wrap gap-1">
          {story.genres.map((g) => (
            <span key={g} className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium text-accent-foreground">
              {g}
            </span>
          ))}
        </div>
        {writer && <p className="mt-0.5 truncate text-xs text-muted-foreground">By {writer.name}</p>}
        <div className="mt-auto flex items-center gap-3 pt-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" /> {formatCount(story.views)}
          </span>
          <span className="flex items-center gap-1">
            <Heart className="h-3.5 w-3.5" /> {formatCount(story.likes)}
          </span>
          {story.optioned > 0 && (
            <span className="flex items-center gap-1 text-emerald">
              <Clapperboard className="h-3.5 w-3.5" /> {story.optioned}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}

export { statusColor }
