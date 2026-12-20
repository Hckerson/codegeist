import { Collapsible } from "@base-ui/react/collapsible";
import type { ReactNode } from "react";
import { ChevronDown } from "@/lib/icons";
import { cn } from "@/lib/utils/cn";

export function CalloutDetailsRow({
    action,
    label,
    hideLabel,
    open,
    sm,
}: {
    action?: ReactNode | undefined;
    label: string;
    hideLabel: string;
    open: boolean;
    sm: boolean;
}) {
    return (
        <div
            className={cn(
                "-ms-2 flex flex-wrap items-center gap-1",
                sm ? "mt-1" : "mt-1.5",
            )}
        >
            {action}
            <Collapsible.Trigger
                className={cn(
                    "group/details rounded-demo-md text-stealth-12-5 leading-[inherit] text-text-secondary relative inline-flex h-7 items-center gap-1 px-2",
                    "duration-demo-150 ease-tailwind-out hover:bg-wash-hover hover:text-text active:duration-demo-75 transition-[background-color,color,scale] active:scale-[0.97]",
                )}
            >
                <span className="grid">
                    <span
                        aria-hidden={open}
                        className={cn(
                            "duration-demo-150 ease-in-out col-start-1 row-start-1 transition-opacity",
                            open && "opacity-0",
                        )}
                    >
                        {label}
                    </span>
                    <span
                        aria-hidden={!open}
                        className={cn(
                            "duration-demo-150 ease-in-out col-start-1 row-start-1 transition-opacity",
                            !open && "opacity-0",
                        )}
                    >
                        {hideLabel}
                    </span>
                </span>
                <ChevronDown
                    size={14}
                    className="duration-demo-240 ease-in-out-quart transition-transform group-data-panel-open/details:rotate-180 motion-reduce:transition-none"
                />
            </Collapsible.Trigger>
        </div>
    );
}
