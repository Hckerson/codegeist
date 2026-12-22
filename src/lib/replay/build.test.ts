import { beforeEach, describe, expect, it, vi } from "vitest";
import { EMPTY_SNAPSHOT } from "../sources/teamwork-graph";
import type { JiraIssue, RemoteLink } from "../sources/jira-schemas";
import { POSTMORTEM_LINK } from "../constants";
import { buildReplay } from "./build";

const calls = vi.hoisted(() => ({
    getIssue: vi.fn(),
    searchIssues: vi.fn(),
    getRemoteLinks: vi.fn(),
    getAvatars: vi.fn(),
    getUserNames: vi.fn(),
    getPage: vi.fn(),
    getPageVersions: vi.fn(),
    readTeamworkGraph: vi.fn(),
}));

vi.mock("../sources/jira", () => ({
    jiraAs: () => ({}),
    getIssue: calls.getIssue,
    searchIssues: calls.searchIssues,
    getChangelog: () => Promise.resolve([]),
    getComments: () => Promise.resolve([]),
    getRemoteLinks: calls.getRemoteLinks,
    getAvatars: calls.getAvatars,
    getUserNames: calls.getUserNames,
}));

vi.mock("../sources/confluence", async (actual) => ({
    ...(await actual<typeof import("../sources/confluence")>()),
    confluenceAs: () => ({}),
    getPage: calls.getPage,
    getPageVersions: calls.getPageVersions,
}));

vi.mock("../sources/teamwork-graph", async (actual) => ({
    ...(await actual<typeof import("../sources/teamwork-graph")>()),
    readTeamworkGraph: calls.readTeamworkGraph,
}));

const CREATED = "2026-12-18T14:00:00.000+0000";

const incident: JiraIssue = {
    id: "10042",
    key: "KAN-20",
    fields: {
        summary: "Charged twice",
        created: CREATED,
        components: [],
        labels: [],
    },
};

const ticket: JiraIssue = {
    id: "10050",
    key: "KAN-21",
    fields: {
        summary: "Customer double charge",
        created: CREATED,
        components: [],
        labels: [],
    },
};

const link = (id: number, url: string, globalId?: string): RemoteLink => ({
    id,
    ...(globalId ? { globalId } : {}),
    object: { url, title: "" },
});

const RUNBOOK = "https://acme.atlassian.net/wiki/spaces/OPS/pages/11/Runbook";
const POSTMORTEM =
    "https://acme.atlassian.net/wiki/spaces/OPS/pages/22/Postmortem";

beforeEach(() => {
    vi.clearAllMocks();
    calls.getIssue.mockResolvedValue(incident);
    calls.searchIssues.mockResolvedValue([]);
    calls.getRemoteLinks.mockResolvedValue([]);
    calls.getAvatars.mockResolvedValue({});
    calls.getUserNames.mockResolvedValue({});
    calls.getPage.mockResolvedValue({ id: "11", title: "Runbook" });
    calls.getPageVersions.mockResolvedValue([]);
    calls.readTeamworkGraph.mockResolvedValue(EMPTY_SNAPSHOT);
});

describe("buildReplay", () => {
    it("never reads the incident's own postmortem back as a runbook", async () => {
        calls.getRemoteLinks.mockResolvedValue([
            link(1, RUNBOOK),
            link(2, POSTMORTEM, `${POSTMORTEM_LINK.globalIdPrefix}KAN-20`),
        ]);
        await buildReplay("KAN-20");
        expect(calls.getPage.mock.calls.map((call) => call[1])).toEqual(["11"]);
        expect(calls.readTeamworkGraph).toHaveBeenCalledWith(
            expect.objectContaining({ issueId: "10042", pageIds: ["11"] }),
        );
    });

    it("keeps linked work that is not a customer ticket and starts after the incident", async () => {
        calls.searchIssues.mockResolvedValue([ticket]);
        calls.readTeamworkGraph.mockResolvedValue({
            ...EMPTY_SNAPSHOT,
            linkedWork: [
                { key: "KAN-21", createdAt: "2026-12-18T14:10:00.000Z" },
                { key: "OPS-9", createdAt: "2026-12-18T14:20:00.000Z" },
                { key: "OPS-1", createdAt: "2026-12-17T09:00:00.000Z" },
            ],
        });
        const replay = await buildReplay("KAN-20");
        const linked = replay.frames
            .map((frame) => frame.event.id)
            .filter((id) => id.startsWith("tg-link-"));
        expect(linked).toEqual(["tg-link-OPS-9"]);
    });

    it("still builds the replay when avatars fail", async () => {
        calls.getAvatars.mockRejectedValue(new Error("403"));
        const replay = await buildReplay("KAN-20");
        expect(replay).toMatchObject({
            incidentKey: "KAN-20",
            avatars: {},
            resolvedAt: null,
        });
        expect(replay.frames.length).toBeGreaterThan(0);
    });
});
