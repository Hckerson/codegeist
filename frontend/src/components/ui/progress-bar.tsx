import { Progress } from "@base-ui/react/progress";
import { useReducedMotion } from "motion/react";
import { useState } from "react";
import { ProgressBarSegments } from "@/components/ui/progress-bar-segments";
import { ProgressBarValue } from "@/components/ui/progress-bar-value";
import type { ProgressBarProps, ProgressBarState } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { clamp01, PROGRESS_HEIGHT } from "@/lib/utils/progress";

export function ProgressBar({
    value,
    min = 0,
    max = 100,
    label,
    description,
    showValue,
    buffer,
    segments,
    size = "md",
    error = false,
    paused = false,
    format,
    locale,
    getAriaValueText,
    className,
    ...rest
}: ProgressBarProps) {
    const reduce = useReducedMotion();
    const indeterminate = value === null || !Number.isFinite(value);
    const range = max - min || 1;
    const pct = indeterminate
        ? 0
        : clamp01(((value as number) - min) / range) * 100;
    const bufferPct =
        buffer == null ? null : clamp01((buffer - min) / range) * 100;
    const complete = !indeterminate && pct >= 100 && !error;
    const withValue = showValue ?? label != null;
    const state: ProgressBarState = error
        ? "error"
        : paused
          ? "paused"
          : complete
            ? "complete"
            : indeterminate
              ? "indeterminate"
              : "progressing";

    const [shown, setShown] = useState(pct);
    const [from, setFrom] = useState(pct);
    if (pct !== shown) {
        setFrom(shown);
        setShown(pct);
    }

    const fill = error ? "bg-error" : paused ? "bg-text-muted" : "bg-text";
    const suffix = error ? ", failed" : paused ? ", paused" : "";
    const height = PROGRESS_HEIGHT[size];

    return (
        <Progress.Root
            value={indeterminate ? null : value}
            min={min}
            max={max}
            format={format}
            locale={locale}
            getAriaValueText={(formatted, v) =>
                getAriaValueText
                    ? getAriaValueText(formatted, v)
                    : `${formatted ?? "Loading"}${suffix}`
            }
            data-state={state}
            data-size={size}
            className={cn(
                "stealth-progress flex w-full min-w-0 flex-col gap-2",
                className,
            )}
            {...rest}
        >
            {(label != null || withValue) && (
                <div className="flex h-[18px] min-w-0 items-center justify-between gap-3">
                    {label != null ? (
                        <Progress.Label className="text-stealth-13 text-text min-w-0 truncate leading-4.5">
                            {label}
                        </Progress.Label>
                    ) : (
                        <span />
                    )}
                    {withValue && (
                        <Progress.Value
                            className={cn(
                                "text-stealth-12 duration-demo-200 ease-in-out grid h-[18px] shrink-0 items-center justify-items-end leading-4.5 tabular-nums transition-colors",
                                error
                                    ? "text-error"
                                    : paused
                                      ? "text-text-muted"
                                      : "text-text-secondary",
                            )}
                        >
                            {() => (
                                <ProgressBarValue
                                    complete={complete}
                                    indeterminate={indeterminate}
                                    reduce={!!reduce}
                                    value={
                                        format ? (value as number) : pct / 100
                                    }
                                    format={format}
                                    locale={locale}
                                />
                            )}
                        </Progress.Value>
                    )}
                </div>
            )}

            {segments && segments > 1 && !indeterminate ? (
                <ProgressBarSegments
                    segments={segments}
                    pct={pct}
                    from={from}
                    reduce={!!reduce}
                    fill={fill}
                    height={height}
                />
            ) : (
                <Progress.Track
                    className={cn(
                        "bg-border relative w-full overflow-hidden rounded-full rtl:-scale-x-100",
                        height,
                    )}
                >
                    {bufferPct != null && !indeterminate && (
                        <div
                            className="bg-border-dark duration-demo-500 ease-out-quart absolute inset-0 rounded-full transition-transform"
                            style={{
                                transform: `translateX(${bufferPct - 100}%)`,
                            }}
                        />
                    )}
                    {indeterminate ? (
                        <Progress.Indicator
                            data-part="sweep"
                            className={cn(
                                "absolute inset-y-0 start-0 w-2/5 rounded-full rtl:start-auto rtl:end-0",
                                fill,
                            )}
                        />
                    ) : (
                        <Progress.Indicator
                            className={cn(
                                "duration-demo-480 ease-out-quart absolute inset-y-0 start-0 rounded-full transition-[transform,background-color]",
                                fill,
                            )}
                            style={{
                                width: "100%",
                                transform: `translateX(${pct - 100}%)`,
                            }}
                        />
                    )}
                </Progress.Track>
            )}

            {description != null && (
                <div
                    className={cn(
                        "text-stealth-12 duration-demo-200 ease-in-out min-w-0 leading-4.5 transition-colors",
                        error ? "text-error" : "text-text-muted",
                    )}
                >
                    {description}
                </div>
            )}
        </Progress.Root>
    );
}
