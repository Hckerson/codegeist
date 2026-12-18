import {
    InvocationError,
    InvocationErrorCode,
    type AsyncEvent,
} from "@forge/events";
import { STAGING_MAX_RETRIES, STAGING_RETRY_AFTER_SECONDS } from "../constants";
import { applyStep } from "./apply";
import {
    getMarker,
    getRun,
    pushStep,
    setMarker,
    stepBodySchema,
    type StagingRun,
    type StepMarker,
} from "./run";
import { isDue } from "./schedule";

const retry = (): InvocationError =>
    new InvocationError({
        retryAfter: STAGING_RETRY_AFTER_SECONDS,
        retryReason: InvocationErrorCode.FUNCTION_RETRY_REQUEST,
    });

const applyOnce = async (
    run: StagingRun,
    index: number,
    accountId: string,
    marker: StepMarker,
    retryCount: number,
): Promise<StepMarker | null> => {
    if (marker.applied) {
        return marker;
    }
    try {
        await applyStep(run, index, accountId);
    } catch {
        if (retryCount < STAGING_MAX_RETRIES) {
            return null;
        }
    }
    const applied = { ...marker, applied: true };
    await setMarker(run.runId, index, applied);
    return applied;
};

export const stagingConsumer = async (
    event: AsyncEvent,
): Promise<InvocationError | void> => {
    const body = stepBodySchema.safeParse(event.body);
    if (!body.success) {
        return;
    }
    const { runId, index, accountId } = body.data;
    const run = await getRun(runId);
    const step = run?.steps[index];
    if (!run || !step) {
        return;
    }
    const nowMs = Date.now();
    if (!isDue(run.startedAt, step.atSeconds, nowMs)) {
        await pushStep(run, index, nowMs);
        return;
    }
    const applied = await applyOnce(
        run,
        index,
        accountId,
        await getMarker(runId, index),
        event.retryContext?.retryCount ?? 0,
    );
    if (!applied) {
        return retry();
    }
    if (!applied.pushed) {
        await pushStep(run, index + 1, Date.now());
        await setMarker(runId, index, { ...applied, pushed: true });
    }
};
