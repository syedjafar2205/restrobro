import Link from "next/link";

const points = [
  {
    title: "Hardened defaults",
    description:
      "bcrypt password hashing, rate-limited login and PIN flows, httpOnly session cookies, and tenant isolation on every query.",
  },
  {
    title: "Server-authoritative billing",
    description:
      "Prices, taxes, discounts, and totals are recomputed on the server so checkout and refunds stay safe under concurrent load.",
  },
  {
    title: "Local data ownership",
    description:
      "Self-hosted on your own LAN or VPS. Restaurant and customer records never leave the server you control.",
  },
  {
    title: "Documented posture",
    description:
      "Written accessibility and India data-protection notes ship directly inside the app documentation.",
  },
];

export function SecuritySection() {
  return (
    <section id="security" className="band-moss px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2rem,2.5vw+1rem,3.25rem)] font-semibold leading-[1.06] text-foreground">
            Your data stays on your own server.
          </h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-[var(--color-ink-2)]">
            Security and compliance notes are shipped as readable documents, not marketing slogans.
          </p>
          <div className="mt-8 flex flex-wrap gap-6">
            <Link
              href="/docs/accessibility"
              className="text-sm font-medium text-foreground underline decoration-[var(--color-rule-2)] underline-offset-4 transition-colors hover:decoration-primary"
            >
              Accessibility statement
            </Link>
            <Link
              href="/docs/compliance-india"
              className="text-sm font-medium text-foreground underline decoration-[var(--color-rule-2)] underline-offset-4 transition-colors hover:decoration-primary"
            >
              India compliance notes
            </Link>
          </div>
        </div>

        <dl className="border-t border-[var(--color-rule-2)] lg:col-span-7">
          {points.map((p) => (
            <div key={p.title} className="grid gap-2 border-b border-border py-6 sm:grid-cols-12 sm:gap-6">
              <dt className="font-display text-xl font-semibold text-foreground sm:col-span-5">
                {p.title}
              </dt>
              <dd className="text-base leading-relaxed text-[var(--color-ink-2)] sm:col-span-7">
                {p.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
