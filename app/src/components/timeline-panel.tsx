import { TimelineEvent } from "@/lib/data";

interface TimelinePanelProps {
  events: TimelineEvent[];
}

const badgeColor: Record<TimelineEvent["badge"], string> = {
  Automation: "bg-success/20 text-success",
  Incident: "bg-accent/20 text-accent",
  Vulnerability: "bg-warning/20 text-warning",
  Escalation: "bg-danger/20 text-danger",
  Sync: "bg-info/20 text-info",
};

export default function TimelinePanel({ events }: TimelinePanelProps) {
  return (
    <section className="rounded-3xl border border-border/40 bg-card px-6 py-6">
      <header>
        <h2 className="text-lg font-semibold text-white">Operational Timeline</h2>
        <p className="text-xs text-muted">
          Cross-system activity aggregated from ITSM and security automation
        </p>
      </header>

      <ol className="mt-5 space-y-4">
        {events.map((event, index) => (
          <li key={event.id} className="flex gap-3">
            <div className="relative flex flex-col items-center">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 text-xs text-muted">
                {events.length - index}
              </span>
              {index !== events.length - 1 && (
                <span className="mt-1 h-full w-px bg-border/50" role="presentation" />
              )}
            </div>
            <div className="flex-1 rounded-2xl border border-border/30 bg-black/20 p-4">
              <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white">{event.title}</h3>
                  <p className="text-xs text-muted">
                    {new Date(event.timestamp).toLocaleString()} &bull; {event.actor}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] ${badgeColor[event.badge]}`}>
                  {event.badge}
                </span>
              </header>
              <p className="mt-3 text-sm text-muted">{event.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
