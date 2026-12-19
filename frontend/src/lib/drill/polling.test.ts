import { describe, expect, it } from "vitest";
import { DRILL_POLL_INTERVAL } from "@/lib/constants";
import { drillRefetchInterval, drillRetry } from "@/lib/drill/polling";

describe("drillRefetchInterval", () => {
    it("polls before the first response and while running", () => {
        expect(drillRefetchInterval(undefined)).toBe(DRILL_POLL_INTERVAL);
        expect(
            drillRefetchInterval({
                drillKey: "PAY-200",
                status: "running",
                score: null,
                stepCount: 5,
                ticketsArrived: 2,
            }),
        ).toBe(DRILL_POLL_INTERVAL);
    });

    it("stops once the drill is done", () => {
        expect(
            drillRefetchInterval({
                drillKey: "PAY-200",
                status: "done",
                score: null,
                stepCount: 5,
                ticketsArrived: 2,
            }),
        ).toBe(false);
    });

    it("stops polling once the query has failed", () => {
        expect(drillRefetchInterval(undefined, new Error("boom"))).toBe(false);
    });
});

class CodedError extends Error {
    constructor(readonly code: string) {
        super(code);
    }
}

describe("drillRetry", () => {
    it("never retries a missing drill", () => {
        expect(drillRetry(0, new CodedError("UPSTREAM_404"))).toBe(false);
    });

    it("retries other failures up to the limit", () => {
        expect(drillRetry(0, new CodedError("UPSTREAM_500"))).toBe(true);
        expect(drillRetry(2, new Error("network"))).toBe(true);
        expect(drillRetry(3, new Error("network"))).toBe(false);
    });
});
