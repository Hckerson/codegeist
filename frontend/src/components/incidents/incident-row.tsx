import { EventRow } from "@/components/patterns/event-row";
import { StatPair } from "@/components/patterns/stat-pair";
import { StatusBadge } from "@/components/incidents/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SeverityBadge } from "@/components/ui/severity-badge";
import { INCIDENTS_COPY } from "@/lib/constants";
import { Bolt, CircleCheck } from "@/lib/icons";
import type { IncidentRow as Row } from "@/lib/incidents/rows";
import { formatClock } from "@/lib/utils/local-time";

export function IncidentRow({
    row,
    onOpen,
}: {
    row: Row;
    onOpen: (incidentKey: string) => void;
}) {
    return (
        <EventRow
            time={formatClock(row.startedAt)}
            tone={row.status.live ? "incident" : "neutral"}
            icon={row.status.live ? <Bolt /> : <CircleCheck />}
            expandable
            title={
                <button
                    type="button"
                    onClick={() => onOpen(row.incidentKey)}
                    className="relative max-w-full truncate text-start after:absolute after:-inset-y-2.5 after:inset-x-0 hover:underline"
                >
                    <span className="text-text-muted me-2 tabular-nums">
                        {row.incidentKey}
                    </span>
                    {row.title}
                </button>
            }
        >
            <Card>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        <StatusBadge status={row.status} />
                        <SeverityBadge severity={row.severity} />
                        <Badge variant={row.antibody.has ? "secondary" : "outline"}>
                            {INCIDENTS_COPY.columns.antibody}: {row.antibody.label}
                        </Badge>
                    </div>
                    <dl className="grid grid-cols-3 gap-4">
                        <StatPair
                            label={INCIDENTS_COPY.columns.component}
                            value={row.component}
                        />
                        <StatPair
                            label={INCIDENTS_COPY.columns.moneyLost}
                            value={row.moneyLost}
                        />
                        <StatPair
                            label={INCIDENTS_COPY.columns.duration}
                            value={row.duration}
                        />
                    </dl>
                </CardContent>
            </Card>
        </EventRow>
    );
}
