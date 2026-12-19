import type { MediaChapter, MediaSegment } from "@/lib/types";

export const clamp = (v: number, lo: number, hi: number) =>
    Math.min(hi, Math.max(lo, v));

export function formatTime(seconds: number, pad = false) {
    const s = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = String(s % 60).padStart(2, "0");
    return h > 0 || pad
        ? `${h}:${String(m).padStart(2, "0")}:${sec}`
        : `${m}:${sec}`;
}

export function spokenTime(seconds: number) {
    const s = Math.max(0, Math.floor(seconds));
    const parts = [
        [Math.floor(s / 3600), "hour"],
        [Math.floor((s % 3600) / 60), "minute"],
        [s % 60, "second"],
    ] as const;
    const said = parts
        .filter(([n], i) => n > 0 || (i === 2 && s === 0))
        .map(([n, unit]) => `${n} ${unit}${n === 1 ? "" : "s"}`);
    return said.join(" ");
}

export function chapterSegments(
    chapters: MediaChapter[] | undefined,
    max: number,
): MediaSegment[] {
    const sorted = chapters?.length
        ? [...chapters].sort((a, b) => a.start - b.start)
        : [{ start: 0, title: "" }];
    return sorted.map((c, i) => ({
        ...c,
        start: i === 0 ? 0 : c.start,
        end: sorted[i + 1]?.start ?? max,
    }));
}

export function chapterAt(segments: MediaSegment[], t: number): MediaSegment {
    const first = segments[0] ?? { start: 0, end: 0, title: "" };
    return segments.findLast((s) => t >= s.start) ?? first;
}

export function bufferedRanges(
    buffered: number | Array<[number, number]> | undefined,
): Array<[number, number]> {
    if (buffered === undefined) return [];
    return typeof buffered === "number" ? [[0, buffered]] : buffered;
}

type SeekKey = {
    key: string;
    shiftKey: boolean;
    metaKey: boolean;
    ctrlKey: boolean;
    altKey: boolean;
};

export function seekTarget(
    e: SeekKey,
    time: number,
    max: number,
    keyStep: number,
    largeKeyStep: number,
): number | null {
    const big = e.shiftKey ? largeKeyStep : keyStep;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") return time + big;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") return time - big;
    if (e.key === "PageUp") return time + largeKeyStep;
    if (e.key === "PageDown") return time - largeKeyStep;
    if (e.key === "Home") return 0;
    if (e.key === "End") return max;
    if (/^[0-9]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey)
        return (Number(e.key) / 10) * max;
    return null;
}

export function tipOffset(
    percent: number,
    trackWidth: number,
    tipWidth = 0,
) {
    const half = tipWidth / 2;
    return clamp(
        (percent / 100) * trackWidth,
        Math.min(half, trackWidth / 2),
        Math.max(trackWidth - half, trackWidth / 2),
    );
}
