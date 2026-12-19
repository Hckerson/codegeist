import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function QuoteBlock({
    children,
    label,
    className,
}: {
    children: ReactNode;
    label?: ReactNode | undefined;
    className?: string | undefined;
}) {
    return (
        <figure
            className={cn(
                "bg-background-muted flex gap-2.5 rounded-md p-3",
                className,
            )}
        >
            <span
                aria-hidden
                className="bg-incident w-0.75 shrink-0 rounded-full"
            />
            <div className="flex min-w-0 flex-col gap-1">
                {label ? (
                    <figcaption className="text-caption text-text-muted">
                        {label}
                    </figcaption>
                ) : null}
                <blockquote className="text-code text-text-secondary font-mono break-words whitespace-pre-wrap">
                    {children}
                </blockquote>
            </div>
        </figure>
    );
}
