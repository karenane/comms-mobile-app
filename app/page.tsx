"use client"

import { AppProvider } from "@/components/app-context"
import { AppShell } from "@/components/app-shell"
import { Toaster } from "sonner"

export default function Page() {
  return (
    <AppProvider>
      <AppShell />
      <Toaster position="top-center" richColors />
    </AppProvider>
  )
}
