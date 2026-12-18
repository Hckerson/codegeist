import type { ActionOutput, ActionPayload } from "../../shared/actions";
import { POSTMORTEM_LINK } from "../lib/constants";
import { extractAntibody } from "../lib/fingerprint/extract";
import { getAntibody, saveAntibody } from "../lib/fingerprint/store";
import { postmortemStorage, postmortemTitle } from "../lib/postmortem";
import { buildReplay, linkedTickets } from "../lib/replay/build";
import { issueText } from "../lib/replay/jira-events";
import { narrate } from "../lib/replay/narrate";
import { adfToText } from "../lib/sources/adf";
import { confluenceAs } from "../lib/sources/confluence";
import { getSpaceId, upsertPage } from "../lib/sources/confluence-write";
import { getIssue, jiraAs } from "../lib/sources/jira";
import { addRemoteLink } from "../lib/sources/jira-remote-link";

const iso = (value: string): string => new Date(value).toISOString();

export const saveIncidentAntibody = async ({
    issueKey,
    rootCauseStep,
    firstChecks,
}: ActionPayload<"saveAntibody">): Promise<ActionOutput<"saveAntibody">> => {
    const [issue, tickets, existing] = await Promise.all([
        getIssue(jiraAs(), issueKey),
        linkedTickets(issueKey),
        getAntibody(issueKey),
    ]);
    const antibody = extractAntibody({
        id: existing?.id ?? crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        incidentKey: issue.key,
        title: issue.fields.summary,
        component: issue.fields.components[0]?.name ?? null,
        texts: [adfToText(issue.fields.description), ...tickets.map(issueText)],
        rootCauseStep,
        firstChecks,
        startedAt: iso(issue.fields.created),
        resolvedAt: issue.fields.resolutiondate
            ? iso(issue.fields.resolutiondate)
            : null,
    });
    await saveAntibody(antibody);
    return antibody;
};

export const saveIncidentPostmortem = async ({
    issueKey,
    spaceKey,
}: ActionPayload<"savePostmortem">): Promise<
    ActionOutput<"savePostmortem">
> => {
    const confluence = confluenceAs();
    const [replay, antibody, spaceId] = await Promise.all([
        buildReplay(issueKey),
        getAntibody(issueKey),
        getSpaceId(confluence, spaceKey),
    ]);
    const title = postmortemTitle(replay);
    const page = await upsertPage(confluence, {
        spaceId,
        title,
        storage: postmortemStorage({
            replay,
            narrative: narrate(replay),
            antibody,
        }),
    });
    await addRemoteLink(jiraAs(), replay.incidentKey, {
        globalId: `${POSTMORTEM_LINK.globalIdPrefix}${page.pageId}`,
        url: page.url,
        title,
    });
    return page;
};
