import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

const TILE_TONE = {
    incident: "bg-error-light text-incident-icon",
    neutral: "bg-background-muted text-text-muted",
} as const;

export function EventTile({
    tone,
    children,
}: {
    tone: keyof typeof TILE_TONE;
    children: ReactNode;
}) {
    return (
        <span
            aria-hidden
            className={cn(
                "relative flex size-6 shrink-0 items-center justify-center rounded-sm [&_svg]:size-3.5",
                TILE_TONE[tone],
            )}
        >
            {children}
        </span>
    );
}
