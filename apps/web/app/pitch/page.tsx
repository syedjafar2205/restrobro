"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Maximize2, Minimize2, RotateCcw } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/hooks/use-auth";

interface ScreenPane {
  id: string;
  title: string;
  subtitle: string;
  src: string;
}

const DEFAULT_PANES: ScreenPane[] = [
  {
    id: "pos",
    title: "POS & Billing",
    subtitle: "Waiter or cashier counter screen",
    src: "/pos",
  },
  {
    id: "kds",
    title: "Kitchen Display (KDS)",
    subtitle: "Live station tickets & timers",
    src: "/kds",
  },
  {
    id: "tables",
    title: "Tables & QR Codes",
    subtitle: "Live floor plan & session codes",
    src: "/tables",
  },
  {
    id: "dashboard",
    title: "Owner Dashboard",
    subtitle: "Sales KPIs, stock & staff reports",
    src: "/dashboard",
  },
];

export default function PitchConsolePage() {
  const { data, isLoading } = useCurrentUser();
  const isSignedIn = Boolean(data?.user);
  const [guestQrUrl, setGuestQrUrl] = useState("/customer-display");
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const panes = DEFAULT_PANES.map((p) =>
    p.id === "pos" && guestQrUrl !== "/customer-display"
      ? { ...p, title: "Guest QR Menu", subtitle: "Phone ordering preview", src: guestQrUrl }
      : p,
  );

  const visiblePanes = focusedId ? panes.filter((p) => p.id === focusedId) : panes;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border bg-background px-6 py-3">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <Logo size={28} />
              <span className="font-display text-lg font-normal">RestroBro</span>
            </Link>
            <span className="hallmark-caption hidden sm:inline">
              Live 4-screen pitch console
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isSignedIn && (
              <>
                <input
                  type="text"
                  value={guestQrUrl}
                  onChange={(e) => setGuestQrUrl(e.target.value)}
                  placeholder="/order/<qrToken>"
                  aria-label="Optional guest QR URL"
                  className="h-9 w-48 border border-foreground bg-[var(--color-paper-2)] px-3 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
                />
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full border-foreground"
                  onClick={() => setReloadKey((k) => k + 1)}
                >
                  <RotateCcw className="size-3.5" />
                  Reload all
                </Button>
              </>
            )}
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-foreground"
              nativeButton={false}
              render={<Link href="/playbook" />}
            >
              Playbook
            </Button>
          </div>
        </div>
      </header>

      {isLoading ? (
        <main className="flex flex-1 items-center justify-center p-6">
          <p className="text-sm text-muted-foreground">Loading pitch console…</p>
        </main>
      ) : !isSignedIn ? (
        <main className="flex flex-1 items-center justify-center px-6 py-16">
          <div className="solstice-well w-full max-w-lg p-9 text-center">
            <div className="flex justify-center">
              <Logo size={44} />
            </div>
            <h1 className="mt-5 font-display text-3xl font-normal text-foreground">
              Sign in once to launch all 4 live screens.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-2)]">
              After signing in, this console opens POS & Billing, Kitchen Display (KDS), Tables & QR Codes, and Owner Dashboard side-by-side for your 5-minute restaurant demo.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <Button
                size="lg"
                className="h-11 rounded-full px-7 text-base"
                nativeButton={false}
                render={<Link href="/login?next=/pitch" />}
              >
                Sign in
              </Button>
              <Link href="/signup" className="btn-solstice-link">
                Create restaurant account
              </Link>
            </div>
          </div>
        </main>
      ) : (
        <main
          className={
            focusedId
              ? "mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 gap-4 p-4"
              : "mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 gap-4 p-4 lg:h-[calc(100vh-64px)] lg:grid-cols-2 lg:grid-rows-2"
          }
        >
          {visiblePanes.map((pane) => (
            <section
              key={`${pane.id}-${reloadKey}`}
              className="flex min-h-[380px] flex-col overflow-hidden border border-border bg-[var(--color-paper-2)] lg:min-h-0"
            >
              <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2">
                <div>
                  <h2 className="font-display text-base font-normal leading-tight text-foreground">
                    {pane.title}
                  </h2>
                  <p className="hallmark-caption">{pane.subtitle}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={focusedId === pane.id ? "Exit focus" : "Focus screen"}
                    onClick={() => setFocusedId(focusedId === pane.id ? null : pane.id)}
                  >
                    {focusedId === pane.id ? (
                      <Minimize2 className="size-3.5" />
                    ) : (
                      <Maximize2 className="size-3.5" />
                    )}
                  </Button>
                  <a
                    href={pane.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${pane.title} in new tab`}
                    className="inline-flex size-8 items-center justify-center text-muted-foreground hover:text-foreground"
                  >
                    <ExternalLink className="size-3.5" />
                  </a>
                </div>
              </div>
              <iframe
                src={pane.src}
                title={pane.title}
                className="w-full flex-1 bg-background"
              />
            </section>
          ))}
        </main>
      )}
    </div>
  );
}
