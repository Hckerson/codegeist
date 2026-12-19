import { Alert, Warning } from "@/lib/icons";
import type { UsageState } from "@/lib/types";

export function UsageMeterStatus({
    state,
    over,
    remaining,
}: {
    state: UsageState;
    over: string;
    remaining: string;
}) {
    if (state === "over")
        return (
            <span className="text-error flex items-center gap-1.5">
                <Alert size={14} className="shrink-0" />
                {over} over the limit
            </span>
        );
    if (state === "warning")
        return (
            <span className="text-warning flex items-center gap-1.5">
                <Warning size={14} className="shrink-0" />
                Almost full · {remaining} left
            </span>
        );
    return <span className="text-text-muted">{remaining} left</span>;
}
