"use client";

import { useState } from "react";
import type { ConversationMessage } from "@/components/dashboard-root";

interface AssistantPanelProps {
  conversation: ConversationMessage[];
  onPrompt: (prompt: string) => void;
  onQuickPrompt: (prompt: string) => void;
}

export default function AssistantPanel({
  conversation,
  onPrompt,
  onQuickPrompt,
}: AssistantPanelProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!prompt.trim()) return;
    onPrompt(prompt.trim());
    setPrompt("");
  };

  const lastAssistantResponse = [...conversation]
    .reverse()
    .find((message) => message.sender === "assistant" && message.response)?.response;

  return (
    <section className="flex flex-col gap-4 rounded-3xl border border-border/40 bg-card px-6 py-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-muted">AI Support Copilot</p>
        <h2 className="mt-1 text-xl font-semibold text-white">
          Multi-tier troubleshooting &amp; automation assistant
        </h2>
      </header>

      <div className="max-h-80 space-y-4 overflow-y-auto pr-1">
        {conversation.map((message) => (
          <article
            key={message.id}
            className={`rounded-2xl border px-4 py-3 text-sm ${
              message.sender === "assistant"
                ? "border-accent/40 bg-accent/5 text-white"
                : "border-border/30 bg-black/30 text-muted"
            }`}
          >
            <header className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
                {message.sender === "assistant" ? "Assistant" : "You"}
              </span>
            </header>
            <p className="leading-snug">{message.content}</p>
            {message.response && (
              <div className="mt-4 space-y-3">
                {message.response.insights.length > 0 && (
                  <div className="space-y-2">
                    {message.response.insights.map((insight) => (
                      <div
                        key={insight.title}
                        className="rounded-xl border border-border/40 bg-black/30 px-3 py-2 text-xs text-muted"
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
                          {insight.title}
                        </p>
                        <p className="mt-1 text-muted">{insight.detail}</p>
                      </div>
                    ))}
                  </div>
                )}
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
                    Recommended Actions
                  </p>
                  <ul className="mt-2 space-y-2 text-xs text-muted">
                    {message.response.recommendations.map((recommendation) => (
                      <li
                        key={recommendation}
                        className="rounded-xl border border-border/30 bg-black/25 px-3 py-2"
                      >
                        {recommendation}
                      </li>
                    ))}
                  </ul>
                </div>
                {message.response.references.tickets.length > 0 && (
                  <div className="text-[11px] uppercase tracking-[0.2em] text-muted">
                    Linked tickets:{" "}
                    <span className="text-info">
                      {message.response.references.tickets.join(", ")}
                    </span>
                  </div>
                )}
                {message.response.references.knowledge.length > 0 && (
                  <div className="text-[11px] uppercase tracking-[0.2em] text-muted">
                    Knowledge:{" "}
                    <span className="text-info">
                      {message.response.references.knowledge.join(", ")}
                    </span>
                  </div>
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Ask for L1/L2 troubleshooting help, escalate an incident, or trigger automation..."
          className="h-24 rounded-2xl border border-border/40 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-muted focus:border-accent/50 focus:outline-none"
        />
        <button
          type="submit"
          className="w-full rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent/80"
        >
          Generate Guidance
        </button>
      </form>

      {lastAssistantResponse && lastAssistantResponse.quickReplies.length > 0 && (
        <div className="flex flex-wrap gap-2 text-xs">
          {lastAssistantResponse.quickReplies.map((reply) => (
            <button
              key={reply}
              onClick={() => onQuickPrompt(reply)}
              className="rounded-full border border-border/30 bg-black/30 px-3 py-1 text-muted transition hover:border-accent/40 hover:text-accent"
            >
              {reply}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
