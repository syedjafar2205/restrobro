"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PosMockup } from "@/components/marketing/pos-mockup";

export function Hero() {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <h1 className="max-w-[13ch] font-display text-[clamp(2.75rem,5.2vw+0.5rem,5.25rem)] font-normal leading-[1.0] tracking-[var(--tracking-display)] text-foreground">
            Run every table from one screen.
          </h1>
          <p className="mt-6 max-w-[42ch] text-[clamp(1.0625rem,0.3vw+1rem,1.2rem)] leading-relaxed text-[var(--color-ink-2)]">
            Cloud POS, kitchen display, QR menus, UPI checkout, and WhatsApp summaries built for real dining rooms.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Button
              size="lg"
              className="h-12 rounded-full px-7 text-base"
              nativeButton={false}
              render={<Link href="/signup" />}
            >
              Start free
            </Button>
            <Link href="/pitch" className="btn-solstice-link">
              Open live pitch console
            </Link>
          </div>
          <p className="hallmark-caption mt-7">
            Zero-fee dynamic UPI QR · Rotating table codes · 21 guest languages
          </p>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <PosMockup />
        </div>
      </div>
    </section>
  );
}
