import { Endpoint } from "@/lib/data";

interface EndpointPanelProps {
  endpoints: Endpoint[];
}

const patchColor: Record<Endpoint["patchLevel"], string> = {
  Current: "text-success",
  Warning: "text-warning",
  Outdated: "text-danger",
};

export default function EndpointPanel({ endpoints }: EndpointPanelProps) {
  const sorted = [...endpoints].sort(
    (a, b) => a.healthScore - b.healthScore
  );

  return (
    <section className="rounded-3xl border border-border/40 bg-card px-6 py-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Endpoint Health Watchlist</h2>
          <p className="text-sm text-muted">
            Prioritize remediation for assets drifting from compliance baselines
          </p>
        </div>
        <button className="rounded-full border border-accent/40 px-4 py-2 text-xs font-semibold text-accent transition hover:bg-accent/10">
          Open Intune &amp; Jamf Console
        </button>
      </header>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {sorted.map((endpoint) => (
          <article
            key={endpoint.hostname}
            className="rounded-2xl border border-border/30 bg-black/20 p-4 transition hover:border-accent/30 hover:bg-black/30"
          >
            <header className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-muted">
                  {endpoint.site}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  {endpoint.hostname}
                </h3>
                <p className="text-sm text-muted">{endpoint.user}</p>
              </div>
              <div className="text-right">
                <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${patchColor[endpoint.patchLevel]}`}>
                  {endpoint.patchLevel}
                </p>
                <p className="text-2xl font-semibold text-white">
                  {endpoint.healthScore}
                </p>
                <p className="text-xs text-muted">Health score</p>
              </div>
            </header>
            <dl className="mt-4 space-y-2 text-xs text-muted">
              <div className="flex justify-between">
                <dt>OS</dt>
                <dd className="text-white/80">{endpoint.os}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Compliance</dt>
                <dd className="text-white/80">{endpoint.compliance}% baseline</dd>
              </div>
              <div className="flex justify-between">
                <dt>Agent</dt>
                <dd className="text-white/80">{endpoint.agentVersion}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Last Seen</dt>
                <dd className="text-white/80">
                  {new Date(endpoint.lastSeen).toLocaleString()}
                </dd>
              </div>
            </dl>
            {endpoint.issues.length > 0 && (
              <ul className="mt-4 space-y-2 text-xs text-warning">
                {endpoint.issues.map((issue) => (
                  <li
                    key={issue}
                    className="rounded-xl border border-warning/40 bg-warning/10 px-3 py-2 text-white/90"
                  >
                    {issue}
                  </li>
                ))}
              </ul>
            )}
            <button className="mt-4 w-full rounded-full border border-border/50 px-4 py-2 text-xs text-muted transition hover:border-accent/40 hover:text-accent">
              Trigger Health Remediation
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
