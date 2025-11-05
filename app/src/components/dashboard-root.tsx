"use client";

import { useMemo, useState } from "react";
import {
  tickets as ticketSeed,
  vulnerabilities,
  endpoints,
  runbooks,
  integrations,
  timeline,
  Ticket,
  TicketPriority,
  TicketSystem,
} from "@/lib/data";
import { generateAssistantResponse, AssistantResponse } from "@/lib/ai";
import SummaryMetrics from "@/components/summary-metrics";
import TicketBoard from "@/components/ticket-board";
import VulnerabilityPanel from "@/components/vulnerability-panel";
import EndpointPanel from "@/components/endpoint-panel";
import RunbookPanel from "@/components/runbook-panel";
import IntegrationPanel from "@/components/integration-panel";
import TimelinePanel from "@/components/timeline-panel";
import AssistantPanel from "@/components/assistant-panel";

export type ConversationMessage = {
  id: string;
  sender: "user" | "assistant";
  content: string;
  response?: AssistantResponse;
};

const ticketData = ticketSeed.filter((ticket) => ticket.status !== "Resolved");

const activeAssistantSeed: ConversationMessage[] = [
  {
    id: "assistant-init",
    sender: "assistant",
    content:
      "Operational overview loaded. Ask about incidents, devices, or automation tasks to get recommendations.",
    response: generateAssistantResponse("overview"),
  },
];

export default function DashboardRoot() {
  const [systemFilter, setSystemFilter] = useState<TicketSystem | "All">("All");
  const [priorityFilter, setPriorityFilter] =
    useState<TicketPriority | "All">("All");
  const [selectedTicketId, setSelectedTicketId] = useState<string>(
    ticketData[0]?.id ?? ""
  );
  const [conversation, setConversation] =
    useState<ConversationMessage[]>(activeAssistantSeed);

  const filteredTickets = useMemo(() => {
    return ticketData.filter((ticket) => {
      const matchesSystem =
        systemFilter === "All" ? true : ticket.system === systemFilter;
      const matchesPriority =
        priorityFilter === "All" ? true : ticket.priority === priorityFilter;
      return matchesSystem && matchesPriority;
    });
  }, [systemFilter, priorityFilter]);

  const metrics = useMemo(() => {
    const openTickets = ticketData.length;
    const breached = ticketData.filter((ticket) => ticket.slaBreached).length;
    const automationCoverage =
      (runbooks.filter((runbook) => runbook.automationLevel === "Full").length /
        runbooks.length) *
      100;
    const averageEndpointHealth =
      endpoints.reduce((acc, endpoint) => acc + endpoint.healthScore, 0) /
      endpoints.length;

    return {
      openTickets,
      breached,
      automationCoverage: Math.round(automationCoverage),
      averageEndpointHealth: Math.round(averageEndpointHealth),
    };
  }, []);

  const handleSendMessage = (message: string) => {
    const userEntry: ConversationMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      content: message,
    };
    const assistantResponse = generateAssistantResponse(message);
    const assistantEntry: ConversationMessage = {
      id: `assistant-${Date.now()}`,
      sender: "assistant",
      content: assistantResponse.summary,
      response: assistantResponse,
    };

    setConversation((prev) => [...prev, userEntry, assistantEntry]);

    if (assistantResponse.references.tickets.length > 0) {
      setSelectedTicketId(assistantResponse.references.tickets[0]);
    }
  };

  const handleQuickReply = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const handleAssignTicket = (ticketId: string, owner: string) => {
    setConversation((prev) => [
      ...prev,
      {
        id: `assistant-${ticketId}-${Date.now()}`,
        sender: "assistant",
        content: `Assignment updated for ${ticketId}. New owner: ${owner}. Remember to sync back to ${
          ticketData.find((ticket) => ticket.id === ticketId)?.system ?? "ITSM"
        }.`,
      },
    ]);
  };

  const handleEscalate = (ticket: Ticket) => {
    const newTier =
      ticket.tierOwner === "L1"
        ? "L2"
        : ticket.tierOwner === "L2"
        ? "L3"
        : "L3";
    setConversation((prev) => [
      ...prev,
      {
        id: `assistant-escalate-${Date.now()}`,
        sender: "assistant",
        content: `Escalation drafted for ${ticket.id} to ${newTier}. Added activity log and notified ${
          ticket.system
        } queue.`,
      },
    ]);
  };

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-[1400px] flex-col gap-6 px-6 py-8 text-foreground lg:px-10">
      <div className="absolute inset-0 -z-10 rounded-[32px] border border-border/60 bg-black/30 backdrop-blur-2xl" />
      <header className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.3em] text-muted">
          Agentic IT Operations
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Unified Incident, Vulnerability, and Automation Control Center
        </h1>
        <p className="max-w-3xl text-sm text-muted sm:text-base">
          Monitor multi-tier support queues, orchestrate onboarding/offboarding,
          and prioritize remediation across Windows, macOS, and network assets.
        </p>
      </header>

      <SummaryMetrics
        metrics={metrics}
        ticketCount={ticketData.length}
        vulnerabilityCount={vulnerabilities.length}
      />

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <TicketBoard
            tickets={filteredTickets}
            selectedTicketId={selectedTicketId}
            onSelect={setSelectedTicketId}
            systemFilter={systemFilter}
            onSystemFilterChange={setSystemFilter}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
            onEscalate={handleEscalate}
            onReassign={handleAssignTicket}
          />
          <VulnerabilityPanel data={vulnerabilities} />
          <EndpointPanel endpoints={endpoints} />
        </div>
        <div className="flex flex-col gap-6">
          <AssistantPanel
            conversation={conversation}
            onPrompt={handleSendMessage}
            onQuickPrompt={handleQuickReply}
          />
          <RunbookPanel runbooks={runbooks} />
          <IntegrationPanel integrations={integrations} />
          <TimelinePanel events={timeline} />
        </div>
      </section>
    </main>
  );
}
