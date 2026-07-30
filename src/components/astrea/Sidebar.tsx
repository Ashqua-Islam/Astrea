import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Map,
  FileText,
  Boxes,
  HandHeart,
  Users2,
  BrainCircuit,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { AstreaLogo } from "./Logo";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type NavItem = {
  to: "/" | "/map" | "/reports" | "/resources" | "/volunteers" | "/community" | "/ai-commander" | "/settings";
  key: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
};

const items: NavItem[] = [
  { to: "/", key: "nav.overview", icon: LayoutDashboard, exact: true },
  { to: "/map", key: "nav.map", icon: Map },
  { to: "/reports", key: "nav.reports", icon: FileText },
  { to: "/resources", key: "nav.resources", icon: Boxes },
  { to: "/volunteers", key: "nav.volunteers", icon: HandHeart },
  { to: "/community", key: "nav.community", icon: Users2 },
  { to: "/ai-commander", key: "nav.ai", icon: BrainCircuit },
  { to: "/settings", key: "nav.settings", icon: Settings },
];

export function Sidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const { t } = useI18n();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 flex flex-col border-r border-border bg-sidebar transition-[width] duration-200",
        collapsed ? "w-[74px]" : "w-[248px]",
      )}
    >
      <div className={cn("flex h-16 items-center border-b border-border px-4", collapsed && "justify-center px-0")}>
        <AstreaLogo showWordmark={!collapsed} />
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {items.map((item) => {
          const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              title={t(item.key)}
              className={cn(
                "flex min-h-[44px] items-center gap-3 rounded-[14px] px-3 text-[15px] font-medium transition-colors hover-glow",
                collapsed && "justify-center px-0",
                active
                  ? "bg-primary/12 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              <Icon
                className="size-5 shrink-0"
                strokeWidth={2}
                fill={active ? "currentColor" : "none"}
                fillOpacity={active ? 0.15 : 0}
              />
              {!collapsed && <span className="truncate">{t(item.key)}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        {!collapsed && (
          <p className="mb-3 px-2 text-xs leading-relaxed text-muted-foreground">{t("brand.tagline")}</p>
        )}
        <button
          onClick={onToggle}
          aria-label={collapsed ? t("nav.expand") : t("nav.collapse")}
          className={cn(
            "flex min-h-[44px] w-full items-center gap-3 rounded-[14px] px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
            collapsed && "justify-center px-0",
          )}
        >
          {collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
          {!collapsed && <span>{t("nav.collapse")}</span>}
        </button>
      </div>
    </aside>
  );
}
