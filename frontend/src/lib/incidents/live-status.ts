import { SHELL_COPY } from "@/lib/constants";
import { isLive, moneyLost } from "@/lib/replay/incidents";
import { formatMoney, sumMoney } from "@/lib/utils/money";
import type { IncidentSummary, Money } from "@/lib/types/replay";

export type LiveStatus = {
    liveCount: number;
    exposure: Money[];
    moneyAtRisk: string;
};

export const liveExposure = (
    incidents: readonly IncidentSummary[],
): Money[] =>
    sumMoney(incidents.filter(isLive).flatMap(moneyLost)).filter(
        (m) => m.amountMinor > 0,
    );

export const liveStatus = (
    incidents: readonly IncidentSummary[],
): LiveStatus => {
    const exposure = liveExposure(incidents);
    return {
        liveCount: incidents.filter(isLive).length,
        exposure,
        moneyAtRisk:
            exposure.length === 0
                ? SHELL_COPY.noExposure
                : exposure
                      .map((m) => formatMoney(m, { compact: true }))
                      .join(" + "),
    };
};
