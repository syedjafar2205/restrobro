"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

const stages = [
  {
    step: "Step 1",
    title: "Create your tenant",
    description: "Sign up in the browser with no software installation needed on counter PCs.",
  },
  {
    step: "Step 2",
    title: "Print table QR cards",
    description: "Generate unguessable QR links with rotating table session codes for dine-in security.",
  },
  {
    step: "Step 3",
    title: "Connect UPI & WhatsApp",
    description: "Add your UPI VPA for zero-fee payments and Meta Cloud API for daily closing summaries.",
  },
  {
    step: "Step 4",
    title: "Open for service",
    description: "Guests order in 21 languages while KDS and billing stay in sync in real time.",
  },
];

export function InstallSection() {
  return (
    <section id="get-started" className="band-ink px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.25rem,3vw+0.75rem,3.5rem)] font-normal leading-[1.02] text-[var(--color-paper)]">
              Ready for tonight&rsquo;s service.
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg text-[var(--color-paper-2)]/85">
              Launch a new restaurant in minutes with nothing to install on phones or kitchen tablets.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 lg:col-span-5 lg:justify-end">
            <Button
              size="lg"
              className="h-12 rounded-full px-7 text-base"
              nativeButton={false}
              render={<Link href="/signup" />}
            >
              Launch restaurant
            </Button>
            <Link
              href="/playbook"
              className="border-b-2 border-[var(--color-gold)] pb-1 font-outlier text-sm font-semibold text-[var(--color-paper)] transition-colors hover:border-primary hover:text-[var(--color-gold)]"
            >
              View ROI calculator
            </Link>
          </div>
        </div>

        <ol className="mt-16 grid gap-x-10 border-t border-[var(--color-gold)]/70 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((s) => (
            <li
              key={s.step}
              className="border-b border-[var(--color-paper)]/20 py-7"
            >
              <span className="font-outlier text-xs font-semibold text-[var(--color-gold)]">
                {s.step}
              </span>
              <h3 className="mt-2 font-display text-2xl font-normal text-[var(--color-paper)]">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-2)]/80">
                {s.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
