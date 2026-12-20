import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
    LEADERBOARD_ARROW_EXIT_S,
    LEADERBOARD_ARROW_REDUCED_S,
    REPLAY_COPY,
} from "@/lib/constants";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils/cn";

export function LeaderboardMove({
    move,
    tick,
}: {
    move: number | undefined;
    tick: number;
}) {
    const reduce = useReducedMotion();
    return (
        <span className="relative grid w-6 place-items-start">
            <AnimatePresence initial={false} mode="popLayout">
                {move !== undefined ? (
                    <motion.span
                        key={`${tick}-${move}`}
                        className={cn(
                            "text-stealth-11 flex items-center gap-0.5 tabular-nums",
                            move > 0 ? "text-success" : "text-error",
                        )}
                        initial={
                            reduce
                                ? { opacity: 0 }
                                : {
                                      opacity: 0,
                                      y: move > 0 ? 6 : -6,
                                      scale: 0.8,
                                  }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{
                            opacity: 0,
                            transition: { duration: LEADERBOARD_ARROW_EXIT_S },
                        }}
                        transition={
                            reduce
                                ? { duration: LEADERBOARD_ARROW_REDUCED_S }
                                : spring.pop
                        }
                    >
                        <svg
                            width="8"
                            height="8"
                            viewBox="0 0 8 8"
                            aria-hidden
                            className={move < 0 ? "rotate-180" : ""}
                        >
                            <path d="M4 1.5 7 6H1z" fill="currentColor" />
                        </svg>
                        {Math.abs(move)}
                        <span className="sr-only">
                            {move > 0
                                ? REPLAY_COPY.placesUp
                                : REPLAY_COPY.placesDown}
                        </span>
                    </motion.span>
                ) : null}
            </AnimatePresence>
        </span>
    );
}
