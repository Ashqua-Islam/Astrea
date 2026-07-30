import { cn } from "@/lib/utils";

export function AstreaLogo({ className, showWordmark = true }: { className?: string; showWordmark?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="14" fill="none" stroke="var(--brand)" strokeWidth="2" />
        <path
          d="M16 4.5 18.9 13.1 27.5 16 18.9 18.9 16 27.5 13.1 18.9 4.5 16 13.1 13.1Z"
          fill="var(--brand)"
        />
        <circle cx="16" cy="16" r="2.4" fill="var(--background)" />
      </svg>
      {showWordmark ? (
        <span className="font-display text-xl font-semibold tracking-[0.18em] text-foreground">ASTREA</span>
      ) : null}
    </span>
  );
}
