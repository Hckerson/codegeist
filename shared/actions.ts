import { z } from "zod";
import { antibodyMatchSchema, antibodySchema } from "./antibody";
import { drillScoreSchema, drillSummarySchema } from "./drill";
import {
    incidentSummarySchema,
    replaySchema,
    singleResponderSchema,
} from "./replay";

const issueKeySchema = z.string().regex(/^[A-Z][A-Z0-9_]+-\d+$/);

const projectKeySchema = z.string().regex(/^[A-Z][A-Z0-9_]+$/);

export const ACTIONS = {
    health: {
        input: z.object({}),
        output: z.object({
            status: z.literal("ok"),
            runtime: z.literal("forge"),
        }),
    },
    getReplay: {
        input: z.object({ issueKey: issueKeySchema }),
        output: replaySchema,
    },
    listIncidents: {
        input: z.object({}),
        output: z.array(incidentSummarySchema),
    },
    matchFingerprint: {
        input: z.object({ issueKey: issueKeySchema }),
        output: z.array(antibodyMatchSchema),
    },
    explainIncident: {
        input: z.object({ issueKey: issueKeySchema }),
        output: z.object({
            incidentKey: z.string(),
            narrative: z.array(z.string()),
        }),
    },
    listSingleResponders: {
        input: z.object({}),
        output: z.array(singleResponderSchema),
    },
    seedWorkspace: {
        input: z.object({
            projectKey: projectKeySchema,
            spaceKey: z.string().min(1).optional(),
        }),
        output: z.object({
            incidentKeys: z.array(z.string()),
            pageIds: z.array(z.string()),
            antibodyCount: z.number().int().nonnegative(),
            pageErrors: z.array(z.string()),
        }),
    },
    stageIncident: {
        input: z.object({ projectKey: projectKeySchema }),
        output: z.object({
            incidentKey: z.string(),
            stepCount: z.number().int().positive(),
            finishesAt: z.iso.datetime({ offset: true }),
        }),
    },
    startDrill: {
        input: z.object({ incidentKey: issueKeySchema }),
        output: z.object({
            drillKey: z.string(),
            startedAt: z.iso.datetime({ offset: true }),
        }),
    },
    getDrill: {
        input: z.object({ drillKey: issueKeySchema }),
        output: z.object({
            drillKey: z.string(),
            status: z.enum(["running", "done"]),
            stepCount: z.number().int().positive(),
            ticketsArrived: z.number().int().nonnegative(),
            score: drillScoreSchema.nullable(),
        }),
    },
    listDrills: {
        input: z.object({}),
        output: z.array(drillSummarySchema),
    },
    saveAntibody: {
        input: z.object({
            issueKey: issueKeySchema,
            rootCauseStep: z.string().min(1).nullable(),
            firstChecks: z.array(z.string().min(1)),
        }),
        output: antibodySchema,
    },
    savePostmortem: {
        input: z.object({
            issueKey: issueKeySchema,
            spaceKey: z.string().min(1),
        }),
        output: z.object({ pageId: z.string(), url: z.string() }),
    },
} as const satisfies Record<string, { input: z.ZodType; output: z.ZodType }>;

export type ActionKey = keyof typeof ACTIONS;

export type ActionInput<K extends ActionKey> = z.input<
    (typeof ACTIONS)[K]["input"]
>;

export type ActionPayload<K extends ActionKey> = z.output<
    (typeof ACTIONS)[K]["input"]
>;

export type ActionOutput<K extends ActionKey> = z.output<
    (typeof ACTIONS)[K]["output"]
>;

export type ActionSchemas = {
    [K in ActionKey]: {
        input: z.ZodType<ActionPayload<K>, ActionInput<K>>;
        output: z.ZodType<ActionOutput<K>>;
    };
};

export const ACTION_SCHEMAS: ActionSchemas = ACTIONS;

export const ACTION_KEYS = {
    health: "health",
    getReplay: "getReplay",
    listIncidents: "listIncidents",
    matchFingerprint: "matchFingerprint",
    explainIncident: "explainIncident",
    listSingleResponders: "listSingleResponders",
    seedWorkspace: "seedWorkspace",
    stageIncident: "stageIncident",
    startDrill: "startDrill",
    getDrill: "getDrill",
    listDrills: "listDrills",
    saveAntibody: "saveAntibody",
    savePostmortem: "savePostmortem",
} as const satisfies { [K in ActionKey]: K };
