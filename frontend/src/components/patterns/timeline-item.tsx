import { motion } from "motion/react";
import type { ReactNode } from "react";
import { TimelineDetails } from "@/components/patterns/timeline-details";
import { TimelineNode } from "@/components/patterns/timeline-node";
import { TIMELINE_LOCALE } from "@/lib/constants";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { ease } from "@/lib/motion";
import { timelineEnter, timelineExit } from "@/lib/timeline/enter";
import { absoluteLabel, timeLabel, toDate, useNow } from "@/lib/timeline/time";
import type { ActivityEvent } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export type TimelineItemProps = {
    event: ActivityEvent;
    time?: ReactNode | undefined;
    locale?: string | undefined;
    fresh?: boolean | undefined;
    first?: boolean | undefined;
    last?: boolean | undefined;
    className?: string | undefined;
};

export function TimelineItem({
    event,
    time,
    locale = TIMELINE_LOCALE,
    fresh = false,
    first = false,
    last = false,
    className,
}: TimelineItemProps) {
    const { title, description, details, icon, actor, tone } = event;
    const now = useNow();
    const reduce = useReducedMotion();
    const at = toDate(event.date);

    return (
        <motion.li
            {...timelineEnter(reduce)}
            exit={timelineExit}
            className={cn("relative", className)}
        >
            <span
                aria-hidden
                className={cn(
                    "bg-border absolute start-[11.5px] w-px",
                    first ? "top-3" : "top-0",
                    last ? "h-3" : "bottom-0",
                    first && last && "hidden",
                )}
            />
            <motion.div
                initial={
                    fresh && !reduce ? { y: -6, filter: "blur(2px)" } : false
                }
                animate={{ y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.34, ease: ease.out }}
                className="relative grid grid-cols-[24px_minmax(0,1fr)] gap-x-3 pb-4"
            >
                <TimelineNode
                    icon={icon}
                    actor={actor}
                    tone={tone}
                    fresh={fresh}
                    reduce={reduce}
                />
                <div className="min-w-0 pt-0.5">
                    <div className="flex items-baseline gap-3">
                        <p className="text-text min-w-0 flex-1 leading-5 text-pretty [&_b]:font-medium [&_strong]:font-medium">
                            {title}
                        </p>
                        <time
                            dateTime={at.toISOString()}
                            title={absoluteLabel(at, now, locale)}
                            suppressHydrationWarning
                            className="text-stealth-12 text-text-muted shrink-0 leading-5 whitespace-nowrap tabular-nums"
                        >
                            {time ?? timeLabel(at, now, locale)}
                        </time>
                    </div>
                    {description ? (
                        <p className="text-stealth-12-5 text-text-secondary mt-0.5 leading-4.5 text-pretty">
                            {description}
                        </p>
                    ) : null}
                    {details ? (
                        <TimelineDetails>{details}</TimelineDetails>
                    ) : null}
                </div>
            </motion.div>
        </motion.li>
    );
}
