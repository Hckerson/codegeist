import { z } from "zod";

export const TIMELINE_LANES = [
    "jira",
    "confluence",
    "people",
    "money",
] as const;

export const TIMELINE_EVENT_KINDS = [
    "created",
    "status",
    "assignee",
    "priority",
    "field",
    "comment",
    "link",
    "resolved",
    "page-version",
    "money",
    "joined",
] as const;

export const INCIDENT_STATUS_CATEGORIES = [
    "new",
    "indeterminate",
    "done",
] as const;

export const incidentStatusSchema = z.object({
    name: z.string(),
    category: z.enum(INCIDENT_STATUS_CATEGORIES),
});

export const moneySchema = z.object({
    amountMinor: z.number().int().nonnegative(),
    currency: z.string().length(3),
});

export const exposureSchema = z.object({
    currency: z.string().length(3),
    totalMinor: z.number().int().nonnegative(),
    perHourMinor: z.number().int().nonnegative(),
});

export const actorSchema = z.object({
    accountId: z.string().min(1),
    displayName: z.string(),
});

export const timelineEventSchema = z.object({
    id: z.string().min(1),
    at: z.iso.datetime({ offset: true }),
    lane: z.enum(TIMELINE_LANES),
    kind: z.enum(TIMELINE_EVENT_KINDS),
    actor: actorSchema.nullable(),
    summary: z.string(),
    issueKey: z.string().nullable(),
    url: z.string().nullable(),
    money: moneySchema.nullable(),
});

export const replayFrameSchema = z.object({
    event: timelineEventSchema,
    realOffsetMinutes: z.number().nonnegative(),
    eventOffsetMinutes: z.number().nonnegative(),
});

export const responderSchema = z.object({
    accountId: z.string().min(1),
    displayName: z.string(),
    actionCount: z.number().int().positive(),
    firstActionAt: z.iso.datetime({ offset: true }),
});

export const singleResponderSchema = z.object({
    component: z.string().min(1),
    accountId: z.string().min(1),
    displayName: z.string(),
    incidentKeys: z.array(z.string()),
});

export const replaySchema = z.object({
    incidentKey: z.string().min(1),
    title: z.string(),
    startedAt: z.iso.datetime({ offset: true }),
    resolvedAt: z.iso.datetime({ offset: true }).nullable(),
    status: incidentStatusSchema.nullable(),
    frames: z.array(replayFrameSchema),
    exposure: z.array(exposureSchema),
    responders: z.array(responderSchema),
    avatars: z.record(z.string(), z.url()),
});

export const incidentSummarySchema = z.object({
    incidentKey: z.string().min(1),
    title: z.string(),
    component: z.string().nullable(),
    startedAt: z.iso.datetime({ offset: true }),
    resolvedAt: z.iso.datetime({ offset: true }).nullable(),
    status: incidentStatusSchema.nullable(),
    exposure: z.array(exposureSchema),
    hasAntibody: z.boolean(),
});

export type Money = z.infer<typeof moneySchema>;
export type Exposure = z.infer<typeof exposureSchema>;
export type IncidentStatus = z.infer<typeof incidentStatusSchema>;
export type IncidentStatusCategory =
    (typeof INCIDENT_STATUS_CATEGORIES)[number];
export type Actor = z.infer<typeof actorSchema>;
export type TimelineLane = (typeof TIMELINE_LANES)[number];
export type TimelineEventKind = (typeof TIMELINE_EVENT_KINDS)[number];
export type TimelineEvent = z.infer<typeof timelineEventSchema>;
export type ReplayFrame = z.infer<typeof replayFrameSchema>;
export type Responder = z.infer<typeof responderSchema>;
export type SingleResponder = z.infer<typeof singleResponderSchema>;
export type Replay = z.infer<typeof replaySchema>;
export type IncidentSummary = z.infer<typeof incidentSummarySchema>;
