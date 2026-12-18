import { asUser, route } from "@forge/api";
import { z } from "zod";
import {
    TEAMWORK_GRAPH_FANOUT_LIMIT,
    TEAMWORK_GRAPH_OPERATIONS,
    TEAMWORK_GRAPH_PAGE_SIZE,
} from "../constants";

const personSchema = z.object({
    accountId: z.string().min(1),
    name: z.string().nullish(),
});

const workItemSchema = z.object({
    key: z.string().min(1),
    summary: z.string().nullish(),
    webUrl: z.string().nullish(),
    createdAt: z.string().nullish(),
    resolvedAt: z.string().nullish(),
    assignee: personSchema.nullable().catch(null).optional(),
});

const teamSchema = z.object({
    id: z.string().min(1),
    displayName: z.string().nullish(),
});

const envelopeSchema = z.object({
    data: z.record(z.string(), z.unknown()).nullish(),
    errors: z.array(z.unknown()).nullish(),
});

const connectionSchema = z.object({
    edges: z.array(z.object({ node: z.unknown() }).nullable()).nullish(),
});

const tenantSchema = z.object({ cloudId: z.string().min(1) });

export type GraphPerson = z.infer<typeof personSchema>;
export type GraphWorkItem = z.infer<typeof workItemSchema>;
export type GraphTeam = z.infer<typeof teamSchema>;

export type TeamworkGraphRequest = {
    issueId: string;
    pageIds: readonly string[];
    accountIds: readonly string[];
};

export type TeamworkGraphSnapshot = {
    linkedWork: GraphWorkItem[];
    contributors: GraphPerson[];
    teamsByAccount: Record<string, GraphTeam[]>;
};

export const EMPTY_SNAPSHOT: TeamworkGraphSnapshot = {
    linkedWork: [],
    contributors: [],
    teamsByAccount: {},
};

export const nodesOf = <T>(
    envelope: unknown,
    field: string,
    schema: z.ZodType<T>,
): T[] => {
    const parsed = envelopeSchema.safeParse(envelope);
    if (!parsed.success || parsed.data.errors?.length || !parsed.data.data) {
        return [];
    }
    const connection = connectionSchema.safeParse(parsed.data.data[field]);
    if (!connection.success) {
        return [];
    }
    return (connection.data.edges ?? []).flatMap((edge) => {
        const node = schema.safeParse(edge?.node);
        return node.success ? [node.data] : [];
    });
};

export const issueAri = (cloudId: string, issueId: string): string =>
    `ari:cloud:jira:${cloudId}:issue/${issueId}`;

export const pageAri = (cloudId: string, pageId: string): string =>
    `ari:cloud:confluence:${cloudId}:page/${pageId}`;

export const userAri = (accountId: string): string =>
    `ari:cloud:identity::user/${accountId}`;

const PERSON = "... on AtlassianUser { accountId name }";

const LINKED_WORK_QUERY = `query ${TEAMWORK_GRAPH_OPERATIONS.linkedWork}($id: ID!, $first: Int) { jiraWorkItemHierarchy(id: $id, kinds: [LINKED, BLOCKS, BLOCKED_BY], first: $first) { edges { node { ... on JiraWorkItem { key summary webUrl createdAt resolvedAt assignee { ${PERSON} } } } } } }`;

const CONTRIBUTORS_QUERY = `query ${TEAMWORK_GRAPH_OPERATIONS.pageContributors}($id: ID!, $first: Int) { confluencePageContributors(id: $id, first: $first) { edges { node { ${PERSON} } } } }`;

const TEAMS_QUERY = `query ${TEAMWORK_GRAPH_OPERATIONS.userTeams}($userId: ID!, $first: Int) { atlassianUserInTeams(userId: $userId, first: $first) { edges { node { ... on AtlassianTeam { id displayName } } } } }`;

const request = async (
    operation: string,
    query: string,
    variables: Record<string, unknown>,
): Promise<unknown> => {
    const response = await asUser().requestTeamworkGraph(
        query,
        { ...variables, first: TEAMWORK_GRAPH_PAGE_SIZE },
        operation,
    );
    return response.ok ? response.json() : null;
};

const orEmpty = async <T>(work: () => Promise<T[]>): Promise<T[]> => {
    try {
        return await work();
    } catch {
        return [];
    }
};

const currentCloudId = async (): Promise<string | null> => {
    const response = await asUser().requestJira(route`/_edge/tenant_info`);
    if (!response.ok) {
        return null;
    }
    const parsed = tenantSchema.safeParse(await response.json());
    return parsed.success ? parsed.data.cloudId : null;
};

const linkedWorkOf = (cloudId: string, issueId: string) =>
    orEmpty(async () =>
        nodesOf(
            await request(
                TEAMWORK_GRAPH_OPERATIONS.linkedWork,
                LINKED_WORK_QUERY,
                { id: issueAri(cloudId, issueId) },
            ),
            "jiraWorkItemHierarchy",
            workItemSchema,
        ),
    );

const contributorsOf = (cloudId: string, pageId: string) =>
    orEmpty(async () =>
        nodesOf(
            await request(
                TEAMWORK_GRAPH_OPERATIONS.pageContributors,
                CONTRIBUTORS_QUERY,
                { id: pageAri(cloudId, pageId) },
            ),
            "confluencePageContributors",
            personSchema,
        ),
    );

const teamsOf = (accountId: string) =>
    orEmpty(async () =>
        nodesOf(
            await request(TEAMWORK_GRAPH_OPERATIONS.userTeams, TEAMS_QUERY, {
                userId: userAri(accountId),
            }),
            "atlassianUserInTeams",
            teamSchema,
        ),
    );

const uniquePeople = (people: readonly GraphPerson[]): GraphPerson[] => [
    ...new Map(people.map((person) => [person.accountId, person])).values(),
];

export const readTeamworkGraph = async (
    input: TeamworkGraphRequest,
): Promise<TeamworkGraphSnapshot> => {
    try {
        const cloudId = await currentCloudId();
        if (!cloudId) {
            return EMPTY_SNAPSHOT;
        }
        const pageIds = input.pageIds.slice(0, TEAMWORK_GRAPH_FANOUT_LIMIT);
        const accountIds = [...new Set(input.accountIds)].slice(
            0,
            TEAMWORK_GRAPH_FANOUT_LIMIT,
        );
        const [linkedWork, contributors, teams] = await Promise.all([
            linkedWorkOf(cloudId, input.issueId),
            Promise.all(pageIds.map((id) => contributorsOf(cloudId, id))),
            Promise.all(accountIds.map((id) => teamsOf(id))),
        ]);
        return {
            linkedWork,
            contributors: uniquePeople(contributors.flat()),
            teamsByAccount: Object.fromEntries(
                accountIds.map((id, index) => [id, teams[index] ?? []]),
            ),
        };
    } catch {
        return EMPTY_SNAPSHOT;
    }
};
