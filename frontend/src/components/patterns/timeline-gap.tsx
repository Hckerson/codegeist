import { UnreadDivider } from "@/components/patterns/unread-divider";
import { cn } from "@/lib/utils/cn";

export function TimelineGap({
    label,
    className,
}: {
    label: string;
    className?: string | undefined;
}) {
    return (
        <li className={cn("relative ps-9 pb-2", className)}>
            <span
                aria-hidden
                className="bg-border absolute start-[11.5px] top-0 bottom-0 w-px"
            />
            <UnreadDivider label={label} afterSeen="keep" />
        </li>
    );
}
