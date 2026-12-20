import { type KeyboardEvent, type PointerEvent, useId } from "react";
import { LaneChart } from "@/components/replay/lane-chart";
import { LaneNowList } from "@/components/replay/lane-now-list";
import { LANE_GEOMETRY, REPLAY_COPY } from "@/lib/constants";
import { useElementWidth } from "@/lib/hooks/use-element-width";
import { laneLayout, stamp } from "@/lib/replay/lanes";
import type { ReplayFrame, TimeMode } from "@/lib/types/replay";
import { TIMELINE_LANES } from "@shared/replay";

type ReplayLanesProps = {
    frames: readonly ReplayFrame[];
    offset: number;
    length: number;
    mode: TimeMode;
    onSeek: (offset: number) => void;
};

export function ReplayLanes({
    frames,
    offset,
    length,
    mode,
    onSeek,
}: ReplayLanesProps) {
    const [wrapRef, width] = useElementWidth<HTMLDivElement>(
        LANE_GEOMETRY.fallbackWidth,
    );
    const clipId = `lanes-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
    const layout = laneLayout(width, length, TIMELINE_LANES.length);

    const seekTo = (event: PointerEvent<HTMLDivElement>) => {
        const box = event.currentTarget.getBoundingClientRect();
        onSeek(layout.offsetAt(event.clientX - box.left));
    };

    const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const steps: Record<string, number> = {
            ArrowRight: offset + LANE_GEOMETRY.keyStepMinutes,
            ArrowLeft: offset - LANE_GEOMETRY.keyStepMinutes,
            Home: 0,
            End: length,
        };
        const next = steps[event.key];
        if (next === undefined) return;
        event.preventDefault();
        onSeek(Math.max(0, Math.min(length, next)));
    };

    return (
        <section
            aria-label={REPLAY_COPY.lanesTitle}
            className="border-border bg-card text-text rounded-lanes-panel @container w-full border"
        >
            <div className="p-5 pb-3 @2xl:p-6 @2xl:pb-3">
                <div className="flex items-start justify-between gap-4">
                    <header className="min-w-0">
                        <h3 className="text-lanes-title m-0">
                            {REPLAY_COPY.lanesTitle}
                        </h3>
                        <p className="text-text-muted text-lanes-body tracking-lanes-tight m-0 mt-1">
                            {REPLAY_COPY.lanesSubtitle}
                        </p>
                    </header>
                    <div className="shrink-0 text-end">
                        <p className="text-lanes-clock m-0 tabular-nums">
                            {stamp(offset)}
                        </p>
                        <p className="text-text-muted text-lanes-body m-0 mt-1.5 tabular-nums">
                            {REPLAY_COPY.ofTotal(stamp(length))}
                        </p>
                    </div>
                </div>
                <div
                    ref={wrapRef}
                    role="slider"
                    tabIndex={0}
                    aria-label={REPLAY_COPY.lanesSlider}
                    aria-valuemin={0}
                    aria-valuemax={length}
                    aria-valuenow={offset}
                    aria-valuetext={stamp(offset)}
                    onKeyDown={onKeyDown}
                    onPointerDown={(event) => {
                        event.currentTarget.setPointerCapture(event.pointerId);
                        seekTo(event);
                    }}
                    onPointerMove={(event) => {
                        if (
                            event.currentTarget.hasPointerCapture(
                                event.pointerId,
                            )
                        ) {
                            seekTo(event);
                        }
                    }}
                    className="rounded-demo-lg mt-3 w-full cursor-pointer touch-pan-y select-none"
                    style={{ height: layout.height }}
                >
                    <LaneChart
                        frames={frames}
                        offset={offset}
                        length={length}
                        mode={mode}
                        width={width}
                        layout={layout}
                        clipId={clipId}
                    />
                </div>
            </div>
            <LaneNowList frames={frames} offset={offset} mode={mode} />
        </section>
    );
}
