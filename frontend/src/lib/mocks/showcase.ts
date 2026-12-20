import {
    CHAPTER_JOINER,
    MINOR_UNITS_PER_MAJOR,
    REPLAY_COPY,
    SHOWCASE_COPY,
} from "@/lib/constants";
import { MOCK_REPLAY } from "@/lib/mocks/replay";
import { frameOffset, replayLength } from "@/lib/replay/frames";
import { responderEntries } from "@/lib/replay/leaderboard";
import type { MediaChapter } from "@/lib/types";
import type { LeaderboardEntry, TimeMode } from "@/lib/types/replay";
import { formatClock } from "@/lib/utils/local-time";

export const SHOWCASE_FRAMES = MOCK_REPLAY.frames;

export const showcaseLength = (mode: TimeMode) =>
    replayLength(SHOWCASE_FRAMES, mode);

export const showcaseMidOffset = (mode: TimeMode) =>
    Math.round(showcaseLength(mode) * 0.55);

export const showcaseChapters = (mode: TimeMode): MediaChapter[] => {
    const byStart = new Map<number, string[]>();
    for (const frame of SHOWCASE_FRAMES) {
        const start = frameOffset(frame, mode);
        byStart.set(start, [
            ...(byStart.get(start) ?? []),
            frame.event.summary,
        ]);
    }
    return [...byStart].map(([start, titles]) => ({
        start,
        title: titles.join(CHAPTER_JOINER),
    }));
};

export const showcaseEntries = (
    offset: number,
    mode: TimeMode,
): LeaderboardEntry[] =>
    responderEntries(MOCK_REPLAY, offset, mode, (at) =>
        REPLAY_COPY.firstActed(formatClock(at)),
    );

export const SHOWCASE_EXPOSURE_NGN =
    (MOCK_REPLAY.exposure[0]?.totalMinor ?? 0) / MINOR_UNITS_PER_MAJOR;

export const SHOWCASE_STORAGE_SEGMENTS = [
    { label: SHOWCASE_COPY.meter.replays, value: 6.4 },
    { label: SHOWCASE_COPY.meter.slack, value: 2.1 },
    { label: SHOWCASE_COPY.meter.drill, value: 0.9 },
];
