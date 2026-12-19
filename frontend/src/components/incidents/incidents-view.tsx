import { useId, useState } from "react";
import { IncidentList } from "@/components/incidents/incident-list";
import { INCIDENTS_COPY, TAB_COPY } from "@/lib/constants";
import { useIncidents } from "@/lib/hooks/use-incidents";
import { incidentRows, incidentsViewState } from "@/lib/incidents/rows";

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
        <section aria-labelledby={titleId} className="max-w-prose mx-auto w-full">
            <h2 id={titleId} className="text-h6 text-text">
                {TAB_COPY.incidents}
            </h2>
            {state === "ready" && incidents.data ? (
                <IncidentList rows={incidentRows(incidents.data, now)} onOpen={onOpen} />
            ) : (
                <p className="text-text-muted mt-5 text-sm" role="status">
                    {INCIDENTS_COPY[state === "ready" ? "loading" : state]}
                </p>
            )}
        </section>
    );
}
