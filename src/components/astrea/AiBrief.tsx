import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles, RefreshCw, ShieldAlert, Send, Gauge } from "lucide-react";
import { briefs } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";
import { aiReply, suggestedQuestions, type ChatMsg } from "@/lib/ai-commander";
import { cn } from "@/lib/utils";

export function AiChat({ compact = false }: { compact?: boolean }) {
  const { t, b, lang } = useI18n();
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    setMessages((m) => [...m, { id: `u${Date.now()}`, role: "user", text }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setMessages((m) => [...m, { id: `a${Date.now()}`, role: "ai", text: aiReply(text, lang) }]);
      setThinking(false);
    }, 700);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className={cn("min-h-0 flex-1 space-y-3 overflow-y-auto", compact ? "max-h-52" : "")}>
        {messages.length === 0 && (
          <div>
            <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {t("ai.suggested")}
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((q) => (
                <button
                  key={q.en}
                  onClick={() => ask(b(q))}
                  className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground hover:border-primary/60 hover:text-primary"
                >
                  {b(q)}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "max-w-[92%] rounded-[16px] px-3.5 py-2.5 text-sm leading-relaxed",
              m.role === "user"
                ? "ml-auto bg-primary/15 text-foreground"
                : "border border-border bg-elevated text-foreground",
            )}
          >
            {m.text}
          </div>
        ))}
        {thinking && (
          <div className="shimmer w-fit rounded-[16px] border border-border px-3.5 py-2.5 text-sm text-muted-foreground">
            {t("ai.thinking")}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("ai.ask")}
          className="min-h-[44px] flex-1 rounded-[12px] border border-border bg-elevated px-3 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none"
        />
        <button
          type="submit"
          aria-label={t("ai.send")}
          className="flex size-11 items-center justify-center rounded-[12px] bg-primary text-primary-foreground hover-glow"
        >
          <Send className="size-5" />
        </button>
      </form>
    </div>
  );
}

export function AiBriefPanel({ withChat = true }: { withChat?: boolean }) {
  const { t, b } = useI18n();
  const [index, setIndex] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const brief = briefs[index];

  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setIndex((i) => (i + 1) % briefs.length);
      setRefreshing(false);
    }, 900);
  };

  return (
    <section className="card-surface flex min-h-0 flex-col overflow-hidden">
      <header className="flex items-start justify-between gap-2 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles className="size-5 text-lavender" />
          <div>
            <h2 className="font-display text-base font-semibold text-foreground">{t("ai.title")}</h2>
            <p className="text-xs text-muted-foreground">
              {t("ai.generated")} {brief.at} · {brief.id}
            </p>
          </div>
        </div>
        <button
          onClick={refresh}
          aria-label={t("ai.refresh")}
          className="flex size-10 items-center justify-center rounded-[12px] border border-border text-muted-foreground hover:text-foreground hover-glow"
        >
          <RefreshCw className={cn("size-4", refreshing && "animate-spin")} />
        </button>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-success/60 bg-success/10 px-2.5 py-1 font-semibold text-success">
            <Gauge className="size-3.5" /> {t("ai.confidence")} {brief.confidence}%
          </span>
          <span className="text-muted-foreground">
            {t("ai.recency")}: {refreshing ? t("feed.syncing") : `${brief.at}`}
          </span>
        </div>

        <ul className={cn("space-y-2.5", refreshing && "opacity-50")}>
          {brief.bullets.map((line, i) => (
            <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              {b(line)}
            </li>
          ))}
        </ul>

        <div className="flex items-start gap-2 rounded-[14px] border border-info/40 bg-info/10 px-3 py-2.5">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-info" />
          <p className="text-xs leading-relaxed text-foreground">{t("ai.decisionSupport")}</p>
        </div>

        <Link
          to="/ai-commander"
          className="flex min-h-[44px] items-center justify-center rounded-[12px] bg-primary px-4 text-sm font-semibold text-primary-foreground hover-glow"
        >
          {t("ai.viewFull")}
        </Link>

        {withChat && (
          <div className="mt-1 border-t border-border pt-3">
            <AiChat compact />
          </div>
        )}
      </div>
    </section>
  );
}
