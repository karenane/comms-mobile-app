'use client'

import { useApp } from '@/components/app-context'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function FilmmakerSplash() {
  const { setPhase } = useApp()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-background flex flex-col">
      {/* Hero Image */}
      <div className="relative w-full h-64 overflow-hidden">
        <Image
          src="/splash/filmmaker-hero.png"
          alt="Filmmaker on set"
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
            <h1 className="text-4xl font-extrabold text-foreground">Bring Your Vision to Life</h1>
            <p className="text-lg text-muted-foreground">Fund your next masterpiece and connect with investors who believe in your story</p>
          </div>

          {/* Benefits */}
          <div className="space-y-4 pt-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center pt-0.5">
                <span className="text-primary font-bold text-sm">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Secure Funding</h3>
                <p className="text-sm text-muted-foreground">Connect with investors ready to back your projects</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center pt-0.5">
                <span className="text-primary font-bold text-sm">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Own Your Story</h3>
                <p className="text-sm text-muted-foreground">Keep creative control while building your empire</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center pt-0.5">
                <span className="text-primary font-bold text-sm">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Real Results</h3>
                <p className="text-sm text-muted-foreground">Track your projects from development to distribution</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Button
          onClick={() => setPhase('onboarding')}
          className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base rounded-lg flex items-center justify-center gap-2"
        >
          Start Filming <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
