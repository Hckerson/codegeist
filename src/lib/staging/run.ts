import { Queue } from "@forge/events";
import { kvs } from "@forge/kvs";
import { z } from "zod";
import {
    NO_STAGING_ACTOR,
    STAGING_MAX_ACTORS,
    STAGING_QUEUE_KEY,
    STAGING_RUN_PREFIX,
} from "../constants";
import { jiraAs } from "../sources/jira";
import { assignableAccounts } from "./jira-meta";
import { stepActionSchema } from "./scenarios";
import { delayFor, stepKey } from "./schedule";

export const runStepSchema = z.object({
    atSeconds: z.number().nonnegative(),
    accountId: z.string().min(1),
    action: stepActionSchema,
});

export const runSchema = z.object({
    runId: z.string().min(1),
    mode: z.enum(["stage", "drill"]),
    incidentKey: z.string().min(1),
    projectKey: z.string().min(1),
    issueTypeId: z.string().min(1),
    component: z.string().nullable(),
    startedAt: z.iso.datetime({ offset: true }),
    steps: z.array(runStepSchema),
});

export type StagingRun = z.infer<typeof runSchema>;

export const stepBodySchema = z.object({
    runId: z.string().min(1),
    index: z.number().int().nonnegative(),
    accountId: z.string().min(1),
});

export type StepBody = z.infer<typeof stepBodySchema>;

const markerSchema = z.object({
    applied: z.boolean(),
    pushed: z.boolean(),
});

export type StepMarker = z.infer<typeof markerSchema>;

const queue = new Queue({ key: STAGING_QUEUE_KEY });

export const saveRun = (run: StagingRun): Promise<void> =>
    kvs.set(`${STAGING_RUN_PREFIX}${run.runId}`, run);

export const getRun = async (runId: string): Promise<StagingRun | null> => {
    const parsed = runSchema.safeParse(
        await kvs.get(`${STAGING_RUN_PREFIX}${runId}`),
    );
    return parsed.success ? parsed.data : null;
};

export const getMarker = async (
    runId: string,
    index: number,
): Promise<StepMarker> => {
    const parsed = markerSchema.safeParse(await kvs.get(stepKey(runId, index)));
    return parsed.success ? parsed.data : { applied: false, pushed: false };
};

export const setMarker = (
    runId: string,
    index: number,
    marker: StepMarker,
): Promise<void> => kvs.set(stepKey(runId, index), marker);

export const pushStep = async (
    run: StagingRun,
    index: number,
    nowMs: number,
): Promise<boolean> => {
    const step = run.steps[index];
    if (!step) {
        return false;
    }
    const body: StepBody = {
        runId: run.runId,
        index,
        accountId: step.accountId,
    };
    await queue.push({
        body,
        delayInSeconds: delayFor(run.startedAt, step.atSeconds, nowMs),
    });
    return true;
};

export const stagingActors = async (
    projectKey: string,
    invokerId: string | null,
): Promise<string[]> => {
    if (!invokerId) {
        throw new Error(NO_STAGING_ACTOR);
    }
    let others: string[] = [];
    try {
        others = await assignableAccounts(jiraAs(), projectKey);
    } catch {
        others = [];
    }
    return [invokerId, ...others.filter((id) => id !== invokerId)].slice(
        0,
        STAGING_MAX_ACTORS,
    );
};

export const actorAt = (actors: readonly string[], index: number): string =>
    actors[index % actors.length] ?? actors[0] ?? "";

const invokerSchema = z.object({ accountId: z.string().min(1) });

export const invokerOf = (context: Record<string, unknown>): string | null => {
    const parsed = invokerSchema.safeParse(context);
    return parsed.success ? parsed.data.accountId : null;
};
