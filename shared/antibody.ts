import { z } from "zod";
import { moneySchema } from "./replay";

export const antibodySchema = z.object({
    id: z.string().min(1),
    incidentKey: z.string().min(1),
    title: z.string(),
    component: z.string().nullable(),
    signals: z.array(z.string()),
    keywords: z.array(z.string()),
    rootCauseStep: z.string().nullable(),
    firstChecks: z.array(z.string()),
    moneyLost: z.array(moneySchema),
    timeToFixMinutes: z.number().nonnegative().nullable(),
    createdAt: z.iso.datetime({ offset: true }),
});

export const antibodyMatchSchema = z.object({
    antibody: antibodySchema,
    score: z.number().min(0).max(1),
    matchedSignals: z.array(z.string()),
    matchedKeywords: z.array(z.string()),
    sameComponent: z.boolean(),
});

export type Antibody = z.infer<typeof antibodySchema>;
export type AntibodyMatch = z.infer<typeof antibodyMatchSchema>;
