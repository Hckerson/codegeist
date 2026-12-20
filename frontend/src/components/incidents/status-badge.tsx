import { LiveIndicator } from "@/components/live-indicator";
import { Badge } from "@/components/ui/badge";
import { INCIDENTS_COPY } from "@/lib/constants";
import type { StatusChip } from "@/lib/incidents/rows";

const STATUS_VARIANT = {
    new: "outline",
    done: "secondary",
} as const satisfies Record<
    Exclude<StatusChip["category"], "indeterminate">,
    string
>;

export function StatusBadge({ status }: { status: StatusChip }) {
    if (status.category === "indeterminate") {
        return <LiveIndicator label={INCIDENTS_COPY.live} />;
    }
    return (
        <Badge variant={STATUS_VARIANT[status.category]}>{status.label}</Badge>
    );
}
