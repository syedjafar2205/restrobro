"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PosMockup } from "@/components/marketing/pos-mockup";

export function Hero() {
  return (
    <section className="px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <h1 className="max-w-[14ch] font-display text-[clamp(2.75rem,5vw+0.75rem,5rem)] font-semibold leading-[1.03] tracking-[var(--tracking-display)] text-foreground">
            Restaurant software you own outright.
          </h1>
          <p className="mt-6 max-w-[42ch] text-[clamp(1.0625rem,0.35vw+1rem,1.25rem)] leading-relaxed text-muted-foreground">
            Self-hosted POS, kitchen display, tables, QR ordering, and billing on your local server.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              className="h-12 rounded-full px-6 text-base font-medium"
              nativeButton={false}
              render={<Link href="/signup" />}
            >
              Start setup
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-[var(--color-rule-2)] bg-transparent px-6 text-base font-medium text-foreground hover:bg-[var(--color-paper-2)]"
              nativeButton={false}
              render={<a href="#get-started" />}
            >
              Self-host guide
            </Button>
          </div>
          <p className="hallmark-caption mt-6">
            Open source under AGPL-3.0. Runs offline on your own LAN.
          </p>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <PosMockup />
        </div>
      </div>
    </section>
  );
}
