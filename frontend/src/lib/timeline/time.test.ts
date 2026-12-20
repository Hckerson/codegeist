import { describe, expect, it } from "vitest";
import { isFresh, groupByDay, snapshotHistory } from "@/lib/timeline/group";
import { dayLabel, timeLabel } from "@/lib/timeline/time";

const LOCALE = "en-US";
const now = new Date(2026, 11, 20, 15, 0, 0).getTime();
const at = (days: number, hours = 0, minutes = 0) =>
    new Date(2026, 11, 20 - days, 15 - hours, -minutes, 0);

describe("dayLabel", () => {
    it("names today and yesterday", () => {
        expect(dayLabel(at(0), now, LOCALE)).toBe("Today");
        expect(dayLabel(at(1), now, LOCALE)).toBe("Yesterday");
    });

    it("uses the weekday inside a week and a date after", () => {
        expect(dayLabel(at(3), now, LOCALE)).toBe("Thursday");
        expect(dayLabel(at(10), now, LOCALE)).toBe("Dec 10");
        expect(dayLabel(new Date(2025, 0, 2), now, LOCALE)).toBe("Jan 2, 2025");
    });

    it("reads a UTC date before hydration", () => {
        expect(
            dayLabel(new Date(Date.UTC(2026, 11, 20, 12)), null, LOCALE),
        ).toBe("Dec 20, 2026");
    });
});

describe("timeLabel", () => {
    it("reads recent events as an age", () => {
        expect(timeLabel(new Date(now - 10_000), now, LOCALE)).toBe("Just now");
        expect(timeLabel(at(0, 0, 5), now, LOCALE)).toBe("5m ago");
        expect(timeLabel(at(0, 2), now, LOCALE)).toBe("2h ago");
    });

    it("reads older events as a clock time", () => {
        expect(timeLabel(at(0, 6), now, LOCALE)).toBe("9:00 AM");
    });
});

describe("groupByDay", () => {
    const events = [
        { id: "a", date: at(0, 1), title: "a" },
        { id: "b", date: at(0, 2), title: "b" },
        { id: "c", date: at(1), title: "c" },
    ];

    it("groups consecutive events by local day", () => {
        const groups = groupByDay(events, now, LOCALE);
        expect(groups.map((group) => group.label)).toEqual([
            "Today",
            "Yesterday",
        ]);
        expect(groups[0]?.items.map((item) => item.id)).toEqual(["a", "b"]);
    });

    it("marks only new, newer ids as fresh", () => {
        const history = snapshotHistory(events);
        const later = { id: "d", date: at(0), title: "d", at: at(0) };
        const older = { id: "e", date: at(4), title: "e", at: at(4) };
        expect(isFresh(history, later)).toBe(true);
        expect(isFresh(history, older)).toBe(false);
        expect(isFresh(null, later)).toBe(false);
    });
});
