import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ErrorStateAttempts } from "@/components/ui/error-state-attempts";
import { ErrorStateDetails } from "@/components/ui/error-state-details";
import { ErrorStateGlyph } from "@/components/ui/error-state-glyph";
import { ErrorStateRetryButton } from "@/components/ui/error-state-retry-button";
import { useRetry } from "@/lib/hooks/use-retry";
import { ease } from "@/lib/motion";
import type { ErrorStateTone } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { errorReport } from "@/lib/utils/error-report";

export type ErrorStateProps = Omit<React.ComponentProps<"div">, "title"> & {
    heading: React.ReactNode;
    description?: React.ReactNode | undefined;
    variant?: "block" | "inline" | undefined;
    tone?: ErrorStateTone | undefined;
    onRetry?: (() => unknown) | undefined;
    retryLabel?: string | undefined;
    code?: string | undefined;
    status?: number | undefined;
    requestId?: string | undefined;
    occurredAt?: number | Date | undefined;
    details?: string | undefined;
    children?: React.ReactNode | undefined;
};

export function ErrorState({
    heading,
    description,
    variant = "block",
    tone = "danger",
    onRetry,
    retryLabel = "Try again",
    code,
    status,
    requestId,
    occurredAt,
    details,
    children,
    className,
    ...rest
}: ErrorStateProps) {
    const reduce = useReducedMotion();
    const { pending, spinning, attempts, announce, run } = useRetry(onRetry);
    const { rows, report, hasDetails } = errorReport({
        code,
        status,
        requestId,
        occurredAt,
        details,
    });

    const retryButton = onRetry && (
        <ErrorStateRetryButton
            label={retryLabel}
            inline={variant === "inline"}
            pending={pending}
            spinning={spinning}
            reduce={!!reduce}
            onRetry={run}
        />
    );

    const toneText = tone === "warning" ? "text-warning" : "text-error";

    if (variant === "inline")
        return (
            <div
                data-variant="inline"
                data-tone={tone}
                className={cn(
                    "text-stealth-13 flex min-h-8 min-w-0 items-center gap-2",
                    className,
                )}
                {...rest}
            >
                <span
                    className={cn(
                        "grid size-4 shrink-0 place-items-center",
                        toneText,
                    )}
                >
                    <ErrorStateGlyph
                        tone={tone}
                        small
                        attempt={attempts}
                        reduce={!!reduce}
                    />
                </span>
                <p
                    role="alert"
                    className="text-text-secondary text-stealth-12-5 min-w-0 flex-1 leading-4.5"
                >
                    <span className="text-text">{heading}</span>
                    {description != null && (
                        <span className="text-text-muted"> {description}</span>
                    )}
                    {attempts > 1 && <ErrorStateAttempts n={attempts} />}
                </p>
                {retryButton}
                {children}
                <span role="status" aria-live="polite" className="sr-only">
                    {announce}
                </span>
            </div>
        );

    return (
        <div
            data-variant="block"
            data-tone={tone}
            className={cn("text-stealth-13 @container min-w-0", className)}
            {...rest}
        >
            <div className="flex flex-col gap-3 @sm:flex-row @sm:gap-3.5">
                <span
                    className={cn(
                        "rounded-demo-lg grid size-8 shrink-0 place-items-center border",
                        tone === "warning"
                            ? "border-warning/25 bg-warning-light text-warning"
                            : "border-error/25 bg-error-light text-error",
                    )}
                >
                    <ErrorStateGlyph
                        tone={tone}
                        attempt={attempts}
                        reduce={!!reduce}
                    />
                </span>

                <div className="flex min-w-0 flex-1 flex-col">
                    <div role="alert">
                        <p className="text-text text-stealth-14 tracking-demo-12 leading-5 font-medium text-balance @sm:pt-1.25">
                            {heading}
                        </p>
                        {description != null && (
                            <p className="text-text-secondary text-stealth-12-5 mt-1 leading-4.75 text-pretty">
                                {description}
                            </p>
                        )}
                    </div>
                    <AnimatePresence initial={false}>
                        {attempts > 1 && (
                            <motion.p
                                key="attempts"
                                className="text-text-muted text-stealth-12 overflow-hidden"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                transition={
                                    reduce
                                        ? {
                                              duration: 0.15,
                                              height: { duration: 0 },
                                          }
                                        : { duration: 0.26, ease: ease.out }
                                }
                            >
                                <span className="block pt-1.5">
                                    <ErrorStateAttempts n={attempts} block />
                                </span>
                            </motion.p>
                        )}
                    </AnimatePresence>

                    {(retryButton || children) && (
                        <div className="mt-3.5 flex flex-wrap items-center gap-2">
                            {retryButton}
                            {children}
                        </div>
                    )}

                    {hasDetails && (
                        <ErrorStateDetails
                            code={code}
                            rows={rows}
                            details={details}
                            report={report}
                        />
                    )}
                </div>
            </div>

            <span role="status" aria-live="polite" className="sr-only">
                {announce}
            </span>
        </div>
    );
}
