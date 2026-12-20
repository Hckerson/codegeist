import { describe, expect, it } from "vitest";
import { MOCK_REPLAY } from "@/lib/mocks/replay";
import { buildTimeline, gapLabel, groupTimeline } from "@/lib/replay/timeline";
import { formatClock, formatDay, zoneLabel } from "@/lib/utils/local-time";

const zone = { locale: "en-GB", timeZone: "Africa/Lagos" };

describe("buildTimeline", () => {
    const items = buildTimeline(MOCK_REPLAY.frames, zone);

    it("opens with one day label for a same-day incident", () => {
        expect(items[0]).toMatchObject({
            type: "day",
            label: "Friday, 11 December 2026",
        });
        expect(items.filter((item) => item.type === "day")).toHaveLength(1);
    });

    it("keeps every frame with a local clock and tone", () => {
        const frames = items.filter((item) => item.type === "frame");
        expect(frames).toHaveLength(MOCK_REPLAY.frames.length);
        expect(frames[0]).toMatchObject({ clock: "09:02", tone: "alert" });
        expect(
            frames.find((item) => item.frame.event.kind === "comment")?.tone,
        ).toBe("neutral");
    });

    it("marks no gap shorter than the threshold", () => {
        expect(items.filter((item) => item.type === "gap")).toEqual([]);
    });

    it("adds a day label and a gap marker across midnight", () => {
        const [first, second] = MOCK_REPLAY.frames;
        if (!first || !second) throw new Error("fixture");
        const late = {
            ...second,
            realOffsetMinutes: first.realOffsetMinutes + 900,
            event: { ...second.event, at: "2026-12-12T00:02:00+01:00" },
        };
        const types = buildTimeline([first, late], zone).map(
            (item) => item.type,
        );
        expect(types).toEqual(["day", "frame", "day", "gap", "frame"]);
    });
});

describe("labels", () => {
    it("words gaps in hours and minutes", () => {
        expect(gapLabel(120)).toBe("2 hours later…");
        expect(gapLabel(90)).toBe("1 hour 30 minutes later…");
        expect(gapLabel(45)).toBe("45 minutes later…");
        expect(gapLabel(61)).toBe("1 hour 1 minute later…");
    });

    it("formats clock, day and zone in a fixed zone", () => {
        const at = "2026-12-11T09:02:00+01:00";
        expect(formatClock(at, zone)).toBe("09:02");
        expect(formatDay(at, zone)).toBe("Friday, 11 December 2026");
        expect(zoneLabel(at, zone)).toBe("GMT+1");
    });
});

describe("groupTimeline", () => {
    it("puts every entry under its day and dates the group by its first frame", () => {
        const items = buildTimeline(MOCK_REPLAY.frames);
        const days = groupTimeline(items);
        expect(days.length).toBe(
            items.filter((item) => item.type === "day").length,
        );
        expect(days.flatMap((day) => day.entries).length).toBe(
            items.length - days.length,
        );
        expect(days[0]?.dateTime).toBe(MOCK_REPLAY.frames[0]?.event.at);
        expect(days[0]?.entries[0]?.type).toBe("frame");
    });
});
