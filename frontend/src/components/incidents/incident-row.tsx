import { KeyValue } from "@/components/patterns/key-value";
import { KeyValueList } from "@/components/patterns/key-value-list";
import { TimelineItem } from "@/components/patterns/timeline-item";
import { StatusBadge } from "@/components/incidents/status-badge";
import { Badge } from "@/components/ui/badge";
import { SeverityBadge } from "@/components/ui/severity-badge";
import { INCIDENTS_COPY } from "@/lib/constants";
import { Bolt, CircleCheck } from "@/lib/icons";
import type { IncidentRow as Row } from "@/lib/incidents/rows";
import { formatClock } from "@/lib/utils/local-time";

export function IncidentRow({
    row,
    first,
    last,
    onOpen,
}: {
    row: Row;
    first: boolean;
    last: boolean;
    onOpen: (incidentKey: string) => void;
}) {
    return (
        <TimelineItem
            first={first}
            last={last}
            time={formatClock(row.startedAt)}
            event={{
                id: row.incidentKey,
                date: row.startedAt,
                tone: row.status.live ? "danger" : "neutral",
                icon: row.status.live ? <Bolt /> : <CircleCheck />,
                title: (
                    <button
                        type="button"
                        onClick={() => onOpen(row.incidentKey)}
                        className="relative text-start after:absolute after:inset-x-0 after:-inset-y-2.5 hover:underline"
                    >
                        <span className="text-text-muted me-2 tabular-nums">
                            {row.incidentKey}
                        </span>
                        {row.title}
                    </button>
                ),
                description: (
                    <span className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="text-text tabular-nums">
                            {row.moneyLine}
                        </span>
                        <StatusBadge status={row.status} />
                        <SeverityBadge severity={row.severity} />
                        <Badge
                            variant={row.antibody.has ? "secondary" : "outline"}
                        >
                            {INCIDENTS_COPY.columns.antibody}:{" "}
                            {row.antibody.label}
                        </Badge>
                    </span>
                ),
                details: (
                    <KeyValueList>
                        <KeyValue label={INCIDENTS_COPY.columns.component}>
                            {row.component}
                        </KeyValue>
                        <KeyValue label={INCIDENTS_COPY.columns.duration}>
                            {row.duration}
                        </KeyValue>
                    </KeyValueList>
                ),
            }}
        />
    );
}
