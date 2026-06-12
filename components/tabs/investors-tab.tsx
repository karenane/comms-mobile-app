"use client"

import Image from "next/image"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { useApp } from "@/components/app-context"
import {
  investors,
  projects,
  type Investor,
  formatNaira,
  getStory,
} from "@/lib/data"
import { Building2, MapPin, TrendingUp, BadgeCheck, Wallet, Target } from "lucide-react"
import { toast } from "sonner"

const portfolioData = [
  { month: "Jan", value: 12 },
  { month: "Feb", value: 19 },
  { month: "Mar", value: 28 },
  { month: "Apr", value: 41 },
  { month: "May", value: 55 },
  { month: "Jun", value: 78 },
]

export function InvestorsTab() {
  const { role } = useApp()
  return role === "investor" ? <InvestorDashboard /> : <InvestorDirectory />
}

function InvestorDashboard() {
  const me = investors[0]
  const myProjects = projects.filter((p) => p.status !== "Released").slice(0, 3)
  const totalInvested = 145_000_000

  return (
    <div className="space-y-5 px-4 pb-28 pt-3">
      <header className="space-y-1">
        <h1 className="font-heading text-2xl font-bold text-foreground">Portfolio</h1>
        <p className="text-sm text-muted-foreground">Track your entertainment investments</p>
      </header>

      <div className="grid grid-cols-2 gap-3">
        <StatCard icon={Wallet} label="Total Invested" value={formatNaira(totalInvested)} tint="primary" />
        <StatCard icon={TrendingUp} label="Avg. ROI" value={`+${me.stats.roi}%`} tint="emerald" />
        <StatCard icon={Target} label="Films Funded" value={String(me.stats.filmsFunded)} tint="gold" />
        <StatCard icon={BadgeCheck} label="Success Rate" value={`${me.stats.successRate}%`} tint="coral" />
      </div>

      <Card className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">Portfolio growth</p>
            <p className="text-xs text-muted-foreground">Cumulative returns (₦M)</p>
          </div>
          <Badge className="bg-emerald/15 text-emerald">+78%</Badge>
        </div>
        <ChartContainer
          config={{ value: { label: "Value", color: "var(--chart-2)" } }}
          className="h-40 w-full"
        >
          <AreaChart data={portfolioData} margin={{ left: 0, right: 0, top: 4, bottom: 0 }}>
            <defs>
              <linearGradient id="fillValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-value)" stopOpacity={0.6} />
                <stop offset="95%" stopColor="var(--color-value)" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} fontSize={11} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="value"
              type="monotone"
              stroke="var(--color-value)"
              strokeWidth={2}
              fill="url(#fillValue)"
            />
          </AreaChart>
        </ChartContainer>
      </Card>

      <div>
        <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">Active investments</h2>
        <div className="space-y-3">
          {myProjects.map((p) => {
            const pct = Math.min(100, Math.round((p.funded / p.budgetNeeded) * 100))
            const story = getStory(p.basedOnStoryId)
            return (
              <Card key={p.id} className="flex gap-3 overflow-hidden p-3">
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg">
                  <Image src={p.hero || "/placeholder.svg"} alt={p.title} fill className="object-cover" sizes="96px" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-foreground">{p.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {story ? story.title : p.status}
                  </p>
                  <Progress value={pct} className="mt-2 h-1.5" />
                  <p className="mt-1 text-[11px] text-emerald">{pct}% funded · {p.status}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function InvestorDirectory() {
  const [connected, setConnected] = useState<Record<string, boolean>>({})

  return (
    <div className="space-y-5 px-4 pb-28 pt-3">
      <header className="space-y-1">
        <h1 className="font-heading text-2xl font-bold text-foreground">Investors</h1>
        <p className="text-sm text-muted-foreground">
          Connect with capital backing Nigerian stories
        </p>
      </header>

      <div className="space-y-4">
        {investors.map((inv) => (
          <InvestorCard
            key={inv.id}
            investor={inv}
            connected={!!connected[inv.id]}
            onConnect={() => {
              setConnected((c) => ({ ...c, [inv.id]: true }))
              toast.success("Connection request sent", { description: inv.name })
            }}
          />
        ))}
      </div>
    </div>
  )
}

function InvestorCard({
  investor,
  connected,
  onConnect,
}: {
  investor: Investor
  connected: boolean
  onConnect: () => void
}) {
  return (
    <Card className="p-4">
      <div className="flex gap-3">
        <Avatar className="size-14 ring-2 ring-emerald/20">
          <AvatarImage src={investor.avatar || "/placeholder.svg"} alt={investor.name} />
          <AvatarFallback>{investor.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate font-heading font-semibold text-foreground">{investor.name}</h3>
            {investor.isInstitution ? <BadgeCheck className="size-4 shrink-0 text-emerald" /> : null}
          </div>
          <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
            <Building2 className="size-3" />
            {investor.company}
          </p>
          <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
            <MapPin className="size-3" />
            {investor.location}
          </p>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{investor.bio}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {investor.preferredGenres.map((g) => (
          <Badge key={g} variant="secondary" className="text-[11px]">
            {g}
          </Badge>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-muted/50 p-3 text-center">
        <div>
          <p className="font-heading text-sm font-bold text-foreground">{investor.stats.filmsFunded}</p>
          <p className="text-[10px] text-muted-foreground">Funded</p>
        </div>
        <div>
          <p className="font-heading text-sm font-bold text-emerald">+{investor.stats.roi}%</p>
          <p className="text-[10px] text-muted-foreground">Avg ROI</p>
        </div>
        <div>
          <p className="font-heading text-sm font-bold text-foreground">{investor.stats.successRate}%</p>
          <p className="text-[10px] text-muted-foreground">Success</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Range: {investor.investmentRange}</span>
        <Button
          size="sm"
          variant={connected ? "secondary" : "default"}
          disabled={connected}
          onClick={onConnect}
          className={connected ? "" : "bg-emerald text-emerald-foreground hover:bg-emerald/90"}
        >
          {connected ? "Request sent" : "Connect"}
        </Button>
      </div>
    </Card>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
  tint,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  tint: "primary" | "emerald" | "gold" | "coral"
}) {
  const tints: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    emerald: "bg-emerald/10 text-emerald",
    gold: "bg-gold/20 text-gold-foreground",
    coral: "bg-coral/10 text-coral",
  }
  return (
    <Card className="p-4">
      <div className={`mb-2 flex size-9 items-center justify-center rounded-full ${tints[tint]}`}>
        <Icon className="size-4.5" />
      </div>
      <p className="font-heading text-xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </Card>
  )
}
