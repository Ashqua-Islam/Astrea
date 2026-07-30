import { X, MapPin, Clock, Users, Shield, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Incident } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";
import { useAppState } from "@/lib/app-state";
import { SeverityChip, StatusChip } from "./Chips";
import { toast } from "sonner";

const teams = ["NDRF Team 4", "SDRF Unit 2", "NDRF Team 7", "Reserve Team R-9", "Coast Rescue C-2"];

export function CaseDetailPanel({ incident, onClose }: { incident: Incident; onClose: () => void }) {
  const { t, b, lang } = useI18n();
  const { assignTeam, setIncidentStatus, incidents } = useAppState();
  const live = incidents.find((i) => i.id === incident.id) ?? incident;

  const reported = new Date(live.reportedAt).toLocaleString(lang === "hi" ? "hi-IN" : "en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <div className="card-surface flex h-full flex-col overflow-hidden">
      <header className="flex items-start justify-between gap-2 border-b border-border px-4 py-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">{live.id}</p>
          <h3 className="font-display text-base font-semibold text-foreground">{b(live.type)}</h3>
        </div>
        <button
          onClick={onClose}
          aria-label={t("case.close")}
          className="flex size-9 items-center justify-center rounded-[12px] text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <X className="size-5" />
        </button>
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        <div className="flex flex-wrap gap-2">
          <SeverityChip severity={live.severity} pulse />
          <StatusChip status={live.status} />
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{b(live.description)}</p>

        <dl className="space-y-3 text-sm">
          <Row icon={<MapPin className="size-4 text-info" />} label={t("case.location")} value={b(live.location)} />
          <Row icon={<Clock className="size-4 text-warning" />} label={t("case.time")} value={reported} />
          <Row
            icon={<Shield className="size-4 text-lavender" />}
            label={t("case.team")}
            value={live.team ?? t("case.unassigned")}
          />
          <Row
            icon={<Users className="size-4 text-community" />}
            label={t("case.people")}
            value={`${live.affected}`}
          />
          <Row
            icon={<ArrowUpRight className="size-4 text-primary" />}
            label={t("case.triage")}
            value={`${live.triage} / 100`}
          />
        </dl>

        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {t("case.actions")}
          </p>
          <div className="space-y-2">
            <select
              value={live.team ?? ""}
              onChange={(e) => {
                assignTeam(live.id, e.target.value);
                toast.success(`${t("case.assign")}: ${e.target.value}`);
              }}
              className="min-h-[44px] w-full rounded-[12px] border border-border bg-elevated px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
            >
              <option value="" disabled>
                {t("case.assign")}
              </option>
              {teams.map((tm) => (
                <option key={tm} value={tm}>
                  {tm}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setIncidentStatus(live.id, "resolved");
                  toast.success(`${live.id} — ${t("st.resolved")}`);
                }}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] border border-success/60 bg-success/10 px-3 text-sm font-semibold text-success hover-glow"
              >
                <CheckCircle2 className="size-4" /> {t("case.resolve")}
              </button>
              <button
                onClick={() => {
                  setIncidentStatus(live.id, "inprogress");
                  toast(`${live.id} — ${t("case.escalate")}`);
                }}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] border border-danger/60 bg-danger/10 px-3 text-sm font-semibold text-danger hover-glow"
              >
                <ArrowUpRight className="size-4" /> {t("case.escalate")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5">{icon}</span>
      <div className="min-w-0">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="font-medium text-foreground">{value}</dd>
      </div>
    </div>
  );
}
