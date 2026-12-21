import { AntibodySummary } from "@/components/incidents/antibody-summary";
import { MonthSummary } from "@/components/incidents/month-summary";
import { ResponderRisk } from "@/components/incidents/responder-risk";
import { AsideSection } from "@/components/patterns/aside-section";
import { INCIDENTS_PAGE_COPY } from "@/lib/constants";
import type { IncidentSummary } from "@/lib/types/replay";

export function IncidentsAside({
    incidents,
    now,
}: {
    incidents: readonly IncidentSummary[];
    now: Date;
}) {
    return (
        <>
            <AsideSection title={INCIDENTS_PAGE_COPY.thisMonth}>
                <MonthSummary incidents={incidents} now={now} />
            </AsideSection>
            <AsideSection title={INCIDENTS_PAGE_COPY.antibodies}>
                <AntibodySummary incidents={incidents} />
            </AsideSection>
            <AsideSection title={INCIDENTS_PAGE_COPY.singleResponder}>
                <ResponderRisk />
            </AsideSection>
        </>
    );
}
