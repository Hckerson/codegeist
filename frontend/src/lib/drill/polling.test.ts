import { describe, expect, it } from "vitest";
import { DRILL_POLL_INTERVAL } from "@/lib/constants";
import { drillRefetchInterval } from "@/lib/drill/polling";

describe("drillRefetchInterval", () => {
    it("polls before the first response and while running", () => {
        expect(drillRefetchInterval(undefined)).toBe(DRILL_POLL_INTERVAL);
        expect(
            drillRefetchInterval({
                drillKey: "PAY-200",
                status: "running",
                score: null,
            }),
        ).toBe(DRILL_POLL_INTERVAL);
    });

    it("stops once the drill is done", () => {
        expect(
            drillRefetchInterval({
                drillKey: "PAY-200",
                status: "done",
                score: null,
            }),
        ).toBe(false);
    });
});
