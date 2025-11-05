import { useMemo } from "react";
import {
  Ticket,
  TicketPriority,
  TicketSystem,
  TicketStatus,
} from "@/lib/data";

interface TicketBoardProps {
  tickets: Ticket[];
  selectedTicketId: string;
  onSelect: (ticketId: string) => void;
  systemFilter: TicketSystem | "All";
  onSystemFilterChange: (system: TicketSystem | "All") => void;
  priorityFilter: TicketPriority | "All";
  onPriorityFilterChange: (priority: TicketPriority | "All") => void;
  onEscalate: (ticket: Ticket) => void;
  onReassign: (ticketId: string, owner: string) => void;
}

const priorityColors: Record<TicketPriority, string> = {
  Critical: "bg-danger/20 text-danger",
  High: "bg-warning/20 text-warning text-sm",
  Medium: "bg-info/20 text-info",
  Low: "bg-success/20 text-success",
};

const statusRing: Record<TicketStatus, string> = {
  New: "border-info/70",
  Acknowledged: "border-info/70",
  "In Progress": "border-accent/70",
  "Waiting on User": "border-warning/70",
  "Pending Vendor": "border-warning/70",
  Resolved: "border-success/70",
};

const engineers = ["Automation Bot", "Priya Singh", "Luis Gomez", "Service Desk"];

const systems: (TicketSystem | "All")[] = ["All", "ServiceNow", "Jira", "Freshservice"];
const priorities: (TicketPriority | "All")[] = ["All", "Critical", "High", "Medium", "Low"];

export default function TicketBoard({
  tickets,
  selectedTicketId,
  onSelect,
  systemFilter,
  onSystemFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  onEscalate,
  onReassign,
}: TicketBoardProps) {
  const ticketSummary = useMemo(() => {
    const slaRisk = tickets.filter((ticket) => ticket.slaBreached).length;
    const awaitingUser = tickets.filter(
      (ticket) => ticket.status === "Waiting on User"
    ).length;
    return { slaRisk, awaitingUser };
  }, [tickets]);

  return (
    <section className="rounded-3xl border border-border/40 bg-card px-6 py-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Live Incident &amp; Request Queue</h2>
          <p className="text-sm text-muted">
            {tickets.length} open items &bull; {ticketSummary.slaRisk} nearing SLA breach &bull;{" "}
            {ticketSummary.awaitingUser} waiting on user response
          </p>
        </div>
        <div className="flex gap-2 text-xs">
          {systems.map((system) => (
            <button
              key={system}
              onClick={() => onSystemFilterChange(system)}
              className={`rounded-full border px-3 py-1 transition ${
                systemFilter === system
                  ? "border-accent bg-accent/20 text-accent"
                  : "border-border/60 text-muted hover:border-accent/40 hover:text-accent"
              }`}
            >
              {system}
            </button>
          ))}
        </div>
      </header>

      <div className="mt-4 flex flex-wrap gap-3 text-xs">
        {priorities.map((priority) => (
          <button
            key={priority}
            onClick={() => onPriorityFilterChange(priority)}
            className={`rounded-full border px-3 py-1 transition ${
              priorityFilter === priority
                ? "border-warning bg-warning/10 text-warning"
                : "border-border/60 text-muted hover:border-warning/40 hover:text-warning"
            }`}
          >
            {priority}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {tickets.map((ticket) => {
          const isSelected = ticket.id === selectedTicketId;
          const slaDue = new Date(ticket.slaDue).toLocaleString();
          const updated = new Date(ticket.updatedAt).toLocaleTimeString(undefined, {
            hour: "2-digit",
            minute: "2-digit",
          });

          return (
            <article
              key={ticket.id}
              onClick={() => onSelect(ticket.id)}
              className={`relative cursor-pointer rounded-2xl border px-5 py-4 transition ${
                isSelected
                  ? "border-accent/70 bg-accent/10 shadow-[0_20px_60px_-35px_rgba(108,92,231,0.75)]"
                  : "border-border/40 bg-black/20 hover:border-accent/40 hover:bg-black/30"
              }`}
            >
              <div className="absolute inset-y-3 left-3 flex items-center">
                <span className={`h-10 w-1.5 rounded-full border ${statusRing[ticket.status]}`} />
              </div>
              <div className="ml-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">
                      {ticket.system}
                    </p>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${priorityColors[ticket.priority]}`}
                    >
                      {ticket.priority}
                    </span>
                    {ticket.slaBreached && (
                      <span className="rounded-full bg-danger/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-danger">
                        SLA Breached
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-white">{ticket.incident}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {ticket.requester} &bull; Device {ticket.device} &bull; Updated {updated}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.2em] text-muted">
                    {ticket.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-border/50 px-2 py-0.5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
                    <div className="rounded-xl border border-border/30 bg-black/20 p-3">
                      <p className="font-semibold text-white/80">Resolution Plan</p>
                      <p className="mt-1 text-muted">{ticket.resolutionPlan}</p>
                    </div>
                    <div className="rounded-xl border border-border/30 bg-black/16 p-3">
                      <p className="font-semibold text-white/80">Knowledge Article</p>
                      <p className="mt-1 text-muted">{ticket.knowledgeArticle}</p>
                      <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-muted">
                        Owner {ticket.assignedEngineer} &bull; SLA Due {slaDue}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex w-full flex-col gap-3 sm:w-48">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">
                    Tier {ticket.tierOwner}
                  </p>
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      onEscalate(ticket);
                    }}
                    className="rounded-full bg-danger/20 px-4 py-2 text-xs font-semibold text-danger transition hover:bg-danger/30"
                  >
                    Escalate
                  </button>
                  <label className="text-xs text-muted">
                    Reassign owner
                    <select
                      className="mt-2 w-full rounded-full border border-border/60 bg-black/30 px-4 py-2 text-xs text-white"
                      defaultValue={ticket.assignedEngineer}
                      onClick={(event) => event.stopPropagation()}
                      onChange={(event) => onReassign(ticket.id, event.target.value)}
                    >
                      {engineers.map((engineer) => (
                        <option key={engineer} value={engineer}>
                          {engineer}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            </article>
          );
        })}

        {tickets.length === 0 && (
          <div className="rounded-2xl border border-border/30 bg-black/20 px-6 py-12 text-center text-sm text-muted">
            No tickets match your current filters.
          </div>
        )}
      </div>
    </section>
  );
}
