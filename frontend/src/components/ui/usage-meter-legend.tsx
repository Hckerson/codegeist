import type { UsageBar } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

const dots = [
    "bg-text",
    "bg-text-secondary",
    "bg-text-muted",
    "bg-wash-active",
];

export function UsageMeterLegend({
    label,
    bars,
    hot,
    loading,
    onHotChange,
    format,
}: {
    label: string;
    bars: UsageBar[];
    hot: number | null;
    loading: boolean;
    onHotChange: (hot: number | null) => void;
    format: (n: number) => string;
}) {
    return (
        <ul
            aria-label={`${label} by category`}
            className="flex flex-wrap gap-x-4 gap-y-1.5"
            onPointerLeave={() => onHotChange(null)}
        >
            {bars.map((b) => (
                <li
                    key={b.label}
                    onPointerEnter={() => onHotChange(b.i)}
                    className={cn(
                        "duration-demo-150 ease-in-out text-stealth-12 flex items-center gap-1.5 transition-opacity",
                        hot != null && hot !== b.i && "opacity-45",
                    )}
                >
                    <span
                        aria-hidden
                        className={cn(
                            "size-2 shrink-0 rounded-[2px]",
                            dots[b.i % dots.length],
                        )}
                    />
                    <span className="text-text-secondary">{b.label}</span>
                    <span className="text-text-muted tabular-nums">
                        {loading ? "–" : format(b.value)}
                    </span>
                </li>
            ))}
        </ul>
    );
}
