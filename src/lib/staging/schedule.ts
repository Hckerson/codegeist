import {
    DRILL_FIRST_DELAY_SECONDS,
    DRILL_MAX_TOTAL_SECONDS,
    DRILL_MIN_GAP_SECONDS,
    MS_PER_SECOND,
    STAGING_EARLY_TOLERANCE_SECONDS,
    STAGING_MAX_DELAY_SECONDS,
    STAGING_STEP_LABEL_PREFIX,
    STAGING_STEP_PREFIX,
} from "../constants";

const targetMs = (startedAt: string, atSeconds: number): number =>
    Date.parse(startedAt) + atSeconds * MS_PER_SECOND;

export const delayFor = (
    startedAt: string,
    atSeconds: number,
    nowMs: number,
): number =>
    Math.min(
        STAGING_MAX_DELAY_SECONDS,
        Math.max(
            0,
            Math.ceil((targetMs(startedAt, atSeconds) - nowMs) / MS_PER_SECOND),
        ),
    );

export const isDue = (
    startedAt: string,
    atSeconds: number,
    nowMs: number,
): boolean =>
    nowMs >=
    targetMs(startedAt, atSeconds) -
        STAGING_EARLY_TOLERANCE_SECONDS * MS_PER_SECOND;

export const finishesAt = (
    startedAt: string,
    steps: readonly { atSeconds: number }[],
): string =>
    new Date(
        targetMs(
            startedAt,
            Math.max(0, ...steps.map((step) => step.atSeconds)),
        ),
    ).toISOString();

export const stepKey = (runId: string, index: number): string =>
    `${STAGING_STEP_PREFIX}${runId}#${index}`;

export const stepLabel = (runId: string, index: number): string =>
    `${STAGING_STEP_LABEL_PREFIX}${runId}-${index}`;

export const isPaced = (
    steps: readonly { atSeconds: number }[],
    minTotalSeconds: number,
    maxTotalSeconds: number,
): boolean => {
    const offsets = steps.map((step) => step.atSeconds);
    const total = Math.max(0, ...offsets);
    return (
        offsets.every(
            (at, index) => index === 0 || at > (offsets[index - 1] ?? 0),
        ) &&
        total >= minTotalSeconds &&
        total <= maxTotalSeconds
    );
};

export const drillOffsets = (
    incidentCreatedAt: string,
    ticketCreatedAt: readonly string[],
): number[] => {
    const start = Date.parse(incidentCreatedAt);
    const raw = ticketCreatedAt
        .map((at) => Math.max(0, (Date.parse(at) - start) / MS_PER_SECOND))
        .sort((a, b) => a - b);
    const longest = Math.max(0, ...raw);
    const scale =
        longest > DRILL_MAX_TOTAL_SECONDS
            ? DRILL_MAX_TOTAL_SECONDS / longest
            : 1;
    const gap = Math.min(
        DRILL_MIN_GAP_SECONDS,
        (DRILL_MAX_TOTAL_SECONDS - DRILL_FIRST_DELAY_SECONDS) /
            Math.max(raw.length - 1, 1),
    );
    const forward: number[] = [];
    for (const offset of raw) {
        const previous = forward.at(-1);
        forward.push(
            Math.max(
                offset * scale,
                previous === undefined
                    ? DRILL_FIRST_DELAY_SECONDS
                    : previous + gap,
            ),
        );
    }
    const last = forward.length - 1;
    return forward.map((offset, index) =>
        Math.round(
            Math.min(offset, DRILL_MAX_TOTAL_SECONDS - (last - index) * gap),
        ),
    );
};
