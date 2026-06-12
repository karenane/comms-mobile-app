"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Plus,
  Eye,
  Heart,
  Clapperboard,
  MoreVertical,
  Search,
  SlidersHorizontal,
  Upload,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { StoryCard, statusColor } from "@/components/cards/story-card"
import { StoryDetailDialog } from "@/components/cards/story-detail-dialog"
import { useApp } from "@/components/app-context"
import { stories, GENRES, formatCount, type Story } from "@/lib/data"
import { cn } from "@/lib/utils"

const browseFilters = ["All", "Trending", "Drama", "Thriller", "Romance", "Sci-Fi", "Historical"]
const sortOptions = ["Trending", "New", "Most Viewed", "Most Optioned"]

export function StoriesTab() {
  const { role } = useApp()
  const [active, setActive] = useState<Story | null>(null)
  const [open, setOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [filter, setFilter] = useState("All")
  const [query, setQuery] = useState("")

  function openStory(s: Story) {
    setActive(s)
    setOpen(true)
  }

  // Writers see their own stories (w1 = Chioma demo author)
  const myStories = stories.filter((s) => s.writerId === "w1")

  const filtered = stories.filter((s) => {
    const matchQuery =
      !query ||
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.genres.some((g) => g.toLowerCase().includes(query.toLowerCase()))
    const matchFilter =
      filter === "All" ||
      (filter === "Trending" && s.status === "Trending") ||
      s.genres.includes(filter)
    return matchQuery && matchFilter
  })

  return (
    <div className="px-4 pb-6 pt-5">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground">
          {role === "writer" ? "My Stories" : "Browse Stories"}
        </h1>
        {role === "writer" && (
          <Button onClick={() => setCreateOpen(true)} size="sm" className="gap-1.5 rounded-full">
            <Plus className="h-4 w-4" /> Create
          </Button>
        )}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        {role === "writer"
          ? "Manage your portfolio and track engagement"
          : "Discover screenplays, treatments, and ideas from talented writers"}
      </p>

      {role === "writer" ? (
        <>
          <div className="mt-5 grid grid-cols-3 gap-3">
            <StatPill label="Published" value={myStories.length} />
            <StatPill label="Optioned" value={myStories.filter((s) => s.optioned > 0).length} />
            <StatPill label="In Production" value={myStories.filter((s) => s.status === "In Production").length} />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {myStories.map((s) => (
              <div key={s.id} className="relative overflow-hidden rounded-2xl border border-border bg-card">
                <button onClick={() => openStory(s)} className="block w-full text-left">
                  <div className="relative aspect-[4/3] w-full">
                    <Image src={s.cover || "/placeholder.svg"} alt={s.title} fill sizes="200px" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    {s.status !== "Published" && (
                      <Badge className={cn("absolute left-2 top-2 border-0 text-[10px]", statusColor[s.status])}>
                        {s.status}
                      </Badge>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="line-clamp-1 font-heading text-sm font-bold text-foreground">{s.title}</h3>
                    <p className="text-xs text-muted-foreground">{s.type}</p>
                    <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{formatCount(s.views)}</span>
                      <span className="flex items-center gap-1"><Clapperboard className="h-3.5 w-3.5 text-emerald" />{s.optioned}</span>
                      <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5" />{formatCount(s.likes)}</span>
                    </div>
                  </div>
                </button>
                <button className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm" aria-label="More options">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="mt-4 flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-full border border-border bg-muted px-4 py-2.5">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, writer, keyword"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card" aria-label="Filters">
              <SlidersHorizontal className="h-4 w-4 text-foreground" />
            </button>
          </div>
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
            {browseFilters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
                  filter === f
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:bg-accent",
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {filtered.map((s) => (
              <StoryCard key={s.id} story={s} onOpen={openStory} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="mt-10 text-center text-sm text-muted-foreground">No stories match your search.</p>
          )}
        </>
      )}

      <StoryDetailDialog story={active} open={open} onOpenChange={setOpen} />
      <CreateStoryDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  )
}

function StatPill({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-3 text-center">
      <p className="font-heading text-2xl font-extrabold text-primary">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}

function CreateStoryDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])

  function toggleGenre(g: string) {
    setSelectedGenres((prev) => (prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl font-extrabold">Create New Story</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Story title</Label>
            <Input id="title" placeholder="e.g. The Lagos Uprising" className="h-11" />
          </div>
          <div className="grid gap-2">
            <Label>Story type</Label>
            <Select defaultValue="Full Screenplay">
              <SelectTrigger className="h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Full Screenplay">Full Screenplay</SelectItem>
                <SelectItem value="Treatment">Treatment</SelectItem>
                <SelectItem value="Synopsis">Synopsis</SelectItem>
                <SelectItem value="Idea">Idea</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Genres</Label>
            <div className="flex flex-wrap gap-2">
              {GENRES.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => toggleGenre(g)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition",
                    selectedGenres.includes(g)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground",
                  )}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="desc">Description</Label>
            <Textarea id="desc" rows={4} placeholder="Tell filmmakers and investors what your story is about…" />
          </div>
          <div className="grid gap-2">
            <Label>Upload file</Label>
            <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-muted/40 py-7 text-center">
              <Upload className="h-6 w-6 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Drop your .pdf, .doc or .docx here</p>
              <Button variant="outline" size="sm">Browse files</Button>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-3">
            <div>
              <p className="text-sm font-medium text-foreground">Privacy</p>
              <p className="text-xs text-muted-foreground">Public stories appear in Browse</p>
            </div>
            <Select defaultValue="public">
              <SelectTrigger className="h-9 w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public</SelectItem>
                <SelectItem value="private">Request access</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="h-12 w-full text-base font-semibold" onClick={() => onOpenChange(false)}>
            Publish Story
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
