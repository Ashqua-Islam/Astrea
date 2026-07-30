import { useI18n } from "@/lib/i18n";
import { incidentTypes, districtLabels, districts } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Layers, Filter, RotateCcw } from "lucide-react";

export type MapFilterState = {
  severities: string[];
  types: string[];
  layers: string[];
  district: string;
  range: string;
  query: string;
};

export const defaultMapFilters: MapFilterState = {
  severities: ["critical", "high", "medium", "low"],
  types: [],
  layers: ["incidents", "shelters", "hospitals", "teams"],
  district: "all",
  range: "24h",
  query: "",
};

const sevColors: Record<string, string> = {
  critical: "border-danger/60 text-danger bg-danger/10",
  high: "border-primary/60 text-primary bg-primary/10",
  medium: "border-warning/60 text-warning bg-warning/10",
  low: "border-success/60 text-success bg-success/10",
};

function Toggle({
  active,
  onClick,
  className,
  children,
}: {
  active: boolean;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "min-h-[36px] rounded-full border px-3 text-xs font-semibold transition-colors",
        active ? className : "border-border text-muted-foreground opacity-60 hover:opacity-100",
      )}
    >
      {children}
    </button>
  );
}

export function MapFilters({
  value,
  onChange,
  showAdvanced = false,
}: {
  value: MapFilterState;
  onChange: (v: MapFilterState) => void;
  showAdvanced?: boolean;
}) {
  const { t, b } = useI18n();

  const toggleIn = (key: "severities" | "types" | "layers", item: string) => {
    const list = value[key];
    onChange({
      ...value,
      [key]: list.includes(item) ? list.filter((x) => x !== item) : [...list, item],
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          <Filter className="size-3.5" /> {t("map.severity")}
        </p>
        <div className="flex flex-wrap gap-2">
          {(["critical", "high", "medium", "low"] as const).map((s) => (
            <Toggle
              key={s}
              active={value.severities.includes(s)}
              onClick={() => toggleIn("severities", s)}
              className={sevColors[s]}
            >
              {t(`sev.${s}`)}
            </Toggle>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          <Layers className="size-3.5" /> {t("map.layers")}
        </p>
        <div className="flex flex-wrap gap-2">
          {(["incidents", "shelters", "hospitals", "teams"] as const).map((l) => (
            <Toggle
              key={l}
              active={value.layers.includes(l)}
              onClick={() => toggleIn("layers", l)}
              className="border-lavender/60 bg-lavender/10 text-lavender"
            >
              {t(`layer.${l}`)}
            </Toggle>
          ))}
        </div>
      </div>

      {showAdvanced && (
        <>
          <div>
            <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">{t("map.type")}</p>
            <div className="flex flex-wrap gap-2">
              {incidentTypes.map((ty) => (
                <Toggle
                  key={ty.key}
                  active={value.types.length === 0 || value.types.includes(ty.key)}
                  onClick={() => toggleIn("types", ty.key)}
                  className="border-info/60 bg-info/10 text-info"
                >
                  {b(ty.label)}
                </Toggle>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {t("rep.district")}
            </p>
            <select
              value={value.district}
              onChange={(e) => onChange({ ...value, district: e.target.value })}
              className="min-h-[44px] w-full rounded-[12px] border border-border bg-elevated px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
            >
              <option value="all">{t("rep.allDistricts")}</option>
              {districts.map((d) => (
                <option key={d} value={d}>
                  {b(districtLabels[d])}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">{t("map.range")}</p>
            <select
              value={value.range}
              onChange={(e) => onChange({ ...value, range: e.target.value })}
              className="min-h-[44px] w-full rounded-[12px] border border-border bg-elevated px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
            >
              <option value="24h">{t("map.last24")}</option>
              <option value="7d">{t("map.last7")}</option>
              <option value="30d">{t("map.last30")}</option>
            </select>
          </div>

          <button
            onClick={() => onChange({ ...defaultMapFilters })}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] border border-border text-sm font-semibold text-muted-foreground hover:text-foreground hover-glow"
          >
            <RotateCcw className="size-4" /> {t("map.reset")}
          </button>
        </>
      )}
    </div>
  );
}

export function filterIncidents<T extends { severity: string; typeKey: string; district: string; minutesAgo: number; id: string }>(
  list: T[],
  f: MapFilterState,
  match: (item: T, q: string) => boolean,
) {
  const hours = f.range === "24h" ? 24 : f.range === "7d" ? 24 * 7 : 24 * 30;
  const q = f.query.trim().toLowerCase();
  return list.filter((i) => {
    if (!f.layers.includes("incidents")) return false;
    if (!f.severities.includes(i.severity)) return false;
    if (f.types.length > 0 && !f.types.includes(i.typeKey)) return false;
    if (f.district !== "all" && i.district !== f.district) return false;
    if (i.minutesAgo > hours * 60) return false;
    if (q && !match(i, q)) return false;
    return true;
  });
}
