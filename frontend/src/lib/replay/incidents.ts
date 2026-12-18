import { durationMinutes } from "@/lib/utils/time";
import type { IncidentSummary, Money } from "@/lib/types/replay";

export const isLive = (incident: IncidentSummary) => incident.resolvedAt === null;

export const incidentDuration = (incident: IncidentSummary, now: Date) =>
    durationMinutes(incident.startedAt, incident.resolvedAt ?? now.toISOString());

export const moneyLost = (incident: IncidentSummary): Money[] =>
    incident.exposure.map(({ currency, totalMinor }) => ({
        currency,
        amountMinor: totalMinor,
    }));

export const sortIncidents = (incidents: readonly IncidentSummary[]) =>
    incidents.toSorted(
        (a, b) =>
            Number(isLive(b)) - Number(isLive(a)) ||
            Date.parse(b.startedAt) - Date.parse(a.startedAt),
    );
