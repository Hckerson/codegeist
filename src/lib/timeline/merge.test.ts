import { describe, expect, it } from "vitest";
import type { TimelineEvent } from "../../../shared/replay";
import { mergeTimeline, toFrames } from "./merge";

const event = (id: string, at: string): TimelineEvent => ({
    id,
    at,
    lane: "jira",
    kind: "comment",
    actor: null,
    summary: id,
    issueKey: "PAY-1",
    url: null,
    money: null,
});

describe("mergeTimeline", () => {
    it("sorts events from every source by time, then id", () => {
        const merged = mergeTimeline([
            [event("b", "2026-12-18T14:10:00Z")],
            [
                event("c", "2026-12-18T14:00:00Z"),
                event("a", "2026-12-18T14:10:00Z"),
            ],
        ]);
        expect(merged.map((e) => e.id)).toEqual(["c", "a", "b"]);
    });

    it("keeps the first copy of a duplicated event id", () => {
        const merged = mergeTimeline([
            [event("x", "2026-12-18T14:00:00Z")],
            [{ ...event("x", "2026-12-18T15:00:00Z"), summary: "later" }],
        ]);
        expect(merged).toHaveLength(1);
        expect(merged[0]?.summary).toBe("x");
    });

    it("orders offset timestamps by the instant they describe", () => {
        const merged = mergeTimeline([
            [
                event("lagos", "2026-12-18T15:30:00+01:00"),
                event("utc", "2026-12-18T14:00:00Z"),
            ],
        ]);
        expect(merged.map((e) => e.id)).toEqual(["utc", "lagos"]);
    });
});

describe("toFrames", () => {
    it("returns no frames for no events", () => {
        expect(toFrames([])).toEqual([]);
    });

    it("gives real offsets from the first event and caps gaps in event time", () => {
        const frames = toFrames(
            [
                event("start", "2026-12-18T14:00:00Z"),
                event("two-min", "2026-12-18T14:02:00Z"),
                event("hour-later", "2026-12-18T15:02:00Z"),
            ],
            5,
        );
        expect(frames.map((f) => f.realOffsetMinutes)).toEqual([0, 2, 62]);
        expect(frames.map((f) => f.eventOffsetMinutes)).toEqual([0, 2, 7]);
    });

    it("keeps simultaneous events at the same offset", () => {
        const frames = toFrames([
            event("a", "2026-12-18T14:00:00Z"),
            event("b", "2026-12-18T14:00:00Z"),
        ]);
        expect(frames.map((f) => f.eventOffsetMinutes)).toEqual([0, 0]);
    });
});
