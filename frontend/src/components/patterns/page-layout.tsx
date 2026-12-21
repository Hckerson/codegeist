import type { ReactNode } from "react";
import { PAGE_LAYOUT_COPY } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

export type PageLayoutProps = {
    header?: ReactNode | undefined;
    aside?: ReactNode | undefined;
    asideLabel?: string | undefined;
    children: ReactNode;
    className?: string | undefined;
};

export function PageLayout({
    header,
    aside,
    asideLabel = PAGE_LAYOUT_COPY.aside,
    children,
    className,
}: PageLayoutProps) {
    return (
        <div className={cn("flex min-w-0 flex-col gap-6", className)}>
            {header}
            {aside ? (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_var(--spacing-page-aside)] lg:items-start lg:gap-8">
                    <div className="min-w-0">{children}</div>
                    <aside
                        aria-label={asideLabel}
                        className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-[calc(var(--sizes-shell)+var(--spacing-6))] lg:-mx-1 lg:-mt-1 lg:max-h-[calc(100dvh-var(--sizes-shell)-var(--spacing-12))] lg:overflow-y-auto lg:overscroll-contain lg:px-1 lg:pt-1 lg:pb-1"
                    >
                        {aside}
                    </aside>
                </div>
            ) : (
                <div className="min-w-0">{children}</div>
            )}
        </div>
    );
}
