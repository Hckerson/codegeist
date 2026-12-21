import { INCIDENTS_COPY, INCIDENTS_PAGE_COPY } from "@/lib/constants";
import { isLive, moneyLost } from "@/lib/replay/incidents";
import { formatMoney, sumMoney } from "@/lib/utils/money";
import type { IncidentSummary, SingleResponder } from "@/lib/types/replay";

export type MonthSummary = {
    moneyLost: string;
    count: number;
    liveNow: number;
};

export type AntibodyCoverage = {
    remembered: number;
    notYet: number;
    total: number;
};

export type ResponderRisk = {
    component: string;
    displayName: string;
    incidents: string;
    incidentCount: number;
};

const sameMonth = (iso: string, now: Date) => {
    const date = new Date(iso);
    return (
        date.getFullYear() === now.getFullYear() &&
        date.getMonth() === now.getMonth()
    );
};

export const monthSummary = (
    incidents: readonly IncidentSummary[],
    now: Date,
): MonthSummary => {
    const month = incidents.filter((i) => sameMonth(i.startedAt, now));
    const totals = sumMoney(month.flatMap(moneyLost)).filter(
        (m) => m.amountMinor > 0,
    );
    return {
        moneyLost:
            totals.length === 0
                ? INCIDENTS_COPY.noMoneyLost
                : totals.map((m) => formatMoney(m)).join(" + "),
        count: month.length,
        liveNow: incidents.filter(isLive).length,
    };
};

export const antibodyCoverage = (
    incidents: readonly IncidentSummary[],
): AntibodyCoverage => {
    const resolved = incidents.filter((i) => !isLive(i));
    const remembered = resolved.filter((i) => i.hasAntibody).length;
    return {
        remembered,
        notYet: resolved.length - remembered,
        total: resolved.length,
    };
};

export const responderRisks = (
    responders: readonly SingleResponder[],
): ResponderRisk[] =>
    responders
        .map((r) => ({
            component: r.component,
            displayName: r.displayName,
            incidentCount: r.incidentKeys.length,
            incidents: INCIDENTS_PAGE_COPY.responderIncidents(
                r.incidentKeys.length,
            ),
        }))
        .toSorted(
            (a, b) =>
                b.incidentCount - a.incidentCount ||
                a.component.localeCompare(b.component),
        );
