import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Languages, Moon, Sun, Bell, Users, Building2, ShieldCheck, Save } from "lucide-react";
import { toast } from "sonner";
import { AppShell, PageHeader, Panel } from "@/components/astrea/AppShell";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — ASTREA Command Center" },
      {
        name: "description",
        content: "Language, theme, notification preferences, user roles, organization info and data privacy settings.",
      },
      { property: "og:title", content: "Settings — ASTREA Command Center" },
      { property: "og:description", content: "Configure ASTREA Command Center preferences." },
    ],
  }),
  component: SettingsPage,
});

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full transition-colors",
        checked ? "bg-primary" : "bg-elevated border border-border",
      )}
    >
      <span
        className={cn(
          "absolute top-1 size-5 rounded-full bg-white shadow-sm transition-transform",
          checked ? "translate-x-6" : "translate-x-1",
        )}
      />
    </button>
  );
}

function Row({ title, desc, checked, onChange }: { title: string; desc?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{title}</p>
        {desc && <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>}
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

const roles = [
  { name: "Arjun Rathod", role: "District Disaster Officer", district: "Ahmedabad" },
  { name: "Neha Kapoor", role: "NDRF Coordinator", district: "Surat" },
  { name: "Sameer Bhatt", role: "SDRF Coordinator", district: "Rajkot" },
  { name: "Ritu Deshmukh", role: "Volunteer Manager", district: "Vadodara" },
];

function SettingsPage() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();

  const [sos, setSos] = useState(true);
  const [email, setEmail] = useState(true);
  const [aiPush, setAiPush] = useState(true);

  const [shareVol, setShareVol] = useState(true);
  const [retention, setRetention] = useState(true);
  const [anon, setAnon] = useState(false);

  const [orgName, setOrgName] = useState(t("brand.org"));
  const [orgDistrict, setOrgDistrict] = useState("Ahmedabad");
  const [contact, setContact] = useState("+91 79 2656 8000");

  const save = () => toast.success(t("set.saved"));

  return (
    <AppShell>
      <PageHeader title={t("set.title")} />

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title={t("set.appearance")}>
          <div className="divide-y divide-border">
            <div className="flex items-center justify-between gap-4 py-3">
              <div className="flex items-center gap-2">
                <Languages className="size-4 text-info" />
                <p className="text-sm font-medium text-foreground">{t("top.language")}</p>
              </div>
              <div className="flex items-center rounded-[12px] border border-border p-0.5">
                {(["en", "hi"] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={cn(
                      "min-h-[36px] rounded-[10px] px-3 text-xs font-bold transition-colors",
                      lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                    )}
                  >
                    {l === "en" ? "EN" : "हि"}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <div className="flex items-center gap-2">
                {theme === "dark" ? <Moon className="size-4 text-lavender" /> : <Sun className="size-4 text-warning" />}
                <p className="text-sm font-medium text-foreground">{t("top.theme")}</p>
              </div>
              <div className="flex items-center rounded-[12px] border border-border p-0.5">
                <button
                  onClick={() => theme !== "light" && toggle()}
                  className={cn(
                    "min-h-[36px] rounded-[10px] px-3 text-xs font-bold transition-colors",
                    theme === "light" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                  )}
                >
                  {t("top.light")}
                </button>
                <button
                  onClick={() => theme !== "dark" && toggle()}
                  className={cn(
                    "min-h-[36px] rounded-[10px] px-3 text-xs font-bold transition-colors",
                    theme === "dark" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                  )}
                >
                  {t("top.dark")}
                </button>
              </div>
            </div>
          </div>
        </Panel>

        <Panel
          title={t("set.notifications")}
          action={<Bell className="size-4 text-muted-foreground" />}
        >
          <div className="divide-y divide-border">
            <Row title={t("set.sos")} desc={t("set.sosDesc")} checked={sos} onChange={setSos} />
            <Row title={t("set.email")} desc={t("set.emailDesc")} checked={email} onChange={setEmail} />
            <Row title={t("set.aiPush")} desc={t("set.aiPushDesc")} checked={aiPush} onChange={setAiPush} />
          </div>
        </Panel>

        <Panel title={t("set.org")} action={<Building2 className="size-4 text-muted-foreground" />}>
          <div className="space-y-3">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">{t("set.orgName")}</span>
              <input
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="min-h-[44px] w-full rounded-[12px] border border-border bg-elevated px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">{t("set.orgDistrict")}</span>
              <input
                value={orgDistrict}
                onChange={(e) => setOrgDistrict(e.target.value)}
                className="min-h-[44px] w-full rounded-[12px] border border-border bg-elevated px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">{t("set.contact")}</span>
              <input
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="min-h-[44px] w-full rounded-[12px] border border-border bg-elevated px-3 text-sm text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
              />
            </label>
            <button
              onClick={save}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] bg-primary text-sm font-semibold text-primary-foreground hover-glow"
            >
              <Save className="size-4" /> {t("set.save")}
            </button>
          </div>
        </Panel>

        <Panel title={t("set.roles")} action={<Users className="size-4 text-muted-foreground" />}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                {roles.map((r) => (
                  <tr key={r.name} className="border-b border-border/60 last:border-0">
                    <td className="py-2.5 pr-3">
                      <p className="font-medium text-foreground">{r.name}</p>
                      <p className="text-xs text-muted-foreground">{r.district}</p>
                    </td>
                    <td className="py-2.5 text-right">
                      <span className="inline-flex items-center rounded-full border border-lavender/50 bg-lavender/10 px-2.5 py-1 text-xs font-semibold text-lavender">
                        {r.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title={t("set.privacy")} className="xl:col-span-2" action={<ShieldCheck className="size-4 text-muted-foreground" />}>
          <div className="divide-y divide-border">
            <Row title={t("set.shareVol")} checked={shareVol} onChange={setShareVol} />
            <Row title={t("set.retention")} checked={retention} onChange={setRetention} />
            <Row title={t("set.anon")} checked={anon} onChange={setAnon} />
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
