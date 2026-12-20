import type { CSSProperties, ReactNode } from "react";
import { TimelineGap } from "@/components/patterns/timeline-gap";
import { TimelineGroup } from "@/components/patterns/timeline-group";
import { TimelineItem } from "@/components/patterns/timeline-item";
import { REPLAY_COPY } from "@/lib/constants";
import { CreditCard, File, Hash, User } from "@/lib/icons";
import { buildTimeline, groupTimeline } from "@/lib/replay/timeline";
import type { ActivityTone } from "@/lib/types";
import type { ReplayFrame, TimelineLane } from "@/lib/types/replay";

const LANE_ICONS: Record<TimelineLane, ReactNode> = {
    jira: <Hash />,
    confluence: <File />,
    people: <User />,
    money: <CreditCard />,
};

const TONES = { alert: "danger", neutral: "neutral" } as const satisfies Record<
    string,
    ActivityTone
>;

const SURFACE = {
    "--timeline-surface": "var(--colors-background)",
} as CSSProperties;

export function ReplayTimeline({ frames }: { frames: readonly ReplayFrame[] }) {
    const days = groupTimeline(buildTimeline(frames));
    const lastKey = frames.at(-1)?.event.id;
    const firstKey = frames[0]?.event.id;
    return (
        <section
            aria-label={REPLAY_COPY.timeline}
            className="min-w-0"
            style={SURFACE}
        >
            <h2 className="text-h6 text-text">{REPLAY_COPY.timeline}</h2>
            <div className="mt-2">
                {days.map((day, index) => (
                    <TimelineGroup
                        key={day.key}
                        label={day.label}
                        dateTime={day.dateTime}
                        railAbove={index > 0}
                    >
                        {day.entries.map((entry) =>
                            entry.type === "gap" ? (
                                <TimelineGap
                                    key={entry.key}
                                    label={entry.label}
                                />
                            ) : (
                                <TimelineItem
                                    key={entry.key}
                                    event={{
                                        id: entry.frame.event.id,
                                        date: entry.frame.event.at,
                                        title: entry.frame.event.summary,
                                        icon: LANE_ICONS[
                                            entry.frame.event.lane
                                        ],
                                        tone: TONES[entry.tone],
                                    }}
                                    time={entry.clock}
                                    first={entry.key === firstKey}
                                    last={entry.key === lastKey}
                                    fresh={entry.key === lastKey}
                                />
                            ),
                        )}
                    </TimelineGroup>
                ))}
            </div>
        </section>
    );
}
