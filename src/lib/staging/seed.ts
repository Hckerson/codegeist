import type { ActionOutput } from "../../../shared/actions";
import {
    INCIDENT_LABEL,
    MS_PER_MINUTE,
    RUNBOOK_LINK_PREFIX,
    RUNBOOK_TITLE_PREFIX,
    SEED_LABEL_PREFIX,
    STATUS_CATEGORIES,
} from "../constants";
import { extractAntibody } from "../fingerprint/extract";
import { saveAntibody } from "../fingerprint/store";
import { createRunbookPage } from "../sources/confluence-write";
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

type Seeded = { incidentKey: string; pageId: string | null };

const attachRunbook = async (
    seed: SeedIncident,
    incidentKey: string,
    spaceKey: string,
    accountId: string,
): Promise<string | null> => {
    const body = SEED_RUNBOOKS[seed.id];
    if (!body) {
        return null;
    }
    try {
        const page = await createRunbookPage(
            spaceKey,
            `${RUNBOOK_TITLE_PREFIX}${seed.title}`,
            body,
            accountId,
        );
        await addRemoteLink(jiraAs(accountId), incidentKey, {
            globalId: `${RUNBOOK_LINK_PREFIX}${page.pageId}`,
            url: page.url,
            title: `${RUNBOOK_TITLE_PREFIX}${seed.title}`,
        });
        return page.pageId;
    } catch {
        return null;
    }
};

const createIncident = async (
    seed: SeedIncident,
    { projectKey, typeId, actors, spaceKey }: SeedContext,
    label: string,
): Promise<Seeded> => {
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
    const pageId = spaceKey
        ? await attachRunbook(seed, incidentKey, spaceKey, actorAt(actors, 0))
        : null;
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
    return { incidentKey, pageId };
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
    const { incidentKey, pageId } = existing
        ? { incidentKey: existing.key, pageId: null }
        : await createIncident(seed, context, label);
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
    return { incidentKey, pageId };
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
    };
};
