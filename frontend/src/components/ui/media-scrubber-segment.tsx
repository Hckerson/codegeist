import type { MediaSegment } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { clamp } from "@/lib/utils/media-time";

export function MediaScrubberSegment({
    segment: s,
    index: i,
    count,
    active,
    pct,
    ranges,
    hoverTime,
    time,
}: {
    segment: MediaSegment;
    index: number;
    count: number;
    active: boolean;
    pct: (t: number) => number;
    ranges: Array<[number, number]>;
    hoverTime: number | null;
    time: number;
}) {
    const len = Math.max(s.end - s.start, 0.0001);
    const fill = (t: number) => `${clamp((t - s.start) / len, 0, 1) * 100}%`;
    return (
        <div
            aria-hidden
            data-active={(active && count > 1) || undefined}
            style={{
                left: `calc(${pct(s.start)}% + ${i === 0 ? 0 : 1}px)`,
                width: `calc(${pct(s.end) - pct(s.start)}% - ${(i === 0 ? 0 : 1) + (i === count - 1 ? 0 : 1)}px)`,
            }}
            className={cn(
                "bg-border absolute inset-y-0 overflow-hidden rounded-full",
                "duration-demo-150 ease-out-quart scale-y-50 transition-transform motion-reduce:transition-none",
                "group-hover/scrub:scale-y-[0.7] group-data-[scrubbing]/scrub:scale-y-[0.7] data-[active]:!scale-y-100",
                "[@media(hover:none)]:scale-y-[0.7]",
            )}
        >
            {ranges.map(([a, b]) =>
                b > s.start && a < s.end ? (
                    <span
                        key={`${a}-${b}`}
                        className="bg-wash-active absolute inset-y-0"
                        style={{
                            left: fill(a),
                            width: `calc(${fill(b)} - ${fill(a)})`,
                        }}
                    />
                ) : null,
            )}
            {hoverTime !== null && hoverTime > time && (
                <span
                    className="bg-text-muted absolute inset-y-0 start-0"
                    style={{ width: fill(hoverTime) }}
                />
            )}
            <span
                className="bg-text absolute inset-y-0 start-0"
                style={{ width: fill(time) }}
            />
        </div>
    );
}
