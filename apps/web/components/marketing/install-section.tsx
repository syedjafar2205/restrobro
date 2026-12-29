"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { downloadHref } from "@/lib/downloads";

const INSTALL_COMMAND = "docker compose up -d --build";

const channels = [
  {
    channel: "docker" as const,
    title: "Docker Compose",
    description: "Starts PostgreSQL, the NestJS API, and the Next.js web app together.",
  },
  {
    channel: "install-script" as const,
    title: "Linux installer",
    description: "Run ./install.sh to generate secrets and bring up the local stack.",
  },
  {
    channel: "casaos" as const,
    title: "CasaOS / ZimaOS",
    description: "Deploy on a home server or restaurant back-office NAS using the included manifest.",
  },
  {
    channel: "github" as const,
    title: "AGPL-3.0 source",
    description: "Inspect every module, customize for your dining room, and keep full control.",
  },
];

function CopyCommand() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(INSTALL_COMMAND);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
      className="flex w-full max-w-md items-center justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--color-rule-2)] bg-background px-4 py-3 text-left font-mono text-sm text-foreground transition-colors hover:border-primary"
    >
      <span className="truncate">{INSTALL_COMMAND}</span>
      <span className="inline-flex shrink-0 items-center gap-1.5 font-sans text-xs font-medium text-muted-foreground">
        {copied ? (
          <>
            <Check className="size-3.5 text-primary" />
            Copied
          </>
        ) : (
          <>
            <Copy className="size-3.5" />
            Copy
          </>
        )}
      </span>
    </button>
  );
}

export function InstallSection() {
  return (
    <section id="get-started" className="band-ink px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,2.5vw+1rem,3.25rem)] font-semibold leading-[1.06] text-[var(--color-paper)]">
              Running on your server in one command.
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg text-[var(--color-paper-2)]/85">
              Every install path brings up the same self-hosted RestroBro stack.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <CopyCommand />
          </div>
        </div>

        <div className="mt-16 grid gap-x-10 border-t border-[var(--color-paper)]/20 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <a
              key={c.channel}
              href={downloadHref(c.channel)}
              className="group border-b border-[var(--color-paper)]/20 py-7 transition-colors hover:border-[var(--color-accent-2)]"
            >
              <h3 className="font-display text-xl font-semibold text-[var(--color-paper)] group-hover:text-[var(--color-accent-2)]">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-2)]/80">
                {c.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
