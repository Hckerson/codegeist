import { describe, expect, it } from "vitest";
import { MOCK_REPLAY } from "@/lib/mocks/replay";
import { playbackReducer, type PlaybackState } from "@/lib/replay/playback";

const reduce = playbackReducer(MOCK_REPLAY.frames);
const start: PlaybackState = { offset: 0, mode: "real", playing: true };

describe("playbackReducer", () => {
    it("advances on tick and stops at the end", () => {
        expect(reduce(start, { type: "tick" }).offset).toBe(1);
        const end = reduce({ ...start, offset: 121.5 }, { type: "tick" });
        expect(end).toMatchObject({ offset: 122, playing: false });
    });

    it("clamps seeks to the replay", () => {
        expect(reduce(start, { type: "seek", offset: -5 }).offset).toBe(0);
        expect(reduce(start, { type: "seek", offset: 999 }).offset).toBe(122);
    });

    it("steps between events and pauses", () => {
        expect(reduce(start, { type: "step", direction: "forward" })).toMatchObject({
            offset: 4,
            playing: false,
        });
        expect(
            reduce({ ...start, offset: 4 }, { type: "step", direction: "back" }).offset,
        ).toBe(0);
    });

    it("restarts from zero when played at the end", () => {
        const ended = { ...start, offset: 122, playing: false };
        expect(reduce(ended, { type: "toggle" })).toMatchObject({
            offset: 0,
            playing: true,
        });
    });

    it("keeps the current event when switching time mode", () => {
        const next = reduce({ ...start, offset: 41 }, { type: "mode", mode: "event" });
        expect(next.mode).toBe("event");
        expect(next.offset).toBeLessThanOrEqual(41);
    });
});
