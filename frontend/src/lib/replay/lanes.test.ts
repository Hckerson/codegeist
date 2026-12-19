import { describe, expect, it } from "vitest";
import { MOCK_REPLAY } from "@/lib/mocks/replay";
import {
    axisTicks,
    laneLayout,
    latestInLane,
    stamp,
} from "@/lib/replay/lanes";

describe("lane helpers", () => {
    it("stamps minutes as h:mm", () => {
        expect(stamp(0)).toBe("0:00");
        expect(stamp(41)).toBe("0:41");
        expect(stamp(122)).toBe("2:02");
    });

    it("maps minutes onto the chart and back", () => {
        const layout = laneLayout(800, 120, 4);
        expect(layout.left).toBe(88);
        expect(layout.height).toBe(26 + 4 * 46);
        expect(layout.x(0)).toBe(88);
        expect(layout.x(120)).toBe(790);
        expect(layout.offsetAt(layout.x(60))).toBe(60);
        expect(layout.offsetAt(0)).toBe(0);
        expect(layout.offsetAt(5000)).toBe(120);
    });

    it("narrows the label column on small widths", () => {
        expect(laneLayout(400, 60, 4).left).toBe(64);
    });

    it("keeps the axis to a handful of ticks", () => {
        expect(axisTicks(122)).toEqual([0, 30, 60, 90, 120]);
        expect(axisTicks(30)).toEqual([0, 5, 10, 15, 20, 25, 30]);
    });

    it("finds the latest event in a lane at the playhead", () => {
        const { frames } = MOCK_REPLAY;
        expect(latestInLane(frames, "people", 5, "real")).toBeNull();
        expect(latestInLane(frames, "people", 40, "real")?.event.summary).toMatch(
            /Tunde/,
        );
        expect(latestInLane(frames, "money", 122, "real")?.event.summary).toMatch(
            /Final batch/,
        );
    });
});
