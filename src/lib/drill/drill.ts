import { kvs } from "@forge/kvs";
import { z } from "zod";
import type { ActionOutput } from "../../../shared/actions";
import type { ResponseMetrics } from "../../../shared/drill";
import {
    DRILL_KEY_PREFIX,
    DRILL_LABEL,
    DRILL_NOT_FOUND,
    DRILL_SUMMARY_PREFIX,
} from "../constants";
import { exposureOf, parseAmounts } from "../money";
import { incidentEvents, linkedTickets } from "../replay/build";
import { issueText } from "../replay/jira-events";
import { adfToText } from "../sources/adf";
import { getIssue, jiraAs, SourceError } from "../sources/jira";
import type { JiraIssue } from "../sources/jira-schemas";
import { issueTypeId } from "../staging/jira-meta";
import { createIssue } from "../staging/jira-write";
import { scriptedEvents, scriptedResolvedAt } from "../staging/seed-script";
import {
    actorAt,
    getRun,
    pushStep,
    saveRun,
    stagingActors,
    type StagingRun,
} from "../staging/run";
import { drillOffsets } from "../staging/schedule";
import { responseMetrics, scoreDrill } from "./score";

const drillRecordSchema = z.object({
    drillKey: z.string(),
    originalKey: z.string(),
    runId: z.string(),
    startedAt: z.iso.datetime({ offset: true }),
});

const recordKey = (drillKey: string): string =>
    `${DRILL_KEY_PREFIX}${drillKey}`;

const projectOf = (issueKey: string): string =>
    issueKey.slice(0, issueKey.lastIndexOf("-"));

const iso = (value: string): string => new Date(value).toISOString();

export const drillSteps = (
    original: JiraIssue,
    tickets: readonly JiraIssue[],
    actors: readonly string[],
): StagingRun["steps"] => {
    const ordered = [...tickets].sort(
        (a, b) => Date.parse(a.fields.created) - Date.parse(b.fields.created),
    );
    const offsets = drillOffsets(
        original.fields.created,
        ordered.map((ticket) => ticket.fields.created),
    );
    return ordered.map((ticket, index) => {
        const reporter = ticket.fields.reporter?.accountId;
        return {
            atSeconds: offsets[index] ?? 0,
            accountId:
                reporter && actors.includes(reporter)
                    ? reporter
                    : actorAt(actors, index + 1),
            action: {
                kind: "ticket" as const,
                summary: ticket.fields.summary,
                text: adfToText(ticket.fields.description),
            },
        };
    });
};

export const beginDrill = async (
    incidentKey: string,
    invokerId: string | null,
): Promise<ActionOutput<"startDrill">> => {
    const jira = jiraAs();
    const projectKey = projectOf(incidentKey);
    const [original, tickets, actors, typeId] = await Promise.all([
        getIssue(jira, incidentKey),
        linkedTickets(incidentKey),
        stagingActors(projectKey, invokerId),
        issueTypeId(jira, projectKey),
    ]);
    const component = original.fields.components[0]?.name ?? null;
    const drillKey = await createIssue(jira, {
        projectKey,
        issueTypeId: typeId,
        summary: `${DRILL_SUMMARY_PREFIX}${original.fields.summary}`,
        text: adfToText(original.fields.description),
        labels: [DRILL_LABEL],
        component,
    });
    const run: StagingRun = {
        runId: crypto.randomUUID(),
        mode: "drill",
        incidentKey: drillKey,
        projectKey,
        issueTypeId: typeId,
        component,
        startedAt: new Date().toISOString(),
        steps: drillSteps(original, tickets, actors),
    };
    await saveRun(run);
    await kvs.set(recordKey(drillKey), {
        drillKey,
        originalKey: incidentKey,
        runId: run.runId,
        startedAt: run.startedAt,
    });
    await pushStep(run, 0, Date.now());
    return { drillKey, startedAt: run.startedAt };
};

const metricsOf = async (issue: JiraIssue): Promise<ResponseMetrics> => {
    const tickets = await linkedTickets(issue.key);
    const events = scriptedEvents(issue, await incidentEvents(issue, tickets));
    const startedAt = iso(issue.fields.created);
    const endedAt =
        scriptedResolvedAt(issue) ??
        (issue.fields.resolutiondate
            ? iso(issue.fields.resolutiondate)
            : new Date().toISOString());
    const [exposure] = exposureOf(
        [issue, ...tickets].flatMap((item) => parseAmounts(issueText(item))),
        startedAt,
        endedAt,
    );
    return responseMetrics(events, startedAt, exposure ?? null);
};

export const drillStatus = async (
    drillKey: string,
): Promise<ActionOutput<"getDrill">> => {
    const record = drillRecordSchema.safeParse(
        await kvs.get(recordKey(drillKey)),
    );
    if (!record.success) {
        throw new SourceError(404, DRILL_NOT_FOUND);
    }
    const jira = jiraAs();
    const [drill, run, arrived] = await Promise.all([
        getIssue(jira, drillKey),
        getRun(record.data.runId),
        linkedTickets(drillKey),
    ]);
    const progress = {
        stepCount: Math.max(run?.steps.length ?? 0, 1),
        ticketsArrived: arrived.length,
    };
    if (!drill.fields.resolutiondate) {
        return { drillKey, status: "running", score: null, ...progress };
    }
    const original = await getIssue(jira, record.data.originalKey);
    const [originalMetrics, drillMetrics] = await Promise.all([
        metricsOf(original),
        metricsOf(drill),
    ]);
    return {
        drillKey,
        status: "done",
        score: scoreDrill(originalMetrics, drillMetrics),
        ...progress,
    };
};
