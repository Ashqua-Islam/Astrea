import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Ambulance,
  Truck,
  ShieldCheck,
  Plane,
  Sailboat,
  BriefcaseMedical,
  Package,
  Users,
  Search,
  ArrowLeftRight,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell, PageHeader, Panel } from "@/components/astrea/AppShell";
import { useI18n, formatNum } from "@/lib/i18n";
import { districtLabels, districts, resources as seedResources, type ResourceCat } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — ASTREA Command Center" },
      {
        name: "description",
        content: "Resource allocation across ambulances, fire trucks, police units, helicopters, boats, medical kits and food packs.",
      },
      { property: "og:title", content: "Resources — ASTREA Command Center" },
      { property: "og:description", content: "District-level resource deployment and reassignment." },
    ],
  }),
  component: ResourcesPage,
});

const catIcons: Record<string, typeof Ambulance> = {
  Ambulance,
  Truck,
  ShieldCheck,
  Plane,
  Sailboat,
  BriefcaseMedical,
  Package,
  Users,
};

function pctOf(r: ResourceCat) {
  return Math.round((r.deployed / r.total) * 100);
}

function ResourceCard({
  r,
  onReassign,
}: {
  r: ResourceCat;
  onReassign: (key: string, from: string, to: string) => void;
}) {
  const { t, b, lang } = useI18n();
  const pct = pctOf(r);
  const Icon = catIcons[r.icon] ?? Package;
  const [from, setFrom] = useState(districts[0] as string);
  const [to, setTo] = useState(districts[1] as string);

  return (
    <div className="card-surface flex flex-col gap-3 p-4">
      <div className="flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-primary/10 text-primary">
          <Icon className="size-5" strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-base font-semibold text-foreground">{b(r.label)}</p>
          <p className="text-xs text-muted-foreground">
            {formatNum(r.total - r.deployed, lang)} {t("res.available")} · {formatNum(r.deployed, lang)} {t("res.deployed")}
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold",
            pct > 85 ? "border-danger/60 text-danger bg-danger/10" : pct > 65 ? "border-warning/60 text-warning bg-warning/10" : "border-success/60 text-success bg-success/10",
          )}
        >
          {pct}%
        </span>
      </div>

      <div className="h-2.5 overflow-hidden rounded-full bg-elevated">
        <div
          className={cn("h-full rounded-full", pct > 85 ? "bg-danger" : pct > 65 ? "bg-warning" : "bg-success")}
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-1 flex items-center gap-1.5">
        <select
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="min-h-[40px] flex-1 rounded-[10px] border border-border bg-elevated px-2 text-xs text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
        >
          {districts.map((d) => (
            <option key={d} value={d}>
              {b(districtLabels[d])}
            </option>
          ))}
        </select>
        <ArrowLeftRight className="size-4 shrink-0 text-muted-foreground" />
        <select
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="min-h-[40px] flex-1 rounded-[10px] border border-border bg-elevated px-2 text-xs text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
        >
          {districts.map((d) => (
            <option key={d} value={d}>
              {b(districtLabels[d])}
            </option>
          ))}
        </select>
        <button
          onClick={() => onReassign(r.key, from, to)}
          disabled={from === to}
          className="min-h-[40px] shrink-0 rounded-[10px] border border-primary/60 bg-primary/10 px-3 text-xs font-semibold text-primary hover-glow disabled:opacity-40"
        >
          {t("res.reassign")}
        </button>
      </div>
    </div>
  );
}

function ResourcesPage() {
  const { t, b, lang } = useI18n();
  const [q, setQ] = useState("");
  const [resources, setResources] = useState<ResourceCat[]>(seedResources);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return resources;
    return resources.filter((r) => b(r.label).toLowerCase().includes(query));
  }, [resources, q, b]);

  const reassign = (key: string, from: string, to: string) => {
    setResources((list) =>
      list.map((r) => {
        if (r.key !== key) return r;
        const fromStock = r.byDistrict[from];
        if (!fromStock || fromStock.total - fromStock.deployed < 1) return r;
        const byDistrict = { ...r.byDistrict };
        byDistrict[from] = { ...byDistrict[from], total: byDistrict[from].total - 1 };
        byDistrict[to] = { ...byDistrict[to], total: (byDistrict[to]?.total ?? 0) + 1 };
        return { ...r, byDistrict };
      }),
    );
    toast.success(t("res.reassigned"));
  };

  return (
    <AppShell>
      <PageHeader title={t("res.title")} subtitle={t("res.subtitle")} />

      <label className="relative mb-4 block max-w-sm">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("rep.search")}
          className="min-h-[44px] w-full rounded-[12px] border border-border bg-card pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((r) => (
          <ResourceCard key={r.key} r={r} onReassign={reassign} />
        ))}
      </div>

      <Panel title={t("res.breakdown")} className="mt-4">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs tracking-wide text-muted-foreground uppercase">
                <th className="px-3 py-2.5">{t("res.category")}</th>
                {districts.map((d) => (
                  <th key={d} className="px-3 py-2.5 whitespace-nowrap">
                    {b(districtLabels[d])}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {resources.map((r) => (
                <tr key={r.key} className="border-b border-border/60">
                  <td className="px-3 py-2.5 font-medium text-foreground">{b(r.label)}</td>
                  {districts.map((d) => {
                    const s = r.byDistrict[d];
                    return (
                      <td key={d} className="px-3 py-2.5 whitespace-nowrap text-muted-foreground tabular-nums">
                        {s ? `${formatNum(s.deployed, lang)} / ${formatNum(s.total, lang)}` : "—"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </AppShell>
  );
}
