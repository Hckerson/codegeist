import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { PATTERNS_COPY } from "@/lib/constants";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { Loader } from "@/lib/icons";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils/cn";

export function KeyValueEditor({
    initial,
    label,
    mono,
    validate,
    onSave,
    onDone,
}: {
    initial: string;
    label: string;
    mono: boolean;
    validate?: ((draft: string) => string | null) | undefined;
    onSave: (next: string) => void | Promise<unknown>;
    onDone: (saved: boolean) => void;
}) {
    const [draft, setDraft] = useState(initial);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const errorId = useId();
    const reduce = useReducedMotion();
    const inputRef = useRef<HTMLInputElement>(null);
    useEffect(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
    }, []);

    const submit = async () => {
        if (busy) return;
        const next = draft.trim();
        if (next === initial.trim()) return onDone(false);
        const problem = validate?.(next) ?? null;
        if (problem) return setError(problem);
        setBusy(true);
        setError(null);
        try {
            await onSave(next);
            onDone(true);
        } catch {
            setBusy(false);
            setError(PATTERNS_COPY.saveFailed);
        }
    };

    return (
        <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div
                className={cn(
                    "rounded-demo-md bg-background-muted duration-demo-150 ease-in-out relative flex h-7 items-center border transition-[border-color,box-shadow]",
                    error
                        ? "border-error ring-error-light ring-2"
                        : "border-border-dark ring-border-light ring-2",
                )}
            >
                <input
                    ref={inputRef}
                    value={draft}
                    readOnly={busy}
                    aria-label={label}
                    aria-invalid={!!error || undefined}
                    aria-describedby={error ? errorId : undefined}
                    aria-busy={busy || undefined}
                    onChange={(event) => {
                        setDraft(event.target.value);
                        if (error) setError(null);
                    }}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            event.preventDefault();
                            void submit();
                        } else if (event.key === "Escape") {
                            event.preventDefault();
                            event.stopPropagation();
                            onDone(false);
                        }
                    }}
                    onBlur={() => {
                        if (!error) void submit();
                    }}
                    className={cn(
                        "text-stealth-16 sm:text-stealth-13 text-text h-full min-w-0 flex-1 bg-transparent px-2 leading-6 outline-none",
                        mono && "sm:text-stealth-12 font-mono",
                        busy && "text-text-secondary",
                    )}
                />
                <AnimatePresence initial={false}>
                    {busy ? (
                        <motion.span
                            initial={{ opacity: 0, scale: reduce ? 1 : 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.14, delay: 0.12 }}
                            className="text-text-muted me-2 grid place-items-center"
                        >
                            <Loader size={13} className="animate-spin-slow" />
                        </motion.span>
                    ) : null}
                </AnimatePresence>
            </div>
            <AnimatePresence initial={false}>
                {error ? (
                    <motion.p
                        id={errorId}
                        initial={
                            reduce ? { opacity: 0 } : { opacity: 0, y: -2 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, transition: { duration: 0.1 } }}
                        transition={{ duration: 0.18, ease: ease.out }}
                        className="text-stealth-12 text-error"
                    >
                        {error}
                    </motion.p>
                ) : null}
            </AnimatePresence>
            <span className="sr-only">{PATTERNS_COPY.editHint}</span>
        </div>
    );
}
