import type { ComponentProps } from "react";
import { PATTERNS_COPY } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

const FILL = "bg-skeleton animate-pulse-soft motion-reduce:animate-none";
const ROWS = [0.72, 0.56, 0.64] as const;
const PERCENT = 100;
const DESCRIPTION_SHARE = 60;

export function TimelineSkeleton({
    className,
    ...rest
}: ComponentProps<"div">) {
    return (
        <div aria-busy className={cn("relative", className)} {...rest}>
            <span className="sr-only">{PATTERNS_COPY.loadingActivity}</span>
            <div className="flex h-8 items-center ps-9">
                <span className={cn(FILL, "rounded-demo-sm h-2.5 w-14")} />
            </div>
            {ROWS.map((width, index) => (
                <div
                    key={width}
                    aria-hidden
                    className="relative grid grid-cols-[24px_minmax(0,1fr)] gap-x-3 pb-4"
                >
                    <span
                        className={cn(
                            "bg-border absolute start-[11.5px] w-px",
                            index === 0 ? "top-3" : "top-0",
                            index === ROWS.length - 1 ? "h-3" : "bottom-0",
                        )}
                    />
                    <span
                        className={cn(FILL, "relative size-6 rounded-full")}
                    />
                    <div className="pt-0.5">
                        <div className="flex h-5 items-center gap-3">
                            <span
                                className={cn(FILL, "rounded-demo-sm h-3")}
                                style={{ width: `${width * PERCENT}%` }}
                            />
                            <span
                                className={cn(
                                    FILL,
                                    "rounded-demo-sm ms-auto h-2.5 w-10",
                                )}
                            />
                        </div>
                        <div className="mt-0.5 flex h-4.5 items-center">
                            <span
                                className={cn(FILL, "rounded-demo-sm h-2.5")}
                                style={{
                                    width: `${width * DESCRIPTION_SHARE}%`,
                                }}
                            />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
