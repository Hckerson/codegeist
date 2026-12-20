import { describe, expect, it } from "vitest";
import { REPLAY_LIVE_POLL_INTERVAL } from "@/lib/constants";
import { isLiveReplay, replayRefetchInterval } from "@/lib/replay/live";

describe("replayRefetchInterval", () => {
    it("polls an incident that is still arriving", () => {
        expect(isLiveReplay({ resolvedAt: null })).toBe(true);
        expect(replayRefetchInterval({ resolvedAt: null })).toBe(
            REPLAY_LIVE_POLL_INTERVAL,
        );
    });

    it("stops for resolved incidents, before data and after an error", () => {
        expect(
            replayRefetchInterval({ resolvedAt: "2026-12-11T11:04:00+01:00" }),
        ).toBe(false);
        expect(replayRefetchInterval(undefined)).toBe(false);
        expect(
            replayRefetchInterval({ resolvedAt: null }, new Error("x")),
        ).toBe(false);
    });
});
