import { motion } from "motion/react";
import { ease } from "@/lib/motion";
import type { CopyState } from "@/lib/types";

export function CopyButtonGlyph({
    state,
    reduce,
}: {
    state: CopyState;
    reduce: boolean;
}) {
    const draw = reduce
        ? {}
        : {
              initial: { pathLength: 0 },
              animate: { pathLength: 1 },
              transition: { duration: 0.32, ease: ease.out, delay: 0.04 },
          };
    const common = {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.4,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        "aria-hidden": true,
    };
    if (state === "copied")
        return (
            <svg {...common}>
                <motion.path d="M3.5 8.5 6.5 11.5 12.5 4.5" {...draw} />
            </svg>
        );
    if (state === "failed")
        return (
            <svg {...common}>
                <motion.path d="m4.5 4.5 7 7" {...draw} />
                <motion.path
                    d="m11.5 4.5-7 7"
                    {...draw}
                    transition={{ ...draw.transition, delay: 0.12 }}
                />
            </svg>
        );
    return (
        <svg
            {...common}
            className="duration-demo-200 ease-tailwind-out transition-transform group-hover/copy:-translate-y-px"
        >
            <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.75" />
            <path d="M10.5 5.5V4.25A1.25 1.25 0 0 0 9.25 3h-5A1.25 1.25 0 0 0 3 4.25v5A1.25 1.25 0 0 0 4.25 10.5H5.5" />
        </svg>
    );
}
