import { useId, useState } from "react";
import { IncidentList } from "@/components/incidents/incident-list";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { SkeletonRow } from "@/components/ui/skeleton-row";
import { INCIDENTS_COPY, TAB_COPY } from "@/lib/constants";
import { useIncidents } from "@/lib/hooks/use-incidents";
import { incidentRows, incidentsViewState } from "@/lib/incidents/rows";
import { errorDetails } from "@/lib/utils/error-details";

const SKELETON_ROWS = 3;

export function IncidentsView({
    onOpen,
}: {
    onOpen: (incidentKey: string) => void;
}) {
    const incidents = useIncidents();
    const [now] = useState(() => new Date());
    const state = incidentsViewState(incidents);
    const titleId = useId();

    return (
        <section
            aria-labelledby={titleId}
            className="mx-auto w-full max-w-prose"
        >
            <h2 id={titleId} className="text-h6 text-text">
                {TAB_COPY.incidents}
            </h2>
            <div className="mt-5">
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
            </div>
        </section>
    );
}
