"use client";

const tickets = [
  {
    table: "Table 4",
    area: "Main dining",
    items: "2 Margherita, 1 Iced latte",
    status: "Preparing",
    elapsed: "6 min",
  },
  {
    table: "Table 9",
    area: "Garden patio",
    items: "1 Butter chicken, 2 Garlic naan",
    status: "Ready",
    elapsed: "11 min",
  },
  {
    table: "Takeaway 18",
    area: "Front counter",
    items: "1 Cold brew, 1 Croissant",
    status: "Queued",
    elapsed: "1 min",
  },
  {
    table: "Table 2",
    area: "Window booth",
    items: "1 Masala dosa, 2 Filter coffee",
    status: "Served",
    elapsed: "14 min",
  },
];

// Illustrative kitchen ticket sheet styled with Garden hairline rules —
// no hand-drawn browser chrome, no nested cards, no invented revenue metrics.
export function PosMockup() {
  return (
    <figure className="w-full rounded-[var(--radius-card)] bg-[var(--color-paper-2)] p-6 sm:p-8">
      <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-rule-2)] pb-4">
        <span className="font-display text-2xl font-semibold text-foreground">
          Kitchen display
        </span>
        <span className="text-sm font-medium text-muted-foreground">
          Example service sheet
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border text-sm font-medium text-muted-foreground">
              <th className="py-3 pr-4 font-medium whitespace-nowrap">Ticket</th>
              <th className="py-3 pr-4 font-medium">Items</th>
              <th className="py-3 pr-4 font-medium whitespace-nowrap">Stage</th>
              <th className="py-3 text-right font-medium whitespace-nowrap">Elapsed</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr
                key={ticket.table}
                className="border-b border-border last:border-b-0"
              >
                <td className="py-4 pr-4 align-top whitespace-nowrap">
                  <div className="font-medium text-foreground">{ticket.table}</div>
                  <div className="text-sm text-muted-foreground">{ticket.area}</div>
                </td>
                <td className="py-4 pr-4 align-top text-base text-[var(--color-ink-2)]">
                  {ticket.items}
                </td>
                <td className="py-4 pr-4 align-top text-sm font-medium whitespace-nowrap text-foreground">
                  {ticket.status}
                </td>
                <td className="py-4 text-right align-top text-sm whitespace-nowrap tabular-nums text-muted-foreground">
                  {ticket.elapsed}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <figcaption className="hallmark-caption mt-4 border-t border-border pt-3">
        Sample tickets from the live kitchen board. Actual orders sync over local Socket.IO.
      </figcaption>
    </figure>
  );
}
