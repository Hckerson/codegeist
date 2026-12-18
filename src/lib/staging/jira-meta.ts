import { route } from "@forge/api";
import { z } from "zod";
import {
    HUMAN_ACCOUNT_TYPE,
    PREFERRED_ISSUE_TYPES,
    STAGING_USER_SEARCH_LIMIT,
} from "../constants";
import { SourceError } from "../sources/jira";
import { send, type Jira } from "./jira-write";

const issueTypesSchema = z.object({
    issueTypes: z
        .array(
            z.object({
                id: z.string(),
                name: z.string(),
                subtask: z.boolean().default(false),
            }),
        )
        .optional(),
    values: z
        .array(
            z.object({
                id: z.string(),
                name: z.string(),
                subtask: z.boolean().default(false),
            }),
        )
        .optional(),
});

export const issueTypeId = async (
    jira: Jira,
    projectKey: string,
): Promise<string> => {
    const page = await send(
        jira,
        route`/rest/api/3/issue/createmeta/${projectKey}/issuetypes`,
        issueTypesSchema,
    );
    const types = (page.issueTypes ?? page.values ?? []).filter(
        (type) => !type.subtask,
    );
    const preferred = PREFERRED_ISSUE_TYPES.map((name) =>
        types.find((type) => type.name === name),
    ).find(Boolean);
    const chosen = preferred ?? types[0];
    if (!chosen) {
        throw new SourceError(404, projectKey);
    }
    return chosen.id;
};

const componentsSchema = z.array(z.object({ name: z.string() }));

export const ensureComponent = async (
    jira: Jira,
    projectKey: string,
    name: string,
): Promise<string | null> => {
    try {
        const existing = await send(
            jira,
            route`/rest/api/3/project/${projectKey}/components`,
            componentsSchema,
        );
        if (!existing.some((component) => component.name === name)) {
            await send(
                jira,
                route`/rest/api/3/component`,
                z.unknown(),
                "POST",
                {
                    name,
                    project: projectKey,
                },
            );
        }
        return name;
    } catch {
        return null;
    }
};

const transitionsSchema = z.object({
    transitions: z.array(
        z.object({
            id: z.string(),
            to: z.object({
                statusCategory: z.object({ key: z.string() }),
            }),
        }),
    ),
});

export const transitionTo = async (
    jira: Jira,
    key: string,
    category: string,
): Promise<boolean> => {
    const { transitions } = await send(
        jira,
        route`/rest/api/3/issue/${key}/transitions`,
        transitionsSchema,
    );
    const target = transitions.find(
        (transition) => transition.to.statusCategory.key === category,
    );
    if (!target) {
        return false;
    }
    await send(
        jira,
        route`/rest/api/3/issue/${key}/transitions`,
        z.unknown(),
        "POST",
        { transition: { id: target.id } },
    );
    return true;
};

const usersSchema = z.array(
    z.object({
        accountId: z.string(),
        accountType: z.string().default(""),
        active: z.boolean().default(true),
    }),
);

export const assignableAccounts = async (
    jira: Jira,
    projectKey: string,
): Promise<string[]> => {
    const users = await send(
        jira,
        route`/rest/api/3/user/assignable/search?project=${projectKey}&maxResults=${STAGING_USER_SEARCH_LIMIT}`,
        usersSchema,
    );
    return users
        .filter(
            (user) => user.active && user.accountType === HUMAN_ACCOUNT_TYPE,
        )
        .map((user) => user.accountId);
};
