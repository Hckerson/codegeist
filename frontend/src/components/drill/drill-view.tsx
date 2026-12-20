import { useId, useState } from "react";
import { DrillPicker } from "@/components/drill/drill-picker";
import { DrillScoreView } from "@/components/drill/drill-score-view";
import { DrillStatus } from "@/components/drill/drill-status";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { DRILL_COPY, TAB_COPY } from "@/lib/constants";
import { drillViewState } from "@/lib/drill/view-model";
import { useDrillSession } from "@/lib/hooks/use-drill-session";
import { useIncidents } from "@/lib/hooks/use-incidents";
import { drillCandidates, incidentRow } from "@/lib/incidents/rows";
import type { PageRoute } from "@/lib/types/forge";
import { errorDetails } from "@/lib/utils/error-details";

const PICKING = new Set(["pick", "starting", "startError"]);

export function DrillView({
    route,
    navigate,
}: {
    route: PageRoute;
    navigate: (next: PageRoute) => void;
}) {
    const session = useDrillSession(route, navigate);
    const incidents = useIncidents();
    const [now] = useState(() => new Date());
    const titleId = useId();
    const state = drillViewState({
        drillKey: session.drillKey,
        drill: session.drill,
        start: session.start,
    });
    const candidates = drillCandidates(incidents.data ?? []).map((incident) =>
        incidentRow(incident, now),
    );
    const drill = session.drill.data;

    return (
        <section
            aria-labelledby={titleId}
            className="mx-auto w-full max-w-prose"
        >
            <h2 id={titleId} className="text-h6 text-text">
                {TAB_COPY.drill}
            </h2>
            <p className="text-text-secondary mt-2 text-base">
                {DRILL_COPY.intro}
            </p>
            <div className="mt-5 flex flex-col gap-4" data-drill-state={state}>
                {PICKING.has(state) && candidates.length === 0 ? (
                    incidents.isPending ? (
                        <SkeletonCard label={DRILL_COPY.loading} />
                    ) : (
                        <EmptyState
                            variant="first-use"
                            heading={DRILL_COPY.empty}
                        />
                    )
                ) : null}
                {PICKING.has(state) && candidates.length > 0 ? (
                    <>
                        <p className="text-text-muted text-sm">
                            {DRILL_COPY.pickHint}
                        </p>
                        <DrillPicker
                            candidates={candidates}
                            preselected={session.incidentKey}
                            pending={state === "starting"}
                            failed={state === "startError"}
                            onStart={session.startDrill}
                        />
                    </>
                ) : null}
                {state === "startError" ? (
                    <ErrorState
                        variant="inline"
                        heading={DRILL_COPY.startError}
                        code={
                            errorDetails(session.start.error).code ?? undefined
                        }
                    />
                ) : null}
                {state === "loading" ? (
                    <SkeletonCard label={DRILL_COPY.loading} />
                ) : null}
                {state === "error" ? (
                    <ErrorState
                        heading={DRILL_COPY.error}
                        onRetry={session.drill.refetch}
                        code={
                            errorDetails(session.drill.error).code ?? undefined
                        }
                    />
                ) : null}
                {state === "running" && drill ? (
                    <DrillStatus drill={drill} failed={session.drill.isError} />
                ) : null}
                {state === "done" && drill?.score ? (
                    <DrillScoreView score={drill.score} />
                ) : null}
                {state === "done" && drill && !drill.score ? (
                    <DrillStatus drill={drill} failed={false} />
                ) : null}
            </div>
        </section>
    );
}
