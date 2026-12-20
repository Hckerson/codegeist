import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { cn } from "@/lib/utils/cn";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function group(n: number) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function LiveIndicator({
    viewers,
    reconnecting = false,
    label = "Live",
    className,
    ref,
}: {
    viewers?: number | undefined;
    reconnecting?: boolean | undefined;
    label?: string | undefined;
    className?: string | undefined;
    ref?: React.Ref<HTMLSpanElement> | undefined;
}) {
    const reduceMotion = useReducedMotion();
    const count = viewers ?? 0;
    const [prev, setPrev] = useState(count);
    const [direction, setDirection] = useState(1);
    if (prev !== count) {
        setDirection(count > prev ? 1 : -1);
        setPrev(count);
    }
    const custom = { direction, reduceMotion };
    const chars = group(count).split("");
    const status = reconnecting ? "Reconnecting" : label;

    return (
        <span
            ref={ref}
            className={cn(
                "bg-muted text-foreground shadow-raised relative inline-flex h-7 items-center gap-2 rounded-full ps-2.5 pe-3 text-sm font-medium select-none",
                className,
            )}
        >
            <span className="sr-only">
                {reconnecting
                    ? "Reconnecting"
                    : viewers === undefined
                      ? label
                      : `${label}, about ${group(count)} watching`}
            </span>

            <span
                aria-hidden
                className="relative grid size-2 place-items-center"
            >
                {!reconnecting && !reduceMotion && (
                    <span className="bg-destructive absolute inset-0 [animation:live-indicator-sonar_2.4s_cubic-bezier(0.23,1,0.32,1)_infinite] rounded-full" />
                )}
                <span
                    className={cn(
                        "duration-demo-200 ease-tailwind-out relative size-2 rounded-full border-[1.5px] transition-[background-color,border-color]",
                        reconnecting
                            ? "border-muted-foreground bg-transparent motion-safe:[animation:live-indicator-blink_1s_ease-in-out_infinite]"
                            : "border-destructive bg-destructive motion-safe:[animation:live-indicator-breathe_2.4s_ease-in-out_infinite]",
                    )}
                />
            </span>

            <span aria-hidden className="grid">
                <AnimatePresence initial={false} mode="popLayout">
                    <motion.span
                        key={status}
                        className="col-start-1 row-start-1 whitespace-nowrap"
                        initial={{
                            opacity: 0,
                            filter: reduceMotion ? "blur(0px)" : "blur(4px)",
                        }}
                        animate={{
                            opacity: 1,
                            filter: "blur(0px)",
                            transition: { duration: 0.22, ease: EASE_OUT },
                        }}
                        exit={{
                            opacity: 0,
                            filter: reduceMotion ? "blur(0px)" : "blur(4px)",
                            transition: { duration: 0.12, ease: EASE_OUT },
                        }}
                    >
                        {status}
                    </motion.span>
                </AnimatePresence>
            </span>

            {viewers === undefined ? null : (
                <>
                    <span aria-hidden className="bg-border h-3 w-px" />

                    <span
                        aria-hidden
                        className={cn(
                            "text-muted-foreground duration-demo-200 ease-tailwind-out flex items-center gap-1 tabular-nums transition-opacity",
                            reconnecting && "opacity-50",
                        )}
                    >
                        <svg
                            viewBox="0 0 16 16"
                            className="size-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.4}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" />
                            <circle cx="8" cy="8" r="2" />
                        </svg>
                        <span className="flex">
                            {chars.map((char, i) => (
                                <span
                                    key={chars.length - i}
                                    className="inline-grid overflow-hidden"
                                >
                                    <AnimatePresence
                                        initial={false}
                                        custom={custom}
                                    >
                                        <motion.span
                                            key={char}
                                            custom={custom}
                                            variants={ROLL}
                                            initial="enter"
                                            animate="center"
                                            exit="exit"
                                            className="col-start-1 row-start-1"
                                        >
                                            {char}
                                        </motion.span>
                                    </AnimatePresence>
                                </span>
                            ))}
                        </span>
                    </span>
                </>
            )}
        </span>
    );
}

type Roll = { direction: number; reduceMotion: boolean | null };

const ROLL = {
    enter: ({ direction, reduceMotion }: Roll) => ({
        y: reduceMotion ? "0%" : `${direction * 100}%`,
        opacity: 0,
    }),
    center: {
        y: "0%",
        opacity: 1,
        transition: { duration: 0.3, ease: EASE_OUT },
    },
    exit: ({ direction, reduceMotion }: Roll) => ({
        y: reduceMotion ? "0%" : `${direction * -100}%`,
        opacity: 0,
        transition: { duration: 0.22, ease: EASE_OUT },
    }),
};
