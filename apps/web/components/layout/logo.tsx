import { cn } from "@/lib/utils";

export function Logo({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <span
      role="img"
      aria-label="RestroBro"
      style={{ width: size, height: size, fontSize: Math.max(12, Math.round(size * 0.44)) }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[var(--radius-card)] bg-primary font-display font-semibold leading-none text-primary-foreground select-none",
        className,
      )}
    >
      RB
    </span>
  );
}
