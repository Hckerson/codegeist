import { motion } from "motion/react";
import { ease } from "@/lib/motion";
import type { EmptyStateVariant } from "@/lib/types";

export function EmptyStateGlyph({
    variant,
    reduce,
}: {
    variant: EmptyStateVariant;
    reduce: boolean;
}) {
    const draw = (delay: number, duration = 0.4) => ({
        initial: { pathLength: 0 },
        animate: { pathLength: 1 },
        transition: reduce
            ? { duration: 0 }
            : { duration, ease: ease.out, delay },
    });
    const props = {
        width: 20,
        height: 20,
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.25,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
    };

    if (variant === "first-use")
        return (
            <svg {...props}>
                <motion.rect
                    x="2.75"
                    y="2.75"
                    width="10.5"
                    height="10.5"
                    rx="2.25"
                    {...draw(0.12, 0.5)}
                />
                <motion.path d="M8 5.5v5M5.5 8h5" {...draw(0.4, 0.26)} />
            </svg>
        );
    if (variant === "no-results")
        return (
            <svg {...props}>
                <motion.circle cx="7" cy="7" r="4.25" {...draw(0.12, 0.5)} />
                <motion.path d="m10.25 10.25 3 3" {...draw(0.46, 0.2)} />
                <motion.path d="M5.6 7h2.8" {...draw(0.58, 0.18)} />
            </svg>
        );
    if (variant === "inbox-zero")
        return (
            <svg {...props}>
                <motion.circle cx="8" cy="8" r="5.75" {...draw(0.1, 0.5)} />
                <motion.path
                    d="m5.5 8.25 1.75 1.75 3.25-3.75"
                    {...draw(0.42, 0.32)}
                />
            </svg>
        );
    return (
        <svg {...props}>
            <motion.path
                d="M2.5 9.5 4 3.75h8L13.5 9.5v3a.75.75 0 0 1-.75.75H3.25a.75.75 0 0 1-.75-.75z"
                {...draw(0.12, 0.55)}
            />
            <motion.path
                d="M2.5 9.5h3l.75 1.5h3.5l.75-1.5h3"
                {...draw(0.42, 0.3)}
            />
        </svg>
    );
}
