import { TIMELINE_LANES } from "@shared/replay";
import { REPLAY_COPY } from "@/lib/constants";
import { latestInLane } from "@/lib/replay/lanes";
import type { ReplayFrame, TimeMode } from "@/lib/types/replay";
import { cn } from "@/lib/utils/cn";

type LaneNowListProps = {
    frames: readonly ReplayFrame[];
    offset: number;
    mode: TimeMode;
};

export function LaneNowList({ frames, offset, mode }: LaneNowListProps) {
    return (
        <dl className="border-border m-0 grid grid-cols-1 gap-x-6 gap-y-3 border-t px-5 py-4 @min-[42rem]:grid-cols-2 @2xl:px-6 @min-[84rem]:grid-cols-4">
            {TIMELINE_LANES.map((lane) => {
                const latest = latestInLane(frames, lane, offset, mode);
                return (
                    <div key={lane} className="min-w-0">
                        <dt className="text-text-muted text-lanes-label tracking-demo-5 truncate">
                            {REPLAY_COPY.lanes[lane]}
                        </dt>
                        <dd className="text-lanes-value tracking-lanes-tight m-0 mt-0.5 flex items-center gap-1.5">
                            <span
                                aria-hidden="true"
                                className={cn(
                                    "size-1.5 shrink-0 rounded-full",
                                    latest ? "bg-accent" : "bg-text-muted",
                                )}
                            />
                            <span
                                className={cn(
                                    "truncate",
                                    latest ? "text-text" : "text-text-muted",
                                )}
                            >
                                {latest?.event.summary ??
                                    REPLAY_COPY.notStarted}
                            </span>
                        </dd>
                    </div>
                );
            })}
        </dl>
    );
}
