import type { ActionOutput } from "../../../shared/actions";
import {
    INCIDENT_LABEL,
    MS_PER_MINUTE,
    RUNBOOK_LINK,
    RUNBOOK_LINK_PREFIX,
    RUNBOOK_TITLE_PREFIX,
    SEED_LABEL_PREFIX,
    STATUS_CATEGORIES,
} from "../constants";
import { extractAntibody } from "../fingerprint/extract";
import { saveAntibody } from "../fingerprint/store";
import { createRunbookPage } from "../sources/runbook-page";
import { getIssue, jiraAs, searchIssues } from "../sources/jira";
import { addRemoteLink } from "../sources/jira-remote-link";
import { ensureComponent, issueTypeId, transitionTo } from "./jira-meta";
import { addComment, createIssue, linkIssues } from "./jira-write";
import { actorAt, stagingActors } from "./run";
import { SEED_INCIDENTS, type SeedIncident } from "./seed-data";
import { SEED_RUNBOOKS } from "./seed-runbooks";

type SeedContext = {
    projectKey: string;
    typeId: string;
    actors: readonly string[];
    spaceKey: string | null;
};

type Runbook = { pageId: string | null; error: string | null };

type Seeded = Runbook & { incidentKey: string };

const NO_RUNBOOK: Runbook = { pageId: null, error: null };

const reasonOf = (label: string, error: unknown): string =>
    `${label}: ${error instanceof Error ? error.message : String(error)}`;

const attachRunbook = async (
    seed: SeedIncident,
    incidentKey: string,
    spaceKey: string,
): Promise<Runbook> => {
    const body = SEED_RUNBOOKS[seed.id];
    if (!body) {
        return NO_RUNBOOK;
    }
    const title = `${RUNBOOK_TITLE_PREFIX}${seed.title}`;
    const page = await createRunbookPage(spaceKey, title, body).catch(
        (error: unknown) => reasonOf(`${incidentKey} (${seed.id})`, error),
    );
    if (typeof page === "string") {
        return { pageId: null, error: page };
    }
    try {
        await addRemoteLink(jiraAs(), incidentKey, {
            globalId: `${RUNBOOK_LINK_PREFIX}${page.pageId}`,
            url: page.url,
            title,
            relationship: RUNBOOK_LINK.relationship,
        });
        return { pageId: page.pageId, error: null };
    } catch (error) {
        return {
            pageId: page.pageId,
            error: reasonOf(`${incidentKey} (${seed.id})`, error),
        };
    }
};

const createIncident = async (
    seed: SeedIncident,
    { projectKey, typeId, actors }: SeedContext,
    label: string,
): Promise<string> => {
    const lead = jiraAs(actorAt(actors, 0));
    const component = await ensureComponent(lead, projectKey, seed.component);
    const incidentKey = await createIssue(lead, {
        projectKey,
        issueTypeId: typeId,
        summary: seed.title,
        text: seed.description,
        labels: [INCIDENT_LABEL, label],
        component,
    });
    await Promise.all(
        seed.tickets.map(async (ticket, index) => {
            const jira = jiraAs(actorAt(actors, index + 1));
            const ticketKey = await createIssue(jira, {
                projectKey,
                issueTypeId: typeId,
                summary: ticket.summary,
                text: ticket.text,
                labels: [],
                component,
            });
            await linkIssues(jira, ticketKey, incidentKey);
        }),
    );
    await transitionTo(lead, incidentKey, STATUS_CATEGORIES.inProgress);
    for (const [index, comment] of seed.comments.entries()) {
        await addComment(jiraAs(actorAt(actors, index)), incidentKey, comment);
    }
    await transitionTo(lead, incidentKey, STATUS_CATEGORIES.done);
    return incidentKey;
};

const seedOne = async (
    seed: SeedIncident,
    context: SeedContext,
): Promise<Seeded> => {
    const label = `${SEED_LABEL_PREFIX}${seed.id}`;
    const [existing] = await searchIssues(
        jiraAs(),
        `project = "${context.projectKey}" AND labels = "${label}"`,
        1,
    );
    const incidentKey =
        existing?.key ?? (await createIncident(seed, context, label));
    const runbook = context.spaceKey
        ? await attachRunbook(seed, incidentKey, context.spaceKey)
        : NO_RUNBOOK;
    const issue = await getIssue(jiraAs(), incidentKey);
    const startedAt = new Date(issue.fields.created).toISOString();
    await saveAntibody(
        extractAntibody({
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            incidentKey,
            title: seed.title,
            component: seed.component,
            texts: [
                seed.description,
                ...seed.tickets.map(
                    (ticket) => `${ticket.summary}\n${ticket.text}`,
                ),
                ...seed.comments,
            ],
            rootCauseStep: seed.rootCauseStep,
            firstChecks: seed.firstChecks,
            startedAt,
            resolvedAt: new Date(
                Date.parse(startedAt) + seed.fixMinutes * MS_PER_MINUTE,
            ).toISOString(),
        }),
    );
    return { incidentKey, ...runbook };
};

export const seedPastIncidents = async (
    projectKey: string,
    invokerId: string | null,
    spaceKey: string | null = null,
): Promise<ActionOutput<"seedWorkspace">> => {
    const actors = await stagingActors(projectKey, invokerId);
    const typeId = await issueTypeId(jiraAs(), projectKey);
    const seeded = await Promise.all(
        SEED_INCIDENTS.map((seed) =>
            seedOne(seed, { projectKey, typeId, actors, spaceKey }),
        ),
    );
    return {
        incidentKeys: seeded.map((item) => item.incidentKey),
        pageIds: seeded.flatMap((item) => (item.pageId ? [item.pageId] : [])),
        antibodyCount: seeded.length,
        pageErrors: seeded.flatMap((item) => (item.error ? [item.error] : [])),
    };
};
