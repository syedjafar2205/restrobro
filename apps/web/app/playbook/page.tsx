"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

const DEMO_STEPS = [
  {
    minute: "Min 1",
    title: "Open a table & share the session code",
    detail: "Show how a rotating table code stops anyone outside from placing fake QR photo orders.",
  },
  {
    minute: "Min 2",
    title: "Place a guest QR order",
    detail: "Pick dishes in Hindi or English, add a modifier, and send the order straight to the kitchen.",
  },
  {
    minute: "Min 3",
    title: "Watch the KDS chime live",
    detail: "Show real-time ticket routing, elapsed timers, and marking items Preparing → Ready → Served.",
  },
  {
    minute: "Min 4",
    title: "Settle via exact-amount UPI QR",
    detail: "Generate a GST bill and dynamic UPI QR pre-filled with the exact bill total — zero gateway fees.",
  },
  {
    minute: "Min 5",
    title: "Send the WhatsApp day summary",
    detail: "Trigger a live closing summary with today's orders, revenue, and top dish directly to the owner.",
  },
];

const LAUNCH_CHECKLIST = [
  "Create restaurant tenant & owner login (change default password)",
  "Upload menu items, categories, GST rates & veg/non-veg tags",
  "Set up dining areas, tables & print-ready table QR cards",
  "Enable Table Session + Rotating Table Code (stops fake QR orders)",
  "Configure UPI VPA for zero-fee dynamic QR checkout",
  "Connect Meta WhatsApp Business Cloud API & test Day Summary",
  "Train cashier & kitchen staff on POS and KDS screens",
];

function formatINR(value: number) {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

export default function PlaybookPage() {
  const [tables, setTables] = useState(12);
  const [avgBill, setAvgBill] = useState(650);
  const [turnsPerDay, setTurnsPerDay] = useState(4);
  const [commissionPct, setCommissionPct] = useState(2);
  const [staffHoursSaved, setStaffHoursSaved] = useState(2);
  const [hourlyWage, setHourlyWage] = useState(120);
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const metrics = useMemo(() => {
    const monthlyOrders = tables * turnsPerDay * 30;
    const monthlyRevenue = monthlyOrders * avgBill;
    const gatewaySavings = (monthlyRevenue * commissionPct) / 100;
    const staffSavings = staffHoursSaved * hourlyWage * 30;
    const totalMonthlySavings = gatewaySavings + staffSavings;
    return {
      monthlyOrders,
      monthlyRevenue,
      gatewaySavings,
      staffSavings,
      totalMonthlySavings,
      annualSavings: totalMonthlySavings * 12,
    };
  }, [tables, avgBill, turnsPerDay, commissionPct, staffHoursSaved, hourlyWage]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background px-6 py-4 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Logo size={32} />
            <span className="font-display text-xl font-semibold">RestroBro</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-[var(--color-rule-2)] px-4"
              nativeButton={false}
              render={<Link href="/pitch" />}
            >
              Open 4-screen pitch
            </Button>
            <Button
              size="sm"
              className="rounded-full px-4"
              nativeButton={false}
              render={<Link href="/dashboard" />}
            >
              Dashboard
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] space-y-20 px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
        <section className="max-w-3xl">
          <h1 className="font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-semibold leading-[1.04] tracking-[var(--tracking-display)] text-foreground">
            Sales playbook & ROI calculator.
          </h1>
          <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-muted-foreground">
            Run a confident five-minute demo, estimate real monthly savings for a restaurant owner, and onboard them in one afternoon.
          </p>
        </section>

        <section className="grid gap-12 border-t border-[var(--color-rule-2)] pt-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              Restaurant profit calculator
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-muted-foreground">Tables</span>
                <input
                  type="number"
                  min={1}
                  value={tables}
                  onChange={(e) => setTables(Math.max(1, Number(e.target.value) || 0))}
                  className="h-11 w-full rounded-[var(--radius-card)] border border-[var(--color-rule-2)] bg-background px-3 tabular-nums text-foreground"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-muted-foreground">Average bill (₹)</span>
                <input
                  type="number"
                  min={50}
                  step={50}
                  value={avgBill}
                  onChange={(e) => setAvgBill(Math.max(0, Number(e.target.value) || 0))}
                  className="h-11 w-full rounded-[var(--radius-card)] border border-[var(--color-rule-2)] bg-background px-3 tabular-nums text-foreground"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-muted-foreground">Turns per table / day</span>
                <input
                  type="number"
                  min={1}
                  value={turnsPerDay}
                  onChange={(e) => setTurnsPerDay(Math.max(1, Number(e.target.value) || 0))}
                  className="h-11 w-full rounded-[var(--radius-card)] border border-[var(--color-rule-2)] bg-background px-3 tabular-nums text-foreground"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-muted-foreground">Gateway fee saved (%)</span>
                <input
                  type="number"
                  min={0}
                  max={10}
                  step={0.5}
                  value={commissionPct}
                  onChange={(e) => setCommissionPct(Math.max(0, Number(e.target.value) || 0))}
                  className="h-11 w-full rounded-[var(--radius-card)] border border-[var(--color-rule-2)] bg-background px-3 tabular-nums text-foreground"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-muted-foreground">Staff hours saved / day</span>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={staffHoursSaved}
                  onChange={(e) => setStaffHoursSaved(Math.max(0, Number(e.target.value) || 0))}
                  className="h-11 w-full rounded-[var(--radius-card)] border border-[var(--color-rule-2)] bg-background px-3 tabular-nums text-foreground"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-muted-foreground">Staff cost / hour (₹)</span>
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={hourlyWage}
                  onChange={(e) => setHourlyWage(Math.max(0, Number(e.target.value) || 0))}
                  className="h-11 w-full rounded-[var(--radius-card)] border border-[var(--color-rule-2)] bg-background px-3 tabular-nums text-foreground"
                />
              </label>
            </div>
          </div>

          <div className="rounded-[var(--radius-card)] bg-[var(--color-paper-2)] p-8 lg:col-span-6">
            <p className="text-sm font-medium text-muted-foreground">
              Estimated annual savings
            </p>
            <p className="hallmark-figure mt-2 tabular-nums">
              {formatINR(metrics.annualSavings)}
            </p>
            <dl className="mt-8 divide-y divide-border border-t border-[var(--color-rule-2)] text-base">
              <div className="flex justify-between py-3">
                <dt className="text-muted-foreground">Monthly orders</dt>
                <dd className="font-medium tabular-nums">{metrics.monthlyOrders.toLocaleString("en-IN")}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-muted-foreground">Monthly sales volume</dt>
                <dd className="font-medium tabular-nums">{formatINR(metrics.monthlyRevenue)}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-muted-foreground">UPI zero-fee savings / mo</dt>
                <dd className="font-medium tabular-nums">{formatINR(metrics.gatewaySavings)}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-muted-foreground">Staff time saved / mo</dt>
                <dd className="font-medium tabular-nums">{formatINR(metrics.staffSavings)}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="font-medium text-foreground">Total monthly savings</dt>
                <dd className="font-semibold tabular-nums text-primary">{formatINR(metrics.totalMonthlySavings)}</dd>
              </div>
            </dl>
            <p className="hallmark-caption mt-4">
              Illustrative estimate based on the numbers entered above.
            </p>
          </div>
        </section>

        <section className="grid gap-12 border-t border-[var(--color-rule-2)] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              Five-minute demo script
            </h2>
            <ol className="mt-6 divide-y divide-border border-t border-border">
              {DEMO_STEPS.map((s) => (
                <li key={s.minute} className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <span className="text-sm font-medium text-primary sm:col-span-2">{s.minute}</span>
                  <div className="sm:col-span-10">
                    <p className="font-display text-lg font-semibold text-foreground">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-2)]">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              Onboarding checklist
            </h2>
            <ul className="mt-6 divide-y divide-border border-t border-border">
              {LAUNCH_CHECKLIST.map((item, idx) => {
                const done = Boolean(checked[idx]);
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setChecked((prev) => ({ ...prev, [idx]: !done }))}
                      className="flex w-full items-start gap-3 py-4 text-left"
                    >
                      <span
                        className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-[4px] border ${
                          done
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-[var(--color-rule-2)] bg-background"
                        }`}
                      >
                        {done && <Check className="size-3.5" />}
                      </span>
                      <span className={done ? "text-sm text-muted-foreground line-through" : "text-sm text-foreground"}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
