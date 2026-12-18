import type { ReplayFrame, TimelineEvent } from "../../../shared/replay";
import { EVENT_TIME_MAX_GAP_MINUTES, MS_PER_MINUTE } from "../constants";

const byTimeThenId = (a: TimelineEvent, b: TimelineEvent): number =>
    Date.parse(a.at) - Date.parse(b.at) || a.id.localeCompare(b.id);

export const mergeTimeline = (
    sources: readonly (readonly TimelineEvent[])[],
): TimelineEvent[] => {
    const unique = new Map<string, TimelineEvent>();
    for (const event of sources.flat()) {
        if (!unique.has(event.id)) {
            unique.set(event.id, event);
        }
    }
    return [...unique.values()].sort(byTimeThenId);
};

export const toFrames = (
    events: readonly TimelineEvent[],
    maxGapMinutes: number = EVENT_TIME_MAX_GAP_MINUTES,
): ReplayFrame[] => {
    const first = events[0];
    if (!first) {
        return [];
    }
    const origin = Date.parse(first.at);
    let previous = origin;
    let eventOffset = 0;

    return events.map((event) => {
        const at = Date.parse(event.at);
        const gap = Math.max(0, (at - previous) / MS_PER_MINUTE);
        eventOffset += Math.min(gap, maxGapMinutes);
        previous = at;
        return {
            event,
            realOffsetMinutes: Math.max(0, (at - origin) / MS_PER_MINUTE),
            eventOffsetMinutes: eventOffset,
        };
    });
};
