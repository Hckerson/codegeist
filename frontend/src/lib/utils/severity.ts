import {
    MINOR_UNITS_PER_MAJOR,
    MINUTES_PER_HOUR,
    SEVERITY_MIN_MAJOR_PER_HOUR,
} from "@/lib/constants";
import type { Antibody } from "@/lib/types/antibody";
import type { Exposure, Severity } from "@/lib/types/replay";

const MIN_DURATION_MINUTES = 1;

const worstPerHourMajor = (exposure: readonly Exposure[]): number =>
    Math.max(0, ...exposure.map((e) => e.perHourMinor)) / MINOR_UNITS_PER_MAJOR;

export const severityOf = (exposure: readonly Exposure[]): Severity => {
    const perHour = worstPerHourMajor(exposure);
    if (perHour >= SEVERITY_MIN_MAJOR_PER_HOUR.high) return "high";
    if (perHour >= SEVERITY_MIN_MAJOR_PER_HOUR.medium) return "medium";
    return "low";
};

export const antibodySeverity = (
    antibody: Pick<Antibody, "moneyLost" | "timeToFixMinutes">,
): Severity | null => {
    if (antibody.timeToFixMinutes === null) return null;
    const hours =
        Math.max(antibody.timeToFixMinutes, MIN_DURATION_MINUTES) /
        MINUTES_PER_HOUR;
    return severityOf(
        antibody.moneyLost.map((m) => ({
            currency: m.currency,
            totalMinor: m.amountMinor,
            perHourMinor: Math.round(m.amountMinor / hours),
        })),
    );
};
