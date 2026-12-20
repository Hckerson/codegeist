import type { Ref } from "react";
import { cn } from "@/lib/utils/cn";
import { formatTime } from "@/lib/utils/media-time";

export function MediaScrubberTip({
    ref,
    x,
    open,
    chapter,
    time,
    long,
}: {
    ref: Ref<HTMLDivElement>;
    x: number;
    open: boolean;
    chapter: string | null;
    time: number;
    long: boolean;
}) {
    return (
        <div
            ref={ref}
            aria-hidden
            style={{ transform: `translateX(calc(${x}px - 50%))` }}
            className="pointer-events-none absolute start-0 bottom-full z-(--z-tooltip) mb-1.5"
        >
            <div
                data-open={open || undefined}
                className={cn(
                    "border-border bg-background shadow-pop flex origin-bottom flex-col items-center rounded-demo-md border px-2 py-1",
                    "duration-demo-100 ease-tailwind-out translate-y-0.5 scale-[0.96] opacity-0 transition-[opacity,scale,translate]",
                    "data-[open]:duration-demo-150 data-[open]:ease-out-expo data-[open]:translate-y-0 data-[open]:scale-100 data-[open]:opacity-100",
                    "motion-reduce:translate-y-0 motion-reduce:scale-100",
                )}
            >
                {chapter && (
                    <span className="text-text-secondary text-stealth-11 max-w-[180px] truncate leading-3.5">
                        {chapter}
                    </span>
                )}
                <span className="text-text text-stealth-12 leading-4 font-medium tabular-nums">
                    {formatTime(time, long)}
                </span>
            </div>
        </div>
    );
}
