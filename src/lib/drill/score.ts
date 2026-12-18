import type { DrillScore, ResponseMetrics } from "../../../shared/drill";
import type { Exposure, TimelineEvent } from "../../../shared/replay";
import { MINUTES_PER_HOUR } from "../constants";
import { durationMinutes } from "../money";
import { respondersOf } from "../timeline/responders";

export const responseMetrics = (
    events: readonly TimelineEvent[],
    startedAt: string,
    exposure: Exposure | null,
): ResponseMetrics => {
    const first = respondersOf(events)
        .map((responder) => responder.firstActionAt)
        .sort((a, b) => Date.parse(a) - Date.parse(b))[0];
    const resolved = events.find((event) => event.kind === "resolved");
    const fixMinutes = resolved
        ? durationMinutes(startedAt, resolved.at)
        : null;
    return {
        firstActionMinutes: first ? durationMinutes(startedAt, first) : null,
        fixMinutes,
        moneyLostMinor:
            exposure && fixMinutes !== null
                ? Math.round(
                      (exposure.perHourMinor * fixMinutes) / MINUTES_PER_HOUR,
                  )
                : 0,
        currency: exposure?.currency ?? null,
    };
};

const delta = (drill: number | null, original: number | null): number | null =>
    drill === null || original === null ? null : drill - original;

export const scoreDrill = (
    original: ResponseMetrics,
    drill: ResponseMetrics,
): DrillScore => {
    const fixDeltaMinutes = delta(drill.fixMinutes, original.fixMinutes);
    const firstActionDeltaMinutes = delta(
        drill.firstActionMinutes,
        original.firstActionMinutes,
    );
    const decisive = fixDeltaMinutes ?? firstActionDeltaMinutes ?? 0;
    return {
        original,
        drill,
        firstActionDeltaMinutes,
        fixDeltaMinutes,
        moneySavedMinor: original.moneyLostMinor - drill.moneyLostMinor,
        verdict: decisive < 0 ? "faster" : decisive > 0 ? "slower" : "same",
    };
};
