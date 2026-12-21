import { KeyValue } from "@/components/patterns/key-value";
import { KeyValueList } from "@/components/patterns/key-value-list";
import { INCIDENTS_PAGE_COPY } from "@/lib/constants";
import { monthSummary } from "@/lib/incidents/aside";
import type { IncidentSummary } from "@/lib/types/replay";

export function MonthSummary({
    incidents,
    now,
}: {
    incidents: readonly IncidentSummary[];
    now: Date;
}) {
    const summary = monthSummary(incidents, now);
    return (
        <KeyValueList>
            <KeyValue label={INCIDENTS_PAGE_COPY.moneyLost}>
                <span className="tabular-nums">{summary.moneyLost}</span>
            </KeyValue>
            <KeyValue label={INCIDENTS_PAGE_COPY.count}>
                <span className="tabular-nums">{summary.count}</span>
            </KeyValue>
            <KeyValue label={INCIDENTS_PAGE_COPY.liveNow}>
                <span className="tabular-nums">{summary.liveNow}</span>
            </KeyValue>
        </KeyValueList>
    );
}
