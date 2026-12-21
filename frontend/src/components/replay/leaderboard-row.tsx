import type { Format } from "@number-flow/react";
import { motion, useReducedMotion } from "motion/react";
import { LeaderboardMove } from "@/components/replay/leaderboard-move";
import { ResponderAvatar } from "@/components/replay/responder-avatar";
import { NumberFlow } from "@/components/ui/number-flow";
import {
    LEADERBOARD_MOVE_WASH_DELAY_S,
    LEADERBOARD_MOVE_WASH_S,
    REPLAY_COPY,
} from "@/lib/constants";
import { ease, spring } from "@/lib/motion";
import type { RankedEntry } from "@/lib/types/replay";
import { cn } from "@/lib/utils/cn";

type LeaderboardRowProps = {
    entry: RankedEntry;
    isYou: boolean;
    move: number | undefined;
    tick: number;
    locale: string;
    format?: Format | undefined;
    suffix?: string | undefined;
};

export function LeaderboardRow({
    entry,
    isYou,
    move,
    tick,
    locale,
    format,
    suffix,
}: LeaderboardRowProps) {
    const reduce = useReducedMotion();
    return (
        <motion.li
            layout={reduce ? false : "position"}
            layoutId={`row-${entry.id}`}
            transition={{ layout: spring.soft }}
            initial={false}
            data-you={isYou || undefined}
            style={{ zIndex: move !== undefined && move > 0 ? 1 : 0 }}
            className={cn(
                "rounded-demo-lg relative grid h-11 grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-2.5 px-2.5",
                isYou
                    ? "bg-background-muted"
                    : "bg-[var(--leaderboard-surface,var(--colors-raised))]",
            )}
        >
            {move !== undefined ? (
                <motion.span
                    key={`${tick}`}
                    aria-hidden
                    className={cn(
                        "rounded-demo-lg pointer-events-none absolute inset-0",
                        move > 0 ? "bg-success-light" : "bg-error-light",
                    )}
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{
                        duration: LEADERBOARD_MOVE_WASH_S,
                        ease: ease.outQuart,
                        delay: LEADERBOARD_MOVE_WASH_DELAY_S,
                    }}
                />
            ) : null}
            <span className="relative flex items-center gap-1">
                <span
                    className={cn(
                        "text-stealth-12 min-w-5 font-mono tabular-nums",
                        entry.rank <= 3 ? "text-text" : "text-text-muted",
                    )}
                >
                    <NumberFlow
                        value={entry.rank}
                        animated={!reduce}
                        locales={locale}
                    />
                </span>
                <LeaderboardMove move={move} tick={tick} />
            </span>
            <span className="relative flex min-w-0 items-center gap-2.5">
                <ResponderAvatar name={entry.name} src={entry.avatar} />
                <span className="flex min-w-0 flex-col">
                    <span className="text-text text-stealth-13 tracking-demo-5 truncate font-medium">
                        {entry.name}
                    </span>
                    {entry.meta || isYou ? (
                        <span className="text-text-muted text-stealth-11-5 flex min-w-0 items-center gap-1.5">
                            {isYou ? (
                                <span className="border-border text-text-secondary text-stealth-2xs rounded-demo-sm shrink-0 border px-1">
                                    {REPLAY_COPY.you}
                                </span>
                            ) : null}
                            {entry.meta ? (
                                <span className="truncate">{entry.meta}</span>
                            ) : null}
                        </span>
                    ) : null}
                </span>
            </span>
            <span className="relative flex items-center justify-end">
                <NumberFlow
                    value={entry.score}
                    format={format}
                    suffix={suffix}
                    locales={locale}
                    animated={!reduce}
                    className="text-text text-stealth-13 text-end tabular-nums"
                />
            </span>
        </motion.li>
    );
}
