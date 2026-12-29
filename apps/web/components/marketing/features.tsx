const features = [
  {
    title: "Dine-in POS and billing",
    description:
      "Modifiers, combos, split and merge bills, tips, gift cards, multi-payment checkout, and GST pricing.",
  },
  {
    title: "Live kitchen display",
    description:
      "Orders route to the right station with priority controls, reprints, and prep-time tracking.",
  },
  {
    title: "Tables and reservations",
    description:
      "Visual floor plan, waitlist bookings, table transfers, and per-table QR menus.",
  },
  {
    title: "Inventory and procurement",
    description:
      "Stock journal, daily production, purchase orders, batch tracking, and waste logging.",
  },
  {
    title: "CRM and loyalty",
    description:
      "Customer profiles, earn-and-redeem points, gift cards, and full visit history.",
  },
  {
    title: "Offline-first operation",
    description:
      "Runs on one local server so billing, KDS, and printing continue without internet.",
  },
  {
    title: "Granular permissions",
    description:
      "Role-based access controls on every action with strict multi-tenant isolation.",
  },
  {
    title: "API and MCP support",
    description:
      "Scoped API keys and MCP server access for website ordering and AI assistant tools.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-t border-border px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[clamp(2rem,2.5vw+1rem,3.25rem)] font-semibold leading-[1.06] text-foreground lg:col-span-6">
            Built for real floor and kitchen work.
          </h2>
          <p className="max-w-[52ch] text-lg text-muted-foreground lg:col-span-5 lg:col-start-8">
            Purpose-built for dine-in, takeaway, and kitchen teams rather than a retail register adapted later.
          </p>
        </div>

        <dl className="mt-16 grid gap-x-12 border-t border-[var(--color-rule-2)] sm:grid-cols-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="grid gap-2 border-b border-border py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <dt className="font-display text-xl font-semibold text-foreground sm:col-span-5">
                {f.title}
              </dt>
              <dd className="text-base leading-relaxed text-[var(--color-ink-2)] sm:col-span-7">
                {f.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
