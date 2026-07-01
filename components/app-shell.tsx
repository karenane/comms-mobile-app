"use client"

import { useApp } from "@/components/app-context"
import { SplashScreen } from "@/components/splash-screen"
import { PlatformSplash } from "@/components/splash/platform-splash"
import { Onboarding } from "@/components/onboarding"
import { BottomNav } from "@/components/bottom-nav"
import { HomeTab } from "@/components/tabs/home-tab"
import { StoriesTab } from "@/components/tabs/stories-tab"
import { ProjectsTab } from "@/components/tabs/projects-tab"
import { InvestorsTab } from "@/components/tabs/investors-tab"
import { ProfileTab } from "@/components/tabs/profile-tab"
import { ScrollArea } from "@/components/ui/scroll-area"

export function AppShell() {
  const { phase, tab } = useApp()

  return (
    <div className="flex min-h-dvh w-full justify-center bg-muted/40">
      {/* Mobile device frame */}
      <div className="relative flex min-h-dvh w-full max-w-md flex-col overflow-hidden bg-background shadow-2xl sm:my-0">
        {phase === "splash" ? (
          <SplashScreen />
        ) : phase === "role-splash" ? (
          <PlatformSplash />
        ) : phase === "onboarding" ? (
          <Onboarding />
        ) : (
          <>
            <ScrollArea className="h-dvh w-full">
              <div key={tab} className="animate-fade-up">
                {tab === "home" ? <HomeTab /> : null}
                {tab === "stories" ? <StoriesTab /> : null}
                {tab === "projects" ? <ProjectsTab /> : null}
                {tab === "investors" ? <InvestorsTab /> : null}
                {tab === "profile" ? <ProfileTab /> : null}
              </div>
            </ScrollArea>
            <BottomNav />
          </>
        )}
      </div>
    </div>
  )
}
