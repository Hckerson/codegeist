import { useState } from "react";
import { IncidentList } from "@/components/incidents/incident-list";
import { IncidentsAside } from "@/components/incidents/incidents-aside";
import { StageIncidentButton } from "@/components/incidents/stage-incident-button";
import { PageHeader } from "@/components/patterns/page-header";
import { PageLayout } from "@/components/patterns/page-layout";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { SkeletonRow } from "@/components/ui/skeleton-row";
import { INCIDENTS_COPY, INCIDENTS_PAGE_COPY } from "@/lib/constants";
import { useIncidents } from "@/lib/hooks/use-incidents";
import { incidentRows, incidentsViewState } from "@/lib/incidents/rows";
import { errorDetails } from "@/lib/utils/error-details";

const SKELETON_ROWS = 3;

export function IncidentsView({
    onOpen,
    onStage,
}: {
    onOpen: (incidentKey: string) => void;
    onStage?: (() => void) | undefined;
}) {
    const incidents = useIncidents();
    const [now] = useState(() => new Date());
    const state = incidentsViewState(incidents);

    return (
        <PageLayout
            header={
                <PageHeader
                    eyebrow={INCIDENTS_PAGE_COPY.eyebrow}
                    title={INCIDENTS_PAGE_COPY.title}
                    description={INCIDENTS_PAGE_COPY.description}
                    actions={
                        onStage ? (
                            <StageIncidentButton onStage={onStage} />
                        ) : undefined
                    }
                />
            }
            aside={
                incidents.data && incidents.data.length > 0 ? (
                    <IncidentsAside incidents={incidents.data} now={now} />
                ) : undefined
            }
        >
            {state === "ready" && incidents.data ? (
                <IncidentList
                    rows={incidentRows(incidents.data, now)}
                    onOpen={onOpen}
                />
            ) : null}
            {state === "loading" ? (
                <SkeletonRow
                    count={SKELETON_ROWS}
                    avatar={false}
                    label={INCIDENTS_COPY.loading}
                />
            ) : null}
            {state === "empty" ? (
                <EmptyState
                    variant="first-use"
                    heading={INCIDENTS_COPY.emptyTitle}
                    description={INCIDENTS_COPY.emptyHint}
                />
            ) : null}
            {state === "error" ? (
                <ErrorState
                    heading={INCIDENTS_COPY.error}
                    onRetry={incidents.refetch}
                    code={errorDetails(incidents.error).code ?? undefined}
                />
            ) : null}
        </PageLayout>
    );
}
