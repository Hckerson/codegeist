import type { ReactNode } from "react";
import { SHOWCASE_COPY } from "@/lib/constants";
import type { ShowcaseItem } from "@/lib/types/showcase";

export function ShowcaseSection({
    item,
    index,
    children,
}: {
    item: ShowcaseItem;
    index: number;
    children: ReactNode;
}) {
    const number = String(index + 1).padStart(2, "0");
    const headingId = `showcase-${item.id}`;
    return (
        <section
            aria-labelledby={headingId}
            data-showcase={index + 1}
            className="border-border flex scroll-mt-6 flex-col gap-5 border-t pt-8"
        >
            <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 id={headingId} className="text-h5 text-text m-0">
                    <span className="text-text-muted me-3 font-mono tabular-nums">
                        {number}
                    </span>
                    {item.name}
                </h2>
                <p className="text-caption text-text-muted m-0">
                    {SHOWCASE_COPY.sourceLabel}{" "}
                    <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-text font-mono underline underline-offset-4"
                    >
                        {item.source}
                    </a>
                </p>
            </header>
            {children}
        </section>
    );
}
