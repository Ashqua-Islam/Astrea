import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bell, Moon, Sun, Languages, ChevronDown, LogOut, User, Settings, WifiOff, RefreshCw } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { useAppState } from "@/lib/app-state";
import { notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Chip } from "./Chips";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function Clock() {
  const { lang } = useI18n();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  if (!now) return <span className="text-sm text-muted-foreground tabular-nums">--:--:--</span>;
  const locale = lang === "hi" ? "hi-IN" : "en-IN";
  return (
    <span className="hidden text-sm text-muted-foreground tabular-nums md:inline">
      {now.toLocaleDateString(locale, { weekday: "short", day: "2-digit", month: "short" })} ·{" "}
      {now.toLocaleTimeString(locale, { hour12: false })}
    </span>
  );
}

export function TopBar() {
  const { t, b, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();
  const { feedStale, toggleFeed, lastSync, notificationsRead, markNotificationsRead } = useAppState();
  const unread = notificationsRead ? 0 : notifications.length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-sm lg:px-6">
      <Clock />
      <span className="hidden truncate text-sm font-medium text-foreground lg:inline">{t("brand.org")}</span>

      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={toggleFeed}
          className={cn(
            "hidden min-h-[40px] items-center gap-2 rounded-full border px-3 text-xs font-semibold sm:flex",
            feedStale
              ? "border-warning/60 bg-warning/10 text-warning"
              : "border-success/60 bg-success/10 text-success",
          )}
          title={t("feed.simulate")}
        >
          {feedStale ? <WifiOff className="size-4" /> : <span className="size-2 rounded-full bg-current pulse-ring" />}
          {feedStale ? `${t("feed.lastSync")} ${lastSync}` : t("feed.live")}
        </button>

        <div className="flex items-center rounded-[12px] border border-border p-0.5">
          {(["en", "hi"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              aria-label={`${t("top.language")}: ${l.toUpperCase()}`}
              className={cn(
                "min-h-[36px] rounded-[10px] px-2.5 text-xs font-bold transition-colors",
                lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l === "en" ? "EN" : "हि"}
            </button>
          ))}
        </div>

        <button
          onClick={toggle}
          aria-label={t("top.theme")}
          className="flex size-11 items-center justify-center rounded-[12px] border border-border text-muted-foreground transition-colors hover:text-foreground hover-glow"
        >
          {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
        </button>

        <DropdownMenu onOpenChange={(o) => o && markNotificationsRead()}>
          <DropdownMenuTrigger asChild>
            <button
              aria-label={t("top.notifications")}
              className="relative flex size-11 items-center justify-center rounded-[12px] border border-border text-muted-foreground transition-colors hover:text-foreground hover-glow"
            >
              <Bell className="size-5" />
              {unread > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-danger text-[11px] font-bold text-white">
                  {unread}
                </span>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 rounded-[18px]">
            <DropdownMenuLabel className="flex items-center justify-between">
              {t("top.notifications")}
              <RefreshCw className="size-4 text-muted-foreground" />
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.map((n) => (
              <div key={n.id} className="flex gap-2 px-2 py-2.5">
                <span
                  className={cn(
                    "mt-1.5 size-2 shrink-0 rounded-full",
                    n.severity === "critical" && "bg-danger",
                    n.severity === "high" && "bg-primary",
                    n.severity === "medium" && "bg-warning",
                    n.severity === "low" && "bg-success",
                  )}
                />
                <div className="min-w-0">
                  <p className="text-sm leading-snug text-foreground">{b(n.text)}</p>
                  <p className="text-xs text-muted-foreground">{b(n.ago)}</p>
                </div>
              </div>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex min-h-[44px] items-center gap-2 rounded-[12px] border border-border px-2 hover-glow">
              <span className="flex size-8 items-center justify-center rounded-full bg-lavender/20 text-sm font-bold text-lavender">
                AR
              </span>
              <span className="hidden text-left leading-tight xl:block">
                <span className="block text-sm font-semibold text-foreground">Arjun Rathod</span>
                <span className="block text-xs text-muted-foreground">{t("top.role")}</span>
              </span>
              <ChevronDown className="size-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-[18px]">
            <DropdownMenuLabel>
              Arjun Rathod
              <span className="mt-1 block">
                <Chip className="border-lavender/50 bg-lavender/10 text-lavender">{t("top.role")}</Chip>
              </span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="size-4" /> {t("top.profile")}
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/settings">
                <Settings className="size-4" /> {t("nav.settings")}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-danger focus:text-danger">
              <LogOut className="size-4" /> {t("top.signout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export function Languages_() {
  return <Languages />;
}
