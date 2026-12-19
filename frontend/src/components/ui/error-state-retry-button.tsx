import { Button } from "@base-ui/react/button";
import { AnimatePresence, motion } from "motion/react";
import { strokeSvgProps } from "@/lib/icons/stroke-props";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils/cn";

export function ErrorStateRetryButton({
    label,
    inline,
    pending,
    spinning,
    reduce,
    onRetry,
}: {
    label: string;
    inline: boolean;
    pending: boolean;
    spinning: boolean;
    reduce: boolean;
    onRetry: () => void;
}) {
    return (
        <Button
            onClick={onRetry}
            disabled={pending}
            focusableWhenDisabled
            aria-busy={pending || undefined}
            className={cn(
                "group/retry relative inline-flex shrink-0 items-center justify-center font-medium select-none",
                "focus-visible:outline-focus outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-solid",
                "duration-fast active:duration-fast transition-[background-color,border-color,color,scale] ease-out",
                inline
                    ? "text-text hover:bg-wash-hover h-7 gap-1.5 rounded-md px-2 text-xs"
                    : "border-border bg-background text-text hover:border-wash-active hover:bg-wash-hover h-8 gap-2 rounded-lg border px-3 text-xs shadow-md",
                pending ? "cursor-default" : "active:scale-[0.97]",
                inline &&
                    "before:absolute before:-inset-x-1 before:-inset-y-2 before:content-[''] pointer-fine:before:hidden",
            )}
        >
            <span className="relative grid size-3.5 place-items-center">
                <AnimatePresence initial={false}>
                    <motion.span
                        key={spinning ? "spin" : "idle"}
                        className="absolute inset-0 grid place-items-center"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{
                            opacity: 0,
                            scale: 0.5,
                            transition: { duration: 0.1 },
                        }}
                        transition={
                            reduce
                                ? { duration: 0.12, scale: { duration: 0 } }
                                : spring.pop
                        }
                    >
                        {spinning ? (
                            <svg
                                {...strokeSvgProps}
                                className="size-3.5 animate-spin [animation-duration:0.8s]"
                            >
                                <circle cx="8" cy="8" r="5.75" opacity="0.22" />
                                <path d="M8 2.25a5.75 5.75 0 0 1 5.75 5.75" />
                            </svg>
                        ) : (
                            <svg
                                {...strokeSvgProps}
                                className="duration-slow size-3.5 transition-transform ease-out group-hover/retry:-rotate-[60deg]"
                            >
                                <path d="M13 8a5 5 0 1 1-1.5-3.55M13 2.75V5h-2.25" />
                            </svg>
                        )}
                    </motion.span>
                </AnimatePresence>
            </span>
            {label}
        </Button>
    );
}
