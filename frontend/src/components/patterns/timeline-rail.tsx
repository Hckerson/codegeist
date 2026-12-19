import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function TimelineRail({
    children,
    className,
}: {
    children: ReactNode;
    className?: string | undefined;
}) {
    return (
        <ol
            className={cn(
                "before:bg-border-light relative flex flex-col gap-5 before:absolute before:inset-y-0 before:start-16 before:w-px",
                className,
            )}
        >
            {children}
        </ol>
    );
}
