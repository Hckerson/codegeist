import {
    AXIS_MAX_TICKS,
    AXIS_TICK_STEPS_MINUTES,
    LANE_GEOMETRY,
    MINUTES_PER_HOUR,
} from "@/lib/constants";
import { frameOffset } from "@/lib/replay/frames";
import type { ReplayFrame, TimeMode, TimelineLane } from "@/lib/types/replay";

const round = (value: number) => Math.round(value * 10) / 10;

export const stamp = (minutes: number) => {
    const whole = Math.max(0, Math.round(minutes));
    const hours = Math.floor(whole / MINUTES_PER_HOUR);
    const rest = whole % MINUTES_PER_HOUR;
    return `${hours}:${String(rest).padStart(2, "0")}`;
};

export const laneLayout = (width: number, length: number, laneCount: number) => {
    const left =
        width < LANE_GEOMETRY.narrowBelow
            ? LANE_GEOMETRY.labelNarrow
            : LANE_GEOMETRY.labelWide;
    const span = Math.max(length, 1);
    return {
        left,
        height: LANE_GEOMETRY.axis + laneCount * LANE_GEOMETRY.lane,
        x: (minutes: number) =>
            round(
                left +
                    (minutes / span) * (width - left - LANE_GEOMETRY.right),
            ),
        laneTop: (index: number) =>
            LANE_GEOMETRY.axis +
            index * LANE_GEOMETRY.lane +
            (LANE_GEOMETRY.lane - LANE_GEOMETRY.bar) / 2,
        offsetAt: (pointerX: number) => {
            const ratio =
                (pointerX - left) / (width - left - LANE_GEOMETRY.right);
            return Math.round(Math.max(0, Math.min(1, ratio)) * span);
        },
    };
};

export const axisTicks = (length: number) => {
    const step =
        AXIS_TICK_STEPS_MINUTES.find(
            (candidate) => length / candidate <= AXIS_MAX_TICKS,
        ) ?? AXIS_TICK_STEPS_MINUTES[AXIS_TICK_STEPS_MINUTES.length - 1];
    const ticks: number[] = [];
    for (let tick = 0; tick <= length; tick += step) ticks.push(tick);
    return ticks;
};

export const latestInLane = (
    frames: readonly ReplayFrame[],
    lane: TimelineLane,
    offset: number,
    mode: TimeMode,
): ReplayFrame | null =>
    frames.findLast(
        (frame) =>
            frame.event.lane === lane && frameOffset(frame, mode) <= offset,
    ) ?? null;
