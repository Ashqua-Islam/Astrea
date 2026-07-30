import { useState, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { cn } from "@/lib/utils";
import { useAppState } from "@/lib/app-state";
import { useI18n } from "@/lib/i18n";
import { AlertTriangle } from "lucide-react";

export function AppShell({
  children,
  fullBleed = false,
}: {
  children: ReactNode;
  fullBleed?: boolean;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const { feedStale, toggleFeed, lastSync } = useAppState();
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-background">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <div className={cn("transition-[padding] duration-200", collapsed ? "pl-[74px]" : "pl-[248px]")}>
        <TopBar />
        {feedStale && (
          <div className="flex flex-wrap items-center gap-3 border-b border-warning/40 bg-warning/10 px-4 py-2.5 lg:px-6">
            <AlertTriangle className="size-5 text-warning" />
            <p className="text-sm font-medium text-foreground">{t("feed.stale")}</p>
            <span className="text-sm text-muted-foreground">
              {t("feed.lastSync")}: {lastSync}
            </span>
            <button
              onClick={toggleFeed}
              className="ml-auto min-h-[36px] rounded-[12px] border border-warning/60 px-3 text-sm font-semibold text-warning hover-glow"
            >
              {t("feed.retry")}
            </button>
          </div>
        )}
        <main className={cn(fullBleed ? "" : "p-4 lg:p-6")}>{children}</main>
      </div>
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-display text-2xl font-semibold text-foreground lg:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
  className,
  bodyClassName,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn("card-surface flex flex-col overflow-hidden", className)}>
      {title && (
        <header className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
          <h2 className="font-display text-base font-semibold text-foreground">{title}</h2>
          {action}
        </header>
      )}
      <div className={cn("flex-1 p-4", bodyClassName)}>{children}</div>
    </section>
  );
}
