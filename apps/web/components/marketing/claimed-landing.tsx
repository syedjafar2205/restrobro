import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

// Shown at "/" once this self-hosted instance already has a restaurant set up.
export function ClaimedLanding() {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-6 py-24 text-center sm:px-10">
      <Logo size={48} />
      <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-foreground">
        RestroBro
      </h1>
      <p className="mt-3 max-w-sm text-base text-muted-foreground">
        This instance is ready. Sign in to open your floor plan, POS, and kitchen display.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button
          size="lg"
          className="h-11 rounded-full px-6"
          nativeButton={false}
          render={<Link href="/login" />}
        >
          Sign in
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="h-11 rounded-full border-[var(--color-rule-2)] px-6"
          nativeButton={false}
          render={<Link href="/docs" />}
        >
          Documentation
        </Button>
      </div>
    </div>
  );
}
