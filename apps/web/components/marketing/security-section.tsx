import Link from "next/link";

const points = [
  {
    title: "Anti-fake QR ordering",
    description:
      "Active table sessions with rotating codes block old QR photos from ever sending spam tickets to your kitchen.",
  },
  {
    title: "Server-authoritative billing",
    description:
      "Prices, taxes, discounts, and loyalty redemptions are always recomputed on the server with race-safe checkout.",
  },
  {
    title: "Hardened multi-tenancy",
    description:
      "Every restaurant runs isolated with bcrypt passwords, rate-limited PIN/login, httpOnly cookies, and encrypted API keys.",
  },
  {
    title: "Documented compliance",
    description:
      "Written accessibility and India data-protection notes ship directly inside the app documentation.",
  },
];

export function SecuritySection() {
  return (
    <section id="security" className="band-moss px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2.25rem,3vw+0.75rem,3.5rem)] font-normal leading-[1.02] text-foreground">
            Protected from fake orders and leaks.
          </h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-[var(--color-ink-2)]">
            Every table session, bill calculation, and third-party key is locked down server-side.
          </p>
          <div className="mt-8 flex flex-wrap gap-6">
            <Link href="/docs/accessibility" className="btn-solstice-link">
              Accessibility statement
            </Link>
            <Link href="/docs/compliance-india" className="btn-solstice-link">
              India compliance notes
            </Link>
          </div>
        </div>

        <dl className="border-t border-[var(--color-gold)] lg:col-span-7">
          {points.map((p) => (
            <div key={p.title} className="grid gap-2 border-b border-border py-6 sm:grid-cols-12 sm:gap-6">
              <dt className="font-display text-xl font-normal text-foreground sm:col-span-5">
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
