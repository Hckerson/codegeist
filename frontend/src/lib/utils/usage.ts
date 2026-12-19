import type { UsageBar, UsageSegment, UsageState } from "@/lib/types";

export function getUsage({
    value,
    segments,
    max,
    warnAt = 0.8,
}: {
    value?: number | undefined;
    segments?: UsageSegment[] | undefined;
    max: number;
    warnAt?: number | undefined;
}) {
    const used = segments
        ? segments.reduce((sum, s) => sum + Math.max(0, s.value), 0)
        : Math.max(0, value ?? 0);
    const ratio = max > 0 ? used / max : 0;
    const state: UsageState =
        ratio > 1 ? "over" : ratio >= warnAt ? "warning" : "ok";
    return {
        used,
        ratio,
        state,
        remaining: Math.max(0, max - used),
        over: Math.max(0, used - max),
    };
}

export function usageBars(segments: UsageSegment[], scale: number): UsageBar[] {
    const widths = segments.map((s) => (Math.max(0, s.value) / scale) * 100);
    return segments.map((s, i) => ({
        ...s,
        i,
        width: widths[i] ?? 0,
        start: widths.slice(0, i).reduce((a, b) => a + b, 0),
    }));
}
