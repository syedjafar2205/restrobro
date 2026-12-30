"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { downloadHref } from "@/lib/downloads";

const links = [
  { href: "#features", label: "Features" },
  { href: "#security", label: "Security" },
  { href: "#get-started", label: "Get started" },
  { href: "/pitch", label: "Pitch" },
  { href: "/playbook", label: "Playbook" },
];

export function MarketingNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16">
        <Link
          href="/"
          aria-label="RestroBro home"
          className="flex items-center gap-3"
        >
          <Logo size={32} />
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            RestroBro
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={downloadHref("github")}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Source
          </a>
          <Button
            variant="outline"
            size="default"
            className="rounded-full border-[var(--color-rule-2)] px-4"
            nativeButton={false}
            render={<Link href="/login" />}
          >
            Sign in
          </Button>
          <Button
            variant="default"
            size="default"
            className="rounded-full px-5"
            nativeButton={false}
            render={<Link href="/signup" />}
          >
            Get started
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-6 pb-5 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1 pt-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-base font-medium text-foreground hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-2">
              <Button
                variant="outline"
                className="rounded-full border-[var(--color-rule-2)]"
                nativeButton={false}
                render={<Link href="/login" />}
              >
                Sign in
              </Button>
              <Button
                variant="default"
                className="rounded-full"
                nativeButton={false}
                render={<Link href="/signup" />}
              >
                Get started
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
