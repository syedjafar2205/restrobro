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
    area: "Courtyard",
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

// Solstice raised menu well: square edges, 2px warm brown ink border,
// 1px inset gold hairline, hard paper-3 offset shadow.
export function PosMockup() {
  return (
    <figure className="solstice-well w-full p-7 sm:p-9">
      <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-gold)] pb-4">
        <span className="font-display text-2xl font-normal text-foreground sm:text-3xl">
          Kitchen display
        </span>
        <span className="hallmark-caption">
          Evening service sheet
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-[var(--color-ink)] text-sm font-medium text-muted-foreground">
              <th className="py-3 pr-4 font-medium whitespace-nowrap">Ticket</th>
              <th className="py-3 pr-4 font-medium">Order</th>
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
                  <div className="font-display text-lg font-normal text-foreground">{ticket.table}</div>
                  <div className="hallmark-caption">{ticket.area}</div>
                </td>
                <td className="py-4 pr-4 align-top text-base text-[var(--color-ink-2)]">
                  {ticket.items}
                </td>
                <td className="py-4 pr-4 align-top whitespace-nowrap">
                  <span
                    className={
                      ticket.status === "Ready"
                        ? "font-outlier text-sm font-semibold text-primary"
                        : "font-outlier text-sm font-semibold text-foreground"
                    }
                  >
                    {ticket.status}
                  </span>
                </td>
                <td className="py-4 text-right align-top text-sm whitespace-nowrap tabular-nums text-muted-foreground">
                  {ticket.elapsed}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <figcaption className="hallmark-caption mt-4 border-t border-[var(--color-gold)] pt-3">
        Sample order sheet. Live tickets sync across floor and kitchen via Socket.IO.
      </figcaption>
    </figure>
  );
}
