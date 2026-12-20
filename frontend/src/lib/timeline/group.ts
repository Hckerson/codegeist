import { dayKey, dayLabel, toDate } from "@/lib/timeline/time";
import type {
    ActivityEvent,
    ActivityGroup,
    ActivityHistory,
} from "@/lib/types";

export function groupByDay(
    events: readonly ActivityEvent[],
    now: number | null,
    locale: string,
) {
    const groups: ActivityGroup[] = [];
    for (const event of events) {
        const at = toDate(event.date);
        const key = dayKey(at, now === null);
        const last = groups[groups.length - 1];
        if (last?.key === key) last.items.push({ ...event, at });
        else
            groups.push({
                key,
                label: dayLabel(at, now, locale),
                items: [{ ...event, at }],
            });
    }
    return groups;
}

export const snapshotHistory = (
    events: readonly ActivityEvent[],
): ActivityHistory => ({
    ids: new Set(events.map((event) => event.id)),
    newest: Math.max(
        -Infinity,
        ...events.map((event) => toDate(event.date).getTime()),
    ),
});

export const isFresh = (
    history: ActivityHistory | null,
    event: ActivityEvent & { at: Date },
) =>
    !!history &&
    !history.ids.has(event.id) &&
    event.at.getTime() > history.newest;
