import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, ShieldCheck, Package, LifeBuoy, HeartPulse, Home, HandHeart } from "lucide-react";
import { AppShell, PageHeader, Panel } from "@/components/astrea/AppShell";
import { useI18n, formatNum } from "@/lib/i18n";
import { checkins, communityTotals, districtLabels, districts, type CheckinStatus } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community — ASTREA Command Center" },
      {
        name: "description",
        content: "Aggregate citizen check-in dashboard: safe, need supplies, need rescue, medical emergency, shelter and volunteer counts.",
      },
      { property: "og:title", content: "Community — ASTREA Command Center" },
      { property: "og:description", content: "Individual citizen check-ins searchable by district and status." },
    ],
  }),
  component: CommunityPage,
});

const statusIcons: Record<CheckinStatus, typeof ShieldCheck> = {
  safe: ShieldCheck,
  supplies: Package,
  rescue: LifeBuoy,
  medical: HeartPulse,
  shelter: Home,
  volunteer: HandHeart,
};

const statusTone: Record<CheckinStatus, string> = {
  safe: "text-success bg-success/10",
  supplies: "text-warning bg-warning/10",
  rescue: "text-danger bg-danger/10",
  medical: "text-danger bg-danger/10",
  shelter: "text-lavender bg-lavender/10",
  volunteer: "text-community bg-community/10",
};

const statusOrder: CheckinStatus[] = ["safe", "supplies", "rescue", "medical", "shelter", "volunteer"];
const statusKey: Record<CheckinStatus, string> = {
  safe: "com.safe",
  supplies: "com.supplies",
  rescue: "com.rescue",
  medical: "com.medical",
  shelter: "com.shelter",
  volunteer: "com.volunteer",
};

function CommunityPage() {
  const { t, b, lang } = useI18n();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [district, setDistrict] = useState("all");

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    return checkins.filter((c) => {
      if (status !== "all" && c.status !== status) return false;
      if (district !== "all" && c.district !== district) return false;
      if (query && !`${b(c.name)} ${c.district} ${b(c.area)}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [q, status, district, b]);

  return (
    <AppShell>
      <PageHeader title={t("com.title")} subtitle={t("com.subtitle")} />

      <Panel title={t("com.summary")} className="mb-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {statusOrder.map((s) => {
            const Icon = statusIcons[s];
            return (
              <div key={s} className="rounded-[14px] border border-border bg-elevated p-3">
                <span className={cn("flex size-9 items-center justify-center rounded-[12px]", statusTone[s])}>
                  <Icon className="size-4.5" />
                </span>
                <p className="mt-2 font-display text-xl font-semibold text-foreground">
                  {formatNum(communityTotals[s], lang)}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{t(statusKey[s])}</p>
              </div>
            );
          })}
        </div>
      </Panel>

      <div className="mb-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <label className="relative md:col-span-2">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("com.search")}
            className="min-h-[44px] w-full rounded-[12px] border border-border bg-card pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none"
          />
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="min-h-[44px] rounded-[12px] border border-border bg-card px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
        >
          <option value="all">{t("com.allStatuses")}</option>
          {statusOrder.map((s) => (
            <option key={s} value={s}>
              {t(statusKey[s])}
            </option>
          ))}
        </select>
        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          className="min-h-[44px] rounded-[12px] border border-border bg-card px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
        >
          <option value="all">{t("rep.allDistricts")}</option>
          {districts.map((d) => (
            <option key={d} value={d}>
              {b(districtLabels[d])}
            </option>
          ))}
        </select>
      </div>

      <Panel title={`${t("com.checkins")} · ${rows.length}`} bodyClassName="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs tracking-wide text-muted-foreground uppercase">
                <th className="px-4 py-3">{t("rep.id")}</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">{t("case.location")}</th>
                <th className="px-4 py-3">{t("rep.status")}</th>
                <th className="px-4 py-3">{t("com.people")}</th>
                <th className="px-4 py-3">{t("case.time")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => {
                const Icon = statusIcons[c.status];
                return (
                  <tr key={c.id} className="border-b border-border/60">
                    <td className="px-4 py-3 font-semibold text-foreground">{c.id}</td>
                    <td className="px-4 py-3 text-foreground">{b(c.name)}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {b(c.area)}, {c.district}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
                          statusTone[c.status],
                          c.status === "safe" && "border-success/60",
                          c.status === "supplies" && "border-warning/60",
                          (c.status === "rescue" || c.status === "medical") && "border-danger/60",
                          c.status === "shelter" && "border-lavender/60",
                          c.status === "volunteer" && "border-community/60",
                        )}
                      >
                        <Icon className="size-3.5" /> {t(statusKey[c.status])}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{c.people}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                      {c.minutesAgo} {t("common.min")} {t("common.ago")}
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">
                    {t("com.none")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>
    </AppShell>
  );
}
