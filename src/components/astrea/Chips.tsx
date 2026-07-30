import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";
import type { Severity } from "@/lib/mock-data";

const sevStyle: Record<Severity, string> = {
  critical: "border-danger/60 text-danger bg-danger/10",
  high: "border-primary/60 text-primary bg-primary/10",
  medium: "border-warning/60 text-warning bg-warning/10",
  low: "border-success/60 text-success bg-success/10",
};

export function Chip({
  children,
  className,
  dot,
}: {
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        className,
      )}
    >
      {dot ? <span className="size-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  );
}

export function SeverityChip({ severity, pulse }: { severity: Severity; pulse?: boolean }) {
  const { t } = useI18n();
  return (
    <Chip className={sevStyle[severity]}>
      <span className={cn("size-1.5 rounded-full bg-current", pulse && severity === "critical" && "pulse-ring")} />
      {t(`sev.${severity}`)}
    </Chip>
  );
}

const statusStyle: Record<string, string> = {
  new: "border-info/60 text-info bg-info/10",
  assigned: "border-lavender/60 text-lavender bg-lavender/10",
  inprogress: "border-warning/60 text-warning bg-warning/10",
  resolved: "border-success/60 text-success bg-success/10",
};

export function StatusChip({ status }: { status: string }) {
  const { t } = useI18n();
  return <Chip className={statusStyle[status] ?? ""}>{t(`st.${status}`)}</Chip>;
}

const areaStyle: Record<string, string> = {
  stable: "border-success/60 text-success bg-success/10",
  observation: "border-info/60 text-info bg-info/10",
  highrisk: "border-warning/60 text-warning bg-warning/10",
  critical: "border-danger/60 text-danger bg-danger/10",
};

export function AreaChip({ status }: { status: string }) {
  const { t } = useI18n();
  return <Chip className={areaStyle[status]}>{t(`area.${status}`)}</Chip>;
}

const availStyle: Record<string, string> = {
  available: "border-success/60 text-success bg-success/10",
  onAssignment: "border-primary/60 text-primary bg-primary/10",
  offline: "border-muted-foreground/40 text-muted-foreground bg-muted-foreground/10",
};

export function AvailabilityChip({ status }: { status: string }) {
  const { t } = useI18n();
  return <Chip className={availStyle[status]} dot>{t(`vol.${status}`)}</Chip>;
}

export function SkillChip({ skill }: { skill: string }) {
  const { t } = useI18n();
  const map: Record<string, string> = {
    medical: "border-danger/50 text-danger bg-danger/10",
    rescue: "border-info/50 text-info bg-info/10",
    logistics: "border-lavender/50 text-lavender bg-lavender/10",
    food: "border-success/50 text-success bg-success/10",
    transport: "border-primary/50 text-primary bg-primary/10",
    counseling: "border-community/50 text-community bg-community/10",
    other: "border-border text-muted-foreground bg-muted",
  };
  return <Chip className={map[skill]}>{t(`skill.${skill}`)}</Chip>;
}
