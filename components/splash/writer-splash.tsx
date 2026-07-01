'use client'

import { useApp } from '@/components/app-context'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function WriterSplash() {
  const { setPhase } = useApp()

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-900/30 via-slate-900 to-background flex flex-col">
      {/* Hero Image */}
      <div className="relative w-full h-64 overflow-hidden">
        <Image
          src="/splash/writer-hero.png"
          alt="Writer at desk"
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
            <h1 className="text-4xl font-extrabold text-foreground">Your Story Deserves an Audience</h1>
            <p className="text-lg text-muted-foreground">Share your screenplays and connect with filmmakers and investors who are ready to produce</p>
          </div>

          {/* Benefits */}
          <div className="space-y-4 pt-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-coral/20 flex items-center justify-center pt-0.5">
                <span className="text-coral font-bold text-sm">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Showcase Your Work</h3>
                <p className="text-sm text-muted-foreground">Build your portfolio with published stories on a global stage</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-coral/20 flex items-center justify-center pt-0.5">
                <span className="text-coral font-bold text-sm">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Collaborate Globally</h3>
                <p className="text-sm text-muted-foreground">Connect with creators and investors from around the world</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-coral/20 flex items-center justify-center pt-0.5">
                <span className="text-coral font-bold text-sm">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Get Paid Fairly</h3>
                <p className="text-sm text-muted-foreground">Earn from your scripts and maintain your rights</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Button
          onClick={() => setPhase('onboarding')}
          className="w-full h-12 bg-coral hover:bg-coral/90 text-coral-foreground font-semibold text-base rounded-lg flex items-center justify-center gap-2"
        >
          Start Writing <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
