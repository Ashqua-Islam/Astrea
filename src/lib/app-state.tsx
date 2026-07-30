import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import {
  incidents as seedIncidents,
  recommendations as seedRecs,
  volunteers as seedVolunteers,
  type Availability,
  type Incident,
  type IncidentStatus,
  type Volunteer,
} from "./mock-data";

export type RecState = "pending" | "executing" | "deployed";

type AppState = {
  incidents: Incident[];
  setIncidentStatus: (id: string, status: IncidentStatus) => void;
  assignTeam: (id: string, team: string) => void;

  volunteers: Volunteer[];
  setVolunteerAvailability: (id: string, a: Availability) => void;
  toggleVerified: (id: string) => void;
  assignVolunteer: (volunteerId: string, incidentId: string) => void;

  recStates: Record<string, RecState>;
  approveRec: (id: string) => void;

  feedStale: boolean;
  toggleFeed: () => void;
  lastSync: string;

  notificationsRead: boolean;
  markNotificationsRead: () => void;
};

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [incidents, setIncidents] = useState<Incident[]>(seedIncidents);
  const [volunteers, setVolunteers] = useState<Volunteer[]>(seedVolunteers);
  const [recStates, setRecStates] = useState<Record<string, RecState>>(
    Object.fromEntries(seedRecs.map((r) => [r.id, "pending" as RecState])),
  );
  const [feedStale, setFeedStale] = useState(false);
  const [notificationsRead, setNotificationsRead] = useState(false);
  const [lastSync] = useState("15:38");

  const setIncidentStatus = useCallback((id: string, status: IncidentStatus) => {
    setIncidents((list) => list.map((i) => (i.id === id ? { ...i, status } : i)));
  }, []);

  const assignTeam = useCallback((id: string, team: string) => {
    setIncidents((list) =>
      list.map((i) => (i.id === id ? { ...i, team, status: i.status === "new" ? "assigned" : i.status } : i)),
    );
  }, []);

  const setVolunteerAvailability = useCallback((id: string, a: Availability) => {
    setVolunteers((list) => list.map((v) => (v.id === id ? { ...v, availability: a } : v)));
  }, []);

  const toggleVerified = useCallback((id: string) => {
    setVolunteers((list) => list.map((v) => (v.id === id ? { ...v, verified: !v.verified } : v)));
  }, []);

  const assignVolunteer = useCallback((volunteerId: string, incidentId: string) => {
    setVolunteers((list) =>
      list.map((v) => {
        if (v.id !== volunteerId) return v;
        const inc = seedIncidents.find((i) => i.id === incidentId)!;
        return {
          ...v,
          availability: "onAssignment",
          current: {
            incidentId,
            task: inc.type,
            location: inc.location,
            status: { en: "Dispatched", hi: "भेजा गया" },
          },
        };
      }),
    );
  }, []);

  const approveRec = useCallback((id: string) => {
    setRecStates((s) => ({ ...s, [id]: "executing" }));
    setTimeout(() => setRecStates((s) => ({ ...s, [id]: "deployed" })), 2200);
  }, []);

  const value = useMemo<AppState>(
    () => ({
      incidents,
      setIncidentStatus,
      assignTeam,
      volunteers,
      setVolunteerAvailability,
      toggleVerified,
      assignVolunteer,
      recStates,
      approveRec,
      feedStale,
      toggleFeed: () => setFeedStale((s) => !s),
      lastSync,
      notificationsRead,
      markNotificationsRead: () => setNotificationsRead(true),
    }),
    [incidents, volunteers, recStates, feedStale, notificationsRead, lastSync, setIncidentStatus, assignTeam, setVolunteerAvailability, toggleVerified, assignVolunteer, approveRec],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAppState must be used inside AppStateProvider");
  return ctx;
}
