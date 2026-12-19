import type { TimelineEvent } from "../../../shared/replay";
import {
    MS_PER_MINUTE,
    MS_PER_SECOND,
    SEED_LABEL_PREFIX,
    SEED_SCRIPT_TOLERANCE_SECONDS,
} from "../constants";
import { SEED_INCIDENTS, type SeedIncident } from "./seed-data";

export type ScriptedIssue = {
    key: string;
    fields: {
        created: string;
        resolutiondate?: string | null | undefined;
        labels: readonly string[];
    };
};

export type ScriptClock = (at: string) => string;

const unchanged: ScriptClock = (at) => at;

const seedOf = (issue: ScriptedIssue): SeedIncident | null =>
    SEED_INCIDENTS.find((seed) =>
        issue.fields.labels.includes(`${SEED_LABEL_PREFIX}${seed.id}`),
    ) ?? null;

const iso = (ms: number): string => new Date(ms).toISOString();

export const scriptedResolvedAt = (issue: ScriptedIssue): string | null => {
    const seed = seedOf(issue);
    return seed
        ? iso(
              Date.parse(issue.fields.created) +
                  seed.fixMinutes * MS_PER_MINUTE,
          )
        : null;
};

const isOpened = (issue: ScriptedIssue, event: TimelineEvent): boolean =>
    event.kind === "created" &&
    event.lane === "jira" &&
    event.issueKey === issue.key;

type Window = {
    startMs: number;
    fixMs: number;
    realEndMs: number;
    burstEndMs: number;
};

const windowOf = (issue: ScriptedIssue, seed: SeedIncident): Window => {
    const startMs = Date.parse(issue.fields.created);
    const realEndMs = issue.fields.resolutiondate
        ? Date.parse(issue.fields.resolutiondate)
        : startMs;
    return {
        startMs,
        fixMs: seed.fixMinutes * MS_PER_MINUTE,
        realEndMs,
        burstEndMs: realEndMs + SEED_SCRIPT_TOLERANCE_SECONDS * MS_PER_SECOND,
    };
};

const inBurst = (window: Window, at: string): boolean => {
    const ms = Date.parse(at);
    return ms >= window.startMs && ms <= window.burstEndMs;
};

export const scriptClock = (
    issue: ScriptedIssue,
    events: readonly TimelineEvent[],
): ScriptClock => {
    const seed = seedOf(issue);
    if (!seed) {
        return unchanged;
    }
    const window = windowOf(issue, seed);
    const lastMs = Math.max(
        window.realEndMs,
        ...events
            .filter((event) => inBurst(window, event.at))
            .map((event) => Date.parse(event.at)),
    );
    const spanMs = Math.max(lastMs - window.startMs, 1);
    return (at) =>
        inBurst(window, at)
            ? iso(
                  window.startMs +
                      Math.min(
                          ((Date.parse(at) - window.startMs) / spanMs) *
                              window.fixMs,
                          window.fixMs,
                      ),
              )
            : at;
};

export const scriptedEvents = (
    issue: ScriptedIssue,
    events: readonly TimelineEvent[],
): TimelineEvent[] => {
    const seed = seedOf(issue);
    if (!seed) {
        return [...events];
    }
    const window = windowOf(issue, seed);
    const burst = events.filter((event) => inBurst(window, event.at));
    const later = events.filter((event) => !inBurst(window, event.at));
    const middle = burst.filter(
        (event) => !isOpened(issue, event) && event.kind !== "resolved",
    );
    const slot = window.fixMs / (middle.length + 1);
    const scripted = burst.map((event) => {
        const offset = isOpened(issue, event)
            ? 0
            : event.kind === "resolved"
              ? window.fixMs
              : (middle.indexOf(event) + 1) * slot;
        return { ...event, at: iso(window.startMs + offset) };
    });
    return [...scripted, ...later].sort(
        (a, b) => Date.parse(a.at) - Date.parse(b.at),
    );
};
