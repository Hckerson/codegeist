import { Badge } from "@/components/ui/badge";
import { INCIDENTS_COPY } from "@/lib/constants";
import type { Severity } from "@/lib/types/replay";

const SEVERITY_VARIANT = {
    high: "incident",
    medium: "warning",
    low: "outline",
} as const satisfies Record<Severity, string>;

function SeverityBadge({
    severity,
    className,
}: {
    severity: Severity;
    className?: string | undefined;
}) {
    return (
        <Badge variant={SEVERITY_VARIANT[severity]} className={className}>
            {INCIDENTS_COPY.severity[severity]}
        </Badge>
    );
}

export { SeverityBadge };
