import { Runbook } from "@/lib/data";

interface RunbookPanelProps {
  runbooks: Runbook[];
}

const automationColors: Record<Runbook["automationLevel"], string> = {
  Full: "text-success",
  Partial: "text-warning",
  Manual: "text-muted",
};

export default function RunbookPanel({ runbooks }: RunbookPanelProps) {
  return (
    <section className="rounded-3xl border border-border/40 bg-card px-6 py-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Automation Runbooks</h2>
          <p className="text-xs text-muted">
            Orchestrated workflows for onboarding, offboarding, and incident response
          </p>
        </div>
        <span className="rounded-full border border-success/40 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-success">
          {runbooks.filter((item) => item.automationLevel === "Full").length} full auto
        </span>
      </header>

      <div className="mt-5 space-y-4">
        {runbooks.map((runbook) => (
          <article
            key={runbook.id}
            className="rounded-2xl border border-border/30 bg-black/20 p-4"
          >
            <header className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  {runbook.category}
                </p>
                <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${automationColors[runbook.automationLevel]}`}>
                  {runbook.automationLevel} Automation
                </p>
              </div>
              <h3 className="text-lg font-semibold text-white">{runbook.name}</h3>
            </header>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted">
              <div>
                <dt className="uppercase tracking-[0.2em]">Last run</dt>
                <dd className="text-white/80">
                  {new Date(runbook.lastRunAt).toLocaleString()}
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.2em]">Next run</dt>
                <dd className="text-white/80">
                  {new Date(runbook.nextRunAt).toLocaleString()}
                </dd>
              </div>
            </dl>
            <div className="mt-3 text-xs text-muted">
              Success rate{" "}
              <span className="text-white/80">{runbook.successRate}%</span> &bull; Owner{" "}
              <span className="text-white/80">{runbook.owner}</span>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-muted">
              {runbook.steps.map((step) => (
                <li key={step} className="rounded-xl border border-border/30 bg-black/25 px-3 py-2">
                  {step}
                </li>
              ))}
            </ul>
            <button className="mt-4 w-full rounded-full border border-accent/40 px-4 py-2 text-xs text-accent transition hover:bg-accent/10">
              Execute Runbook Now
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
