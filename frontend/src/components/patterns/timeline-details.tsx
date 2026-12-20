import { Collapsible } from "@base-ui/react/collapsible";
import type { ReactNode } from "react";
import { PATTERNS_COPY } from "@/lib/constants";
import { ChevronRight } from "@/lib/icons";
import { cn } from "@/lib/utils/cn";

export function TimelineDetails({
    children,
    label = PATTERNS_COPY.details,
}: {
    children: ReactNode;
    label?: string | undefined;
}) {
    return (
        <Collapsible.Root className="mt-0.5 -mb-1">
            <Collapsible.Trigger
                className={cn(
                    "group/details text-stealth-12 text-text-muted rounded-demo-md relative -ms-1.5 inline-flex h-6 items-center gap-1 px-1.5 select-none",
                    "duration-demo-150 ease-tailwind-out hover:bg-wash-hover hover:text-text-secondary active:duration-demo-75 data-panel-open:text-text-secondary transition-[background-color,color,scale] active:scale-[0.97]",
                    "before:absolute before:inset-x-0 before:-inset-y-2.5 before:content-[''] pointer-fine:before:hidden",
                )}
            >
                <ChevronRight
                    size={14}
                    className="duration-demo-200 ease-out-quart -ms-0.5 transition-transform group-data-panel-open/details:rotate-90 motion-reduce:transition-none"
                />
                {label}
            </Collapsible.Trigger>
            <Collapsible.Panel
                className={cn(
                    "h-(--collapsible-panel-height) overflow-hidden",
                    "duration-demo-220 ease-out-quart data-ending-style:duration-demo-150 transition-[height,opacity]",
                    "data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0",
                    "motion-reduce:transition-[opacity]",
                )}
            >
                <div className="pt-1.5 pb-0.5">
                    <div className="rounded-demo-lg border-border-light bg-background-alt text-stealth-12-5 text-text-secondary border px-3 py-2.5 leading-4.5">
                        {children}
                    </div>
                </div>
            </Collapsible.Panel>
        </Collapsible.Root>
    );
}
