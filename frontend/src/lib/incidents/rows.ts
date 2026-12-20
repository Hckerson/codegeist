import { INCIDENTS_COPY, MINUTES_PER_HOUR } from "@/lib/constants";
import {
    incidentDuration,
    isLive,
    moneyLost,
    sortIncidents,
} from "@/lib/replay/incidents";
import { formatMoney } from "@/lib/utils/money";
import { severityOf } from "@/lib/utils/severity";
import type {
    IncidentStatusCategory,
    IncidentSummary,
    Severity,
} from "@/lib/types/replay";

export type StatusChip = {
    label: string;
    category: IncidentStatusCategory;
    live: boolean;
};

export type IncidentRow = {
    incidentKey: string;
    title: string;
    component: string;
    status: StatusChip;
    severity: Severity;
    moneyLost: string;
    moneyLine: string;
    startedAt: string;
    durationMinutes: number;
    duration: string;
    antibody: { has: boolean; label: string };
};

export type IncidentsViewState = "loading" | "error" | "empty" | "ready";

export const formatDuration = (minutes: number) => {
    const whole = Math.round(minutes);
    return INCIDENTS_COPY.duration(
        Math.floor(whole / MINUTES_PER_HOUR),
        whole % MINUTES_PER_HOUR,
    );
};

export const statusChip = (incident: IncidentSummary): StatusChip => {
    const live = isLive(incident);
    if (incident.status) {
        return {
            label: incident.status.name,
            category: incident.status.category,
            live,
        };
    }
    return live
        ? { label: INCIDENTS_COPY.live, category: "indeterminate", live }
        : { label: INCIDENTS_COPY.resolved, category: "done", live };
};

const lostAmounts = (incident: IncidentSummary) =>
    moneyLost(incident).filter((m) => m.amountMinor > 0);

const moneyLabel = (incident: IncidentSummary) => {
    const amounts = lostAmounts(incident);
    return amounts.length === 0
        ? INCIDENTS_COPY.noMoneyLost
        : amounts.map((m) => formatMoney(m)).join(" + ");
};

const moneyLine = (incident: IncidentSummary) =>
    lostAmounts(incident).length === 0
        ? INCIDENTS_COPY.noMoneyLost
        : INCIDENTS_COPY.moneyLostLine(moneyLabel(incident));

export const incidentRow = (
    incident: IncidentSummary,
    now: Date,
): IncidentRow => {
    const minutes = incidentDuration(incident, now);
    return {
        incidentKey: incident.incidentKey,
        title: incident.title,
        component: incident.component ?? INCIDENTS_COPY.noComponent,
        status: statusChip(incident),
        severity: severityOf(incident.exposure),
        moneyLost: moneyLabel(incident),
        moneyLine: moneyLine(incident),
        startedAt: incident.startedAt,
        durationMinutes: minutes,
        duration: formatDuration(minutes),
        antibody: {
            has: incident.hasAntibody,
            label: incident.hasAntibody
                ? INCIDENTS_COPY.hasAntibody
                : INCIDENTS_COPY.noAntibody,
        },
    };
};

export const incidentRows = (
    incidents: readonly IncidentSummary[],
    now: Date,
): IncidentRow[] => sortIncidents(incidents).map((i) => incidentRow(i, now));

export const incidentsViewState = (query: {
    isError: boolean;
    data: readonly IncidentSummary[] | undefined;
}): IncidentsViewState => {
    if (query.data) return query.data.length === 0 ? "empty" : "ready";
    if (query.isError) return "error";
    return "loading";
};

export const drillCandidates = (incidents: readonly IncidentSummary[]) =>
    sortIncidents(incidents).filter((incident) => !isLive(incident));

export type IncidentDay = { label: string; rows: IncidentRow[] };

export const groupByDay = (
    rows: readonly IncidentRow[],
    dayOf: (iso: string) => string,
): IncidentDay[] => {
    const days: IncidentDay[] = [];
    for (const row of rows) {
        const label = dayOf(row.startedAt);
        const last = days.at(-1);
        if (last?.label === label) last.rows.push(row);
        else days.push({ label, rows: [row] });
    }
    return days;
};
