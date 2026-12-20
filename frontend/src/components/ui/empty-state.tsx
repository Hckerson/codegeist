import { motion, useReducedMotion } from "motion/react";
import { EmptyStateGlyph } from "@/components/ui/empty-state-glyph";
import { ease } from "@/lib/motion";
import type { EmptyStateVariant } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
    variant?: EmptyStateVariant | undefined;
    heading: React.ReactNode;
    description?: React.ReactNode | undefined;
    icon?: React.ReactNode | undefined;
    children?: React.ReactNode | undefined;
    size?: "sm" | "md" | undefined;
    headingLevel?: 2 | 3 | 4 | undefined;
};

export function EmptyState({
    variant = "default",
    heading,
    description,
    icon,
    children,
    size = "md",
    headingLevel = 3,
    className,
    ...rest
}: EmptyStateProps) {
    const reduce = useReducedMotion();
    const H = `h${headingLevel}` as const;
    const sm = size === "sm";

    const still = {
        y: { duration: 0 },
        scale: { duration: 0 },
        filter: { duration: 0 },
    };
    const rise = (i: number) => ({
        initial: { opacity: 0, y: 6, filter: "blur(2px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        transition: reduce
            ? { duration: 0.2, delay: i * 0.03, ...still }
            : { duration: 0.42, ease: ease.out, delay: 0.06 + i * 0.05 },
    });

    return (
        <div
            role="status"
            data-variant={variant}
            data-size={size}
            className={cn(
                "text-stealth-13 flex w-full flex-col items-center justify-center text-center",
                sm ? "gap-3 px-4 py-6" : "gap-4 px-6 py-10",
                variant === "first-use" &&
                    "border-border rounded-demo-xl border border-dashed",
                className,
            )}
            {...rest}
        >
            {icon !== null && (
                <motion.div
                    aria-hidden
                    initial={{ opacity: 0, y: 6, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={
                        reduce
                            ? { duration: 0.2, ...still }
                            : { duration: 0.46, ease: ease.out }
                    }
                    className={cn(
                        "bg-background shadow-soft relative grid shrink-0 place-items-center border",
                        sm
                            ? "rounded-demo-lg size-8 [&_svg]:size-4"
                            : "size-10 rounded-demo-xl [&_svg]:size-5",
                        variant === "inbox-zero"
                            ? "border-success/25 text-success"
                            : "border-border text-text-secondary",
                    )}
                >
                    {icon ?? (
                        <EmptyStateGlyph variant={variant} reduce={!!reduce} />
                    )}
                </motion.div>
            )}

            <div
                className={cn(
                    "flex max-w-[34ch] flex-col",
                    sm ? "gap-0.5" : "gap-1",
                )}
            >
                <motion.div {...rise(1)}>
                    <H
                        className={cn(
                            "text-text font-medium text-balance",
                            sm
                                ? "text-stealth-13 tracking-demo-6"
                                : "text-stealth-14-5 tracking-demo-15",
                        )}
                    >
                        {heading}
                    </H>
                </motion.div>
                {description != null && (
                    <motion.p
                        {...rise(2)}
                        className={cn(
                            "text-text-muted text-pretty",
                            sm
                                ? "text-stealth-12 leading-4.25"
                                : "text-stealth-12-5 leading-4.75",
                        )}
                    >
                        {description}
                    </motion.p>
                )}
            </div>

            {children != null && (
                <motion.div
                    {...rise(3)}
                    className={cn(
                        "flex flex-wrap items-center justify-center gap-2",
                        !sm && "pt-1",
                    )}
                >
                    {children}
                </motion.div>
            )}
        </div>
    );
}
