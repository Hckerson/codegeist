import { asUser, route } from "@forge/api";
import type { z } from "zod";
import {
    AVATAR_SIZE,
    JIRA_PAGE_SIZE,
    JIRA_SEARCH_FIELDS,
    JIRA_STEPS,
} from "../constants";
import {
    changelogPageSchema,
    commentPageSchema,
    issueSchema,
    remoteLinksSchema,
    searchPageSchema,
    userAvatarsPageSchema,
    type ChangelogEntry,
    type JiraComment,
    type JiraIssue,
    type RemoteLink,
} from "./jira-schemas";

export class SourceError extends Error {
    readonly status: number;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
    }
}

type Jira = ReturnType<typeof asUser>;

export const jiraAs = (accountId?: string): Jira => asUser(accountId);

const readJson = async <T>(
    response: Awaited<ReturnType<Jira["requestJira"]>>,
    schema: z.ZodType<T>,
    step: string,
): Promise<T> => {
    if (!response.ok) {
        throw new SourceError(
            response.status,
            `${step}: ${response.statusText || response.status}`,
        );
    }
    return schema.parse(await response.json());
};

export const getIssue = async (jira: Jira, key: string): Promise<JiraIssue> =>
    readJson(
        await jira.requestJira(
            route`/rest/api/3/issue/${key}?fields=${JIRA_SEARCH_FIELDS}`,
        ),
        issueSchema,
        JIRA_STEPS.getIssue,
    );

export const getChangelog = async (
    jira: Jira,
    key: string,
): Promise<ChangelogEntry[]> => {
    const entries: ChangelogEntry[] = [];
    for (let startAt = 0; ; startAt += JIRA_PAGE_SIZE) {
        const page = await readJson(
            await jira.requestJira(
                route`/rest/api/3/issue/${key}/changelog?startAt=${startAt}&maxResults=${JIRA_PAGE_SIZE}`,
            ),
            changelogPageSchema,
            JIRA_STEPS.getChangelog,
        );
        entries.push(...page.values);
        if (page.isLast ?? startAt + page.values.length >= page.total) {
            return entries;
        }
    }
};

export const getComments = async (
    jira: Jira,
    key: string,
): Promise<JiraComment[]> => {
    const comments: JiraComment[] = [];
    for (let startAt = 0; ; startAt += JIRA_PAGE_SIZE) {
        const page = await readJson(
            await jira.requestJira(
                route`/rest/api/3/issue/${key}/comment?startAt=${startAt}&maxResults=${JIRA_PAGE_SIZE}&orderBy=created`,
            ),
            commentPageSchema,
            JIRA_STEPS.getComments,
        );
        comments.push(...page.comments);
        if (startAt + page.comments.length >= page.total) {
            return comments;
        }
    }
};

export const searchIssues = async (
    jira: Jira,
    jql: string,
    limit: number,
): Promise<JiraIssue[]> => {
    const page = await readJson(
        await jira.requestJira(route`/rest/api/3/search/jql`, {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                jql,
                maxResults: limit,
                fields: JIRA_SEARCH_FIELDS.split(","),
            }),
        }),
        searchPageSchema,
        JIRA_STEPS.searchIssues,
    );
    return page.issues;
};

export const getRemoteLinks = async (
    jira: Jira,
    key: string,
): Promise<RemoteLink[]> =>
    readJson(
        await jira.requestJira(route`/rest/api/3/issue/${key}/remotelink`),
        remoteLinksSchema,
        JIRA_STEPS.getRemoteLinks,
    );

const getUsers = async (jira: Jira, accountIds: readonly string[]) => {
    const ids = [...new Set(accountIds)].slice(0, JIRA_PAGE_SIZE);
    if (ids.length === 0) {
        return [];
    }
    const query = new URLSearchParams([
        ["maxResults", String(ids.length)],
        ...ids.map((id): [string, string] => ["accountId", id]),
    ]);
    const page = await readJson(
        await jira.requestJira(route`/rest/api/3/user/bulk?${query}`),
        userAvatarsPageSchema,
        JIRA_STEPS.getUsers,
    );
    return page.values;
};

export const getAvatars = async (
    jira: Jira,
    accountIds: readonly string[],
): Promise<Record<string, string>> =>
    Object.fromEntries(
        (await getUsers(jira, accountIds)).flatMap(
            ({ accountId, avatarUrls }) => {
                const url = avatarUrls?.[AVATAR_SIZE];
                return url ? [[accountId, url]] : [];
            },
        ),
    );

export const getUserNames = async (
    jira: Jira,
    accountIds: readonly string[],
): Promise<Record<string, string>> =>
    Object.fromEntries(
        (await getUsers(jira, accountIds)).flatMap(
            ({ accountId, displayName }) =>
                displayName ? [[accountId, displayName]] : [],
        ),
    );
