import { Button } from "@/components/ui/button";
import { MediaScrubber } from "@/components/ui/media-scrubber";
import { CHAPTER_JOINER, REPLAY_COPY } from "@/lib/constants";
import type { usePlayback } from "@/lib/hooks/use-playback";
import { ChevronLeft, ChevronRight, Pause, Play } from "@/lib/icons";
import { frameOffset } from "@/lib/replay/frames";
import type { ReplayFrame, TimeMode } from "@/lib/types/replay";

type ReplayControlsProps = {
    frames: readonly ReplayFrame[];
    playback: ReturnType<typeof usePlayback>;
};

const chaptersOf = (frames: readonly ReplayFrame[], mode: TimeMode) => {
    const byStart = new Map<number, string[]>();
    for (const frame of frames) {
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

export function ReplayControls({ frames, playback }: ReplayControlsProps) {
    const { offset, mode, playing, length, dispatch } = playback;
    const chapters = chaptersOf(frames, mode);
    return (
        <div
            role="group"
            aria-label={REPLAY_COPY.controls}
            className="flex flex-wrap items-center gap-3"
        >
            <div className="flex items-center gap-1">
                <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label={REPLAY_COPY.stepBack}
                    onClick={() =>
                        dispatch({ type: "step", direction: "back" })
                    }
                >
                    <ChevronLeft />
                </Button>
                <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label={playing ? REPLAY_COPY.pause : REPLAY_COPY.play}
                    onClick={() => dispatch({ type: "toggle" })}
                >
                    {playing ? <Pause /> : <Play />}
                </Button>
                <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label={REPLAY_COPY.stepForward}
                    onClick={() =>
                        dispatch({ type: "step", direction: "forward" })
                    }
                >
                    <ChevronRight />
                </Button>
            </div>
            <MediaScrubber
                aria-label={REPLAY_COPY.scrubber}
                className="min-w-48 flex-1"
                duration={length}
                value={offset}
                chapters={chapters}
                keyStep={1}
                largeKeyStep={10}
                onValueChange={(next) =>
                    dispatch({ type: "seek", offset: next })
                }
            />
        </div>
    );
}
