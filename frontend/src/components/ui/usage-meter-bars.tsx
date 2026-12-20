import type { UsageBar, UsageState } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

const ramp = [
    "bg-text",
    "bg-text-secondary",
    "bg-text-muted",
    "bg-wash-active",
];

export function UsageMeterBars({
    bars,
    single,
    state,
    hot,
    limitAt,
    onHotChange,
}: {
    bars: UsageBar[];
    single: boolean;
    state: UsageState;
    hot: number | null;
    limitAt: number;
    onHotChange: (hot: number | null) => void;
}) {
    const last = bars.findLastIndex((b) => b.width > 0);
    return (
        <div className="ease-out-expo duration-demo-900 absolute inset-0 transition-[clip-path] [clip-path:inset(0_0_0_0)] motion-reduce:transition-none starting:[clip-path:inset(0_100%_0_0)]">
            {bars.map((b) => (
                <div
                    key={b.label}
                    onPointerEnter={() => onHotChange(b.i)}
                    className={cn(
                        "ease-in-out-quart duration-demo-600 absolute inset-y-0 transition-[left,width,opacity,background-color] motion-reduce:transition-none",
                        single
                            ? state === "over"
                                ? "bg-error"
                                : state === "warning"
                                  ? "bg-warning"
                                  : "bg-text"
                            : ramp[b.i % ramp.length],
                        hot != null && hot !== b.i && "opacity-30",
                    )}
                    style={{
                        left: `${b.start}%`,
                        width:
                            b.i === last || single
                                ? `${b.width}%`
                                : `max(0px, calc(${b.width}% - 2px))`,
                    }}
                />
            ))}
            {state === "over" && (
                <div
                    className="ease-in-out-quart duration-demo-600 absolute inset-y-0 end-0 bg-[repeating-linear-gradient(-45deg,var(--color-error)_0_2px,transparent_2px_5px)] opacity-90 transition-[left]"
                    style={{ left: `${limitAt}%` }}
                />
            )}
        </div>
    );
}
