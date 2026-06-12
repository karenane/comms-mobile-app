import { cn } from "@/lib/utils"

export function CommsLogo({
  className,
  showText = true,
  size = 32,
}: {
  className?: string
  showText?: boolean
  size?: number
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="40" height="40" rx="11" fill="var(--color-primary)" />
        <circle cx="14.5" cy="20" r="5.5" fill="var(--color-coral)" />
        <circle cx="25.5" cy="14.5" r="5.5" fill="var(--color-gold)" />
        <circle cx="25.5" cy="25.5" r="5.5" fill="var(--color-emerald)" />
      </svg>
      {showText && (
        <span className="font-heading text-xl font-extrabold tracking-tight text-foreground">
          Comms
        </span>
      )}
    </div>
  )
}
