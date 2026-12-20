import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { ease } from "@/lib/motion";

export function KeyValueDrawnMark({ d }: { d: string }) {
    const reduce = useReducedMotion();
    return (
        <svg
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
        >
            <motion.path
                d={d}
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.28, ease: ease.out, delay: 0.04 }}
            />
        </svg>
    );
}
