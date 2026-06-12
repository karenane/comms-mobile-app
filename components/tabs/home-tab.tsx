"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Sparkles,
  TrendingUp,
  Clapperboard,
  PenLine,
  Eye,
  Bookmark,
  ChevronRight,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { StoryCard } from "@/components/cards/story-card"
import { StoryDetailDialog } from "@/components/cards/story-detail-dialog"
import { TopBar } from "@/components/top-bar"
import { NotificationsSheet } from "@/components/notifications-sheet"
import { useApp } from "@/components/app-context"
import {
  stories,
  activity,
  getPerson,
  formatCount,
  formatNaira,
  projects,
  type Story,
} from "@/lib/data"

function SectionHeader({ icon: Icon, title, accent }: { icon: typeof Sparkles; title: string; accent?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between px-4">
      <h2 className="flex items-center gap-2 font-heading text-base font-bold text-foreground">
        <Icon className={`h-4 w-4 ${accent ?? "text-primary"}`} /> {title}
      </h2>
      <button className="flex items-center text-xs font-medium text-muted-foreground hover:text-primary">
        See all <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

const activityIcon = {
  adapting: Clapperboard,
  published: PenLine,
  invested: TrendingUp,
  trending: Sparkles,
  viewed: Eye,
}

export function HomeTab() {
  const { role, name } = useApp()
  const [active, setActive] = useState<Story | null>(null)
  const [open, setOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)

  const trending = [...stories].filter((s) => s.trendingRank).sort((a, b) => (a.trendingRank ?? 9) - (b.trendingRank ?? 9))
  const featured = trending.slice(0, 4)

  function openStory(s: Story) {
    setActive(s)
    setOpen(true)
  }

  return (
    <div className="pb-6">
      <TopBar onNotifications={() => setNotifOpen(true)} />

      {/* Featured carousel */}
      <section className="mt-2">
        <SectionHeader icon={Sparkles} title="Trending Stories This Week" accent="text-coral" />
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1">
          {featured.map((s) => {
            const writer = getPerson(s.writerId)
            return (
              <button
                key={s.id}
                onClick={() => openStory(s)}
                className="group relative h-52 w-72 shrink-0 overflow-hidden rounded-2xl text-left active:scale-[0.98]"
              >
                <Image
                  src={s.cover || "/placeholder.svg"}
                  alt={`Cover art for ${s.title}`}
                  fill
                  sizes="288px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <Badge className="absolute left-3 top-3 border-0 bg-coral text-coral-foreground">
                  #{s.trendingRank} Trending
                </Badge>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-balance font-heading text-lg font-extrabold leading-tight text-white">
                    {s.title}
                  </h3>
                  <p className="text-xs text-white/80">
                    {writer?.name} · {s.genres.join(", ")}
                  </p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-white/90">
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" /> {formatCount(s.views)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clapperboard className="h-3 w-3" /> {s.filmmakersInterested} interested
                    </span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Role-specific section */}
      {role === "creator" && (
        <section className="mt-6">
          <SectionHeader icon={Sparkles} title="Stories For You" />
          <div className="grid grid-cols-2 gap-3 px-4">
            {stories.slice(0, 4).map((s) => (
              <StoryCard key={s.id} story={s} onOpen={openStory} />
            ))}
          </div>
        </section>
      )}

      {role === "writer" && (
        <section className="mt-6 px-4">
          <h2 className="mb-3 flex items-center gap-2 font-heading text-base font-bold text-foreground">
            <PenLine className="h-4 w-4 text-coral" /> Featured: Your Work
          </h2>
          <button
            onClick={() => openStory(stories[0])}
            className="relative block h-44 w-full overflow-hidden rounded-2xl text-left"
          >
            <Image src={stories[0].cover || "/placeholder.svg"} alt={stories[0].title} fill sizes="480px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 text-white">
              <p className="text-xs text-white/80">Your most popular story</p>
              <h3 className="font-heading text-xl font-extrabold">{stories[0].title}</h3>
              <p className="text-sm text-white/90">{formatCount(stories[0].views)} views · {stories[0].filmmakersInterested} filmmakers interested</p>
            </div>
          </button>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Recent profile views</p>
              <p className="mt-1 font-heading text-2xl font-extrabold text-foreground">128</p>
              <p className="text-xs text-emerald">+24% this week</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Stories optioned</p>
              <p className="mt-1 font-heading text-2xl font-extrabold text-foreground">3</p>
              <p className="text-xs text-muted-foreground">1 in production</p>
            </div>
          </div>
        </section>
      )}

      {role === "investor" && (
        <section className="mt-6">
          <SectionHeader icon={Sparkles} title="Curated Opportunities" accent="text-emerald" />
          <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1">
            {projects.map((p) => (
              <div key={p.id} className="w-64 shrink-0 overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative h-28 w-full">
                  <Image src={p.hero || "/placeholder.svg"} alt={p.title} fill sizes="256px" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <Badge className="absolute left-2 top-2 border-0 bg-emerald text-emerald-foreground text-[10px]">
                    {p.status}
                  </Badge>
                </div>
                <div className="p-3">
                  <h3 className="font-heading text-sm font-bold text-foreground">{p.title}</h3>
                  <p className="text-xs text-muted-foreground">{p.genres.join(", ")}</p>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Need {formatNaira(p.budgetNeeded)}</span>
                    <span className="font-semibold text-emerald">
                      {Math.round((p.funded / p.budgetNeeded) * 100)}% funded
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Activity feed */}
      <section className="mt-7 px-4">
        <h2 className="mb-3 flex items-center gap-2 font-heading text-base font-bold text-foreground">
          <TrendingUp className="h-4 w-4 text-primary" /> Activity Feed
        </h2>
        <div className="flex flex-col gap-2.5">
          {activity.map((a) => {
            const person = getPerson(a.personId)
            const Icon = activityIcon[a.type]
            return (
              <div key={a.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
                <div className="relative shrink-0">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={person?.avatar || "/placeholder.svg"} alt={person?.name ?? ""} />
                    <AvatarFallback>{person?.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="h-2.5 w-2.5" />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-snug text-foreground">{a.text}</p>
                  <p className="text-xs text-muted-foreground">{a.timeAgo} ago</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <StoryDetailDialog story={active} open={open} onOpenChange={setOpen} />
      <NotificationsSheet open={notifOpen} onOpenChange={setNotifOpen} />
    </div>
  )
}
