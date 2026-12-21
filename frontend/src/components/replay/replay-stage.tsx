import { PageLayout } from "@/components/patterns/page-layout";
import { ReplayAside } from "@/components/replay/replay-aside";
import { ReplayControls } from "@/components/replay/replay-controls";
import { ReplayHeader } from "@/components/replay/replay-header";
import { ReplayLanes } from "@/components/replay/replay-lanes";
import { ReplayTimeMode } from "@/components/replay/replay-time-mode";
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
        <PageLayout
            header={
                <ReplayHeader
                    replay={data}
                    timeMode={
                        <ReplayTimeMode
                            mode={playback.mode}
                            onModeChange={(mode) =>
                                playback.dispatch({ type: "mode", mode })
                            }
                        />
                    }
                />
            }
            aside={
                <ReplayAside
                    replay={data}
                    money={playback.money}
                    elapsedMinutes={playback.current?.realOffsetMinutes ?? 0}
                    entries={entries}
                />
            }
        >
            <div className="flex flex-col gap-6">
                <ReplayControls frames={data.frames} playback={playback} />
                <ReplayLanes
                    frames={data.frames}
                    offset={playback.offset}
                    length={playback.length}
                    mode={playback.mode}
                    onSeek={(offset) =>
                        playback.dispatch({ type: "seek", offset })
                    }
                />
                <ReplayTimeline frames={playback.visible} />
            </div>
        </PageLayout>
    );
}
