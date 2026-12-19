import { describe, expect, it } from "vitest";
import {
    bufferedRanges,
    chapterAt,
    chapterSegments,
    clamp,
    formatTime,
    seekTarget,
    spokenTime,
    tipOffset,
} from "@/lib/utils/media-time";

const key = (k: string, shiftKey = false) => ({
    key: k,
    shiftKey,
    metaKey: false,
    ctrlKey: false,
    altKey: false,
});

describe("clamp", () => {
    it("keeps a value inside the bounds", () => {
        expect(clamp(-1, 0, 10)).toBe(0);
        expect(clamp(11, 0, 10)).toBe(10);
        expect(clamp(4, 0, 10)).toBe(4);
    });
});

describe("formatTime", () => {
    it("formats minutes and seconds", () => {
        expect(formatTime(65)).toBe("1:05");
    });

    it("adds hours when long or padded", () => {
        expect(formatTime(3725)).toBe("1:02:05");
        expect(formatTime(65, true)).toBe("0:01:05");
    });

    it("treats non-finite and negative input as zero", () => {
        expect(formatTime(Number.NaN)).toBe("0:00");
        expect(formatTime(-4)).toBe("0:00");
    });
});

describe("spokenTime", () => {
    it("spells out each non-zero unit", () => {
        expect(spokenTime(3661)).toBe("1 hour 1 minute 1 second");
        expect(spokenTime(125)).toBe("2 minutes 5 seconds");
    });

    it("says zero seconds for zero", () => {
        expect(spokenTime(0)).toBe("0 seconds");
    });
});

describe("chapterSegments", () => {
    it("sorts chapters and closes each at the next start", () => {
        const segments = chapterSegments(
            [
                { start: 30, title: "B" },
                { start: 5, title: "A" },
            ],
            60,
        );
        expect(segments).toEqual([
            { start: 0, end: 30, title: "A" },
            { start: 30, end: 60, title: "B" },
        ]);
        expect(chapterAt(segments, 45).title).toBe("B");
        expect(chapterAt(segments, 10).title).toBe("A");
    });

    it("falls back to one untitled segment", () => {
        expect(chapterSegments(undefined, 10)).toEqual([
            { start: 0, end: 10, title: "" },
        ]);
    });
});

describe("bufferedRanges", () => {
    it("normalises a number and passes ranges through", () => {
        expect(bufferedRanges(undefined)).toEqual([]);
        expect(bufferedRanges(12)).toEqual([[0, 12]]);
        expect(bufferedRanges([[1, 2]])).toEqual([[1, 2]]);
    });
});

describe("seekTarget", () => {
    it("steps by the small or large key step", () => {
        expect(seekTarget(key("ArrowRight"), 20, 100, 5, 10)).toBe(25);
        expect(seekTarget(key("ArrowLeft", true), 20, 100, 5, 10)).toBe(10);
        expect(seekTarget(key("PageUp"), 20, 100, 5, 10)).toBe(30);
    });

    it("jumps to the ends and to tenths on digits", () => {
        expect(seekTarget(key("Home"), 20, 100, 5, 10)).toBe(0);
        expect(seekTarget(key("End"), 20, 100, 5, 10)).toBe(100);
        expect(seekTarget(key("3"), 20, 100, 5, 10)).toBe(30);
    });

    it("ignores other keys", () => {
        expect(seekTarget(key("a"), 20, 100, 5, 10)).toBeNull();
    });
});

describe("tipOffset", () => {
    it("follows the percent but keeps the tip inside the track", () => {
        expect(tipOffset(50, 200, 40)).toBe(100);
        expect(tipOffset(0, 200, 40)).toBe(20);
        expect(tipOffset(100, 200, 40)).toBe(180);
    });
});
