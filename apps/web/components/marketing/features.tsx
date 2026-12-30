const features = [
  {
    title: "Dine-in POS & GST billing",
    description:
      "Modifiers, combos, split & merge bills, tips, gift cards, and exact-amount dynamic UPI QR checkout.",
  },
  {
    title: "Live kitchen display",
    description:
      "Station routing for kitchen and bar, elapsed timers, priority tags, reprints, and prep tracking.",
  },
  {
    title: "QR menus & table codes",
    description:
      "21 guest languages including Hindi, rotating table session codes, and optional staff approval.",
  },
  {
    title: "WhatsApp day summary",
    description:
      "Send closing orders, ₹ sales, and top dish directly to the owner via Meta WhatsApp Cloud API.",
  },
  {
    title: "Inventory & procurement",
    description:
      "Recipes, daily production, stock journal, purchase orders, batch tracking, and waste logging.",
  },
  {
    title: "CRM, loyalty & gift cards",
    description:
      "Guest profiles, points earn-and-redeem, digital gift cards, and full visit history.",
  },
  {
    title: "Staff & multi-branch SaaS",
    description:
      "Isolated restaurant tenants, attendance, payroll, granular RBAC permissions, and audit logs.",
  },
  {
    title: "Pitch console & playbook",
    description:
      "Built-in 4-screen live demo view and ROI calculator to onboard new restaurants in one afternoon.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-t-2 border-[var(--color-ink)] px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[clamp(2.25rem,3vw+0.75rem,3.5rem)] font-normal leading-[1.02] text-foreground lg:col-span-6">
            Built for real dinner service.
          </h2>
          <p className="max-w-[50ch] text-lg leading-relaxed text-[var(--color-ink-2)] lg:col-span-5 lg:col-start-8">
            Every screen is designed for the counter, the kitchen pass, and the dining room table.
          </p>
        </div>

        <dl className="mt-16 grid gap-x-12 border-t border-[var(--color-gold)] sm:grid-cols-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="grid gap-2 border-b border-border py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <dt className="font-display text-xl font-normal text-foreground sm:col-span-5">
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
