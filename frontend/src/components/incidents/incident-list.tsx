import { TimelineGroup } from "@/components/patterns/timeline-group";
import { IncidentRow } from "@/components/incidents/incident-row";
import type { IncidentRow as Row } from "@/lib/incidents/rows";
import { groupByDay } from "@/lib/incidents/rows";
import { formatDay } from "@/lib/utils/local-time";

export function IncidentList({
    rows,
    onOpen,
}: {
    rows: readonly Row[];
    onOpen: (incidentKey: string) => void;
}) {
    return (
        <div className="[--timeline-surface:var(--colors-background)]">
            {groupByDay(rows, (iso) => formatDay(iso)).map((day) => (
                <TimelineGroup
                    key={`${day.label}-${day.rows[0]?.incidentKey ?? ""}`}
                    label={day.label}
                    dateTime={day.rows[0]?.startedAt.slice(0, 10)}
                >
                    {day.rows.map((row, index) => (
                        <IncidentRow
                            key={row.incidentKey}
                            row={row}
                            first={index === 0}
                            last={index === day.rows.length - 1}
                            onOpen={onOpen}
                        />
                    ))}
                </TimelineGroup>
            ))}
        </div>
    );
}
