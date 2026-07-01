'use client'

import { useApp } from '@/components/app-context'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function InvestorSplash() {
  const { setPhase } = useApp()

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-900/30 via-slate-900 to-background flex flex-col">
      {/* Hero Image */}
      <div className="relative w-full h-64 overflow-hidden">
        <Image
          src="/splash/investor-hero.png"
          alt="Investor reviewing portfolio"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between px-6 py-8">
        {/* Text */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold text-foreground">Invest in African Stories</h1>
            <p className="text-lg text-muted-foreground">Discover high-potential entertainment projects and build a diversified portfolio with real returns</p>
          </div>

          {/* Benefits */}
          <div className="space-y-4 pt-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald/20 flex items-center justify-center pt-0.5">
                <span className="text-emerald font-bold text-sm">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Curated Opportunities</h3>
                <p className="text-sm text-muted-foreground">Access pre-vetted projects with strong commercial potential</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald/20 flex items-center justify-center pt-0.5">
                <span className="text-emerald font-bold text-sm">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Real Returns</h3>
                <p className="text-sm text-muted-foreground">Participate in film distribution and box office earnings</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald/20 flex items-center justify-center pt-0.5">
                <span className="text-emerald font-bold text-sm">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Full Transparency</h3>
                <p className="text-sm text-muted-foreground">Track project progress and returns in real-time</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Button
          onClick={() => setPhase('onboarding')}
          className="w-full h-12 bg-emerald hover:bg-emerald/90 text-emerald-foreground font-semibold text-base rounded-lg flex items-center justify-center gap-2"
        >
          Start Investing <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
