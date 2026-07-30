import { Suspense, lazy, useEffect, useState } from "react";
import type { Facility, Incident } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

const MapCanvas = lazy(() => import("./MapCanvas"));

function MapSkeleton() {
  const { t } = useI18n();
  return (
    <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-elevated">
      <span className="shimmer rounded-full px-4 py-2 text-sm text-muted-foreground">{t("feed.syncing")}</span>
    </div>
  );
}

export function IncidentMap(props: {
  incidents: Incident[];
  facilities: Facility[];
  onSelect: (i: Incident) => void;
  focus?: [number, number] | null;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <MapSkeleton />;
  return (
    <Suspense fallback={<MapSkeleton />}>
      <MapCanvas {...props} />
    </Suspense>
  );
}
