import { TIMELINE_LANES } from "@shared/replay";
import { ALERT_EVENT_KINDS, LANE_GEOMETRY, REPLAY_COPY } from "@/lib/constants";
import { frameOffset } from "@/lib/replay/frames";
import { axisTicks, type laneLayout, stamp } from "@/lib/replay/lanes";
import type { ReplayFrame, TimeMode } from "@/lib/types/replay";
import { cn } from "@/lib/utils/cn";

type LaneChartProps = {
    frames: readonly ReplayFrame[];
    offset: number;
    length: number;
    mode: TimeMode;
    width: number;
    layout: ReturnType<typeof laneLayout>;
    clipId: string;
};

export function LaneChart({
    frames,
    offset,
    length,
    mode,
    width,
    layout,
    clipId,
}: LaneChartProps) {
    const { x, height, laneTop } = layout;
    return (
        <svg aria-hidden="true" width={width} height={height} className="block">
            <defs>
                <clipPath id={clipId}>
                    <rect x="0" y="0" width={x(offset)} height={height} />
                </clipPath>
            </defs>
            {axisTicks(length).map((tick) => (
                <g key={tick}>
                    <line
                        x1={x(tick)}
                        x2={x(tick)}
                        y1={LANE_GEOMETRY.axis - 6}
                        y2={height}
                        className="stroke-border-light"
                    />
                    <text
                        x={x(tick)}
                        y={12}
                        textAnchor={tick === 0 ? "start" : "middle"}
                        className="fill-text-muted text-lanes-tick tabular-nums"
                    >
                        {stamp(tick)}
                    </text>
                </g>
            ))}
            {TIMELINE_LANES.map((lane, index) => (
                <g key={lane}>
                    <text
                        x={0}
                        y={
                            LANE_GEOMETRY.axis +
                            index * LANE_GEOMETRY.lane +
                            LANE_GEOMETRY.lane / 2 +
                            4
                        }
                        className="fill-text-secondary text-lanes-lane"
                    >
                        {REPLAY_COPY.lanes[lane]}
                    </text>
                    <line
                        x1={0}
                        x2={width - LANE_GEOMETRY.right}
                        y1={
                            LANE_GEOMETRY.axis +
                            (index + 1) * LANE_GEOMETRY.lane
                        }
                        y2={
                            LANE_GEOMETRY.axis +
                            (index + 1) * LANE_GEOMETRY.lane
                        }
                        className="stroke-border-light"
                    />
                </g>
            ))}
            {frames.map((frame) => {
                const left =
                    x(frameOffset(frame, mode)) - LANE_GEOMETRY.marker / 2;
                const top = laneTop(TIMELINE_LANES.indexOf(frame.event.lane));
                const alert = ALERT_EVENT_KINDS.some(
                    (kind) => kind === frame.event.kind,
                );
                return (
                    <g key={frame.event.id}>
                        <title>{frame.event.summary}</title>
                        <rect
                            x={left}
                            y={top}
                            width={LANE_GEOMETRY.marker}
                            height={LANE_GEOMETRY.bar}
                            rx="6"
                            className="fill-background-muted stroke-border"
                        />
                        <rect
                            x={left}
                            y={top}
                            width={LANE_GEOMETRY.marker}
                            height={LANE_GEOMETRY.bar}
                            rx="6"
                            clipPath={`url(#${clipId})`}
                            className={cn(alert ? "fill-error" : "fill-accent")}
                        />
                    </g>
                );
            })}
            <line
                x1={x(offset)}
                x2={x(offset)}
                y1={LANE_GEOMETRY.axis - 6}
                y2={height}
                strokeWidth="1.25"
                className="stroke-text"
            />
        </svg>
    );
}
