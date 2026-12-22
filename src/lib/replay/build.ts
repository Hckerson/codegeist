import type { Replay, TimelineEvent } from "../../../shared/replay";
import { LINKED_TICKET_LIMIT, POSTMORTEM_LINK } from "../constants";
import { exposureOf, parseAmounts } from "../money";
import {
    confluenceAs,
    getPage,
    getPageVersions,
    pageIdFromUrl,
} from "../sources/confluence";
import {
    getAvatars,
    getChangelog,
    getComments,
    getIssue,
    getRemoteLinks,
    jiraAs,
    searchIssues,
} from "../sources/jira";
import type { JiraIssue, RemoteLink } from "../sources/jira-schemas";
import { readTeamworkGraph } from "../sources/teamwork-graph";
import {
    scriptClock,
    scriptedEvents,
    scriptedResolvedAt,
    type ScriptClock,
} from "../staging/seed-script";
import { mergeTimeline, toFrames } from "../timeline/merge";
import { respondersOf } from "../timeline/responders";
import {
    changelogEvents,
    commentEvents,
    customerTicketEvents,
    issueText,
    openedEvent,
    pageVersionEvents,
    resolvedFallback,
} from "./jira-events";
import { namedTimeline } from "./known-names";
import { peopleEvents, withContributorNames } from "./people-events";

const avatarsOf = (events: readonly TimelineEvent[]) =>
    getAvatars(
        jiraAs(),
        events.flatMap((event) => (event.actor ? [event.actor.accountId] : [])),
    ).catch((): Record<string, string> => ({}));

const orEmpty = async <T>(work: Promise<T[]>): Promise<T[]> => {
    try {
        return await work;
    } catch {
        return [];
    }
};

type LinkedPage = { pageId: string; url: string };

const isPostmortemLink = (link: RemoteLink): boolean =>
    link.globalId?.startsWith(POSTMORTEM_LINK.globalIdPrefix) ?? false;

const linkedPages = (links: readonly RemoteLink[]): LinkedPage[] =>
    links.flatMap((link) => {
        if (isPostmortemLink(link)) {
            return [];
        }
        const pageId = pageIdFromUrl(link.object.url);
        return pageId ? [{ pageId, url: link.object.url }] : [];
    });

const runbookEvents = async (
    pages: readonly LinkedPage[],
): Promise<TimelineEvent[]> => {
    const confluence = confluenceAs();
    const perPage = await Promise.all(
        pages.map(({ pageId, url }) =>
            orEmpty(
                Promise.all([
                    getPage(confluence, pageId),
                    getPageVersions(confluence, pageId),
                ]).then(([page, versions]) =>
                    pageVersionEvents(page.title, url, versions, pageId),
                ),
            ),
        ),
    );
    return perPage.flat();
};

export const linkedTickets = (key: string): Promise<JiraIssue[]> =>
    orEmpty(
        searchIssues(
            jiraAs(),
            `issue in linkedIssues("${key}") ORDER BY created ASC`,
            LINKED_TICKET_LIMIT,
        ),
    );

export type IncidentRecord = {
    events: TimelineEvent[];
    pageIds: string[];
};

export const incidentRecord = async (
    issue: JiraIssue,
    tickets: readonly JiraIssue[],
): Promise<IncidentRecord> => {
    const jira = jiraAs();
    const [changelog, comments, links] = await Promise.all([
        orEmpty(getChangelog(jira, issue.key)),
        orEmpty(getComments(jira, issue.key)),
        orEmpty(getRemoteLinks(jira, issue.key)),
    ]);
    const history = changelogEvents(issue.key, changelog);
    const pages = linkedPages(links);
    return {
        events: await namedTimeline([
            [openedEvent(issue)],
            history,
            resolvedFallback(issue, history),
            commentEvents(issue.key, comments),
            customerTicketEvents(tickets),
            await runbookEvents(pages),
        ]),
        pageIds: pages.map((page) => page.pageId),
    };
};

export const incidentEvents = async (
    issue: JiraIssue,
    tickets: readonly JiraIssue[],
): Promise<TimelineEvent[]> => (await incidentRecord(issue, tickets)).events;

const withTeamworkGraph = async (
    issue: JiraIssue,
    tickets: readonly JiraIssue[],
    record: IncidentRecord,
    clock: ScriptClock,
): Promise<TimelineEvent[]> => {
    const snapshot = await readTeamworkGraph({
        issueId: issue.id,
        pageIds: record.pageIds,
        accountIds: respondersOf(record.events).map((r) => r.accountId),
    });
    const named = withContributorNames(record.events, snapshot.contributors);
    const ticketKeys = new Set(tickets.map((ticket) => ticket.key));
    const origin = Date.parse(named[0]?.at ?? issue.fields.created);
    const people = peopleEvents(
        {
            ...snapshot,
            linkedWork: snapshot.linkedWork.filter(
                (item) => !ticketKeys.has(item.key),
            ),
        },
        respondersOf(named),
    )
        .map((event) =>
            event.kind === "joined" ? event : { ...event, at: clock(event.at) },
        )
        .filter((event) => Date.parse(event.at) >= origin);
    return mergeTimeline([named, people]);
};

export const buildReplay = async (issueKey: string): Promise<Replay> => {
    const issue = await getIssue(jiraAs(), issueKey);
    const tickets = await linkedTickets(issue.key);
    const record = await incidentRecord(issue, tickets);
    const events = await withTeamworkGraph(
        issue,
        tickets,
        { ...record, events: scriptedEvents(issue, record.events) },
        scriptClock(issue, record.events),
    );
    const startedAt =
        events[0]?.at ?? new Date(issue.fields.created).toISOString();
    const resolvedAt =
        scriptedResolvedAt(issue) ??
        (issue.fields.resolutiondate
            ? new Date(issue.fields.resolutiondate).toISOString()
            : null);
    const amounts = [issue, ...tickets].flatMap((item) =>
        parseAmounts(issueText(item)),
    );
    const avatars = await avatarsOf(events);

    return {
        incidentKey: issue.key,
        title: issue.fields.summary,
        startedAt,
        resolvedAt,
        status: issue.fields.status ?? null,
        frames: toFrames(events),
        exposure: exposureOf(
            amounts,
            startedAt,
            resolvedAt ?? new Date().toISOString(),
        ),
        responders: respondersOf(events),
        avatars,
    };
};
