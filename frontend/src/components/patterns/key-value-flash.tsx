import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { ease } from "@/lib/motion";
import type { KeyValueFlashTone } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export function KeyValueFlash({
    token,
    tone,
}: {
    token: number;
    tone: KeyValueFlashTone;
}) {
    const reduce = useReducedMotion();
    if (!token) return null;
    return (
        <motion.span
            key={token}
            aria-hidden
            className={cn(
                "rounded-demo-md pointer-events-none absolute -inset-x-1 -inset-y-0.5 -z-1",
                tone === "saved" ? "bg-success-light" : "bg-wash-active",
            )}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{
                duration: reduce ? 0.3 : 0.9,
                ease: ease.outQuart,
                delay: 0.2,
            }}
        />
    );
}
