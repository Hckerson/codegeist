import { Badge } from "@/components/ui/badge";
import type { StatusChip } from "@/lib/incidents/rows";

const STATUS_VARIANT = {
    new: "outline",
    indeterminate: "incident",
    done: "secondary",
} as const satisfies Record<StatusChip["category"], string>;

export function StatusBadge({ status }: { status: StatusChip }) {
    return <Badge variant={STATUS_VARIANT[status.category]}>{status.label}</Badge>;
}
