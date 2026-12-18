import { jiraAs, searchIssues } from "../sources/jira";
import { transitionTo } from "./jira-meta";
import { addComment, createIssue, linkIssues } from "./jira-write";
import type { StagingRun } from "./run";
import { stepLabel } from "./schedule";

const createTicketOnce = async (
    run: StagingRun,
    index: number,
    accountId: string,
    summary: string,
    text: string,
): Promise<void> => {
    const jira = jiraAs(accountId);
    const label = stepLabel(run.runId, index);
    const [existing] = await searchIssues(jira, `labels = "${label}"`, 1);
    const ticketKey =
        existing?.key ??
        (await createIssue(jira, {
            projectKey: run.projectKey,
            issueTypeId: run.issueTypeId,
            summary,
            text,
            labels: [label],
            component: run.component,
        }));
    if (!existing) {
        await linkIssues(jira, ticketKey, run.incidentKey);
    }
};

export const applyStep = async (
    run: StagingRun,
    index: number,
    accountId: string,
): Promise<void> => {
    const step = run.steps[index];
    if (!step) {
        return;
    }
    const { action } = step;
    if (action.kind === "ticket") {
        await createTicketOnce(
            run,
            index,
            accountId,
            action.summary,
            action.text,
        );
        return;
    }
    if (action.kind === "comment") {
        await addComment(jiraAs(accountId), run.incidentKey, action.text);
        return;
    }
    await transitionTo(jiraAs(accountId), run.incidentKey, action.category);
};
