"use client"

import Image from "next/image"
import {
  Eye,
  Heart,
  Clapperboard,
  MessageCircle,
  Download,
  Share2,
  UserPlus,
  Send,
  X,
} from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { statusColor } from "@/components/cards/story-card"
import { useApp } from "@/components/app-context"
import { type Story, getWriter, formatCount } from "@/lib/data"
import { cn } from "@/lib/utils"

const sampleComments = [
  { name: "Tunde Adewale", text: "This is exactly the kind of bold story I want to direct. Reaching out!", avatar: "/people/tunde.png" },
  { name: "Amara Capital", text: "Strong commercial potential. We'd love to discuss funding.", avatar: "/people/amara.png" },
  { name: "David Okoro", text: "The third act twist is incredible. Beautifully written.", avatar: "/people/david.png" },
]

export function StoryDetailDialog({
  story,
  open,
  onOpenChange,
}: {
  story: Story | null
  open: boolean
  onOpenChange: (o: boolean) => void
}) {
  const { role } = useApp()
  if (!story) return null
  const writer = getWriter(story.writerId)
  const funded = Math.round((story.optioned / Math.max(story.filmmakersInterested, 1)) * 100)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[92dvh] gap-0 overflow-hidden p-0 sm:max-w-md"
      >
        <ScrollArea className="max-h-[92dvh]">
          <DialogTitle className="sr-only">{story.title}</DialogTitle>
          <div className="relative aspect-video w-full">
            <Image
              src={story.cover || "/placeholder.svg"}
              alt={`Cover art for ${story.title}`}
              fill
              sizes="480px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />
            {story.status !== "Published" && (
              <Badge className={cn("absolute left-3 top-3 border-0", statusColor[story.status])}>
                {story.status}
              </Badge>
            )}
            <button
              onClick={() => onOpenChange(false)}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 left-4 right-4">
              <h2 className="text-balance font-heading text-2xl font-extrabold leading-tight text-white">
                {story.title}
              </h2>
              {writer && (
                <p className="text-sm text-white/80">
                  Written by {writer.name} · {story.publishedAgo}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-5 p-5">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 gap-1.5">
                <UserPlus className="h-4 w-4" /> Follow
              </Button>
              <Button variant="outline" size="sm" className="flex-1 gap-1.5">
                <Download className="h-4 w-4" /> Download
              </Button>
              <Button variant="outline" size="sm" className="flex-1 gap-1.5">
                <Share2 className="h-4 w-4" /> Share
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {story.genres.map((g) => (
                <Badge key={g} variant="secondary" className="rounded-full">
                  {g}
                </Badge>
              ))}
              <Badge variant="outline" className="rounded-full">
                {story.type}
              </Badge>
              <Badge variant="outline" className="rounded-full">
                ~{story.lengthPages} pages
              </Badge>
            </div>

            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-muted-foreground">
                Description
              </h3>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-foreground">
                {story.description}
              </p>
            </div>

            {writer && (
              <div className="rounded-2xl border border-border bg-muted/40 p-4">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-muted-foreground">
                  About the Writer
                </h3>
                <div className="mt-3 flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={writer.avatar || "/placeholder.svg"} alt={writer.name} />
                    <AvatarFallback>{writer.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">{writer.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{writer.bio}</p>
                  </div>
                </div>
                <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
                  <span>
                    <span className="font-bold text-foreground">{writer.stats.published}</span> stories
                  </span>
                  <span>
                    <span className="font-bold text-foreground">{writer.stats.optioned}</span> optioned
                  </span>
                  <span>
                    <span className="font-bold text-foreground">{writer.stats.inProduction}</span> in production
                  </span>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Eye className="h-4 w-4" /> {formatCount(story.views)} views
              </span>
              <span className="flex items-center gap-1.5">
                <Heart className="h-4 w-4" /> {formatCount(story.likes)} likes
              </span>
              <span className="flex items-center gap-1.5 text-emerald">
                <Clapperboard className="h-4 w-4" /> {story.filmmakersInterested} interested
              </span>
              <span className="flex items-center gap-1.5">
                <MessageCircle className="h-4 w-4" /> {story.comments} comments
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {role === "creator" && (
                <Button className="h-12 w-full gap-2 text-base font-semibold">
                  <Clapperboard className="h-5 w-5" /> I Want to Adapt This
                </Button>
              )}
              {role === "investor" && (
                <Button className="h-12 w-full gap-2 bg-emerald text-base font-semibold text-emerald-foreground hover:bg-emerald/90">
                  <Heart className="h-5 w-5" /> I Want to Fund This
                </Button>
              )}
              <Button variant="outline" className="h-12 w-full gap-2 text-base font-medium">
                <Download className="h-5 w-5" /> Download Full Story
              </Button>
            </div>

            <Separator />

            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-muted-foreground">
                Comments
              </h3>
              <div className="mt-3 flex flex-col gap-4">
                {sampleComments.map((c) => (
                  <div key={c.name} className="flex gap-3">
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarImage src={c.avatar || "/placeholder.svg"} alt={c.name} />
                      <AvatarFallback>{c.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="rounded-2xl rounded-tl-sm bg-muted px-3 py-2">
                      <p className="text-xs font-semibold text-foreground">{c.name}</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2">
                <input
                  placeholder="Add a comment…"
                  className="h-10 flex-1 rounded-full border border-input bg-background px-4 text-sm outline-none focus:border-primary"
                />
                <Button size="icon" className="h-10 w-10 shrink-0 rounded-full">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
