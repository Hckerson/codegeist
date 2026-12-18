import type { DrillScore, DrillVerdict, ResponseMetrics } from "@/lib/types/drill";
import { formatMoney } from "@/lib/utils/money";

export type ScoreRow = {
    metric: "firstAction" | "fix" | "moneyLost";
    original: number | string | null;
    drill: number | string | null;
    delta: number | null;
    improved: boolean | null;
};

const money = (metrics: ResponseMetrics) =>
    metrics.currency
        ? formatMoney({ amountMinor: metrics.moneyLostMinor, currency: metrics.currency })
        : null;

const improvedWhenLower = (delta: number | null) =>
    delta === null ? null : delta < 0;

export const scoreRows = (score: DrillScore): ScoreRow[] => [
    {
        metric: "firstAction",
        original: score.original.firstActionMinutes,
        drill: score.drill.firstActionMinutes,
        delta: score.firstActionDeltaMinutes,
        improved: improvedWhenLower(score.firstActionDeltaMinutes),
    },
    {
        metric: "fix",
        original: score.original.fixMinutes,
        drill: score.drill.fixMinutes,
        delta: score.fixDeltaMinutes,
        improved: improvedWhenLower(score.fixDeltaMinutes),
    },
    {
        metric: "moneyLost",
        original: money(score.original),
        drill: money(score.drill),
        delta: -score.moneySavedMinor,
        improved: improvedWhenLower(-score.moneySavedMinor || null),
    },
];

export const moneySaved = (score: DrillScore) => {
    const currency = score.original.currency ?? score.drill.currency;
    return currency
        ? formatMoney({ amountMinor: Math.max(score.moneySavedMinor, 0), currency })
        : null;
};

export const verdictOf = (score: DrillScore | null): DrillVerdict | null =>
    score?.verdict ?? null;
