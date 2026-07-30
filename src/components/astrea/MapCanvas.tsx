import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from "react-leaflet";
import { useEffect } from "react";
import type { Facility, Incident, Severity } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

const sevColor: Record<Severity, string> = {
  critical: "#EF4444",
  high: "#F97316",
  medium: "#F59E0B",
  low: "#22C55E",
};

const kindColor = { shelter: "#763AE8", hospital: "#38BDF8", team: "#EC4899" } as const;

function FitBounds({ incidents }: { incidents: Incident[] }) {
  const map = useMap();
  useEffect(() => {
    if (incidents.length === 0) return;
    const lats = incidents.map((i) => i.lat);
    const lngs = incidents.map((i) => i.lng);
    map.fitBounds(
      [
        [Math.min(...lats), Math.min(...lngs)],
        [Math.max(...lats), Math.max(...lngs)],
      ],
      { padding: [40, 40], maxZoom: 9 },
    );
  }, [incidents, map]);
  return null;
}

export default function MapCanvas({
  incidents,
  facilities,
  onSelect,
  focus,
}: {
  incidents: Incident[];
  facilities: Facility[];
  onSelect: (i: Incident) => void;
  focus?: [number, number] | null;
}) {
  const { b } = useI18n();
  const { theme } = useTheme();

  return (
    <MapContainer
      center={focus ?? [22.6, 72.1]}
      zoom={7}
      scrollWheelZoom
      className="h-full w-full"
      key={theme}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitBounds incidents={incidents} />

      {facilities.map((f) => (
        <CircleMarker
          key={f.id}
          center={[f.lat, f.lng]}
          radius={7}
          pathOptions={{
            color: kindColor[f.kind],
            fillColor: kindColor[f.kind],
            fillOpacity: 0.45,
            weight: 2,
          }}
        >
          <Tooltip direction="top">
            <span className="font-semibold">{b(f.name)}</span>
            <br />
            {b(f.detail)}
          </Tooltip>
        </CircleMarker>
      ))}

      {incidents.map((i) => (
        <CircleMarker
          key={i.id}
          center={[i.lat, i.lng]}
          radius={i.severity === "critical" ? 14 : i.severity === "high" ? 11 : 8}
          pathOptions={{
            color: sevColor[i.severity],
            fillColor: sevColor[i.severity],
            fillOpacity: 0.5,
            weight: 2.5,
          }}
          eventHandlers={{ click: () => onSelect(i) }}
        >
          <Tooltip direction="top">
            <span className="font-semibold">{i.id}</span> — {b(i.type)}
            <br />
            {b(i.location)}
          </Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
