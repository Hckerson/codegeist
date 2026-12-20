import { Avatar } from "@base-ui/react/avatar";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { ease } from "@/lib/motion";
import type { ActivityActor, ActivityTone } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { initials } from "@/lib/utils/initials";

const TONE_CLASS: Record<ActivityTone, string> = {
    neutral: "text-text-secondary",
    success: "text-success",
    warning: "text-warning",
    danger: "text-error",
    info: "text-info",
};

export type TimelineNodeProps = {
    icon?: ReactNode | undefined;
    actor?: ActivityActor | undefined;
    tone?: ActivityTone | undefined;
    fresh?: boolean | undefined;
    reduce?: boolean | undefined;
};

export function TimelineNode({
    icon,
    actor,
    tone = "neutral",
    fresh = false,
    reduce = false,
}: TimelineNodeProps) {
    const arriving = fresh && !reduce;
    return (
        <span className="relative grid size-6 place-items-center">
            {arriving && (
                <motion.span
                    aria-hidden
                    className="border-text-muted absolute inset-0 rounded-full border"
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: 1.9, opacity: 0 }}
                    transition={{ duration: 0.8, ease: ease.out, delay: 0.2 }}
                />
            )}
            <motion.span
                initial={arriving ? { scale: 0.6 } : false}
                animate={{ scale: 1 }}
                transition={{
                    type: "spring",
                    stiffness: 520,
                    damping: 30,
                    mass: 0.7,
                    delay: 0.08,
                }}
                className={cn(
                    "border-border bg-card relative grid size-6 place-items-center overflow-hidden rounded-full border",
                    !actor && TONE_CLASS[tone],
                    tone !== "neutral" && !actor && "border-current/30",
                )}
            >
                {actor ? (
                    <Avatar.Root className="bg-wash-active text-stealth-9-5 text-text-secondary grid size-full place-items-center font-medium select-none">
                        <Avatar.Image
                            src={actor.avatarSrc}
                            alt=""
                            width={24}
                            height={24}
                            className="col-start-1 row-start-1 size-full object-cover"
                        />
                        <Avatar.Fallback className="col-start-1 row-start-1">
                            {initials(actor.name)}
                        </Avatar.Fallback>
                    </Avatar.Root>
                ) : (
                    <span className="grid place-items-center [&>svg]:size-3.5">
                        {icon ?? (
                            <span className="size-1.5 rounded-full bg-current" />
                        )}
                    </span>
                )}
            </motion.span>
        </span>
    );
}
