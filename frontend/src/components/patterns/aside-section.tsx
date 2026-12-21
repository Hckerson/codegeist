import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type AsideSectionProps = {
    title: ReactNode;
    action?: ReactNode | undefined;
    children: ReactNode;
    className?: string | undefined;
};

export function AsideSection({
    title,
    action,
    children,
    className,
}: AsideSectionProps) {
    const titleId = useId();
    return (
        <section
            aria-labelledby={titleId}
            className={cn(
                "bg-card text-card-foreground ring-border-light flex flex-col gap-3 rounded-xl p-4 ring-1",
                className,
            )}
        >
            <div className="flex min-h-6 items-center justify-between gap-3">
                <h2
                    id={titleId}
                    className="text-stealth-14 text-text tracking-demo-6 font-medium"
                >
                    {title}
                </h2>
                {action ? <div className="shrink-0">{action}</div> : null}
            </div>
            <div className="text-stealth-13 min-w-0">{children}</div>
        </section>
    );
}
