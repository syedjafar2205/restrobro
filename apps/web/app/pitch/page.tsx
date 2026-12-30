"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Maximize2, Minimize2, RotateCcw } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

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
              <span className="font-display text-lg font-semibold">RestroBro</span>
            </Link>
            <span className="hidden text-sm text-muted-foreground sm:inline">
              Live 4-screen pitch console
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={guestQrUrl}
              onChange={(e) => setGuestQrUrl(e.target.value)}
              placeholder="/order/<qrToken>"
              aria-label="Optional guest QR URL"
              className="h-9 w-48 rounded-[var(--radius-card)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-[var(--color-rule-2)]"
              onClick={() => setReloadKey((k) => k + 1)}
            >
              <RotateCcw className="size-3.5" />
              Reload all
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-[var(--color-rule-2)]"
              nativeButton={false}
              render={<Link href="/playbook" />}
            >
              Playbook
            </Button>
          </div>
        </div>
      </header>

      <main
        className={
          focusedId
            ? "mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 gap-4 p-4"
            : "mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 gap-4 p-4 lg:grid-cols-2"
        }
      >
        {visiblePanes.map((pane) => (
          <section
            key={`${pane.id}-${reloadKey}`}
            className="flex min-h-[420px] flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-[var(--color-paper-2)]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2.5">
              <div>
                <h2 className="font-display text-base font-semibold leading-tight text-foreground">
                  {pane.title}
                </h2>
                <p className="text-xs text-muted-foreground">{pane.subtitle}</p>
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
                  className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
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
    </div>
  );
}
