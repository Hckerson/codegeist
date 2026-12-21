import { RadioCard, RadioCardGroup } from "@/components/ui/radio-card";
import { SeverityBadge } from "@/components/ui/severity-badge";
import { DRILL_COPY } from "@/lib/constants";
import type { IncidentRow } from "@/lib/incidents/rows";
import { formatDay } from "@/lib/utils/local-time";

export function DrillPicker({
    candidates,
    selected,
    pending,
    failed,
    onSelect,
}: {
    candidates: readonly IncidentRow[];
    selected: string | null;
    pending: boolean;
    failed: boolean;
    onSelect: (incidentKey: string) => void;
}) {
    return (
        <RadioCardGroup
            aria-label={DRILL_COPY.incident}
            aria-invalid={failed || undefined}
            value={selected ?? ""}
            onValueChange={onSelect}
            className="flex flex-col gap-2"
        >
            {candidates.map((row) => (
                <RadioCard
                    key={row.incidentKey}
                    value={row.incidentKey}
                    disabled={pending}
                    title={`${row.incidentKey} ${row.title}`}
                    description={`${row.component} · ${formatDay(row.startedAt)}`}
                    badge={<SeverityBadge severity={row.severity} />}
                    aside={row.duration}
                />
            ))}
        </RadioCardGroup>
    );
}
