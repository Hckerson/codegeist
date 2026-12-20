import type { Format } from "@number-flow/react";
import { motion, useReducedMotion } from "motion/react";
import { NumberFlow } from "@/components/ui/number-flow";
import { useLocale } from "@/lib/hooks/use-locale";
import { deltaRoll, spring } from "@/lib/motion";
import type { DeltaBadgeProps } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { DELTA_ROTATION, getDelta } from "@/lib/utils/delta";

export function DeltaBadge({
    value,
    unit = "percent",
    decimals = 1,
    format,
    inverse = false,
    tone: toneProp,
    variant = "soft",
    size = "md",
    locale: localeProp,
    emptyLabel = "–",
    flatLabel,
    className,
    ...rest
}: DeltaBadgeProps) {
    const locale = useLocale(localeProp);
    const reduce = useReducedMotion();
    const delta = getDelta(value, { decimals, inverse });
    const trend = delta.trend;
    const tone = trend === "none" ? "neutral" : (toneProp ?? delta.tone);
    const magnitude = trend === "none" ? 0 : Math.abs(value as number);

    const options: Format = {
        ...(unit === "percent" ? { style: "percent" } : null),
        minimumFractionDigits: unit === "percent" ? decimals : 0,
        maximumFractionDigits: decimals,
        ...format,
        signDisplay: "never",
    };
    const shown = unit === "percent" ? magnitude / 100 : magnitude;
    const sign = trend === "up" ? "+" : trend === "down" ? "−" : "";
    const text = new Intl.NumberFormat(locale, options).format(shown);
    const flatText = flatLabel ?? text;
    const spoken =
        trend === "none"
            ? "No comparison"
            : trend === "flat"
              ? `No change, ${flatText}`
              : `${trend === "up" ? "Up" : "Down"} ${text}`;

    return (
        <span
            data-slot="delta-badge"
            data-trend={trend}
            data-tone={tone}
            data-variant={variant}
            data-size={size}
            className={cn(
                "duration-demo-300 ease-tailwind-out inline-flex shrink-0 items-center font-medium whitespace-nowrap tabular-nums transition-[background-color,color]",
                size === "sm"
                    ? "text-stealth-11 gap-0.5"
                    : "text-stealth-12 gap-1",
                variant === "soft" &&
                    (size === "sm"
                        ? "h-[18px] rounded-full ps-1 pe-1.5"
                        : "h-[22px] rounded-full ps-1.5 pe-2"),
                tone === "good" && "text-success",
                tone === "bad" && "text-error",
                tone === "neutral" && "text-text-muted",
                variant === "soft" && tone === "good" && "bg-success-light",
                variant === "soft" && tone === "bad" && "bg-error-light",
                variant === "soft" &&
                    tone === "neutral" &&
                    "bg-background-muted",
                className,
            )}
            {...rest}
        >
            {trend !== "none" && (
                <span
                    aria-hidden
                    className="grid size-3 shrink-0 place-items-center"
                >
                    <motion.svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={false}
                        animate={{ rotate: DELTA_ROTATION[trend] }}
                        transition={reduce ? { duration: 0 } : spring.snappy}
                    >
                        <path d="M2.5 6h7M6.5 3l3 3-3 3" />
                    </motion.svg>
                </span>
            )}
            <span aria-hidden className="inline-flex h-[1lh] items-center">
                {trend === "none" ? (
                    <span className="px-1">{emptyLabel}</span>
                ) : trend === "flat" && flatLabel !== undefined ? (
                    <span>{flatLabel}</span>
                ) : (
                    <NumberFlow
                        value={shown}
                        locales={locale}
                        format={options}
                        prefix={sign}
                        animated={!reduce}
                        {...deltaRoll}
                    />
                )}
            </span>
            <span className="sr-only">{spoken}</span>
        </span>
    );
}
