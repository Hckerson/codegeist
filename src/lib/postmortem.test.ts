import { describe, expect, it } from "vitest";
import type { Antibody } from "../../shared/antibody";
import type { Replay, TimelineEvent } from "../../shared/replay";
import { CONFLUENCE_EDITOR_NAME } from "./constants";
import { highlightsOf, postmortemStorage, postmortemTitle } from "./postmortem";
import { narrate } from "./replay/narrate";
import { peopleEvents, withContributorNames } from "./replay/people-events";
import { escapeXml, textToStorage } from "./storage-format";

const event = (
    id: string,
    at: string,
    kind: TimelineEvent["kind"],
    summary: string,
): TimelineEvent => ({
    id,
    at,
    lane: "jira",
    kind,
    actor: { accountId: "a1", displayName: "Ada" },
    summary,
    issueKey: "PAY-7",
    url: null,
    money: null,
});

const replay: Replay = {
    incidentKey: "PAY-7",
    title: "Charged twice <webhook>",
    startedAt: "2026-12-18T14:00:00.000Z",
    resolvedAt: "2026-12-18T15:00:00.000Z",
    status: { name: "Done", category: "done" },
    frames: [
        ["e1", "14:00", "created", "PAY-7 opened"],
        ["e2", "14:05", "comment", "looking"],
        ["e3", "14:30", "status", "status: To Do → Done & closed"],
    ].map(([id, time, kind, summary], index) => ({
        event: event(
            id ?? "",
            `2026-12-18T${time}:00.000Z`,
            kind as TimelineEvent["kind"],
            summary ?? "",
        ),
        realOffsetMinutes: [0, 5, 30][index] ?? 0,
        eventOffsetMinutes: 0,
    })),
    exposure: [{ currency: "NGN", totalMinor: 410_000_000, perHourMinor: 1 }],
    avatars: {},
    responders: [
        {
            accountId: "a1",
            displayName: "Ada",
            actionCount: 2,
            firstActionAt: "2026-12-18T14:05:00.000Z",
        },
    ],
};

const antibody = {
    rootCauseStep: "Webhook retry without idempotency key",
    firstChecks: ["Check webhook retry logs"],
} as Antibody;

describe("narrate", () => {
    it("states the opening time in UTC, not raw ISO", () => {
        const [opened] = narrate({
            ...replay,
            startedAt: "2026-12-19T07:47:00.271Z",
        });
        expect(opened).toContain("opened at 19 Dec 2026, 07:47 UTC.");
    });

    it("names the earliest responder, not the busiest", () => {
        const first = narrate({
            ...replay,
            responders: [
                {
                    accountId: "b2",
                    displayName: "Tunde",
                    actionCount: 5,
                    firstActionAt: "2026-12-18T14:20:00.000Z",
                },
                ...replay.responders,
            ],
        }).find((line) => line.startsWith("First response"));
        expect(first).toBe(
            "First response by Ada after 5 min; 1 other responders.",
        );
    });
});

describe("postmortem", () => {
    it("titles the page with the incident key", () => {
        expect(postmortemTitle(replay)).toBe(
            "Postmortem PAY-7: Charged twice <webhook>",
        );
    });

    it("keeps only highlight kinds", () => {
        expect(highlightsOf(replay).map((f) => f.event.id)).toEqual([
            "e1",
            "e3",
        ]);
    });

    it("writes every section and escapes user text", () => {
        const page = postmortemStorage({
            replay,
            narrative: ["Opened <now>."],
            antibody,
        });
        for (const section of [
            "Summary",
            "Timeline highlights",
            "Money exposed",
            "Responders",
            "Root cause",
            "First checks next time",
        ]) {
            expect(page).toContain(`<h2>${section}</h2>`);
        }
        expect(page).toContain("<p>Opened &lt;now&gt;.</p>");
        expect(page).toContain(
            "+30 min: status: To Do → Done &amp; closed (Ada)",
        );
        expect(page).toContain("NGN");
        expect(page).toContain("Ada: 2 actions, first action at +5 min");
        expect(page).toContain("<li>Check webhook retry logs</li>");
        expect(page).not.toContain("<now>");
    });

    it("keeps saving when the currency code is unknown", () => {
        const odd = {
            ...replay,
            exposure: [
                { currency: "XX1", totalMinor: 150_000, perHourMinor: 1 },
            ],
        };
        const page = postmortemStorage({
            replay: odd,
            narrative: [],
            antibody,
        });
        expect(page).toContain("XX1 1,500");
    });

    it("says none recorded when there is no antibody", () => {
        const page = postmortemStorage({
            replay,
            narrative: [],
            antibody: null,
        });
        expect(page).toContain("<h2>Root cause</h2><p>None recorded yet.</p>");
    });
});

describe("storage format", () => {
    it("escapes XML specials", () => {
        expect(escapeXml(`a<b>&"c'`)).toBe("a&lt;b&gt;&amp;&quot;c&#39;");
    });

    it("turns text blocks into paragraphs and dash lists", () => {
        expect(textToStorage("Intro\nline\n\n- one\n- two")).toBe(
            "<p>Intro line</p><ul><li>one</li><li>two</li></ul>",
        );
    });

    it("splits Windows line endings the same way", () => {
        expect(textToStorage("Intro\r\nline\r\n\r\n- one\r\n- two")).toBe(
            "<p>Intro line</p><ul><li>one</li><li>two</li></ul>",
        );
    });
});

describe("people lane", () => {
    const snapshot = {
        linkedWork: [
            {
                key: "OPS-3",
                summary: "Rotate webhook secret",
                createdAt: "2026-12-18T14:10:00Z",
                resolvedAt: "2026-12-18T14:50:00Z",
                assignee: { accountId: "a2", name: "Bola" },
            },
            { key: "OPS-4", createdAt: "not a date" },
        ],
        contributors: [{ accountId: "a9", name: "Chidi" }],
        teamsByAccount: { a1: [{ id: "t1", displayName: "Payments Core" }] },
    };

    it("turns linked work and teams into people events", () => {
        const events = peopleEvents(snapshot, replay.responders);
        expect(events.map((e) => [e.id, e.lane, e.kind])).toEqual([
            ["tg-link-OPS-3", "people", "link"],
            ["tg-resolved-OPS-3", "people", "resolved"],
            ["tg-team-a1", "people", "joined"],
        ]);
        expect(events[2]?.summary).toBe("Ada joined from Payments Core");
    });

    it("names Confluence editors from page contributors", () => {
        const edit = {
            ...event("pv", "2026-12-18T14:20:00Z", "page-version", "v2"),
            lane: "confluence" as const,
            actor: { accountId: "a9", displayName: CONFLUENCE_EDITOR_NAME },
        };
        const [named] = withContributorNames([edit], snapshot.contributors);
        expect(named?.actor?.displayName).toBe("Chidi");
    });
});
