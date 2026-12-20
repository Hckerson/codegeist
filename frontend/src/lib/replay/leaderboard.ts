import { frameOffset } from "@/lib/replay/frames";
import type {
    LeaderboardEntry,
    RankedEntry,
    Replay,
    TimeMode,
} from "@/lib/types/replay";

export const rankEntries = (
    entries: readonly LeaderboardEntry[],
): RankedEntry[] => {
    const sorted = [...entries].sort(
        (a, b) => b.score - a.score || a.name.localeCompare(b.name),
    );
    let rank = 0;
    return sorted.map((entry, index) => {
        if (index === 0 || entry.score !== sorted[index - 1]?.score) {
            rank = index + 1;
        }
        return { ...entry, rank };
    });
};

export const initialsOf = (name: string) =>
    name
        .split(/\s+/)
        .map((part) => part[0] ?? "")
        .slice(0, 2)
        .join("")
        .toUpperCase();

export const responderEntries = (
    replay: Pick<Replay, "frames" | "responders" | "avatars">,
    offset: number,
    mode: TimeMode,
    metaOf: (firstActionAt: string) => string,
): LeaderboardEntry[] => {
    const counts = new Map<string, number>();
    for (const frame of replay.frames) {
        const actor = frame.event.actor;
        if (actor && frameOffset(frame, mode) <= offset) {
            counts.set(actor.accountId, (counts.get(actor.accountId) ?? 0) + 1);
        }
    }
    return replay.responders.map((responder) => ({
        id: responder.accountId,
        name: responder.displayName,
        score: counts.get(responder.accountId) ?? 0,
        meta: metaOf(responder.firstActionAt),
        avatar: replay.avatars[responder.accountId],
    }));
};
