import { Meter } from "@base-ui/react/meter";
import { useReducedMotion } from "motion/react";
import { useState } from "react";
import { NumberFlow } from "@/components/ui/number-flow";
import { UsageMeterBars } from "@/components/ui/usage-meter-bars";
import { UsageMeterLegend } from "@/components/ui/usage-meter-legend";
import { UsageMeterStatus } from "@/components/ui/usage-meter-status";
import { useLocale } from "@/lib/hooks/use-locale";
import { usageRoll } from "@/lib/motion";
import type { UsageSegment } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { getUsage, usageBars } from "@/lib/utils/usage";

export type UsageMeterProps = Omit<React.ComponentProps<"div">, "children"> & {
    label: string;
    max: number;
    value?: number | undefined;
    segments?: UsageSegment[] | undefined;
    unit?: string | undefined;
    decimals?: number | undefined;
    warnAt?: number | undefined;
    size?: "sm" | "md" | undefined;
    legend?: boolean | undefined;
    loading?: boolean | undefined;
    action?: React.ReactNode | undefined;
    locale?: string | undefined;
};

export function UsageMeter({
    label,
    max,
    value,
    segments: segmentsProp,
    unit,
    decimals = 1,
    warnAt = 0.8,
    size = "md",
    legend,
    loading = false,
    action,
    locale: localeProp,
    className,
    ...rest
}: UsageMeterProps) {
    const locale = useLocale(localeProp);
    const reduce = useReducedMotion();
    const [hot, setHot] = useState<number | null>(null);
    const segments = segmentsProp ?? [{ label, value: value ?? 0 }];
    const single = !segmentsProp || segmentsProp.length === 1;
    const { used, ratio, state, remaining, over } = getUsage({
        value,
        segments: segmentsProp,
        max,
        warnAt,
    });
    const showLegend = size === "md" && (legend ?? !single);

    const scale = Math.max(max, used) || 1;
    const limitAt = (max / scale) * 100;

    const fmt = new Intl.NumberFormat(locale, {
        maximumFractionDigits: decimals,
    });
    const withUnit = (n: number) =>
        unit ? `${fmt.format(n)} ${unit}` : fmt.format(n);
    const valueText =
        `${fmt.format(used)} of ${withUnit(max)} used, ${Math.round(ratio * 100)}%` +
        (state === "over"
            ? `, ${withUnit(over)} over the limit`
            : state === "warning"
              ? ", almost full"
              : "");

    const bars = usageBars(segments, scale);

    return (
        <Meter.Root
            value={Math.min(used, max)}
            max={max}
            aria-valuetext={loading ? "Loading" : valueText}
            aria-busy={loading || undefined}
            data-state={loading ? "loading" : state}
            data-size={size}
            className={cn(
                "flex w-full min-w-0 flex-col",
                size === "sm" ? "gap-1.5" : "gap-2.5",
                className,
            )}
            {...rest}
        >
            <div className="flex min-w-0 items-baseline justify-between gap-3">
                <Meter.Label
                    className={cn(
                        "text-text min-w-0 truncate",
                        size === "sm"
                            ? "text-stealth-12"
                            : "text-stealth-13 tracking-demo-10 font-medium",
                    )}
                >
                    {label}
                </Meter.Label>
                {loading ? (
                    <span
                        aria-hidden
                        className="bg-skeleton motion-safe:animate-pulse-soft h-3 w-20 self-center rounded-demo-sm"
                    />
                ) : (
                    <span
                        aria-hidden
                        className={cn(
                            "flex shrink-0 items-baseline gap-1 whitespace-nowrap tabular-nums",
                            size === "sm"
                                ? "text-stealth-11-5"
                                : "text-stealth-12-5",
                        )}
                    >
                        <span
                            className={cn(
                                "duration-demo-300 ease-in-out inline-flex h-[1lh] items-center font-medium transition-colors",
                                state === "over"
                                    ? "text-error"
                                    : state === "warning"
                                      ? "text-warning"
                                      : "text-text",
                            )}
                        >
                            <NumberFlow
                                value={used}
                                locales={locale}
                                format={{ maximumFractionDigits: decimals }}
                                animated={!reduce}
                                {...usageRoll}
                            />
                        </span>
                        <span className="text-text-muted">
                            of {withUnit(max)}
                        </span>
                    </span>
                )}
            </div>

            <Meter.Track
                className={cn(
                    "bg-text/[0.08] relative w-full overflow-hidden rounded-full",
                    size === "sm" ? "h-1" : "h-2",
                )}
                onPointerLeave={() => setHot(null)}
            >
                {!loading && (
                    <UsageMeterBars
                        bars={bars}
                        single={single}
                        state={state}
                        hot={hot}
                        limitAt={limitAt}
                        onHotChange={setHot}
                    />
                )}
                {loading && (
                    <div className="bg-skeleton motion-safe:animate-pulse-soft absolute inset-0" />
                )}
                {!loading && state === "over" && (
                    <div
                        aria-hidden
                        className="bg-background absolute inset-y-0 w-0.5 -translate-x-1/2"
                        style={{ left: `${limitAt}%` }}
                    />
                )}
            </Meter.Track>

            {showLegend && (
                <UsageMeterLegend
                    label={label}
                    bars={bars}
                    hot={hot}
                    loading={loading}
                    onHotChange={setHot}
                    format={withUnit}
                />
            )}

            {size === "md" && !loading && (
                <div className="text-stealth-12 flex min-h-7 items-center justify-between gap-3">
                    <span role="status" className="min-w-0">
                        <UsageMeterStatus
                            state={state}
                            over={withUnit(over)}
                            remaining={withUnit(remaining)}
                        />
                    </span>
                    {state !== "ok" && action}
                </div>
            )}
        </Meter.Root>
    );
}
