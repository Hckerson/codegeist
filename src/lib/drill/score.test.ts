import { describe, expect, it } from "vitest";
import type { TimelineEvent } from "../../../shared/replay";
import { responseMetrics, scoreDrill } from "./score";

const ADA = { accountId: "ada", displayName: "Ada" };

const event = (
    id: string,
    at: string,
    kind: TimelineEvent["kind"],
    actor: TimelineEvent["actor"] = ADA,
): TimelineEvent => ({
    id,
    at,
    lane: "jira",
    kind,
    actor,
    summary: id,
    issueKey: "PAY-7",
    url: null,
    money: null,
});

const exposure = { currency: "NGN", totalMinor: 0, perHourMinor: 600_000 };

describe("responseMetrics", () => {
    it("measures first action, time to fix and money lost while open", () => {
        expect(
            responseMetrics(
                [
                    event("open", "2026-12-18T14:00:00Z", "created", null),
                    event("ack", "2026-12-18T14:12:00Z", "assignee"),
                    event("fix", "2026-12-18T16:00:00Z", "resolved"),
                ],
                "2026-12-18T14:00:00Z",
                exposure,
            ),
        ).toEqual({
            firstActionMinutes: 12,
            fixMinutes: 120,
            moneyLostMinor: 1_200_000,
            currency: "NGN",
        });
    });

    it("reports nothing measured for an untouched incident", () => {
        expect(responseMetrics([], "2026-12-18T14:00:00Z", null)).toEqual({
            firstActionMinutes: null,
            fixMinutes: null,
            moneyLostMinor: 0,
            currency: null,
        });
    });
});

describe("scoreDrill", () => {
    const original = {
        firstActionMinutes: 12,
        fixMinutes: 132,
        moneyLostMinor: 1_320_000,
        currency: "NGN",
    };

    it("scores a faster drill and the money it would have saved", () => {
        expect(
            scoreDrill(original, {
                firstActionMinutes: 3,
                fixMinutes: 18,
                moneyLostMinor: 180_000,
                currency: "NGN",
            }),
        ).toMatchObject({
            firstActionDeltaMinutes: -9,
            fixDeltaMinutes: -114,
            moneySavedMinor: 1_140_000,
            verdict: "faster",
        });
    });

    it("falls back to first action when the drill was not fixed", () => {
        expect(
            scoreDrill(original, {
                firstActionMinutes: 20,
                fixMinutes: null,
                moneyLostMinor: 0,
                currency: "NGN",
            }).verdict,
        ).toBe("slower");
    });
});
