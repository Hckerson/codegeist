import { motion } from "motion/react";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils/cn";

const STILL = { duration: 0 };

export function UnreadDividerLine({
    side,
    gone,
    dim,
    reduce,
}: {
    side: "start" | "end";
    gone: boolean;
    dim: boolean;
    reduce: boolean;
}) {
    const travel = reduce ? { scaleX: STILL } : {};
    return (
        <motion.span
            aria-hidden
            className={cn(
                "duration-demo-500 ease-in-out h-px flex-1 transition-colors",
                dim ? "bg-border-light" : "bg-border",
                side === "start"
                    ? "origin-right rtl:origin-left"
                    : "origin-left rtl:origin-right",
            )}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
                gone
                    ? { scaleX: reduce ? 1 : 0, opacity: 0 }
                    : { scaleX: 1, opacity: 1 }
            }
            transition={
                gone
                    ? { duration: reduce ? 0.2 : 0.3, ease: ease.in, ...travel }
                    : {
                          duration: reduce ? 0.2 : 0.55,
                          ease: ease.out,
                          delay: reduce ? 0 : 0.06,
                          ...travel,
                      }
            }
        />
    );
}
