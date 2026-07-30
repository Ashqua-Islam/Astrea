import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Siren,
  AlertOctagon,
  Users,
  BedDouble,
  Home,
  TrendingUp,
  TrendingDown,
  Waves,
  HeartPulse,
  Building2,
  Flame,
  Mountain,
  Zap,
  Package,
  ArrowRight,
} from "lucide-react";
import { AppShell, PageHeader, Panel } from "@/components/astrea/AppShell";
import { IncidentMap } from "@/components/astrea/IncidentMap";
import { CaseDetailPanel } from "@/components/astrea/CaseDetailPanel";
import { AiBriefPanel } from "@/components/astrea/AiBrief";
import { MapFilters, defaultMapFilters, filterIncidents, type MapFilterState } from "@/components/astrea/MapFilters";
import { AreaChip, SeverityChip } from "@/components/astrea/Chips";
import { useI18n, formatNum } from "@/lib/i18n";
import { useAppState } from "@/lib/app-state";
import {
  areaHealth,
  communityTotals,
  facilities,
  kpis,
  resources,
  type CheckinStatus,
  type Incident,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — ASTREA Command Center" },
      {
        name: "description",
        content:
          "Live disaster situation overview: active SOS, critical cases, incident map, resource allocation and AI Commander brief.",
      },
      { property: "og:title", content: "Overview — ASTREA Command Center" },
      {
        property: "og:description",
        content: "Real-time disaster response overview for district officers and NDRF/SDRF teams.",
      },
    ],
  }),
  component: OverviewPage,
});

const typeIcons: Record<string, typeof Waves> = {
  Waves,
  HeartPulse,
  Building2,
  Flame,
  Mountain,
  Users,
  Zap,
  Package,
};

function KpiCard({
  icon: Icon,
  label,
  value,
  suffix,
  trend,
  tone,
}: {
  icon: typeof Siren;
  label: string;
  value: string;
  suffix?: string;
  trend: number;
  tone: "danger" | "warning" | "success" | "info" | "lavender";
}) {
  const { t } = useI18n();
  const up = trend >= 0;
  const toneMap = {
    danger: "text-danger bg-danger/10",
    warning: "text-warning bg-warning/10",
    success: "text-success bg-success/10",
    info: "text-info bg-info/10",
    lavender: "text-lavender bg-lavender/10",
  };
  return (
    <div className="card-surface flex items-start gap-3 p-4">
      <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-[14px]", toneMap[tone])}>
        <Icon className="size-5" strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm text-muted-foreground">{label}</p>
        <p className="font-display text-2xl font-semibold text-foreground">
          {value}
          {suffix}
        </p>
        <p
          className={cn(
            "mt-0.5 flex items-center gap-1 text-xs font-semibold",
            up ? "text-danger" : "text-success",
          )}
        >
          {up ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}
          {up ? "+" : ""}
          {trend} · <span className="font-normal text-muted-foreground">{t("kpi.trend")}</span>
        </p>
      </div>
    </div>
  );
}

function OverviewPage() {
  const { t, b, lang } = useI18n();
  const { incidents } = useAppState();
  const [filters, setFilters] = useState<MapFilterState>(defaultMapFilters);
  const [selected, setSelected] = useState<Incident | null>(null);
  const [sort, setSort] = useState<"triage" | "time" | "severity">("triage");

  const visible = useMemo(
    () => filterIncidents(incidents, filters, () => true),
    [incidents, filters],
  );

  const visibleFacilities = useMemo(
    () =>
      facilities.filter((f) =>
        f.kind === "shelter"
          ? filters.layers.includes("shelters")
          : f.kind === "hospital"
            ? filters.layers.includes("hospitals")
            : filters.layers.includes("teams"),
      ),
    [filters],
  );

  const sevRank = { critical: 0, high: 1, medium: 2, low: 3 } as const;
  const recent = useMemo(() => {
    const list = [...incidents];
    if (sort === "triage") list.sort((a, c) => c.triage - a.triage);
    if (sort === "time") list.sort((a, c) => a.minutesAgo - c.minutesAgo);
    if (sort === "severity") list.sort((a, c) => sevRank[a.severity] - sevRank[c.severity]);
    return list.slice(0, 7);
  }, [incidents, sort]);

  const community: { key: CheckinStatus | "shelters"; label: string; tone: string; value: number }[] = [
    { key: "safe", label: t("com.safe"), tone: "text-success", value: communityTotals.safe },
    { key: "supplies", label: t("com.supplies"), tone: "text-warning", value: communityTotals.supplies },
    { key: "rescue", label: t("com.rescue"), tone: "text-danger", value: communityTotals.rescue },
    { key: "medical", label: t("com.medical"), tone: "text-danger", value: communityTotals.medical },
    { key: "volunteer", label: t("com.volunteer"), tone: "text-community", value: communityTotals.volunteer },
    { key: "shelters", label: t("com.sheltersAvailable"), tone: "text-lavender", value: communityTotals.shelter },
  ];

  return (
    <AppShell>
      <PageHeader title={t("common.overview")} subtitle={t("brand.tagline")} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <KpiCard icon={Siren} label={t("kpi.activeSos")} value={formatNum(kpis.activeSos, lang)} trend={kpis.activeSosTrend} tone="danger" />
        <KpiCard icon={AlertOctagon} label={t("kpi.criticalCases")} value={formatNum(kpis.critical, lang)} trend={kpis.criticalTrend} tone="danger" />
        <KpiCard icon={Users} label={t("kpi.availableTeams")} value={formatNum(kpis.teams, lang)} trend={kpis.teamsTrend} tone="success" />
        <KpiCard icon={BedDouble} label={t("kpi.hospital")} value={formatNum(kpis.hospital, lang)} suffix="%" trend={kpis.hospitalTrend} tone="warning" />
        <KpiCard icon={Home} label={t("kpi.shelter")} value={formatNum(kpis.shelter, lang)} suffix="%" trend={kpis.shelterTrend} tone="info" />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(360px,1fr)]">
        <Panel
          title={t("map.title")}
          action={
            <Link to="/map" className="flex items-center gap-1 text-sm font-semibold text-primary">
              {t("nav.map")} <ArrowRight className="size-4" />
            </Link>
          }
          bodyClassName="p-0"
          className="min-h-[560px]"
        >
          <div className="border-b border-border p-3">
            <MapFilters value={filters} onChange={setFilters} />
          </div>
          <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="h-[420px] p-3">
              <IncidentMap incidents={visible} facilities={visibleFacilities} onSelect={setSelected} />
              <p className="mt-2 text-xs text-muted-foreground">
                {t("map.showing")} {visible.length} {t("map.of")} {incidents.length} · {t("map.clickHint")}
              </p>
            </div>
            {selected && (
              <div className="w-full border-t border-border p-3 lg:w-[330px] lg:border-t-0 lg:border-l">
                <CaseDetailPanel incident={selected} onClose={() => setSelected(null)} />
              </div>
            )}
          </div>
        </Panel>

        <AiBriefPanel />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel
          title={t("rep.recent")}
          action={
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="min-h-[36px] rounded-[12px] border border-border bg-elevated px-2 text-xs text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
            >
              <option value="triage">{t("rep.sortTriage")}</option>
              <option value="time">{t("rep.sortTime")}</option>
              <option value="severity">{t("rep.sortSeverity")}</option>
            </select>
          }
          bodyClassName="p-2"
        >
          <ul className="divide-y divide-border">
            {recent.map((i) => {
              const Icon = typeIcons[i.icon] ?? Waves;
              return (
                <li key={i.id}>
                  <button
                    onClick={() => setSelected(i)}
                    className="flex w-full items-center gap-3 rounded-[14px] px-2 py-3 text-left hover:bg-accent"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-elevated text-primary">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-foreground">{b(i.type)}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {i.id} · {b(i.location)}
                      </span>
                    </span>
                    <SeverityChip severity={i.severity} />
                    <span className="w-16 text-right text-xs text-muted-foreground">
                      {i.minutesAgo < 60
                        ? `${i.minutesAgo} ${t("common.min")}`
                        : `${Math.round(i.minutesAgo / 60)} ${t("common.hr")}`}{" "}
                      {t("common.ago")}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel title={t("res.title")} action={<Link to="/resources" className="text-sm font-semibold text-primary">{t("common.viewAll")}</Link>}>
          <ul className="space-y-3.5">
            {resources.slice(0, 6).map((r) => {
              const pct = Math.round((r.deployed / r.total) * 100);
              return (
                <li key={r.key}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-medium text-foreground">{b(r.label)}</span>
                    <span className="text-muted-foreground tabular-nums">
                      {formatNum(r.total - r.deployed, lang)} / {formatNum(r.total, lang)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-elevated">
                    <div
                      className={cn("h-full rounded-full", pct > 85 ? "bg-danger" : pct > 65 ? "bg-warning" : "bg-success")}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel title={t("area.title")}>
          <ul className="divide-y divide-border">
            {areaHealth.map((a) => (
              <li key={a.sector} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{b(a.name)}</p>
                  <p className="text-xs text-muted-foreground">{a.district}</p>
                </div>
                <AreaChip status={a.status} />
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title={t("com.summary")} action={<Link to="/community" className="text-sm font-semibold text-primary">{t("common.viewAll")}</Link>}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {community.map((c) => (
              <div key={c.key} className="rounded-[14px] border border-border bg-elevated p-3">
                <p className={cn("font-display text-xl font-semibold", c.tone)}>{formatNum(c.value, lang)}</p>
                <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{c.label}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
