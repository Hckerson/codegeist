import { LiveIndicator } from "@/components/live-indicator";
import { REPLAY_COPY } from "@/lib/constants";
import type { Replay } from "@/lib/types/replay";
import { zoneLabel } from "@/lib/utils/local-time";

export function ReplayHeader({ replay }: { replay: Replay }) {
    return (
        <header className="border-border-light flex flex-wrap items-start justify-between gap-4 border-b pb-4">
            <div className="flex min-w-0 flex-col gap-1">
                <p className="text-caption text-text-muted font-mono">
                    {replay.incidentKey}
                </p>
                <h1 className="text-h5 text-text">{replay.title}</h1>
            </div>
            <div className="flex items-center gap-3">
                {replay.resolvedAt === null ? (
                    <LiveIndicator label={REPLAY_COPY.live} />
                ) : null}
                <p className="text-caption text-text-muted">
                    {REPLAY_COPY.timesShownIn(zoneLabel(replay.startedAt))}
                </p>
            </div>
        </header>
    );
}
