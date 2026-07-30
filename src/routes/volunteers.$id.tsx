import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Phone,
  MapPin,
  Car,
  BadgeCheck,
  ShieldQuestion,
  Clock,
  Info,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell, Panel } from "@/components/astrea/AppShell";
import { AvailabilityChip, SkillChip } from "@/components/astrea/Chips";
import { useI18n } from "@/lib/i18n";
import { useAppState } from "@/lib/app-state";

export const Route = createFileRoute("/volunteers/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.id} — Volunteer Profile — ASTREA Command Center` },
      { name: "description", content: "Volunteer profile, skills, availability window and assignment history." },
    ],
  }),
  component: VolunteerDetailPage,
});

function VolunteerDetailPage() {
  const { id } = Route.useParams();
  const { t, b } = useI18n();
  const { volunteers, incidents, setVolunteerAvailability, toggleVerified, assignVolunteer } = useAppState();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [incidentChoice, setIncidentChoice] = useState("");

  const v = volunteers.find((x) => x.id === id);

  if (!v) {
    return (
      <AppShell>
        <div className="card-surface p-8 text-center">
          <p className="text-sm text-muted-foreground">{t("vol.notFound")}</p>
          <Link to="/volunteers" className="mt-3 inline-flex text-sm font-semibold text-primary">
            {t("vol.back")}
          </Link>
        </div>
      </AppShell>
    );
  }

  const openIncidents = incidents.filter((i) => i.status !== "resolved");

  return (
    <AppShell>
      <Link to="/volunteers" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
        <ArrowLeft className="size-4" /> {t("vol.back")}
      </Link>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-4">
          <div className="card-surface p-5">
            <div className="flex flex-wrap items-start gap-4">
              <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-lavender/20 text-xl font-bold text-lavender">
                {v.initials}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-xl font-semibold text-foreground">{b(v.name)}</h1>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                      v.verified ? "border-info/60 bg-info/10 text-info" : "border-warning/60 bg-warning/10 text-warning"
                    }`}
                  >
                    <BadgeCheck className="size-3.5" /> {v.verified ? t("vol.verified") : t("vol.pending")}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-4" /> {b(v.area)}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Phone className="size-4" /> {v.phone}
                </p>
              </div>
              <AvailabilityChip status={v.availability} />
            </div>
          </div>

          <Panel title={t("vol.skills")}>
            <div className="flex flex-wrap gap-2">
              {v.skills.map((s) => (
                <SkillChip key={s} skill={s} />
              ))}
            </div>
          </Panel>

          <div className="grid gap-4 sm:grid-cols-2">
            <Panel title={t("vol.window")}>
              <p className="flex items-center gap-2 text-sm text-foreground">
                <Clock className="size-4 text-warning" /> {b(v.window)}
              </p>
            </Panel>
            <Panel title={t("vol.vehicle")}>
              <p className="flex items-center gap-2 text-sm text-foreground">
                <Car className="size-4 text-info" /> {v.vehicle ? b(v.vehicle) : t("vol.noVehicle")}
              </p>
            </Panel>
          </div>

          <Panel title={t("vol.current")}>
            {v.current ? (
              <div className="rounded-[14px] border border-primary/30 bg-primary/5 p-3">
                <p className="text-xs font-semibold text-muted-foreground">{v.current.incidentId}</p>
                <p className="mt-1 text-sm font-medium text-foreground">{b(v.current.task)}</p>
                <p className="text-xs text-muted-foreground">{b(v.current.location)}</p>
                <p className="mt-1 text-xs font-semibold text-primary">{b(v.current.status)}</p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{t("vol.noCurrent")}</p>
            )}
          </Panel>

          <Panel title={t("vol.history")}>
            <ol className="space-y-3">
              {v.history.map((h, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm">
                  <span className={h.ok ? "mt-1 text-success" : "mt-1 text-warning"}>
                    {h.ok ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-foreground">
                      {b(h.type)} · {b(h.location)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {h.date} · {b(h.outcome)}
                    </p>
                  </div>
                </li>
              ))}
              {v.history.length === 0 && <p className="text-sm text-muted-foreground">—</p>}
            </ol>
          </Panel>
        </div>

        <aside className="space-y-4">
          <Panel title={t("case.actions")}>
            <div className="space-y-2">
              {!pickerOpen ? (
                <button
                  onClick={() => setPickerOpen(true)}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-[12px] bg-primary px-3 text-sm font-semibold text-primary-foreground hover-glow"
                >
                  {t("vol.assign")}
                </button>
              ) : (
                <div className="space-y-2">
                  <select
                    value={incidentChoice}
                    onChange={(e) => setIncidentChoice(e.target.value)}
                    className="min-h-[44px] w-full rounded-[12px] border border-border bg-elevated px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
                  >
                    <option value="" disabled>
                      {t("vol.pickIncident")}
                    </option>
                    {openIncidents.map((i) => (
                      <option key={i.id} value={i.id}>
                        {i.id} · {b(i.location)}
                      </option>
                    ))}
                  </select>
                  <button
                    disabled={!incidentChoice}
                    onClick={() => {
                      assignVolunteer(v.id, incidentChoice);
                      toast.success(`${t("vol.assigned")}: ${incidentChoice}`);
                      setPickerOpen(false);
                      setIncidentChoice("");
                    }}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-[12px] bg-primary px-3 text-sm font-semibold text-primary-foreground hover-glow disabled:opacity-40"
                  >
                    {t("common.confirm")}
                  </button>
                </div>
              )}

              <button
                onClick={() => toast(`${t("vol.contact")}: ${v.phone}`)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] border border-info/60 bg-info/10 px-3 text-sm font-semibold text-info hover-glow"
              >
                <Phone className="size-4" /> {t("vol.contact")}
              </button>

              {v.availability !== "offline" ? (
                <button
                  onClick={() => {
                    setVolunteerAvailability(v.id, "offline");
                    toast(`${b(v.name)} — ${t("vol.markUnavailable")}`);
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-[12px] border border-warning/60 bg-warning/10 px-3 text-sm font-semibold text-warning hover-glow"
                >
                  {t("vol.markUnavailable")}
                </button>
              ) : (
                <button
                  onClick={() => {
                    setVolunteerAvailability(v.id, "available");
                    toast.success(`${b(v.name)} — ${t("vol.markAvailable")}`);
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-[12px] border border-success/60 bg-success/10 px-3 text-sm font-semibold text-success hover-glow"
                >
                  {t("vol.markAvailable")}
                </button>
              )}

              <div className="border-t border-border pt-2">
                <p className="mb-1.5 flex items-center gap-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  <ShieldQuestion className="size-3.5" /> {t("vol.adminOnly")}
                </p>
                <button
                  onClick={() => {
                    toggleVerified(v.id);
                    toast.success(v.verified ? t("vol.revoke") : t("vol.verify"));
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-[12px] border border-lavender/60 bg-lavender/10 px-3 text-sm font-semibold text-lavender hover-glow"
                >
                  {v.verified ? t("vol.revoke") : t("vol.verify")}
                </button>
              </div>
            </div>
          </Panel>

          <div className="flex items-start gap-2 rounded-[14px] border border-info/40 bg-info/10 px-3 py-2.5">
            <Info className="mt-0.5 size-4 shrink-0 text-info" />
            <p className="text-xs leading-relaxed text-foreground">{t("vol.privacy")}</p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
