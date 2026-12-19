import { Fragment } from "react";
import { DateLabel } from "@/components/patterns/date-label";
import { TimelineRail } from "@/components/patterns/timeline-rail";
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
    return groupByDay(rows, (iso) => formatDay(iso)).map((day) => (
        <Fragment key={`${day.label}-${day.rows[0]?.incidentKey ?? ""}`}>
            <DateLabel>{day.label}</DateLabel>
            <TimelineRail>
                {day.rows.map((row) => (
                    <IncidentRow key={row.incidentKey} row={row} onOpen={onOpen} />
                ))}
            </TimelineRail>
        </Fragment>
    ));
}
