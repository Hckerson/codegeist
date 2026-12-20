import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CopyButtonGlyph } from "@/components/ui/copy-button-glyph";
import { useCopy } from "@/lib/hooks/use-copy";
import { ease, spring } from "@/lib/motion";
import type { CopyValue } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export type CopyButtonProps = Omit<
    React.ComponentProps<"button">,
    "value" | "children" | "onCopy"
> & {
    value: CopyValue;
    label?: string | undefined;
    copiedLabel?: string | undefined;
    failedLabel?: string | undefined;
    iconOnly?: boolean | undefined;
    size?: "sm" | "md" | undefined;
    variant?: "secondary" | "ghost" | undefined;
    timeout?: number | undefined;
    onCopied?: ((text: string) => void) | undefined;
    onError?: ((error: unknown) => void) | undefined;
};

export function CopyButton({
    value,
    label = "Copy",
    copiedLabel = "Copied",
    failedLabel = "Failed",
    iconOnly = false,
    size = "md",
    variant = "secondary",
    timeout = 2000,
    onCopied,
    onError,
    disabled,
    className,
    onClick,
    ...rest
}: CopyButtonProps) {
    const { state, copy } = useCopy({ timeout, onCopied, onError });
    const reduce = useReducedMotion();
    const empty = value === "";
    const text =
        state === "copied"
            ? copiedLabel
            : state === "failed"
              ? failedLabel
              : label;

    const enter = reduce
        ? { opacity: 0 }
        : { opacity: 0, y: 6, filter: "blur(2px)" };
    const leave = reduce
        ? { opacity: 0 }
        : { opacity: 0, y: -6, filter: "blur(2px)" };

    return (
        <>
            <button
                type="button"
                data-state={state}
                data-size={size}
                data-variant={variant}
                disabled={disabled || empty}
                aria-label={iconOnly ? text : undefined}
                onClick={(e) => {
                    onClick?.(e);
                    if (!e.defaultPrevented) copy(value);
                }}
                className={cn(
                    "group/copy tracking-demo-5 relative inline-flex shrink-0 items-center justify-center font-medium select-none",
                    "duration-demo-150 active:duration-demo-75 ease-tailwind-out transition-[background-color,border-color,color,scale] active:scale-[0.97]",
                    "disabled:pointer-events-none disabled:opacity-50",
                    size === "sm"
                        ? "text-stealth-12 h-7 gap-1.5 rounded-demo-md"
                        : "text-stealth-12-5 rounded-demo-lg h-8 gap-2",
                    iconOnly
                        ? size === "sm"
                            ? "w-7"
                            : "w-8"
                        : size === "sm"
                          ? "px-2"
                          : "px-2.5",
                    iconOnly &&
                        "before:absolute before:-inset-2 before:content-[''] pointer-fine:before:hidden",
                    variant === "secondary"
                        ? "border-border bg-background text-text hover:border-wash-active hover:bg-wash-hover shadow-soft border"
                        : "text-text-secondary hover:bg-wash-hover hover:text-text",
                    state === "failed" && "text-error hover:text-error",
                    className,
                )}
                {...rest}
            >
                <span className="relative grid size-4 place-items-center">
                    <AnimatePresence initial={false}>
                        <motion.span
                            key={state}
                            className="absolute inset-0 grid place-items-center"
                            initial={
                                reduce
                                    ? { opacity: 0 }
                                    : {
                                          opacity: 0,
                                          scale: 0.5,
                                          filter: "blur(3px)",
                                      }
                            }
                            animate={{
                                opacity: 1,
                                scale: 1,
                                filter: "blur(0px)",
                            }}
                            exit={
                                reduce
                                    ? { opacity: 0 }
                                    : {
                                          opacity: 0,
                                          scale: 0.5,
                                          filter: "blur(3px)",
                                      }
                            }
                            transition={
                                reduce ? { duration: 0.15 } : spring.pop
                            }
                        >
                            <CopyButtonGlyph state={state} reduce={!!reduce} />
                        </motion.span>
                    </AnimatePresence>
                </span>

                {!iconOnly && (
                    <span className="grid overflow-hidden py-1 text-start">
                        {[label, copiedLabel, failedLabel].map((l, i) => (
                            <span
                                key={i}
                                aria-hidden
                                className="invisible col-start-1 row-start-1"
                            >
                                {l}
                            </span>
                        ))}
                        <AnimatePresence initial={false}>
                            <motion.span
                                key={state}
                                className="col-start-1 row-start-1"
                                initial={enter}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    filter: "blur(0px)",
                                }}
                                exit={leave}
                                transition={{
                                    duration: reduce ? 0.15 : 0.22,
                                    ease: ease.out,
                                }}
                            >
                                {text}
                            </motion.span>
                        </AnimatePresence>
                    </span>
                )}
            </button>
            <span role="status" aria-live="polite" className="sr-only">
                {state === "copied"
                    ? copiedLabel
                    : state === "failed"
                      ? failedLabel
                      : ""}
            </span>
        </>
    );
}
