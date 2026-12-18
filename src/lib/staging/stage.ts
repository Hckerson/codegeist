import type { ActionOutput } from "../../../shared/actions";
import { INCIDENT_LABEL } from "../constants";
import { jiraAs } from "../sources/jira";
import { ensureComponent, issueTypeId } from "./jira-meta";
import { createIssue } from "./jira-write";
import {
    actorAt,
    pushStep,
    saveRun,
    stagingActors,
    type StagingRun,
} from "./run";
import { STAGE_SCENARIO } from "./scenarios";
import { finishesAt } from "./schedule";

export const stageLiveIncident = async (
    projectKey: string,
    invokerId: string | null,
): Promise<ActionOutput<"stageIncident">> => {
    const actors = await stagingActors(projectKey, invokerId);
    const jira = jiraAs();
    const scenario = STAGE_SCENARIO;
    const [typeId, component] = await Promise.all([
        issueTypeId(jira, projectKey),
        ensureComponent(jira, projectKey, scenario.component),
    ]);
    const incidentKey = await createIssue(jira, {
        projectKey,
        issueTypeId: typeId,
        summary: scenario.title,
        text: scenario.description,
        labels: [INCIDENT_LABEL],
        component,
    });
    const run: StagingRun = {
        runId: crypto.randomUUID(),
        mode: "stage",
        incidentKey,
        projectKey,
        issueTypeId: typeId,
        component,
        startedAt: new Date().toISOString(),
        steps: scenario.steps.map((step) => ({
            atSeconds: step.atSeconds,
            accountId: actorAt(actors, step.actor),
            action: step.action,
        })),
    };
    await saveRun(run);
    await pushStep(run, 0, Date.now());
    return {
        incidentKey,
        stepCount: run.steps.length,
        finishesAt: finishesAt(run.startedAt, run.steps),
    };
};
