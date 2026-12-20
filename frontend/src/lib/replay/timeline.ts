import {
    ALERT_EVENT_KINDS,
    GAP_MARKER_MINUTES,
    MINUTES_PER_HOUR,
    REPLAY_COPY,
} from "@/lib/constants";
import type { ReplayFrame, TimelineEventKind } from "@/lib/types/replay";
import { formatClock, formatDay } from "@/lib/utils/local-time";

type ZoneOptions = {
    locale?: string | undefined;
    timeZone?: string | undefined;
};

export type TimelineTone = "alert" | "neutral";

export type TimelineItem =
    | { type: "day"; key: string; label: string }
    | { type: "gap"; key: string; label: string }
    | {
          type: "frame";
          key: string;
          frame: ReplayFrame;
          clock: string;
          tone: TimelineTone;
      };

const isAlert = (kind: TimelineEventKind) =>
    ALERT_EVENT_KINDS.some((alert) => alert === kind);

export const gapLabel = (minutes: number) => {
    const rounded = Math.round(minutes);
    const hours = Math.floor(rounded / MINUTES_PER_HOUR);
    const rest = rounded % MINUTES_PER_HOUR;
    const span = [
        hours > 0 ? REPLAY_COPY.hours(hours) : null,
        rest > 0 ? REPLAY_COPY.minutesSpan(rest) : null,
    ]
        .filter(Boolean)
        .join(" ");
    return REPLAY_COPY.later(span);
};

export const buildTimeline = (
    frames: readonly ReplayFrame[],
    zone: ZoneOptions = {},
): TimelineItem[] => {
    const items: TimelineItem[] = [];
    let previous: ReplayFrame | null = null;
    for (const frame of frames) {
        const day = formatDay(frame.event.at, zone);
        if (!previous || formatDay(previous.event.at, zone) !== day) {
            items.push({
                type: "day",
                key: `day-${frame.event.id}`,
                label: day,
            });
        }
        const gap = previous
            ? frame.realOffsetMinutes - previous.realOffsetMinutes
            : 0;
        if (gap >= GAP_MARKER_MINUTES) {
            items.push({
                type: "gap",
                key: `gap-${frame.event.id}`,
                label: gapLabel(gap),
            });
        }
        items.push({
            type: "frame",
            key: frame.event.id,
            frame,
            clock: formatClock(frame.event.at, zone),
            tone: isAlert(frame.event.kind) ? "alert" : "neutral",
        });
        previous = frame;
    }
    return items;
};

export type TimelineEntry = Exclude<TimelineItem, { type: "day" }>;

export type TimelineDay = {
    key: string;
    label: string;
    dateTime: string;
    entries: TimelineEntry[];
};

const firstAt = (entries: readonly TimelineEntry[]) =>
    entries.find((entry) => entry.type === "frame")?.frame.event.at;

export const groupTimeline = (
    items: readonly TimelineItem[],
): TimelineDay[] => {
    const days: Omit<TimelineDay, "dateTime">[] = [];
    for (const item of items) {
        if (item.type === "day") {
            days.push({ key: item.key, label: item.label, entries: [] });
        } else {
            days.at(-1)?.entries.push(item);
        }
    }
    return days.map((day) => ({
        ...day,
        dateTime: firstAt(day.entries) ?? "",
    }));
};
