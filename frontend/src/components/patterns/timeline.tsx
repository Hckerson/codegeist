import { AnimatePresence } from "motion/react";
import {
    Children,
    useMemo,
    useState,
    type ComponentProps,
    type ReactNode,
} from "react";
import { TimelineGroup } from "@/components/patterns/timeline-group";
import { TimelineItem } from "@/components/patterns/timeline-item";
import { TimelineShowOlder } from "@/components/patterns/timeline-show-older";
import { TimelineSkeleton } from "@/components/patterns/timeline-skeleton";
import { PATTERNS_COPY, TIMELINE_LOCALE } from "@/lib/constants";
import { groupByDay, isFresh, snapshotHistory } from "@/lib/timeline/group";
import { useNow } from "@/lib/timeline/time";
import type { ActivityEvent, ActivityHistory } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export type TimelineProps = Omit<ComponentProps<"div">, "children"> & {
    events?: ActivityEvent[] | undefined;
    children?: ReactNode | undefined;
    locale?: string | undefined;
    stickyHeaders?: boolean | undefined;
    loading?: boolean | undefined;
    empty?: ReactNode | undefined;
    hasMore?: boolean | undefined;
    onLoadMore?: (() => void) | undefined;
    loadingMore?: boolean | undefined;
};

export function Timeline({
    events,
    children,
    locale = TIMELINE_LOCALE,
    stickyHeaders = true,
    loading = false,
    empty = PATTERNS_COPY.noActivity,
    hasMore = false,
    onLoadMore,
    loadingMore = false,
    className,
    ...rest
}: TimelineProps) {
    const now = useNow();
    const list = useMemo(() => events ?? [], [events]);
    const [history, setHistory] = useState<ActivityHistory | null>(null);
    if (!loading && history === null) setHistory(snapshotHistory(list));

    const groups = useMemo(
        () => groupByDay(list, now, locale),
        [list, now, locale],
    );

    if (loading) return <TimelineSkeleton className={className} {...rest} />;
    const composed = events === undefined;
    if (composed ? Children.count(children) === 0 : list.length === 0)
        return (
            <div
                className={cn(
                    "text-stealth-13 text-text-muted flex items-center gap-3 py-2",
                    className,
                )}
                {...rest}
            >
                <span
                    aria-hidden
                    className="border-border-dark ms-2 me-1 size-2 shrink-0 rounded-full border border-dashed"
                />
                {empty}
            </div>
        );

    return (
        <div
            data-slot="timeline"
            className={cn("text-stealth-13 relative", className)}
            {...rest}
        >
            <AnimatePresence
                key={composed ? "composed" : now === null ? "server" : "client"}
                initial={false}
            >
                {composed
                    ? children
                    : groups.map((group, groupIndex) => (
                          <TimelineGroup
                              key={group.key}
                              label={group.label}
                              sticky={stickyHeaders}
                              railAbove={groupIndex > 0}
                          >
                              {group.items.map((event, index) => (
                                  <TimelineItem
                                      key={event.id}
                                      event={event}
                                      locale={locale}
                                      fresh={isFresh(history, event)}
                                      first={groupIndex === 0 && index === 0}
                                      last={
                                          groupIndex === groups.length - 1 &&
                                          index === group.items.length - 1 &&
                                          !hasMore
                                      }
                                  />
                              ))}
                          </TimelineGroup>
                      ))}
            </AnimatePresence>
            {hasMore ? (
                <TimelineShowOlder
                    onLoadMore={onLoadMore}
                    loadingMore={loadingMore}
                />
            ) : null}
        </div>
    );
}
