import clsx from "clsx";

interface SummaryMetricsProps {
  metrics: {
    openTickets: number;
    breached: number;
    automationCoverage: number;
    averageEndpointHealth: number;
  };
  ticketCount: number;
  vulnerabilityCount: number;
}

const cards = [
  {
    title: "Open Tickets",
    key: "openTickets" as const,
    subtitle: "Across ServiceNow, Jira, Freshservice",
  },
  {
    title: "SLA Breaches",
    key: "breached" as const,
    subtitle: "Requires immediate escalation",
  },
  {
    title: "Automation Coverage",
    key: "automationCoverage" as const,
    subtitle: "Runbooks fully automated",
    suffix: "%",
  },
  {
    title: "Endpoint Health",
    key: "averageEndpointHealth" as const,
    subtitle: "Average health score (100 max)",
  },
];

export default function SummaryMetrics({
  metrics,
  ticketCount,
  vulnerabilityCount,
}: SummaryMetricsProps) {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const value = metrics[card.key];
        const formatted =
          card.suffix === "%"
            ? `${value.toFixed(0)}${card.suffix}`
            : value.toLocaleString();

        return (
          <article
            key={card.key}
            className="relative overflow-hidden rounded-3xl border border-border/40 bg-card px-6 py-5 shadow-[0_32px_60px_-45px_rgba(20,34,90,0.65)]"
          >
            <div className="absolute -right-20 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />
            <header className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {card.title}
              </h3>
              <span
                className={clsx(
                  "rounded-full px-3 py-1 text-xs font-medium",
                  card.key === "breached"
                    ? "bg-danger/20 text-danger"
                    : card.key === "automationCoverage"
                    ? "bg-success/15 text-success"
                    : "bg-accent/20 text-accent"
                )}
              >
                {card.key === "breached"
                  ? `${((metrics.breached / Math.max(ticketCount, 1)) * 100).toFixed(1)}%`
                  : card.key === "openTickets"
                  ? `${vulnerabilityCount} vulns`
                  : "live"}
              </span>
            </header>
            <p className="mt-4 text-3xl font-semibold text-white">{formatted}</p>
            <p className="mt-2 text-sm text-muted">{card.subtitle}</p>
            {card.key === "automationCoverage" && (
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-success"
                  style={{ width: `${metrics.automationCoverage}%` }}
                />
              </div>
            )}
            {card.key === "averageEndpointHealth" && (
              <div className="mt-4 text-xs text-muted">
                Watchlist:{" "}
                <span className="text-warning">3 endpoints below 80%</span>
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
