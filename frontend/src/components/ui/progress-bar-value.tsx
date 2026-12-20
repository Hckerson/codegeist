import type { Format } from "@number-flow/react";
import { AnimatePresence, motion } from "motion/react";
import { NumberFlow } from "@/components/ui/number-flow";
import { ProgressBarTick } from "@/components/ui/progress-bar-tick";
import { spring } from "@/lib/motion";

export function ProgressBarValue({
    complete,
    indeterminate,
    reduce,
    value,
    format,
    locale,
}: {
    complete: boolean;
    indeterminate: boolean;
    reduce: boolean;
    value: number;
    format: Format | undefined;
    locale: Intl.LocalesArgument | undefined;
}) {
    return (
        <>
            <span aria-hidden className="invisible col-start-1 row-start-1">
                100%
            </span>
            <AnimatePresence initial={false}>
                {complete ? (
                    <motion.span
                        key="done"
                        className="text-success col-start-1 row-start-1 flex h-[18px] items-center"
                        initial={
                            reduce
                                ? { opacity: 0 }
                                : {
                                      opacity: 0,
                                      scale: 0.6,
                                      filter: "blur(2px)",
                                  }
                        }
                        animate={{
                            opacity: 1,
                            scale: 1,
                            filter: "blur(0px)",
                        }}
                        transition={reduce ? { duration: 0.15 } : spring.pop}
                    >
                        <ProgressBarTick reduce={!!reduce} />
                    </motion.span>
                ) : indeterminate ? (
                    <span key="none" className="col-start-1 row-start-1" />
                ) : (
                    <motion.span
                        key="value"
                        className="col-start-1 row-start-1"
                        exit={
                            reduce
                                ? { opacity: 0 }
                                : {
                                      opacity: 0,
                                      scale: 0.8,
                                      filter: "blur(2px)",
                                      transition: {
                                          duration: 0.12,
                                      },
                                  }
                        }
                    >
                        <NumberFlow
                            value={value}
                            format={
                                format ?? {
                                    style: "percent",
                                    maximumFractionDigits: 0,
                                }
                            }
                            locales={locale}
                            animated={!reduce}
                            willChange
                        />
                    </motion.span>
                )}
            </AnimatePresence>
        </>
    );
}
