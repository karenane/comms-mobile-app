'use client'

import { useApp } from '@/components/app-context'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export function PlatformSplash() {
  const { setPhase } = useApp()
  const [showScrollHint, setShowScrollHint] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-background to-background flex flex-col">
      {/* Hero Image */}
      <div className="relative w-full h-64 overflow-hidden">
        <Image
          src="/splash/platform-hero.png"
          alt="Comms platform connection"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between px-6 py-8">
        {/* Text */}
        <div className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-extrabold text-foreground text-balance">
              Connecting Capital, Creators, and Stories
            </h1>
            <p className="text-lg text-muted-foreground">
              Welcome to Comms—the platform where African entertainment comes alive
            </p>
          </div>

          {/* Three Pillars */}
          <div className="grid grid-cols-3 gap-4 py-4">
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-primary">📹</div>
              <h3 className="font-semibold text-sm text-foreground">Creators</h3>
              <p className="text-xs text-muted-foreground">Fund & produce your vision</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-gold">📖</div>
              <h3 className="font-semibold text-sm text-foreground">Writers</h3>
              <p className="text-xs text-muted-foreground">Share & monetize stories</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-emerald">💰</div>
              <h3 className="font-semibold text-sm text-foreground">Investors</h3>
              <p className="text-xs text-muted-foreground">Discover & invest wisely</p>
            </div>
          </div>

          {/* How It Works */}
          <div className="space-y-3 pt-4">
            <h2 className="font-semibold text-foreground">How Comms Works</h2>
            <div className="space-y-2">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-sm text-primary">
                  1
                </div>
                <div>
                  <p className="font-medium text-foreground">Choose Your Role</p>
                  <p className="text-sm text-muted-foreground">Creator, Writer, or Investor</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-sm text-primary">
                  2
                </div>
                <div>
                  <p className="font-medium text-foreground">Build Your Profile</p>
                  <p className="text-sm text-muted-foreground">Showcase your work and interests</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-sm text-primary">
                  3
                </div>
                <div>
                  <p className="font-medium text-foreground">Connect & Collaborate</p>
                  <p className="text-sm text-muted-foreground">Find partners and opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="space-y-3">
          {showScrollHint && (
            <div className="text-center text-xs text-muted-foreground animate-pulse flex items-center justify-center gap-1">
              <ChevronDown className="w-4 h-4" />
              <span>Scroll to choose your role</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          )}
          <Button
            onClick={() => {
              setShowScrollHint(false)
              setPhase('splash')
            }}
            variant="outline"
            className="w-full h-12 font-semibold text-base rounded-lg"
          >
            Get Started
          </Button>
        </div>
      </div>
    </div>
  )
}
