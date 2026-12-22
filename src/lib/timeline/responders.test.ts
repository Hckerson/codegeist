import { describe, expect, it } from "vitest";
import type { TimelineEvent } from "../../../shared/replay";
import { respondersOf, singleResponders } from "./responders";

const ADA = { accountId: "ada", displayName: "Ada" };
const TUNDE = { accountId: "tunde", displayName: "Tunde" };
const CUSTOMER = { accountId: "customer", displayName: "Customer" };

const event = (
    id: string,
    at: string,
    actor: TimelineEvent["actor"],
    overrides: Partial<TimelineEvent> = {},
): TimelineEvent => ({
    id,
    at,
    lane: "jira",
    kind: "status",
    actor,
    summary: id,
    issueKey: "PAY-1",
    url: null,
    money: null,
    ...overrides,
});

describe("respondersOf", () => {
    it("counts actions per person, busiest first", () => {
        const responders = respondersOf([
            event("1", "2026-12-18T14:05:00Z", TUNDE),
            event("2", "2026-12-18T14:01:00Z", ADA),
            event("3", "2026-12-18T14:09:00Z", ADA, {
                lane: "confluence",
                kind: "page-version",
            }),
        ]);
        expect(responders).toEqual([
            { ...ADA, actionCount: 2, firstActionAt: "2026-12-18T14:01:00Z" },
            { ...TUNDE, actionCount: 1, firstActionAt: "2026-12-18T14:05:00Z" },
        ]);
    });

    it("skips actions the app made itself", () => {
        expect(
            respondersOf([
                event("app-pv-9-1", "2026-12-18T14:01:00Z", ADA, {
                    lane: "confluence",
                    kind: "page-version",
                }),
                event("app-cl-4-0", "2026-12-18T14:02:00Z", ADA, {
                    kind: "field",
                }),
                event("pv-9-11", "2026-12-18T14:04:00Z", ADA, {
                    lane: "confluence",
                    kind: "page-version",
                }),
            ]),
        ).toEqual([
            { ...ADA, actionCount: 1, firstActionAt: "2026-12-18T14:04:00Z" },
        ]);
    });

    it("ignores reporters, anonymous events and the money lane", () => {
        expect(
            respondersOf([
                event("1", "2026-12-18T14:00:00Z", CUSTOMER, {
                    kind: "created",
                }),
                event("2", "2026-12-18T14:01:00Z", null),
                event("3", "2026-12-18T14:02:00Z", ADA, {
                    lane: "money",
                    kind: "money",
                }),
            ]),
        ).toEqual([]);
    });
});

describe("singleResponders", () => {
    it("flags a component only one person has ever responded to", () => {
        expect(
            singleResponders([
                {
                    incidentKey: "PAY-1",
                    component: "webhooks",
                    events: [event("1", "2026-12-18T14:00:00Z", ADA)],
                },
                {
                    incidentKey: "PAY-7",
                    component: "webhooks",
                    events: [event("2", "2026-12-18T15:00:00Z", ADA)],
                },
                {
                    incidentKey: "PAY-9",
                    component: "refunds",
                    events: [
                        event("3", "2026-12-18T16:00:00Z", ADA),
                        event("4", "2026-12-18T16:05:00Z", TUNDE),
                    ],
                },
                {
                    incidentKey: "PAY-11",
                    component: null,
                    events: [event("5", "2026-12-18T17:00:00Z", TUNDE)],
                },
            ]),
        ).toEqual([
            { component: "webhooks", ...ADA, incidentKeys: ["PAY-1", "PAY-7"] },
        ]);
    });

    it("does not flag a component nobody responded to", () => {
        expect(
            singleResponders([
                { incidentKey: "PAY-2", component: "payouts", events: [] },
            ]),
        ).toEqual([]);
    });
});
