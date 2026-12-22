import { describe, expect, it } from "vitest";
import { RUNBOOK_VERSION_MESSAGE } from "../constants";
import { adfToText } from "../sources/adf";
import type { JiraIssue } from "../sources/jira-schemas";
import {
    changelogEvents,
    commentEvents,
    customerTicketEvents,
    openedEvent,
    pageVersionEvents,
    resolvedFallback,
} from "./jira-events";

const ADA = { accountId: "ada", displayName: "Ada" };

const adf = (text: string) => ({
    type: "doc",
    content: [{ type: "paragraph", content: [{ type: "text", text }] }],
});

const issue = (
    key: string,
    summary: string,
    fields: Partial<JiraIssue["fields"]> = {},
): JiraIssue => ({
    id: key,
    key,
    fields: {
        summary,
        created: "2026-12-18T14:00:00.000+0100",
        components: [],
        labels: [],
        ...fields,
    },
});

describe("adfToText", () => {
    it("flattens Atlassian document text and keeps paragraph breaks", () => {
        expect(
            adfToText({
                type: "doc",
                content: [
                    adf("Charged twice").content[0],
                    adf("₦5,000 each").content[0],
                ],
            }),
        ).toBe("Charged twice\n₦5,000 each");
    });

    it("returns an empty string for missing content", () => {
        expect(adfToText(undefined)).toBe("");
    });
});

describe("jira events", () => {
    it("opens with the reporter and normalises the timestamp to UTC", () => {
        const event = openedEvent(
            issue("PAY-7", "Charged twice", { reporter: ADA }),
        );
        expect(event).toMatchObject({
            id: "open-PAY-7",
            at: "2026-12-18T13:00:00.000Z",
            kind: "created",
            actor: ADA,
        });
    });

    it("maps tracked changelog fields and marks the resolution", () => {
        const events = changelogEvents("PAY-7", [
            {
                id: "10",
                created: "2026-12-18T14:05:00Z",
                author: ADA,
                items: [
                    {
                        field: "status",
                        fromString: "Open",
                        toString: "In Progress",
                    },
                    { field: "resolution", fromString: null, toString: "Done" },
                    { field: "labels", fromString: "", toString: "payments" },
                    {
                        field: "RemoteWorkItemLink",
                        fromString: null,
                        toString: "Runbook",
                    },
                ],
            },
        ]);
        expect(events.map((e) => [e.id, e.kind])).toEqual([
            ["cl-10-0", "status"],
            ["cl-10-1", "resolved"],
            ["cl-10-2", "field"],
            ["app-cl-10-3", "field"],
        ]);
        expect(events[0]?.summary).toBe("status: Open → In Progress");
    });

    it("adds a resolved event only when the changelog has none", () => {
        const resolved = issue("PAY-7", "x", {
            resolutiondate: "2026-12-18T16:00:00Z",
        });
        expect(resolvedFallback(resolved, [])).toHaveLength(1);
        expect(
            resolvedFallback(
                resolved,
                changelogEvents("PAY-7", [
                    {
                        id: "1",
                        created: "2026-12-18T16:00:00Z",
                        items: [{ field: "resolution", toString: "Done" }],
                    },
                ]),
            ),
        ).toEqual([]);
    });

    it("clips long comments", () => {
        const [event] = commentEvents("PAY-7", [
            {
                id: "5",
                created: "2026-12-18T14:10:00Z",
                author: ADA,
                body: adf("x".repeat(500)),
            },
        ]);
        expect(event?.summary.length).toBeLessThanOrEqual(140);
    });

    it("puts customer tickets with amounts in the money lane", () => {
        const [paid, plain] = customerTicketEvents([
            issue("CS-1", "Charged twice", {
                description: adf("I paid ₦5,000 two times"),
            }),
            issue("CS-2", "App is slow"),
        ]);
        expect(paid).toMatchObject({
            lane: "money",
            kind: "money",
            money: { currency: "NGN", amountMinor: 500_000 },
        });
        expect(plain).toMatchObject({
            lane: "money",
            kind: "created",
            money: null,
        });
    });

    it("turns page versions into confluence events", () => {
        const [event] = pageVersionEvents(
            "Webhook runbook",
            "https://x/wiki/pages/123",
            [
                {
                    number: 3,
                    createdAt: "2026-12-18T14:30:00Z",
                    message: "added retry check",
                    authorId: "ada",
                },
            ],
            "123",
        );
        expect(event).toMatchObject({
            id: "pv-123-3",
            lane: "confluence",
            kind: "page-version",
            summary: "Webhook runbook v3: added retry check",
        });
    });

    it("keeps version 1 and people's edits but drops seed upkeep versions", () => {
        const events = pageVersionEvents(
            "Webhook runbook",
            null,
            [
                { number: 1, createdAt: "2026-12-18T14:00:00Z", message: "" },
                {
                    number: 2,
                    createdAt: "2026-12-18T15:00:00Z",
                    message: RUNBOOK_VERSION_MESSAGE,
                },
                {
                    number: 3,
                    createdAt: "2026-12-18T15:30:00Z",
                    message: "added retry check",
                },
            ],
            "123",
        );
        expect(events.map((event) => event.id)).toEqual([
            "app-pv-123-1",
            "pv-123-3",
        ]);
    });
});
