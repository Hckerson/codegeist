import type { DeltaTone, DeltaTrend } from "@/lib/types";

export const DELTA_ROTATION: Record<DeltaTrend, number> = {
    up: -45,
    flat: 0,
    down: 45,
    none: 0,
};

export function getDelta(
    value: number | null | undefined,
    {
        decimals = 1,
        inverse = false,
    }: { decimals?: number | undefined; inverse?: boolean | undefined } = {},
): { trend: DeltaTrend; tone: DeltaTone } {
    if (value == null || !Number.isFinite(value))
        return { trend: "none", tone: "neutral" };
    const f = 10 ** decimals;
    const rounded = Math.round(Math.abs(value) * f) / f;
    if (rounded === 0) return { trend: "flat", tone: "neutral" };
    const up = value > 0;
    return { trend: up ? "up" : "down", tone: up !== inverse ? "good" : "bad" };
}
