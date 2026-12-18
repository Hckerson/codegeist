import { TIMELINE_LANES } from "@shared/replay";
import { MINUTES_PER_HOUR } from "@/lib/constants";
import type {
    Money,
    ReplayFrame,
    TimeMode,
    TimelineLane,
} from "@/lib/types/replay";
import { sumMoney } from "@/lib/utils/money";

export const frameOffset = (frame: ReplayFrame, mode: TimeMode) =>
    mode === "real" ? frame.realOffsetMinutes : frame.eventOffsetMinutes;

export const replayLength = (frames: readonly ReplayFrame[], mode: TimeMode) =>
    frames.reduce((longest, frame) => Math.max(longest, frameOffset(frame, mode)), 0);

export const framesUpTo = (
    frames: readonly ReplayFrame[],
    offset: number,
    mode: TimeMode,
) => frames.filter((frame) => frameOffset(frame, mode) <= offset);

export const currentFrame = (
    frames: readonly ReplayFrame[],
    offset: number,
    mode: TimeMode,
): ReplayFrame | null => framesUpTo(frames, offset, mode).at(-1) ?? null;

export const framesByLane = (frames: readonly ReplayFrame[]) =>
    Object.fromEntries(
        TIMELINE_LANES.map((lane) => [
            lane,
            frames.filter((frame) => frame.event.lane === lane),
        ]),
    ) as Record<TimelineLane, ReplayFrame[]>;

export const moneyAt = (
    frames: readonly ReplayFrame[],
    offset: number,
    mode: TimeMode,
): Money[] =>
    sumMoney(
        framesUpTo(frames, offset, mode).flatMap((frame) =>
            frame.event.money ? [frame.event.money] : [],
        ),
    );

export const ratePerHour = (amount: Money, elapsedMinutes: number): Money => ({
    currency: amount.currency,
    amountMinor: Math.round(
        (amount.amountMinor * MINUTES_PER_HOUR) / Math.max(elapsedMinutes, 1),
    ),
});

export const offsetAfter = (
    frames: readonly ReplayFrame[],
    offset: number,
    mode: TimeMode,
) =>
    frames
        .map((frame) => frameOffset(frame, mode))
        .find((candidate) => candidate > offset) ?? null;

export const offsetBefore = (
    frames: readonly ReplayFrame[],
    offset: number,
    mode: TimeMode,
) =>
    frames
        .map((frame) => frameOffset(frame, mode))
        .findLast((candidate) => candidate < offset) ?? null;

export const convertOffset = (
    frames: readonly ReplayFrame[],
    offset: number,
    from: TimeMode,
    to: TimeMode,
) => {
    const frame = currentFrame(frames, offset, from);
    return frame ? frameOffset(frame, to) : 0;
};
