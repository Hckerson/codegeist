import { beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { EMPTY_SNAPSHOT, nodesOf, readTeamworkGraph } from "./teamwork-graph";

const forge = vi.hoisted(() => ({
    requestTeamworkGraph: vi.fn(),
    requestJira: vi.fn(),
}));

vi.mock("@forge/api", () => ({
    asUser: () => forge,
    route: (strings: TemplateStringsArray, ...values: unknown[]) =>
        strings.reduce(
            (path, part, index) => `${path}${part}${values[index] ?? ""}`,
            "",
        ),
}));


const json = (body: unknown, ok = true) => ({
    ok,
    status: ok ? 200 : 500,
    json: () => Promise.resolve(body),
});

const person = z.object({ accountId: z.string() });

const graphReply = (field: string, nodes: unknown[]) =>
    json({ data: { [field]: { edges: nodes.map((node) => ({ node })) } } });

describe("nodesOf", () => {
    it("reads valid nodes and skips null or malformed ones", () => {
        const envelope = {
            data: {
                confluencePageContributors: {
                    edges: [
                        { node: { accountId: "a1" } },
                        { node: null },
                        null,
                        { node: { name: "no id" } },
                    ],
                },
            },
        };
        expect(nodesOf(envelope, "confluencePageContributors", person)).toEqual(
            [{ accountId: "a1" }],
        );
    });

    it("degrades to empty when HTTP 200 carries GraphQL errors", () => {
        const envelope = {
            data: { field: { edges: [{ node: { accountId: "a1" } }] } },
            errors: [{ message: "DataFetchingException" }],
        };
        expect(nodesOf(envelope, "field", person)).toEqual([]);
    });

    it("degrades to empty on null data, a missing field or junk", () => {
        expect(nodesOf({ data: null }, "field", person)).toEqual([]);
        expect(nodesOf({ data: {} }, "field", person)).toEqual([]);
        expect(nodesOf("not json", "field", person)).toEqual([]);
        expect(nodesOf(null, "field", person)).toEqual([]);
    });
});

describe("readTeamworkGraph", () => {
    beforeEach(() => {
        forge.requestTeamworkGraph.mockReset();
        forge.requestJira.mockReset();
    });

    const input = { issueId: "10001", pageIds: ["55"], accountIds: ["a1"] };

    it("collects linked work, contributors and teams with curated queries", async () => {
        forge.requestJira.mockResolvedValue(json({ cloudId: "cloud-1" }));
        forge.requestTeamworkGraph.mockImplementation(
            (query: string, variables: { id?: string; userId?: string }) => {
                if (query.includes("jiraWorkItemHierarchy")) {
                    expect(variables.id).toBe(
                        "ari:cloud:jira:cloud-1:issue/10001",
                    );
                    return Promise.resolve(
                        graphReply("jiraWorkItemHierarchy", [
                            { key: "PAY-9", createdAt: "2026-12-18T14:05:00Z" },
                        ]),
                    );
                }
                if (query.includes("confluencePageContributors")) {
                    expect(variables.id).toBe(
                        "ari:cloud:confluence:cloud-1:page/55",
                    );
                    return Promise.resolve(
                        graphReply("confluencePageContributors", [
                            { accountId: "a2", name: "Bola" },
                        ]),
                    );
                }
                expect(variables.userId).toBe("ari:cloud:identity::user/a1");
                return Promise.resolve(
                    graphReply("atlassianUserInTeams", [
                        { id: "t1", displayName: "Payments Core" },
                    ]),
                );
            },
        );

        const snapshot = await readTeamworkGraph(input);

        expect(snapshot.linkedWork.map((item) => item.key)).toEqual(["PAY-9"]);
        expect(snapshot.contributors).toEqual([
            { accountId: "a2", name: "Bola" },
        ]);
        expect(snapshot.teamsByAccount).toEqual({
            a1: [{ id: "t1", displayName: "Payments Core" }],
        });
        const operations = forge.requestTeamworkGraph.mock.calls.map(
            (call) => call[2] as string,
        );
        for (const name of operations) {
            expect(name).toMatch(/^blackbox_[A-Za-z]{4,}$/);
        }
    });

    it("returns an empty snapshot when the cloud id cannot be read", async () => {
        forge.requestJira.mockResolvedValue(json({}, false));
        expect(await readTeamworkGraph(input)).toEqual(EMPTY_SNAPSHOT);
        expect(forge.requestTeamworkGraph).not.toHaveBeenCalled();
    });

    it("keeps working parts when one query throws or fails", async () => {
        forge.requestJira.mockResolvedValue(json({ cloudId: "cloud-1" }));
        forge.requestTeamworkGraph.mockImplementation((query: string) =>
            query.includes("jiraWorkItemHierarchy")
                ? Promise.reject(new Error("rate limited"))
                : query.includes("confluencePageContributors")
                  ? Promise.resolve(json({}, false))
                  : Promise.resolve(
                        json({ data: null, errors: [{ message: "x" }] }),
                    ),
        );
        expect(await readTeamworkGraph(input)).toEqual({
            linkedWork: [],
            contributors: [],
            teamsByAccount: { a1: [] },
        });
    });

    it("never throws when the Jira call itself rejects", async () => {
        forge.requestJira.mockRejectedValue(new Error("network"));
        expect(await readTeamworkGraph(input)).toEqual(EMPTY_SNAPSHOT);
    });
});
