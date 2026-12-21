import { KeyValue } from "@/components/patterns/key-value";
import { KeyValueList } from "@/components/patterns/key-value-list";
import { INCIDENTS_PAGE_COPY } from "@/lib/constants";
import { antibodyCoverage } from "@/lib/incidents/aside";
import type { IncidentSummary } from "@/lib/types/replay";

export function AntibodySummary({
    incidents,
}: {
    incidents: readonly IncidentSummary[];
}) {
    const coverage = antibodyCoverage(incidents);
    return (
        <KeyValueList>
            <KeyValue label={INCIDENTS_PAGE_COPY.remembered}>
                <span className="tabular-nums">{coverage.remembered}</span>
            </KeyValue>
            <KeyValue label={INCIDENTS_PAGE_COPY.notYet}>
                <span className="tabular-nums">{coverage.notYet}</span>
            </KeyValue>
        </KeyValueList>
    );
}
