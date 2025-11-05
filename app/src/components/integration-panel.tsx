import { IntegrationStatus } from "@/lib/data";

interface IntegrationPanelProps {
  integrations: IntegrationStatus[];
}

const statusColor: Record<IntegrationStatus["status"], string> = {
  Healthy: "text-success",
  Degraded: "text-warning",
  Failed: "text-danger",
};

export default function IntegrationPanel({ integrations }: IntegrationPanelProps) {
  return (
    <section className="rounded-3xl border border-border/40 bg-card px-6 py-6">
      <header className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">ITSM Integrations</h2>
          <p className="text-xs text-muted">
            Real-time synchronization across ServiceNow, Jira, and Freshservice
          </p>
        </div>
        <div className="rounded-full border border-border/40 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-muted">
          Live Sync
        </div>
      </header>

      <div className="mt-5 space-y-4">
        {integrations.map((integration) => (
          <article
            key={integration.id}
            className="rounded-2xl border border-border/30 bg-black/20 p-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-semibold text-white">{integration.name}</h3>
                <p className="text-xs text-muted">
                  Last sync {new Date(integration.lastSync).toLocaleString()} &bull; Latency{" "}
                  {integration.syncLatencyMinutes} min
                </p>
              </div>
              <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${statusColor[integration.status]}`}>
                {integration.status}
              </p>
            </div>
            <div className="mt-3 text-xs text-muted">
              Connected teams:{" "}
              <span className="text-white/80">{integration.connectedTeams.join(", ")}</span>
            </div>
            <div className="mt-3 text-xs text-muted">
              Last incident synced:{" "}
              <span className="text-white/80">{integration.lastIncidentId}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-muted">
              <span>Escalation contact</span>
              <span className="text-info">{integration.escalationContact}</span>
            </div>
            <div className="mt-4 flex gap-2 text-xs">
              <button className="flex-1 rounded-full border border-accent/40 px-4 py-2 text-accent transition hover:bg-accent/10">
                Force Full Sync
              </button>
              <button className="flex-1 rounded-full border border-border/40 px-4 py-2 text-muted transition hover:border-warning/40 hover:text-warning">
                View Sync Logs
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
