import { cn } from "@/lib/utils/cn";
import { clamp01 } from "@/lib/utils/progress";

export function ProgressBarSegments({
    segments,
    pct,
    from,
    reduce,
    fill,
    height,
}: {
    segments: number;
    pct: number;
    from: number;
    reduce: boolean;
    fill: string;
    height: string;
}) {
    const start = (from / 100) * segments;
    const rising = pct >= from;
    return (
        <div className={cn("flex w-full gap-0.75", height)}>
            {Array.from({ length: segments }, (_, i) => {
                const f = clamp01((pct / 100) * segments - i);
                const steps = rising
                    ? Math.max(0, i - Math.floor(start))
                    : Math.max(0, Math.ceil(start) - 1 - i);
                return (
                    <div
                        key={i}
                        className="bg-border relative h-full min-w-0 flex-1 overflow-hidden rounded-full"
                    >
                        <div
                            className={cn(
                                "duration-demo-360 ease-out-quart motion-reduce:duration-demo-0 absolute inset-0 rounded-full transition-[transform,background-color] rtl:-scale-x-100",
                                fill,
                            )}
                            style={{
                                transform: `translateX(${(f - 1) * 100}%)`,
                                transitionDelay: reduce
                                    ? "0ms"
                                    : `calc(var(--durations-demo-stagger) * ${steps})`,
                            }}
                        />
                    </div>
                );
            })}
        </div>
    );
}
