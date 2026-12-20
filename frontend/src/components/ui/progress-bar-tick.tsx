import { motion } from "motion/react";
import { ease } from "@/lib/motion";

export function ProgressBarTick({ reduce }: { reduce: boolean }) {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
        >
            <motion.path
                d="M3.5 8.5 6.5 11.5 12.5 4.5"
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.32, ease: ease.out, delay: 0.06 }}
            />
        </svg>
    );
}
