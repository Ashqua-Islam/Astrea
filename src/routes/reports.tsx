import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, Waves, HeartPulse, Building2, Flame, Mountain, Users, Zap, Package, Eye } from "lucide-react";
import { AppShell, PageHeader, Panel } from "@/components/astrea/AppShell";
import { SeverityChip, StatusChip } from "@/components/astrea/Chips";
import { CaseDetailPanel } from "@/components/astrea/CaseDetailPanel";
import { useI18n } from "@/lib/i18n";
import { useAppState } from "@/lib/app-state";
import { districtLabels, districts, type Incident } from "@/lib/mock-data";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Incident Reports — ASTREA Command Center" },
      { name: "description", content: "Searchable, filterable table of every reported incident with team assignment and status." },
      { property: "og:title", content: "Incident Reports — ASTREA Command Center" },
      { property: "og:description", content: "Full incident log with severity, status and assigned response teams." },
    ],
  }),
  component: ReportsPage,
});

const typeIcons: Record<string, typeof Waves> = { Waves, HeartPulse, Building2, Flame, Mountain, Users, Zap, Package };
const sevRank = { critical: 0, high: 1, medium: 2, low: 3 } as const;

function ReportsPage() {
  const { t, b, lang } = useI18n();
  const { incidents, setIncidentStatus } = useAppState();
  const [q, setQ] = useState("");
  const [sev, setSev] = useState("all");
  const [status, setStatus] = useState("all");
  const [district, setDistrict] = useState("all");
  const [sort, setSort] = useState<"triage" | "time" | "severity">("triage");
  const [selected, setSelected] = useState<Incident | null>(null);

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    const list = incidents.filter((i) => {
      if (sev !== "all" && i.severity !== sev) return false;
      if (status !== "all" && i.status !== status) return false;
      if (district !== "all" && i.district !== district) return false;
      if (query && !`${i.id} ${b(i.location)} ${b(i.type)} ${i.district}`.toLowerCase().includes(query)) return false;
      return true;
    });
    if (sort === "triage") list.sort((a, c) => c.triage - a.triage);
    if (sort === "time") list.sort((a, c) => a.minutesAgo - c.minutesAgo);
    if (sort === "severity") list.sort((a, c) => sevRank[a.severity] - sevRank[c.severity]);
    return list;
  }, [incidents, q, sev, status, district, sort, b]);

  const fmt = (iso: string) =>
    new Date(iso).toLocaleString(lang === "hi" ? "hi-IN" : "en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

  const sel = selected ? (incidents.find((i) => i.id === selected.id) ?? selected) : null;

  return (
    <AppShell>
      <PageHeader title={t("rep.title")} subtitle={t("rep.subtitle")} />

      <div className="mb-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <label className="relative md:col-span-2">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("rep.search")}
            className="min-h-[44px] w-full rounded-[12px] border border-border bg-card pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none"
          />
        </label>
        <select value={sev} onChange={(e) => setSev(e.target.value)} className="min-h-[44px] rounded-[12px] border border-border bg-card px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none">
          <option value="all">{t("rep.allSeverity")}</option>
          {(["critical", "high", "medium", "low"] as const).map((s) => (
            <option key={s} value={s}>{t(`sev.${s}`)}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="min-h-[44px] rounded-[12px] border border-border bg-card px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none">
          <option value="all">{t("rep.allStatus")}</option>
          {(["new", "assigned", "inprogress", "resolved"] as const).map((s) => (
            <option key={s} value={s}>{t(`st.${s}`)}</option>
          ))}
        </select>
        <select value={district} onChange={(e) => setDistrict(e.target.value)} className="min-h-[44px] rounded-[12px] border border-border bg-card px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none">
          <option value="all">{t("rep.allDistricts")}</option>
          {districts.map((d) => (
            <option key={d} value={d}>{b(districtLabels[d])}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_auto]">
        <Panel
          bodyClassName="p-0"
          title={`${rows.length} ${t("rep.title")}`}
          action={
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="min-h-[36px] rounded-[12px] border border-border bg-elevated px-2 text-xs text-foreground focus:ring-2 focus:ring-ring focus:outline-none">
              <option value="triage">{t("rep.sortTriage")}</option>
              <option value="time">{t("rep.sortTime")}</option>
              <option value="severity">{t("rep.sortSeverity")}</option>
            </select>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs tracking-wide text-muted-foreground uppercase">
                  <th className="px-4 py-3">{t("rep.id")}</th>
                  <th className="px-4 py-3">{t("case.type")}</th>
                  <th className="px-4 py-3">{t("case.location")}</th>
                  <th className="px-4 py-3">{t("case.severity")}</th>
                  <th className="px-4 py-3">{t("rep.status")}</th>
                  <th className="px-4 py-3">{t("case.team")}</th>
                  <th className="px-4 py-3">{t("case.time")}</th>
                  <th className="px-4 py-3">{t("rep.actions")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((i) => {
                  const Icon = typeIcons[i.icon] ?? Waves;
                  return (
                    <tr
                      key={i.id}
                      onClick={() => setSelected(i)}
                      className="cursor-pointer border-b border-border/60 transition-colors hover:bg-accent"
                    >
                      <td className="px-4 py-3 font-semibold text-foreground">{i.id}</td>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-2 text-foreground">
                          <Icon className="size-4 text-primary" /> {b(i.type)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{b(i.location)}</td>
                      <td className="px-4 py-3"><SeverityChip severity={i.severity} /></td>
                      <td className="px-4 py-3"><StatusChip status={i.status} /></td>
                      <td className="px-4 py-3 text-muted-foreground">{i.team ?? t("case.unassigned")}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">{fmt(i.reportedAt)}</td>
                      <td className="px-4 py-3">
                        <span className="flex gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <button onClick={() => setSelected(i)} className="flex min-h-[36px] items-center gap-1 rounded-[10px] border border-border px-2 text-xs font-semibold text-foreground hover-glow">
                            <Eye className="size-3.5" /> {t("rep.view")}
                          </button>
                          <button onClick={() => setSelected(i)} className="min-h-[36px] rounded-[10px] border border-lavender/60 px-2 text-xs font-semibold text-lavender hover-glow">
                            {t("case.assign")}
                          </button>
                          <button onClick={() => setIncidentStatus(i.id, "resolved")} className="min-h-[36px] rounded-[10px] border border-success/60 px-2 text-xs font-semibold text-success hover-glow">
                            {t("case.resolve")}
                          </button>
                        </span>
                      </td>
                    </tr>
                  );
                })}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-muted-foreground">{t("rep.none")}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Panel>

        {sel && (
          <aside className="w-full space-y-4 xl:w-[360px]">
            <CaseDetailPanel incident={sel} onClose={() => setSelected(null)} />
            <Panel title={t("rep.attachments")}>
              <div className="space-y-2 text-sm">
                {sel.hasPhoto && (
                  <div className="flex h-28 items-end rounded-[14px] border border-border bg-gradient-to-br from-info/25 to-lavender/25 p-3 text-xs font-medium text-foreground">
                    {t("rep.photo")}
                  </div>
                )}
                {sel.hasVoice && (
                  <div className="flex items-center gap-2 rounded-[14px] border border-border bg-elevated px-3 py-2.5 text-xs text-foreground">
                    <span className="size-2 rounded-full bg-primary" /> {t("rep.voice")} · 0:24
                  </div>
                )}
                <p className="text-xs text-muted-foreground">{t("rep.reporter")}: {b(sel.reporter)}</p>
              </div>
            </Panel>
            <Panel title={t("rep.activity")}>
              <ol className="space-y-3">
                {sel.log.map((l, idx) => (
                  <li key={idx} className="flex gap-3 text-sm">
                    <span className="w-12 shrink-0 text-xs font-semibold text-muted-foreground">{l.time}</span>
                    <span className="text-foreground">{b(l.text)}</span>
                  </li>
                ))}
              </ol>
            </Panel>
          </aside>
        )}
      </div>
    </AppShell>
  );
}
