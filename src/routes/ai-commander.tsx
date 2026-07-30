import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, ShieldAlert, Gauge, CheckCircle2, Loader2 } from "lucide-react";
import { AppShell, PageHeader, Panel } from "@/components/astrea/AppShell";
import { AiChat } from "@/components/astrea/AiBrief";
import { useI18n } from "@/lib/i18n";
import { useAppState } from "@/lib/app-state";
import { briefs, recommendations } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ai-commander")({
  head: () => ({
    meta: [
      { title: "AI Commander — ASTREA Command Center" },
      {
        name: "description",
        content: "Full AI Commander console: brief history, officer chat and actionable recommendations for authorization.",
      },
      { property: "og:title", content: "AI Commander — ASTREA Command Center" },
      { property: "og:description", content: "Decision support console — AI recommends, a human officer authorizes." },
    ],
  }),
  component: AiCommanderPage,
});

const priorityStyle: Record<string, string> = {
  critical: "border-danger/60 text-danger bg-danger/10",
  high: "border-primary/60 text-primary bg-primary/10",
  medium: "border-warning/60 text-warning bg-warning/10",
  low: "border-success/60 text-success bg-success/10",
};

function AiCommanderPage() {
  const { t, b } = useI18n();
  const { recStates, approveRec } = useAppState();
  const [activeBrief, setActiveBrief] = useState(briefs[0].id);
  const brief = briefs.find((x) => x.id === activeBrief) ?? briefs[0];

  return (
    <AppShell>
      <PageHeader title={t("nav.ai")} subtitle={t("ai.decisionSupport")} />

      <div className="grid gap-4 xl:grid-cols-[240px_minmax(0,1fr)_340px]">
        <Panel title={t("ai.history")} bodyClassName="p-2">
          <ul className="space-y-1">
            {briefs.map((br) => (
              <li key={br.id}>
                <button
                  onClick={() => setActiveBrief(br.id)}
                  className={cn(
                    "flex w-full flex-col items-start gap-0.5 rounded-[12px] px-3 py-2.5 text-left",
                    br.id === activeBrief ? "bg-primary/12 text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  <span className="text-sm font-semibold">{br.id}</span>
                  <span className="text-xs">{br.at}</span>
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="flex min-h-0 flex-col gap-4">
          <section className="card-surface flex flex-col gap-3 p-4">
            <div className="flex items-center gap-2">
              <Sparkles className="size-5 text-lavender" />
              <h2 className="font-display text-base font-semibold text-foreground">
                {t("ai.title")} · {brief.id}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-success/60 bg-success/10 px-2.5 py-1 font-semibold text-success">
                <Gauge className="size-3.5" /> {t("ai.confidence")} {brief.confidence}%
              </span>
              <span className="text-muted-foreground">
                {t("ai.generated")} {brief.at}
              </span>
            </div>
            <ul className="space-y-2.5">
              {brief.bullets.map((line, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {b(line)}
                </li>
              ))}
            </ul>
            <div className="flex items-start gap-2 rounded-[14px] border border-info/40 bg-info/10 px-3 py-2.5">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-info" />
              <p className="text-xs leading-relaxed text-foreground">{t("ai.decisionSupport")}</p>
            </div>
          </section>

          <section className="card-surface flex min-h-[420px] flex-1 flex-col p-4">
            <h2 className="mb-3 font-display text-base font-semibold text-foreground">{t("ai.chat")}</h2>
            <AiChat />
          </section>
        </div>

        <Panel title={t("ai.recommendations")} bodyClassName="p-3">
          <div className="space-y-3">
            {recommendations.map((r) => {
              const state = recStates[r.id] ?? "pending";
              return (
                <div key={r.id} className="rounded-[14px] border border-border bg-elevated p-3">
                  <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold", priorityStyle[r.priority])}>
                    {t(`sev.${r.priority}`)}
                  </span>
                  <p className="mt-2 text-sm font-semibold text-foreground">{b(r.title)}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{b(r.rationale)}</p>
                  <p className="mt-1 text-xs font-medium text-primary">{b(r.impact)}</p>

                  {state === "pending" && (
                    <button
                      onClick={() => approveRec(r.id)}
                      className="mt-3 flex min-h-[40px] w-full items-center justify-center rounded-[10px] bg-primary text-xs font-semibold text-primary-foreground hover-glow"
                    >
                      {t("ai.approve")}
                    </button>
                  )}
                  {state === "executing" && (
                    <div className="mt-3 flex min-h-[40px] w-full items-center justify-center gap-2 rounded-[10px] border border-warning/60 bg-warning/10 text-xs font-semibold text-warning">
                      <Loader2 className="size-3.5 animate-spin" /> {t("ai.executing")}
                    </div>
                  )}
                  {state === "deployed" && (
                    <div className="mt-3 flex min-h-[40px] w-full items-center justify-center gap-2 rounded-[10px] border border-success/60 bg-success/10 text-xs font-semibold text-success">
                      <CheckCircle2 className="size-3.5" /> {t("ai.deployed")}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
