import type { VerdictTone } from "@/lib/drill/view-model";

export const VERDICT_VARIANT = {
    good: "success",
    bad: "incident",
    neutral: "secondary",
} as const satisfies Record<VerdictTone, string>;
