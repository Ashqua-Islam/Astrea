import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Phone, Car, BadgeCheck, Clock3 } from "lucide-react";
import { AppShell, PageHeader } from "@/components/astrea/AppShell";
import { AvailabilityChip, SkillChip } from "@/components/astrea/Chips";
import { useI18n } from "@/lib/i18n";
import { useAppState } from "@/lib/app-state";
import { districtLabels, districts, type Availability, type Skill } from "@/lib/mock-data";

export const Route = createFileRoute("/volunteers")({
  head: () => ({
    meta: [
      { title: "Volunteers — ASTREA Command Center" },
      {
        name: "description",
        content: "Registered and verified volunteer responders with skills, availability and district coverage.",
      },
      { property: "og:title", content: "Volunteers — ASTREA Command Center" },
      { property: "og:description", content: "Volunteer roster with search, skill and availability filters." },
    ],
  }),
  component: VolunteersPage,
});

const skillKeys: Skill[] = ["medical", "rescue", "logistics", "food", "transport", "counseling", "other"];
const availKeys: Availability[] = ["available", "onAssignment", "offline"];

function VolunteersPage() {
  const { t, b } = useI18n();
  const { volunteers } = useAppState();
  const [q, setQ] = useState("");
  const [skill, setSkill] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [district, setDistrict] = useState("all");

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    return volunteers.filter((v) => {
      if (skill !== "all" && !v.skills.includes(skill as Skill)) return false;
      if (availability !== "all" && v.availability !== availability) return false;
      if (district !== "all" && v.district !== district) return false;
      if (query && !`${b(v.name)} ${b(v.area)}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [volunteers, q, skill, availability, district, b]);

  return (
    <AppShell>
      <PageHeader title={t("vol.title")} subtitle={t("vol.subtitle")} />

      <div className="mb-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <label className="relative md:col-span-2">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("vol.search")}
            className="min-h-[44px] w-full rounded-[12px] border border-border bg-card pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none"
          />
        </label>
        <select
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          className="min-h-[44px] rounded-[12px] border border-border bg-card px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
        >
          <option value="all">{t("vol.allSkills")}</option>
          {skillKeys.map((s) => (
            <option key={s} value={s}>
              {t(`skill.${s}`)}
            </option>
          ))}
        </select>
        <select
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className="min-h-[44px] rounded-[12px] border border-border bg-card px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
        >
          <option value="all">{t("vol.allAvailability")}</option>
          {availKeys.map((a) => (
            <option key={a} value={a}>
              {t(`vol.${a}`)}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setDistrict("all")}
          className={`min-h-[36px] rounded-full border px-3 text-xs font-semibold ${district === "all" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}
        >
          {t("rep.allDistricts")}
        </button>
        {districts.map((d) => (
          <button
            key={d}
            onClick={() => setDistrict(d)}
            className={`min-h-[36px] rounded-full border px-3 text-xs font-semibold ${district === d ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}
          >
            {b(districtLabels[d])}
          </button>
        ))}
      </div>

      <p className="mb-3 text-sm text-muted-foreground">
        {rows.length} {t("vol.count")}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map((v) => (
          <div key={v.id} className="card-surface flex flex-col gap-3 p-4">
            <div className="flex items-start gap-3">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-lavender/20 text-sm font-bold text-lavender">
                {v.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 truncate font-display text-base font-semibold text-foreground">
                  {b(v.name)}
                  {v.verified && <BadgeCheck className="size-4 shrink-0 text-info" />}
                </p>
                <p className="truncate text-xs text-muted-foreground">{b(v.area)}</p>
              </div>
              <AvailabilityChip status={v.availability} />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {v.skills.map((s) => (
                <SkillChip key={s} skill={s} />
              ))}
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Phone className="size-3.5" /> {v.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <Car className="size-3.5" /> {v.vehicle ? b(v.vehicle) : t("vol.noVehicle")}
              </span>
            </div>

            {v.current && (
              <div className="flex items-center gap-1.5 rounded-[10px] border border-primary/30 bg-primary/5 px-2.5 py-1.5 text-xs text-foreground">
                <Clock3 className="size-3.5 shrink-0 text-primary" />
                <span className="truncate">{b(v.current.task)}</span>
              </div>
            )}

            <Link
              to="/volunteers/$id"
              params={{ id: v.id }}
              className="mt-1 flex min-h-[40px] items-center justify-center rounded-[12px] border border-border text-sm font-semibold text-foreground hover-glow"
            >
              {t("vol.viewProfile")}
            </Link>
          </div>
        ))}

        {rows.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-muted-foreground">{t("rep.none")}</p>
        )}
      </div>
    </AppShell>
  );
}
