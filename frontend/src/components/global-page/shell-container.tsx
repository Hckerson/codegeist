import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function ShellContainer({
    children,
    className,
}: {
    children: ReactNode;
    className?: string | undefined;
}) {
    return (
        <div
            className={cn(
                "max-w-page mx-auto w-full min-w-0 px-4 md:px-6 lg:px-8",
                className,
            )}
        >
            {children}
        </div>
    );
}
