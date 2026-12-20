import { Leaderboard } from "@/components/replay/leaderboard";
import { MoneyMeter } from "@/components/replay/money-meter";
import { ReplayControls } from "@/components/replay/replay-controls";
import { ReplayHeader } from "@/components/replay/replay-header";
import { ReplayLanes } from "@/components/replay/replay-lanes";
import { ReplayNarration } from "@/components/replay/replay-narration";
import { ReplayTimeline } from "@/components/replay/replay-timeline";
import { REPLAY_COPY } from "@/lib/constants";
import { usePlayback } from "@/lib/hooks/use-playback";
import { responderEntries } from "@/lib/replay/leaderboard";
import type { Replay } from "@/lib/types/replay";
import { formatClock } from "@/lib/utils/local-time";

export function ReplayStage({ replay: data }: { replay: Replay }) {
    const playback = usePlayback(data.frames);
    const entries = responderEntries(
        data,
        playback.offset,
        playback.mode,
        (at) => REPLAY_COPY.firstActed(formatClock(at)),
    );

    return (
        <div className="flex flex-col gap-6">
            <ReplayHeader replay={data} />
            <ReplayControls frames={data.frames} playback={playback} />
            <ReplayLanes
                frames={data.frames}
                offset={playback.offset}
                length={playback.length}
                mode={playback.mode}
                onSeek={(offset) => playback.dispatch({ type: "seek", offset })}
            />
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_var(--spacing-replay-sidebar)]">
                <ReplayTimeline frames={playback.visible} />
                <aside className="flex flex-col gap-6">
                    <MoneyMeter
                        atOffset={playback.money}
                        exposure={data.exposure}
                        elapsedMinutes={
                            playback.current?.realOffsetMinutes ?? 0
                        }
                    />
                    <Leaderboard entries={entries} />
                    <ReplayNarration issueKey={data.incidentKey} />
                </aside>
            </div>
        </div>
    );
}
