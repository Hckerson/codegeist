import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type PageHeaderProps = {
    eyebrow?: ReactNode | undefined;
    title: ReactNode;
    description?: ReactNode | undefined;
    actions?: ReactNode | undefined;
    className?: string | undefined;
};

export function PageHeader({
    eyebrow,
    title,
    description,
    actions,
    className,
}: PageHeaderProps) {
    return (
        <header
            className={cn(
                "border-border-light flex flex-col gap-4 border-b pb-5 md:flex-row md:items-end md:justify-between md:gap-6",
                className,
            )}
        >
            <div className="flex min-w-0 flex-col gap-1">
                {eyebrow ? (
                    <p className="text-stealth-2xs tracking-demo-caps text-text-muted font-mono uppercase">
                        {eyebrow}
                    </p>
                ) : null}
                <h1 className="text-h5 md:text-h4 text-text text-balance">
                    {title}
                </h1>
                {description ? (
                    <p className="text-stealth-13 text-text-secondary md:truncate">
                        {description}
                    </p>
                ) : null}
            </div>
            {actions ? (
                <div className="flex shrink-0 flex-wrap items-center gap-2 md:justify-end">
                    {actions}
                </div>
            ) : null}
        </header>
    );
}
