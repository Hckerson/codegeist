import type { ProgressBarSize } from "@/lib/types";

export const PROGRESS_HEIGHT: Record<ProgressBarSize, string> = {
    sm: "h-[3px]",
    md: "h-1",
    lg: "h-1.5",
};

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
