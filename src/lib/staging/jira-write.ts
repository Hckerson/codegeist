import { route, type Route } from "@forge/api";
import { z } from "zod";
import { ISSUE_LINK_TYPE } from "../constants";
import { getComments, jiraAs, SourceError } from "../sources/jira";
import { adfToText } from "../sources/adf";

export type Jira = ReturnType<typeof jiraAs>;

const JSON_HEADERS = {
    Accept: "application/json",
    "Content-Type": "application/json",
};

export const send = async <T>(
    jira: Jira,
    path: Route,
    schema: z.ZodType<T>,
    method = "GET",
    body?: unknown,
): Promise<T> => {
    const response = await jira.requestJira(path, {
        method,
        headers: JSON_HEADERS,
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    if (!response.ok) {
        throw new SourceError(response.status, response.statusText);
    }
    const text = await response.text();
    return schema.parse(text ? JSON.parse(text) : null);
};

export const adfDoc = (text: string) => ({
    type: "doc",
    version: 1,
    content: text
        .split("\n")
        .filter((line) => line.trim())
        .map((line) => ({
            type: "paragraph",
            content: [{ type: "text", text: line }],
        })),
});

export type NewIssue = {
    projectKey: string;
    issueTypeId: string;
    summary: string;
    text: string;
    labels: readonly string[];
    component: string | null;
};

export const createIssue = async (
    jira: Jira,
    issue: NewIssue,
): Promise<string> => {
    const created = await send(
        jira,
        route`/rest/api/3/issue`,
        z.object({ key: z.string() }),
        "POST",
        {
            fields: {
                project: { key: issue.projectKey },
                issuetype: { id: issue.issueTypeId },
                summary: issue.summary,
                description: adfDoc(issue.text),
                labels: [...issue.labels],
                ...(issue.component
                    ? { components: [{ name: issue.component }] }
                    : {}),
            },
        },
    );
    return created.key;
};

export const linkIssues = (jira: Jira, from: string, to: string) =>
    send(jira, route`/rest/api/3/issueLink`, z.unknown(), "POST", {
        type: { name: ISSUE_LINK_TYPE },
        inwardIssue: { key: from },
        outwardIssue: { key: to },
    });

export const addComment = async (
    jira: Jira,
    key: string,
    text: string,
): Promise<void> => {
    const existing = await getComments(jira, key);
    if (existing.some((comment) => adfToText(comment.body) === text.trim())) {
        return;
    }
    await send(
        jira,
        route`/rest/api/3/issue/${key}/comment`,
        z.unknown(),
        "POST",
        { body: adfDoc(text) },
    );
};
