import { useId } from "react";
import { DRILL_COPY, TAB_COPY } from "@/lib/constants";
import {
    drillProgress,
    drillViewState,
    type DrillViewState,
} from "@/lib/drill/view-model";
import { useDrillSession } from "@/lib/hooks/use-drill-session";
import { useIncidents } from "@/lib/hooks/use-incidents";
import { drillCandidates } from "@/lib/incidents/rows";
import type { PageRoute } from "@/lib/types/forge";

const STATE_COPY: Partial<Record<DrillViewState, string>> = {
    starting: DRILL_COPY.starting,
    startError: DRILL_COPY.startError,
    loading: DRILL_COPY.loading,
    error: DRILL_COPY.error,
};

export function DrillView({
    route,
    navigate,
}: {
    route: PageRoute;
    navigate: (next: PageRoute) => void;
}) {
    const session = useDrillSession(route, navigate);
    const incidents = useIncidents();
    const titleId = useId();
    const state = drillViewState({
        drillKey: session.drillKey,
        drill: session.drill,
        start: session.start,
    });
    const candidates = drillCandidates(incidents.data ?? []);
    const drill = session.drill.data;
    const stateCopy = STATE_COPY[state];

    return (
        <section aria-labelledby={titleId} className="max-w-prose mx-auto w-full">
            <h2 id={titleId} className="text-h6 text-text">
                {TAB_COPY.drill}
            </h2>
            <p className="text-text-secondary mt-2 text-base">{DRILL_COPY.intro}</p>
            <div className="mt-5" data-drill-state={state}>
                {state === "pick" ? (
                    <p className="text-text-muted text-sm">
                        {candidates.length === 0 ? DRILL_COPY.empty : DRILL_COPY.pickHint}
                    </p>
                ) : null}
                {state === "running" && drill ? (
                    <p className="text-text-muted text-sm" role="status">
                        {DRILL_COPY.running} {drillProgress(drill).text}
                    </p>
                ) : null}
                {stateCopy ? (
                    <p className="text-text-muted text-sm" role="status">
                        {stateCopy}
                    </p>
                ) : null}
            </div>
        </section>
    );
}
