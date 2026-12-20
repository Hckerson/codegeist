import { REPLAY_LIVE_POLL_INTERVAL } from "@/lib/constants";
import type { Replay } from "@/lib/types/replay";

export const isLiveReplay = (replay: Pick<Replay, "resolvedAt">) =>
    replay.resolvedAt === null;

export const replayRefetchInterval = (
    replay: Pick<Replay, "resolvedAt"> | undefined,
    error: unknown = null,
): number | false =>
    !error && replay && isLiveReplay(replay)
        ? REPLAY_LIVE_POLL_INTERVAL
        : false;
