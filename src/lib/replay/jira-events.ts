import type { Actor, TimelineEvent } from "../../../shared/replay";
import {
    APP_EVENT_ID_PREFIX,
    APP_LINK_FIELD,
    CONFLUENCE_EDITOR_NAME,
    PAGE_VERSION_ID_PREFIX,
    POSTMORTEM_VERSION_MESSAGE,
    RESOLUTION_FIELD,
    SUMMARY_MAX_LENGTH,
    TRACKED_FIELDS,
} from "../constants";
import { parseAmounts, totalsByCurrency } from "../money";
import { adfToText } from "../sources/adf";
import { isSeedVersion, type PageVersion } from "../sources/confluence";
import type {
    ChangelogEntry,
    JiraComment,
    JiraIssue,
    JiraUser,
} from "../sources/jira-schemas";

const actorOf = (user: JiraUser | undefined): Actor | null =>
    user ? { accountId: user.accountId, displayName: user.displayName } : null;

const clip = (text: string): string =>
    text.length > SUMMARY_MAX_LENGTH
        ? `${text.slice(0, SUMMARY_MAX_LENGTH - 1)}…`
        : text;

const iso = (value: string): string => new Date(value).toISOString();

const base = (
    id: string,
    at: string,
    issueKey: string | null,
): Pick<TimelineEvent, "id" | "at" | "issueKey" | "url" | "money"> => ({
    id,
    at: iso(at),
    issueKey,
    url: null,
    money: null,
});

export const issueText = (issue: JiraIssue): string =>
    [issue.fields.summary, adfToText(issue.fields.description)]
        .filter(Boolean)
        .join("\n");

export const openedEvent = (issue: JiraIssue): TimelineEvent => ({
    ...base(`open-${issue.key}`, issue.fields.created, issue.key),
    lane: "jira",
    kind: "created",
    actor: actorOf(issue.fields.reporter ?? undefined),
    summary: clip(`${issue.key} opened: ${issue.fields.summary}`),
});

export const changelogEvents = (
    issueKey: string,
    entries: readonly ChangelogEntry[],
): TimelineEvent[] =>
    entries.flatMap((entry) =>
        entry.items.map((item, index) => {
            const tracked = TRACKED_FIELDS[item.field];
            const resolved =
                item.field === RESOLUTION_FIELD && Boolean(item.toString);
            return {
                ...base(
                    `${item.field === APP_LINK_FIELD ? APP_EVENT_ID_PREFIX : ""}cl-${entry.id}-${index}`,
                    entry.created,
                    issueKey,
                ),
                lane: "jira" as const,
                kind: resolved ? ("resolved" as const) : (tracked ?? "field"),
                actor: actorOf(entry.author ?? undefined),
                summary: clip(
                    `${item.field}: ${item.fromString ?? "—"} → ${item.toString ?? "—"}`,
                ),
            };
        }),
    );

export const resolvedFallback = (
    issue: JiraIssue,
    events: readonly TimelineEvent[],
): TimelineEvent[] =>
    issue.fields.resolutiondate &&
    !events.some((event) => event.kind === "resolved")
        ? [
              {
                  ...base(
                      `resolved-${issue.key}`,
                      issue.fields.resolutiondate,
                      issue.key,
                  ),
                  lane: "jira",
                  kind: "resolved",
                  actor: null,
                  summary: `${issue.key} resolved`,
              },
          ]
        : [];

export const commentEvents = (
    issueKey: string,
    comments: readonly JiraComment[],
): TimelineEvent[] =>
    comments.map((comment) => ({
        ...base(`cm-${comment.id}`, comment.created, issueKey),
        lane: "jira",
        kind: "comment",
        actor: actorOf(comment.author ?? undefined),
        summary: clip(adfToText(comment.body)),
    }));

export const customerTicketEvents = (
    tickets: readonly JiraIssue[],
): TimelineEvent[] =>
    tickets.map((ticket) => {
        const [money] = totalsByCurrency(parseAmounts(issueText(ticket)));
        return {
            ...base(`ct-${ticket.key}`, ticket.fields.created, ticket.key),
            lane: "money",
            kind: money ? "money" : "created",
            actor: actorOf(ticket.fields.reporter ?? undefined),
            summary: clip(`${ticket.key}: ${ticket.fields.summary}`),
            money: money ?? null,
        };
    });

const isAppVersion = (version: PageVersion): boolean =>
    version.number === 1 || version.message === POSTMORTEM_VERSION_MESSAGE;

export const pageVersionEvents = (
    pageTitle: string,
    pageUrl: string | null,
    versions: readonly PageVersion[],
    pageId: string,
): TimelineEvent[] =>
    versions
        .filter((version) => !isSeedVersion(version))
        .map((version) => ({
            ...base(
                `${isAppVersion(version) ? APP_EVENT_ID_PREFIX : ""}${PAGE_VERSION_ID_PREFIX}${pageId}-${version.number}`,
                version.createdAt,
                null,
            ),
            url: pageUrl,
            lane: "confluence",
            kind: "page-version",
            actor: version.authorId
                ? {
                      accountId: version.authorId,
                      displayName: CONFLUENCE_EDITOR_NAME,
                  }
                : null,
            summary: clip(
                `${pageTitle} v${version.number}${version.message ? `: ${version.message}` : ""}`,
            ),
        }));
