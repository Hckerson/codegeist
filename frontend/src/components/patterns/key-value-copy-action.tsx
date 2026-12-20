import { AnimatePresence, motion } from "motion/react";
import { KeyValueDrawnMark } from "@/components/patterns/key-value-drawn-mark";
import { KeyValueRowAction } from "@/components/patterns/key-value-row-action";
import { KEY_VALUE_DEFAULTS, PATTERNS_COPY } from "@/lib/constants";
import { useCopy } from "@/lib/hooks/use-copy";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { Copy } from "@/lib/icons";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils/cn";

const HIDDEN = { opacity: 0, scale: 0.5, filter: "blur(2px)" };

export function KeyValueCopyAction({
    text,
    label,
    onCopied,
}: {
    text: string;
    label: string;
    onCopied: () => void;
}) {
    const { state, copy } = useCopy({
        timeout: KEY_VALUE_DEFAULTS.copyTimeoutMs,
        onCopied,
    });
    const reduce = useReducedMotion();
    const name =
        state === "copied"
            ? PATTERNS_COPY.copied
            : state === "failed"
              ? PATTERNS_COPY.copyFailed
              : PATTERNS_COPY.copy(label);
    return (
        <>
            <KeyValueRowAction
                aria-label={name}
                title={name}
                onClick={() => void copy(text)}
                data-state={state}
                className={cn(
                    state !== "idle" && "opacity-100",
                    state === "copied" && "text-text",
                    state === "failed" && "text-error hover:text-error",
                )}
            >
                <AnimatePresence initial={false} mode="popLayout">
                    <motion.span
                        key={state}
                        className="grid place-items-center"
                        initial={reduce ? { opacity: 0 } : HIDDEN}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        exit={reduce ? { opacity: 0 } : HIDDEN}
                        transition={reduce ? { duration: 0.12 } : spring.pop}
                    >
                        {state === "copied" ? (
                            <KeyValueDrawnMark d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                        ) : state === "failed" ? (
                            <KeyValueDrawnMark d="m4.5 4.5 7 7M11.5 4.5l-7 7" />
                        ) : (
                            <Copy size={13} />
                        )}
                    </motion.span>
                </AnimatePresence>
            </KeyValueRowAction>
            <span role="status" aria-live="polite" className="sr-only">
                {state === "copied"
                    ? PATTERNS_COPY.copiedStatus(label)
                    : state === "failed"
                      ? PATTERNS_COPY.copyFailedStatus
                      : ""}
            </span>
        </>
    );
}
