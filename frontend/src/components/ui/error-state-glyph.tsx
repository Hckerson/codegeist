import { motion } from "motion/react";
import { strokeSvgProps } from "@/lib/icons/stroke-props";
import { ease, spring } from "@/lib/motion";
import type { ErrorStateTone } from "@/lib/types";

export function ErrorStateGlyph({
    tone,
    small,
    attempt,
    reduce,
}: {
    tone: ErrorStateTone;
    small?: boolean | undefined;
    attempt: number;
    reduce: boolean;
}) {
    const draw = {
        initial: { pathLength: 0 },
        animate: { pathLength: 1 },
        transition: reduce
            ? { duration: 0 }
            : { duration: 0.34, ease: ease.out, delay: 0.05 },
    };
    return (
        <motion.svg
            key={attempt}
            {...strokeSvgProps}
            className={small ? "size-3.5" : "size-4"}
            initial={{ scale: attempt > 1 && !reduce ? 0.7 : 1 }}
            animate={{ scale: 1 }}
            transition={spring.pop}
        >
            {tone === "warning" ? (
                <>
                    <path d="M7.1 2.9a1 1 0 0 1 1.8 0l5 9.1a1 1 0 0 1-.9 1.5H3a1 1 0 0 1-.9-1.5z" />
                    <motion.path d="M8 6.25v3" {...(attempt > 1 ? draw : {})} />
                    <circle
                        cx="8"
                        cy="11.1"
                        r=".6"
                        fill="currentColor"
                        stroke="none"
                    />
                </>
            ) : (
                <>
                    <circle cx="8" cy="8" r="5.75" />
                    <motion.path d="M8 5v3.5" {...(attempt > 1 ? draw : {})} />
                    <circle
                        cx="8"
                        cy="10.9"
                        r=".6"
                        fill="currentColor"
                        stroke="none"
                    />
                </>
            )}
        </motion.svg>
    );
}
