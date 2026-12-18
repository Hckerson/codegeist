import { describe, expect, it } from "vitest";
import { MOCK_REPLAY } from "@/lib/mocks/replay";
import {
    convertOffset,
    currentFrame,
    framesByLane,
    moneyAt,
    offsetAfter,
    offsetBefore,
    ratePerHour,
    replayLength,
} from "@/lib/replay/frames";

const { frames } = MOCK_REPLAY;

describe("replay frames", () => {
    it("collapses gaps in event time", () => {
        expect(replayLength(frames, "real")).toBe(122);
        expect(replayLength(frames, "event")).toBeLessThan(122);
    });

    it("finds the frame at an offset", () => {
        expect(currentFrame(frames, 8, "real")?.event.kind).toBe("joined");
        expect(currentFrame(frames, -1, "real")).toBeNull();
    });

    it("groups frames into every lane", () => {
        const lanes = framesByLane(frames);
        expect(Object.keys(lanes)).toEqual([
            "jira",
            "confluence",
            "people",
            "money",
        ]);
        expect(lanes.money).toHaveLength(4);
    });

    it("sums money up to the offset", () => {
        expect(moneyAt(frames, 12, "real")).toEqual([
            { currency: "NGN", amountMinor: 41_300_000 },
        ]);
        expect(moneyAt(frames, 122, "real")).toEqual([
            { currency: "NGN", amountMinor: MOCK_REPLAY.exposure[0]?.totalMinor },
        ]);
    });

    it("derives a rate per hour", () => {
        expect(
            ratePerHour({ currency: "NGN", amountMinor: 600 }, 30).amountMinor,
        ).toBe(1200);
        expect(
            ratePerHour({ currency: "NGN", amountMinor: 600 }, 0).amountMinor,
        ).toBe(36_000);
    });

    it("steps between frame offsets", () => {
        expect(offsetAfter(frames, 0, "real")).toBe(4);
        expect(offsetBefore(frames, 4, "real")).toBe(0);
        expect(offsetAfter(frames, 122, "real")).toBeNull();
    });

    it("keeps the same frame when switching time mode", () => {
        const eventOffset = convertOffset(frames, 41, "real", "event");
        expect(currentFrame(frames, eventOffset, "event")?.event.summary).toBe(
            currentFrame(frames, 41, "real")?.event.summary,
        );
    });
});
