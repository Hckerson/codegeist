import type { ActionOutput, ActionPayload } from "../../shared/actions";
import {
    POSTMORTEM_LINK,
    POSTMORTEM_TITLE_TAKEN,
    POSTMORTEM_VERSION_MESSAGE,
} from "../lib/constants";
import { extractAntibody } from "../lib/fingerprint/extract";
import { getAntibody, saveAntibody } from "../lib/fingerprint/store";
import { postmortemStorage, postmortemTitle } from "../lib/postmortem";
import { buildReplay, linkedTickets } from "../lib/replay/build";
import { issueText } from "../lib/replay/jira-events";
import { narrate } from "../lib/replay/narrate";
import { adfToText } from "../lib/sources/adf";
import { scriptedResolvedAt } from "../lib/staging/seed-script";
import { confluenceAs } from "../lib/sources/confluence";
import {
    createPage,
    findPageByTitle,
    getPageHead,
    getSpaceId,
    updatePage,
    type PublishedPage,
} from "../lib/sources/confluence-write";
import {
    getIssue,
    getRemoteLinks,
    jiraAs,
    SourceError,
} from "../lib/sources/jira";
import type { RemoteLink } from "../lib/sources/jira-schemas";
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
        resolvedAt:
            scriptedResolvedAt(issue) ??
            (issue.fields.resolutiondate
                ? iso(issue.fields.resolutiondate)
                : null),
    });
    await saveAntibody(antibody);
    return antibody;
};

export const linkedPostmortemId = (
    links: readonly RemoteLink[],
): string | null => {
    const globalId = links.find((link) =>
        link.globalId?.startsWith(POSTMORTEM_LINK.globalIdPrefix),
    )?.globalId;
    return globalId?.slice(POSTMORTEM_LINK.globalIdPrefix.length) || null;
};

type PostmortemDraft = { spaceKey: string; title: string; storage: string };

const writePostmortem = async (
    linkedPageId: string | null,
    { spaceKey, title, storage }: PostmortemDraft,
): Promise<PublishedPage> => {
    const confluence = confluenceAs();
    if (linkedPageId) {
        const current = await getPageHead(confluence, linkedPageId);
        return updatePage(confluence, current, {
            title,
            storage,
            versionMessage: POSTMORTEM_VERSION_MESSAGE,
        });
    }
    const spaceId = await getSpaceId(confluence, spaceKey);
    if (await findPageByTitle(confluence, spaceId, title)) {
        throw new SourceError(409, `${title}: ${POSTMORTEM_TITLE_TAKEN}`);
    }
    return createPage(confluence, { spaceId, title, storage });
};

export const saveIncidentPostmortem = async ({
    issueKey,
    spaceKey,
}: ActionPayload<"savePostmortem">): Promise<
    ActionOutput<"savePostmortem">
> => {
    const [replay, antibody, links] = await Promise.all([
        buildReplay(issueKey),
        getAntibody(issueKey),
        getRemoteLinks(jiraAs(), issueKey),
    ]);
    const title = postmortemTitle(replay);
    const page = await writePostmortem(linkedPostmortemId(links), {
        spaceKey,
        title,
        storage: postmortemStorage({
            replay,
            narrative: narrate(replay),
            antibody,
        }),
    });
    await addRemoteLink(jiraAs(), replay.incidentKey, {
        globalId: `${POSTMORTEM_LINK.globalIdPrefix}${page.pageId}`,
        relationship: POSTMORTEM_LINK.relationship,
        url: page.url,
        title,
    });
    return page;
};
