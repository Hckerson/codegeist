import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function StatPair({
    label,
    value,
    className,
}: {
    label: ReactNode;
    value: ReactNode;
    className?: string | undefined;
}) {
    return (
        <div className={cn("flex min-w-0 flex-col gap-0.5", className)}>
            <dt className="text-caption text-text-muted">{label}</dt>
            <dd className="text-text truncate text-base tabular-nums">
                {value}
            </dd>
        </div>
    );
}
