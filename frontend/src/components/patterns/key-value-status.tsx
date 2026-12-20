import type { ComponentProps } from "react";
import type { ActivityTone } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

const DOT: Record<ActivityTone, string> = {
    neutral: "bg-text-muted",
    success: "bg-success",
    warning: "bg-warning",
    danger: "bg-error",
    info: "bg-info",
};

export type KeyValueStatusProps = ComponentProps<"span"> & {
    tone?: ActivityTone | undefined;
    live?: boolean | undefined;
};

export function KeyValueStatus({
    tone = "neutral",
    live = false,
    className,
    children,
    ...rest
}: KeyValueStatusProps) {
    return (
        <span
            className={cn(
                "text-text inline-flex items-center gap-2",
                className,
            )}
            {...rest}
        >
            <span
                aria-hidden
                className="relative grid size-2 place-items-center"
            >
                {live ? (
                    <span
                        className={cn(
                            "motion-safe:animate-ping-soft absolute inset-0 rounded-full",
                            DOT[tone],
                        )}
                    />
                ) : null}
                <span
                    className={cn("relative size-1.5 rounded-full", DOT[tone])}
                />
            </span>
            {children}
        </span>
    );
}
