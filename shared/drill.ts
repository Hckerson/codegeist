import { z } from "zod";

export const DRILL_VERDICTS = ["faster", "slower", "same"] as const;

export const responseMetricsSchema = z.object({
    firstActionMinutes: z.number().nonnegative().nullable(),
    fixMinutes: z.number().nonnegative().nullable(),
    moneyLostMinor: z.number().int().nonnegative(),
    currency: z.string().length(3).nullable(),
});

export const drillScoreSchema = z.object({
    original: responseMetricsSchema,
    drill: responseMetricsSchema,
    firstActionDeltaMinutes: z.number().nullable(),
    fixDeltaMinutes: z.number().nullable(),
    moneySavedMinor: z.number().int(),
    verdict: z.enum(DRILL_VERDICTS),
});

export const drillSummarySchema = z.object({
    drillKey: z.string(),
    originalKey: z.string(),
    title: z.string(),
    startedAt: z.iso.datetime({ offset: true }),
    status: z.enum(["running", "done"]),
    score: drillScoreSchema.nullable(),
});

export type ResponseMetrics = z.infer<typeof responseMetricsSchema>;
export type DrillScore = z.infer<typeof drillScoreSchema>;
export type DrillVerdict = (typeof DRILL_VERDICTS)[number];
export type DrillSummary = z.infer<typeof drillSummarySchema>;
