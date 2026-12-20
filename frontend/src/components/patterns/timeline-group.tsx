import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { timelineEnter, timelineExit } from "@/lib/timeline/enter";
import { cn } from "@/lib/utils/cn";

export type TimelineGroupProps = {
    label: string;
    dateTime?: string | undefined;
    sticky?: boolean | undefined;
    railAbove?: boolean | undefined;
    children: ReactNode;
    className?: string | undefined;
};

export function TimelineGroup({
    label,
    dateTime,
    sticky = true,
    railAbove = false,
    children,
    className,
}: TimelineGroupProps) {
    const reduce = useReducedMotion();
    return (
        <motion.section
            aria-label={label}
            {...timelineEnter(reduce)}
            exit={timelineExit}
            className={cn("text-stealth-13", className)}
        >
            <h3
                className={cn(
                    "text-stealth-2xs tracking-demo-caps text-text-muted relative z-1 flex h-8 items-center ps-9 font-mono uppercase",
                    sticky &&
                        "sticky top-0 bg-(--timeline-surface,var(--colors-background-muted))",
                    railAbove &&
                        "before:bg-border before:absolute before:start-[11.5px] before:top-0 before:bottom-0 before:w-px",
                )}
            >
                {dateTime ? (
                    <time dateTime={dateTime} suppressHydrationWarning>
                        {label}
                    </time>
                ) : (
                    <span suppressHydrationWarning>{label}</span>
                )}
            </h3>
            <ol>
                <AnimatePresence initial={false}>{children}</AnimatePresence>
            </ol>
        </motion.section>
    );
}
