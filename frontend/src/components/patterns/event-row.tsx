import type { ReactNode } from "react";
import { EventTile } from "@/components/patterns/event-tile";
import { ChevronRight } from "@/lib/icons";

export function EventRow({
    time,
    tone,
    icon,
    title,
    children,
    expandable = false,
}: {
    time: ReactNode;
    tone: "incident" | "neutral";
    icon: ReactNode;
    title: ReactNode;
    children?: ReactNode | undefined;
    expandable?: boolean | undefined;
}) {
    return (
        <li className="flex flex-col gap-1">
            <div className="flex items-center">
                <span className="text-caption text-text-muted w-13 shrink-0 tabular-nums">
                    {time}
                </span>
                <EventTile tone={tone}>{icon}</EventTile>
                <span className="text-label text-text ms-4 min-w-0 flex-1 truncate">
                    {title}
                </span>
                {expandable ? (
                    <ChevronRight
                        aria-hidden
                        className="text-text-muted size-4 shrink-0"
                    />
                ) : null}
            </div>
            {children ? <div className="ps-23">{children}</div> : null}
        </li>
    );
}
