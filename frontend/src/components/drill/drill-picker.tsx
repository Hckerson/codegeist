import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioCard, RadioCardGroup } from "@/components/ui/radio-card";
import { SeverityBadge } from "@/components/ui/severity-badge";
import { DRILL_COPY } from "@/lib/constants";
import type { IncidentRow } from "@/lib/incidents/rows";
import { formatDay } from "@/lib/utils/local-time";

export function DrillPicker({
    candidates,
    preselected,
    pending,
    failed,
    onStart,
}: {
    candidates: readonly IncidentRow[];
    preselected: string | null;
    pending: boolean;
    failed: boolean;
    onStart: (incidentKey: string) => void;
}) {
    const [picked, setPicked] = useState<string | null>(preselected);
    const selected = picked ?? candidates[0]?.incidentKey ?? null;

    return (
        <div className="flex flex-col gap-4">
            <RadioCardGroup
                aria-label={DRILL_COPY.incident}
                aria-invalid={failed || undefined}
                value={selected ?? ""}
                onValueChange={setPicked}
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
            <div>
                <Button
                    size="sm"
                    disabled={pending || selected === null}
                    onClick={() => {
                        if (selected) onStart(selected);
                    }}
                >
                    {pending ? DRILL_COPY.starting : DRILL_COPY.start}
                </Button>
            </div>
        </div>
    );
}
