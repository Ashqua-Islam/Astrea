import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { AppShell } from "@/components/astrea/AppShell";
import { IncidentMap } from "@/components/astrea/IncidentMap";
import { CaseDetailPanel } from "@/components/astrea/CaseDetailPanel";
import { MapFilters, defaultMapFilters, filterIncidents, type MapFilterState } from "@/components/astrea/MapFilters";
import { useI18n } from "@/lib/i18n";
import { useAppState } from "@/lib/app-state";
import { facilities, type Incident } from "@/lib/mock-data";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "Live Map — ASTREA Command Center" },
      {
        name: "description",
        content: "Full-screen live incident map with severity clusters, resource layers and location search.",
      },
      { property: "og:title", content: "Live Map — ASTREA Command Center" },
      { property: "og:description", content: "Severity-coded live incident map for disaster response teams." },
    ],
  }),
  component: LiveMapPage,
});

function LiveMapPage() {
  const { t, b } = useI18n();
  const { incidents } = useAppState();
  const [filters, setFilters] = useState<MapFilterState>(defaultMapFilters);
  const [selected, setSelected] = useState<Incident | null>(null);

  const visible = useMemo(
    () =>
      filterIncidents(incidents, filters, (i, q) =>
        `${i.id} ${b(i.location)} ${b(i.type)} ${i.district}`.toLowerCase().includes(q),
      ),
    [incidents, filters, b],
  );

  const visibleFacilities = useMemo(
    () =>
      facilities.filter((f) => {
        const layerOk =
          f.kind === "shelter"
            ? filters.layers.includes("shelters")
            : f.kind === "hospital"
              ? filters.layers.includes("hospitals")
              : filters.layers.includes("teams");
        const districtOk = filters.district === "all" || f.district === filters.district;
        return layerOk && districtOk;
      }),
    [filters],
  );

  return (
    <AppShell fullBleed>
      <div className="flex h-[calc(100vh-64px)] flex-col lg:flex-row">
        <aside className="w-full shrink-0 overflow-y-auto border-b border-border bg-card p-4 lg:w-[300px] lg:border-r lg:border-b-0">
          <h1 className="mb-3 font-display text-lg font-semibold text-foreground">{t("map.filters")}</h1>
          <label className="relative mb-4 block">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={filters.query}
              onChange={(e) => setFilters({ ...filters, query: e.target.value })}
              placeholder={t("map.search")}
              className="min-h-[44px] w-full rounded-[12px] border border-border bg-elevated pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none"
            />
          </label>
          <MapFilters value={filters} onChange={setFilters} showAdvanced />
          <p className="mt-4 text-xs text-muted-foreground">
            {t("map.showing")} {visible.length + visibleFacilities.length} {t("map.of")}{" "}
            {incidents.length + facilities.length} {t("map.markers")}
          </p>
        </aside>

        <div className="relative min-h-[420px] flex-1 p-3">
          <IncidentMap incidents={visible} facilities={visibleFacilities} onSelect={setSelected} />
        </div>

        {selected && (
          <aside className="w-full shrink-0 border-t border-border p-3 lg:w-[340px] lg:border-t-0 lg:border-l">
            <CaseDetailPanel incident={selected} onClose={() => setSelected(null)} />
          </aside>
        )}
      </div>
    </AppShell>
  );
}
